/* RFQ / contact forms: validation, drag&drop upload, anti double-submit. Never fakes a successful send. */
(function () {
  var cfg = window.TDT_CONFIG || {};
  function tr(k, fb) { return window.TDT_I18N ? TDT_I18N.t(k, fb) : fb; }
  function fmt(b) { return b < 1048576 ? Math.max(1, Math.round(b / 1024)) + ' KB' : (b / 1048576).toFixed(1) + ' MB'; }
  document.querySelectorAll('form[data-rfq]').forEach(function (form) {
    /* No backend yet → tell the visitor BEFORE they type anything, and offer call/Zalo instead. */
    if (!cfg.rfqEndpoint) {
      var off = document.createElement('div'); off.className = 'rfq-offline'; off.setAttribute('role', 'note');
      var fill = function () {
        off.innerHTML = '<b></b><span></span><span class="rfq-offline__btns"><a class="btn btn--accent btn--sm" href="tel:' + cfg.hotlineTel + '"></a><a class="btn btn--zalo btn--sm" target="_blank" rel="noopener" href="' + cfg.zaloUrl + '"></a></span>';
        off.children[0].textContent = tr('rfq.offline.title', 'Hệ thống nhận yêu cầu trực tuyến chưa được kết nối');
        off.children[1].textContent = tr('rfq.offline.text', 'Biểu mẫu này chưa gửi được dữ liệu. Vui lòng gọi hoặc nhắn Zalo để được tiếp nhận ngay.');
        off.querySelector('a[href^="tel"]').textContent = tr('mb.call', 'Gọi điện') + ' ' + cfg.hotline;
        off.querySelector('a[target]').textContent = tr('cta.zalo', 'Nhắn Zalo');
      };
      fill(); document.addEventListener('tdt:lang', fill);
      form.insertBefore(off, form.firstChild);
      if (cfg.rfqOfflineMode === 'cta-only') form.classList.add('is-offline-hidden');
    }
    var files = [], busy = false, status = form.querySelector('.form-status'), dz = form.querySelector('.dropzone');
    var input = form.querySelector('input[type=file]'), list = form.querySelector('.file-list'), fileField = form.querySelector('[data-file-field]');
    function setErr(field, msg) {
      field.classList.toggle('has-error', !!msg);
      var e = field.querySelector('.field-error'), c = field.querySelector('input,select,textarea');
      if (e) e.textContent = msg || '';
      if (c && c.type !== 'file') c.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
    function validateField(field) {
      var c = field.querySelector('input:not([type=file]),select,textarea'); if (!c) return true;
      var v = (c.type === 'checkbox' ? c.checked : c.value.trim()), rules = (field.getAttribute('data-rules') || '').split(' ');
      if (rules.indexOf('required') > -1 && !v) { setErr(field, tr(c.type === 'checkbox' ? 'err.consent' : 'err.required', 'Vui lòng nhập thông tin này.')); return false; }
      if (v && rules.indexOf('email') > -1 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { setErr(field, tr('err.email', 'Email không hợp lệ.')); return false; }
      if (v && rules.indexOf('phone') > -1 && !/^(\+?84|0)\d{8,10}$|^\+?\d{9,14}$/.test(v.replace(/[\s.\-()]/g, ''))) { setErr(field, tr('err.phone', 'Số điện thoại không hợp lệ.')); return false; }
      setErr(field, ''); return true;
    }
    function validateFiles() {
      var total = 0, msg = '';
      files.forEach(function (f) {
        total += f.size; var ext = f.name.split('.').pop().toLowerCase();
        if (cfg.allowedExt.indexOf(ext) < 0) msg = msg || tr('err.fileType', 'Chỉ chấp nhận file PDF, DWG hoặc ZIP.') + ' (' + f.name + ')';
      });
      if (!msg && total > cfg.maxUploadBytes) msg = tr('err.fileSize', 'Tổng dung lượng file vượt quá 25MB.') + ' (' + fmt(total) + ')';
      if (fileField) setErr(fileField, msg); return !msg;
    }
    function render() {
      if (!list) return; list.innerHTML = '';
      files.forEach(function (f) {
        var li = document.createElement('div'); li.className = 'file-item';
        li.innerHTML = '<span class="file-item__name"></span><span class="file-item__size"></span><button type="button" aria-label="' + tr('file.remove', 'Remove file') + '">×</button>';
        li.children[0].textContent = f.name; li.children[1].textContent = fmt(f.size);
        li.children[2].addEventListener('click', function () { files = files.filter(function (x) { return x !== f; }); render(); validateFiles(); });
        list.appendChild(li);
      });
    }
    function addFiles(fl) {
      [].slice.call(fl).forEach(function (f) { if (!files.some(function (x) { return x.name === f.name && x.size === f.size; })) files.push(f); });
      render(); validateFiles(); if (input) input.value = '';
    }
    if (dz && input) {
      dz.addEventListener('click', function () { input.click(); });
      dz.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } });
      input.addEventListener('change', function () { addFiles(input.files); });
      ['dragenter', 'dragover'].forEach(function (ev) { dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add('is-over'); }); });
      ['dragleave', 'drop'].forEach(function (ev) { dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove('is-over'); }); });
      dz.addEventListener('drop', function (e) { addFiles(e.dataTransfer.files); });
    }
    form.querySelectorAll('.field[data-rules]').forEach(function (fd) {
      var c = fd.querySelector('input,select,textarea'); if (!c) return;
      c.addEventListener('blur', function () { validateField(fd); });
      ['input', 'change'].forEach(function (ev) { c.addEventListener(ev, function () { if (fd.classList.contains('has-error')) validateField(fd); }); });
    });
    function show(type, msg) {
      if (!status) return; status.className = 'form-status is-show form-status--' + type; status.textContent = msg;
      status.setAttribute('role', type === 'error' ? 'alert' : 'status');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (busy) return;
      var ok = true, first = null;
      form.querySelectorAll('.field[data-rules]').forEach(function (fd) { if (!validateField(fd)) { ok = false; first = first || fd.querySelector('input,select,textarea'); } });
      if (!validateFiles()) ok = false;
      if (!ok) { show('error', tr('err.summary', 'Vui lòng kiểm tra lại các trường được đánh dấu.')); if (first) first.focus(); return; }
      busy = true; var btn = form.querySelector('[type=submit]'); btn.disabled = true; btn.setAttribute('aria-busy', 'true');
      var fd = new FormData(form); fd.delete('attachment');
      files.forEach(function (f) { fd.append('attachments[]', f, f.name); });
      fd.append('page', location.pathname); fd.append('lang', (window.TDT_I18N && TDT_I18N.get()) || 'vi');
      window.TDT_RFQ.submit(fd).then(function () { window.location.href = 'thank-you.html'; }).catch(function (err) {
        if (err && err.code === 'NOT_CONFIGURED') show('info', tr('msg.noBackend', 'Hệ thống nhận yêu cầu trực tuyến chưa được kết nối nên yêu cầu của bạn CHƯA được gửi. Vui lòng gọi hotline 0972.644.264 hoặc nhắn Zalo để được hỗ trợ ngay.'));
        else show('error', tr('msg.sendFail', 'Không gửi được yêu cầu. Vui lòng thử lại hoặc liên hệ hotline 0972.644.264.'));
      }).then(function () { busy = false; btn.disabled = false; btn.removeAttribute('aria-busy'); });
    });
  });
})();
