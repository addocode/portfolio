/* Aura um den Mauszeiger: Unter dem Zeiger wölbt sich das «+»-Raster wie eine Glaskugel, mit Licht von oben links.
   Alles hängt nur von der Zeigerposition ab, es gibt keine eigene Animation. Darum zieht nichts nach,
   auch nicht ohne Grafikkarte. Jedes «+» nimmt die Farbe an, die auf seinem Untergrund lesbar ist.
   Über Inhalten (Text, Links, Knöpfe, Bilder, Demos) ist die Aura fast unsichtbar, sie lebt in der freien Fläche.
   Kein Mauszeiger (Handy, Tablet): keine Aura. Reduzierte Bewegung: ohne Welle beim Klick. */
(function () {
  'use strict';
  if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var doc = document.documentElement;
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches && !doc.classList.contains('fx');

  var RASTER = 14, KUGEL = 100, ARM = 2.5, STAERKE = .62; // Abstand, Radius, halbe Länge eines «+», grösste Deckkraft
  var BOX = 224, HALB = BOX / 2, FELD = 16;
  var LEISE = .07;                                       // Rest über Inhalten
  var LX = -.52, LY = -.62, LZ = .588;                   // Lichtrichtung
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

  /* Wo die Aura stören würde ------------------------------------------- */
  var INHALT = 'a, button, input, textarea, select, label, summary, img, picture, svg, canvas, iframe, table, [role=button], [data-aura-leise]';
  var texte = new WeakMap();
  var hatText = function (el) {
    var t = texte.get(el);
    if (t === undefined) {
      t = false;
      for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) { t = true; break; }
      texte.set(el, t);
    }
    return t;
  };
  // Name, Untertitel und A im Startfilm lassen die Maus durch, darum eigens prüfen
  var titel = [].slice.call(document.querySelectorAll('[data-hero] [data-mark], [data-hero] [data-name], [data-hero] .hero__inverse .hero__sub, [data-hero] [data-filmbar]'));
  var kasten = [], gemessen = -1e9;
  var stoert = function (el, x, y) {
    if (!el) return true;
    if (el.closest('[data-hero]')) {
      if (performance.now() - gemessen > 200) { gemessen = performance.now(); kasten = titel.map(function (t) { return t.getBoundingClientRect(); }); }
      for (var i = 0; i < kasten.length; i++) {
        var r = kasten[i];
        if (r.width && x > r.left - 8 && x < r.right + 8 && y > r.top - 8 && y < r.bottom + 8) return true;
      }
    }
    if (el.closest('[data-film]')) return false;
    return !!el.closest(INHALT) || hatText(el);
  };

  /* Zeichnen ------------------------------------------------------------- */
  var mx = 0, my = 0, da = false, ziel = 0, welle = -1, rest = 0, lauf = 0, uhr = 0, scrollt = 0;
  var felder = {}, zeit = 0; // Farbe und Stärke je Feld von 16 px, gilt kurz
  var glatt = function (a, b, v) { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
  var feld = function (i, j) {
    var id = i * 4096 + j, f = felder[id];
    if (!f || f.bis < zeit) { // gestaffelt erneuern, damit nie alles im selben Bild anfällt
      var el = document.elementFromPoint(i * FELD, j * FELD);
      f = felder[id] = { el: el, frei: stoert(el, i * FELD, j * FELD) ? LEISE : 1, farbe: -1, bis: zeit + 300 + (i * 7 + j * 13) % 10 * 30 };
    }
    return f;
  };
  var farbeBei = function (i, j) {
    var f = feld(i, j);
    if (f.farbe < 0) f.farbe = farbeZu(untergrund(f.el, i * FELD, j * FELD));
    return f.farbe;
  };
  // Weicher Übergang zwischen freier Fläche und Inhalt
  var frei = function (x, y) {
    var u = x / FELD, v = y / FELD, i = Math.floor(u), j = Math.floor(v); u -= i; v -= j;
    return (feld(i, j).frei * (1 - u) + feld(i + 1, j).frei * u) * (1 - v) + (feld(i, j + 1).frei * (1 - u) + feld(i + 1, j + 1).frei * u) * v;
  };

  var zeichne = function () {
    var jetzt = zeit = performance.now();
    var ox = Math.round(mx) - HALB, oy = Math.round(my) - HALB;
    var w = welle < 0 ? -1 : (jetzt - welle) / 420; if (w > 1) { w = welle = -1; }
    var stapel = {};
    for (var cy = Math.ceil((my - KUGEL) / RASTER); cy * RASTER < my + KUGEL; cy++) {
      for (var cx = Math.ceil((mx - KUGEL) / RASTER); cx * RASTER < mx + KUGEL; cx++) {
        var dx = cx * RASTER - mx, dy = cy * RASTER - my, d = Math.sqrt(dx * dx + dy * dy);
        if (d >= KUGEL) continue;
        // Rasterpunkt auf die Halbkugel legen und senkrecht von oben betrachten
        var t = d / KUGEL * Math.PI / 2, sin = Math.sin(t), cos = Math.cos(t);
        var ux = d ? dx / d : 1, uy = d ? dy / d : 0, px = mx + ux * sin * KUGEL, py = my + uy * sin * KUGEL;
        if (px < 0 || py < 0 || px >= window.innerWidth || py >= window.innerHeight) continue;
        var licht = Math.max(0, ux * sin * LX + uy * sin * LY + cos * LZ);
        var k = (.2 + .8 * licht) * glatt(8, 34, sin * KUGEL) * (1 - glatt(.8, 1, sin));
        if (w >= 0) k = Math.min(1, k + .6 * (1 - w) * Math.max(0, 1 - Math.abs(sin - w) / .22) * (1 - glatt(.85, 1, sin)));
        if (k < .04) continue;
        k *= frei(px, py);
        var stufe = Math.round(k * 12); if (!stufe) continue;
        // «+» neigt sich mit der Oberfläche: zum Rand hin verkürzt, in der Mitte grösser
        var quer = t > .01 ? sin / t : 1, a = ARM * 1.25, c = (cos - quer) * ux * uy;
        var ax = a * (quer + (cos - quer) * ux * ux), bx = a * c, by = a * (quer + (cos - quer) * uy * uy);
        var key = farbeBei(Math.round(px / FELD), Math.round(py / FELD)) * 100 + stufe;
        (stapel[key] || (stapel[key] = [])).push(px - ox, py - oy, ax, bx, by);
      }
    }
    // Erst lesen, dann schreiben: so rechnet der Browser das Layout nicht doppelt
    cv.style.transform = 'translate3d(' + ox + 'px,' + oy + 'px,0)';
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, BOX, BOX);
    g.lineWidth = 1.1;
    for (var s in stapel) {
      var st = s % 100, p = stapel[s];
      var fa = (s - st) / 100;
      g.globalAlpha = Math.min(1, STAERKE * (fa > 1 ? 1.3 : 1) * st / 12); g.strokeStyle = FARBEN[fa]; g.beginPath(); // auf Dunkel wirken feine Linien schwächer
      for (var i = 0; i < p.length; i += 5) {
        g.moveTo(p[i] - p[i + 2], p[i + 1] - p[i + 3]); g.lineTo(p[i] + p[i + 2], p[i + 1] + p[i + 3]);
        g.moveTo(p[i] - p[i + 3], p[i + 1] - p[i + 4]); g.lineTo(p[i] + p[i + 3], p[i + 1] + p[i + 4]);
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

  // Sichtbar beim Bewegen, zurückhaltend in Ruhe, fast weg über Inhalten, ganz weg über Eingabefeldern und beim Scrollen
  var zeige = function (v) { if (v !== ziel) { ziel = v; cv.style.opacity = v; } };
  var ruhe = function () { clearTimeout(rest); rest = setTimeout(function () { if (da && !scrollt) zeige(Math.min(ziel, .3)); }, 1100); };
  var takt = function () { // Untergrund kann sich unter dem stehenden Zeiger ändern (Film, Folienwechsel)
    clearInterval(uhr); uhr = setInterval(function () { if (da && !scrollt && !document.hidden) plane(); }, 400);
  };

  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    if (!da) { da = true; takt(); }
    if (scrollt) return;
    var eingabe = e.target.closest && e.target.closest('input, textarea, select');
    zeige(eingabe ? 0 : stoert(e.target, mx, my) ? .3 : 1); ruhe(); plane();
  }, { passive: true });
  var weg = function () { da = false; zeige(0); clearInterval(uhr); clearTimeout(rest); };
  doc.addEventListener('mouseleave', weg);
  window.addEventListener('blur', weg);
  window.addEventListener('scroll', function () {
    if (!da) return;
    zeige(0); clearTimeout(scrollt);
    scrollt = setTimeout(function () { scrollt = 0; felder = {}; if (da) { zeige(1); ruhe(); plane(); } }, 220);
  }, { passive: true });
  if (!ruhig) window.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && da && !scrollt) { welle = performance.now(); plane(); }
  }, { passive: true });
})();
