/* Aura um den Mauszeiger: Die «+» des CAD-Rasters leuchten rund um den Zeiger auf.
   Die Zeichen stehen fest im Raster und werden nur heller oder dunkler. Darum zieht nichts nach,
   auch nicht ohne Grafikkarte. Jedes «+» nimmt die Farbe an, die auf seinem Untergrund lesbar ist.
   Kein Mauszeiger (Handy, Tablet): keine Aura. Reduzierte Bewegung: ohne Welle und Nachleuchten. */
(function () {
  'use strict';
  if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var doc = document.documentElement;
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches && !doc.classList.contains('fx');

  var RASTER = 18, INNEN = 14, RING = 52, AUSSEN = 116, ARM = 3.6;
  var BOX = 256, HALB = BOX / 2;
  var FARBEN = ['#0960D6', '#142D54', '#06DAC5', '#FFFFFF']; // Blau und Navy auf Hell, Türkis und Weiss auf Dunkel

  var cv = document.createElement('canvas');
  cv.className = 'aura'; cv.setAttribute('aria-hidden', 'true');
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = cv.height = BOX * dpr;
  document.body.appendChild(cv);
  var g = cv.getContext('2d');

  /* Untergrund ----------------------------------------------------------- */
  var lin = function (v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
  var hell = function (r, gr, b) { return .2126 * lin(r) + .7152 * lin(gr) + .0722 * lin(b); };
  var farbeZu = function (l) { return l > .5 ? 0 : l > .26 ? 1 : l > .16 ? 3 : 2; };
  var TEXT = /^(P|H[1-6]|A|SPAN|B|STRONG|EM|SMALL|LI|DT|DD|LABEL|BUTTON|SUMMARY|TD|TH|OUTPUT)$/;
  // Helligkeit einer CSS-Farbe oder eines Verlaufs, null wenn (fast) durchsichtig
  var cssHell = function (text) {
    var re = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/g, m, s = 0, n = 0;
    while ((m = re.exec(text))) if (m[4] === undefined || +m[4] > .55) { s += hell(+m[1], +m[2], +m[3]); n++; }
    return n ? s / n : null;
  };
  var hexHell = function (h) {
    var m = /^\s*#([\da-f]{2})([\da-f]{2})([\da-f]{2})/i.exec(h);
    return m ? hell(parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)) : null;
  };

  // Film und Bilder: winzige Kopie, daraus die Helligkeit an der Stelle lesen
  var PW = 32, PH = 18, proben = [];
  var probe = function (quelle) {
    var p = null, i;
    for (i = 0; i < proben.length; i++) if (proben[i].q === quelle) p = proben[i];
    if (!p) {
      p = { q: quelle, c: document.createElement('canvas'), zeit: -1e9, d: null };
      p.c.width = PW; p.c.height = PH; p.x = p.c.getContext('2d', { willReadFrequently: true });
      if (quelle.tagName === 'VIDEO' && quelle.poster) { p.poster = new Image(); p.poster.src = quelle.poster; }
      proben.push(p);
    }
    var jetzt = performance.now(), film = quelle.tagName === 'VIDEO';
    if (p.d && (!film || jetzt - p.zeit < 350)) return p;
    var bild = quelle, w = film ? quelle.videoWidth : quelle.naturalWidth, h = film ? quelle.videoHeight : quelle.naturalHeight;
    if (film && (quelle.readyState < 2 || (quelle.paused && !quelle.currentTime))) {
      bild = p.poster; w = bild ? bild.naturalWidth : 0; h = bild ? bild.naturalHeight : 0;
    }
    if (!w || !h) return p;
    try {
      p.x.clearRect(0, 0, PW, PH); p.x.drawImage(bild, 0, 0, PW, PH);
      p.d = p.x.getImageData(0, 0, PW, PH).data; p.w = w; p.h = h; p.zeit = jetzt;
    } catch (e) { p.d = null; }
    return p;
  };
  // object-fit: cover; durchsichtige Stellen liefern null
  var bildHell = function (quelle, x, y) {
    var p = probe(quelle); if (!p.d) return null;
    var r = quelle.getBoundingClientRect(), s = Math.max(r.width / p.w, r.height / p.h);
    var u = .5 + (x - r.left - r.width / 2) / (p.w * s), v = .5 + (y - r.top - r.height / 2) / (p.h * s);
    var i = 4 * (Math.min(PH - 1, Math.max(0, Math.floor(v * PH))) * PW + Math.min(PW - 1, Math.max(0, Math.floor(u * PW))));
    return p.d[i + 3] < 140 ? null : hell(p.d[i], p.d[i + 1], p.d[i + 2]);
  };

  var untergrund = function (el, x, y) {
    var l;
    if (!el) return 1;
    var film = el.closest('[data-film]');
    if (film) { l = bildHell(film.querySelector('video'), x, y); return l === null ? .02 : l * .7; } // Abdunklung über dem Film
    var ebenen = el.closest('[data-aura-ebenen]');
    if (ebenen) { // Alpenfoto: vorderste deckende Ebene
      var bilder = ebenen.querySelectorAll('img'), ton = ebenen.classList.contains('alp--blau') ? .2 : 1; // blaue Stunde ist abgedunkelt
      var er = ebenen.getBoundingClientRect(); if ((er.bottom - y) / er.height < .16) return .93; // unten läuft das Foto in die Seite aus
      for (var k = bilder.length - 1; k >= 0; k--) { l = bildHell(bilder[k], x, y); if (l !== null) return l * ton; }
    }
    if (el.tagName === 'IMG') { l = bildHell(el, x, y); if (l !== null) return l; }
    for (; el && el !== doc; el = el.parentElement) {
      var st = getComputedStyle(el);
      if (st.backgroundImage.indexOf('gradient') > -1) { l = cssHell(st.backgroundImage); if (l !== null) return l; }
      l = cssHell(st.backgroundColor); if (l !== null) return l;
      if (el.hasAttribute('data-tone')) { l = hexHell(st.getPropertyValue('--tone-bg')); if (l !== null) return l; }
    }
    return .93; // Eisweiss
  };

  // Fotos vorab lesen, damit die erste Mausbewegung nicht stockt
  window.addEventListener('load', function () {
    var alle = [].slice.call(document.querySelectorAll('[data-aura-ebenen] img'));
    var naechstes = function () { var b = alle.shift(); if (b) { probe(b); setTimeout(naechstes, 120); } };
    setTimeout(naechstes, 400);
  });

  /* Zeichnen ------------------------------------------------------------- */
  var mx = 0, my = 0, da = false, sicht = 0, ziel = 0, welle = -1, rest = 0, lauf = 0, uhr = 0, scrollt = 0;
  var zellen = {}, stand = 0; // Farbe je Rasterpunkt (+10 über Text), gilt kurz
  var glatt = function (a, b, v) { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

  var zeichne = function () {
    var jetzt = performance.now();
    if (jetzt - stand > 350) { zellen = {}; stand = jetzt; }
    var ox = Math.round(mx) - HALB, oy = Math.round(my) - HALB;
    cv.style.transform = 'translate3d(' + ox + 'px,' + oy + 'px,0)';
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, BOX, BOX);
    var w = welle < 0 ? -1 : (jetzt - welle) / 420; if (w > 1) { w = welle = -1; }
    var stapel = {};
    for (var cy = Math.ceil(oy / RASTER); cy * RASTER < oy + BOX; cy++) {
      for (var cx = Math.ceil(ox / RASTER); cx * RASTER < ox + BOX; cx++) {
        var px = cx * RASTER, py = cy * RASTER, d = Math.sqrt((px - mx) * (px - mx) + (py - my) * (py - my));
        var k = glatt(INNEN, RING, d) * (1 - glatt(RING, AUSSEN, d));
        if (w >= 0) k = Math.max(k, (1 - w) * (1 - Math.min(1, Math.abs(d - 20 - w * 100) / 26)) * (1 - glatt(100, 124, d)));
        if (k < .04 || px < 0 || py < 0 || px >= window.innerWidth || py >= window.innerHeight) continue;
        var id = cx + ',' + cy, f = zellen[id];
        if (f === undefined) {
          var el = document.elementFromPoint(px, py);
          f = zellen[id] = farbeZu(untergrund(el, px, py)) + (el && TEXT.test(el.tagName) ? 10 : 0);
        }
        if (f > 9) { f -= 10; k *= .5; } // über Text zurückhaltend, damit er lesbar bleibt
        var stufe = Math.ceil(k * 6), key = f * 10 + stufe;
        (stapel[key] || (stapel[key] = [])).push(px - ox, py - oy);
      }
    }
    g.lineWidth = 1.25;
    for (var s in stapel) {
      var st = s % 10, fa = (s - st) / 10, a = ARM * (.55 + .45 * st / 6), p = stapel[s];
      g.globalAlpha = .16 + .78 * st / 6; g.strokeStyle = FARBEN[fa]; g.beginPath();
      for (var i = 0; i < p.length; i += 2) {
        g.moveTo(p[i] - a, p[i + 1]); g.lineTo(p[i] + a, p[i + 1]); g.moveTo(p[i], p[i + 1] - a); g.lineTo(p[i], p[i + 1] + a);
      }
      g.stroke();
    }
  };
  var bild = function () {
    lauf = 0;
    zeichne();
    if (welle >= 0) plane();
  };
  var plane = function () { if (!lauf) lauf = requestAnimationFrame(bild); };

  // Sichtbar beim Bewegen, zurückhaltend beim Lesen, weg über Eingabefeldern und beim Scrollen
  var zeige = function (v) { if (v !== ziel) { ziel = v; cv.style.opacity = v; } };
  var ruhe = function () { clearTimeout(rest); rest = setTimeout(function () { if (da && !scrollt) zeige(.4); }, 1400); };
  var takt = function () { // Untergrund kann sich unter dem stehenden Zeiger ändern (Film, Folienwechsel)
    clearInterval(uhr); uhr = setInterval(function () { if (da && !scrollt && !document.hidden) plane(); }, 400);
  };

  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    if (!da) { da = true; takt(); }
    if (scrollt) return;
    var feld = e.target.closest && e.target.closest('input:not([type=range]), textarea, select');
    zeige(feld ? 0 : 1); ruhe(); plane();
  }, { passive: true });
  var weg = function () { da = false; zeige(0); clearInterval(uhr); clearTimeout(rest); };
  doc.addEventListener('mouseleave', weg);
  window.addEventListener('blur', weg);
  window.addEventListener('scroll', function () {
    if (!da) return;
    zeige(0); clearTimeout(scrollt);
    scrollt = setTimeout(function () { scrollt = 0; zellen = {}; if (da) { zeige(1); ruhe(); plane(); } }, 220);
  }, { passive: true });
  if (!ruhig) window.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && da && !scrollt) { welle = performance.now(); plane(); }
  }, { passive: true });
})();
