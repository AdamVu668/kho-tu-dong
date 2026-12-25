/* Tìm nhà theo nhu cầu (người dùng duyệt 25/12). Trang web/tim-nha-theo-nhu-cau. Khách chỉ bấm chọn, không hỏi số điện thoại, chạy ngay trên máy khách.
   loc(ds, nc): ds = các căn đã qua tuBang của mau.js; nc = { tien, quan[], muc, loai[], them[] } → { dung, nhinh, khac, gan } */
(function (g) {
  'use strict';
  var TIEN = [['0-4', 'Dưới 4 tỷ'], ['4-6', '4 – 6 tỷ'], ['6-8', '6 – 8 tỷ'], ['8-10', '8 – 10 tỷ'], ['10-15', '10 – 15 tỷ'], ['15-20', '15 – 20 tỷ'], ['20-30', '20 – 30 tỷ'], ['30-', 'Trên 30 tỷ']];
  var MUC = [['o', 'Để ở'], ['kd', 'Kinh doanh'], ['thue', 'Cho thuê'], ['xay', 'Xây mới']];
  var LOAI = [['nha', 'Nhà phố'], ['cc', 'Chung cư'], ['tt', 'Tập thể'], ['dat', 'Đất, nhà cấp 4']];
  var THEM = [['oto', 'Ngõ ô tô'], ['thang', 'Thang máy'], ['ngu', 'Từ 3 phòng ngủ'], ['dt', 'Từ 40 m²']];
  var GIAP = { 'Hoàn Kiếm': 'Ba Đình,Đống Đa,Hai Bà Trưng,Long Biên', 'Đống Đa': 'Ba Đình,Hoàn Kiếm,Hai Bà Trưng,Thanh Xuân,Cầu Giấy', 'Ba Đình': 'Hoàn Kiếm,Đống Đa,Cầu Giấy,Tây Hồ,Long Biên', 'Cầu Giấy': 'Ba Đình,Đống Đa,Thanh Xuân,Nam Từ Liêm,Bắc Từ Liêm,Tây Hồ',
    'Tây Hồ': 'Ba Đình,Cầu Giấy,Bắc Từ Liêm,Long Biên', 'Thanh Xuân': 'Đống Đa,Cầu Giấy,Hai Bà Trưng,Hoàng Mai,Hà Đông,Nam Từ Liêm,Thanh Trì', 'Hai Bà Trưng': 'Hoàn Kiếm,Đống Đa,Thanh Xuân,Hoàng Mai,Long Biên', 'Hoàng Mai': 'Hai Bà Trưng,Thanh Xuân,Thanh Trì,Long Biên',
    'Long Biên': 'Hoàn Kiếm,Ba Đình,Hai Bà Trưng,Hoàng Mai,Tây Hồ', 'Hà Đông': 'Thanh Xuân,Nam Từ Liêm,Thanh Trì', 'Nam Từ Liêm': 'Cầu Giấy,Bắc Từ Liêm,Thanh Xuân,Hà Đông', 'Bắc Từ Liêm': 'Nam Từ Liêm,Cầu Giấy,Tây Hồ', 'Thanh Trì': 'Hoàng Mai,Thanh Xuân,Hà Đông' };
  var QUAN = ['Đống Đa', 'Ba Đình', 'Hoàn Kiếm', 'Hai Bà Trưng', 'Cầu Giấy', 'Thanh Xuân', 'Tây Hồ', 'Long Biên', 'Hoàng Mai', 'Hà Đông', 'Nam Từ Liêm', 'Bắc Từ Liêm', 'Thanh Trì'];
  function chu(n) { return String(Math.round(n * 100) / 100).replace('.', ','); }
  function co(x, ds) { return ds.some(function (f) { return (x.feats || []).indexOf(f) >= 0; }); }
  function loaiCua(x) { return x.cat === 'chungcu' ? 'cc' : x.cat === 'tapthe' ? 'tt' : /^Đất/.test(x.type) || co(x, ['Đất', 'Cấp 4']) ? 'dat' : 'nha'; }
  function phongNgu(x) { if (x.ngu != null) return x.ngu; var m = /(\d+)\s*(?:N|ngủ|PN|phòng ngủ)/i.exec(x.rooms || '') || /(?:^|[^\d.,])(\d{1,2})\s*(?:phòng\s*)?ngủ/i.exec(x.bai || ''); return m ? +m[1] : 0; }
  // 1 = có, -1 = không, 0 = bài không ghi. Không ghi thì vẫn cho hiện và báo "chưa rõ", không tự đoán
  function y(x, k) {
    if (k === 'dt') return x.area ? (x.area >= 40 ? 1 : -1) : 0;
    if (k === 'ngu') { var n = phongNgu(x); return n ? (n >= 3 ? 1 : -1) : loaiCua(x) === 'dat' ? -1 : 0; }
    if (k === 'thang') return co(x, ['Thang máy']) ? 1 : (+x.floors > 0 && +x.floors <= 3) || x.cat === 'tapthe' ? -1 : 0;
    if (x.cat === 'chungcu') return 0; if (x.cat === 'tapthe') return -1;
    return co(x, ['Ngõ ô tô', 'Gara ô tô']) || x.type === 'Mặt phố' || co(x, ['Mặt phố']) ? 1 : co(x, ['Ngõ 3 gác', 'Ngõ xe máy']) ? -1 : 0;
  }
  function hopMuc(x, m) {
    var t = x.type || ''; if (!m) return true;
    if (m === 'xay') return loaiCua(x) === 'dat';
    if (m === 'o') return !/CCMN|văn phòng|Khách sạn/i.test(t);
    if (m === 'kd') return t === 'Mặt phố' || /văn phòng|Khách sạn/i.test(t) || co(x, ['Mặt phố', 'Kinh doanh', 'Cửa hàng', 'Văn phòng', 'Thời trang', 'Nhà hàng']);
    return /CCMN|Khách sạn|văn phòng/i.test(t) || co(x, ['Dòng tiền', 'Căn hộ dịch vụ', 'Chung cư Mini', 'HOMESTAY']);
  }
  function mucTien(k) { var a = String(k).split('-'); return [+a[0] || 0, a[1] ? +a[1] : Infinity]; }
  function loc(ds, nc) {
    var T = mucTien(nc.tien), lo = T[0], hi = T[1], q = nc.quan || [], them = nc.them || [], ra = { dung: [], nhinh: [], khac: [], gan: [] };
    var TEN = {}; THEM.forEach(function (t) { TEN[t[0]] = t[1]; });
    ds.forEach(function (x) {
      if (!(x.price > 0)) return; var trongQuan = !q.length || q.indexOf(x.d) >= 0, trongTien = x.price >= lo && x.price <= hi, nhinh = x.price > hi && x.price <= hi * 1.1 + 1e-9;
      if (!trongTien && !nhinh) return;
      var loaiOk = !(nc.loai || []).length || nc.loai.indexOf(loaiCua(x)) >= 0, k = them.map(function (t) { return [t, y(x, t)]; }), thieu = k.filter(function (t) { return t[1] < 0; }), m = hopMuc(x, nc.muc);
      var o = { x: x, diem: 0, co: k.filter(function (t) { return t[1] > 0; }).map(function (t) { return TEN[t[0]]; }), chua: k.filter(function (t) { return !t[1]; }).map(function (t) { return TEN[t[0]]; }), thieu: thieu.map(function (t) { return TEN[t[0]]; }), hon: nhinh ? x.price - hi : 0,
        giap: q.filter(function (v) { return (GIAP[v] || '').split(',').indexOf(x.d) >= 0; }) };
      o.diem = o.co.length * 3 - o.chua.length + ((x.anh || []).length ? 1 : 0) + ((x.gap || []).length ? 1 : 0) - o.thieu.length * 4;
      if (loaiOk && m && !thieu.length) { if (trongQuan) (trongTien ? ra.dung : ra.nhinh).push(o); else if (trongTien) ra.khac.push(o); }
      else if (trongTien && loaiOk) { if (!m) { o.diem -= 3; o.muc = 1; } if (!trongQuan) o.diem -= 2; ra.gan.push(o); }
    });
    var moi = function (a, b) { return b.diem - a.diem || (b.x.ts || 0) - (a.x.ts || 0); };
    ra.dung.sort(moi); ra.nhinh.sort(function (a, b) { return a.hon - b.hon || moi(a, b); }); ra.khac.sort(function (a, b) { return (b.giap.length ? 1 : 0) - (a.giap.length ? 1 : 0) || moi(a, b); }); ra.gan.sort(moi);
    if (ra.dung.length + ra.nhinh.length + ra.khac.length >= 3) ra.gan = [];   // chỉ nới điều kiện khi gần như không có căn nào
    if (!(ra.dung.length + ra.nhinh.length + ra.khac.length + ra.gan.length)) ra.gan = ds.filter(function (x) { return x.price > 0 && (!(nc.loai || []).length || nc.loai.indexOf(loaiCua(x)) >= 0); }).map(function (x) { return { x: x, co: [], chua: [], thieu: [], giap: [], hon: 0, lech: x.price > hi ? x.price - hi : x.price - lo, q: !q.length || q.indexOf(x.d) >= 0 }; }).sort(function (a, b) { return Math.abs(a.lech) - Math.abs(b.lech) || b.q - a.q; }).slice(0, 6);   // không có căn nào: cùng loại, giá gần nhất
    return ra;
  }
  function cauNhuCau(nc) {
    var ten = function (B, k) { return (B.filter(function (t) { return t[0] === k; })[0] || [])[1]; }, s = ['Tôi cần tìm nhà:', '- Tài chính: ' + ten(TIEN, nc.tien), '- Khu vực: ' + ((nc.quan || []).join(', ') || 'đâu cũng được')];
    if (nc.muc) s.push('- Mua để: ' + ten(MUC, nc.muc).replace(/^Để /, '').toLowerCase()); if ((nc.loai || []).length) s.push('- Loại nhà: ' + nc.loai.map(function (k) { return ten(LOAI, k); }).join(', ')); if ((nc.them || []).length) s.push('- Cần thêm: ' + nc.them.map(function (k) { return ten(THEM, k); }).join(', '));
    return s.join('\n');
  }
  var api = { loc: loc, cauNhuCau: cauNhuCau, y: y, loaiCua: loaiCua, hopMuc: hopMuc, phongNgu: phongNgu, TIEN: TIEN, QUAN: QUAN };
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }

  /* ---------- giao diện ---------- */
  api.gan = function (khung, M, ds, cfg) {
    var esc = M.esc, NC = { tien: '', quan: [], muc: '', loai: [], them: [] }, MOT = 6, hien = {}, veLai = null; try { NC = Object.assign(NC, JSON.parse(localStorage.getItem('nhu-cau') || '{}')); } catch (e) { /* máy chặn ghi nhớ */ }
    if (!TIEN.some(function (t) { return t[0] === NC.tien; })) NC.tien = '';
    // xem một căn rồi quay lại: mở đúng số căn đang xem, đúng chỗ
    var cach = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {}, st = history.state || {}; if (cach.type === 'back_forward' && st.nc) { hien = st.nc; veLai = st.y; }
    var hang = function (ma, so, ten, ghi, B, cls) { return '<fieldset class="nc-hang"><legend><b>' + so + '</b>' + ten + (ghi ? ' <small>' + ghi + '</small>' : '') + '</legend><div class="nc-chip ' + (cls || '') + '">' + B.map(function (t) { return '<button type="button" data-nc="' + ma + '" data-v="' + esc(t[0]) + '" aria-pressed="false">' + esc(t[1]) + '</button>'; }).join('') + '</div></fieldset>'; };
    khung.innerHTML = '<div class="nc-luoi"><form class="nc-hoi" aria-label="Nhu cầu của bạn">' + hang('tien', 1, 'Tài chính', '', TIEN, 'c4') + hang('quan', 2, 'Khu vực', 'chọn nhiều được', [['', 'Đâu cũng được']].concat(QUAN.map(function (v) { return [v, v]; })), 'c3') + hang('muc', 3, 'Mua để làm gì', '', MUC, 'c4') + hang('loai', 4, 'Loại nhà', 'chọn nhiều được', LOAI, 'c4') + hang('them', 5, 'Cần thêm', 'không bắt buộc', THEM, 'c4')
      + '<button type="button" class="nc-lai" data-nc-lai>Chọn lại từ đầu</button></form><div class="nc-kq" aria-live="polite" id="nc-kq"></div></div><div class="nc-day" hidden><button type="button" data-nc-xem></button></div>';
    var kq = khung.querySelector('.nc-kq'), day = khung.querySelector('.nc-day'), nut = day.firstChild;
    function the(o, nhom) {
      var x = o.x, m = M.the(x, true), anh = (/<a class="card-img[\s\S]*?<\/a>/.exec(m) || [''])[0].replace(/<span class="(?:tag|gap)[\s\S]*?<\/span>/g, ''), link = (/href="([^"]+)"/.exec(anh) || [])[1], ts = [x.area && M.so(x.area) + '\u00a0m²', x.floors && x.floors + '\u00a0tầng', x.front && 'MT\u00a0' + M.so(x.front) + '\u00a0m', x.rooms].filter(Boolean).join(' · '), l = [];
      if (nhom === 'nhinh') l.push('<li class="cam">Hơn ' + (o.hon >= .1 ? chu(o.hon) + ' tỷ' : Math.round(o.hon * 1000) + ' triệu') + '</li>'); if (nhom === 'khac') l.push('<li class="xanh">' + esc(o.giap.length ? 'Giáp ' + o.giap.join(', ') : 'Vừa tài chính') + '</li>');
      if (o.lech) l.push('<li class="cam">' + (o.lech > 0 ? 'Hơn ' : 'Thấp hơn ') + chu(Math.abs(o.lech)) + ' tỷ</li>');
      o.co.forEach(function (t) { l.push('<li class="ok">✓ ' + esc(t) + '</li>'); }); o.chua.forEach(function (t) { l.push('<li>Chưa rõ: ' + esc(t.charAt(0).toLowerCase() + t.slice(1)) + '</li>'); }); o.thieu.forEach(function (t) { l.push('<li class="cam">Không có: ' + esc(t.charAt(0).toLowerCase() + t.slice(1)) + '</li>'); });
      return '<article class="nc-the">' + anh + '<div><h4><a href="' + link + '">' + esc(x.t) + '</a></h4><p class="nc-dc">📍 ' + esc(x.d) + (ts ? ' · ' + esc(ts) : '') + '</p><p class="nc-gia"><b>' + M.giaTxt(x) + '</b> <span>' + M.giaM2(x) + '</span></p>' + (l.length ? '<ul>' + l.join('') + '</ul>' : '') + '</div></article>';
    }
    function nhom(k, ten, ghi, ds2) { if (!ds2.length) return ''; var n = hien[k] || MOT; return '<section class="nc-nhom ' + k + '"><h3>' + ten + ' <span>' + ds2.length + ' căn</span></h3><p>' + ghi + '</p><div class="nc-ds">' + ds2.slice(0, n).map(function (o) { return the(o, k); }).join('') + '</div>' + (ds2.length > n ? '<button type="button" class="nc-them" data-nc-them="' + k + '">Xem thêm ' + Math.min(MOT, ds2.length - n) + ' căn</button>' : '') + '</section>'; }
    function ve() {
      khung.querySelectorAll('[data-nc]').forEach(function (b) { var k = b.dataset.nc, v = b.dataset.v, on = Array.isArray(NC[k]) ? (v ? NC[k].indexOf(v) >= 0 : !NC[k].length) : NC[k] === v; b.setAttribute('aria-pressed', String(on)); });
      if (!NC.tien) { kq.innerHTML = '<div class="nc-trong"><b>Chọn mức tài chính để xem nhà</b><p>Các mục khác không bắt buộc, chọn thêm thì kết quả sát hơn.</p></div>'; day.hidden = true; return; }
      var r = loc(ds, NC), tong = r.dung.length + r.nhinh.length + r.khac.length + r.gan.length, noi = NC.quan.length > 2 ? NC.quan.length + ' quận đã chọn' : NC.quan.join(', ');
      kq.innerHTML = (r.dung.length ? '' : '<div class="nc-trong"><b>Hiện chưa có căn đúng hết các mục</b><p>' + (tong ? 'Bạn xem các căn gần đúng bên dưới, hoặc bỏ bớt một mục ở phần Cần thêm.' : 'Bạn thử đổi mức tài chính hoặc loại nhà.') + '</p></div>')
        + nhom('dung', 'Đúng nhu cầu của bạn', noi ? 'Đúng tài chính, ở ' + esc(noi) + '.' : 'Đúng tài chính, trên toàn Hà Nội.', r.dung) + nhom('nhinh', 'Nhỉnh hơn một chút', 'Đúng các mục bạn chọn, giá cao hơn tối đa 10%.', r.nhinh) + nhom('khac', 'Vừa tài chính, khu vực khác', 'Quận giáp ranh xếp trước.', r.khac) + nhom('gan', 'Gần đúng nhất', r.gan[0] && r.gan[0].lech ? 'Cùng loại nhà, giá gần mức bạn chọn nhất.' : 'Đúng tài chính, thiếu một vài mục bạn chọn.', r.gan)
        + '<div class="nc-zalo"><b>Muốn được tìm giúp?</b><p>Bấm nút, nhu cầu bạn vừa chọn được chép sẵn, dán vào Zalo là xong.</p><a class="btn btn-primary" data-nc-zalo target="_blank" rel="noopener" href="' + esc(M.zaloHref(cfg.zalo || cfg.hotline)) + '">Gửi nhu cầu qua Zalo</a><span role="status"></span></div>';
      day.hidden = false; nut.textContent = tong ? 'Xem ' + tong + ' căn phù hợp ↓' : 'Xem kết quả ↓';
    }
    khung.addEventListener('click', function (e) {
      var b = e.target.closest('button, a'); if (!b) return; var k = b.dataset.nc, v = b.dataset.v;
      if (k) { hien = {}; if (Array.isArray(NC[k])) NC[k] = !v ? [] : NC[k].indexOf(v) >= 0 ? NC[k].filter(function (t) { return t !== v; }) : NC[k].concat(v); else NC[k] = NC[k] === v && k !== 'tien' ? '' : v; }
      else if (b.dataset.ncThem) hien[b.dataset.ncThem] = (hien[b.dataset.ncThem] || MOT) + MOT;
      else if (b.hasAttribute('data-nc-lai')) { NC = { tien: '', quan: [], muc: '', loai: [], them: [] }; hien = {}; }
      else if (b.hasAttribute('data-nc-xem')) return kq.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      else if (b.hasAttribute('data-nc-zalo')) { var s = b.parentNode.querySelector('[role=status]'); if (navigator.clipboard) navigator.clipboard.writeText(cauNhuCau(NC)).then(function () { s.textContent = 'Đã chép nhu cầu, dán vào Zalo nhé.'; }, function () { s.textContent = 'Máy không cho chép, bạn nhắn giúp nhu cầu qua Zalo.'; }); return; }
      else { if (b.tagName === 'A') try { history.replaceState(Object.assign({}, history.state, { nc: hien, y: window.scrollY }), ''); } catch (er) { /* bỏ qua */ } return; }
      try { localStorage.setItem('nhu-cau', JSON.stringify(NC)); } catch (er) { /* bỏ qua */ } ve();
    });
    // nút nổi ở điện thoại: đã cuộn tới kết quả thì ẩn đi
    if (window.IntersectionObserver) new IntersectionObserver(function (m) { day.classList.toggle('an', m[0].isIntersecting); }, { rootMargin: '0px 0px -35% 0px' }).observe(kq);
    ve(); if (veLai) { window.scrollTo(0, veLai); requestAnimationFrame(function () { window.scrollTo(0, veLai); }); }
    return { doi: function (moi) { ds = moi; ve(); } };   // bảng hàng vừa đổi: vẽ lại kết quả, giữ nguyên lựa chọn
  };
  g.NhuCau = api;
})(typeof window !== 'undefined' ? window : globalThis);
