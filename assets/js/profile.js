/* Company profile: language-aware download links + online PDF viewer. Only existing PDFs are ever linked. */
(function () {
  var cfg = window.TDT_CONFIG || {}, P = cfg.profiles || {};
  var I = window.TDT_I18N || { get: function () { return 'vi'; }, url: function (x) { return x; }, t: function (k, f) { return f; } };
  function pick(lang) { var p = P[lang]; return p && p.available && p.file ? p : null; }
  function fileFor(lang) { return pick(lang) || pick('vi'); }
  var lang = I.get(), f0 = fileFor(lang), fallback = !pick(lang);
  document.querySelectorAll('[data-profile-download]').forEach(function (a) { a.href = I.url(f0.file); a.setAttribute('download', f0.file.split('/').pop()); });
  document.querySelectorAll('[data-profile-note]').forEach(function (n) { n.hidden = !fallback; });

  var wrap = document.querySelector('[data-pdf-viewer]'); if (!wrap) return;
  var frame = wrap.querySelector('iframe'), sel = wrap.querySelector('select'), fb = wrap.querySelector('[data-pdf-fallback]');
  var full = wrap.querySelector('[data-pdf-full]'), open = wrap.querySelector('[data-pdf-open]'), dl = wrap.querySelector('[data-pdf-dl]');
  var canInline = navigator.pdfViewerEnabled !== false && !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  function load(code) {
    var f = fileFor(code), url = I.url(f.file);
    if (open) open.href = url; if (dl) dl.href = url;
    if (canInline) { frame.src = url + '#view=FitH'; frame.hidden = false; fb.hidden = true; }
    else { frame.hidden = true; fb.hidden = false; fb.querySelector('a').href = url; }
  }
  if (sel) {
    [].slice.call(sel.options).forEach(function (o) { if (!pick(o.value)) { o.disabled = true; o.textContent += I.t('profile.unavailable', ' – official version not available yet'); } });
    sel.value = pick(lang) ? lang : 'vi';
    sel.addEventListener('change', function () { load(sel.value); });
  }
  full && full.addEventListener('click', function () {
    if (canInline && wrap.requestFullscreen) wrap.requestFullscreen();
    else window.open(I.url(fileFor(sel ? sel.value : lang).file), '_blank', 'noopener');
  });
  load(sel ? sel.value : lang);
})();
