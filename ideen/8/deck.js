/* Variante 8: Folien mit Widerstand.
   Innerhalb einer Folie (und im Scrollytelling) wird frei gescrollt. Am Ende einer Folie baut
   Weiterscrollen eine Anzeige auf; ist sie voll, wechselt die Folie mit einem Übergang.
   Eine Wischbewegung löst höchstens einen Wechsel aus, auslaufender Touchpad-Schwung zählt nicht.
   Nur im Folienmodus (ab 1024 × 600); auf Handy und Tablet bleibt natürliches Scrollen. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var q = new URLSearchParams(location.search);
  var forceFx = q.get('fx') === '1';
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
      return { el: e, s: s, e: en, free: en - s > 4, tone: tone ? getComputedStyle(tone).getPropertyValue('--tone-bg').trim() : '' };
    });
    // Fuss mit der letzten Folie zusammenlegen, wenn er kaum Weg hat
    cur = findUnit(window.scrollY);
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
    y = Math.abs(d) < .6 ? ty : y + d * (reduce.matches ? 1 : .28);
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
    if (pull > 0) pullIdle = setTimeout(function () { setPull(0); }, 420);
  };

  /* Übergänge: Vorhang, Raster, Zoom, Blende. Nur transform und opacity. */
  var fx = document.createElement('div');
  fx.className = 'deckfx'; fx.setAttribute('aria-hidden', 'true');
  for (var b = 0; b < 6; b++) fx.appendChild(document.createElement('i'));
  var kinds = ['curtain', 'bars', 'zoom', 'wipe'], kindN = 0;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var frame = function () { return new Promise(function (r) { requestAnimationFrame(function () { requestAnimationFrame(r); }); }); };
  var lite = function () { return doc.classList.contains('is-lite'); };
  var transition = function (toIdx, dir) {
    if (busy || toIdx < 0 || toIdx >= units.length || toIdx === cur) return;
    busy = true; setPull(0);
    var target = units[toIdx], landY = dir > 0 ? target.s : target.e;
    var calm = reduce.matches && !forceFx;
    var kind = calm ? 'fade' : kinds[kindN++ % kinds.length];
    var col = target.tone || getComputedStyle(doc).getPropertyValue('--c-ice').trim() || '#F4F7F9';
    fx.style.setProperty('--fx-col', col);
    fx.className = 'deckfx is-' + kind + (dir < 0 ? ' is-up' : '');
    var oldSlide = units[cur].el.querySelector('.slide') || units[cur].el;
    var T = calm ? 160 : 380;
    var run = frame().then(function () {
      if (kind === 'zoom') { oldSlide.classList.add('deck-out'); if (dir < 0) oldSlide.classList.add('deck-out--up'); }
      else fx.classList.add('is-cover');
      return wait(T);
    }).then(function () {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      y = ty = landY; window.scrollTo(0, landY); cur = toIdx;
      oldSlide.classList.remove('deck-out', 'deck-out--up');
      var newSlide = target.el.querySelector('.slide') || target.el;
      if (kind === 'zoom') { newSlide.classList.add('deck-in'); if (dir < 0) newSlide.classList.add('deck-in--up'); }
      return frame().then(function () {
        if (kind === 'zoom') { newSlide.classList.add('deck-in-go'); }
        else { fx.classList.remove('is-cover'); fx.classList.add('is-reveal'); }
        return wait(calm ? 200 : 460).then(function () { newSlide.classList.remove('deck-in', 'deck-in--up', 'deck-in-go'); });
      });
    }).then(function () {
      fx.className = 'deckfx'; busy = false; gesture.used = true;
      window.dispatchEvent(new Event('scroll'));
    });
    return run;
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
    if (busy || gesture.used) return;
    if (!edge()) { go(clamp(ty + dy, u.s, u.e)); return; }
    // Am Rand: nur eine Geste, die schon am Rand begann, baut die Anzeige auf
    if (!gesture.atEdge) return;
    var need = u.free ? 300 : 170;
    setPull(pull + ady / need, dir);
    if (pull >= 1) { gesture.used = true; transition(cur + dir, dir); }
  };

  /* Tastatur, Menü und Sprunglinks */
  var onKey = function (e) {
    if (!on || busy) return;
    if (e.target && e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    var k = e.key, u = units[cur];
    var next = ['PageDown', ' ', 'Spacebar'].indexOf(k) >= 0 && !e.shiftKey, prev = k === 'PageUp' || (k === ' ' && e.shiftKey);
    if (k === 'ArrowDown') { e.preventDefault(); if (ty < u.e - 1) go(Math.min(u.e, ty + slideH * .25)); else transition(cur + 1, 1); return; }
    if (k === 'ArrowUp') { e.preventDefault(); if (ty > u.s + 1) go(Math.max(u.s, ty - slideH * .25)); else transition(cur - 1, -1); return; }
    if (next) { e.preventDefault(); transition(cur + 1, 1); }
    else if (prev) { e.preventDefault(); transition(cur - 1, -1); }
    else if (k === 'Home') { e.preventDefault(); transition(0, -1); }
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
    transition(idx, idx > cur ? 1 : -1);
    if (history.replaceState) history.replaceState(null, '', a.getAttribute('href'));
  };
  /* Bildlaufleiste oder Browser-Suche bewegen die Seite: Zustand nachführen */
  var onScroll = function () {
    if (!on || busy || raf) return;
    var sy = window.scrollY; if (Math.abs(sy - ty) < 2) return;
    y = ty = sy; cur = findUnit(sy);
  };

  var mq = window.matchMedia('(min-width: 1024px) and (min-height: 600px) and (hover: hover)');
  var setOn = function () {
    var want = mq.matches && doc.classList.contains('slides');
    if (want === on) { if (on) measure(); return; }
    on = want; doc.classList.toggle('deck', on);
    if (on) { measure(); y = ty = window.scrollY; }
  };
  var init = function () {
    document.body.appendChild(fx); document.body.appendChild(meter);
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
    window.__deck = { units: function () { return units; }, cur: function () { return cur; }, busy: function () { return busy; } };
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
