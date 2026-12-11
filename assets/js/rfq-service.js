/*
 * RFQ service – the single place that talks to a backend.
 * No backend exists yet: when `rfqEndpoint` is empty, submit() rejects with code NOT_CONFIGURED
 * and the UI must tell the visitor that the request was NOT sent.
 * Future WordPress REST API: POST multipart/form-data to /wp-json/tdtech/v1/rfq
 * (server must validate type/size, store files privately, apply nonce + anti-spam). See WORDPRESS_INTEGRATION.md.
 */
(function () {
  var cfg = window.TDT_CONFIG || {};
  function submit(formData) {
    if (!cfg.rfqEndpoint) {
      var e = new Error('RFQ endpoint not configured'); e.code = 'NOT_CONFIGURED'; return Promise.reject(e);
    }
    return fetch(cfg.rfqEndpoint, { method: 'POST', body: formData, credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) { var e = new Error('HTTP ' + r.status); e.code = 'HTTP_' + r.status; throw e; }
      return r.json().catch(function () { return {}; });
    });
  }
  window.TDT_RFQ = { submit: submit };
})();
