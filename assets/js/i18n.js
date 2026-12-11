/*
 * i18n runtime – deliberately tiny.
 * Each locale is a separate pre-translated HTML page (/ , /en/ , /ja/), so no text is swapped in the browser.
 * The build embeds window.TDT_PAGE ({lang, root, alt}) and window.TDT_STRINGS (messages used by scripts:
 * validation, offline notice, gallery labels …) in every page; this file only exposes them.
 * The full translation tables live in assets/i18n/{vi,en,ja}.json (review / WordPress import).
 */
(function () {
  var P = window.TDT_PAGE || { lang: document.documentElement.lang || 'vi', root: '', alt: {} };
  var S = window.TDT_STRINGS || {};
  window.TDT_I18N = {
    t: function (key, fallback) { return S[key] != null ? S[key] : (fallback != null ? fallback : key); },
    get: function () { return P.lang; },
    url: function (path) { return /^(https?:|\/|#)/.test(path) ? path : P.root + path; },
    alternates: P.alt
  };
})();
