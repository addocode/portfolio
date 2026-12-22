/* Power Site dolinsky.ch · PS-PROT-001 V0.1
   Kleine, unabhängige Module ohne Bibliotheken. Alles funktioniert auch ohne JS
   (Inhalte sichtbar, Film im Rahmen), Bewegung respektiert prefers-reduced-motion. */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.remove('no-js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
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
    el.style.setProperty('--slide-avail', avail + 'px');
    var nat = el.offsetHeight, natW = el.scrollWidth, w = el.clientWidth;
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
        box.insertBefore(wrap, el); wrap.appendChild(el);
        // Jeder Bereich hält kurz an (Haltestrecke 55vh); Bereiche mit Ablauf haben ihren eigenen Weg.
        var run = el.getAttribute('data-pin') || '55';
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

    // Nur Transform und Opacity ändern sich beim Scrollen: das erledigt die Grafikkarte
    // (früher clip-path auf dem Video, das musste jedes Bild neu gezeichnet werden).
    var reset = function () {
      [film, inner, bar].forEach(function (el) { if (el) el.style.transform = ''; });
      [shade, paths, hint].forEach(function (el) { if (el) el.style.opacity = ''; });
      document.body.classList.remove('on-film'); onFilm = false;
    };
    var measure = function () {
      if (!cinematic) return;
      reset();
      var s = stage.getBoundingClientRect();
      var f = frame.getBoundingClientRect();
      var bb = bar ? bar.getBoundingClientRect() : { height: 0 };
      box = { W: s.width, H: s.height, t: f.top - s.top, l: f.left - s.left, r: s.right - f.right, b: s.bottom - f.bottom, bh: bb.height };
      heroTop = hero.getBoundingClientRect().top + window.scrollY;
      heroH = hero.offsetHeight;
      heroDist = Math.max(1, heroH - window.innerHeight);
      render();
    };

    var render = function () {
      ticking = false;
      if (!cinematic || !box) return;
      var p = clamp((window.scrollY - heroTop) / heroDist, 0, 1);
      var e = ease(clamp(p / .72, 0, 1));
      var k = 1 - e;
      var l = box.l * k, t = box.t * k, r = box.r * k, b = box.b * k;
      var sx = (box.W - l - r) / box.W, sy = (box.H - t - b) / box.H;
      film.style.transform = 'translate3d(' + l.toFixed(2) + 'px,' + t.toFixed(2) + 'px,0) scale(' + sx.toFixed(5) + ',' + sy.toFixed(5) + ')';
      inner.style.transform = 'scale(' + (1 / sx).toFixed(5) + ',' + (1 / sy).toFixed(5) + ') translate3d(' + (-l).toFixed(2) + 'px,' + (-t).toFixed(2) + 'px,0)';
      if (bar) bar.style.transform = 'translate3d(' + l.toFixed(2) + 'px,' + (-b).toFixed(2) + 'px,0)';
      if (shade) shade.style.opacity = e.toFixed(3);
      if (hint) hint.style.opacity = clamp((e - .85) / .15, 0, 1).toFixed(3);
      if (paths) paths.style.opacity = (1 - clamp(e * 2.2, 0, 1)).toFixed(3);
      var heroBottom = heroTop + heroH - window.scrollY;
      var nowOn = e > .92 && heroBottom > 80;
      if (nowOn !== onFilm) { onFilm = nowOn; document.body.classList.toggle('on-film', nowOn); }
    };

    var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(render); } };

    var setHeroMode = function () {
      // Das Öffnen folgt direkt dem Scrollen (vom Menschen gesteuert, keine Autoplay-Bewegung).
      // Darum auch bei «Bewegung reduzieren» aktiv: Windows meldet das oft systemweit (Edge).
      cinematic = desktop.matches && !lite;
      hero.classList.toggle('is-cinematic', cinematic);
      if (!cinematic) reset();
      measure();
    };

    setHeroMode();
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

  /* 7 Kompetenz-Relief: Kamera fliegt zum Gipfel, Belegfenster dockt an --- */
  var relief = document.querySelector('[data-relief]');
  if (relief) {
    var rStage = relief.querySelector('[data-relief-stage]');
    var rWorld = relief.querySelector('[data-relief-world]');
    var rTilt = relief.querySelector('[data-relief-tilt]');
    var rPin = relief.querySelector('[data-relief-pin]');
    var rBack = relief.querySelector('[data-relief-back]');
    var rCur = Number((relief.querySelector('.peak.is-on') || {}).getAttribute ? relief.querySelector('.peak.is-on').getAttribute('data-peak') : 0);
    var rZoom = false;
    var rWide = function () { return window.matchMedia('(min-width: 820px)').matches; };
    var place = function () {
      var W = rStage.clientWidth, H = rStage.clientHeight;
      var g = relief.querySelector('[data-peak="' + rCur + '"]');
      var px = Number(g.getAttribute('data-x')) / 1200 * W, py = Number(g.getAttribute('data-y')) / 520 * H;
      var s = 1, tx = 0, ty = 0;
      if (rZoom && rWide()) {
        s = 1.75;
        var left = px > 600 / 1200 * W;
        tx = Math.min(0, Math.max(W - W * s, (left ? W * .66 : W * .3) - px * s));
        ty = Math.min(0, Math.max(H - H * s, H * .34 - py * s));
      }
      rWorld.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) scale(' + s + ')';
      var sx = px * s + tx, sy = py * s + ty;
      rPin.style.transform = 'translate3d(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px,0)';
      var win = relief.querySelector('[data-win="' + rCur + '"]');
      win && win.classList.toggle('is-docked', rZoom || !rWide());
      if (win && rWide()) {
        var ww = win.offsetWidth, wh = win.offsetHeight;
        var wx = sx > W / 2 ? sx - ww + 40 : sx - 40;
        var wy = sy + 26;
        if (wy + wh > H - 12) wy = Math.max(12, sy - 74 - wh);
        win.style.transform = 'translate3d(' + Math.max(12, Math.min(W - ww - 12, wx)).toFixed(1) + 'px,' + wy.toFixed(1) + 'px,0)';
      } else if (win) { win.style.transform = ''; }
      rBack.hidden = !rZoom;
      relief.classList.toggle('is-zoomed', rZoom && rWide());
    };
    var pick = function (i, zoom) {
      rCur = Number(i); rZoom = !!zoom;
      relief.querySelectorAll('[data-peak]').forEach(function (g) { g.classList.toggle('is-on', g.getAttribute('data-peak') === String(i)); });
      relief.querySelectorAll('[data-peak-btn]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-peak-btn') === String(i) ? 'true' : 'false'); });
      relief.querySelectorAll('[role="tabpanel"]').forEach(function (p) { p.hidden = p.id !== 'peak-panel-' + i; });
      relief.querySelectorAll('[data-win]').forEach(function (w) {
        var on = w.getAttribute('data-win') === String(i);
        w.hidden = !on; w.classList.remove('is-in');
      });
      place();
      var w = relief.querySelector('[data-win="' + i + '"]');
      requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('is-in'); }); });
    };
    relief.addEventListener('click', function (e) {
      var t = e.target.closest('[data-peak], [data-peak-btn]');
      if (t) { pick(t.getAttribute('data-peak') || t.getAttribute('data-peak-btn'), true); return; }
      if (e.target.closest('[data-relief-back]') || (e.target.closest('.relief__map') && rZoom)) pick(rCur, false);
    });
    relief.addEventListener('keydown', function (e) { if (e.key === 'Escape' && rZoom) pick(rCur, false); });
    relief.querySelectorAll('[data-peak]').forEach(function (g) {
      g.addEventListener('mouseenter', function () { g.classList.add('is-hover'); });
      g.addEventListener('mouseleave', function () { g.classList.remove('is-hover'); });
    });
    // Leichte 3D-Neigung zum Mauszeiger, nur Transform (läuft auf der Grafikkarte).
    var tq = null;
    if (!lite && !reduceMotion.matches && window.matchMedia('(hover: hover) and (min-width: 820px)').matches) {
      rStage.addEventListener('pointermove', function (e) {
        var r = rStage.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
        if (!tq) tq = requestAnimationFrame(function () { tq = null; rTilt.style.transform = 'rotateX(' + (-ny * 5).toFixed(2) + 'deg) rotateY(' + (nx * 7).toFixed(2) + 'deg)'; });
      });
      rStage.addEventListener('pointerleave', function () { rTilt.style.transform = ''; });
    }
    // Wolken nur bewegen, solange das Relief sichtbar ist.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { relief.classList.toggle('is-live', en[0].isIntersecting); }).observe(relief);
    }
    var rRes = null;
    window.addEventListener('resize', function () { clearTimeout(rRes); rRes = setTimeout(place, 120); });
    place();
    relief.querySelector('[data-win="' + rCur + '"]').classList.add('is-in');
    // Kameraflug zum höchsten Gipfel folgt dem Scrollweg (vorwärts hin, rückwärts zurück),
    // solange niemand selbst einen Gipfel gewählt hat.
    var rTouched = false, rAuto = false;
    relief.addEventListener('pointerdown', function () { rTouched = true; });
    pinHandlers.relief = function (p) {
      if (rTouched) return;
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

  /* 7b Orchestrierung: SVG-Impulse nur laufen lassen, solange sichtbar ---- */
  var orchSvg = document.querySelector('[data-orchestra] svg') || document.querySelector('.orchestra svg');
  if (orchSvg && orchSvg.pauseAnimations && 'IntersectionObserver' in window) {
    orchSvg.pauseAnimations();
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting && !reduceMotion.matches) orchSvg.unpauseAnimations(); else orchSvg.pauseAnimations();
    }).observe(orchSvg);
  }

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
    var clearTarget = function () { ex.querySelectorAll('.layer.is-target').forEach(function (l) { l.classList.remove('is-target'); }); };
    // Beim Zusammenschieben zeigt sich, wo die Wallet-Buchung in der Reiseübersicht landet.
    var markTarget = function () { clearTarget(); if (current === 'wallet') { var t = ex.querySelector('[data-layer="reisen"]'); if (t) t.classList.add('is-target'); } };
    ex.querySelectorAll('[data-mod-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        current = b.getAttribute('data-mod-btn');
        ex.querySelectorAll('[data-mod-btn]').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        ex.querySelectorAll('[data-mod-info]').forEach(function (d) { d.hidden = d.getAttribute('data-mod-info') !== current; });
        ex.querySelectorAll('[data-layer]').forEach(function (l) { l.classList.toggle('is-on', l.getAttribute('data-layer') === current); });
        if (Number(range.value) < 50) { range.value = 70; setX(70); }
        clearTarget();
      });
    });
    // Beim ersten Sichtkontakt öffnet sich die App einmal kurz (nur mit Bewegung).
    if ('IntersectionObserver' in window && !reduceMotion.matches) {
      var once = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return; once.disconnect();
        setTimeout(function () { if (range.value === '0') { range.value = 55; setX(55); } }, 500);
      }, { threshold: .5 });
      once.observe(exStage);
    }
  }

  /* 9 Werdegang-Diorama: Kamera fährt zur Station, Zug fährt beim Scrollen -- */
  var dio = document.querySelector('[data-diorama]');
  var trainRead = function () { return null; };
  var trainWrite = function () {};
  if (dio) {
    var world = dio.querySelector('[data-dio-world]');
    var card = dio.querySelector('[data-dio-card]');
    var train = dio.querySelector('[data-dio-train]');
    var stageEl = dio.querySelector('.diorama__stage');
    var sts = dio.querySelectorAll('[data-st]');
    var xs = [], zoomed = false, worldW = 0, passed = -2;
    sts.forEach(function (g) { xs.push(Number(/translate\(([\d.]+)/.exec(g.getAttribute('transform'))[1])); });
    var measureWorld = function () { worldW = world.offsetWidth; };
    measureWorld();
    window.addEventListener('resize', function () { requestAnimationFrame(measureWorld); });

    // Kamerafahrt per CSS-Transform auf der ganzen Szene (Grafikkarte statt viewBox-Neuzeichnen).
    var camera = function (vx, vy, vw) {
      var sc = 1200 / vw;
      world.style.transform = 'translate(' + (-sc * vx / 1200 * 100).toFixed(3) + '%,' + (-sc * (vy - 120) / 320 * 100).toFixed(3) + '%) scale(' + sc.toFixed(4) + ')';
    };
    var go = function (i) {
      i = Number(i);
      dio.querySelectorAll('[data-dio-go]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-dio-go') === String(i) ? 'true' : 'false'); });
      sts.forEach(function (g) { g.classList.toggle('is-on', g.getAttribute('data-st') === String(i)); });
      if (i < 0) { zoomed = false; card.hidden = true; world.style.transform = ''; onScrollAll(); return; }
      zoomed = true;
      card.hidden = false;
      dio.querySelectorAll('[data-dio-info]').forEach(function (d) { d.hidden = d.getAttribute('data-dio-info') !== String(i); });
      var w = 800, cx = xs[i] + (window.innerWidth >= 1024 ? 170 : 0);
      camera(clamp(cx - w / 2, 0, 1200 - w), 196, w);
      // Der Zug fährt zur gewählten Station und hält davor.
      if (train) train.style.transform = 'translate3d(' + ((xs[i] - 238) * worldW / 1200).toFixed(1) + 'px,0,0)';
    };
    dio.addEventListener('click', function (e) {
      var b = e.target.closest('[data-dio-go]'); if (b) { go(b.getAttribute('data-dio-go')); return; }
      var g = e.target.closest('[data-st]'); if (g) go(g.getAttribute('data-st'));
    });
    // Zug: startet, sobald die Szene grösstenteils sichtbar ist, und erreicht die letzte Station,
    // bevor sie oben aus dem Bild läuft.
    // Folienmodus: Die Bahnlinie bleibt stehen, der Scrollweg fährt den Zug (vor und zurück).
    pinHandlers.diorama = function (p) { if (!zoomed) trainWrite(clamp((p - .05) / .85, 0, 1)); };
    trainRead = function () {
      if (!train || zoomed || doc.classList.contains('slides')) return null;
      var r = stageEl.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < -200 || r.top > vh + 200) return null;
      return clamp((vh * .72 - r.top) / (vh * .58), 0, 1);
    };
    trainWrite = function (p) {
      if (p === null || p === undefined) return;
      var x = -240 + p * 1290; // Zugspitze von links ausserhalb bis zur letzten Station
      train.style.transform = 'translate3d(' + (x * worldW / 1200).toFixed(1) + 'px,0,0)';
      var head = x + 228, n = -1;
      xs.forEach(function (sx, k) { if (head >= sx - 6) n = k; });
      if (n !== passed) { passed = n; sts.forEach(function (g, k) { g.classList.toggle('is-passed', k <= n); }); }
    };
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
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('[data-form-status]');
      if (form.getAttribute('data-live') !== '1') {
        status.textContent = 'Testumgebung: Es wurde nichts gesendet. Kontakt bitte per E-Mail.';
        return;
      }
      status.textContent = 'Versand ist im Prototyp noch nicht angebunden.';
    });
  }
})();
