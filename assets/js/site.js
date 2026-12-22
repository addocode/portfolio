/* Power Site dolinsky.ch · PS-PROT-001 V0.1
   Kleine, unabhängige Module ohne Bibliotheken. Alles funktioniert auch ohne JS
   (Inhalte sichtbar, Film im Rahmen), Bewegung respektiert prefers-reduced-motion. */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.remove('no-js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Kino-Hero ab 820 px Breite (wie Idee 2). Edge mit Seitenleiste/Zoom unterschritt 1024 px.
  var desktop = window.matchMedia('(min-width: 820px) and (min-height: 520px)');
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  /* 1 Hero: Fenster zum Schweiz-Flug ------------------------------------ */
  var hero = document.querySelector('[data-hero]');
  if (hero) {
    var stage = hero.querySelector('[data-stage]');
    var frame = hero.querySelector('[data-frame]');
    var video = hero.querySelector('[data-video]');
    var toggle = hero.querySelector('[data-video-toggle]');
    var label = hero.querySelector('[data-video-label]');
    var box = null, ticking = false, cinematic = false;

    var measure = function () {
      if (!cinematic) return;
      hero.style.setProperty('--t', '0px');
      var s = stage.getBoundingClientRect();
      var f = frame.getBoundingClientRect();
      box = { t: f.top - s.top, l: f.left - s.left, r: s.right - f.right, b: s.bottom - f.bottom };
      render();
    };

    var render = function () {
      ticking = false;
      if (!cinematic || !box) return;
      var r = hero.getBoundingClientRect();
      var dist = hero.offsetHeight - window.innerHeight;
      var p = clamp(-r.top / (dist || 1), 0, 1);
      var e = ease(clamp(p / .72, 0, 1));
      var k = 1 - e;
      hero.style.setProperty('--t', (box.t * k).toFixed(1) + 'px');
      hero.style.setProperty('--l', (box.l * k).toFixed(1) + 'px');
      hero.style.setProperty('--r', (box.r * k).toFixed(1) + 'px');
      hero.style.setProperty('--b', (box.b * k).toFixed(1) + 'px');
      hero.style.setProperty('--rad', (2 * k).toFixed(2) + 'px');
      hero.style.setProperty('--shade', e.toFixed(3));
      hero.style.setProperty('--shade-text', clamp((e - .85) / .15, 0, 1).toFixed(3));
      hero.style.setProperty('--paths', (1 - clamp(e * 2.2, 0, 1)).toFixed(3));
      document.body.classList.toggle('on-film', e > .92 && r.bottom > 80);
    };

    var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(render); } };

    var setMode = function () {
      // Das Öffnen folgt direkt dem Scrollen (vom Menschen gesteuert, keine Autoplay-Bewegung).
      // Darum auch bei «Bewegung reduzieren» aktiv: Windows meldet das oft systemweit (Edge).
      cinematic = desktop.matches;
      hero.classList.toggle('is-cinematic', cinematic);
      if (!cinematic) {
        ['--t', '--l', '--r', '--b', '--rad', '--shade', '--paths', '--shade-text'].forEach(function (p) { hero.style.removeProperty(p); });
        document.body.classList.remove('on-film');
      }
      measure();
    };

    setMode();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { requestAnimationFrame(measure); });
    desktop.addEventListener && desktop.addEventListener('change', setMode);
    reduceMotion.addEventListener && reduceMotion.addEventListener('change', setMode);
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
  var setStory = function () {
    if (!morph || !storySteps.length) return;
    var mid = window.innerHeight * .55, cur = 0;
    storySteps.forEach(function (el) { if (el.getBoundingClientRect().top < mid) cur = Number(el.getAttribute('data-step')); });
    if (morph.getAttribute('data-state') !== String(cur)) morph.setAttribute('data-state', String(cur));
    storySteps.forEach(function (el) { el.classList.toggle('is-on', Number(el.getAttribute('data-step')) === cur); });
  };

  /* 7 Kompetenz-Relief: Gipfel und Liste wählen dasselbe ---------------- */
  var relief = document.querySelector('[data-relief]');
  if (relief) {
    var pick = function (i) {
      relief.querySelectorAll('[data-peak]').forEach(function (g) { g.classList.toggle('is-on', g.getAttribute('data-peak') === String(i)); });
      relief.querySelectorAll('[data-peak-btn]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-peak-btn') === String(i) ? 'true' : 'false'); });
      relief.querySelectorAll('[role="tabpanel"]').forEach(function (p) { p.hidden = p.id !== 'peak-panel-' + i; });
    };
    relief.addEventListener('click', function (e) {
      var t = e.target.closest('[data-peak], [data-peak-btn]');
      if (t) pick(t.getAttribute('data-peak') || t.getAttribute('data-peak-btn'));
    });
    relief.querySelectorAll('[data-peak]').forEach(function (g) {
      g.addEventListener('mouseenter', function () { pick(g.getAttribute('data-peak')); });
    });
  }

  /* 8 Explosionsansicht CoT ---------------------------------------------- */
  var ex = document.querySelector('[data-explode]');
  if (ex) {
    var range = ex.querySelector('[data-explode-range]');
    var stage = ex.querySelector('.explode__stage');
    var setX = function (v) { stage.style.setProperty('--x', (v / 100).toFixed(3)); };
    range.addEventListener('input', function () { setX(range.value); if (Number(range.value) < 15) markTarget(); else clearTarget(); });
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
      once.observe(stage);
    }
  }

  /* 9 Werdegang-Diorama: Kamera fährt zur Station, Zug fährt beim Scrollen -- */
  var dio = document.querySelector('[data-diorama]');
  var trainTick = function () {};
  if (dio) {
    var svg = dio.querySelector('[data-dio-svg]');
    var card = dio.querySelector('[data-dio-card]');
    var train = dio.querySelector('[data-dio-train]');
    var full = [0, 120, 1200, 320], view = full.slice(), anim = null;
    var xs = [];
    dio.querySelectorAll('[data-st]').forEach(function (g) { xs.push(Number(/translate\(([\d.]+)/.exec(g.getAttribute('transform'))[1])); });
    var setView = function (v) { view = v; svg.setAttribute('viewBox', v.map(function (n) { return n.toFixed(1); }).join(' ')); };
    var fly = function (to) {
      cancelAnimationFrame(anim);
      if (reduceMotion.matches) { setView(to); return; }
      var from = view.slice(), t0 = performance.now(), dur = 900;
      var step = function (now) {
        var k = ease(clamp((now - t0) / dur, 0, 1));
        setView(from.map(function (f, i) { return f + (to[i] - f) * k; }));
        if (k < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };
    var go = function (i) {
      i = Number(i);
      dio.querySelectorAll('[data-dio-go]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-dio-go') === String(i) ? 'true' : 'false'); });
      dio.querySelectorAll('[data-st]').forEach(function (g) { g.classList.toggle('is-on', g.getAttribute('data-st') === String(i)); });
      if (i < 0) { card.hidden = true; fly(full); if (train) train.style.opacity = ''; trainTick(); return; }
      card.hidden = false;
      dio.querySelectorAll('[data-dio-info]').forEach(function (d) { d.hidden = d.getAttribute('data-dio-info') !== String(i); });
      var w = 800, h = w * 320 / 1200;
      var cx = xs[i] + (window.innerWidth >= 1024 ? 170 : 0);
      fly([clamp(cx - w / 2, 0, 1200 - w), 196, w, h]);
      if (train) train.style.opacity = '0';
    };
    dio.addEventListener('click', function (e) {
      var b = e.target.closest('[data-dio-go]'); if (b) { go(b.getAttribute('data-dio-go')); return; }
      var g = e.target.closest('[data-st]'); if (g) go(g.getAttribute('data-st'));
    });
    trainTick = function () {
      if (!train || dio.querySelector('[data-dio-go][aria-pressed="true"]').getAttribute('data-dio-go') !== '-1') return;
      var r = dio.getBoundingClientRect();
      var p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height * .5), 0, 1);
      train.setAttribute('transform', 'translate(' + (40 + p * 1000).toFixed(1) + ' 296)');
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
  var onScrollAll = function () { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; setStory(); trainTick(); }); };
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
