/* Hero slider (autoplay 6s, dots, arrows, swipe) + partner marquee */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.querySelector('[data-hero]');
  if (root) {
    var slides = [].slice.call(root.querySelectorAll('.hero__slide')), dots = [].slice.call(root.querySelectorAll('.dots button')), i = 0, timer = null, stopped = reduce;
    var go = function (n, user) {
      if (user) { stopped = true; clearInterval(timer); }
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', String(k !== i));
        s.querySelectorAll('a,button').forEach(function (x) { x.tabIndex = k === i ? 0 : -1; });
      });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', String(k === i)); });
    };
    var play = function () { if (stopped) return; clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 6000); };
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k, true); }); });
    var p = root.querySelector('[data-prev]'), n = root.querySelector('[data-next]');
    p && p.addEventListener('click', function () { go(i - 1, true); });
    n && n.addEventListener('click', function () { go(i + 1, true); });
    var x0 = null;
    root.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', function (e) {
      if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) go(i + (dx < 0 ? 1 : -1), true); x0 = null;
    }, { passive: true });
    root.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(i - 1, true); if (e.key === 'ArrowRight') go(i + 1, true); });
    root.addEventListener('mouseenter', function () { clearInterval(timer); });
    root.addEventListener('mouseleave', play);
    root.addEventListener('focusin', function () { clearInterval(timer); });
    go(0); play();
  }
  /* Marquee: duplicate content for a seamless loop; touch devices can drag horizontally */
  document.querySelectorAll('[data-marquee]').forEach(function (m) {
    var tr = m.querySelector('.marquee__track'); if (!tr) return;
    if (!reduce) {
      [].slice.call(tr.children).forEach(function (c) { var cl = c.cloneNode(true); cl.setAttribute('aria-hidden', 'true'); tr.appendChild(cl); });
    } else { m.classList.add('marquee--manual'); }
    var down = false, sx = 0, sl = 0;
    m.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') return; down = true; sx = e.clientX; sl = m.scrollLeft; m.classList.add('is-dragging'); });
    m.addEventListener('pointermove', function (e) { if (down) m.scrollLeft = sl - (e.clientX - sx); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      m.addEventListener(ev, function () { down = false; setTimeout(function () { if (!down) m.classList.remove('is-dragging'); }, 1500); });
    });
  });
})();
