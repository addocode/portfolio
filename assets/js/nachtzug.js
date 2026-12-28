/* 404: Nachtzug als kleine Pixel-Schlaufe. 320 × 150 Bildpunkte, 12 Bilder pro Sekunde, nahtlos geschlossen.
   Farben nur aus dem Logo: Navy, Blau, Türkis, Lime, dazu warmes Fensterlicht. */
(function () {
  'use strict';
  var cv = document.querySelector('[data-nachtzug]'); if (!cv) return;
  var c = cv.getContext('2d'), W = 320, H = 150, LOOP = 1920;
  var fx = false; try { fx = localStorage.getItem('fx') === '1'; } catch (e) {}
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches && !fx;
  var R = function (f, x, y, w, h) { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), w, h); };
  var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(404);
  var sterne = [], i; for (i = 0; i < 46; i++) sterne.push([Math.floor(rnd() * W), Math.floor(rnd() * 62), Math.floor(rnd() * 24)]);
  // Höhenzüge wiederholen sich nach W Bildpunkten, damit die Schlaufe aufgeht
  var zug = function (basis, a, b, d, f1, f2, f3) { var h = []; for (var x = 0; x < W; x++) { var t = x / W * Math.PI * 2; h.push(Math.round(basis + a * Math.abs(Math.sin(t * f1 / 2 + d)) + b * Math.sin(t * f2 + d * 2) + 1.6 * Math.sin(t * f3))); } return h; };
  var fern = zug(30, 30, 6, .6, 4, 5, 23), nah = zug(12, 13, 4, 1.9, 6, 7, 31);
  var baeume = []; for (i = 0; i < 26; i++) baeume.push([Math.floor(rnd() * W), 7 + Math.floor(rnd() * 8)]);
  var lichter = [[34, 9], [38, 7], [43, 10], [186, 8], [191, 6], [250, 9]];

  var bild = function (t) {
    ['#0B1730', '#0D1C3A', '#102345', '#142D54', '#1A3A6A', '#22497F'].forEach(function (f, k) { R(f, 0, k * 17, W, 17 + (k === 5 ? 20 : 0)); });
    sterne.forEach(function (s) { R((t + s[2] * 7) % 48 < 5 ? '#FFFFFF' : '#7FA6D8', s[0], s[1], 1, 1); });
    // Mond
    R('#F4F8FC', 262, 17, 10, 14); R('#F4F8FC', 260, 19, 14, 10); R('#D3E3F4', 268, 21, 4, 5); R('#D3E3F4', 263, 26, 3, 2);
    var x, h, o1 = Math.floor(t / 6) % W, o2 = Math.floor(t * 5 / 6) % W;
    for (x = 0; x < W; x++) { h = fern[(x + o1) % W]; R('#1D4274', x, 104 - h, 1, h); if (h > 44) R('#B9D6F2', x, 104 - h, 1, Math.min(6, h - 43)); }
    for (x = 0; x < W; x++) { h = nah[(x + o2) % W]; R('#143058', x, 106 - h, 1, h); }
    lichter.forEach(function (l) { R('#FFE9AE', ((l[0] - o2) % W + W) % W, 106 - l[1], 1, 1); });
    // See mit Spiegelung
    R('#0E2546', 0, 104, W, 46); for (i = 0; i < 9; i++) R('#1D5C93', ((i * 41 + 300 - Math.floor(t / 3) * (i % 2 + 1)) % W + W) % W, 132 + i % 5 * 4, 12 + i % 3 * 5, 1);
    for (i = 0; i < 6; i++) R('#8FB4DC', 262 + (Math.floor(t / 6) + i) % 2, 131 + i * 3, 10 - i, 1);
    // Viadukt
    R('#2B568C', 0, 104, W, 6); R('#3F73B0', 0, 104, W, 1);
    var o3 = (t * 5 / 3) % 32;
    for (i = -1; i < 11; i++) { x = Math.round(i * 32 - o3); R('#234A7C', x, 110, 7, 40); R('#2B568C', x, 110, 2, 40); R('#234A7C', x + 7, 110, 3, 3); R('#234A7C', x + 29, 110, 3, 3); }
    // Zug: steht im Bild, die Landschaft fährt
    var z = 44, w = t % 8 < 4 ? 0 : 1, y = 88;
    for (i = 0; i < 3; i++) {
      x = z + i * 50; R('#DCE8F5', x, y, 48, 13); R('#F4F8FC', x + 1, y - 1, 46, 1); R('#0960D6', x, y + 9, 48, 2); R('#0A1A36', x + 48, y + 6, 2, 3);
      for (var f = 0; f < 6; f++) R((i * 6 + f) % 7 === 3 ? '#5B7BA8' : '#FFE08A', x + 4 + f * 7, y + 3, 5, 4);
      [6, 12, 34, 40].forEach(function (r) { R('#0A1A36', x + r, y + 13, 4, 3); R('#7FA6D8', x + r + 1 + w, y + 14, 1, 1); });
    }
    x = z + 150; R('#078EDC', x, y, 40, 13); R('#18A4F2', x + 1, y - 1, 34, 1); R('#078EDC', x + 40, y + 4, 5, 9); R('#0A1A36', x + 34, y + 2, 7, 4); R('#7DD64D', x, y + 9, 45, 2); R('#0B40DB', x + 5, y + 3, 22, 3);
    [6, 12, 28, 34].forEach(function (r) { R('#0A1A36', x + r, y + 13, 4, 3); R('#7FA6D8', x + r + 1 + w, y + 14, 1, 1); });
    R('#A9C2E0', x + 12, y - 5, 8, 1); R('#A9C2E0', x + 15, y - 4, 1, 3);
    // Scheinwerfer
    R('#FFF7D7', x + 44, y + 7, 2, 2); for (f = 0; f < 6; f++) { c.globalAlpha = .26 - f * .043; R('#FFF1B8', x + 46 + f * 7, y + 7 - (f >> 1), 7, 2 + f); } c.globalAlpha = 1;
    // Vordergrund: Bäume ziehen schnell vorbei
    var o4 = (t * 5) % W; baeume.forEach(function (b) { var bx = ((b[0] - o4) % W + W) % W; for (var k = 0; k < b[1]; k++) R('#0A1730', bx - Math.floor(k / 2.4), 150 - b[1] + k, 1 + 2 * Math.floor(k / 2.4), 1); });
  };
  bild(0); if (ruhig) return;
  var n = 0, last = 0, lauf = function (now) { if (now - last > 83) { last = now; n = (n + 1) % LOOP; bild(n); } requestAnimationFrame(lauf); };
  requestAnimationFrame(lauf);
})();
