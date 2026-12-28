/* Punkte werden zu Projekten: Acht Punkte zerfallen in Rasterbilder der Projekte, danach setzen
   sich dieselben Punkte zum A zusammen. Canvas 2D ohne Bibliothek; gezeichnet wird nur, solange
   sich etwas bewegt. Stufe 0 = Punkte, 1 = Projekte, 2 = A. */
(function () {
  'use strict';
  var root = document.querySelector('[data-punkte]'); if (!root) return;
  var feld = root.querySelector('[data-punkte-feld]'), cv = root.querySelector('canvas'), ctx = cv.getContext('2d');
  var labels = [].slice.call(root.querySelectorAll('[data-punkte-p]')), doc = document.documentElement;
  var fx = false; try { fx = localStorage.getItem('fx') === '1' || /[?&]fx=1/.test(location.search); } catch (e) {}
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches && !fx;
  var W = 0, H = 0, DPR = 1, dots = [], farben = [], sprites = [], stufe = -1, t0 = 0, raf = 0, von = null, bereit = false, SZ = 3;

  var rund = function (c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  var weg = function (c, f) { c.globalCompositeOperation = 'destination-out'; f(); c.globalCompositeOperation = 'source-over'; };
  var zug = function (c, p, w) { c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); p.forEach(function (q, i) { c[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); c.stroke(); };
  /* Motive im Feld 100 × 100 */
  var motiv = {
    app: function (c) { rund(c, 28, 2, 44, 96, 9); c.fill(); weg(c, function () { rund(c, 34, 12, 32, 74, 3); c.fill(); }); c.fillRect(38, 18, 24, 15); c.fillRect(38, 40, 24, 5); c.fillRect(38, 51, 17, 5); c.fillRect(39, 70, 6, 12); c.fillRect(47, 62, 6, 20); c.fillRect(55, 66, 6, 16); },
    seite: function (c) { rund(c, 2, 14, 96, 72, 6); c.fill(); weg(c, function () { c.fillRect(8, 30, 84, 50); c.fillRect(10, 20, 5, 4); c.fillRect(19, 20, 5, 4); }); c.beginPath(); c.moveTo(12, 76); c.lineTo(38, 44); c.lineTo(54, 63); c.lineTo(66, 52); c.lineTo(88, 76); c.fill(); c.beginPath(); c.arc(76, 42, 6, 0, 7); c.fill(); },
    katze: function (c) { c.beginPath(); c.moveTo(14, 8); c.lineTo(38, 26); c.lineTo(62, 26); c.lineTo(86, 8); c.lineTo(90, 56); c.bezierCurveTo(90, 82, 70, 94, 50, 94); c.bezierCurveTo(30, 94, 10, 82, 10, 56); c.fill(); weg(c, function () { c.beginPath(); c.ellipse(33, 54, 6, 8, 0, 0, 7); c.ellipse(67, 54, 6, 8, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(44, 68); c.lineTo(56, 68); c.lineTo(50, 76); c.fill(); }); },
    ei: function (c) { c.beginPath(); c.moveTo(50, 3); c.bezierCurveTo(74, 3, 88, 40, 88, 62); c.bezierCurveTo(88, 84, 71, 97, 50, 97); c.bezierCurveTo(29, 97, 12, 84, 12, 62); c.bezierCurveTo(12, 40, 26, 3, 50, 3); c.fill(); weg(c, function () { zug(c, [[27, 58], [30, 42], [38, 27]], 6); }); },
    plakat: function (c) { rund(c, 4, 6, 92, 58, 3); c.fill(); weg(c, function () { c.fillRect(12, 14, 34, 8); c.fillRect(12, 27, 22, 5); c.beginPath(); c.moveTo(12, 57); c.lineTo(42, 38); c.lineTo(58, 50); c.lineTo(74, 32); c.lineTo(88, 57); c.fill(); }); c.fillRect(22, 64, 7, 32); c.fillRect(71, 64, 7, 32); },
    ordner: function (c) { [[4, 0], [36, 0], [68, 0]].forEach(function (o) { rund(c, o[0], 6, 28, 88, 3); c.fill(); weg(c, function () { c.fillRect(o[0] + 7, 18, 14, 24); c.beginPath(); c.arc(o[0] + 14, 76, 6, 0, 7); c.fill(); }); }); },
    ablauf: function (c) { rund(c, 2, 8, 32, 26, 4); c.fill(); rund(c, 66, 8, 32, 26, 4); c.fill(); rund(c, 34, 66, 32, 26, 4); c.fill(); zug(c, [[38, 21], [56, 21]], 6); zug(c, [[82, 38], [82, 79], [74, 79]], 6); zug(c, [[18, 38], [18, 79], [26, 79]], 6); },
    kamera: function (c) { rund(c, 2, 28, 66, 48, 7); c.fill(); c.beginPath(); c.moveTo(72, 46); c.lineTo(98, 30); c.lineTo(98, 74); c.lineTo(72, 58); c.fill(); c.beginPath(); c.arc(20, 18, 11, 0, 7); c.arc(48, 16, 13, 0, 7); c.fill(); weg(c, function () { c.beginPath(); c.arc(35, 52, 12, 0, 7); c.fill(); }); c.beginPath(); c.arc(35, 52, 5, 0, 7); c.fill(); }
  };
  var A = new Path2D('M12.17,21.54l-4.73,3.1H0L12.92,1.59c1.19-2.12,4.24-2.12,5.43,0l12.92,23.05h-6.05l-7.47-4.89,6.3-4.36-9.06-6.27-1.02-.71c-.76-.53-1.8.01-1.8.94v12.19Z');
  var A2 = new Path2D('M31.27 24.64 25.22 24.64 17.75 19.75 25.52 14.38 27.36 17.68Z'), A3 = new Path2D('M21.68 15.39 16.34 18.83 14.45 20.05 13.66 20.56 13.66 10.22 15.29 11.27Z');

  /* Zeichnung in Rasterpunkte zerlegen: Punkte [0..1, 0..1] und Farbwert */
  var bild = function (w, h, malen) {
    var c = document.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d', { willReadFrequently: true }); malen(x);
    return { w: w, h: h, d: x.getImageData(0, 0, w, h).data };
  };
  var raster = function (b, schritt) {
    var w = b.w, h = b.h, d = b.d, out = [];
    for (var j = schritt / 2; j < h; j += schritt) for (var i = schritt / 2; i < w; i += schritt) {
      var o = (Math.floor(j) * w + Math.floor(i)) * 4; if (d[o + 3] > 120) out.push([i / w, j / h, d[o], d[o + 1], d[o + 2]]);
    }
    return out;
  };
  var zufall = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(20261);

  var bauen = function () {
    W = feld.clientWidth; H = feld.clientHeight; if (!W || !H) return;
    var lite = doc.classList.contains('is-lite'), breit = W >= 720;
    DPR = lite ? 1 : Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    var sp = breit ? 4 : 2, ze = Math.ceil(labels.length / sp), zw = W / sp, zh = H / ze, gr = Math.min(zw * .5, zh * (breit ? .56 : .6));
    var alt = dots; dots = [];
    labels.forEach(function (l, n) {
      var cx = (n % sp + .5) * zw, cy = (Math.floor(n / sp) + (breit ? .4 : .38)) * zh;
      l.style.left = cx.toFixed(1) + 'px'; l.style.top = (cy + gr * .5 + (breit ? 14 : 8)).toFixed(1) + 'px';
      raster(bild(200, 200, function (c) { c.scale(2, 2); (motiv[l.getAttribute('data-punkte-p')] || motiv.seite)(c); }), breit ? 200 / 23 : 200 / 19).forEach(function (q) {
        dots.push({ p: [[cx, cy], [cx + (q[0] - .5) * gr, cy + (q[1] - .5) * gr], null], v: zufall(), b: (zufall() - .5) * 2, n: n });
      });
    });
    SZ = Math.max(2.4, gr / (breit ? 23 : 19) * .72);
    // A: so viele Rasterpunkte suchen, wie Projektpunkte da sind, überzählige gleichmässig weglassen
    var ah = Math.min(H * (breit ? .9 : .62), W * (breit ? .5 : .86) / 1.269), aw = ah * 1.269, ax = breit ? W * .64 : W / 2, ay = breit ? H * .48 : H * .4, ziel, s = 13;
    var logo = bild(635, 500, function (c) {
      c.scale(20.29, 20.29); var g = c.createLinearGradient(2, 25, 17, 0); g.addColorStop(0, '#2A6BFF'); g.addColorStop(.5, '#18A4F2'); g.addColorStop(1, '#06DAC5');
      c.fillStyle = g; c.fill(A); c.fillStyle = '#fff'; c.fill(A2); c.fillStyle = '#7DD64D'; c.fill(A3);
    });
    do { s -= .02; ziel = raster(logo, s); } while (ziel.length < dots.length && s > 3);
    var zuviel = ziel.length - dots.length, takt = zuviel > 0 ? ziel.length / zuviel : 0;
    if (takt) ziel = ziel.filter(function (q, i) { return Math.floor(i / takt) === Math.floor((i + 1) / takt) || i === ziel.length - 1 && ziel.length <= dots.length; });
    // Von links nach rechts zuordnen: kurze Wege, und jedes Projekt bringt schon seine spätere Farbe mit
    ziel.sort(function (a, b) { return a[0] - b[0]; }); dots.sort(function (a, b) { return a.p[1][0] - b.p[1][0]; });
    farben = []; var idx = {};
    dots.forEach(function (d, i) {
      var q = ziel[Math.min(ziel.length - 1, i)];
      d.p[2] = [ax + (q[0] - .5) * aw, ay + (q[1] - .5) * ah];
      var key = [q[2], q[3], q[4]].map(function (v) { return Math.min(255, Math.round(v / 24) * 24); }).join(',');
      if (!(key in idx)) { idx[key] = farben.length; farben.push(key); }
      d.c = idx[key];
    });
    dots.sort(function (a, b) { return a.c - b.c; });
    var px = Math.ceil((SZ + 1) * DPR);
    sprites = farben.map(function (f) { var c = document.createElement('canvas'); c.width = c.height = px; var x = c.getContext('2d'); x.fillStyle = 'rgb(' + f + ')'; x.beginPath(); x.arc(px / 2, px / 2, SZ * DPR / 2, 0, 7); x.fill(); return c; });
    bereit = true; if (alt.length || stufe >= 0) { var z = Math.max(0, stufe); dots.forEach(function (d) { d.x = d.p[z][0]; d.y = d.p[z][1]; }); }
    else dots.forEach(function (d) { d.x = d.p[0][0]; d.y = d.p[0][1]; });
    malen();
  };
  var malen = function () {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    var h = (SZ + 1) / 2;
    for (var i = 0; i < dots.length; i++) ctx.drawImage(sprites[dots[i].c], Math.round((dots[i].x - h) * DPR), Math.round((dots[i].y - h) * DPR));
  };
  var DAUER = [900, 1150, 1450];
  var schritt = function (now) {
    raf = 0; var T = (now - t0) / DAUER[stufe], bogen = stufe === 2 ? H * .16 : H * .05;
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i], t = Math.min(1, Math.max(0, (T - d.v * .3) / .7)), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, z = d.p[stufe];
      var dx = z[0] - d.fx, dy = z[1] - d.fy, l = Math.sqrt(dx * dx + dy * dy) || 1, o = Math.sin(e * Math.PI) * bogen * d.b;
      d.x = d.fx + dx * e - dy / l * o; d.y = d.fy + dy * e + dx / l * o;
    }
    malen(); if (T < 1) raf = requestAnimationFrame(schritt);
  };
  var geh = function (s) {
    if (!bereit) bauen(); if (!bereit || s === stufe) return;
    stufe = s; root.setAttribute('data-stufe', s);
    if (ruhig) { dots.forEach(function (d) { d.x = d.p[s][0]; d.y = d.p[s][1]; }); malen(); return; }
    dots.forEach(function (d) { d.fx = d.x; d.fy = d.y; });
    t0 = performance.now(); if (!raf) raf = requestAnimationFrame(schritt);
  };

  /* Folien: Beim Ankommen wachsen die Projekte von selbst, der nächste Anstoss formt das A (deck.js, data-stops) */
  window.__punkte = function (p) { geh(p > .5 ? 2 : 1); };
  /* Handy und Tablet: Der Scrollweg entscheidet */
  var tick = false, lesen = function () {
    tick = false; if (doc.classList.contains('slides')) return;
    var r = feld.getBoundingClientRect(), vh = window.innerHeight; if (r.top > vh || r.bottom < 0) return;
    geh(r.top < vh * .02 ? 2 : (r.top < vh * .62 ? 1 : Math.max(0, stufe)));
  };
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(lesen); } }, { passive: true });
  var rs = null; window.addEventListener('resize', function () { clearTimeout(rs); rs = setTimeout(function () { if (bereit) bauen(); }, 180); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { if (bereit && (Math.abs(feld.clientWidth - W) > 2 || Math.abs(feld.clientHeight - H) > 2)) bauen(); }).observe(feld);
  var init = function () { if (!bereit) bauen(); lesen(); };
  if (window.requestIdleCallback) requestIdleCallback(init, { timeout: 2000 }); else setTimeout(init, 600);
})();
