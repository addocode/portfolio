/* Folienwechsel: Folien mit Widerstand, beide Folien im Wechsel sichtbar.
   Innerhalb einer Folie (und im Scrollytelling) wird frei gescrollt. Am Ende einer Folie baut
   Weiterscrollen eine Anzeige auf; ist sie voll, wechselt die Folie mit einem Übergang.
   Eine Wischbewegung löst höchstens einen Wechsel aus, auslaufender Touchpad-Schwung zählt nicht.
   Nur im Folienmodus (ab 1024 × 600); auf Handy und Tablet bleibt natürliches Scrollen. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var q = new URLSearchParams(location.search);
  var forceFx = false; try { forceFx = q.get('fx') === '1' || (q.get('fx') !== '0' && localStorage.getItem('fx') === '1'); } catch (e) {}
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var on = false, units = [], cur = 0, hh = 0, slideH = 0, maxY = 0;
  var y = 0, ty = 0, raf = 0, busy = false;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  /* Bausteine der Seite: Hero, Folien mit Ablauf, Scrollytelling, Fuss */
  var measure = function () {
    hh = parseFloat(getComputedStyle(doc).scrollPaddingTop) || 0;
    slideH = window.innerHeight - hh;
    maxY = doc.scrollHeight - window.innerHeight;
    var els = [].filter.call(document.querySelectorAll('.hero, .pin, .scrolly, .slide, .site-footer'), function (e) {
      return !e.parentElement.closest('.pin, .scrolly, .hero') && e.offsetHeight > 0;
    });
    var sy = window.scrollY;
    units = els.map(function (e) {
      var top = Math.round(e.getBoundingClientRect().top + sy - hh);
      var s = clamp(top, 0, maxY), en = clamp(top + e.offsetHeight - slideH, s, maxY);
      if (e.classList.contains('site-footer')) { s = maxY; en = maxY; }
      var tone = e.querySelector('[data-tone]') || (e.matches('[data-tone]') ? e : null);
      // Haltepunkte im Ablauf (Bahnlinie): gleichmässig über den Scrollweg verteilt
      var sp = e.querySelector('[data-stops]'), n = sp ? Number(sp.getAttribute('data-stops')) : 0, stops = null;
      if (n > 1 && en - s > 4) { stops = []; for (var k = 0; k < n; k++) stops.push(Math.round(s + (en - s) * k / (n - 1))); }
      return { el: e, s: s, e: en, stops: stops, ride: sp ? Number(sp.getAttribute('data-ride')) || 0 : 0, free: en - s > 4, tone: tone ? getComputedStyle(tone).getPropertyValue('--tone-fx').trim() : '' };
    });
    // Fuss mit der letzten Folie zusammenlegen, wenn er kaum Weg hat
    cur = findUnit(window.scrollY); setHead(cur);
  };
  var findUnit = function (py) {
    var best = 0;
    units.forEach(function (u, i) { if (py >= u.s - 2) best = i; });
    return best;
  };

  /* Sanftes Nachführen der Scrollposition (auch für Mausrad-Klicks) */
  var step = function () {
    raf = 0;
    var d = ty - y;
    y = Math.abs(d) < .6 ? ty : y + d * (calm() ? 1 : .34);
    window.scrollTo(0, Math.round(y));
    if (y !== ty) raf = requestAnimationFrame(step);
  };
  var go = function (to) { ty = clamp(to, 0, maxY); if (!raf) raf = requestAnimationFrame(step); };

  /* Anzeige: füllt sich beim Weiterziehen am Folienende */
  var meter = document.createElement('div');
  meter.className = 'deckmeter'; meter.setAttribute('aria-hidden', 'true');
  meter.innerHTML = '<svg viewBox="0 0 44 44"><circle class="deckmeter__bg" cx="22" cy="22" r="18"/><circle class="deckmeter__fg" cx="22" cy="22" r="18"/></svg><span class="deckmeter__arrow"></span><span class="deckmeter__label"></span>';
  var pull = 0, pullDir = 0, pullIdle = null;
  var setPull = function (v, dir) {
    pull = clamp(v, 0, 1); pullDir = dir || pullDir;
    meter.style.setProperty('--p', pull.toFixed(3));
    meter.classList.toggle('is-on', pull > .02);
    meter.classList.toggle('is-up', pullDir < 0);
    var nx = units[cur + (pullDir < 0 ? -1 : 1)];
    meter.querySelector('.deckmeter__label').textContent = nx ? (pullDir < 0 ? 'Zurück' : 'Weiter') : '';
    clearTimeout(pullIdle);
    if (pull > 0) pullIdle = setTimeout(function () { setPull(0); release(); }, 420);
  };

  /* Übergänge: Beide Folien bleiben sichtbar. Obere und untere Folie werden für die Dauer des
     Wechsels an ihren Platz im Fenster geschoben und gemeinsam bewegt; danach springt die
     Scrollposition unsichtbar nach. Nur transform und opacity (Web Animations API).
     p = 0: obere Folie steht im Fenster, p = 1: untere Folie steht im Fenster.
     Rückwärts läuft derselbe Weg in Gegenrichtung. */
  var mix = function (a, b, t) { return a + (b - a) * t; };
  var smooth = function (t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  var shapes = {
    // Überdecken: untere Folie schiebt sich über die obere, diese weicht zurück
    cover: { top: 'b', f: function (p, w, h) {
      return { a: [0, -h * .16 * p, 1 - .07 * p, 1 - .55 * p], b: [0, h * (1 - p), 1, 1] }; } },
    // Freilegen: obere Folie hebt sich ab, darunter kommt die nächste entgegen
    reveal: { top: 'a', f: function (p, w, h) {
      return { a: [0, -h * p, 1, 1], b: [0, h * .22 * (1 - p), mix(.93, 1, p), mix(.4, 1, p)] }; } },
    // Kamera: kurz zurück, zur nächsten Folie, wieder heran
    camera: { top: 'b', f: function (p, w, h) {
      var s = 1 - .16 * (p < .5 ? smooth(p / .4) : smooth((1 - p) / .4)), g = h * 1.05;
      return { a: [0, -g * p * s, s, 1], b: [0, g * (1 - p) * s, s, 1] }; } },
    // Fahrt: seitlich, wie die Bahnlinie (nur dort eingesetzt)
    ride: { top: 'b', f: function (p, w) {
      return { a: [-w * .55 * p, 0, 1, 1 - .5 * p], b: [w * (1 - p), 0, 1, 1] }; } },
    // Ruhig (reduzierte Bewegung): schlichtes Weiterschieben wie beim normalen Scrollen
    push: { top: 'b', f: function (p, w, h) { return { a: [0, -h * p, 1, 1], b: [0, h * (1 - p), 1, 1] }; } }
  };
  var order = ['cover', 'camera', 'reveal'];
  var PEEK = .07, HOLD = .14; // Beim Ziehen folgt die Folie dem Finger bis 7 % des Wegs
  var backdrop = document.createElement('div');
  backdrop.className = 'deckback'; backdrop.setAttribute('aria-hidden', 'true');
  var grid = document.querySelector('.gridlines');
  var tr = null;
  // Kopfzeile übernimmt den Ton der Folie, damit dunkle Folien nicht abgeschnitten wirken
  var setHead = function (i) {
    var u = units[i], t = u && (u.el.matches('[data-tone]') ? u.el : u.el.querySelector('[data-tone]'));
    if (t && !u.el.classList.contains('hero')) doc.setAttribute('data-head', t.getAttribute('data-tone')); else doc.removeAttribute('data-head');
  };
  var calm = function () { return reduce.matches && !forceFx; };
  var isFoot = function (i) { return units[i].el.classList.contains('site-footer'); };
  var kindFor = function (from, to) {
    if (calm()) return 'push';
    if (Math.abs(from - to) > 1) return 'cover';
    var lower = Math.max(from, to);
    return units[lower].el.querySelector('.diorama') ? 'ride' : order[(lower - 1) % order.length];
  };
  // Folie als Karte in Fenstergrösse vorbereiten: base = Versatz an ihren Platz im Fenster
  var card = function (u, base, z) {
    var el = u.el, W = doc.clientWidth, H = window.innerHeight, r = el.getBoundingClientRect();
    var top = u.el.classList.contains('hero') ? 0 : hh, x0 = -r.left, y0 = top - (r.top + base);
    var st = el.style, old = st.cssText;
    st.zIndex = z; st.willChange = 'transform, opacity';
    if (getComputedStyle(el).position === 'static') st.position = 'relative';
    st.transformOrigin = (W / 2 - r.left) + 'px ' + ((top + H) / 2 - (r.top + base)) + 'px';
    st.clipPath = 'inset(' + y0 + 'px ' + (r.right - W) + 'px ' + (r.bottom + base - H) + 'px ' + x0 + 'px)';
    // Randloser Grund in Fenstergrösse samt Rasterlinien
    var bg = document.createElement('div');
    bg.className = 'deckbg'; bg.setAttribute('aria-hidden', 'true');
    bg.style.cssText = 'left:' + x0 + 'px;top:' + y0 + 'px;width:' + W + 'px;height:' + (H - top) + 'px;' + (u.tone ? 'background:' + u.tone : '');
    if (grid && !u.tone && !el.querySelector('.cadgrid')) { var g = grid.cloneNode(true); bg.appendChild(g); }
    el.appendChild(bg);
    return { el: el, base: base, undo: function () { bg.remove(); st.cssText = old; } };
  };
  var css = function (c, v) {
    return { transform: 'translate3d(' + v[0].toFixed(2) + 'px,' + (c.base + v[1]).toFixed(2) + 'px,0) scale(' + v[2].toFixed(4) + ')', opacity: v[3].toFixed(3) };
  };
  var build = function (to, dir, atStart) { // atStart: Menü und Pos1 landen immer am Anfang der Folie
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    y = ty = dir > 0 ? units[cur].e : units[cur].s;
    if (Math.abs(to - cur) > 1) y = ty = clamp(Math.round(window.scrollY), 0, maxY);
    window.scrollTo(0, y);
    var land = dir > 0 || atStart ? units[to].s : units[to].e, kind = kindFor(cur, to), shape = shapes[kind];
    var W = doc.clientWidth, H = slideH;
    var from = card(units[cur], 0, 41), into = card(units[to], window.scrollY - land, 41);
    var A = dir > 0 ? from : into, B = dir > 0 ? into : from;
    (shape.top === 'a' ? A : B).el.style.zIndex = 42;
    backdrop.classList.add('is-on'); doc.classList.add('deck-moving');
    var D = calm() ? 340 : (kind === 'camera' ? 680 : 580), ka = [], kb = [], N = 40;
    for (var i = 0; i <= N; i++) {
      var t = i / N, q;
      if (t <= HOLD) q = PEEK * t / HOLD;
      else { var v = (t - HOLD) / (1 - HOLD), a1 = Math.pow(v, 1.5); q = PEEK + (1 - PEEK) * a1 / (a1 + Math.pow(1 - v, 2.6)); }
      var f = shape.f(dir > 0 ? q : 1 - q, W, H);
      ka.push(css(A, f.a)); kb.push(css(B, f.b));
    }
    var opt = { duration: D, fill: 'both', easing: 'linear' };
    var an = [A.el.animate(ka, opt), B.el.animate(kb, opt)];
    an.forEach(function (x) { x.pause(); });
    tr = { to: to, dir: dir, land: land, kind: kind, D: D, an: an, cards: [from, into] };
    return tr;
  };
  var clear = function () {
    if (!tr) return;
    tr.an.forEach(function (x) { x.onfinish = null; x.cancel(); });
    tr.cards.forEach(function (c) { c.undo(); });
    backdrop.classList.remove('is-on'); doc.classList.remove('deck-moving'); tr = null;
  };
  // Ziehen am Rand: Folie folgt; Loslassen: sie gleitet zurück
  var drag = function (p, dir) {
    if (tr && tr.dir !== dir) clear();
    if (!tr) { if (p <= 0) return; build(cur + dir, dir); }
    tr.an.forEach(function (x) { x.onfinish = null; x.pause(); x.currentTime = p * HOLD * tr.D; });
  };
  var release = function () {
    if (!tr || busy) return;
    tr.an.forEach(function (x) { x.playbackRate = -.6; x.play(); });
    tr.an[0].onfinish = clear;
  };
  var transition = function (to, dir, atStart) {
    if (busy || to < 0 || to >= units.length || to === cur) return;
    if (isFoot(to) || isFoot(cur) && Math.abs(to - cur) === 1) { // Fuss ist keine Folie: weiterscrollen
      clear(); setPull(0); cur = to; setHead(cur); gesture.used = true; go(dir > 0 || atStart ? units[to].s : units[to].e); return;
    }
    if (tr && (tr.to !== to || tr.dir !== dir || atStart)) clear();
    if (!tr) build(to, dir, atStart);
    busy = true; setPull(0); gesture.used = true; setHead(to);
    if (to > 0 && cur === 0) document.body.classList.remove('on-film');
    var done = function () {
      if (!busy) return;
      var land = tr.land; cur = to; y = ty = land;
      clear(); window.scrollTo(0, land);
      busy = false; gesture.used = true;
      if (units[to].stops) { rail.until = performance.now() + (land === units[to].s ? units[to].ride || ENTER : DWELL); rail.peak = 0; }
      window.dispatchEvent(new Event('scroll'));
    };
    tr.an.forEach(function (x) { x.playbackRate = 1; x.play(); });
    tr.an[0].onfinish = done;
  };

  /* Haltepunkte: Zwischen zwei Stationen geht es zügig, an jeder Station gibt es einen Widerstand.
     Während Fahrt und Mindesthalt zählt kein Scrollen, danach löst ein bewusster Anstoss die Weiterfahrt aus.
     Auslaufender Schwung (deutlich schwächer als die Geste selbst) zählt nicht als Anstoss. */
  var RIDE = 650, DWELL = 480, ENTER = 1500, PUSH = 90;
  var rail = { until: 0, acc: 0, dir: 0, t: 0, peak: 0 };
  var stopOf = function (u) { var b = 0; u.stops.forEach(function (v, i) { if (Math.abs(v - ty) < Math.abs(u.stops[b] - ty)) b = i; }); return b; };
  var lean = function (v) { if (window.__zugLean && units[cur].el.querySelector('.diorama')) window.__zugLean(v); };
  var toStop = function (u, i) {
    rail.until = performance.now() + (u.ride || RIDE) + DWELL; rail.acc = 0; lean(0); go(u.stops[i]);
  };
  // true = Geste ist hier erledigt, false = am Rand, der Folienwechsel übernimmt
  var detent = function (u, dir, ady, fresh, now) {
    if (now < rail.until) { gesture.atEdge = false; rail.acc = 0; rail.peak = fresh ? ady : Math.max(rail.peak, ady); return true; }
    var i = stopOf(u) + dir;
    if (i < 0 || i >= u.stops.length) return false;
    if (fresh) rail.peak = 0;
    if (dir !== rail.dir || now - rail.t > 500) rail.acc = 0;
    rail.dir = dir; rail.t = now;
    if (ady < rail.peak * .6) return true;
    rail.peak = Math.max(rail.peak, ady); rail.acc += ady;
    if (rail.acc >= PUSH) toStop(u, i); else lean(dir * rail.acc / PUSH);
    return true;
  };

  /* Gesten: neue Geste nach Pause, Richtungswechsel oder neuem Anstoss im auslaufenden Schwung */
  var gesture = { t: 0, dir: 0, last: 0, used: false, atEdge: false };
  var onWheel = function (e) {
    if (!on || e.ctrlKey) return;
    var tEl = e.target;
    if (tEl && tEl.closest && tEl.closest('.cd-list, textarea, .dio-card, .diorama__card')) {
      var sc = tEl.closest('.cd-list, textarea, .dio-card, .diorama__card');
      if (sc.scrollHeight > sc.clientHeight + 2) return; // innere Listen scrollen selbst
    }
    e.preventDefault();
    var dy = e.deltaMode === 1 ? e.deltaY * 40 : (e.deltaMode === 2 ? e.deltaY * slideH : e.deltaY);
    if (!dy) return;
    var now = performance.now(), dir = dy > 0 ? 1 : -1, ady = Math.abs(dy);
    var u = units[cur];
    var edge = function () { return dir > 0 ? ty >= u.e - 1 : ty <= u.s + 1; };
    var fresh = now - gesture.t > 180 || dir !== gesture.dir || (ady > gesture.last * 1.7 && gesture.last < 22);
    if (fresh) gesture = { t: now, dir: dir, last: ady, used: false, atEdge: edge() };
    else { gesture.t = now; gesture.last = ady; }
    if (busy) return;
    if (u.stops && detent(u, dir, ady, fresh, now)) { clear(); setPull(0); return; }
    if (gesture.used) return;
    if (!edge()) { clear(); setPull(0); go(clamp(ty + dy, u.s, u.e)); return; }
    // Am Rand: nur eine Geste, die schon am Rand begann, baut die Anzeige auf
    if (!gesture.atEdge) return;
    var need = u.free ? 220 : 140;
    if (cur + dir < 0 || cur + dir >= units.length) return;
    setPull((dir === pullDir ? pull : 0) + ady / need, dir);
    if (!isFoot(cur + dir) && !isFoot(cur)) drag(pull, dir);
    if (pull >= 1) { gesture.used = true; transition(cur + dir, dir); }
  };

  /* Tastatur, Menü und Sprunglinks */
  var onKey = function (e) {
    if (!on || busy) return;
    if (e.target && e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    var k = e.key, u = units[cur];
    var next = ['PageDown', ' ', 'Spacebar'].indexOf(k) >= 0 && !e.shiftKey, prev = k === 'PageUp' || (k === ' ' && e.shiftKey);
    if (u.stops && (k === 'ArrowDown' || k === 'ArrowUp')) { // eine Pfeiltaste = eine Station
      var si = stopOf(u) + (k === 'ArrowDown' ? 1 : -1);
      if (si >= 0 && si < u.stops.length) { e.preventDefault(); if (performance.now() >= rail.until) toStop(u, si); return; }
    }
    if (k === 'ArrowDown') { e.preventDefault(); if (ty < u.e - 1) go(Math.min(u.e, ty + slideH * .25)); else transition(cur + 1, 1); return; }
    if (k === 'ArrowUp') { e.preventDefault(); if (ty > u.s + 1) go(Math.max(u.s, ty - slideH * .25)); else transition(cur - 1, -1); return; }
    if (next) { e.preventDefault(); transition(cur + 1, 1); }
    else if (prev) { e.preventDefault(); transition(cur - 1, -1); }
    else if (k === 'Home') { e.preventDefault(); if (cur === 0) go(0); else transition(0, -1, true); }
    else if (k === 'End') { e.preventDefault(); transition(units.length - 1, 1); }
  };
  var onClick = function (e) {
    if (!on) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    var t = document.getElementById(a.getAttribute('href').slice(1));
    if (!t) return;
    e.preventDefault();
    var ty0 = t.getBoundingClientRect().top + window.scrollY - hh, idx = findUnit(ty0 + 4);
    if (idx === cur) { go(clamp(ty0, units[cur].s, units[cur].e)); return; }
    transition(idx, idx > cur ? 1 : -1, true);
    if (history.replaceState) history.replaceState(null, '', a.getAttribute('href'));
  };
  /* Bildlaufleiste oder Browser-Suche bewegen die Seite: Zustand nachführen */
  var onScroll = function () {
    if (!on || busy || raf || tr) return;
    var sy = window.scrollY; if (Math.abs(sy - ty) < 2) return;
    y = ty = sy; cur = findUnit(sy); setHead(cur);
  };

  var mq = window.matchMedia('(min-width: 1024px) and (min-height: 600px) and (hover: hover)');
  var setOn = function () {
    var want = mq.matches && doc.classList.contains('slides');
    if (busy) { setTimeout(setOn, 300); return; }
    clear();
    if (want === on) { if (on) measure(); return; }
    on = want; doc.classList.toggle('deck', on);
    if (!on) { clear(); return; }
    // Inhalte sind schon da, wenn eine Folie hereinkommt (kein nachträgliches Einblenden)
    document.querySelectorAll('.reveal').forEach(function (e) { e.classList.add('is-visible'); });
    if (on) { measure(); y = ty = window.scrollY; }
  };
  var init = function () {
    (document.querySelector('main') || document.body).appendChild(backdrop); document.body.appendChild(meter);
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    var rs = null;
    window.addEventListener('resize', function () { clearTimeout(rs); rs = setTimeout(setOn, 150); });
    mq.addEventListener && mq.addEventListener('change', setOn);
    setOn();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(setOn);
    window.addEventListener('load', setOn);
    window.__deck = { units: function () { return units; }, cur: function () { return cur; }, busy: function () { return busy; }, kind: function () { return tr ? tr.kind : ''; } };
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
