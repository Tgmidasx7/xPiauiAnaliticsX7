/* Piauí Analytics X7 — interface. DOM construído com textContent/escape,
   gráficos SVG próprios (sem biblioteca externa), estado só local. */
(function () {
  'use strict';
  var D = window.X7_DATA, LAB = window.X7_LAB;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return n.toLocaleString('pt-BR'); }
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toast._timer); toast._timer = setTimeout(function () { t.classList.add('hidden'); }, 3400);
  }
  var STATUS = { official: ['official', 'oficial'], estimate: ['estimate', 'estimativa'],
                 verify: ['verify', 'a verificar'], sim: ['sim', 'simulação'] };
  function badge(status) {
    var s = STATUS[status] || STATUS.verify;
    return '<span class="badge ' + s[0] + '">' + s[1] + '</span>';
  }


  /* ---------- Matrix: chuva de números + inicialização ---------- */
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function matrixRain(canvas, density, speed) {
    if (!canvas || reducedMotion) return function () {};
    var ctx = canvas.getContext && canvas.getContext('2d'), raf = null, drops = [], cols = 0;
    if (!ctx) return function () {};
    var glyphs = '0123456789ABCDEFPIAUÍX7<>*+=';
    function resize() {
      canvas.width = canvas.clientWidth || window.innerWidth;
      canvas.height = canvas.clientHeight || window.innerHeight;
      cols = Math.max(8, Math.floor(canvas.width / density));
      drops = Array.from({ length: cols }, function () { return Math.random() * -40; });
    }
    function frame() {
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '15px ui-monospace, Consolas, monospace';
      for (var i = 0; i < cols; i++) {
        var ch = glyphs[Math.floor(Math.random() * glyphs.length)];
        var x = i * density, y = drops[i] * 18;
        ctx.fillStyle = Math.random() > 0.975 ? '#eafff0' : '#00ff66';
        ctx.fillText(ch, x, y);
        if (y > canvas.height && Math.random() > 0.976) drops[i] = Math.random() * -20;
        drops[i] += speed;
      }
      raf = requestAnimationFrame(frame);
    }
    resize(); frame();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { cancelAnimationFrame(raf); raf = null; }
      else if (!raf) frame();
    });
    return function stop() { cancelAnimationFrame(raf); };
  }
  matrixRain(document.getElementById('matrixRain'), 26, 0.55);
  (function boot() {
    var loader = document.getElementById('bootLoader');
    if (!loader) return;
    if (reducedMotion) { loader.classList.add('done'); return; }
    var stopRain = matrixRain(document.getElementById('bootRain'), 20, 0.9);
    var lines = [
      '> inicializando PIAUÍ ANALYTICS X7…',
      '> conectando IBGE · Banco Central · Open-Meteo [OK]',
      '> carregando 224 municípios e 12 territórios [OK]',
      '> calibrando Laboratório X7: Dijkstra · Monte Carlo · Pareto [OK]',
      '> selo de fonte e frescor ativado [OK]',
      '> sistema online. Bem-vindo, Thiago.'
    ];
    var log = document.getElementById('bootLog'), fill = document.getElementById('bootFill'),
        pct = document.getElementById('bootPct'), start = Date.now(), DURATION = 2600, finished = false;
    function finish() {
      if (finished) return; finished = true;
      fill.style.width = '100%'; pct.textContent = '100';
      setTimeout(function () { loader.classList.add('done'); stopRain(); }, 220);
    }
    function step() {
      var t = Math.min(1, (Date.now() - start) / DURATION);
      var shown = Math.floor(t * lines.length);
      log.textContent = lines.slice(0, shown).join('\n');
      fill.style.width = Math.round(t * 100) + '%';
      pct.textContent = Math.round(t * 100);
      if (t < 1) setTimeout(step, 90); else finish();
    }
    step();
    document.getElementById('bootSkip').addEventListener('click', finish);
    loader.addEventListener('click', finish);
    document.addEventListener('keydown', function (ev) {
      if (!finished && (ev.key === 'Enter' || ev.key === 'Escape')) finish();
    });
    setTimeout(finish, DURATION + 1600); /* trava de segurança: nunca prende o usuário */
  })();

  /* ---------- relógio ---------- */
  function tickClock() {
    var now = new Date();
    $('#clockDate').textContent = new Intl.DateTimeFormat('pt-BR',
      { timeZone: 'America/Fortaleza', weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(now);
    $('#clockTime').textContent = new Intl.DateTimeFormat('pt-BR',
      { timeZone: 'America/Fortaleza', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(now);
  }
  tickClock(); setInterval(tickClock, 1000);

  /* ---------- favoritos e preferências (só local) ---------- */
  var store = {
    get: function (k, fallback) {
      try { var v = localStorage.getItem('x7:' + k); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    set: function (k, v) { try { localStorage.setItem('x7:' + k, JSON.stringify(v)); } catch (e) {} },
    clear: function () {
      try { Object.keys(localStorage).filter(function (k) { return k.indexOf('x7:') === 0; })
        .forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
    }
  };
  var favorites = store.get('favorites', []);
  if (store.get('contrast', false)) {
    document.body.classList.add('contrast');
    $('#toggleContrast').setAttribute('aria-pressed', 'true');
  }
  $('#toggleContrast').addEventListener('click', function () {
    var on = document.body.classList.toggle('contrast');
    this.setAttribute('aria-pressed', String(on)); store.set('contrast', on);
    toast(on ? 'Alto contraste ligado.' : 'Alto contraste desligado.');
  });
  $('#clearLocal').addEventListener('click', function () {
    store.clear(); favorites = []; renderKpis($('#indicatorSearch').value);
    document.body.classList.remove('contrast');
    $('#toggleContrast').setAttribute('aria-pressed', 'false');
    toast('Favoritos e preferências locais apagados deste navegador.');
  });

  /* ---------- KPIs ---------- */
  function renderKpis(filter) {
    var q = (filter || '').trim().toLowerCase();
    var items = D.indicators.filter(function (i) {
      return !q || (i.label + ' ' + i.domain + ' ' + i.source + ' ' + i.value).toLowerCase().indexOf(q) >= 0;
    });
    $('#kpiGrid').innerHTML = items.map(function (i) {
      var fav = favorites.indexOf(i.id) >= 0;
      return '<article class="card kpi">' +
        '<button class="favbtn" type="button" data-fav="' + esc(i.id) + '" aria-pressed="' + fav +
          '" aria-label="Favoritar ' + esc(i.label) + '">★</button>' +
        '<span class="domain">' + esc(i.domain) + '</span>' +
        '<span class="value">' + esc(i.value) + '</span>' +
        '<span class="label">' + esc(i.label) + '</span>' +
        '<span class="note">' + esc(i.note) + '</span>' +
        '<span class="meta"><span>' + badge(i.status) + ' <span class="muted">' + esc(i.period) + '</span></span>' +
        '<a href="' + esc(i.url) + '" target="_blank" rel="noopener noreferrer">' + esc(i.source) + ' ↗</a></span></article>';
    }).join('');
    $('#kpiEmpty').classList.toggle('hidden', items.length > 0);
    var bar = $('#favoritesBar');
    if (favorites.length) {
      var names = D.indicators.filter(function (i) { return favorites.indexOf(i.id) >= 0; })
        .map(function (i) { return i.label; });
      bar.textContent = '★ Seus favoritos neste aparelho: ' + names.join(' · ');
      bar.classList.remove('hidden');
    } else bar.classList.add('hidden');
    $$('[data-fav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-fav'), idx = favorites.indexOf(id);
        if (idx >= 0) favorites.splice(idx, 1); else favorites.push(id);
        store.set('favorites', favorites); renderKpis($('#indicatorSearch').value);
      });
    });
  }
  renderKpis('');
  $('#indicatorSearch').addEventListener('input', function () { renderKpis(this.value); });

  /* ---------- mapa de polos (projeção lat/lon) ---------- */
  function project(p, w, h) {
    var lonMin = -45.2, lonMax = -40.8, latMin = -10.9, latMax = -2.4;
    return [((p.lon - lonMin) / (lonMax - lonMin)) * w,
            h - ((p.lat - latMin) / (latMax - latMin)) * h];
  }
  function renderMap() {
    var w = 520, h = 560;
    var outline = [[-41.7,-2.8],[-40.9,-3.4],[-41.2,-4.6],[-41.0,-6.2],[-41.3,-7.8],[-41.5,-9.2],
      [-42.2,-10.4],[-43.4,-10.7],[-44.8,-10.2],[-45.1,-8.6],[-44.9,-7.0],[-43.6,-5.6],[-42.9,-4.2],[-42.2,-2.9]];
    var pts = outline.map(function (c) {
      return project({ lon: c[0], lat: c[1] }, w, h).map(function (n) { return n.toFixed(1); }).join(',');
    }).join(' ');
    var edges = D.edges.map(function (e) {
      var a = D.poles.filter(function (p) { return p.name === e[0]; })[0];
      var b = D.poles.filter(function (p) { return p.name === e[1]; })[0];
      if (!a || !b) return '';
      var pa = project(a, w, h), pb = project(b, w, h);
      return '<line x1="' + pa[0] + '" y1="' + pa[1] + '" x2="' + pb[0] + '" y2="' + pb[1] +
        '" stroke="rgba(0,255,102,.28)" stroke-width="1.2"/>';
    }).join('');
    var poles = D.poles.map(function (p) {
      var xy = project(p, w, h), r = p.name === 'Teresina' ? 8 : Math.max(3.5, Math.sqrt(p.pop2022) / 130);
      var label = ['Teresina','Parnaíba','Picos','Floriano','Bom Jesus'].indexOf(p.name) >= 0
        ? '<text x="' + (xy[0] + 10) + '" y="' + (xy[1] + 4) + '">' + esc(p.name) + '</text>' : '';
      return '<g class="pole" tabindex="0" role="button" data-pole="' + esc(p.name) +
        '" aria-label="' + esc(p.name) + '"><circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="' + r.toFixed(1) + '"/>' + label + '</g>';
    }).join('');
    $('#heroMap').innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="false">' +
      '<polygon points="' + pts + '" fill="rgba(0,255,102,.07)" stroke="rgba(0,255,102,.55)" stroke-width="1.6"/>' +
      edges + poles + '</svg>';
    function showPole(name) {
      var p = D.poles.filter(function (x) { return x.name === name; })[0];
      if (!p) return;
      $('#mapDetail').innerHTML = '<strong>' + esc(p.name) + '</strong> · ' + fmt(p.pop2022) +
        ' hab. (Censo 2022) · ' + esc(p.territory) + '<br><span class="muted">' + esc(p.role) +
        ' · código IBGE ' + esc(p.ibge) + '</span>';
    }
    $$('.pole').forEach(function (g) {
      g.addEventListener('click', function () { showPole(g.getAttribute('data-pole')); });
      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); showPole(g.getAttribute('data-pole')); }
      });
    });
    showPole('Teresina');
  }
  renderMap();

  /* ---------- territórios ---------- */
  function renderTerritories() {
    $('#territoryGrid').innerHTML = D.territories.map(function (t, i) {
      return '<button class="card territory" type="button" data-ter="' + i + '" aria-pressed="' + (i === 3) + '">' +
        '<span class="code">' + esc(t.code) + ' · ' + t.count + ' municípios</span>' +
        '<strong>' + esc(t.name) + '</strong><small>Polo: ' + esc(t.polo) + '</small></button>';
    }).join('');
    function show(i) {
      var t = D.territories[i];
      $$('[data-ter]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-ter') === i)); });
      $('#territoryDetail').innerHTML = '<div class="card-head"><h3>' + esc(t.code) + ' · ' + esc(t.name) +
        '</h3><span class="badge static">' + t.count + ' municípios · polo ' + esc(t.polo) + '</span></div>' +
        '<p><strong>Vocação:</strong> ' + esc(t.vocation) + '</p>' +
        '<p><strong>Logística:</strong> ' + esc(t.logistics) + '</p>' +
        '<p><strong>Desafio:</strong> ' + esc(t.challenge) + '</p>' +
        '<p class="muted small">Regionalização de planejamento do estado; conferir limites e contagens na SEPLAN-PI/IBGE.</p>';
    }
    $$('[data-ter]').forEach(function (b) {
      b.addEventListener('click', function () { show(+b.getAttribute('data-ter')); });
    });
    show(3);
  }
  renderTerritories();

  /* ---------- municípios / comparador ---------- */
  var syncedMunicipios = null;
  function fillPoleSelects() {
    var opts = D.poles.map(function (p) { return '<option value="' + esc(p.name) + '">' + esc(p.name) + '</option>'; }).join('');
    ['compareA','compareB','routeFrom','routeTo'].forEach(function (id) { $('#' + id).innerHTML = opts; });
    $('#compareA').value = 'Teresina'; $('#compareB').value = 'Parnaíba';
    $('#routeFrom').value = 'Teresina'; $('#routeTo').value = 'Bom Jesus';
  }
  function poleByName(name) { return D.poles.filter(function (p) { return p.name === name; })[0]; }
  function renderCompare() {
    var a = poleByName($('#compareA').value), b = poleByName($('#compareB').value);
    if (!a || !b) return;
    var max = Math.max(a.pop2022, b.pop2022), state = 3271199;
    var dist = LAB.haversineKm(a, b);
    function row(p, alt) {
      return '<div class="bar-row"><span>' + esc(p.name) + '</span>' +
        '<span class="bar-track"><span class="bar-fill' + (alt ? ' alt' : '') + '" data-w="' + (p.pop2022 / max) + '"></span></span>' +
        '<strong>' + fmt(p.pop2022) + '</strong></div>' +
        '<p class="muted small">' + esc(p.territory) + ' · ' + (p.pop2022 / state * 100).toFixed(2).replace('.', ',') +
        '% do estado · ' + esc(p.role) + '</p>';
    }
    $('#compareResult').innerHTML = row(a, false) + row(b, true) +
      '<p class="verdict">Distância geodésica entre os polos: ' + fmt(Math.round(dist)) + ' km' +
      ' · razão populacional: ' + (Math.max(a.pop2022, b.pop2022) / Math.min(a.pop2022, b.pop2022)).toFixed(1).replace('.', ',') + '×</p>';
    $$('#compareResult .bar-fill').forEach(function (el) {
      el.style.transform = 'scaleX(' + el.getAttribute('data-w') + ')'; el.style.display = 'block';
    });
  }
  function renderPoleChart() {
    var top = D.poles.slice().sort(function (x, y) { return y.pop2022 - x.pop2022; }).slice(0, 8);
    var max = top[0].pop2022;
    $('#poleChart').innerHTML = top.map(function (p) {
      return '<div class="bar-row"><span>' + esc(p.name) + '</span>' +
        '<span class="bar-track"><span class="bar-fill" data-w="' + (p.pop2022 / max) + '"></span></span>' +
        '<strong>' + fmt(p.pop2022) + '</strong></div>';
    }).join('');
    $$('#poleChart .bar-fill').forEach(function (el) {
      el.style.transform = 'scaleX(' + el.getAttribute('data-w') + ')'; el.style.display = 'block';
    });
    $('#poleTable').innerHTML = '<table><thead><tr><th>Polo</th><th>População 2022</th><th>Território</th></tr></thead><tbody>' +
      top.map(function (p) { return '<tr><td>' + esc(p.name) + '</td><td>' + fmt(p.pop2022) + '</td><td>' + esc(p.territory) + '</td></tr>'; }).join('') +
      '</tbody></table>';
  }
  function renderMunGrid(filter) {
    var q = (filter || '').trim().toLowerCase();
    var source = syncedMunicipios || D.poles;
    var items = source.filter(function (p) { return !q || p.name.toLowerCase().indexOf(q) >= 0; }).slice(0, 60);
    $('#munCount').textContent = syncedMunicipios
      ? syncedMunicipios.length + ' municípios oficiais sincronizados do IBGE'
      : D.poles.length + ' polos catalogados localmente';
    $('#munGrid').innerHTML = items.map(function (p) {
      return '<div class="mun"><strong>' + esc(p.name) + '</strong><small>' +
        (p.pop2022 ? fmt(p.pop2022) + ' hab. (2022) · ' + esc(p.territory) : 'código IBGE ' + esc(p.ibge || '')) +
        '</small></div>';
    }).join('') || '<p class="muted">Nada encontrado.</p>';
  }
  fillPoleSelects(); renderCompare(); renderPoleChart(); renderMunGrid('');
  ['compareA','compareB'].forEach(function (id) { $('#' + id).addEventListener('change', renderCompare); });
  $('#swapCompare').addEventListener('click', function () {
    var a = $('#compareA').value; $('#compareA').value = $('#compareB').value; $('#compareB').value = a; renderCompare();
  });
  $('#munSearch').addEventListener('input', function () { renderMunGrid(this.value); });
  $('#syncMunicipios').addEventListener('click', function () {
    var status = $('#munStatus'); status.textContent = 'Consultando o IBGE…';
    window.X7_LIVE.applyIbge().then(function (rows) {
      if (rows && rows.length) {
        syncedMunicipios = rows.map(function (r) { return { name: r.nome, ibge: String(r.id) }; })
          .sort(function (a, b) { return a.name.localeCompare(b.name, 'pt-BR'); });
        status.textContent = rows.length + ' municípios sincronizados direto do IBGE às ' +
          new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Fortaleza', hour: '2-digit', minute: '2-digit' }).format(new Date()) + '.';
        renderMunGrid($('#munSearch').value); toast('Lista oficial dos municípios atualizada.');
      } else status.textContent = 'IBGE indisponível agora; mantida a base local de polos.';
    });
  });

  /* ---------- gráficos SVG ---------- */
  function donut(el, parts) {
    var total = parts.reduce(function (s, p) { return s + p.value; }, 0), angle = -90, r = 74, cx = 100, cy = 100;
    var colors = ['#00ff66', '#ccff00', '#00c853'];
    var paths = parts.map(function (p, i) {
      var sweep = (p.value / total) * 360, a0 = angle * Math.PI / 180, a1 = (angle + sweep) * Math.PI / 180;
      angle += sweep;
      var large = sweep > 180 ? 1 : 0;
      return '<path d="M' + cx + ' ' + cy + ' L' + (cx + r * Math.cos(a0)).toFixed(1) + ' ' + (cy + r * Math.sin(a0)).toFixed(1) +
        ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + (cx + r * Math.cos(a1)).toFixed(1) + ' ' + (cy + r * Math.sin(a1)).toFixed(1) +
        ' Z" fill="' + colors[i] + '" opacity="0.88"><title>' + esc(p.label) + ': ' + p.value + '%</title></path>';
    }).join('');
    el.innerHTML = '<svg viewBox="0 0 200 200" role="img" aria-label="Gráfico de composição do PIB">' + paths +
      '<circle cx="100" cy="100" r="42" fill="var(--bg2)"/><text x="100" y="97" text-anchor="middle" font-size="15" fill="var(--text)">PIB</text>' +
      '<text x="100" y="115" text-anchor="middle" font-size="11">2023</text></svg>' +
      '<p class="muted small">' + parts.map(function (p, i) {
        return '<span style="color:' + colors[i] + '">●</span> ' + esc(p.label) + ' ' + String(p.value).replace('.', ',') + '%';
      }).join(' · ') + '</p>';
  }
  donut($('#pibChart'), [{ label: 'Serviços', value: 71.7 }, { label: 'Agropecuária', value: 18.0 }, { label: 'Indústria', value: 10.3 }]);

  function lineChart(el, series, opts) {
    opts = opts || {};
    var w = 640, h = 260, pad = 44;
    var all = [];
    series.forEach(function (s) { s.points.forEach(function (p) { all.push(p.y); }); });
    var min = opts.min != null ? opts.min : Math.min.apply(null, all) * 0.92;
    var max = opts.max != null ? opts.max : Math.max.apply(null, all) * 1.06;
    var xs = series[0].points.map(function (p) { return p.x; });
    var xMin = Math.min.apply(null, xs), xMax = Math.max.apply(null, xs);
    function X(x) { return pad + ((x - xMin) / (xMax - xMin || 1)) * (w - pad * 1.4); }
    function Y(y) { return h - pad + 14 - ((y - min) / (max - min || 1)) * (h - pad * 1.7); }
    var band = '';
    if (opts.band) {
      var upper = opts.band.map(function (p) { return X(p.x).toFixed(1) + ',' + Y(p.hi).toFixed(1); }).join(' ');
      var lower = opts.band.slice().reverse().map(function (p) { return X(p.x).toFixed(1) + ',' + Y(p.lo).toFixed(1); }).join(' ');
      band = '<polygon points="' + upper + ' ' + lower + '" fill="rgba(0,255,102,.16)"/>';
    }
    var lines = series.map(function (s) {
      var pts = s.points.map(function (p) { return X(p.x).toFixed(1) + ',' + Y(p.y).toFixed(1); }).join(' ');
      var dots = s.points.map(function (p) {
        return '<circle cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="3.4" fill="' + s.color + '"><title>' +
          p.x + ': ' + p.y.toFixed(opts.digits || 1).replace('.', ',') + (opts.unit || '') + '</title></circle>';
      }).join('');
      return '<polyline points="' + pts + '" fill="none" stroke="' + s.color + '" stroke-width="2.6" stroke-linejoin="round"/>' + dots;
    }).join('');
    var labels = xs.filter(function (_, i) { return i % Math.ceil(xs.length / 6) === 0 || i === xs.length - 1; })
      .map(function (x) { return '<text x="' + X(x) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="11">' + x + '</text>'; }).join('');
    el.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.label || 'Gráfico') + '">' +
      '<line class="axis" x1="' + pad + '" y1="' + (h - pad + 14) + '" x2="' + (w - 18) + '" y2="' + (h - pad + 14) + '"/>' +
      '<text x="6" y="' + (Y(max) + 4) + '" font-size="11">' + max.toFixed(opts.digits || 0).replace('.', ',') + '</text>' +
      '<text x="6" y="' + (Y(min) + 4) + '" font-size="11">' + min.toFixed(opts.digits || 0).replace('.', ',') + '</text>' +
      band + lines + labels + '</svg>';
  }
  lineChart($('#idhChart'), [{ color: '#00ff66', points: [
    { x: 2000, y: 0.480 }, { x: 2010, y: 0.580 }, { x: 2020, y: 0.710 }, { x: 2021, y: 0.690 }] }],
    { min: 0.42, max: 0.76, digits: 3, label: 'Evolução do IDH estadual' });

  /* ---------- social ---------- */
  $('#socialGrid').innerHTML = D.social.map(function (s) {
    return '<article class="card"><h3>' + esc(s.title) + '</h3><p class="livevalue">' + esc(s.value) +
      '</p><p>' + esc(s.text) + '</p><p class="muted small">Fonte citada: ' + esc(s.source) + '</p></article>';
  }).join('');

  /* ---------- LRF ---------- */
  function renderLrf() {
    var rclG = +$('#lrfRcl').value / 100, dclG = +$('#lrfDcl').value / 100;
    $('#lrfRclOut').textContent = $('#lrfRcl').value.replace('.', ',') + '% a.a.';
    $('#lrfDclOut').textContent = $('#lrfDcl').value.replace('.', ',') + '% a.a.';
    var rows = LAB.lrfProjection({ startYear: 2025, years: 5, rcl: 19.5, dcl: 10.93, rclGrowth: rclG, dclGrowth: dclG });
    lineChart($('#lrfChart'), [{ color: '#ccff00', points: rows.map(function (r) { return { x: r.year, y: r.ratio }; }) }],
      { min: 0, max: Math.max(90, rows[rows.length - 1].ratio * 1.15), digits: 0, unit: '%', label: 'Trajetória DCL sobre RCL' });
    var last = rows[rows.length - 1];
    $('#lrfVerdict').textContent = 'Em 2030, neste cenário, a DCL chegaria a ' +
      last.ratio.toFixed(1).replace('.', ',') + '% da RCL — ' +
      (last.ratio < 100 ? 'abaixo de 100% e do teto de 200% da LRF.' : 'acima de 100% da RCL: trajetória de atenção, ainda que o teto legal seja 200%.');
    $('#lrfTable').innerHTML = '<table><thead><tr><th>Ano</th><th>RCL (R$ bi)</th><th>DCL (R$ bi)</th><th>DCL/RCL</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + r.year + '</td><td>' + r.rcl.toFixed(2).replace('.', ',') +
        '</td><td>' + r.dcl.toFixed(2).replace('.', ',') + '</td><td>' + r.ratio.toFixed(1).replace('.', ',') + '%</td></tr>'; }).join('') +
      '</tbody></table>';
    return rows;
  }
  ['lrfRcl','lrfDcl'].forEach(function (id) { $('#' + id).addEventListener('input', renderLrf); });
  renderLrf();

  /* ---------- Laboratório: Dijkstra ---------- */
  var graph = LAB.buildGraph(D.poles, D.edges);
  function renderRoute() {
    var from = $('#routeFrom').value, to = $('#routeTo').value;
    var result = LAB.dijkstra(graph, from, to);
    if (!result) { $('#routeResult').innerHTML = '<p class="muted">Sem rota na malha de polos entre esses pontos.</p>'; return; }
    var direct = LAB.haversineKm(poleByName(from), poleByName(to));
    $('#routeResult').innerHTML = '<p class="verdict">' + result.path.map(esc).join(' → ') + '</p>' +
      '<p>Distância estimada pela malha: <strong>' + fmt(Math.round(result.km)) + ' km</strong> · ' +
      'linha reta (Haversine): ' + fmt(Math.round(direct)) + ' km · ' + (result.path.length - 1) + ' trechos.</p>' +
      '<p class="muted small">Estimativa rodoviária = geodésica × 1,25 por trecho. Confira o trajeto real antes de viajar.</p>';
    return result;
  }
  $('#routeBtn').addEventListener('click', renderRoute);
  ['routeFrom','routeTo'].forEach(function (id) { $('#' + id).addEventListener('change', renderRoute); });
  renderRoute();

  /* ---------- Laboratório: Monte Carlo ---------- */
  function renderMonteCarlo() {
    var mean = +$('#mcMean').value / 100, vol = +$('#mcVol').value / 100;
    $('#mcMeanOut').textContent = $('#mcMean').value.replace('.', ',') + '% a.a.';
    $('#mcVolOut').textContent = $('#mcVol').value.replace('.', ',') + '%';
    var rows = LAB.monteCarlo({ start: 80.9, startYear: 2025, years: 10, paths: 500, mean: mean, vol: vol, seed: 20261219 });
    lineChart($('#mcChart'),
      [{ color: '#00ff66', points: rows.map(function (r) { return { x: r.year, y: r.p50 }; }) }],
      { band: rows.map(function (r) { return { x: r.x || r.year, lo: r.p10, hi: r.p90 }; }),
        digits: 0, label: 'Bandas P10, P50 e P90 do PIB simulado' });
    var last = rows[rows.length - 1];
    $('#mcVerdict').textContent = '2035 neste modelo: mediana de R$ ' + last.p50.toFixed(1).replace('.', ',') +
      ' bi, com faixa P10–P90 entre R$ ' + last.p10.toFixed(1).replace('.', ',') + ' bi e R$ ' +
      last.p90.toFixed(1).replace('.', ',') + ' bi. Simulação com semente fixa — rode de novo e o resultado se repete.';
    return rows;
  }
  $('#mcBtn').addEventListener('click', renderMonteCarlo);
  ['mcMean','mcVol'].forEach(function (id) { $('#' + id).addEventListener('input', renderMonteCarlo); });
  renderMonteCarlo();

  /* ---------- Laboratório: Pareto 5D ---------- */
  var DIMS = { impacto: 'Impacto', emprego: 'Emprego', energia: 'Energia limpa', interior: 'Interiorização', viabilidade: 'Viabilidade' };
  $('#paretoWeights').innerHTML = Object.keys(DIMS).map(function (k) {
    return '<label>' + DIMS[k] + ' <output id="w-' + k + '-out">3</output>' +
      '<input id="w-' + k + '" type="range" min="0" max="5" step="1" value="3"></label>';
  }).join('');
  function renderPareto() {
    var weights = {};
    Object.keys(DIMS).forEach(function (k) {
      weights[k] = +$('#w-' + k).value; $('#w-' + k + '-out').textContent = $('#w-' + k).value;
    });
    var frontier = LAB.paretoFrontier(D.scenarios);
    var ranked = D.scenarios.map(function (s) {
      return { name: s.name, cost: s.cost, score: LAB.weightedScore(s, weights), frontier: frontier.indexOf(s.name) >= 0 };
    }).sort(function (a, b) { return b.score - a.score; });
    $('#paretoRanking').innerHTML = '<ol class="rank">' + ranked.map(function (r, i) {
      return '<li><span>' + (i + 1) + '. ' + esc(r.name) + (r.frontier ? ' ' + badge('sim').replace('simulação', 'fronteira') : '') +
        '</span><span class="score">' + r.score.toFixed(2).replace('.', ',') + '</span></li>';
    }).join('') + '</ol><p class="muted small">Nota ponderada de 0 a 10 com os seus pesos. “Fronteira” = nenhum outro cenário é melhor ou igual em tudo.</p>';
    var w = 560, h = 320, pad = 46;
    var dots = ranked.map(function (r) {
      var x = pad + ((r.cost - 3) / 7) * (w - pad * 1.5);
      var y = h - pad - ((r.score - 3) / 7) * (h - pad * 1.6);
      return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r.frontier ? 9 : 6) +
        '" fill="' + (r.frontier ? '#00ff66' : '#00c853') + '" opacity="0.9"><title>' + esc(r.name) +
        ' · nota ' + r.score.toFixed(2).replace('.', ',') + ' · custo relativo ' + r.cost + '</title></circle>' +
        '<text x="' + (x + 12).toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" font-size="11">' + esc(r.name.split(' +')[0]) + '</text>';
    }).join('');
    $('#paretoChart').innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Dispersão custo relativo por nota ponderada">' +
      '<line class="axis" x1="' + pad + '" y1="' + (h - pad) + '" x2="' + (w - 16) + '" y2="' + (h - pad) + '"/>' +
      '<line class="axis" x1="' + pad + '" y1="16" x2="' + pad + '" y2="' + (h - pad) + '"/>' + dots +
      '<text x="' + (w / 2) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="11">custo relativo →</text>' +
      '<text x="14" y="' + (h / 2) + '" font-size="11" transform="rotate(-90 14 ' + (h / 2) + ')" text-anchor="middle">nota ponderada →</text></svg>';
    return ranked;
  }
  Object.keys(DIMS).forEach(function (k) { $('#w-' + k).addEventListener('input', renderPareto); });
  renderPareto();

  /* ---------- fontes ---------- */
  $('#sourcesTable tbody').innerHTML = D.indicators.map(function (i) {
    return '<tr><td>' + esc(i.label) + '</td><td>' + esc(i.value) + '</td><td>' + esc(i.period) +
      '</td><td>' + badge(i.status) + '</td><td><a href="' + esc(i.url) + '" target="_blank" rel="noopener noreferrer">' +
      esc(i.source) + ' ↗</a></td></tr>';
  }).join('');
  $('#ecosystemLinks').innerHTML = D.ecosystem.map(function (l) {
    return '<li><a href="' + esc(l.url) + '">' + esc(l.label) + '</a></li>';
  }).join('');
  $('#buildInfo').textContent = 'Construção: ' + D.build + '.';

  /* ---------- exportações ---------- */
  function download(name, content, type) {
    var blob = new Blob([content], { type: type });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    toast('Arquivo ' + name + ' gerado neste aparelho.');
  }
  function csvCell(v) { return '"' + String(v).replace(/"/g, '""') + '"'; }
  $('#exportCsv').addEventListener('click', function () {
    var rows = [['indicador','valor','periodo','status','fonte','url','nota']]
      .concat(D.indicators.map(function (i) { return [i.label, i.value, i.period, i.status, i.source, i.url, i.note]; }));
    download('piaui-analytics-x7-indicadores.csv',
      '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(';'); }).join('\n'), 'text/csv;charset=utf-8');
  });
  $('#exportJson').addEventListener('click', function () {
    download('piaui-analytics-x7-dossie.json', JSON.stringify({
      geradoEm: new Date().toISOString(), construcao: D.build,
      indicadores: D.indicators, polos: D.poles, territorios: D.territories,
      telemetria: window.X7_LIVE.state, favoritos: favorites,
      aviso: 'Simulações do Laboratório X7 são modelos exploratórios; confira a fonte primária.'
    }, null, 2), 'application/json');
  });
  $('#exportMd').addEventListener('click', function () {
    var md = '# Piauí Analytics X7 — relatório\n\nGerado em ' + new Date().toLocaleString('pt-BR') +
      ' (' + D.build + ').\n\n| Indicador | Valor | Período | Status | Fonte |\n|---|---|---|---|---|\n' +
      D.indicators.map(function (i) {
        return '| ' + i.label + ' | ' + i.value + ' | ' + i.period + ' | ' + i.status + ' | [' + i.source + '](' + i.url + ') |';
      }).join('\n') + '\n\n> Confira a fonte primária antes de publicar. Simulações são modelos exploratórios.\n';
    download('piaui-analytics-x7-relatorio.md', md, 'text/markdown;charset=utf-8');
  });
  $('#printBtn').addEventListener('click', function () { window.print(); });
  $('#syncNow').addEventListener('click', function () { window.X7_LIVE.syncAll(); });

  /* ---------- paleta Ctrl+K ---------- */
  var commands = [
    ['Visão geral', '#visao'], ['Telemetria ao vivo', '#aovivo'], ['Territórios', '#territorios'],
    ['Municípios e comparador', '#municipios'], ['Economia e LRF', '#economia'],
    ['Educação, segurança e IDH', '#social'], ['Laboratório X7', '#laboratorio'], ['Fontes e método', '#fontes']
  ].map(function (c) { return { label: c[0], hint: 'seção', run: function () { location.hash = c[1]; } }; })
  .concat([
    { label: 'Sincronizar telemetria agora', hint: 'ação', run: function () { window.X7_LIVE.syncAll(); } },
    { label: 'Exportar indicadores em CSV', hint: 'ação', run: function () { $('#exportCsv').click(); } },
    { label: 'Baixar dossiê JSON', hint: 'ação', run: function () { $('#exportJson').click(); } },
    { label: 'Alternar alto contraste', hint: 'ação', run: function () { $('#toggleContrast').click(); } }
  ]);
  var paletteIdx = 0, paletteItems = commands;
  function renderPalette(filter) {
    var q = (filter || '').toLowerCase();
    paletteItems = commands.filter(function (c) { return c.label.toLowerCase().indexOf(q) >= 0; });
    paletteIdx = Math.min(paletteIdx, Math.max(0, paletteItems.length - 1));
    $('#paletteList').innerHTML = paletteItems.map(function (c, i) {
      return '<li role="option" data-cmd="' + i + '" aria-selected="' + (i === paletteIdx) + '">' +
        esc(c.label) + '<small>' + esc(c.hint) + '</small></li>';
    }).join('') || '<li class="muted">Nenhum comando.</li>';
    $$('#paletteList li[data-cmd]').forEach(function (li) {
      li.addEventListener('click', function () { runPalette(+li.getAttribute('data-cmd')); });
    });
  }
  function openPalette() {
    $('#palette').classList.remove('hidden'); paletteIdx = 0;
    $('#paletteInput').value = ''; renderPalette(''); $('#paletteInput').focus();
  }
  function closePalette() { $('#palette').classList.add('hidden'); }
  function runPalette(i) {
    var cmd = paletteItems[i]; closePalette(); if (cmd) cmd.run();
  }
  $('#openPalette').addEventListener('click', openPalette);
  $('#palette').addEventListener('click', function (ev) { if (ev.target === this) closePalette(); });
  $('#paletteInput').addEventListener('input', function () { paletteIdx = 0; renderPalette(this.value); });
  document.addEventListener('keydown', function (ev) {
    var typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') { ev.preventDefault(); openPalette(); return; }
    if (ev.key === '/' && !typing) { ev.preventDefault(); $('#indicatorSearch').focus(); return; }
    if ($('#palette').classList.contains('hidden')) return;
    if (ev.key === 'Escape') closePalette();
    if (ev.key === 'ArrowDown') { ev.preventDefault(); paletteIdx = Math.min(paletteIdx + 1, paletteItems.length - 1); renderPalette($('#paletteInput').value); }
    if (ev.key === 'ArrowUp') { ev.preventDefault(); paletteIdx = Math.max(paletteIdx - 1, 0); renderPalette($('#paletteInput').value); }
    if (ev.key === 'Enter') { ev.preventDefault(); runPalette(paletteIdx); }
  });

  /* ---------- PWA ---------- */
  var deferredInstall = null;
  window.addEventListener('beforeinstallprompt', function (ev) {
    ev.preventDefault(); deferredInstall = ev; $('#installBtn').classList.remove('hidden');
  });
  $('#installBtn').addEventListener('click', function () {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    deferredInstall.userChoice.then(function () { deferredInstall = null; $('#installBtn').classList.add('hidden'); });
  });
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () { /* offline é bônus, não requisito */ });
  }

  /* sincronização inicial sem bloquear a leitura */
  if (navigator.onLine !== false) window.X7_LIVE.syncAll();
})();
