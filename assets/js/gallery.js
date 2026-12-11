/* Lightbox gallery with zoom + keyboard/swipe navigation */
(function () {
  function L(k, fb) { return window.TDT_I18N ? TDT_I18N.t(k, fb) : fb; }
  var items = [].slice.call(document.querySelectorAll('[data-gallery] [data-src]'));
  if (!items.length) return;
  var lb = document.createElement('div');
  lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', L('gallery.label', 'Gallery'));
  lb.innerHTML = '<span class="lightbox__count"></span><button type="button" class="lightbox__close" aria-label="' + L('gallery.close', 'Close') + '">×</button><button type="button" class="lightbox__prev" aria-label="' + L('gallery.prev', 'Previous') + '">‹</button><button type="button" class="lightbox__next" aria-label="' + L('gallery.next', 'Next') + '">›</button><div class="lightbox__stage"><img class="lightbox__img" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="></div><p class="lightbox__cap"></p>';
  document.body.appendChild(lb);
  var img = lb.querySelector('img'), cap = lb.querySelector('.lightbox__cap'), cnt = lb.querySelector('.lightbox__count'), cur = 0, opener = null;
  var prev = lb.querySelector('.lightbox__prev'), next = lb.querySelector('.lightbox__next');
  function show(n) {
    cur = (n + items.length) % items.length; var it = items[cur];
    img.classList.remove('is-zoom'); img.src = it.getAttribute('data-src'); img.alt = it.getAttribute('data-alt') || '';
    cap.textContent = it.getAttribute('data-cap') || ''; cnt.textContent = (cur + 1) + ' / ' + items.length;
    prev.hidden = next.hidden = items.length < 2;
  }
  function open(n, from) { opener = from; show(n); lb.classList.add('is-open'); document.body.classList.add('lb-open'); document.body.style.overflow = 'hidden'; lb.querySelector('.lightbox__close').focus(); }
  function close() { lb.classList.remove('is-open'); document.body.classList.remove('lb-open'); document.body.style.overflow = ''; opener && opener.focus(); }
  items.forEach(function (it, k) { it.addEventListener('click', function () { open(k, it); }); });
  lb.querySelector('.lightbox__close').addEventListener('click', close);
  prev.addEventListener('click', function () { show(cur - 1); });
  next.addEventListener('click', function () { show(cur + 1); });
  img.addEventListener('click', function () { img.classList.toggle('is-zoom'); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Tab') { var f = [].slice.call(lb.querySelectorAll('button:not([hidden])')); var i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50 && !img.classList.contains('is-zoom')) show(cur + (dx < 0 ? 1 : -1)); x0 = null;
  }, { passive: true });
})();
