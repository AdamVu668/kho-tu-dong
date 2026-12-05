/* Lọc tin, đổi ảnh, gửi form liên hệ – chạy trên trình duyệt */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var bo = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };

  /* ---------- danh sách có bộ lọc ---------- */
  var list = $('[data-list]');
  if (list) {
    var form = $('form.search', list), grid = $('[data-grid]', list), sortSel = $('[data-sort]', list);
    var cards = $$('.card', grid);
    var fixedQuan = list.getAttribute('data-fixed-quan');
    var params = new URLSearchParams(location.search);
    ['q', 'quan', 'loai', 'gia'].forEach(function (k) { if (params.get(k) && form.elements[k]) form.elements[k].value = params.get(k); });
    if (params.get('sort')) sortSel.value = params.get('sort');
    if (fixedQuan) { form.elements.quan.value = fixedQuan; form.elements.quan.closest('.fld').hidden = true; }

    var apply = function () {
      var q = bo(form.elements.q.value), quan = form.elements.quan.value, loai = form.elements.loai.value;
      var g = (form.elements.gia.value || '').split('-'), gMin = g[0] ? +g[0] : null, gMax = g[1] ? +g[1] : null;
      var n = 0;
      cards.forEach(function (c) {
        var gia = c.dataset.gia === '' ? null : +c.dataset.gia;
        var ok = (!q || c.dataset.text.indexOf(q) >= 0) && (!quan || c.dataset.quan === quan) && (!loai || c.dataset.cat === loai)
          && (gMin == null || (gia != null && gia >= gMin)) && (gMax == null || (gia != null && gia < gMax));
        c.hidden = !ok; if (ok) n++;
      });
      var s = sortSel.value, key = function (c, k) { var v = c.dataset[k]; return v === '' ? null : +v; };
      cards.slice().sort(function (a, b) {
        if (s === 'gia-tang') return (key(a, 'gia') ?? 1e9) - (key(b, 'gia') ?? 1e9);
        if (s === 'gia-giam') return (key(b, 'gia') ?? -1) - (key(a, 'gia') ?? -1);
        if (s === 'dt-giam') return (key(b, 'dt') ?? 0) - (key(a, 'dt') ?? 0);
        return b.dataset.ngay.localeCompare(a.dataset.ngay);
      }).forEach(function (c) { grid.appendChild(c); });
      $('[data-count]', list).textContent = n;
      $('[data-empty]', list).hidden = n > 0;
      var p = new URLSearchParams();
      ['q', 'quan', 'loai', 'gia'].forEach(function (k) { var v = form.elements[k].value; if (v && !(k === 'quan' && fixedQuan)) p.set(k, v); });
      if (s !== 'moi') p.set('sort', s);
      history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
    };
    form.addEventListener('submit', function (e) { e.preventDefault(); apply(); });
    form.addEventListener('change', apply);
    form.elements.q.addEventListener('input', apply);
    sortSel.addEventListener('change', apply);
    apply();
  }

  /* ---------- ảnh chi tiết ---------- */
  var gal = $('[data-gallery]');
  if (gal) gal.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-src]'); if (!b) return;
    $('.g-main', gal).src = b.dataset.src;
  });

  /* ---------- form liên hệ ---------- */
  $$('form.lead').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('.lead-msg', f), btn = $('button[type=submit]', f), site = window.SITE || {};
      var data = { action: 'lead', ten: f.elements.ten.value.trim(), sdt: f.elements.sdt.value.trim(), nhuCau: f.elements.nhuCau.value,
        ghiChu: f.elements.ghiChu.value.trim(), tin: f.dataset.tin || '', trang: location.href, luc: new Date().toISOString() };
      if (!site.leadUrl) {
        msg.className = 'lead-msg warn';
        msg.textContent = site.hotline ? 'Form đang bảo trì – vui lòng gọi ' + site.hotline + ' để được hỗ trợ ngay.'
          : 'Form chưa được kết nối (chưa đặt leadUrl trong site.config.json).';
        return;
      }
      btn.disabled = true; msg.className = 'lead-msg'; msg.textContent = 'Đang gửi…';
      fetch(site.leadUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().catch(function () { return { ok: r.ok }; }); })
        .then(function (r) {
          if (!r.ok) throw new Error(r.error || 'lỗi');
          f.reset(); msg.className = 'lead-msg ok'; msg.textContent = 'Đã nhận! Chúng tôi sẽ gọi lại cho bạn sớm.';
        })
        .catch(function () {
          msg.className = 'lead-msg warn';
          msg.textContent = 'Chưa gửi được.' + (site.hotline ? ' Vui lòng gọi ' + site.hotline + '.' : ' Vui lòng thử lại.');
        })
        .then(function () { btn.disabled = false; });
    });
  });
})();
