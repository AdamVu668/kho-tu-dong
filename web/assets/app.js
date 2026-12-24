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

  /* ---------- từ khóa ghép nhiều ý: "nhà mặt phố đống đa", "tòa văn phòng cầu giấy", "chung cư 2 ngủ mỹ đình" (người dùng chốt 25/12) ---------- */
  var MUC = ['nhapho', 'chungcu', 'tapthe', 'chothue'], mucCua = function (v) { return !v || v === 'hang-gap' ? '' : MUC.indexOf(v) >= 0 ? v : 'nhapho'; };
  var Y = [   // [chữ đã bỏ dấu, ý nghĩa]. Đọc từ trên xuống
    ['(?:toa-)?chdv|(?:toa-)?can-ho-dich-vu', { kieu: 'toa-ccmn', chu: 'chdv' }], ['(?:toa-)?chung-cu-mini|(?:toa-)?ccmn', { kieu: 'toa-ccmn' }], ['(?:toa-(?:nha-)?)?van-phong', { kieu: 'toa-van-phong' }], ['khach-san', { kieu: 'khach-san' }],
    ['(?:nha-)?biet-thu', { kieu: 'biet-thu' }], ['(?:nha-)?lien-ke', { kieu: 'lien-ke' }], ['(?:nha-)?mat-pho', { kieu: 'mat-pho' }], ['nha-rieng', { kieu: 'nha-rieng' }], ['nha-cap-4|cap-4|c4|dat-c4', { kieu: 'dat-c4' }], ['^(?:ban-|lo-|manh-)?dat(?!-thanh)', { kieu: 'dat-c4' }],
    ['(?:can-ho-)?chung-cu', { muc: 'chungcu' }], ['(?:can-ho-|nha-)?tap-the', { muc: 'tapthe' }], ['nha-pho', { muc: 'nhapho' }], ['(?:hang-)?(?:can-)?ban-gap|hang-kin(?:-f0)?|hang-gap|f0', { gap: 1 }],
    ['studio', { con: '1n' }], ['duplex|penthouse|thong-tang', { con: 'dup' }], ['tang-1', { con: 't1' }], ['tang-[23](?:-3)?', { con: 't23' }], ['tang-[45](?:-5)?', { con: 't45' }], ['(?:da-)?coi-noi', { con: 'coi' }], ['nguyen-ban', { con: 'goc' }],
  ].map(function (y) { var dau = y[0].charAt(0) === '^'; return [new RegExp((dau ? '^-' : '-') + '(?:' + y[0].replace(/^\^/, '') + ')(?=-)', 'g'), y[1]]; });
  var DEM = /^(?:nha|ban|can-ho|can|mua|tim|quan|duong|pho|o(?!-to)|tai|khu|gan|toa-nha)(?:-|$)/;
  function hieu(q, dsQuan) {
    var k = { chu: [], con: [], roi: [] }, s = '-' + bo(q) + '-'; if (s === '--') return k;
    Y.forEach(function (y) { s = s.replace(y[0], function () { var v = y[1]; if (v.kieu) k.kieu = v.kieu; if (v.muc) k.muc = v.muc; if (v.gap) k.gap = 1; if (v.con) k.con.push(v.con); if (v.chu) k.chu.push('-' + v.chu + '-'); return '|'; }); });
    s = s.replace(/-(\d)-?(?:pn|n|phong-ngu|ngu)(?:-?\d-?(?:vs|wc|ve-sinh))?(?=-)/g, function (_, n) { k.chu.push('-' + n + '-ngu-'); return '|'; }).replace(/-(\d+)-tang(?=-)/g, function (_, n) { k.chu.push('-' + n + '-tang-'); return '|'; });
    dsQuan.forEach(function (v) { s = s.replace(new RegExp('-' + v + '(?=-)', 'g'), function () { k.chu.push('-' + v + '-'); return '|'; }); });
    s.split('|').forEach(function (p) { p = p.replace(/^-+|-+$/g, ''); var t; do { t = p; p = p.replace(DEM, ''); } while (p !== t); if (p) k.roi.push('-' + p); });
    return k;
  }
  function khopKhoa(c, k) {
    var t = '-' + c.dataset.text + '-', con = ' ' + (c.dataset.con || '') + ' ';
    return (!k.muc || c.dataset.cat === k.muc) && (!k.kieu || c.dataset.kieuNha === k.kieu) && (!k.gap || c.dataset.gap === '1') && k.con.every(function (v) { return con.indexOf(' ' + v + ' ') >= 0; })
      && k.chu.every(function (v) { return t.indexOf(v) >= 0; }) && k.roi.every(function (p) { return t.indexOf(p) >= 0 || p.slice(1).split('-').every(function (w) { return t.indexOf('-' + w) >= 0; }); });
  }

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

    // hiện 20 căn một lần, bấm Xem thêm; quay lại từ trang một căn thì vẫn giữ số đã mở
    var MOT = 20, soHien = (history.state || {}).hien || MOT, nutThem = $('[data-xem-them]', list), chuTrang = list.hasAttribute('data-trang-chu');
    var h1 = $('.page-head h1'), h1Goc = h1 ? h1.textContent : '', H1 = { nhapho: 'Nhà phố Hà Nội', chungcu: 'Căn hộ chung cư Hà Nội', tapthe: 'Căn hộ tập thể Hà Nội', 'hang-gap': 'Hàng cần bán gấp' };
    // hàng nút theo từng tab: bấm Nhà phố ra loại hình, Chung cư ra số phòng, Tập thể ra tầng và hiện trạng (người dùng chốt 25/12)
    var oCon = $('[data-loc-con]', list), con = params.get('con') || '', dsQuan = $$('option', form.elements.quan).map(function (o) { return o.value; }).filter(Boolean), oQ = form.elements.q;
    var CON = { nhapho: $$('option', form.elements.loai).filter(function (o) { return mucCua(o.value) === 'nhapho' && o.value !== 'nhapho'; }).map(function (o) { return [o.value, o.text]; }).concat([['gap', 'Hàng kín/F0/Bán gấp']]),
      chungcu: [['1n', '1N/Studio'], ['1nc', '1N+'], ['2n', '2N'], ['2nc', '2N+'], ['3n', '3N'], ['4n', '4PN+'], ['dup', 'Duplex/Penthouse']], tapthe: [['t1', 'Tầng 1'], ['t23', 'Tầng 2-3'], ['t45', 'Tầng 4-5'], ['coi', 'Đã cơi nới'], ['goc', 'Nguyên bản']] };
    var GOI_Y = innerWidth > 960 ? { nhapho: 'Tên phố, ngõ, quận, loại hình', chungcu: 'Tên dự án, tòa nhà, quận', tapthe: 'Tên phố, quận, tầng' } : { nhapho: 'VD: mặt phố Đống Đa', chungcu: 'VD: Vinhomes Skylake', tapthe: 'VD: Thái Thịnh tầng 1' };
    var coCon = function (c, v) { return v === 'gap' ? c.dataset.gap === '1' : CON.nhapho.some(function (x) { return x[0] === v; }) ? c.dataset.kieuNha === v : (' ' + (c.dataset.con || '') + ' ').indexOf(' ' + v + ' ') >= 0; };
    var dsGoiY = document.createElement('datalist'), mucGoiY = null; dsGoiY.id = 'goi-y-tu-khoa'; form.appendChild(dsGoiY); oQ.setAttribute('list', dsGoiY.id); var oTim = $('.tim-gon input'); if (oTim) oTim.setAttribute('list', dsGoiY.id);
    // gợi ý khi gõ: nhà phố ra loại hình + quận, tên phố; chung cư ra dự án, tòa nhà; tập thể ra tên phố
    var veGoiY = function (muc) {
      if (mucGoiY === muc) return; mucGoiY = muc; oQ.placeholder = GOI_Y[muc] || 'VD: mặt phố Đống Đa'; var co = {}, them = function (t) { t = t.trim(); if (t.length > 2) co[t] = 1; };
      cards.forEach(function (c) {
        if (muc && c.dataset.cat !== muc) return; var ten = $('h3 a', c).textContent, pho = $('.pho', c), quan = $$('option', form.elements.quan).filter(function (o) { return o.value === c.dataset.quan; })[0];
        if (c.dataset.cat === 'chungcu') return ten.replace(/^Căn hộ /, '').split(/ - |, /).forEach(them);
        if (pho) them(pho.textContent.replace(/,\s*$/, '')); var loai = CON.nhapho.filter(function (x) { return x[0] === c.dataset.kieuNha; })[0]; if (quan) them((loai ? loai[1] : 'Tập thể') + ' ' + quan.text);
      });
      dsGoiY.innerHTML = ''; Object.keys(co).sort(function (a, b) { return a.localeCompare(b, 'vi'); }).forEach(function (t) { var o = document.createElement('option'); o.value = t; dsGoiY.appendChild(o); });
    };
    oCon.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var v = b.dataset.con, muc = mucCua(form.elements.loai.value);
      if (muc === 'nhapho' && v && v !== 'gap') { form.elements.loai.value = v; con = ''; } else { form.elements.loai.value = muc; con = v; }
      soHien = MOT; apply(); var m = $('button[data-con="' + v + '"]', oCon); if (m) m.focus({ preventScroll: true });
    });
    var apply = function () {
      var khoa = hieu(oQ.value, dsQuan), quan = form.elements.quan.value, loai = form.elements.loai.value;
      // gõ loại khác với tab đang mở thì chuyển sang đúng tab
      var mucKhoa = khoa.kieu ? 'nhapho' : khoa.muc; if (mucKhoa && loai && (mucCua(loai) !== mucKhoa || (khoa.kieu && loai !== khoa.kieu && loai !== 'nhapho'))) { form.elements.loai.value = loai = mucKhoa; con = ''; }
      var muc = mucCua(loai); if (con && !(CON[muc] || []).some(function (x) { return x[0] === con; })) con = '';
      var g = (form.elements.gia.value || '').split('-'), gMin = g[0] ? +g[0] : null, gMax = g[1] ? +g[1] : null;
      // gõ giá từ … đến … thì dùng 2 ô đó, tính cả 2 đầu
      var so = function (k) { var v = form.elements[k].value.trim().replace(',', '.'); return v === '' ? null : /^\d+(\.\d+)?$/.test(v) ? +v : NaN; }, tu = so('tu'), den = so('den'), go = tu != null || den != null;
      var loi = tu !== tu || den !== den ? 'Giá chỉ gõ số, ví dụ 5 hoặc 7,5' : tu != null && den != null && tu > den ? 'Giá từ đang lớn hơn giá đến' : '', oLoi = $('.loi-gia', form); oLoi.hidden = !loi; oLoi.textContent = loi; if (loi) go = false;
      if (go) { gMin = tu; gMax = den; }
      var n = 0, thu = 0, dem = {}, tong = 0; veGoiY(muc);
      cards.forEach(function (c) {
        var gia = c.dataset.gia === '' ? null : +c.dataset.gia;
        var ok = khopKhoa(c, khoa) && (!quan || c.dataset.quan === quan)
          && (gMin == null || (gia != null && gia >= gMin)) && (gMax == null || (gia != null && (go ? gia <= gMax : gia < gMax)));
        if (ok && muc && c.dataset.cat === muc) { tong++; CON[muc] && CON[muc].forEach(function (x) { if (coCon(c, x[0])) dem[x[0]] = (dem[x[0]] || 0) + 1; }); }
        ok = ok && (!loai || c.dataset.cat === loai || c.dataset.kieuNha === loai || (loai === 'hang-gap' && c.dataset.gap === '1')) && (!con || coCon(c, con));
        c.hidden = !ok; if (ok) n++;
      });
      var p = new URLSearchParams();
      ['q', 'quan', 'loai', 'gia', 'tu', 'den'].forEach(function (k) { var v = form.elements[k].value; if (v && !(k === 'quan' && fixedQuan)) p.set(k, v); });
      if (con) p.set('con', con);
      if (sortSel.value !== 'moi') p.set('sort', sortSel.value);
      var ghim = !chuTrang || p.toString();   // hàng gấp lên đầu mỗi tab; Trang chủ đã có mục riêng phía trên
      var s = sortSel.value, key = function (c, k) { var v = c.dataset[k]; return v === '' ? null : +v; };
      cards.slice().sort(function (a, b) {
        if (s === 'gia-tang') return (key(a, 'gia') ?? 1e9) - (key(b, 'gia') ?? 1e9);
        if (s === 'gia-giam') return (key(b, 'gia') ?? -1) - (key(a, 'gia') ?? -1);
        if (s === 'dt-giam') return (key(b, 'dt') ?? 0) - (key(a, 'dt') ?? 0);
        return (ghim ? (b.dataset.gap ? 1 : 0) - (a.dataset.gap ? 1 : 0) : 0) || b.dataset.ngay.localeCompare(a.dataset.ngay);
      }).forEach(function (c) { grid.appendChild(c); if (!c.hidden && ++thu > soHien) c.hidden = true; });
      nutThem.hidden = n <= soHien; nutThem.textContent = 'Xem thêm ' + Math.min(MOT, n - soHien) + ' căn'; list.classList.add('san');
      oCon.hidden = !CON[muc]; if (CON[muc]) { var dang = con || (loai === muc ? '' : loai); oCon.innerHTML = [['', 'Tất cả']].concat(CON[muc]).map(function (x) { return '<button type="button" data-con="' + x[0] + '" aria-pressed="' + (x[0] === dang) + '">' + x[1] + ' <i>' + (x[0] ? dem[x[0]] || 0 : tong) + '</i></button>'; }).join(''); }
      $('[data-count]', list).textContent = n;
      $$('.nav [data-muc]').forEach(function (m) { var dung = !fixedQuan && (m.dataset.muc ? muc === m.dataset.muc : !loai); if (dung) m.setAttribute('aria-current', 'page'); else m.removeAttribute('aria-current'); });   // mục đang xem
      if (h1 && !fixedQuan) h1.textContent = H1[loai] || (muc === 'nhapho' ? form.elements.loai.selectedOptions[0].text + ' Hà Nội' : h1Goc);
      $('[data-empty]', list).hidden = n > 0;
      // Trang chủ mà đang lọc thì link là trang danh sách: tải lại, gửi link đi vẫn ra đúng kết quả
      history.replaceState({ hien: soHien }, '', (fixedQuan ? location.pathname : p.toString() ? SITE.base + 'nha-dat/' : SITE.base) + (p.toString() ? '?' + p : ''));
    };
    // điện thoại: bộ lọc gập lại để khách thấy nhà ngay, bấm nút mới mở
    var nutLoc = $('[data-mo-loc]', list), moLoc = function (mo) { list.classList.toggle('mo-loc', mo); nutLoc.setAttribute('aria-expanded', String(mo)); };
    if (nutLoc) nutLoc.addEventListener('click', function () { moLoc(!list.classList.contains('mo-loc')); });
    var locMoi = function () { soHien = MOT; apply(); };
    nutThem.addEventListener('click', function () { var i = soHien; soHien += MOT; apply(); var a = $$('.card:not([hidden]) h3 a', grid)[i]; if (a) a.focus({ preventScroll: true }); });
    form.addEventListener('submit', function (e) { e.preventDefault(); locMoi(); if (nutLoc) moLoc(false); });
    form.addEventListener('change', function (e) {
      if (e.target.name === 'loai') con = '';
      if (e.target.name === 'gia') form.elements.tu.value = form.elements.den.value = '';   // chọn mức có sẵn thì bỏ giá gõ tay
      if ((e.target.name === 'tu' || e.target.name === 'den') && e.target.value.trim()) form.elements.gia.value = '';
      locMoi();
    });
    form.elements.q.addEventListener('input', locMoi);
    sortSel.addEventListener('change', locMoi);
    apply();
    locLai = function () { cards = $$('.card', grid); mucGoiY = null; apply(); };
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
        document.title = 'Căn này đã bán hoặc tạm dừng'; main.innerHTML = '<section class="wrap sec xem-bang"><div class="da-ban">Căn này đã bán hoặc tạm dừng. Anh/chị xem các căn đang bán bên dưới nhé.</div><div class="grid">' + gan.slice(0, 8).map(M.the).join('') + '</div><p style="text-align:center;margin-top:18px"><a href="' + SITE.base + '">Xem tất cả →</a></p></section>'; return;
      }
      var p = document.createElement('p'); p.className = 'da-ban wrap';
      p.innerHTML = 'Căn này đã bán hoặc tạm dừng. <a href="' + SITE.base + '">Xem các căn khác →</a>'; main.prepend(p); return;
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
