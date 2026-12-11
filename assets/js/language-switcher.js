/*
 * Language switcher (Main Header). The options are real links to the same page in the other locale,
 * so it works without JS and is crawlable; this script adds the dropdown behaviour, keyboard support
 * and remembers the visitor's choice (localStorage 'tdt-lang') for later visits.
 */
(function () {
  var sw = document.querySelector('[data-langsw]'); if (!sw) return;
  var btn = sw.querySelector('.langsw__btn'), menu = sw.querySelector('.langsw__menu');
  var opts = [].slice.call(menu.querySelectorAll('.langsw__opt'));
  var current = menu.querySelector('[aria-current="true"]') || opts[0];
  function isOpen() { return sw.classList.contains('is-open'); }
  function setOpen(o, focus) {
    sw.classList.toggle('is-open', o); btn.setAttribute('aria-expanded', String(o));
    if (o && focus) current.focus();
  }
  btn.addEventListener('click', function () { setOpen(!isOpen(), false); });
  btn.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true, true); }
  });
  menu.addEventListener('keydown', function (e) {
    var i = opts.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); opts[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); opts[opts.length - 1].focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); setOpen(false); btn.focus(); }
    else if (e.key === 'Tab') { setOpen(false); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { setOpen(false); btn.focus(); } });
  document.addEventListener('click', function (e) { if (isOpen() && !sw.contains(e.target)) setOpen(false); });
  document.addEventListener('focusin', function (e) { if (isOpen() && !sw.contains(e.target)) setOpen(false); });
  opts.forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('tdt-lang', a.getAttribute('data-lang')); } catch (err) {}
      /* keep query string and #anchor when switching language */
      a.href = a.getAttribute('href').split('#')[0].split('?')[0] + location.search + location.hash;
    });
  });
})();
