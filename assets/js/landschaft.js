/* Landschaft zur Bahnlinie: Modellbau-Szene in Schrägprojektion (Pseudo-3D).
   Alles besteht aus denselben Flächen mit drei Helligkeiten (oben, vorne, rechts), ohne Konturen.
   Gezeichnet wird je einmal auf Canvas; bewegt werden danach nur noch die fertigen Bilder. */
(function () {
  'use strict';
  var KX = .55, KY = .42, SL = .13;            // Tiefe nach rechts oben, Gleis leicht auf uns zu
  var GAP = 330, ZT = 40;                       // Abstand der Stationen, Höhe des Bahndamms
  var X0 = -900, X1 = 2620;                     // Ausdehnung der Szene entlang des Gleises
  var ICE = [244, 248, 252];
  var rgb = function (c) { return 'rgb(' + c.map(Math.round).join(',') + ')'; };
  var mix = function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  var px = function (x, y) { return x + y * KX; };
  var py = function (x, y, z) { return x * SL - y * KY - z; };

  /* Tageszeit: Links beginnt die Fahrt am hellen Tag, rechts endet sie in der blauen Stunde.
     Das Licht steckt fest in der gezeichneten Landschaft und kostet beim Fahren nichts. 0 = Tag, 1 = Abend. */
  var eve = function (x) { var t = Math.min(1, Math.max(0, (x - GAP * 1.1) / (GAP * 3.7))); return t * t * (3 - 2 * t); };
  var DUSK = '24,72,156';
  var schatten = function (x) { return .55 + .95 * eve(x); }; // Schattenlänge je Höhe

  /* Materialien: [oben, vorne, rechts] */
  var M = {
    weiss: ['#FFFFFF', '#E7F0F8', '#BFD4E6'],
    stein: ['#ECF3F8', '#D2E2EF', '#ABC6DC'],
    blau: ['#4FB4F0', '#1B86E0', '#0B5BC8'],
    tief: ['#1B86E0', '#0B5BC8', '#0B40A8'],
    hell: ['#E0EFFB', '#BFDBF2', '#94BFE3'],
    nacht: ['#2A4675', '#142D54', '#0E2143']
  };

  var Pen = function (ctx) {
    var P = {};
    P.poly = function (pts, fill) {
      ctx.beginPath();
      for (var i = 0; i < pts.length; i++) ctx[i ? 'lineTo' : 'moveTo'](px(pts[i][0], pts[i][1]), py(pts[i][0], pts[i][1], pts[i][2]));
      ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
      ctx.strokeStyle = fill; ctx.lineWidth = .35; ctx.stroke(); // schliesst Haarfugen zwischen Flächen
    };
    P.front = function (x, y, z, w, h, f) { P.poly([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]], f); };
    P.side = function (x, y, z, d, h, f) { P.poly([[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]], f); };
    P.top = function (x, y, z, w, d, f) { P.poly([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], f); };
    P.box = function (x, y, z, w, d, h, m) { P.front(x, y, z, w, h, m[1]); P.side(x + w, y, z, d, h, m[2]); P.top(x, y, z + h, w, d, m[0]); };
    P.gable = function (x, y, z, w, d, h, m) { // First entlang des Gleises
      P.poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d / 2, z + h]], m[2]);
      P.poly([[x, y, z], [x + w, y, z], [x + w, y + d / 2, z + h], [x, y + d / 2, z + h]], m[0]);
    };
    P.sx = 0; // Standort entlang des Gleises, bestimmt die Schattenlänge
    P.shade = function (x, y, z, w, d, l) { l *= .7 + .75 * eve(P.sx + x); P.poly([[x + w, y, z], [x + w + l, y - l * .25, z], [x + w + l, y + d - l * .25, z], [x + w, y + d, z]], 'rgba(14,56,128,.11)'); P.poly([[x, y, z], [x + w, y, z], [x + w + l, y - l * .25, z], [x + l, y - l * .25, z]], 'rgba(14,56,128,.11)'); };
    // Schlagschatten als eine einzige Fläche (überlagerte Umrisse, ohne doppelte Abdunklung)
    P.cast = function (rings, fill) {
      ctx.beginPath();
      rings.forEach(function (r) { r.forEach(function (c, i) { ctx[i ? 'lineTo' : 'moveTo'](px(c[0], c[1]), py(c[0], c[1], 0)); }); ctx.closePath(); });
      ctx.fillStyle = fill; ctx.fill('nonzero');
    };
    P.plane = function (x, y, z, fn) { // Zeichnen auf der Vorderfläche (Ursprung oben links)
      ctx.save(); ctx.transform(1, SL, 0, 1, px(x, y), py(x, y, z)); fn(ctx); ctx.restore();
    };
    return P;
  };

  var rnd = function (seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; };

  /* Berg aus gestapelten Höhenschichten, wie das Kompetenz-Relief */
  var hill = function (P, h) {
    var N = 44, r = rnd(h.seed), a1 = r() * 6.3, a2 = r() * 6.3, a3 = r() * 6.3, fade = Math.min(.94, Math.max(0, (h.y - 210) / 440));
    var step = 15, L = schatten(h.x), rings = [], lay;
    var ringAt = function (k, ox, oy) {
      var s = Math.pow(1 - k / h.n, .82), ring = [];
      for (var i = 0; i < N; i++) {
        var t = i / N * Math.PI * 2, w = 1 + .13 * Math.sin(2 * t + a1 + k * .12) + .08 * Math.sin(3 * t + a2 - k * .1) + .04 * Math.sin(5 * t + a3);
        ring.push([h.x + Math.cos(t) * h.r * s * w + k * h.dx + ox, h.y + Math.sin(t) * h.r * .72 * s * w + oy]);
      }
      return ring;
    };
    for (lay = 0; lay < h.n; lay += .5) rings.push(ringAt(lay, lay * step * L, -lay * step * L * .42));
    P.cast(rings, 'rgba(14,56,128,' + (.13 * (1 - fade)).toFixed(3) + ')');
    for (var k = 0; k < h.n; k++) {
      var s = Math.pow(1 - k / h.n, .82), ring = [];
      for (var i = 0; i < N; i++) {
        var t = i / N * Math.PI * 2, w = 1 + .13 * Math.sin(2 * t + a1 + k * .12) + .08 * Math.sin(3 * t + a2 - k * .1) + .04 * Math.sin(5 * t + a3);
        ring.push([h.x + Math.cos(t) * h.r * s * w + k * h.dx, h.y + Math.sin(t) * h.r * .72 * s * w]);
      }
      var z0 = k * step, z1 = z0 + step, up = k / Math.max(1, h.n - 1);
      for (i = 0; i < N; i++) {
        var p = ring[i], q = ring[(i + 1) % N], nx = q[1] - p[1], ny = p[0] - q[0], len = Math.sqrt(nx * nx + ny * ny) || 1;
        if (ny / len > .35 && nx / len < .2) continue; // abgewandte Kante
        var lit = .5 - .5 * (nx / len) * .9 + (-ny / len) * .12;
        P.poly([[p[0], p[1], z0], [q[0], q[1], z0], [q[0], q[1], z1], [p[0], p[1], z1]], rgb(mix(mix([136, 182, 214], [202, 225, 240], Math.min(1, Math.max(0, lit))), ICE, fade)));
      }
      P.poly(ring.map(function (c) { return [c[0], c[1], z1]; }), rgb(mix(z1 > 62 ? [255, 255, 255] : mix([190, 219, 234], [216, 234, 245], up), ICE, fade)));
      // Schnee liegt nur auf flachen Stellen in der Höhe, die Flanken bleiben Fels
    }
  };

  var tree = function (P, x, y, z, s, fade) {
    var L = rgb(mix([112, 200, 208], ICE, fade)), R = rgb(mix([38, 138, 176], ICE, fade));
    var l = 20 * s * schatten(x);
    P.poly([[x - 4 * s, y - 1, z], [x + 4 * s, y - 1, z], [x + l, y - l * .42, z]], 'rgba(14,56,128,' + (.17 * (1 - fade)).toFixed(3) + ')');
    [[0, 6.2, 11], [6, 4.8, 10], [11.5, 3.2, 9]].forEach(function (t) {
      P.poly([[x - t[1] * s, y, z + t[0] * s], [x + t[1] * .15 * s, y, z + (t[0] - 1) * s], [x, y, z + (t[0] + t[2]) * s]], L);
      P.poly([[x + t[1] * .15 * s, y, z + (t[0] - 1) * s], [x + t[1] * s, y, z + t[0] * s], [x, y, z + (t[0] + t[2]) * s]], R);
    });
  };

  var rivers = [{ x: 826, w: 74 }, { x: 1486, w: 44 }];
  var riverAt = function (rv, y) { return rv.x + Math.sin(y / 95 + rv.x) * 26 - y * .22; };
  var wet = function (x, y, pad) { return rivers.some(function (v) { return Math.abs(x - riverAt(v, y)) < v.w + pad; }); };

  var schein = function (ctx, X, Y, r, a, c) {
    var g = ctx.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, 'rgba(' + c + ',' + a.toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + c + ',0)');
    ctx.fillStyle = g; ctx.fillRect(X - r, Y - r, 2 * r, 2 * r);
  };
  var lampe = function (P, ctx, x, y, z, ev) {
    P.box(x, y, z, 1.8, 1.8, 30, ['#7E9CC0', '#56779F', '#3A5C8A']); P.box(x - 3, y - 1, z + 30, 8, 4, 2.4, ['#7E9CC0', '#56779F', '#3A5C8A']);
    if (ev < .25) return;
    var X = px(x, y), Y = py(x, y, z + 28); schein(ctx, X, Y, 26, .5 * ev, '255,236,178');
    P.front(x - 2, y - 1.1, z + 28.6, 6, 1.6, 'rgba(255,244,205,' + ev.toFixed(2) + ')');
    ctx.save(); ctx.translate(px(x + 2, y), py(x + 2, y, z)); ctx.scale(1, .34); schein(ctx, 0, 0, 34, .42 * ev, '255,236,178'); ctx.restore();
  };

  var world = function (ctx, n) {
    var P = Pen(ctx), r = rnd(4711), i, x, y;
    // CAD-Raster liegt auf dem Boden der Landschaft und läuft weich aus
    ctx.lineWidth = 1;
    for (x = X0; x <= X1; x += 66) for (y = -360; y < 420; y += 60) {
      ctx.strokeStyle = 'rgba(31,119,166,' + (.13 * (1 - Math.abs(y - 0) / 440)).toFixed(3) + ')';
      ctx.beginPath(); ctx.moveTo(px(x, y), py(x, y, 0)); ctx.lineTo(px(x, y + 60), py(x, y + 60, 0)); ctx.stroke();
    }
    for (y = -360; y <= 420; y += 60) { ctx.strokeStyle = 'rgba(31,119,166,' + (.12 * (1 - Math.abs(y) / 440)).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(px(X0, y), py(X0, y, 0)); ctx.lineTo(px(X1, y), py(X1, y, 0)); ctx.stroke(); }
    // Wasser
    rivers.forEach(function (v) {
      for (var yy = 330; yy > -380; yy -= 10) {
        var f = Math.min(1, Math.max(0, (yy - 120) / 210, (-yy - 160) / 220)), a = riverAt(v, yy), b = riverAt(v, yy - 10.5);
        if (f >= 1) continue;
        P.poly([[a - v.w - 5, yy, 0], [a + v.w + 5, yy, 0], [b + v.w + 5, yy - 10.5, 0], [b - v.w - 5, yy - 10.5, 0]], rgb(mix([212, 232, 246], ICE, f)));
        P.poly([[a - v.w, yy, 0], [a + v.w, yy, 0], [b + v.w, yy - 10.5, 0], [b - v.w, yy - 10.5, 0]], rgb(mix([104, 203, 226], ICE, f)));
      }
      for (var g = 0; g < 9; g++) { yy = 100 - g * 30; a = riverAt(v, yy) + (g % 3 - 1) * v.w * .45; P.poly([[a - 15, yy, 0], [a + 13, yy, 0], [a + 9, yy - 2.4, 0], [a - 11, yy - 2.4, 0]], 'rgba(255,255,255,.65)'); }
    });
    // Berge und Bäume von hinten nach vorne
    var items = [];
    for (i = 0; i < 24; i++) { x = X0 - 260 + i * 152 + r() * 60; y = 520 + r() * 90; items.push({ y: y, h: { x: x, y: y, r: 120 + r() * 60, n: 6 + Math.floor(r() * 4), dx: r() * 3, seed: 90 + i * 37 } }); }
    for (i = 0; i < 17; i++) { x = X0 - 60 + i * 212 + r() * 90; y = 335 + r() * 70; if (!wet(x, y, 70)) items.push({ y: y, h: { x: x, y: y, r: 95 + r() * 55, n: 4 + Math.floor(r() * 4), dx: r() * 3, seed: 500 + i * 53 } }); }
    for (i = 0; i < 230; i++) { x = X0 + r() * (X1 - X0); y = 175 + r() * 170; if (!wet(x, y, 16)) items.push({ y: y, t: [x, y, .9 + r() * .7] }); }
    items.sort(function (a, b) { return b.y - a.y; });
    var hills = items.filter(function (o) { return o.h; }).map(function (o) { return o.h; });
    items.forEach(function (o) {
      if (o.h) { hill(P, o.h); return; }
      var on = hills.some(function (h) { var dx = (o.t[0] - h.x) / (h.r * 1.25), dy = (o.t[1] - h.y) / (h.r * .92); return dx * dx + dy * dy < 1; });
      if (!on) tree(P, o.t[0], o.t[1], 0, o.t[2], Math.max(0, (o.t[1] - 200) / 300));
    });
    // Perrons
    for (i = 0; i < n; i++) { P.shade(i * GAP - 96, 24, 0, 192, 132, 26); P.box(i * GAP - 96, 24, 0, 192, 132, ZT - 3, ['#DDE9F3', '#D2E2EF', '#CADCEA']); P.top(i * GAP - 96, 24, ZT - 2.8, 192, 5, '#FFFFFF'); }
    // Damm und Viadukt
    P.poly([[X0, -17, 0], [X1, -17, 0], [X1, -44, 0], [X0, -44, 0]], 'rgba(14,56,128,.06)');
    P.front(X0, -17, 0, X1 - X0, ZT - 5, M.stein[1]);
    rivers.forEach(function (v) {
      var c = riverAt(v, -17), k = Math.round(v.w / 17), w = 34;
      for (var q = -k; q < k; q++) {
        var ax = c + q * w + 4, aw = w - 8, pts = [[ax, -17, 0]], bk = [[ax, -17, 0]];
        for (var s = 0; s <= 12; s++) { var th = Math.PI - s / 12 * Math.PI; pts.push([ax + aw / 2 + Math.cos(th) * aw / 2, -17, 15 + Math.sin(th) * aw / 2]); }
        pts.push([ax + aw, -17, 0]); P.poly(pts, '#6FB1E6');
        P.poly([[ax, -17, 0], [ax + 7, -17, 0], [ax + 7, -17, 21], [ax + 3, -17, 21], [ax, -17, 15]], '#A3C2DC');
      }
    });
    P.front(X0, -19, ZT - 6, X1 - X0, 5, '#F6FAFD');
    P.top(X0, -19, ZT - 1, X1 - X0, 42, '#E9F0F6');
    for (x = X0; x < X1; x += 11) P.top(x, -12, ZT - .8, 4, 24, '#C8D8E5');
    P.front(X0, -8, ZT, X1 - X0, 1.7, '#7EA3C1'); P.front(X0, 8, ZT, X1 - X0, 1.7, '#7EA3C1');
    // Fahrleitung
    for (x = X0 + 45; x < X1; x += 165) {
      P.box(x, 17, ZT, 3, 3, 62, M.stein); P.front(x - .5, 2, ZT + 56, 2.4, 1.6, '#ABC6DC');
      P.poly([[x + 1, 17, ZT + 58], [x + 1, -1, ZT + 55], [x + 1, -1, ZT + 53.8], [x + 1, 17, ZT + 56.4]], '#A3BDD2');
      ctx.strokeStyle = 'rgba(100,134,180,.55)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(px(x, 0), py(x, 0, ZT + 54)); ctx.quadraticCurveTo(px(x + 82, 0), py(x + 82, 0, ZT + 51), px(x + 165, 0), py(x + 165, 0, ZT + 54)); ctx.stroke();
    }
    // Vordergrund: lockere Bäume unterhalb der Beschriftung
    var fg = [];
    for (i = 0; i < 90; i++) { x = X0 + r() * (X1 - X0); y = -185 - r() * 170; if (!wet(x, y, 14)) fg.push([x, y, 1 + r() * .7]); }
    fg.sort(function (a, b) { return b[1] - a[1]; }).forEach(function (t) { tree(P, t[0], t[1], 0, t[2], Math.min(.75, .25 + (-t[1] - 185) / 300)); });
    // Abend: ein Verlauf von links nach rechts nur auf dem Gezeichneten, danach die Perronlampen
    var g = ctx.createLinearGradient(GAP * 1.1, 0, GAP * 4.8, 0);
    for (i = 0; i <= 8; i++) g.addColorStop(i / 8, 'rgba(' + DUSK + ',' + (.25 * eve(GAP * 1.1 + i / 8 * GAP * 3.7)).toFixed(3) + ')');
    ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = g; ctx.fillRect(X0 - 400, -700, X1 - X0 + 900, 1500); ctx.globalCompositeOperation = 'source-over';
    for (i = 0; i < n; i++) { var ev = eve(i * GAP); [-84, 84].forEach(function (o) { lampe(P, ctx, i * GAP + o, 30, ZT - 3, ev); }); }
  };

  /* Stationsmodelle, Ursprung = Stationsmitte auf dem Perron */
  var Z = ZT - 2.8;
  var models = {
    schule: function (P) {
      P.shade(-62, 66, Z, 124, 56, 24);
      P.box(-62, 66, Z, 124, 56, 50, M.weiss);
      for (var r = 0; r < 2; r++) for (var i = 0; i < 6; i++) if (!(r === 0 && (i === 2 || i === 3))) { P.front(-54 + i * 19.4, 65.8, Z + 9 + r * 21, 11, 13, '#94BFE3'); P.front(-54 + i * 19.4, 65.7, Z + 9 + r * 21, 5, 13, '#BFDBF2'); }
      for (i = 0; i < 2; i++) P.side(62.2, 74 + i * 24, Z + 30, 13, 13, '#78AEE3');
      P.gable(-66, 62, Z + 50, 132, 64, 30, M.blau);
      P.box(-17, 56, Z, 34, 12, 34, M.weiss); P.front(-8, 55.8, Z, 16, 22, '#0960D6'); P.box(-19, 54, Z + 34, 38, 14, 3, M.blau);
      P.box(-9, 88, Z + 72, 18, 14, 18, M.weiss); P.gable(-11, 86, Z + 90, 22, 18, 9, M.tief);
    },
    plakat: function (P) {
      P.shade(-64, 78, Z, 128, 10, 34);
      P.box(-44, 80, Z, 6, 6, 34, M.nacht); P.box(38, 80, Z, 6, 6, 34, M.nacht);
      P.box(-68, 76, Z + 28, 136, 10, 78, M.weiss);
      P.front(-62, 75.8, Z + 34, 124, 66, '#1B86E0');
      P.plane(-62, 75.6, Z + 100, function (c) {
        c.fillStyle = '#0960D6'; c.beginPath(); c.moveTo(0, 66); c.lineTo(46, 20); c.lineTo(78, 50); c.lineTo(94, 36); c.lineTo(124, 66); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(98, 17, 8, 0, 7); c.fill();
        c.fillRect(9, 9, 44, 6); c.globalAlpha = .7; c.fillRect(9, 19, 30, 3.5); c.globalAlpha = 1;
        c.beginPath(); c.moveTo(34, 32); c.lineTo(46, 20); c.lineTo(57, 30.5); c.lineTo(50, 28); c.lineTo(45, 32); c.lineTo(40, 28.5); c.fill();
      });
      P.box(-62, 60, Z, 34, 9, 7, M.hell); P.box(52, 58, Z, 12, 12, 9, M.blau);
    },
    stand: function (P) {
      P.shade(-60, 62, Z, 120, 44, 26);
      P.box(-52, 98, Z, 104, 4, 58, M.hell);
      P.box(-54, 66, Z, 108, 26, 25, M.weiss); P.front(-54, 65.8, Z + 17, 108, 4, '#1B86E0');
      for (var i = 0; i < 9; i++) for (var r = 0; r < 2; r++) (function (x, y) { P.plane(x, y, Z + 33, function (c) { c.fillStyle = '#BFD4E6'; c.beginPath(); c.ellipse(.8, 4.4, 3.9, 4.9, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, 4, 3.7, 4.8, 0, 0, 7); c.fill(); }); })(-43 + i * 10.6, 82 - r * 8);
      P.box(-58, 62, Z, 3, 3, 56, M.stein); P.box(55, 62, Z, 3, 3, 56, M.stein);
      for (i = 0; i < 8; i++) { var x = -64 + i * 16, m = i % 2 ? ['#FFFFFF', '#E1ECF5'] : ['#4FB4F0', '#1B86E0']; P.poly([[x, 54, Z + 54], [x + 16, 54, Z + 54], [x + 16, 104, Z + 76], [x, 104, Z + 76]], m[0]); P.poly([[x, 54, Z + 54], [x + 16, 54, Z + 54], [x + 16, 54, Z + 47], [x + 8, 54, Z + 44], [x, 54, Z + 47]], m[1]); }
      P.poly([[64, 54, Z + 54], [64, 104, Z + 76], [64, 104, Z + 70], [64, 54, Z + 47]], '#94BFE3');
      P.box(64, 72, Z, 18, 16, 11, M.stein); P.box(66, 74, Z + 11, 14, 12, 9, M.hell);
    },
    pult: function (P) { // Archiv als begehbarer Aktenschrank, daneben Kamera für den Livestream
      P.shade(-66, 68, Z, 116, 56, 26);
      P.box(-66, 68, Z, 116, 56, 86, M.weiss);
      for (var r = 0; r < 4; r++) for (var i = 0; i < 4; i++) {
        var x = -61 + i * 27.2, z = Z + 6 + r * 19.6, on = (r === 2 && i === 1) || (r === 1 && i === 3);
        if (on) { P.box(x, 50, z, 24, 18, 16, M.blau); P.front(x + 8, 49.8, z + 7, 8, 2.4, '#FFFFFF'); P.top(x + 2, 52, z + 16.2, 20, 14, '#0960D6'); for (var f = 0; f < 5; f++) P.front(x + 3, 53 + f * 3, z + 12, 18, 6, f % 2 ? '#fff' : '#E0EFFB'); }
        else { P.front(x, 67.8, z, 24, 16, '#D2E2EF'); P.front(x + 8, 67.6, z + 8, 8, 2.2, '#88B0D0'); }
      }
      P.box(-69, 65, Z + 86, 122, 62, 4, M.blau);
      P.poly([[70, 62, Z], [72, 62, Z], [78, 66, Z + 30], [76.5, 66, Z + 30]], '#142D54'); P.poly([[84, 60, Z], [86, 60, Z], [79, 66, Z + 30], [77, 66, Z + 30]], '#142D54'); P.poly([[80, 76, Z], [81.6, 76, Z], [79, 66, Z + 30], [77.4, 66, Z + 30]], '#2A4675');
      P.box(68, 60, Z + 29, 21, 11, 13, M.nacht); P.side(89.4, 62, Z + 32, 7, 7, '#4FB4F0');
    },
    hut: function (P) {
      P.shade(-52, 66, Z, 104, 60, 28);
      P.box(-54, 64, Z, 108, 62, 15, M.tief); P.side(54.2, 67, Z + 3, 56, 9, '#E7F0F8');
      P.box(-46, 68, Z + 15, 98, 54, 13, M.weiss); P.front(-46, 67.8, Z + 19, 98, 3, '#1B86E0');
      P.box(-50, 66, Z + 28, 96, 56, 14, M.blau); P.side(46.2, 69, Z + 31, 50, 8, '#E7F0F8');
      P.box(-24, 78, Z + 42, 48, 32, 17, M.nacht);
      var z = Z + 59, a = [-58, 94], b = [0, 60], c = [58, 94], d = [0, 128];
      P.poly([a.concat(z), b.concat(z), b.concat(z + 4), a.concat(z + 4)], '#142D54'); P.poly([b.concat(z), c.concat(z), c.concat(z + 4), b.concat(z + 4)], '#0E2143');
      P.poly([a.concat(z + 4), b.concat(z + 4), c.concat(z + 4), d.concat(z + 4)], '#34548A');
      P.poly([[-2, 94, z + 4.3], [0, 92, z + 4.3], [57, 92.6, z + 4.3], [57, 95, z + 4.3]], '#4FB4F0'); P.front(55, 92, z - 20, 2.2, 24, '#4FB4F0'); P.box(53, 91, z - 28, 6, 3, 9, M.blau);
    },
    site: function (P) {
      P.shade(-70, 78, Z, 140, 14, 38);
      P.box(-40, 70, Z, 80, 34, 7, M.stein); P.box(-9, 82, Z + 7, 18, 8, 16, M.nacht);
      P.box(-76, 78, Z + 20, 152, 12, 96, M.weiss);
      P.front(-76, 77.8, Z + 102, 152, 14, '#142D54');
      P.plane(-76, 77.6, Z + 116, function (c) {
        ['#4FB4F0', '#1B86E0', '#BFDBF2'].forEach(function (f, i) { c.fillStyle = f; c.beginPath(); c.arc(9 + i * 8, 7, 2.3, 0, 7); c.fill(); });
        c.fillStyle = '#0960D6'; c.fillRect(7, 20, 138, 46);
        c.fillStyle = '#4FB4F0'; c.beginPath(); c.moveTo(7, 66); c.lineTo(50, 34); c.lineTo(80, 56); c.lineTo(104, 40); c.lineTo(145, 66); c.fill();
        c.save(); c.translate(62, 27); c.scale(.95, .95); c.fillStyle = '#fff'; c.fill(new Path2D('M12.17,21.54l-4.73,3.1H0L12.92,1.59c1.19-2.12,4.24-2.12,5.43,0l12.92,23.05h-6.05l-7.47-4.89,6.3-4.36-9.06-6.27-1.02-.71c-.76-.53-1.8.01-1.8.94v12.19Z')); c.restore();
        c.fillStyle = '#142D54'; c.font = '750 13px "Inter Tight", sans-serif'; c.fillText('dolinsky.ch', 8, 81);
        c.fillStyle = '#BFDBF2'; c.fillRect(82, 72, 62, 4); c.fillRect(82, 80, 44, 4);
      });
    }
  };

  /* Beleuchtete Stellen je Modell: [Fläche f(ront)/s(eite), x, y, z, Breite, Höhe] */
  var licht = {
    schule: [], plakat: [['f', -62, 75.7, Z + 34, 124, 66, .16]],
    stand: [['f', -52, 97.8, Z + 25, 104, 30, .5]],
    pult: [['f', -61, 67.5, Z + 6, 24, 16, .75], ['f', -6.6, 67.5, Z + 6, 24, 16, .75], ['f', -61, 67.5, Z + 64.8, 24, 16, .75], ['f', 20.6, 67.5, Z + 45.2, 24, 16, .75]],
    hut: [['f', -24, 77.8, Z + 42, 48, 17, .8], ['s', 54.3, 67, Z + 3, 56, 9, .6], ['s', 46.3, 69, Z + 31, 50, 8, .6]],
    site: []
  };
  var modell = function (ctx, id, x) {
    var P = Pen(ctx), ev = eve(x), M0 = models[id] || models.site; P.sx = x; M0(P);
    if (ev < .02) return;
    ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = 'rgba(' + DUSK + ',' + (.24 * ev * (id === 'site' ? .45 : 1)).toFixed(3) + ')'; ctx.fillRect(-300, -300, 700, 500); ctx.globalCompositeOperation = 'source-over';
    (licht[id] || []).forEach(function (l) { P[l[0] === 'f' ? 'front' : 'side'](l[1], l[2], l[3], l[4], l[5], 'rgba(255,232,165,' + (l[6] * ev).toFixed(2) + ')'); });
    schein(ctx, px(0, 60), py(0, 60, Z + 8), 120, .2 * ev, '255,236,178');
  };

  /* Zug: Spitze bei x = 0, Wagen dahinter */
  var LOC = 128, CAR = 116, GP = 7, LEN = LOC + 3 * (CAR + GP);
  var train = function (ctx) {
    var P = Pen(ctx), z = ZT + 7;
    P.poly([[-LEN, -11, ZT], [2, -11, ZT], [10, -24, ZT], [-LEN + 10, -24, ZT]], 'rgba(14,56,128,.2)');
    var body = function (x, L, m, nose) {
      var e = nose ? 24 : 0;
      for (var b = 0; b < 2; b++) { var bx = x + (b ? L - 34 : 10); P.box(bx, -9, ZT + 1, 24, 18, 6, M.nacht); }
      P.front(x + 38, -10, ZT + 3, L - 76, 5, '#2A4675');
      P.poly([[x, -11, z], [x + L, -11, z], [x + L - e * .35, -11, z + 14], [x + L - e, -11, z + 24], [x, -11, z + 24]], m.side);
      P.poly([[x, -11, z + 24], [x + L - e, -11, z + 24], [x + L - e - 1, -7, z + 30], [x, -7, z + 30]], m.bevel);
      P.poly([[x, -7, z + 30], [x + L - e - 1, -7, z + 30], [x + L - e - 1, 7, z + 30], [x, 7, z + 30]], m.top);
      if (nose) {
        P.poly([[x + L, -11, z], [x + L, 11, z], [x + L - e * .35, 11, z + 14], [x + L - e * .35, -11, z + 14]], m.end);
        P.poly([[x + L - e * .35, -11, z + 14], [x + L - e * .35, 11, z + 14], [x + L - e, 11, z + 24], [x + L - e, -11, z + 24]], '#0E2143');
        P.poly([[x + L - e, -11, z + 24], [x + L - e, 11, z + 24], [x + L - e - 1, 7, z + 30], [x + L - e - 1, -7, z + 30]], m.bevel);
        P.side(x + L + .2, -9, z + 4, 4, 3, '#FFFFFF'); P.side(x + L + .2, 5, z + 4, 4, 3, '#FFFFFF');
      } else P.poly([[x + L, -11, z], [x + L, 11, z], [x + L, 11, z + 24], [x + L, 7, z + 30], [x + L, -7, z + 30], [x + L, -11, z + 24]], m.end);
    };
    var W = { side: '#EEF4FB', bevel: '#FFFFFF', top: '#F8FBFE', end: '#A6BFE0' }, B = { side: '#0B55D6', bevel: '#1F93E6', top: '#56C2F0', end: '#0B3AA6' };
    for (var i = 0; i < 3; i++) {
      var x = -LEN + i * (CAR + GP);
      body(x, CAR, W);
      P.front(x, -11.2, z + 10, CAR, 11, '#142D54');
      for (var w = 0; w < 6; w++) { P.front(x + 13 + w * 15.6, -11.3, z + 11.6, 11.5, 7.8, '#94BFE3'); P.poly([[x + 13 + w * 15.6, -11.4, z + 19.4], [x + 19 + w * 15.6, -11.4, z + 19.4], [x + 15 + w * 15.6, -11.4, z + 11.6], [x + 13 + w * 15.6, -11.4, z + 11.6]], '#BFDBF2'); }
      P.front(x + 3, -11.4, z + 2, 7, 19, '#1B86E0'); P.front(x + CAR - 10, -11.4, z + 2, 7, 19, '#1B86E0');
      P.front(x, -11.3, z + 2.6, CAR, 2.6, '#1B86E0');
      for (var k = 0; k < 3; k++) P.box(x + 16 + k * 32, -4, z + 30, 20, 8, 2, M.stein);
      P.box(x + CAR, -3, ZT + 7, GP, 6, 3, M.nacht);
    }
    x = -LOC; body(x, LOC, B, true);
    P.front(x, -11.2, z + 3, LOC - 3, 2.6, '#7DD64D');
    P.poly([[x + 90, -11.3, z + 13], [x + 116, -11.3, z + 13], [x + 106, -11.3, z + 22], [x + 90, -11.3, z + 22]], '#0E2143');
    for (k = 0; k < 4; k++) P.front(x + 14 + k * 17, -11.3, z + 12, 12, 8, '#0B40B4');
    P.box(x + 14, -5, z + 30, 44, 10, 3, M.stein); P.box(x + 70, -4, z + 30, 16, 8, 3, M.stein);
    ctx.strokeStyle = '#2A4675'; ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.beginPath();
    ctx.moveTo(px(x + 28, 0), py(x + 28, 0, z + 33)); ctx.lineTo(px(x + 46, 0), py(x + 46, 0, ZT + 46)); ctx.lineTo(px(x + 30, 0), py(x + 30, 0, ZT + 53)); ctx.moveTo(px(x + 24, 0), py(x + 24, 0, ZT + 53)); ctx.lineTo(px(x + 38, 0), py(x + 38, 0, ZT + 53)); ctx.stroke();
  };

  /* Zug bei Nacht: eigene Ebene, die gegen Abend über den Tageszug geblendet wird */
  var zuglicht = function (ctx) {
    train(ctx); var P = Pen(ctx), z = ZT + 7;
    ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = 'rgba(' + DUSK + ',.3)'; ctx.fillRect(-LEN - 100, -300, LEN + 400, 500); ctx.globalCompositeOperation = 'source-over';
    for (var i = 0; i < 3; i++) for (var w = 0; w < 6; w++) P.front(-LEN + i * (CAR + GP) + 13 + w * 15.6, -11.5, z + 11.6, 11.5, 7.8, '#FFE9AE');
    P.front(-LOC, -11.3, z + 3, LOC - 3, 2.6, '#8BE85A');
    var X = px(0, 0), Y = py(0, 0, z + 5), g = ctx.createLinearGradient(X, 0, X + 170, 0);
    g.addColorStop(0, 'rgba(255,244,205,.62)'); g.addColorStop(1, 'rgba(255,244,205,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(X, Y - 3); ctx.lineTo(X + 170, Y - 4); ctx.lineTo(X + 170, Y + 50); ctx.lineTo(X, Y + 3); ctx.closePath(); ctx.fill();
    schein(ctx, X, Y, 20, .9, '255,247,215');
  };

  /* Zeichenfläche in Weltmassen anlegen: box = [links, oben, rechts, unten] in projizierten Einheiten */
  var paint = function (cv, box, S, dpr, fn) {
    var w = (box[2] - box[0]) * S, h = (box[3] - box[1]) * S;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cv.style.width = w.toFixed(1) + 'px'; cv.style.height = h.toFixed(1) + 'px';
    var c = cv.getContext('2d'); c.setTransform(S * dpr, 0, 0, S * dpr, -box[0] * S * dpr, -box[1] * S * dpr); fn(c);
    return box;
  };
  window.Landschaft = {
    GAP: GAP, ZT: ZT, LEN: LEN, px: px, py: py, abend: eve,
    world: function (cv, S, dpr, n) { return paint(cv, [X0 + 60, -560, X1 - 20, 620], S, dpr, function (c) { world(c, n); }); },
    station: function (cv, id, S, dpr, x) { return paint(cv, [-90, -200, 185, 5], S, dpr, function (c) { modell(c, id, x || 0); }); },
    zuglicht: function (cv, S, dpr) { return paint(cv, [-LEN - 24, -LEN * SL - 100, 176, 60], S, dpr, zuglicht); },
    train: function (cv, S, dpr) { return paint(cv, [-LEN - 24, -LEN * SL - 100, 22, 20], S, dpr, train); }
  };
})();
