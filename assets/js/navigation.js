/* Header: sticky state, drawer menu, keyboard-accessible dropdown */
(function () {
  var header = document.querySelector('.site-header'), nav = document.getElementById('siteNav');
  var toggle = document.querySelector('.nav-toggle'), backdrop = document.querySelector('.drawer-backdrop');
  if (!header || !nav) return;
  var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 8); };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  function setDrawer(open) {
    nav.classList.toggle('is-open', open); document.body.classList.toggle('drawer-open', open);
    if (toggle) toggle.setAttribute('aria-expanded', String(open));
    if (backdrop) backdrop.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var f = nav.querySelector('a,button'); f && f.focus({ preventScroll: true }); }
    else if (document.activeElement && nav.contains(document.activeElement)) { toggle && toggle.focus(); }
  }
  toggle && toggle.addEventListener('click', function () { setDrawer(!nav.classList.contains('is-open')); });
  backdrop && backdrop.addEventListener('click', function () { setDrawer(false); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { if (nav.classList.contains('is-open')) setDrawer(false); }); });

  function closeSubs(except) {
    nav.querySelectorAll('.nav__item.is-open').forEach(function (it) {
      if (it === except) return; it.classList.remove('is-open');
      var b = it.querySelector('.nav__sub-toggle'); if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  nav.querySelectorAll('.nav__sub-toggle').forEach(function (btn) {
    var item = btn.closest('.nav__item');
    btn.addEventListener('click', function (e) {
      e.preventDefault(); var o = !item.classList.contains('is-open'); closeSubs(item);
      item.classList.toggle('is-open', o); btn.setAttribute('aria-expanded', String(o));
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' && nav.classList.contains('is-open')) {
      var f = [].slice.call(nav.querySelectorAll('a[href],button')).concat(toggle ? [toggle] : []).filter(function (x) { return x.offsetParent !== null; });
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
    if (e.key !== 'Escape') return;
    if (nav.classList.contains('is-open')) setDrawer(false);
    closeSubs();
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open')) return;
    nav.querySelectorAll('.nav__item.is-open').forEach(function (it) { if (!it.contains(e.target)) closeSubs(); });
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 1024 && nav.classList.contains('is-open')) setDrawer(false); });
})();
