/* Power Site dolinsky.ch · PS-PROT-001 V0.1
   Kleine, unabhängige Module ohne Bibliotheken. Alles funktioniert auch ohne JS
   (Inhalte sichtbar, Film im Rahmen), Bewegung respektiert prefers-reduced-motion. */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.remove('no-js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var desktop = window.matchMedia('(min-width: 1024px)');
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
      cinematic = desktop.matches && !reduceMotion.matches;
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

  /* 5 CoT-Morph: Excel → Konzept → Web-App → Alpha ---------------------- */
  var morph = document.querySelector('[data-morph]');
  if (morph) {
    var steps = morph.querySelectorAll('[data-morph-step]');
    var state = 0, timer = null, userTook = false;
    var show = function (n) {
      state = n;
      morph.setAttribute('data-state', String(n));
      steps.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-morph-step') === String(n) ? 'true' : 'false'); });
    };
    var auto = function (on) {
      clearInterval(timer);
      if (on && !userTook && !reduceMotion.matches) timer = setInterval(function () { show((state + 1) % steps.length); }, 2600);
    };
    steps.forEach(function (b) {
      b.addEventListener('click', function () { userTook = true; auto(false); show(Number(b.getAttribute('data-morph-step'))); });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { auto(en[0].isIntersecting); }, { threshold: .4 }).observe(morph);
    }
  }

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
