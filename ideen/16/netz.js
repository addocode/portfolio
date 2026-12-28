/* Orchestrierung als neuronales Netz (schematisch).
   Links meine Fähigkeiten, dann Adam, dahinter das Basiswissen der Sprachmodelle als Schichten
   aus Neuronen, rechts KI-Modelle und Werkzeuge. Signale laufen Schicht um Schicht und kommen zurück.
   Zwei Canvas: Das ruhende Netz wird einmal gezeichnet, pro Bild nur die aktiven Verbindungen. */
(function () {
  'use strict';
  var root = document.querySelector('[data-netz]'); if (!root) return;
  var doc = document.documentElement, orch = root.closest('.orchestra');
  var base = root.querySelector('[data-netz-base]'), live = root.querySelector('[data-netz-live]');
  var bc = base.getContext('2d'), lc = live.getContext('2d'); if (!bc || !lc) return;
  var skillEl = [].slice.call(root.querySelectorAll('[data-skill]')), nodeEl = [].slice.call(root.querySelectorAll('[data-node]'));
  var core = root.querySelector('[data-core]'), caps = {};
  [].forEach.call(root.querySelectorAll('[data-cap]'), function (c) { caps[c.getAttribute('data-cap')] = c; });
  var steps = [].map.call(orch.querySelectorAll('[data-run]'), function (li) {
    return { el: li, n: Number(li.getAttribute('data-n')), s: li.getAttribute('data-s').split(',').filter(Boolean).map(Number) };
  });
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var calm = function () { return mq.matches && !doc.classList.contains('fx'); };
  var lite = function () { return doc.classList.contains('is-lite'); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var rnd = function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
  var GL = '64,176,245', TE = '40,214,214', LI = '125,214,77', W = 0, H = 0, dpr = 1, geo = null, MODELS = 3;

  /* ---- Geometrie ---- */
  var line = function (a, b) { return [a[0], a[1], b[0], b[1]]; };
  var bez = function (e, t) {
    if (e.length === 4) return [e[0] + (e[2] - e[0]) * t, e[1] + (e[3] - e[1]) * t];
    var m = 1 - t, a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, d = t * t * t;
    return [a * e[0] + b * e[2] + c * e[4] + d * e[6], a * e[1] + b * e[3] + c * e[5] + d * e[7]];
  };
  var flip = function (e) { return e.length === 4 ? [e[2], e[3], e[0], e[1]] : [e[6], e[7], e[4], e[5], e[2], e[3], e[0], e[1]]; };
  var trace = function (c, e) { c.moveTo(e[0], e[1]); if (e.length === 4) c.lineTo(e[2], e[3]); else c.bezierCurveTo(e[2], e[3], e[4], e[5], e[6], e[7]); };

  var layout = function () {
    W = root.clientWidth; H = root.clientHeight; if (!W || !H) return false;
    var g = { v: W < 640 }, r = rnd(2026), i, k, a, b;
    var fs = g.v ? 11 : clamp(W * .0148, 12, 18); root.style.setProperty('--nf', fs.toFixed(1) + 'px');
    root.classList.toggle('is-vertical', g.v);
    g.R = g.v ? 30 : clamp(W * .04, 28, 50);
    root.style.setProperty('--nr', g.R.toFixed(1) + 'px');
    var nS = skillEl.length, nN = nodeEl.length, L = g.v ? 4 : 5, cols = 5, rows = 9, U, V, C = [];
    if (g.v) {
      g.skills = skillEl.map(function (_, j) { return [W * (.17 + .33 * (j % 3)), H * (.085 + .085 * Math.floor(j / 3))]; });
      g.adam = [W / 2, H * .285];
      U = [W * .07, -W * .055]; V = [W * .32, 0];
      for (k = 0; k < L; k++) C.push([W / 2, H * (.45 + k * .085)]);
      g.nodes = nodeEl.map(function (_, j) { return [W * (.17 + .33 * (j % 3)), H * (j < MODELS ? .83 : .94)]; });
    } else {
      var xs = Math.max(W * .15, fs * 9.9), xt = W - fs * 9;
      g.skills = skillEl.map(function (_, j) { return [xs, H * (.15 + .7 * j / (nS - 1))]; });
      g.adam = [xs + W * .15, H * .5];
      U = [W * .034, -H * .06]; V = [0, H * .27];
      var x0 = g.adam[0] + W * .13, x1 = xt - W * .1;
      for (k = 0; k < L; k++) C.push([x0 + (x1 - x0) * k / (L - 1), H * .43]);
      g.nodes = nodeEl.map(function (_, j) { return [xt, H * (j < MODELS ? .2 + .16 * j : .68 + .11 * (j - MODELS))]; });
    }
    g.C = C; g.U = U; g.V = V; g.L = L;
    // Neuronen je Schicht: Raster auf einer schräg stehenden Platte
    g.n = C.map(function (c) {
      var out = [];
      for (a = 0; a < cols; a++) for (b = 0; b < rows; b++) {
        var u = a / (cols - 1) * 2 - 1, v = b / (rows - 1) * 2 - 1;
        out.push({ p: [c[0] + u * U[0] + v * V[0], c[1] + u * U[1] + v * V[1]], d: 1 - (u + 1) * .22, b: .25 + r() * .5, u: u, v: v });
      }
      return out;
    });
    g.links = [];
    for (k = 0; k < L - 1; k++) g.n[k].forEach(function (q, j) { for (i = 0; i < 3; i++) g.links.push(line(q.p, g.n[k + 1][clamp(j + Math.round((r() - .5) * 26), 0, 44)].p)); });
    // Fähigkeiten -> Adam, Adam -> Werkzeuge (am Basiswissen vorbei)
    var A = g.adam;
    g.sk = g.skills.map(function (s) { return g.v ? [s[0], s[1], s[0], (s[1] + A[1]) / 2 + 8, A[0], A[1] - g.R * 2, A[0], A[1]] : [s[0], s[1], s[0] + (A[0] - s[0]) * .55, s[1], A[0] - (A[0] - s[0]) * .5, A[1], A[0], A[1]]; });
    g.tool = {};
    for (i = MODELS; i < nN; i++) { var t = g.nodes[i], sd = i === nN - 1 || i === MODELS + 1 ? 1 : -1;
      g.tool[i] = g.v ? [A[0], A[1], W / 2 + sd * W * .78, H * .42, W / 2 + sd * W * .56, H * .84, t[0], t[1] - 2] : [A[0], A[1], A[0] + W * .1, t[1] + H * .06, A[0] + W * .22, t[1], t[0], t[1]]; }
    // Aktive Pfade durch das Netz, je Modell eine eigene Spur
    g.path = [];
    for (var m = 0; m < MODELS; m++) {
      var q = rnd(77 + m * 311), size = [7, 9, 10, 8, 5].slice(0, L); size[L - 1] = 5;
      var sets = g.n.map(function (ns, kk) {
        var mid = (m - 1) * .55 * (kk + 1) / L, pool = ns.filter(function (o) { return Math.abs(o.v - mid) < .62; }), s = [];
        while (s.length < size[kk] && pool.length) s.push(pool.splice(Math.floor(q() * pool.length), 1)[0]);
        return s;
      });
      var ed = [], hot = [];
      sets[0].forEach(function (o) { ed.push({ s: 1, l: 1, e: line(A, o.p) }); });
      for (k = 0; k < L; k++) sets[k].forEach(function (o, j) {
        hot.push({ s: 2 + k, p: o.p, d: o.d });
        if (k < L - 1) for (var z = 0; z < 2; z++) ed.push({ s: 2 + k, l: 1, e: line(o.p, sets[k + 1][(j * 2 + z * 3 + Math.floor(q() * 2)) % sets[k + 1].length].p) });
        else ed.push({ s: 2 + k, l: 1, e: line(o.p, g.nodes[m]) });
      });
      g.path.push({ ed: ed, hot: hot, end: L + 2 });
    }
    geo = g; return true;
  };

  /* ---- Ruhendes Netz ---- */
  var rgba = function (a) { return 'rgba(' + GL + ',' + a + ')'; };
  var drawBase = function (q) { // q: Aufbau 0..1, das Netz entsteht von links nach rechts
    var g = geo, c = bc, L = g.L, k;
    var on = function (at) { return clamp((q * 1.35 - at) / .35, 0, 1); };
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    // Lichthof hinter dem Netz, läuft vor den Rändern aus
    var mid = g.C[(L - 1) >> 1], rx = Math.min(mid[0], W - mid[0]) * (g.v ? 1 : 1.05), ry = Math.min(mid[1], H - mid[1]);
    c.save(); c.translate(mid[0], mid[1]); c.scale(rx, ry);
    var rad = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    rad.addColorStop(0, rgba(.2 * on(.2))); rad.addColorStop(.5, rgba(.08 * on(.2))); rad.addColorStop(1, rgba(0)); c.fillStyle = rad; c.fillRect(-1, -1, 2, 2); c.restore();
    var batch = function (list, a, w) { if (a <= 0) return; c.globalAlpha = a; c.lineWidth = w; c.strokeStyle = rgba(1); c.beginPath(); list.forEach(function (e) { trace(c, e); }); c.stroke(); c.globalAlpha = 1; };
    batch(g.sk, .34 * on(0), 1.1);
    batch(Object.keys(g.tool).map(function (i) { return g.tool[i]; }), .22 * on(.5), 1);
    batch(g.n[0].map(function (o) { return line(g.adam, o.p); }), .09 * on(.15), 1);
    batch(g.links, .15 * on(.45), .8);
    for (var m = 0; m < MODELS; m++) batch(g.n[L - 1].filter(function (o, i) { return (i + m) % 3 === 0; }).map(function (o) { return line(o.p, g.nodes[m]); }), .1 * on(.9), .8);
    g.C.forEach(function (p, i) {
      var s = on(.25 + .6 * i / L); if (!s) return;
      var f = g.v ? [1.1, 1.35] : [1.35, 1.1], ux = g.U[0] * f[0], uy = g.U[1] * f[0], vx = g.V[0] * f[1], vy = g.V[1] * f[1];
      c.beginPath(); c.moveTo(p[0] - ux - vx, p[1] - uy - vy); c.lineTo(p[0] + ux - vx, p[1] + uy - vy); c.lineTo(p[0] + ux + vx, p[1] + uy + vy); c.lineTo(p[0] - ux + vx, p[1] - uy + vy); c.closePath();
      c.fillStyle = rgba(.055 * s); c.fill(); c.strokeStyle = rgba(.3 * s); c.lineWidth = 1; c.stroke();
      g.n[i].forEach(function (o) { c.globalAlpha = s * o.b; c.fillStyle = rgba(1); c.beginPath(); c.arc(o.p[0], o.p[1], (g.v ? 1.7 : clamp(W * .0029, 2.2, 3.8)) * o.d, 0, 7); c.fill(); }); c.globalAlpha = 1;
    });
    g.skills.concat(g.nodes).forEach(function (p, i) { c.globalAlpha = on(i < g.skills.length ? 0 : .9); c.fillStyle = '#142D54'; c.strokeStyle = rgba(1); c.lineWidth = 1.6; c.beginPath(); c.arc(p[0], p[1], g.v ? 4 : 5.5, 0, 7); c.fill(); c.stroke(); }); c.globalAlpha = 1;
  };

  /* ---- Signale ---- */
  var glow = function (col) { var s = document.createElement('canvas'); s.width = s.height = 48; var x = s.getContext('2d'), g = x.createRadialGradient(24, 24, 0, 24, 24, 24); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.16, 'rgba(' + col + ',.95)'); g.addColorStop(.4, 'rgba(' + col + ',.28)'); g.addColorStop(1, 'rgba(' + col + ',0)'); x.fillStyle = g; x.fillRect(0, 0, 48, 48); return s; };
  var blue = glow(TE), lime = glow(LI);
  var dot = function (img, x, y, r, a) { if (a <= .01) return; lc.globalAlpha = Math.min(1, a); lc.drawImage(img, x - r, y - r, r * 2, r * 2); };
  // Ein Ablauf: Kanten mit Startzeit s und Dauer l (in Schichten), Neuronen leuchten beim Durchlauf auf
  var flowFor = function (sk, n, all) {
    var g = geo, ed = [], hot = [], back = [], end = 1;
    sk.forEach(function (i) { hot.push({ s: 0, p: g.skills[i], d: 1.7 }); ed.push({ s: 0, l: 1, e: g.sk[i], w: 1.8 }); });
    var add = function (m) {
      if (m < MODELS) {
        var P = g.path[m]; end = Math.max(end, P.end);
        ed = ed.concat(P.ed); hot = hot.concat(P.hot, [{ s: P.end, p: g.nodes[m], d: 2 }]);
        P.ed.forEach(function (o, i) { if (i % 3 === 0 || o.s === 1 && i % 2 === 0) back.push({ s: P.end - o.s - o.l, l: o.l, e: flip(o.e) }); });
      } else {
        end = Math.max(end, 5); ed.push({ s: 1, l: 4, e: g.tool[m], w: 1.8, many: 3 }); hot.push({ s: 5, p: g.nodes[m], d: 2 });
        back.push({ s: 0, l: 4, e: flip(g.tool[m]), many: 2 });
      }
    };
    if (all) nodeEl.forEach(function (_, m) { add(m); }); else if (n >= 0) add(n);
    return { ed: ed, hot: hot, back: back, end: end, t: 0, a: 1, out: false, thin: !!all };
  };
  var flows = [], build = 0, seen = false, raf = 0, last = 0, shown = false;
  var drawLive = function (still) {
    var g = geo, c = lc; if (!g) return;
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.lineCap = 'round';
    flows.forEach(function (f) {
      var w = still ? 99 : f.t, HOLD = 1.2, wb = (w - f.end - HOLD) * 1.35, backLen = f.end - (f.back.length && f.end > 6 ? 1 : 1);
      var rest = [], fat = [];
      f.ed.forEach(function (o) {
        var t = (w - o.s) / o.l; if (t <= 0) return;
        if (t >= 1) { (o.w ? fat : rest).push(o.e); return; }
        // Spur hinter dem Signal
        var p = bez(o.e, t), z = bez(o.e, Math.max(0, t - .35));
        if (o.e.length === 4) { c.globalAlpha = .75 * f.a; c.strokeStyle = 'rgba(' + TE + ',1)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(z[0], z[1]); c.lineTo(p[0], p[1]); c.stroke(); }
        for (var i = 0; i < (o.many || (o.e.length > 4 ? 3 : 1)); i++) { var tt = t - i * .07; if (tt > 0) { p = bez(o.e, tt); dot(blue, p[0], p[1], (g.v ? 6 : 9) - i * 2, f.a * (1 - i * .25)); } }
      });
      [[rest, f.thin ? .16 : .34, 1], [fat, .75, 1.8]].forEach(function (b) { if (!b[0].length) return; c.globalAlpha = b[1] * f.a; c.strokeStyle = 'rgba(' + TE + ',1)'; c.lineWidth = b[2]; c.beginPath(); b[0].forEach(function (e) { trace(c, e); }); c.stroke(); });
      f.hot.forEach(function (o) { var t = w - o.s; if (t < 0) return; var pop = still ? 0 : Math.max(0, 1 - t / 1.4); dot(blue, o.p[0], o.p[1], ((g.v ? 5 : 8) + pop * 7) * o.d, f.a * (.62 + .38 * pop)); });
      if (still) return;
      // Rücklauf: Ergebnisse kommen zu Adam zurück
      if (wb > 0) f.back.forEach(function (o) { var t = (wb - Math.max(0, o.s)) / o.l; for (var i = 0; i < (o.many || 1); i++) { var tt = t - i * .09; if (tt > 0 && tt < 1) { var p = bez(o.e, tt); dot(lime, p[0], p[1], (g.v ? 5 : 8) - i, f.a); } } });
      // Adam antwortet mit einem Ring, wenn Signale ankommen
      [w - 1, wb - backLen].forEach(function (t) { if (t > 0 && t < 1.8 && (f.back.length || t === w - 1)) { t /= 1.8; c.globalAlpha = (1 - t) * .7 * f.a; c.strokeStyle = 'rgb(' + (t === w - 1 ? TE : LI) + ')'; c.lineWidth = 1.5; c.beginPath(); c.arc(g.adam[0], g.adam[1], g.R * (1 + t * .75), 0, 7); c.stroke(); } });
      if (w > f.end + HOLD + (f.back.length ? backLen / 1.35 + 1.6 : 1.4)) f.t = f.back.length ? .35 : 0; // Ablauf wiederholt sich
    });
    c.globalAlpha = 1;
  };
  var tick = function (now) {
    raf = 0; if (!shown || !geo) return;
    if (lite() && now - last < 30) { raf = requestAnimationFrame(tick); return; }
    var dt = Math.min(.06, (now - (last || now)) / 1000); last = now;
    if (build < 1) { build = Math.min(1, build + dt / 1.5); drawBase(lite() ? 1 : build); }
    if (build > .3) flows.forEach(function (f) { f.t += dt * 3.6; if (f.out) f.a -= dt * 3; });
    flows = flows.filter(function (f) { return f.a > 0; });
    drawLive(false);
    raf = requestAnimationFrame(tick);
  };
  var wake = function () {
    if (!geo) return;
    if (calm()) { if (build < 1) { build = 1; drawBase(1); } flows = flows.filter(function (f) { return !f.out; }); drawLive(true); return; }
    if (!raf) { last = 0; raf = requestAnimationFrame(tick); }
  };

  /* ---- Zustand: Schritt des Ablaufs oder gewählter Punkt ---- */
  var cur = -1, pick = null;
  var play = function (sk, n, all) {
    flows.forEach(function (f) { f.out = true; }); if (geo) flows.push(flowFor(sk, n, all));
    skillEl.forEach(function (b, i) { b.classList.toggle('is-on', sk.indexOf(i) >= 0); });
    nodeEl.forEach(function (b, i) { b.classList.toggle('is-on', all || i === n); });
    if (shown) wake();
  };
  var setStep = function (k, force) {
    k = clamp(k, 0, steps.length - 1); if (k === cur && !force) return; cur = k;
    var s = steps[k];
    steps.forEach(function (o, i) { o.el.classList.toggle('is-on', i === k); o.el.classList.toggle('is-done', i < k); o.el.classList.remove('is-rel'); });
    orch.style.setProperty('--run', k / (steps.length - 1));
    play(s.s, s.n, s.n < 0 && k > 0);
  };
  var clearPick = function () { if (pick === null) return; pick = null; root.classList.remove('is-pick'); setStep(cur, true); };
  var choose = function (key, sk, n, rel) {
    if (pick === key) { clearPick(); return; }
    pick = key; root.classList.add('is-pick'); play(sk, n, false);
    steps.forEach(function (o) { o.el.classList.remove('is-on'); o.el.classList.toggle('is-rel', rel(o)); });
  };
  skillEl.forEach(function (b, i) { b.addEventListener('click', function () { choose('s' + i, [i], -1, function (o) { return o.s.indexOf(i) >= 0; }); }); });
  nodeEl.forEach(function (b, i) { b.addEventListener('click', function () {
    var sk = []; steps.forEach(function (o) { if (o.n === i) sk = o.s; });
    choose('n' + i, sk, i, function (o) { return o.n === i; });
  }); });
  steps.forEach(function (o, i) { o.el.addEventListener('click', function () { pick = null; root.classList.remove('is-pick'); setStep(i, true); }); });
  var pY = 0;
  window.addEventListener('scroll', function () { if (pick !== null && Math.abs(window.scrollY - pY) > 40) clearPick(); if (pick === null) pY = window.scrollY; }, { passive: true });
  window.__netz = function (p) { if (pick === null) setStep(Math.floor(clamp(p * 1.08, 0, .999) * steps.length)); };

  /* ---- Einrichten ---- */
  var place = function (el, p) { el.style.left = p[0].toFixed(1) + 'px'; el.style.top = p[1].toFixed(1) + 'px'; };
  var setup = function () {
    var w = root.clientWidth, h = root.clientHeight; if (!w || !h || (w === W && h === H)) return;
    if (!layout()) return;
    dpr = lite() ? 1 : Math.min(2, window.devicePixelRatio || 1);
    [base, live].forEach(function (c) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
    skillEl.forEach(function (b, i) { place(b, geo.skills[i]); }); nodeEl.forEach(function (b, i) { place(b, geo.nodes[i]); }); place(core, geo.adam);
    if (!geo.v) { var top = geo.C[0]; place(caps.skills, [geo.skills[0][0], H * .02]); place(caps.net, [(top[0] + geo.C[geo.L - 1][0]) / 2, H * .02]); place(caps.ki, [geo.nodes[0][0], H * .02]); place(caps.tool, [geo.nodes[MODELS][0], H * .605]); }
    else { place(caps.skills, [W / 2, H * .015]); place(caps.net, [W / 2, H * .365]); place(caps.ki, [W / 2, H * .775]); place(caps.tool, [W / 2, H * .888]); }
    drawBase(seen ? (build = 1) : 0); flows = [];
    if (cur < 0) setStep(0); else setStep(cur, true);
    drawLive(calm());
  };
  setup();
  var rs = null;
  window.addEventListener('resize', function () { clearTimeout(rs); rs = setTimeout(setup, 180); });
  if (window.ResizeObserver) new ResizeObserver(function () { clearTimeout(rs); rs = setTimeout(setup, 60); }).observe(root);
  new IntersectionObserver(function (en) {
    shown = en[en.length - 1].isIntersecting;
    if (shown) { setup(); seen = true; wake(); }
  }, { threshold: .15 }).observe(root);
  // Handy: Ablauf läuft von selbst weiter, dort gibt es keinen Scrollweg
  setInterval(function () { if (shown && pick === null && !calm() && !doc.classList.contains('slides')) setStep((cur + 1) % steps.length); }, 5200);
})();
