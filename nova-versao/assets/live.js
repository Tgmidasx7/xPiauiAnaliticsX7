/* Telemetria Gov-BR: APIs públicas oficiais, sem chave, com validação,
   timeout, selo de frescor e fallback honesto. Nenhum dado pessoal sai. */
(function () {
  'use strict';
  var SNAPSHOT_URL = 'https://tgmidasx7.github.io/APP-PIAUI-THE/data/piaui-live.json';
  var state = { news: [], snapshotAt: null, live: {} };

  function $(sel) { return document.querySelector(sel); }
  function fmtTime(d) {
    return new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Fortaleza',
      day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(d);
  }
  function setBadge(key, kind, label) {
    var el = document.querySelector('[data-live-badge="' + key + '"]');
    if (!el) return;
    el.className = 'badge ' + kind; el.textContent = label;
  }
  function setValue(key, value, sub) {
    var el = document.querySelector('[data-live="' + key + '"]');
    var subEl = document.querySelector('[data-live-sub="' + key + '"]');
    if (el) el.textContent = value;
    if (subEl && sub) subEl.textContent = sub;
  }
  function fetchJson(url, ms) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, ms || 7000);
    return fetch(url, { signal: ctrl.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .finally(function () { clearTimeout(timer); });
  }
  function brl(n, digits) {
    return n.toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }

  function applyBcb(key, serie, range, format, label) {
    var url = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.' + serie + '/dados/ultimos/1?formato=json';
    return fetchJson(url).then(function (rows) {
      var row = rows && rows[0];
      if (!row) throw new Error('sem dado');
      var date = window.X7_LAB.parseBrDate(row.data);
      var check = window.X7_LAB.validateLive(row.valor, date, range);
      if (!check.ok) throw new Error(check.reason);
      setValue(key, format(check.value), label + ' · referência ' + row.data + ' · consultado ' + fmtTime(new Date()));
      setBadge(key, 'live', 'ao vivo');
      state.live[key] = { value: check.value, ref: row.data, source: label };
    }).catch(function (err) {
      setBadge(key, 'fall', 'fallback');
      setValue(key, '—', label + ' · indisponível agora (' + err.message + '); sem número inventado.');
    });
  }

  function applyWeather() {
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=-5.0892&longitude=-42.8016' +
      '&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=America%2FFortaleza';
    return fetchJson(url).then(function (data) {
      var c = data && data.current;
      var check = window.X7_LAB.validateLive(c && c.temperature_2m, null, [-5, 50]);
      if (!check.ok) throw new Error(check.reason);
      setValue('weather', brl(check.value, 1) + ' °C',
        'Open-Meteo · umidade ' + c.relative_humidity_2m + '% · vento ' + brl(c.wind_speed_10m, 1) +
        ' km/h · ' + fmtTime(new Date()));
      setBadge('weather', 'live', 'ao vivo');
      state.live.weather = { tempC: check.value };
    }).catch(function (err) {
      setBadge('weather', 'fall', 'fallback');
      setValue('weather', '—', 'Open-Meteo indisponível agora (' + err.message + ').');
    });
  }

  function applyIbge() {
    var url = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados/22/municipios';
    return fetchJson(url, 9000).then(function (rows) {
      var check = window.X7_LAB.validateLive(rows && rows.length, null, [200, 260]);
      if (!check.ok) throw new Error(check.reason);
      setValue('ibge', String(check.value), 'IBGE Localidades · UF 22 · conferido ' + fmtTime(new Date()));
      setBadge('ibge', 'live', 'ao vivo');
      state.live.municipios = check.value;
      return rows;
    }).catch(function (err) {
      setBadge('ibge', 'fall', 'fallback');
      setValue('ibge', '224', 'IBGE indisponível agora (' + err.message + '); valor oficial de referência.');
      return null;
    });
  }

  function renderNews(items) {
    var list = $('#newsList');
    if (!list) return;
    list.textContent = '';
    if (!items.length) {
      var li = document.createElement('li');
      li.className = 'muted';
      li.textContent = 'Snapshot sem notícias no momento. Nenhum título inventado por aqui.';
      list.appendChild(li); return;
    }
    items.slice(0, 8).forEach(function (n) {
      var li = document.createElement('li');
      var time = document.createElement('time'); time.textContent = n.date || '';
      var a = document.createElement('a');
      a.href = n.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = n.title || 'Sem título';
      var src = document.createElement('span'); src.className = 'src'; src.textContent = n.source || '';
      li.appendChild(time); li.appendChild(a); li.appendChild(src);
      list.appendChild(li);
    });
  }

  function applySnapshot() {
    return fetchJson(SNAPSHOT_URL, 9000).then(function (snap) {
      var when = snap.generatedAt ? new Date(snap.generatedAt) : null;
      var check = window.X7_LAB.validateLive(1, when, null);
      if (!when || !check.ok) throw new Error('snapshot sem horário válido');
      var ageH = Math.max(0, (Date.now() - when.getTime()) / 3600000);
      var stale = ageH > 12;
      state.snapshotAt = snap.generatedAt;
      state.news = Array.isArray(snap.news) ? snap.news.filter(function (n) {
        return n && typeof n.title === 'string' && /^https:\/\//.test(n.url || '');
      }) : [];
      setValue('snapshot', fmtTime(when),
        'Coleta automática do painel canônico · há ' + brl(ageH, 1) + ' h' +
        (stale ? ' · atenção: snapshot velho' : ' · dentro da janela de 6 h'));
      setBadge('snapshot', stale ? 'fall' : 'snap', stale ? 'snapshot velho' : 'snapshot');
      renderNews(state.news);
      return snap;
    }).catch(function (err) {
      setBadge('snapshot', 'fall', 'fallback');
      setValue('snapshot', '—', 'Snapshot indisponível agora (' + err.message + ').');
      renderNews([]);
      return null;
    });
  }

  function syncAll() {
    var status = $('#syncStatus');
    if (status) status.textContent = 'Sincronizando com IBGE, Banco Central, Open-Meteo e snapshot…';
    return Promise.allSettled([
      applyWeather(),
      applyBcb('selic', 432, [0, 30], function (v) { return brl(v, 2) + '% a.a.'; }, 'Banco Central SGS 432'),
      applyBcb('ipca', 433, [-2, 5], function (v) { return brl(v, 2) + '% no mês'; }, 'Banco Central SGS 433'),
      applyBcb('usd', 1, [1, 15], function (v) { return 'R$ ' + brl(v, 4); }, 'Banco Central SGS 1'),
      applyIbge(),
      applySnapshot()
    ]).then(function () {
      if (status) status.textContent = 'Sincronização concluída às ' + fmtTime(new Date()) +
        ' (America/Fortaleza). Selos indicam a origem real de cada dado.';
    });
  }

  window.X7_LIVE = { syncAll: syncAll, applyIbge: applyIbge, fetchJson: fetchJson, state: state };
})();
