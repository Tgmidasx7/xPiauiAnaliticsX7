/* Laboratório X7 — funções puras e testáveis (Dijkstra, Monte Carlo,
   Pareto, Haversine, validação de dado vivo). Sem rede, sem DOM. */
(function (global) {
  'use strict';
  var ROAD_FACTOR = 1.25;

  function haversineKm(a, b) {
    var R = 6371, rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function buildGraph(poles, edges) {
    var byName = {}, graph = {};
    poles.forEach(function (p) { byName[p.name] = p; graph[p.name] = []; });
    edges.forEach(function (e) {
      var a = byName[e[0]], b = byName[e[1]];
      if (!a || !b) return;
      var km = haversineKm(a, b) * ROAD_FACTOR;
      graph[a.name].push({ to: b.name, km: km });
      graph[b.name].push({ to: a.name, km: km });
    });
    return graph;
  }

  function dijkstra(graph, start, goal) {
    var dist = {}, prev = {}, visited = {}, queue = [start];
    Object.keys(graph).forEach(function (n) { dist[n] = Infinity; });
    if (!(start in graph) || !(goal in graph)) return null;
    dist[start] = 0;
    while (queue.length) {
      queue.sort(function (x, y) { return dist[x] - dist[y]; });
      var node = queue.shift();
      if (visited[node]) continue;
      visited[node] = true;
      if (node === goal) break;
      graph[node].forEach(function (edge) {
        var alt = dist[node] + edge.km;
        if (alt < dist[edge.to]) { dist[edge.to] = alt; prev[edge.to] = node; queue.push(edge.to); }
      });
    }
    if (!isFinite(dist[goal])) return null;
    var path = [goal], cur = goal;
    while (cur !== start) { cur = prev[cur]; if (!cur) return null; path.unshift(cur); }
    return { path: path, km: dist[goal] };
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gaussian(rng) {
    var u = Math.max(rng(), 1e-12), v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  function percentile(sorted, p) {
    if (!sorted.length) return NaN;
    var idx = Math.min(sorted.length - 1, Math.max(0, Math.floor(p * sorted.length)));
    return sorted[idx];
  }

  /* Monte Carlo geométrico reproduzível: mesma semente, mesmo resultado. */
  function monteCarlo(opts) {
    var start = opts.start, years = opts.years, paths = opts.paths || 500;
    var mean = opts.mean, vol = opts.vol, rng = mulberry32(opts.seed || 20261219);
    var byYear = [];
    for (var y = 0; y <= years; y++) byYear.push([]);
    for (var i = 0; i < paths; i++) {
      var value = start;
      byYear[0].push(value);
      for (var t = 1; t <= years; t++) {
        value *= Math.exp((mean - 0.5 * vol * vol) + vol * gaussian(rng));
        byYear[t].push(value);
      }
    }
    return byYear.map(function (values, idx) {
      var sorted = values.slice().sort(function (a, b) { return a - b; });
      return { year: opts.startYear + idx, p10: percentile(sorted, 0.10),
               p50: percentile(sorted, 0.50), p90: percentile(sorted, 0.90) };
    });
  }

  function weightedScore(scenario, weights) {
    var total = 0, wsum = 0;
    Object.keys(weights).forEach(function (k) {
      total += (scenario.scores[k] || 0) * weights[k]; wsum += weights[k];
    });
    return wsum ? total / wsum : 0;
  }

  /* Fronteira de Pareto: ninguém domina em todas as dimensões. */
  function paretoFrontier(scenarios) {
    var dims = Object.keys(scenarios[0].scores);
    return scenarios.filter(function (s) {
      return !scenarios.some(function (other) {
        if (other === s) return false;
        var allGte = dims.every(function (d) { return other.scores[d] >= s.scores[d]; });
        var anyGt = dims.some(function (d) { return other.scores[d] > s.scores[d]; });
        return allGte && anyGt;
      });
    }).map(function (s) { return s.name; });
  }

  function lrfProjection(opts) {
    var rows = [], rcl = opts.rcl, dcl = opts.dcl;
    for (var i = 0; i <= opts.years; i++) {
      rows.push({ year: opts.startYear + i, rcl: rcl, dcl: dcl, ratio: (dcl / rcl) * 100 });
      rcl *= 1 + opts.rclGrowth; dcl *= 1 + opts.dclGrowth;
    }
    return rows;
  }

  /* Validação de dado vivo: rejeita não-número, fora de faixa e data futura. */
  function validateLive(value, date, range, now) {
    var n = typeof value === 'number' ? value : parseFloat(String(value).replace(',', '.'));
    if (!isFinite(n)) return { ok: false, reason: 'valor não numérico' };
    if (range && (n < range[0] || n > range[1])) return { ok: false, reason: 'fora da faixa plausível' };
    if (date) {
      var d = date instanceof Date ? date : new Date(date);
      if (isNaN(d.getTime())) return { ok: false, reason: 'data inválida' };
      var limit = new Date((now || new Date()).getTime() + 36 * 3600 * 1000);
      if (d > limit) return { ok: false, reason: 'data futura rejeitada' };
    }
    return { ok: true, value: n };
  }

  function parseBrDate(str) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(str || '').trim());
    if (!m) return null;
    return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  }

  var api = { ROAD_FACTOR: ROAD_FACTOR, haversineKm: haversineKm, buildGraph: buildGraph,
    dijkstra: dijkstra, mulberry32: mulberry32, monteCarlo: monteCarlo,
    weightedScore: weightedScore, paretoFrontier: paretoFrontier,
    lrfProjection: lrfProjection, validateLive: validateLive, parseBrDate: parseBrDate };
  global.X7_LAB = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
