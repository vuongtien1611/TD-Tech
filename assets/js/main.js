/* Common behaviours: year, back-to-top, hotline binding */
(function () {
  document.querySelectorAll('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
  /* Hide the mobile contact bar while a form field is focused (on-screen keyboard open). */
  document.addEventListener('focusin', function (e) { if (e.target.matches && e.target.matches('input:not([type=checkbox]):not([type=file]),textarea,select')) document.body.classList.add('kb-open'); });
  document.addEventListener('focusout', function () { document.body.classList.remove('kb-open'); });
  var top = document.querySelector('.to-top');
  if (top) {
    window.addEventListener('scroll', function () { top.classList.toggle('is-show', window.scrollY > 600); }, { passive: true });
    top.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  }
})();
