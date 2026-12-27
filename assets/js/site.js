/* Power Site dolinsky.ch · PS-PROT-001 V0.1
   Kleine, unabhängige Module ohne Bibliotheken. Alles funktioniert auch ohne JS
   (Inhalte sichtbar, Film im Rahmen), Bewegung respektiert prefers-reduced-motion. */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.remove('no-js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // ?fx=1 zeigt die volle Bewegung auch bei systemweit reduzierten Animationen (bleibt gemerkt, ?fx=0 löscht).
  try {
    var fxq = /[?&]fx=([01])/.exec(location.search);
    if (fxq) { if (fxq[1] === '1') localStorage.setItem('fx', '1'); else localStorage.removeItem('fx'); }
    if (localStorage.getItem('fx') === '1') { reduceMotion = { matches: false }; doc.classList.add('fx'); }
  } catch (e) {}
  // Schlanker Modus: Ohne Grafikbeschleunigung (z. B. Edge mit «Microsoft Basic Render Driver»)
  // zeichnet der Browser alles per Prozessor. Dann keine bildschirmfüllenden Film-Transformationen
  // und keine Dauer-Animationen. Testen: ?lite=1 bzw. ?lite=0 (gilt für die Sitzung).
  var lite = (function () {
    try {
      var q = /[?&]lite=([01])/.exec(location.search);
      if (q) sessionStorage.setItem('lite', q[1]);
      var st = sessionStorage.getItem('lite');
      if (st !== null) return st === '1';
    } catch (e) {}
    try {
      var cv = document.createElement('canvas');
      var gl = cv.getContext('webgl') || cv.getContext('experimental-webgl');
      if (!gl) return true;
      var dbg = gl.getExtension('WEBGL_debug_renderer_info');
      var r = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
      var lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
      return /SwiftShader|Basic Render|llvmpipe|softpipe|Software/i.test(r);
    } catch (e) { return false; }
  })();
  if (lite) doc.classList.add('is-lite');

  /* 0 Folien: Hauptbereiche als bildschirmfüllende Folien, Inhalt passt sich ein ---- */
  var slideMQ = window.matchMedia('(min-width: 1024px) and (min-height: 600px)');
  var slideEls = Array.prototype.slice.call(document.querySelectorAll('[data-slide]'));
  var slideRO = null;
  var fitSlide = function (el) {
    var box = el.parentNode;
    if (!box || !box.classList.contains('slide')) return;
    var cs = getComputedStyle(box);
    var avail = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    if (box.classList.contains('is-tall')) { box.classList.remove('is-tall'); avail = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom); }
    el.style.setProperty('--slide-avail', avail + 'px'); el.style.setProperty('--fit', '1');
    var nat = el.offsetHeight, w = el.clientWidth, natW = el.hasAttribute('data-bleed') ? w : el.scrollWidth;
    var fit = Math.min(1, avail / Math.max(1, nat), w / Math.max(1, natW));
    if (fit < .58) { box.classList.add('is-tall'); fit = 1; }
    el.style.setProperty('--fit', fit.toFixed(4));
  };
  var fitAll = function () { if (doc.classList.contains('slides')) slideEls.forEach(fitSlide); };
  var setSlides = function () {
    var on = slideMQ.matches && slideEls.length > 0;
    slideEls.forEach(function (el) {
      var box = el.parentNode;
      if (on && !box.classList.contains('slide')) {
        var wrap = document.createElement('div'); wrap.className = 'slide';
        if (el.getAttribute('data-tone')) wrap.setAttribute('data-tone', el.getAttribute('data-tone'));
        if (el.hasAttribute('data-bleed')) wrap.classList.add('is-bleed');
        // CAD-Raster läuft auf dunklen und blauen Folien weiter (gleiche Spalten wie die Seite)
        var lines = document.querySelector('.gridlines');
        if (lines && el.getAttribute('data-tone')) { var cad = lines.cloneNode(true); cad.className = 'cadgrid'; wrap.appendChild(cad); }
        box.insertBefore(wrap, el); wrap.appendChild(el);
        // Jeder Bereich hält kurz an (Haltestrecke 55vh); Bereiche mit Ablauf haben ihren eigenen Weg.
        var run = el.getAttribute('data-pin') || '0';
        if (run) {
          var pin = document.createElement('div'); pin.className = 'pin';
          pin.setAttribute('data-pin-name', el.getAttribute('data-pin-name') || '');
          pin.style.setProperty('--run', run + 'vh');
          wrap.parentNode.insertBefore(pin, wrap); pin.appendChild(wrap);
          var endMark = document.createElement('span'); endMark.className = 'pin__end'; endMark.setAttribute('aria-hidden', 'true');
          pin.appendChild(endMark);
        }
      } else if (!on && box.classList.contains('slide')) {
        var outer = box.parentNode;
        if (outer.classList.contains('pin')) { outer.parentNode.insertBefore(box, outer); outer.parentNode.removeChild(outer); }
        box.parentNode.insertBefore(el, box); box.parentNode.removeChild(box);
        el.style.removeProperty('--fit'); el.style.removeProperty('--slide-avail');
      }
    });
    doc.classList.toggle('slides', on);
    if (on) {
      fitAll();
      requestAnimationFrame(function () { if (pinUpdate) pinUpdate(); });
      if (!slideRO && 'ResizeObserver' in window) {
        var pend = null;
        slideRO = new ResizeObserver(function () { if (!pend) pend = requestAnimationFrame(function () { pend = null; fitAll(); }); });
      }
      if (slideRO) slideEls.forEach(function (el) { slideRO.observe(el); });
    } else if (slideRO) { slideRO.disconnect(); }
  };
  setSlides();
  slideMQ.addEventListener && slideMQ.addEventListener('change', setSlides);

  // Gescrollt wird immer frei (Mausrad, Touchpad, Tastatur). Folien rasten nur sanft ein (proximity).
  // Bereiche mit Ablauf (data-pin) bleiben stehen, während der Scrollweg den Ablauf steuert.
  var pinHandlers = {};
  var pinTick = false;
  var pinUpdate = function () {
    pinTick = false;
    if (!doc.classList.contains('slides')) return;
    var hh = parseFloat(getComputedStyle(doc).scrollPaddingTop) || 0, vals = [];
    document.querySelectorAll('.pin').forEach(function (pin) {
      var r = pin.getBoundingClientRect(), run = pin.offsetHeight - pin.firstElementChild.offsetHeight;
      vals.push([pin.getAttribute('data-pin-name'), clamp((hh - r.top) / Math.max(1, run), 0, 1), r.bottom > 0 && r.top < window.innerHeight]);
    });
    vals.forEach(function (v) { if (v[2] && pinHandlers[v[0]]) pinHandlers[v[0]](v[1]); });
  };
  // Sanftes Einrasten per JS: Erst wenn das Scrollen ruht und ein Anhaltspunkt nahe ist (< 22 % der
  // Fensterhöhe), gleitet die Seite dorthin. Sonst bleibt sie, wo man aufgehört hat. Nie gegen die Richtung.
  var anchors = function () {
    var hh = parseFloat(getComputedStyle(doc).scrollPaddingTop) || 0, y0 = window.scrollY, ys = [];
    var maxY = doc.scrollHeight - window.innerHeight;
    document.querySelectorAll('.slide, .pin, .pin__end, .hero__snap, .scrolly__step').forEach(function (el) {
      if (el.parentNode.classList.contains('pin')) return; // Folie im Ablauf: Anfang/Ende des Ablaufs zählen
      if (!el.offsetHeight && !el.classList.contains('hero__snap')) return;
      if (el.classList.contains('hero__snap') && getComputedStyle(el).display === 'none') return;
      ys.push(clamp(Math.round(el.getBoundingClientRect().top + y0 - hh), 0, maxY));
    });
    var ft = document.querySelector('.site-footer');
    if (ft) ys.push(maxY);
    return ys;
  };
  var lastY = window.scrollY, lastDir = 0, idle = null, gliding = false;
  var settle = function () {
    if (doc.classList.contains('deck')) return; // Folienwechsel übernimmt deck.js
    if (!doc.classList.contains('slides')) return;
    if (gliding) { gliding = false; return; }
    var y = window.scrollY, best = null, bd = 1e9, lim = window.innerHeight * .22;
    anchors().forEach(function (a) {
      var d = a - y;
      if (Math.abs(d) < 3 || Math.abs(d) > lim) return;
      if (lastDir && d * lastDir < 0 && Math.abs(d) > lim * .35) return; // nicht weit gegen die Richtung zurückziehen
      if (Math.abs(d) < bd) { bd = Math.abs(d); best = a; }
    });
    if (best !== null) { gliding = true; window.scrollTo({ top: best, behavior: reduceMotion.matches || lite ? 'auto' : 'smooth' }); }
  };
  window.addEventListener('scroll', function () {
    var y = window.scrollY; if (y !== lastY) { lastDir = y > lastY ? 1 : -1; lastY = y; }
    if (!pinTick) { pinTick = true; requestAnimationFrame(pinUpdate); }
    clearTimeout(idle); idle = setTimeout(settle, 220);
  }, { passive: true });
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (t) { window.addEventListener(t, function () { gliding = false; }, { passive: true }); });
  // Schnelles Wischen auf dem Touchpad: Der Schwung (Trägheit) lief bisher über mehrere Folien hinweg.
  // Nur wenn eine Geste deutlich schneller ist als normales Scrollen, hält der Schwung am nächsten
  // Anhaltspunkt an; der Rest dieser Geste wird verworfen. Langsames Scrollen bleibt unberührt.
  var fl = { t: 0, dir: 0, n: 0, v: 0, fast: false, caught: false, y0: 0, target: null, last: 0 };
  window.addEventListener('wheel', function (e) {
    if (!doc.classList.contains('slides') || doc.classList.contains('deck') || e.ctrlKey || !e.deltaY) return;
    var now = performance.now(), dy = e.deltaMode === 1 ? e.deltaY * 40 : (e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY);
    var dir = dy > 0 ? 1 : -1, dt = now - fl.t, ady = Math.abs(dy);
    var fresh = dt > 160 || dir !== fl.dir || (fl.caught && ady > fl.last * 1.8 && fl.last < 24);
    if (fresh) { fl = { t: now, dir: dir, n: 0, v: 0, fast: false, caught: false, y0: window.scrollY, target: null, last: ady }; }
    else { fl.n++; fl.v = fl.v * .6 + (ady / Math.max(dt, 8)) * .4; fl.t = now; fl.last = ady; }
    if (fl.caught) { e.preventDefault(); return; }
    if (!fl.fast && fl.n >= 3 && fl.v > 2.4) fl.fast = true;
    if (!fl.fast) return;
    if (fl.target === null) {
      var best = NaN;
      anchors().forEach(function (a) { if (dir > 0 ? a > fl.y0 + 24 && !(a >= best) : a < fl.y0 - 24 && !(a <= best)) best = a; });
      fl.target = best;
    }
    if (isNaN(fl.target)) return;
    var ny = window.scrollY + dy;
    if (dir > 0 ? ny >= fl.target : ny <= fl.target) {
      e.preventDefault(); fl.caught = true; gliding = true;
      window.scrollTo({ top: fl.target, behavior: 'auto' });
    }
  }, { passive: false });
  window.addEventListener('resize', function () { requestAnimationFrame(fitAll); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  window.addEventListener('load', fitAll);
  // Kino-Hero ab 820 px Breite (wie Idee 2). Edge mit Seitenleiste/Zoom unterschritt 1024 px.
  var desktop = window.matchMedia('(min-width: 820px) and (min-height: 520px)');
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  /* 1 Hero: Fenster zum Schweiz-Flug ------------------------------------ */
  var hero = document.querySelector('[data-hero]');
  if (hero) {
    var stage = hero.querySelector('[data-stage]');
    var frame = hero.querySelector('[data-frame]');
    var film = hero.querySelector('[data-film]');
    var inner = hero.querySelector('[data-film-inner]');
    var bar = hero.querySelector('[data-filmbar]');
    var shade = hero.querySelector('[data-shade]');
    var paths = hero.querySelector('[data-paths]');
    var hint = hero.querySelector('.hero__scroll');
    var video = hero.querySelector('[data-video]');
    var toggle = hero.querySelector('[data-video-toggle]');
    var label = hero.querySelector('[data-video-label]');
    var box = null, ticking = false, cinematic = false, onFilm = false, heroTop = 0, heroDist = 1, heroH = 0;

    // Start: Der Film füllt das ganze Fenster, in der Mitte steht das weisse A, der Name klein unten rechts.
    // Beim Scrollen zieht sich der Film in die Box zurück, das A fliegt in die Kopfzeile und der Name
    // wandert nach links. Dabei füllt sich die Schrift mit dem laufenden Film (Canvas, nur so gross wie der Name).
    var onStage = true;
    var nameEl = hero.querySelector('[data-name]'), fill = hero.querySelector('[data-name-fill]'), mark = hero.querySelector('[data-mark]');
    var words = nameEl.querySelectorAll('span'), subs = hero.querySelectorAll('.hero__sub');
    var brand = document.querySelector('.site-header .brand img');
    var fctx = fill.getContext('2d'), canFill = !!fctx && 'letterSpacing' in fctx, fillOn = false, fillGeo = null;
    var reset = function () {
      [film, inner, bar, nameEl, mark].forEach(function (el) { if (el) el.style.transform = ''; });
      subs.forEach(function (el) { el.style.transform = ''; });
      [shade, paths, hint, fill, mark, brand].forEach(function (el) { if (el) el.style.opacity = ''; });
      nameEl.style.color = '';
      if (paths) paths.style.pointerEvents = '';
      document.body.classList.remove('on-film'); onFilm = false;
    };
    // Schriftgeometrie für das Canvas: gleiche Schrift, gleiche Grundlinie wie der HTML-Text
    var sizeFill = function () {
      if (!canFill) return;
      var cs = getComputedStyle(nameEl), fs = parseFloat(cs.fontSize), dpr = lite ? 1 : Math.min(2, window.devicePixelRatio || 1), pad = Math.ceil(fs * .16);
      var w = 0; words.forEach(function (x) { w = Math.max(w, x.offsetWidth); });
      fillGeo = { w: w + pad * 2, h: nameEl.offsetHeight + pad * 2, pad: pad, dpr: dpr, ls: cs.letterSpacing, font: cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily };
      fill.width = Math.round(fillGeo.w * dpr); fill.height = Math.round(fillGeo.h * dpr);
      fill.style.cssText += ';width:' + fillGeo.w + 'px;height:' + fillGeo.h + 'px;left:' + (-pad) + 'px;top:' + (-pad) + 'px';
      fctx.font = fillGeo.font; fctx.letterSpacing = fillGeo.ls;
      var m = fctx.measureText('Ag'), lh = words[0].offsetHeight;
      fillGeo.lines = [].map.call(words, function (x) { return [x.textContent, x.offsetLeft + pad, x.offsetTop + pad + (lh - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent]; });
      drawFill();
    };
    var drawFill = function () {
      if (!canFill || !fillGeo || !video || video.readyState < 2) return;
      var g = fillGeo, c = fctx, vw = video.videoWidth, vh = video.videoHeight, k = Math.max(g.w / vw, g.h / vh);
      c.setTransform(g.dpr, 0, 0, g.dpr, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, g.w, g.h);
      c.font = g.font; c.letterSpacing = g.ls; c.fillStyle = '#fff';
      g.lines.forEach(function (t) { c.fillText(t[0], t[1], t[2]); });
      c.globalCompositeOperation = 'source-in'; c.drawImage(video, (g.w - vw * k) / 2, (g.h - vh * k) / 2, vw * k, vh * k);
    };
    var loopOn = false;
    var fillLoop = function () {
      if (!fillOn || !onStage || video.paused) { loopOn = false; return; }
      loopOn = true; drawFill();
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(fillLoop); else setTimeout(fillLoop, 42);
    };
    var wakeFill = function () { if (fillOn && !loopOn) { drawFill(); fillLoop(); } };
    if (video) ['play', 'playing', 'loadeddata', 'seeked'].forEach(function (n) { video.addEventListener(n, wakeFill); });

    var measure = function () {
      if (!cinematic) return;
      reset();
      var s = stage.getBoundingClientRect(), f = frame.getBoundingClientRect();
      var rel = function (el) { var r = el.getBoundingClientRect(); return { l: r.left - s.left, t: r.top - s.top, w: r.width, h: r.height }; };
      var A = rel(words[0]), D = rel(words[1]), S = rel(subs[0]), M = rel(mark), B = brand ? rel(brand) : M, N = rel(nameEl);
      box = { W: s.width, H: s.height, t: f.top - s.top, l: f.left - s.left, r: s.right - f.right, b: s.bottom - f.bottom, N: N, S: S, M: M, B: B, g: A.l };
      box.ns = Math.min(.5, s.width * .2 / D.w);               // Name am Start: rund ein Fünftel der Breite
      box.nx = s.width - A.l - D.w * box.ns - 6;
      box.ny = s.height - N.h * box.ns - 74;
      box.sy = s.height - S.h - 74;                            // Untertitel über der Filmleiste
      heroTop = hero.getBoundingClientRect().top + window.scrollY;
      heroH = hero.offsetHeight;
      heroDist = Math.max(1, heroH - window.innerHeight);
      sizeFill();
      render();
    };

    var resume = null;
    var render = function () {
      ticking = false;
      if (!cinematic || !box) return;
      var p = clamp((window.scrollY - heroTop) / heroDist, 0, 1);
      var e = ease(clamp(p / .92, 0, 1));
      var l = box.l * e, t = box.t * e, r = box.r * e, b = box.b * e;
      var sx = (box.W - l - r) / box.W, sy = (box.H - t - b) / box.H;
      film.style.transform = 'translate3d(' + l.toFixed(2) + 'px,' + t.toFixed(2) + 'px,0) scale(' + sx.toFixed(5) + ',' + sy.toFixed(5) + ')';
      inner.style.transform = 'scale(' + (1 / sx).toFixed(5) + ',' + (1 / sy).toFixed(5) + ') translate3d(' + (-l).toFixed(2) + 'px,' + (-t).toFixed(2) + 'px,0)';
      if (video) { // Bild passt sich der Box an, statt nur einen Ausschnitt zu zeigen
        var fw = box.W - l - r, fh = box.H - t - b, vs = Math.max(fw / box.W, fh / box.H);
        video.style.transform = 'translate(' + (l + fw / 2 - box.W / 2).toFixed(2) + 'px,' + (t + fh / 2 - box.H / 2).toFixed(2) + 'px) scale(' + vs.toFixed(5) + ')';
      }
      // Name: von unten rechts nach links, wird dabei gross
      var k = Math.pow(box.ns, 1 - e);
      nameEl.style.transform = 'translate(' + ((box.nx - box.N.l) * (1 - e)).toFixed(2) + 'px,' + ((box.ny - box.N.t) * (1 - e)).toFixed(2) + 'px) scale(' + k.toFixed(4) + ')';
      var fo = clamp((e - .58) / .34, 0, 1);
      fill.style.opacity = canFill ? fo.toFixed(3) : '0';
      if (!canFill) nameEl.style.color = e > .5 ? '#1F77A6' : '';
      if ((fo > 0) !== fillOn) { fillOn = fo > 0; wakeFill(); }
      subs.forEach(function (el) { el.style.transform = 'translate(0,' + ((box.sy - box.S.t) * (1 - e)).toFixed(2) + 'px)'; });
      // A-Logo: aus der Mitte an seinen Platz in der Kopfzeile
      var m = ease(clamp(p / .62, 0, 1)), ms = Math.pow(box.B.w / box.M.w, m);
      mark.style.transform = 'translate(' + ((box.B.l - box.M.l) * m).toFixed(2) + 'px,' + ((box.B.t - box.M.t) * m).toFixed(2) + 'px) scale(' + ms.toFixed(5) + ')';
      mark.style.opacity = m < 1 ? '1' : '0';
      // Sobald das A den Film verlässt, wechselt es von Weiss zu Blau
      var mw = box.M.w * ms, mx = box.M.l + (box.B.l - box.M.l) * m + mw / 2, my = box.M.t + (box.B.t - box.M.t) * m + mw * .4;
      mark.classList.toggle('is-out', mx < l || my < t || (my < 64 && !(t < 5)));
      if (brand) brand.style.opacity = m < 1 ? '0' : '1';
      if (bar) bar.style.transform = 'translate3d(' + (l + (box.g - 14) * (1 - e)).toFixed(2) + 'px,' + (-b).toFixed(2) + 'px,0)';
      if (shade) shade.style.opacity = (1 - e).toFixed(3);
      if (hint) hint.style.opacity = (1 - clamp(p * 6, 0, 1)).toFixed(3);
      if (paths) { paths.style.opacity = clamp((e - .72) / .28, 0, 1).toFixed(3); paths.style.pointerEvents = e > .8 ? '' : 'none'; }
      var nowOn = t < 5 && heroTop + heroH - window.scrollY > 80;
      if (nowOn !== onFilm) { onFilm = nowOn; document.body.classList.toggle('on-film', nowOn); }
      // Ohne Grafikkarte: Film steht während der Bewegung kurz still, damit nichts ruckelt
      if (lite && video && p > 0 && p < 1 && toggle.getAttribute('aria-pressed') !== 'true') {
        if (!video.paused) video.pause();
        clearTimeout(resume); resume = setTimeout(function () { if (toggle.getAttribute('aria-pressed') !== 'true' && onStage) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); } }, 220);
      }
    };
    var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(render); } };

    var setHeroMode = function () {
      // Das Öffnen folgt direkt dem Scrollen (vom Menschen gesteuert, keine Autoplay-Bewegung).
      // Darum auch bei «Bewegung reduzieren» aktiv: Windows meldet das oft systemweit (Edge).
      cinematic = desktop.matches;
      hero.classList.toggle('is-cinematic', cinematic);
      if (!cinematic) { reset(); if (video) video.style.transform = ''; }
      measure();
    };

    setHeroMode();
    // Auftakt: Das A steigt auf, danach folgen Name und Untertitel (einmalig, nur ganz oben)
    if (cinematic && !reduceMotion.matches && window.scrollY < 10 && stage.animate) {
      mark.querySelectorAll('path').forEach(function (n, i) { n.animate([{ transform: 'translateY(5px)', opacity: 0 }, { transform: 'none', opacity: n.getAttribute('opacity') || 1 }], { duration: 800, delay: 150 + i * 160, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' }); });
      words.forEach(function (n, i) { n.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 700, delay: 600 + i * 90, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' }); });
      hero.querySelectorAll('.hero__sub').forEach(function (n) { n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 700, fill: 'backwards' }); });
      if (!lite) hero.querySelector('[data-film-inner]').parentNode.animate([{ opacity: .0 }, { opacity: 1 }], { duration: 500 });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { requestAnimationFrame(measure); });
    desktop.addEventListener && desktop.addEventListener('change', setHeroMode);
    reduceMotion.addEventListener && reduceMotion.addEventListener('change', setHeroMode);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

    // Film: bei reduzierter Bewegung nicht automatisch abspielen; Pause-Knopf (WCAG 2.2.2).
    var setPlaying = function (play) {
      if (!video) return;
      if (play) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); } else { video.pause(); }
      toggle.setAttribute('aria-pressed', play ? 'false' : 'true');
      label.textContent = play ? 'Film pausieren' : 'Film abspielen';
    };
    if (video) {
      if (reduceMotion.matches) { video.removeAttribute('autoplay'); setPlaying(false); }
      toggle.addEventListener('click', function () { setPlaying(video.paused); });
      // Film nur abspielen, wenn sichtbar (spart Akku und CPU).
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            onStage = en.isIntersecting;
            if (toggle.getAttribute('aria-pressed') === 'true') return;
            if (en.isIntersecting) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); } else { video.pause(); }
          });
        }, { threshold: .05 }).observe(hero);
      }
    }
  }

  /* 2 Einblenden beim Scrollen ----------------------------------------- */
  var revealTargets = document.querySelectorAll('.reveal, [data-orchestra], .line');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* 3 Navigation: aktuelle Sektion, Zähler, Mobile-Menü ----------------- */
  var counter = document.querySelector('[data-counter]');
  var navLinks = document.querySelectorAll('[data-nav]');
  var sections = document.querySelectorAll('[data-section]');
  if ('IntersectionObserver' in window && sections.length) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        if (counter) counter.textContent = en.target.getAttribute('data-section');
        navLinks.forEach(function (a) {
          var on = a.getAttribute('data-nav') === id;
          a.classList.toggle('is-current', on);
          if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { so.observe(s); });
  }

  var burger = document.querySelector('[data-burger]');
  var nav = document.getElementById('mainnav');
  if (burger && nav) {
    var close = function () { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); };
    burger.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* 4 Kompetenzen: Liste steuert Bildfläche ----------------------------- */
  var komp = document.querySelector('[data-komp]');
  if (komp) {
    var items = komp.querySelectorAll('[data-komp-item]');
    var panels = komp.querySelectorAll('[data-komp-panel]');
    var activate = function (i) {
      items.forEach(function (it) { it.classList.toggle('is-active', it.getAttribute('data-komp-item') === String(i)); });
      panels.forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-komp-panel') === String(i)); });
    };
    items.forEach(function (it) {
      var i = it.getAttribute('data-komp-item');
      it.addEventListener('mouseenter', function () { activate(i); });
      it.addEventListener('focus', function () { activate(i); });
    });
  }

  /* 5 CoT-Scrollytelling: der Schritt in Bildschirmmitte steuert die Bühne ---- */
  var morph = document.querySelector('[data-morph]');
  var storySteps = document.querySelectorAll('[data-step]');
  var storyCur = -1;
  var readStory = function () {
    if (!morph || !storySteps.length) return -1;
    var mid = window.innerHeight * .55, cur = 0;
    storySteps.forEach(function (el) { if (el.getBoundingClientRect().top < mid) cur = Number(el.getAttribute('data-step')); });
    return cur;
  };
  var writeStory = function (cur) {
    if (cur < 0 || cur === storyCur) return;
    storyCur = cur;
    morph.setAttribute('data-state', String(cur));
    storySteps.forEach(function (el) { el.classList.toggle('is-on', Number(el.getAttribute('data-step')) === cur); });
  };

  /* 7 Kompetenz-Relief: Pseudo-3D-Geländeblock auf Canvas (läuft ohne Grafikkarte).
     Ziehen dreht den Block, Tippen auf einen Gipfel fliegt hin, Scrollen dreht leicht mit. */
  (function () {
  var relief = document.querySelector('[data-relief]');
  if (relief) {
    var rStage = relief.querySelector('[data-relief-stage]');
    var rPin = relief.querySelector('[data-relief-pin]');
    var rBack = relief.querySelector('[data-relief-back]');
    var rG = [].slice.call(relief.querySelectorAll('[data-peak]'));
    var rCur = Number((relief.querySelector('.peak.is-on') || rG[0]).getAttribute('data-peak'));
    var rZoom = false, rTouched = false, rAuto = false;
    var rWide = function () { return window.matchMedia('(min-width: 820px)').matches; };
    var peaks = rG.map(function (g, pi) {
      var x = +g.getAttribute('data-x'), y = +g.getAttribute('data-y'), h = g.querySelectorAll('path:not(.peak__mark)').length;
      var rings = [];
      for (var k = 0; k < h; k++) {
        var R = (h - k) * 15 + 10, seed = pi * 1.7, pts = [];
        for (var i = 0; i < 48; i++) {
          var a = i / 48 * Math.PI * 2;
          var j = 1 + .13 * Math.sin(a * 3 + seed) + .08 * Math.sin(a * 5 + seed * 2) + .05 * Math.cos(a * 2 + k);
          pts.push([x + R * 1.35 * j * Math.cos(a), y + R * .95 * j * Math.sin(a)]);
        }
        rings.push({ k: k, t: k / Math.max(1, h - 1), pts: pts });
      }
      return { i: pi, x: x, y: y, h: h, name: g.querySelector('text').textContent, rings: rings };
    });
    var cv = document.createElement('canvas');
    cv.className = 'relief__canvas'; cv.setAttribute('aria-hidden', 'true');
    var ctx = cv.getContext && cv.getContext('2d');
    var css = getComputedStyle(doc);
    var col = function (n, f) { return (css.getPropertyValue(n) || f).trim(); };
    var C_INK = col('--c-ink', '#1A1D21'), C_GL = col('--c-glacier', '#5AA9D6'), C_GLS = col('--c-glacier-strong', '#1F77A6'), C_PAPER = col('--c-paper', '#FBFCFD');
    var FONT = col('--font', 'sans-serif');
    var ZS = 13; // Höhe pro Höhenlinie in Weltpixeln
    /* Kamera: aktueller Wert (cam) gleitet zum Ziel (tgt) */
    var cam = { th: -.32, pi: .56, s: 1, fx: 600, fy: 260 }, tgt = { th: -.32, pi: .56, s: 1, fx: 600, fy: 260 };
    var W = 0, H = 0, DPR = 1, fit = 1, raf = 0;
    var size = function () {
      W = cv.clientWidth || rStage.clientWidth; H = cv.clientHeight || rStage.clientHeight; DPR = lite ? 1 : Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); fit = rWide() ? Math.min(W / 1200, H / 520) * .84 : W / 1000;
    };
    /* Welt (x, y, z) -> Bildschirm */
    var proj = function (x, y, z, c) {
      var dx = x - c.fx, dy = y - c.fy, co = Math.cos(c.th), si = Math.sin(c.th);
      var rx = dx * co - dy * si, ry = dx * si + dy * co;
      var k = fit * c.s;
      return [W / 2 + rx * k, H * .56 + (ry * c.pi - z * Math.cos(c.pi * 1.2) * 1.1) * k, ry];
    };
    var mix = function (t, a, b) { return Math.round(a + (b - a) * t); };
    var shade = function (t, on, dark) { // Eisweiss -> Gletscherblau
      var r = mix(t, 244, on ? 90 : 168), g = mix(t, 247, on ? 169 : 205), b = mix(t, 249, on ? 214 : 226);
      if (dark) { r = Math.round(r * .8); g = Math.round(g * .84); b = Math.round(b * .88); }
      return 'rgb(' + r + ',' + g + ',' + b + ')';
    };
    var poly = function (pts) { ctx.beginPath(); for (var i = 0; i < pts.length; i++) ctx[i ? 'lineTo' : 'moveTo'](pts[i][0], pts[i][1]); ctx.closePath(); };
    var summits = [];
    var draw = function () {
      var c = cam;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
      /* Sockel: Deckfläche + zwei sichtbare Seitenflächen */
      var cs = [[0, 0], [1200, 0], [1200, 520], [0, 520]].map(function (p) { return proj(p[0], p[1], 0, c); });
      var cb = [[0, 0], [1200, 0], [1200, 520], [0, 520]].map(function (p) { return proj(p[0], p[1], -34, c); });
      for (var e = 0; e < 4; e++) {
        var n = (e + 1) % 4;
        if (cs[e][2] + cs[n][2] > 0) { // Kante zeigt zum Betrachter
          poly([cs[e], cs[n], cb[n], cb[e]]); ctx.fillStyle = e % 2 ? '#dfe7ed' : '#e8eef2'; ctx.fill();
          ctx.strokeStyle = 'rgba(26,29,33,.18)'; ctx.lineWidth = 1; ctx.stroke();
        }
      }
      poly(cs); ctx.fillStyle = C_PAPER; ctx.fill(); ctx.strokeStyle = 'rgba(26,29,33,.28)'; ctx.stroke();
      ctx.strokeStyle = 'rgba(26,29,33,.07)'; ctx.beginPath();
      for (var gx = 120; gx < 1200; gx += 120) { var a1 = proj(gx, 0, 0, c), a2 = proj(gx, 520, 0, c); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); }
      for (var gy = 104; gy < 520; gy += 104) { var b1 = proj(0, gy, 0, c), b2 = proj(1200, gy, 0, c); ctx.moveTo(b1[0], b1[1]); ctx.lineTo(b2[0], b2[1]); }
      ctx.stroke();
      /* Höhenlinien als Terrassen: Ebene für Ebene, hinten vor vorne */
      var all = [];
      peaks.forEach(function (p) { p.rings.forEach(function (r) { all.push({ p: p, r: r, d: proj(p.x, p.y, 0, c)[2] }); }); });
      all.sort(function (A, B) { return A.r.k - B.r.k || A.d - B.d; });
      all.forEach(function (it) {
        var on = it.p.i === rCur, z = (it.r.k + 1) * ZS, top = [], side = [];
        for (var i = 0; i < it.r.pts.length; i++) {
          var q = it.r.pts[i]; top.push(proj(q[0], q[1], z, c)); side.push(proj(q[0], q[1], z - ZS, c));
        }
        poly(side); ctx.fillStyle = shade(it.r.t * .9 + .1, on, true); ctx.fill();
        poly(top); ctx.fillStyle = shade(it.r.t * .9 + .1, on, false); ctx.fill();
        ctx.lineWidth = on ? 1.2 : .8; ctx.strokeStyle = on ? 'rgba(31,119,166,.75)' : 'rgba(26,29,33,.22)'; ctx.stroke();
      });
      /* Gipfel: Markierung und Name */
      summits = peaks.map(function (p) { var s = proj(p.x, p.y, (p.h + 1) * ZS, c); return { i: p.i, x: s[0], y: s[1], p: p }; });
      ctx.textAlign = 'center';
      summits.forEach(function (s) {
        var on = s.i === rCur;
        ctx.beginPath(); ctx.moveTo(s.x - 7, s.y + 4); ctx.lineTo(s.x, s.y - 9); ctx.lineTo(s.x + 7, s.y + 4); ctx.closePath();
        ctx.fillStyle = on ? C_GLS : C_INK; ctx.fill();
        ctx.font = (on ? '700 ' : '600 ') + Math.round(clamp(13 * c.s * fit / .9 + 3, 12, 19)) + 'px ' + FONT;
        ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(251,252,253,.92)'; ctx.lineJoin = 'round';
        ctx.strokeText(s.p.name, s.x, s.y - 16); ctx.fillStyle = on ? C_GLS : C_INK; ctx.fillText(s.p.name, s.x, s.y - 16);
      });
      /* Stecknadel + Belegfenster am gewählten Gipfel */
      var sc = summits[rCur];
      rPin.style.transform = 'translate3d(' + sc.x.toFixed(1) + 'px,' + (sc.y + 2).toFixed(1) + 'px,0)';
      var win = relief.querySelector('[data-win="' + rCur + '"]');
      if (win && rWide()) {
        var ww = win.offsetWidth, wh = win.offsetHeight;
        var wx = sc.x > W / 2 ? sc.x - ww + 40 : sc.x - 40, wy = sc.y + 26;
        if (wy + wh > H - 12) wy = Math.max(12, sc.y - 44 - wh);
        win.style.transform = 'translate3d(' + Math.max(12, Math.min(W - ww - 12, wx)).toFixed(1) + 'px,' + wy.toFixed(1) + 'px,0)';
      } else if (win) { win.style.transform = ''; }
    };
    var instant = function () { return reduceMotion.matches; };
    var tick = function () {
      raf = 0; var moving = false, f = instant() ? 1 : (lite ? .22 : .14);
      ['th', 'pi', 's', 'fx', 'fy'].forEach(function (k) {
        var d = tgt[k] - cam[k];
        if (Math.abs(d) > (k === 'fx' || k === 'fy' ? .3 : .0015)) { cam[k] += d * f; moving = true; } else cam[k] = tgt[k];
      });
      draw();
      if (moving) raf = requestAnimationFrame(tick);
    };
    var kick = function () { if (!raf) raf = requestAnimationFrame(tick); };
    var aim = function () {
      var p = peaks[rCur];
      if (rZoom && rWide()) { tgt.s = 1.7; tgt.fx = p.x + (p.x > 600 ? 120 : -120) * 0; tgt.fy = p.y; tgt.pi = .5; }
      else { tgt.s = 1; tgt.fx = 600; tgt.fy = 260; }
      kick();
    };
    var place = function () { size(); aim(); draw(); };
    var pick = function (i, zoom) {
      rCur = Number(i); rZoom = !!zoom;
      rG.forEach(function (g) { g.classList.toggle('is-on', g.getAttribute('data-peak') === String(i)); });
      relief.querySelectorAll('[data-peak-btn]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-peak-btn') === String(i) ? 'true' : 'false'); });
      relief.querySelectorAll('[role="tabpanel"]').forEach(function (p) { p.hidden = p.id !== 'peak-panel-' + i; });
      relief.querySelectorAll('[data-win]').forEach(function (w) {
        var on = w.getAttribute('data-win') === String(i);
        w.hidden = !on; w.classList.remove('is-in'); w.classList.toggle('is-docked', on && (rZoom || !rWide()));
      });
      rBack.hidden = !(rZoom && rWide());
      relief.classList.toggle('is-zoomed', rZoom && rWide());
      aim(); draw();
      var w = relief.querySelector('[data-win="' + i + '"]');
      requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('is-in'); }); });
    };
    if (ctx) {
      rStage.insertBefore(cv, rStage.firstChild);
      relief.classList.add('relief--3d');
      /* Ziehen: waagrecht drehen, senkrecht (nur Maus) neigen. Kurzer Klick = Gipfel wählen. */
      var drag = null;
      cv.addEventListener('pointerdown', function (e) {
        rTouched = true; drag = { x: e.clientX, y: e.clientY, th: tgt.th, pi: tgt.pi, moved: false, id: e.pointerId, mouse: e.pointerType === 'mouse' };
      });
      cv.addEventListener('pointermove', function (e) {
        if (!drag) {
          var r0 = cv.getBoundingClientRect(), hx = e.clientX - r0.left, hy = e.clientY - r0.top;
          cv.style.cursor = summits.some(function (s) { return Math.abs(s.x - hx) < 60 && Math.abs(s.y - 8 - hy) < 34; }) ? 'pointer' : 'grab';
          return;
        }
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 6) { drag.moved = true; try { cv.setPointerCapture(drag.id); } catch (er) {} relief.classList.add('is-drag'); }
        if (!drag.moved) return;
        tgt.th = clamp(drag.th + dx / W * 1.6, -.75, .75);
        if (drag.mouse) tgt.pi = clamp(drag.pi - dy / H * .6, .38, .78);
        cam.th = tgt.th; cam.pi = tgt.pi; kick();
      });
      var up = function (e) {
        if (!drag) return; var was = drag; drag = null; relief.classList.remove('is-drag');
        if (was.moved) return;
        var r0 = cv.getBoundingClientRect(), hx = e.clientX - r0.left, hy = e.clientY - r0.top, best = null, bd = 1e9;
        summits.forEach(function (s) { var d = Math.hypot(s.x - hx, (s.y - 8 - hy) * 1.4); if (d < bd) { bd = d; best = s; } });
        if (best && bd < 70) pick(best.i, true); else if (rZoom) pick(rCur, false);
      };
      cv.addEventListener('pointerup', up);
      cv.addEventListener('pointercancel', function () { drag = null; relief.classList.remove('is-drag'); });
    }
    relief.addEventListener('click', function (e) {
      var t = e.target.closest('[data-peak-btn]');
      if (t) { pick(t.getAttribute('data-peak-btn'), true); return; }
      if (e.target.closest('[data-relief-back]')) pick(rCur, false);
    });
    relief.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && rZoom) pick(rCur, false);
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target.closest('[data-relief-stage]')) { tgt.th = clamp(tgt.th + (e.key === 'ArrowLeft' ? -.15 : .15), -.75, .75); kick(); }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { relief.classList.toggle('is-live', en[0].isIntersecting); }).observe(relief);
    }
    var rRes = null;
    window.addEventListener('resize', function () { clearTimeout(rRes); rRes = setTimeout(place, 120); });
    if (ctx) place();
    pick(rCur, false);
    /* Scroll dreht den Block leicht und fliegt in der zweiten Hälfte zum Gipfel */
    pinHandlers.relief = function (p) {
      if (rTouched) return;
      tgt.th = -.32 + clamp(p, 0, 1) * .5; kick();
      if (p > .45 && !rZoom) { rAuto = true; pick(rCur, true); }
      else if (p < .35 && rZoom && rAuto) { rAuto = false; pick(rCur, false); }
    };
    if (!reduceMotion.matches && 'IntersectionObserver' in window) {
      var rio = new IntersectionObserver(function (en) {
        if (doc.classList.contains('slides') || !en[0].isIntersecting || en[0].intersectionRatio < .6) return;
        rio.disconnect();
        setTimeout(function () { if (!rTouched && !rZoom) pick(rCur, true); }, 2300);
      }, { threshold: [.6] });
      rio.observe(rStage);
    }
  }
  })();

  /* 7b Orchestrierung: SVG-Impulse nur laufen lassen, solange sichtbar ---- */
  var orchSvg = document.querySelector('[data-orchestra] svg') || document.querySelector('.orchestra svg');
  if (orchSvg && orchSvg.pauseAnimations && 'IntersectionObserver' in window) {
    orchSvg.pauseAnimations();
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting && !reduceMotion.matches) orchSvg.unpauseAnimations(); else orchSvg.pauseAnimations();
    }).observe(orchSvg);
  }

  /* 7c Orchestrierung: Beispielablauf wandert per Scroll von Rolle zu Rolle */
  var orch = document.querySelector('.orchestra[data-pin-name="orchestra"]');
  if (orch && orchSvg) {
    var oSteps = [].slice.call(orch.querySelectorAll('[data-run]'));
    var oNodes = {}; [].slice.call(orch.querySelectorAll('[data-node]')).forEach(function (g) { oNodes[g.getAttribute('data-node')] = g; });
    var oTok = orch.querySelector('.orch-token'), oHand = orch.querySelector('.orch-hand');
    var oCur = -1, oFocus = null;
    var oXY = function (n) { var g = oNodes[n]; return [+g.getAttribute('data-x'), +g.getAttribute('data-y')]; };
    var oSet = function (k) {
      k = clamp(k, 0, oSteps.length - 1); if (k === oCur) return;
      var prevN = oCur < 0 ? '-1' : oSteps[oCur].getAttribute('data-n');
      oCur = k; var n = oSteps[k].getAttribute('data-n'), to = oXY(n), from = oXY(prevN);
      oSteps.forEach(function (li, i) { li.classList.toggle('is-on', i === k); li.classList.toggle('is-done', i < k); });
      Object.keys(oNodes).forEach(function (key) { oNodes[key].classList.toggle('is-on', key === n); });
      orch.querySelectorAll('[data-line]').forEach(function (l) { l.classList.toggle('is-on', l.getAttribute('data-line') === n); });
      oTok.style.transform = 'translate(' + to[0] + 'px,' + to[1] + 'px)';
      oHand.setAttribute('x1', from[0]); oHand.setAttribute('y1', from[1]); oHand.setAttribute('x2', to[0]); oHand.setAttribute('y2', to[1]);
      oHand.classList.remove('is-go'); void oHand.getBBox(); oHand.classList.add('is-go');
      orch.style.setProperty('--run', k / (oSteps.length - 1));
    };
    oSet(0);
    pinHandlers.orchestra = function (p) { if (oFocus === null) oSet(Math.floor(clamp(p * 1.15, 0, .999) * oSteps.length)); };
    /* Rolle antippen: Rolle hervorheben, Ablauf springt zum passenden Schritt */
    var oPick = function (key) {
      oFocus = key; orch.classList.toggle('is-focus', key !== null);
      Object.keys(oNodes).forEach(function (k2) { oNodes[k2].classList.toggle('is-focus', k2 === key); });
      if (key === null) return;
      for (var i = 0; i < oSteps.length; i++) if (oSteps[i].getAttribute('data-n') === key) { var f = oFocus; oFocus = null; oSet(i); oFocus = f; return; }
    };
    Object.keys(oNodes).forEach(function (key) {
      var g = oNodes[key];
      g.addEventListener('click', function () { oPick(oFocus === key ? null : key); });
      g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); oPick(oFocus === key ? null : key); } });
    });
    oSteps.forEach(function (li, i) { li.addEventListener('click', function () { oPick(null); oSet(i); }); });
    window.addEventListener('scroll', function () { if (oFocus !== null) oPick(null); }, { passive: true });
    /* ohne Folienmodus (Handy): Ablauf läuft langsam von selbst, solange sichtbar */
    if ('IntersectionObserver' in window) {
      var oTimer = null;
      new IntersectionObserver(function (en) {
        clearInterval(oTimer); oTimer = null;
        if (!en[0].isIntersecting || doc.classList.contains('slides') || reduceMotion.matches) return;
        oTimer = setInterval(function () { if (oFocus === null) { var nx = (oCur + 1) % oSteps.length; oCur = nx === 0 ? -1 : oCur; oSet(nx); } }, 2200);
      }, { threshold: .4 }).observe(orch);
    }
  }

  /* 7d Über mich: Satz und Kreise folgen dem Scrollweg; ohne Folien einmalig beim Sichtbarwerden */
  var ue = document.querySelector('[data-ueber]');
  if (ue) {
    var ueN = (ue.querySelectorAll('.ww').length || 1);
    var ueSet = function (p) { p = clamp(p, 0, 1); ue.style.setProperty('--wp', (clamp(p / .6, 0, 1) * (ueN + 1)).toFixed(2)); ue.style.setProperty('--q', clamp((p - .15) / .7, 0, 1).toFixed(3)); };
    pinHandlers.ueber = ueSet;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en, ob) {
        if (!en[0].isIntersecting || doc.classList.contains('slides')) return;
        ob.disconnect(); var t0 = performance.now();
        if (reduceMotion.matches) { ueSet(1); return; }
        (function step(now) { var k = (now - t0) / 2600; ueSet(k); if (k < 1) requestAnimationFrame(step); })(t0);
      }, { threshold: .35 }).observe(ue);
    } else ueSet(1);
    var bt = ue.querySelector('[data-bern-time]');
    if (bt && window.Intl) {
      var fmt = new Intl.DateTimeFormat('de-CH', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Zurich' });
      var tickBern = function () { bt.textContent = fmt.format(new Date()); };
      tickBern(); setInterval(tickBern, 30000);
    }
  }

  /* 7e CoT Mini-Demo: Wallet mit Beispieldaten, rechnet live */
  (function () {
    var cd = document.querySelector('[data-cotdemo]'); if (!cd) return;
    var list = cd.querySelector('[data-cd-list]'), budget = cd.querySelector('[data-cd-budget]'), pts = cd.querySelector('[data-cd-pts]');
    var chf = function (v) { var p = v.toFixed(2).split('.'); return 'CHF ' + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, "'") + '.' + p[1]; };
    var catCol = { Flug: '#4FA8D1', Hotel: '#1F77A6', Bahn: '#9CC9E3', Andere: '#C7D0D8' };
    var calc = function () {
      var tot = 0, open = 0, cats = {};
      list.querySelectorAll('li').forEach(function (li) {
        var a = Number(li.getAttribute('data-amt')), c = li.getAttribute('data-cat');
        tot += a; if (!li.querySelector('input').checked) open += a; cats[c] = (cats[c] || 0) + a;
      });
      var b = Number(budget.value), share = tot / b, cash = Math.max(0, tot - Number(pts.value) / 100);
      cd.querySelector('[data-cd-budget-out]').textContent = chf(b);
      cd.querySelector('[data-cd-pts-out]').textContent = Number(pts.value).toLocaleString('de-CH') + ' Punkte';
      var m = cd.querySelector('[data-cd-meter]'); m.style.width = Math.min(100, share * 100).toFixed(1) + '%'; m.classList.toggle('is-over', share > 1);
      cd.querySelector('[data-cd-meter-txt]').textContent = share > 1 ? 'Budget um ' + chf(tot - b) + ' überschritten' : Math.round(share * 100) + ' % verplant';
      cd.querySelector('[data-cd-total]').textContent = chf(tot);
      cd.querySelector('[data-cd-open]').textContent = chf(open);
      cd.querySelector('[data-cd-cash]').textContent = chf(cash);
      var bar = cd.querySelector('[data-cd-cats]'); bar.textContent = '';
      Object.keys(cats).forEach(function (c) { var i = document.createElement('i'); i.style.flexGrow = cats[c]; i.style.background = catCol[c] || '#C7D0D8'; i.title = c; bar.appendChild(i); });
    };
    cd.addEventListener('input', calc); cd.addEventListener('change', calc);
    cd.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cd-add]'); if (!b) return;
      var li = document.createElement('li'), a = Number(b.getAttribute('data-a'));
      li.setAttribute('data-amt', a); li.setAttribute('data-cat', b.getAttribute('data-c'));
      li.innerHTML = '<label><input type="checkbox" data-cd-paid><span class="cd-n"></span><em></em></label><b></b>';
      li.querySelector('.cd-n').textContent = b.getAttribute('data-n'); li.querySelector('em').textContent = b.getAttribute('data-c');
      li.querySelector('b').textContent = a.toFixed(2);
      list.appendChild(li); list.scrollTop = list.scrollHeight; b.disabled = true; calc();
    });
    calc();
  })();

  /* 8 Explosionsansicht CoT ---------------------------------------------- */
  var ex = document.querySelector('[data-explode]');
  if (ex) {
    var range = ex.querySelector('[data-explode-range]');
    var exStage = ex.querySelector('.explode__stage');
    var setX = function (v) { exStage.style.setProperty('--x', (v / 100).toFixed(3)); };
    range.addEventListener('input', function () { setX(range.value); if (Number(range.value) < 15) markTarget(); else clearTarget(); });
    pinHandlers.explode = function (p) {
      var v = Math.round(clamp((p - .08) / .7, 0, 1) * 100);
      if (String(v) === range.value) return;
      range.value = v; setX(v); if (v < 15) markTarget(); else clearTarget();
    };
    var current = null;
    var clearTarget = function () { ex.querySelectorAll('.is-target').forEach(function (l) { l.classList.remove('is-target'); }); };
    // Beim Zusammenschieben zeigt sich, wo die Wallet-Buchung in der Reiseübersicht landet.
    var markTarget = function () { clearTarget(); if (current === 'wallet') { var t = ex.querySelector('[data-mod-chip="reisen"]'); if (t) t.classList.add('is-target'); } };
    ex.querySelectorAll('[data-mod-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        current = b.getAttribute('data-mod-btn');
        ex.querySelectorAll('[data-mod-btn]').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        ex.querySelectorAll('[data-mod-info]').forEach(function (d) { d.hidden = d.getAttribute('data-mod-info') !== current; });
        ex.querySelectorAll('[data-mod-chip]').forEach(function (l) { l.classList.toggle('is-on', l.getAttribute('data-mod-chip') === current); });
        if (Number(range.value) < 50) { range.value = 70; setX(70); }
        clearTarget();
      });
    });
    // Beim ersten Sichtkontakt öffnet sich die App einmal kurz (nur mit Bewegung).
    if ('IntersectionObserver' in window && !reduceMotion.matches) {
      var once = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting || doc.classList.contains('slides')) return; once.disconnect();
        setTimeout(function () { if (range.value === '0') { range.value = 55; setX(55); } }, 500);
      }, { threshold: .5 });
      once.observe(exStage);
    }
  }

  /* 9 Werdegang als Bahnlinie: Der Scrollweg fährt den Zug durch die Landschaft (landschaft.js) -- */
  var dio = document.querySelector('[data-diorama]');
  var trainRead = function () { return null; };
  var trainWrite = function () {};
  if (dio && window.Landschaft) {
    var LS = window.Landschaft;
    var bahn = dio.querySelector('[data-bahn]'), bWorld = bahn.querySelector('[data-bahn-world]'), bTrain = bahn.querySelector('[data-bahn-train]');
    var bModels = bahn.querySelectorAll('[data-bahn-model]'), bNames = bahn.querySelectorAll('[data-bahn-name]');
    var bPath = bahn.querySelector('[data-bahn-leader]'), bKnot = bahn.querySelector('[data-bahn-knot]');
    var card = dio.querySelector('[data-dio-card]'), infos = card.querySelectorAll('[data-dio-info]'), goBtns = dio.querySelectorAll('[data-dio-go]');
    var nSt = bNames.length, HALT = 64, ENTRY = -620;          // Zugspitze hält 64 Einheiten nach der Stationsmitte
    var bS = 1, bW = 0, bH = 0, cxS = 0, cyS = 0, bCur = -1, bX = ENTRY, bT = ENTRY, bRaf = 0, bReady = false, manual = null, manualY = 0;
    var cardBox = null, tops = [82, 100, 70, 86, 60, 112];
    /* Abfahrtstafel: Fallblätter klappen auf den nächsten Halt */
    var board = dio.querySelector('[data-board]'), boardSt = [], boardShown = '';
    try { boardSt = JSON.parse(board ? board.getAttribute('data-stations') : '[]'); } catch (er) { boardSt = []; }
    var flapAbc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ0123456789·/.- ';
    var flapSet = function (el, txt, instant) {
      var len = Number(el.getAttribute('data-len')), cells = el.children;
      if (cells.length !== len) { el.textContent = ''; for (var c = 0; c < len; c++) el.appendChild(document.createElement('i')); cells = el.children; }
      txt = String(txt).toUpperCase(); if (txt.length > len) txt = txt.slice(0, len - 1) + '.'; if (el.getAttribute('data-flap') === 'track') while (txt.length < len) txt = ' ' + txt;
      [].forEach.call(cells, function (cell, i) {
        var fin = txt.charAt(i) || ' ';
        var tk = cell.tk = (cell.tk || 0) + 1; // neuer Text bricht laufendes Klappen ab
        if (instant || reduceMotion.matches || lite) { cell.textContent = fin; return; }
        if (cell.textContent === fin) return;
        var n = 3 + Math.floor(Math.random() * 4) + Math.floor(i / 3);
        (function spin(k) {
          if (cell.tk !== tk) return;
          cell.classList.remove('is-flip'); void cell.offsetWidth; cell.classList.add('is-flip');
          cell.textContent = k <= 0 ? fin : flapAbc.charAt(Math.floor(Math.random() * flapAbc.length));
          if (k > 0) setTimeout(function () { spin(k - 1); }, 70);
        })(n);
      });
    };
    var boardShow = function (k, instant) {
      if (!board || !boardSt.length) return;
      k = clamp(k, 0, boardSt.length - 1); var key = String(k);
      if (key === boardShown && !instant) return; boardShown = key;
      var st = boardSt[k];
      flapSet(board.querySelector('[data-flap="time"]'), st.w, instant);
      flapSet(board.querySelector('[data-flap="dest"]'), st.n, instant);
      flapSet(board.querySelector('[data-flap="track"]'), String(k + 1), instant);
    };
    if (board) boardShow(0, true);

    var bLayout = function () {
      var w = bahn.clientWidth, h = bahn.clientHeight; if (!w || !h) return;
      var wide = doc.classList.contains('slides'), S = wide ? clamp(w / 1290, .8, 1.55) : clamp(w / 760, .62, .95);
      cxS = w * (wide ? .53 : .62); cyS = h * (wide ? .665 : .6);
      if (S !== bS || !bReady) {
        bS = S;
        var dpr = lite ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
        var put = function (el, b, x, y) { el.style.left = ((x + b[0]) * S).toFixed(1) + 'px'; el.style.top = ((y + b[1]) * S).toFixed(1) + 'px'; };
        put(bahn.querySelector('[data-bahn-land]'), LS.world(bahn.querySelector('[data-bahn-land]'), S, dpr, nSt), 0, 0);
        bModels.forEach(function (m, i) { put(m, LS.station(m, m.getAttribute('data-bahn-model'), S, dpr), LS.px(i * LS.GAP, 0), LS.py(i * LS.GAP, 0, 0)); });
        bNames.forEach(function (n, i) { n.style.left = (LS.px(i * LS.GAP, -58) * S).toFixed(1) + 'px'; n.style.top = (LS.py(i * LS.GAP, -58, 0) * S).toFixed(1) + 'px'; });
        put(bTrain, LS.train(bTrain, S, dpr), 0, 0);
        bReady = true;
      }
      bW = w; bH = h;
      var cr = card.getBoundingClientRect(), br = bahn.getBoundingClientRect(), fk = br.width / w || 1;
      cardBox = wide ? { l: (cr.left - br.left) / fk, t: (cr.top - br.top) / fk + 54 } : null;
      bDraw();
    };
    var bShow = function (k) {
      if (k === bCur) return; bCur = k;
      bNames.forEach(function (n, i) { n.classList.toggle('is-cur', i === k); });
      bModels.forEach(function (m, i) { m.classList.toggle('is-cur', i === k); });
      goBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === k ? 'true' : 'false'); });
      if (k >= 0) infos.forEach(function (d, i) { d.classList.toggle('is-in', i === k); });
      dio.classList.toggle('has-card', k >= 0);
    };
    var bDraw = function () {
      if (!bReady) return;
      var S = bS, end = (nSt - 1) * LS.GAP + HALT, cam = clamp(bX, HALT, end);
      var ox = cxS - cam * S, oy = cyS - LS.py(cam, 0, 0) * S, d = (bX - cam) * S;
      bWorld.style.transform = 'translate3d(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px,0)';
      bTrain.style.transform = 'translate3d(' + (cxS + d).toFixed(1) + 'px,' + (cyS + d * .13).toFixed(1) + 'px,0)';
      var k = Math.round((bX - HALT) / LS.GAP), near = k >= 0 && k < nSt && Math.abs(bX - HALT - k * LS.GAP) < 92;
      bShow(near ? k : -1);
      boardShow(near ? k : Math.ceil((bX - HALT) / LS.GAP));
      if (near && cardBox) { // Bezugslinie vom Modell zur Karte
        var x0 = ox + LS.px(k * LS.GAP + 20, 95) * S, y0 = oy + LS.py(k * LS.GAP + 20, 95, LS.ZT + tops[k]) * S, x1 = cardBox.l, y1 = cardBox.t;
        bPath.setAttribute('d', 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' L' + (x0 + Math.min(70, (x1 - x0) * .4)).toFixed(1) + ' ' + y1.toFixed(1) + ' L' + x1.toFixed(1) + ' ' + y1.toFixed(1));
        bKnot.setAttribute('cx', x0.toFixed(1)); bKnot.setAttribute('cy', y0.toFixed(1));
      }
    };
    var bStep = function () {
      bRaf = 0; var d = bT - bX;
      bX = Math.abs(d) < .4 || reduceMotion.matches ? bT : bX + d * .13;
      bDraw(); if (bX !== bT) bRaf = requestAnimationFrame(bStep);
    };
    // Scrollweg -> Position: Der Zug bremst vor jeder Station ab und steht kurz still
    var IN = .1, OUT = .95;
    var posOf = function (p) {
      if (p <= IN) { var a = clamp(p / IN, 0, 1); return ENTRY + (HALT - ENTRY) * (1 - Math.pow(1 - a, 2)); }
      var u = clamp((p - IN) / (OUT - IN), 0, 1) * (nSt - 1), i = Math.min(nSt - 2, Math.floor(u)), f = clamp((u - i - .18) / .64, 0, 1);
      return HALT + (i + f * f * (3 - 2 * f)) * LS.GAP;
    };
    trainWrite = function (p) {
      if (p === null || p === undefined) return;
      if (manual !== null) { if (Math.abs(window.scrollY - manualY) < 60) return; manual = null; }
      bT = posOf(p); if (!bRaf) bRaf = requestAnimationFrame(bStep);
    };
    pinHandlers.diorama = function (p) { trainWrite(p); };
    trainRead = function () {
      if (doc.classList.contains('slides')) return null;
      var r = bahn.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < -200 || r.top > vh + 200) return null;
      return clamp((vh * .8 - r.top) / (vh * .8), 0, 1);
    };
    var goTo = function (k) {
      var pin = dio.closest('.pin');
      if (pin && doc.classList.contains('slides')) { // Folien: an die passende Stelle im Scrollweg
        var hh = parseFloat(getComputedStyle(doc).scrollPaddingTop) || 0, run = pin.offsetHeight - pin.firstElementChild.offsetHeight;
        window.scrollTo(0, Math.round(pin.getBoundingClientRect().top + window.scrollY - hh + run * (IN + (OUT - IN) * k / (nSt - 1))));
      } else { manual = k; manualY = window.scrollY; bT = HALT + k * LS.GAP; if (!bRaf) bRaf = requestAnimationFrame(bStep); }
    };
    dio.addEventListener('click', function (e) { var b = e.target.closest('[data-dio-go]'); if (b) goTo(Number(b.getAttribute('data-dio-go'))); });
    // Gezeichnet wird erst, wenn die Szene in die Nähe kommt oder der Browser Zeit hat
    var bInit = function () { if (!bReady) bLayout(); };
    if (window.requestIdleCallback) requestIdleCallback(bInit, { timeout: 2500 }); else setTimeout(bInit, 800);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { if (en[0].isIntersecting) bInit(); dio.classList.toggle('is-live', en[0].isIntersecting); }, { rootMargin: '300px' }).observe(bahn);
      new IntersectionObserver(function (en) { dio.classList.toggle('is-seen', en[0].isIntersecting); }, { threshold: .35 }).observe(dio);
    }
    var bRes = null;
    window.addEventListener('resize', function () { clearTimeout(bRes); bRes = setTimeout(bLayout, 160); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (bReady) { bReady = false; bLayout(); } });
  }

  /* 10 Kurz gefragt: Modus und aufklappbare Antworten -------------------- */
  var ask = document.querySelector('[data-ask]');
  if (ask) {
    ask.addEventListener('click', function (e) {
      var m = e.target.closest('[data-ask-mode]');
      if (m) {
        var mode = m.getAttribute('data-ask-mode');
        ask.querySelectorAll('[data-ask-mode]').forEach(function (b) { b.setAttribute('aria-pressed', b === m ? 'true' : 'false'); });
        ask.querySelectorAll('[data-ask-list]').forEach(function (l) { l.hidden = l.getAttribute('data-ask-list') !== mode; });
        return;
      }
      var q = e.target.closest('[data-ask-q]');
      if (q) {
        var open = q.getAttribute('aria-expanded') !== 'true';
        q.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.getElementById(q.getAttribute('aria-controls')).hidden = !open;
      }
    });
  }

  /* Gemeinsamer Scroll-Takt für Scrollytelling und Zug */
  var tick = false;
  var onScrollAll = function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () {
      tick = false;
      var cur = readStory(), tr = trainRead();   // zuerst lesen …
      writeStory(cur); trainWrite(tr);          // … dann schreiben (kein erzwungenes Layout)
    });
  };
  window.addEventListener('scroll', onScrollAll, { passive: true });
  window.addEventListener('resize', onScrollAll);
  onScrollAll();

  /* 6 Kontakt: Anliegen wählen, Formular auf TEST/DEV nie senden -------- */
  var form = document.querySelector('[data-form]');
  if (form) {
    var orgLabel = form.querySelector('[data-org-label]');
    var setMode = function (mode) {
      var r = form.querySelector('input[name="anliegen"][value="' + mode + '"]');
      if (r) r.checked = true;
      if (orgLabel) orgLabel.textContent = mode === 'stelle' ? 'Unternehmen und Stelle' : 'Firma';
    };
    form.addEventListener('change', function (e) { if (e.target.name === 'anliegen') setMode(e.target.value); });
    document.querySelectorAll('[data-mode-link]').forEach(function (a) {
      a.addEventListener('click', function () { setMode(a.getAttribute('data-mode-link')); });
    });
    /* Billett: Formular füllt das Billett live */
    var tk = document.querySelector('[data-ticket]');
    var tkSet = function (sel, val, ph) { var el = tk.querySelector(sel); if (!el) return; el.textContent = val || ph; el.classList.toggle('is-empty', !val); };
    var tkRender = function () {
      if (!tk) return;
      var mode = (form.querySelector('input[name="anliegen"]:checked') || {}).value || 'projekt';
      var name = form.querySelector('[name="name"]').value.trim(), org = form.querySelector('[name="firma"]').value.trim();
      var via = [].map.call(form.querySelectorAll('input[name="strecke[]"]:checked'), function (c) { return c.value; });
      tkSet('[data-t-kind]', mode === 'stelle' ? 'Gesprächsanfrage' : 'Projektanfrage', '');
      tkSet('[data-t-from]', name, 'Ihr Name');
      tkSet('[data-t-org]', org, mode === 'stelle' ? 'Unternehmen und Stelle' : 'Firma');
      tkSet('[data-t-via]', mode === 'stelle' ? 'Kennenlernen · Gespräch' : via.join(' → '), 'Strecke wählen');
      form.querySelector('[data-route]').hidden = mode === 'stelle';
      var d = new Date(); tk.querySelector('[data-t-date]').textContent = d.toLocaleDateString('de-CH', { day: '2-digit', month: '2-digit', year: 'numeric' });
      var seed = (name + '|' + org + '|' + via.join() + '|' + mode), h = 2166136261;
      for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
      tk.querySelector('[data-t-no]').textContent = ('000000' + (h % 1000000)).slice(-6);
      var stops = [], x = 0, hh = h;
      for (var k = 0; k < 34; k++) { var w = 1 + (hh & 3); hh = Math.imul(hh ^ (hh >>> 13), 2654435761) >>> 0; stops.push('#1A1D21 ' + x + 'px ' + (x + w) + 'px', 'transparent ' + (x + w) + 'px ' + (x + w + 2 + (hh & 1)) + 'px'); x += w + 2 + (hh & 1); }
      tk.querySelector('[data-t-code]').style.setProperty('--t-code', 'linear-gradient(90deg, ' + stops.join(', ') + ')');
      tk.classList.remove('is-stamped');
    };
    form.addEventListener('input', tkRender); form.addEventListener('change', tkRender);
    document.querySelectorAll('[data-mode-link]').forEach(function (a) { a.addEventListener('click', function () { setTimeout(tkRender, 0); }); });
    tkRender();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (tk) { tk.classList.remove('is-stamped'); void tk.offsetWidth; tk.classList.add('is-stamped'); }
      var status = form.querySelector('[data-form-status]');
      if (form.getAttribute('data-live') !== '1') {
        status.textContent = 'Testumgebung: Es wurde nichts gesendet. Kontakt bitte per E-Mail.';
        return;
      }
      status.textContent = 'Versand ist im Prototyp noch nicht angebunden.';
    });
  }
})();
