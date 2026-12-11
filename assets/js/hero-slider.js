/* Home hero: full-viewport crossfade background slider (vanilla JS).
   Text and CTA stay fixed; only the background images change. One timer at a time. */
(function () {
  var root = document.querySelector('[data-hero-slider]');
  if (!root) return;
  var DELAY = 3000, FADE = 700;
  var slides = [].slice.call(root.querySelectorAll('[data-slide]'));
  var dots = [].slice.call(root.querySelectorAll('[data-hs-dot]'));
  var pauseBtn = root.querySelector('[data-hs-pause]');
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var cur = 0, timer = null, userPaused = mq.matches, prevTimer = null;
  if (slides.length < 2) return;

  /* Height = viewport minus everything above the hero (topbar + header), measured, never hardcoded. */
  function measure() {
    var top = root.getBoundingClientRect().top + (window.pageYOffset || 0);
    var bar = document.querySelector('.mobile-bar');
    var bottom = bar && getComputedStyle(bar).display !== 'none' ? bar.offsetHeight : 0;
    root.style.setProperty('--hero-offset', Math.round(top) + 'px');
    root.style.setProperty('--hero-bottom', bottom + 'px');
  }
  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

  function show(n) {
    n = (n + slides.length) % slides.length;
    if (n === cur) return;
    var old = slides[cur], next = slides[n];
    clearTimeout(prevTimer);
    slides.forEach(function (s) { s.classList.remove('is-prev'); });
    old.classList.remove('is-active'); old.classList.add('is-prev');
    next.classList.add('is-active'); next.removeAttribute('aria-hidden'); old.setAttribute('aria-hidden', 'true');
    prevTimer = setTimeout(function () { old.classList.remove('is-prev'); }, FADE + 60);
    dots.forEach(function (d, k) { if (k === n) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    cur = n;
  }
  function stop() { clearTimeout(timer); timer = null; }
  function start() {
    stop();
    if (userPaused || document.hidden) return;
    timer = setTimeout(function () { show(cur + 1); start(); }, DELAY);
  }
  function go(n) { show(n); start(); }   /* manual change resets the 3s counter */

  function syncPause() {
    if (!pauseBtn) return;
    pauseBtn.classList.toggle('is-paused', userPaused);
    pauseBtn.setAttribute('aria-label', pauseBtn.getAttribute(userPaused ? 'data-l-play' : 'data-l-pause'));
    root.classList.toggle('is-paused', userPaused);
  }
  pauseBtn && pauseBtn.addEventListener('click', function () { userPaused = !userPaused; syncPause(); start(); });
  var p = root.querySelector('[data-hs-prev]'), n = root.querySelector('[data-hs-next]');
  p && p.addEventListener('click', function () { go(cur - 1); });
  n && n.addEventListener('click', function () { go(cur + 1); });
  dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); }); });

  var x0 = null, y0 = null;
  root.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  root.addEventListener('touchend', function (e) {
    if (x0 == null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) go(cur + (dx < 0 ? 1 : -1));
    x0 = y0 = null;
  }, { passive: true });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') go(cur - 1); else if (e.key === 'ArrowRight') go(cur + 1);
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  var onMq = function () { userPaused = mq.matches; syncPause(); start(); };
  if (mq.addEventListener) mq.addEventListener('change', onMq);

  syncPause(); start();
})();
