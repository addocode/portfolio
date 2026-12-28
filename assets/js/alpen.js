/* Alpenfoto in Ebenen: Beim Scrollen bleiben ferne Ebenen zurück, nahe ziehen mit der Seite.
   Weil nahe Ebenen immer nach oben über ferne wandern, entstehen nie Lücken. Nur transform. */
(function () {
  'use strict';
  var alp = document.querySelector('[data-alp]'); if (!alp) return;
  var fx = false; try { fx = localStorage.getItem('fx') === '1'; } catch (e) {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && !fx) return;
  var tempo = { himmel: .46, titel: .4, kette: .28, flanke: .13, ufer: 0 };
  var es = [].map.call(alp.querySelectorAll('[data-alp-e]'), function (el) { return { el: el, t: tempo[el.getAttribute('data-alp-e')] || 0 }; }).filter(function (o) { return o.t; });
  var raf = 0, last = -1;
  var draw = function () {
    raf = 0; var y = Math.max(0, Math.min(window.scrollY, alp.offsetHeight + 80)); if (y === last) return; last = y;
    es.forEach(function (o) { o.el.style.transform = 'translate3d(0,' + (y * o.t).toFixed(1) + 'px,0)'; });
  };
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true });
  draw();
})();
