/* Project filter + search, and homepage product tabs */
(function () {
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }
  var grid = document.querySelector('[data-project-grid]');
  if (grid) {
    var cards = [].slice.call(grid.querySelectorAll('[data-cats]')), fbtn = [].slice.call(document.querySelectorAll('[data-filter]'));
    var q = document.querySelector('[data-search]'), empty = document.querySelector('[data-empty]'), count = document.querySelector('[data-count-result]'), f = 'all';
    var run = function () {
      var term = norm(q ? q.value.trim() : ''), shown = 0;
      cards.forEach(function (c) {
        var ok = (f === 'all' || c.getAttribute('data-cats').split(' ').indexOf(f) > -1) && (!term || norm(c.getAttribute('data-text')).indexOf(term) > -1);
        if (ok) shown++;
        if (ok && c.classList.contains('is-hidden')) {
          c.classList.remove('is-hidden'); c.classList.add('is-filtering');
          requestAnimationFrame(function () { requestAnimationFrame(function () { c.classList.remove('is-filtering'); }); });
        } else if (!ok && !c.classList.contains('is-hidden')) {
          c.classList.add('is-filtering');
          setTimeout(function () { if (c.classList.contains('is-filtering')) { c.classList.add('is-hidden'); c.classList.remove('is-filtering'); } }, 280);
        }
      });
      if (empty) empty.hidden = shown > 0; if (count) count.textContent = shown;
    };
    fbtn.forEach(function (b) {
      b.addEventListener('click', function () { f = b.getAttribute('data-filter'); fbtn.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); run(); });
    });
    q && q.addEventListener('input', run);
    var rs = document.querySelector('[data-reset]');
    rs && rs.addEventListener('click', function () { f = 'all'; if (q) q.value = ''; fbtn.forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-filter') === 'all')); }); run(); });
  }
  var tabs = document.querySelector('[data-prod-tabs]');
  if (tabs) {
    var tb = [].slice.call(tabs.querySelectorAll('[role="tab"]')), prods = [].slice.call(document.querySelectorAll('[data-prod]'));
    var sel = function (b) {
      var t = b.getAttribute('data-tab');
      tb.forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
      prods.forEach(function (p) { p.classList.toggle('is-hidden', t !== 'all' && p.getAttribute('data-prod') !== t); });
    };
    tb.forEach(function (b, k) {
      b.addEventListener('click', function () { sel(b); });
      b.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? k + 1 : e.key === 'ArrowLeft' ? k - 1 : null; if (n == null) return;
        n = (n + tb.length) % tb.length; tb[n].focus(); sel(tb[n]);
      });
    });
  }
})();
