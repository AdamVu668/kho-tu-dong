/* Lọc tin, đổi ảnh, gửi form liên hệ, cập nhật tin mới – chạy trên trình duyệt */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var bo = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  var SITE = window.SITE || {}, M = window.TAO_MAU && window.LOC_TIN ? window.TAO_MAU({ cfg: SITE.cfg, BASE: SITE.base, BO: window.LOC_TIN }) : null, locLai = null;

  /* ---------- link kiểu cũ: #can/MÃ, #nha-pho/mat-pho… ---------- */
  function theoLink() {
    var h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) { /* giữ nguyên */ }
    var c = /^can\/([A-Za-z0-9-]+)$/.exec(h);
    if (c) {
      fetch(SITE.base + 'can.json').then(function (r) { return r.json(); }).catch(function () { return {}; })
        .then(function (m) { var ma = c[1].toUpperCase(); location.replace(SITE.base + 'tin/' + (m[ma] || 'can-' + ma.toLowerCase()) + '/'); });
      return;
    }
    var k = h.split('/'), loai = { 'nha-pho': 'nhapho', 'chung-cu': 'chungcu', 'tap-the': 'tapthe', 'cho-thue': 'chothue' }[k[0]];
    if (k[1] === 'hang-kin') location.replace(SITE.base + 'nha-dat/?loai=hang-gap');
    else if (loai) location.replace(SITE.base + 'nha-dat/?loai=' + loai + (k[1] ? '&q=' + encodeURIComponent(k[1]) : ''));
    else if (/^(ky-gui|dich-vu|lien-he)$/.test(h)) location.replace(SITE.base + 'lien-he/');
  }
  theoLink(); addEventListener('hashchange', theoLink);

  /* ---------- kiểu xem: bảng (mặc định) hay thẻ, nhớ lựa chọn trên máy khách ---------- */
  function doiKieu(k) {
    $$('[data-list], [data-kieu-khung]').forEach(function (o) { o.classList.toggle('xem-bang', k === 'bang'); });
    $$('[data-kieu]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.kieu === k)); });
  }
  try { if (localStorage.getItem('kieuXem') === 'the') doiKieu('the'); } catch (e) { /* trình duyệt chặn lưu */ }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-kieu]'); if (!b) return; doiKieu(b.dataset.kieu);
    try { localStorage.setItem('kieuXem', b.dataset.kieu); } catch (er) { /* không lưu được thì thôi */ }
  });

  /* ---------- danh sách có bộ lọc ---------- */
  var list = $('[data-list]');
  if (list) {
    var form = $('form.search', list), grid = $('[data-grid]', list), sortSel = $('[data-sort]', list);
    var cards = $$('.card', grid);
    var fixedQuan = list.getAttribute('data-fixed-quan');
    var params = new URLSearchParams(location.search);
    ['q', 'quan', 'loai', 'gia', 'tu', 'den'].forEach(function (k) { if (params.get(k) && form.elements[k]) form.elements[k].value = params.get(k); });
    if (params.get('sort')) sortSel.value = params.get('sort');
    if (fixedQuan) { form.elements.quan.value = fixedQuan; form.elements.quan.closest('.fld').hidden = true; }

    var h1 = $('.page-head h1'), h1Goc = h1 ? h1.textContent : '', H1 = { nhapho: 'Nhà phố Hà Nội', chungcu: 'Căn hộ chung cư Hà Nội', tapthe: 'Căn hộ tập thể Hà Nội', 'hang-gap': 'Hàng cần bán gấp' };
    var apply = function () {
      var q = bo(form.elements.q.value), quan = form.elements.quan.value, loai = form.elements.loai.value;
      var g = (form.elements.gia.value || '').split('-'), gMin = g[0] ? +g[0] : null, gMax = g[1] ? +g[1] : null;
      // gõ giá từ … đến … thì dùng 2 ô đó, tính cả 2 đầu
      var so = function (k) { var v = form.elements[k].value.trim().replace(',', '.'); return v === '' ? null : /^\d+(\.\d+)?$/.test(v) ? +v : NaN; }, tu = so('tu'), den = so('den'), go = tu != null || den != null;
      var loi = tu !== tu || den !== den ? 'Giá chỉ gõ số, ví dụ 5 hoặc 7,5' : tu != null && den != null && tu > den ? 'Giá từ đang lớn hơn giá đến' : '', oLoi = $('.loi-gia', form); oLoi.hidden = !loi; oLoi.textContent = loi; if (loi) go = false;
      if (go) { gMin = tu; gMax = den; }
      var n = 0;
      cards.forEach(function (c) {
        var gia = c.dataset.gia === '' ? null : +c.dataset.gia;
        var ok = (!q || c.dataset.text.indexOf(q) >= 0) && (!quan || c.dataset.quan === quan) && (!loai || c.dataset.cat === loai || c.dataset.kieuNha === loai || (loai === 'hang-gap' && c.dataset.gap === '1'))
          && (gMin == null || (gia != null && gia >= gMin)) && (gMax == null || (gia != null && (go ? gia <= gMax : gia < gMax)));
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
      $$('.nav [data-muc]').forEach(function (m) { var dung = !fixedQuan && (m.dataset.muc ? loai === m.dataset.muc : !loai); if (dung) m.setAttribute('aria-current', 'page'); else m.removeAttribute('aria-current'); });   // mục đang xem
      if (h1 && !fixedQuan) h1.textContent = H1[loai] || h1Goc;
      $('[data-empty]', list).hidden = n > 0;
      var p = new URLSearchParams();
      ['q', 'quan', 'loai', 'gia', 'tu', 'den'].forEach(function (k) { var v = form.elements[k].value; if (v && !(k === 'quan' && fixedQuan)) p.set(k, v); });
      if (s !== 'moi') p.set('sort', s);
      history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
    };
    // điện thoại: bộ lọc gập lại để khách thấy nhà ngay, bấm nút mới mở
    var nutLoc = $('[data-mo-loc]', list), moLoc = function (mo) { list.classList.toggle('mo-loc', mo); nutLoc.setAttribute('aria-expanded', String(mo)); };
    if (nutLoc) nutLoc.addEventListener('click', function () { moLoc(!list.classList.contains('mo-loc')); });
    form.addEventListener('submit', function (e) { e.preventDefault(); apply(); if (nutLoc) moLoc(false); });
    form.addEventListener('change', function (e) {
      if (e.target.name === 'gia') form.elements.tu.value = form.elements.den.value = '';   // chọn mức có sẵn thì bỏ giá gõ tay
      if ((e.target.name === 'tu' || e.target.name === 'den') && e.target.value.trim()) form.elements.gia.value = '';
      apply();
    });
    form.elements.q.addEventListener('input', apply);
    sortSel.addEventListener('change', apply);
    apply();
    locLai = function () { cards = $$('.card', grid); apply(); };
  }

  /* ---------- Hàng cần bán gấp: 6 căn một trang, vuốt ngang hoặc bấm ‹ › ---------- */
  function soTrang() {
    var l = $('[data-luot]'), s = $('[data-luot-so]'); if (!l || !s) return;
    var n = l.children.length, i = Math.min(n - 1, Math.round(l.scrollLeft / (l.clientWidth || 1)));
    s.textContent = (i + 1) + ' / ' + n; $$('[data-luot-di]').forEach(function (b) { b.disabled = +b.dataset.luotDi < 0 ? i === 0 : i === n - 1; });
  }
  document.addEventListener('scroll', function (e) { if (e.target.matches && e.target.matches('[data-luot]')) soTrang(); }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-luot-di]'), l = $('[data-luot]'); if (!b || !l) return;
    l.scrollTo({ left: (Math.round(l.scrollLeft / l.clientWidth) + +b.dataset.luotDi) * l.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  addEventListener('resize', soTrang); soTrang();

  /* ---------- ảnh chi tiết ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gallery] button[data-src]'); if (b) { var kh = b.closest('[data-gallery]'); $('.g-main', kh).src = b.dataset.src; var mh = $('.mh', kh); if (mh) { mh.hidden = !b.dataset.mh; if (b.dataset.mh) mh.textContent = b.dataset.mh; } }
  });

  /* ---------- form liên hệ: ghi vào mục Ký gửi trong Google Trang tính ---------- */
  var NHU_CAU = { 'Mua nhà': 'Mua', 'Hẹn xem nhà': 'Mua', 'Ký gửi bán nhà': 'Bán', 'Tư vấn pháp lý': 'Mua' };
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('form.lead'); if (!f) return; e.preventDefault();
    var msg = $('.lead-msg', f), btn = $('button[type=submit]', f), v = function (k) { return f.elements[k].value.trim(); }, hot = (SITE.cfg || {}).hotline;
    var data = { need: NHU_CAU[v('nhuCau')] || 'Mua', content: [v('nhuCau'), f.dataset.tin].filter(Boolean).join('. '), contact: v('ten') + ' - ' + v('sdt'), note: v('ghiChu'), website: '', page: location.href };
    btn.disabled = true; msg.className = 'lead-msg'; msg.textContent = 'Đang gửi…';
    fetch(SITE.sheetUrl, { method: 'POST', body: new URLSearchParams(data) }).then(function (r) { return r.json(); })
      .then(function (r) { if (!r.ok) throw new Error(r.error || 'lỗi'); f.reset(); msg.className = 'lead-msg ok'; msg.textContent = 'Đã nhận! Chúng tôi sẽ gọi lại cho bạn sớm.'; })
      .catch(function () { msg.className = 'lead-msg warn'; msg.textContent = 'Chưa gửi được.' + (hot ? ' Vui lòng gọi ' + hot + '.' : ' Vui lòng thử lại.'); })
      .then(function () { btn.disabled = false; });
  });

  /* ---------- đọc tin mới nhất: căn vừa duyệt hiện ngay, căn đã gỡ thì bỏ, đổi giá thì đổi theo ---------- */
  // Google trả bảng hàng mất 5–7 giây: đọc xong thì nhớ 5 phút trong thẻ đang mở, bấm sang căn khác là hiện ngay
  function tinDaNho() { try { var n = JSON.parse(sessionStorage.getItem('bangHang')); return n && Date.now() - n.luc < 3e5 ? M.tuBang(n.items) : null; } catch (e) { return null; } }
  function docTin(lan) {
    return fetch(SITE.sheetUrl + '?action=list').then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok || !Array.isArray(j.items) || !j.items.length) throw new Error('rỗng'); try { sessionStorage.setItem('bangHang', JSON.stringify({ luc: Date.now(), items: j.items })); } catch (e) { /* không nhớ được thì lần sau đọc lại */ } return M.tuBang(j.items); })
      .catch(function (e) { if (lan >= 4) throw e; return new Promise(function (ok) { setTimeout(ok, 2000 * lan); }).then(function () { return docTin(lan + 1); }); });
  }
  var o404 = $('[data-404]'), maLink = (/\/tin\/(?:[^/]*-)?([a-z]{2,5}\d{3,6})\/?$/i.exec(location.pathname) || [])[1], moi = $('[data-moi]');
  if (!M || !SITE.sheetUrl || !(list || moi || SITE.ma || (o404 && maLink))) return;
  // link cũ sai tên nhưng căn đã có trang riêng: chuyển sang ngay, khỏi chờ bảng hàng
  if (o404 && maLink) fetch(SITE.base + 'can.json').then(function (r) { return r.json(); }).then(function (m) { var g = m[maLink.toUpperCase()]; if (g && location.pathname.indexOf('/tin/' + g + '/') < 0) location.replace(SITE.base + 'tin/' + g + '/'); }).catch(function () { /* thì chờ bảng hàng */ });
  var coMa = function (ds, ma) { return ds.filter(function (y) { return y.id === ma || (y.trung || []).indexOf(ma) >= 0; })[0]; }, choTin = o404 && maLink ? (function () { var n = tinDaNho(); return n && coMa(n, maLink.toUpperCase()) ? Promise.resolve(n) : docTin(1); })() : docTin(1);
  var cham = o404 && maLink && setTimeout(function () { var p = $('[data-loi]', o404), h = (SITE.cfg || {}).hotline; if (p) p.innerHTML = 'Mạng hơi chậm, ảnh và giá sắp hiện ra.' + (h ? ' Cần gấp anh/chị gọi <a href="' + M.telHref(h) + '">' + h + '</a>.' : ''); }, 9000);
  choTin.then(function (ds) {
    clearTimeout(cham);
    var tem = document.createElement('template'), the = function (x) { tem.innerHTML = M.the(x).trim(); return tem.content.firstChild; };
    if (list) {
      var co = {}, q = list.getAttribute('data-fixed-quan');
      ds.forEach(function (x) { if (!q || M.slug(x.d) === q) co[x.id] = x; });
      $$('.card', list).forEach(function (c) {
        var x = co[c.dataset.ma]; if (!x) { c.remove(); return; }
        delete co[c.dataset.ma]; var m = the(x); if (m.outerHTML !== c.outerHTML.replace(' hidden=""', '')) c.replaceWith(m);
      });
      Object.keys(co).forEach(function (k) { $('[data-grid]', list).appendChild(the(co[k])); });
      locLai();
    }
    if (moi) { var tamM = document.createElement('div'), chu = function (o) { return $$('.card', o).map(function (c) { return c.outerHTML; }).join(''); }; tamM.innerHTML = M.hangGap(ds); if (chu(tamM) !== chu(moi)) { moi.innerHTML = tamM.innerHTML; soTrang(); }   // không đổi gì thì để yên, khách đang vuốt không bị nhảy về đầu
      $('[data-tong]').textContent = ds.length; $$('[data-dem]').forEach(function (o) { o.textContent = ds.filter(function (x) { return x.cat === o.dataset.dem; }).length; }); }
    var ma = SITE.ma || (o404 && maLink || '').toUpperCase(); if (!ma) return;
    var x = coMa(ds, ma), main = $('[data-main]');
    if (!x) {
      if (o404) {   // đã đọc xong bảng hàng mà không có: lúc này mới nói đã bán, kèm các căn cùng quận
        var gan = ds.filter(function (y) { return location.pathname.indexOf('-' + M.slug(y.d) + '-') >= 0; }); if (gan.length < 3) gan = ds;
        document.title = 'Căn này đã bán hoặc tạm dừng'; main.innerHTML = '<section class="wrap sec xem-bang"><div class="da-ban">Căn này đã bán hoặc tạm dừng. Anh/chị xem các căn đang bán bên dưới nhé.</div><div class="grid">' + gan.slice(0, 8).map(M.the).join('') + '</div><p style="text-align:center;margin-top:18px"><a href="' + SITE.base + 'nha-dat/">Xem tất cả →</a></p></section>'; return;
      }
      var p = document.createElement('p'); p.className = 'da-ban wrap';
      p.innerHTML = 'Căn này đã bán hoặc tạm dừng. <a href="' + SITE.base + 'nha-dat/">Xem các căn khác →</a>'; main.prepend(p); return;
    }
    var gia = $('.price.big', main);
    if (o404 || !gia || gia.textContent !== M.giaTxt(x)) {
      main.innerHTML = M.thanTin(x, ds); document.title = x.t + ' – ' + M.giaTxt(x) + ' | ' + SITE.cfg.name;
      if (o404) history.replaceState(null, '', M.url('tin/' + x.slug + '/'));
    }
  }).catch(function () {
    clearTimeout(cham); if (!(o404 && maLink)) return; var h = (SITE.cfg || {}).hotline;
    o404.innerHTML = '<h1>Mạng đang chậm, chưa tải được căn này</h1><p><button class="btn btn-primary" type="button" onclick="location.reload()">Tải lại</button></p>' + (h ? '<p>Hoặc gọi <a href="' + M.telHref(h) + '">' + h + '</a> để hỏi căn này.</p>' : '');
  });
})();
