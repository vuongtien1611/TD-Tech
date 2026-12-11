/* Reveal on scroll, counters, hero parallax (transform/opacity only) */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('[data-reveal], .process, .circuit');
  function count(el) {
    if (el.__done) return; el.__done = true;
    var to = parseFloat(el.getAttribute('data-count')), dec = (String(to).split('.')[1] || '').length, pad = el.hasAttribute('data-pad');
    var fmt = function (v) { var s = v.toFixed(dec); return pad && s.length < 2 ? '0' + s : s; };
    if (reduce) { el.textContent = fmt(to); return; }
    var t0 = null, dur = 1400;
    requestAnimationFrame(function step(ts) {
      t0 = t0 || ts; var p = Math.min((ts - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e); if (p < 1) requestAnimationFrame(step);
    });
  }
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('is-in'); });
    document.querySelectorAll('[data-count]').forEach(count); return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      en.target.querySelectorAll('[data-count]').forEach(count);
      if (en.target.hasAttribute('data-count')) count(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
  els.forEach(function (e) { io.observe(e); });
  document.querySelectorAll('[data-count]').forEach(function (e) { io.observe(e); });
  var bg = document.querySelectorAll('.hero__bg');
  if (bg.length && !reduce) {
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick || window.scrollY > 900) return; tick = true;
      requestAnimationFrame(function () { var y = window.scrollY * .16; bg.forEach(function (b) { b.style.transform = 'translate3d(0,' + y + 'px,0)'; }); tick = false; });
    }, { passive: true });
  }
})();
