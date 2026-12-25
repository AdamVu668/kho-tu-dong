/* Tìm nhà theo nhu cầu (người dùng duyệt 25/12). Trang web/tim-nha-theo-nhu-cau. Khách chỉ bấm chọn, không hỏi số điện thoại, chạy ngay trên máy khách.
   loc(ds, nc): ds = các căn đã qua tuBang của mau.js; nc = { tien, quan[], muc, loai[], ngu[], dt[], them[] } → { dung, nhinh, khac, gan } */
(function (g) {
  'use strict';
  var TIEN = [['0-4', 'Dưới 4 tỷ'], ['4-6', '4 – 6 tỷ'], ['6-8', '6 – 8 tỷ'], ['8-10', '8 – 10 tỷ']];   // mức khác thì khách tự gõ từ … đến … (người dùng chốt 25/12)
  var MUC = [['o', 'Để ở'], ['kd', 'Kinh doanh'], ['thue', 'Cho thuê'], ['xay', 'Xây mới']];
  var LOAI = [['nha', 'Nhà phố'], ['cc', 'Chung cư'], ['tt', 'Tập thể'], ['dat', 'Đất/C4']];
  var NGU = [['1', '1 phòng'], ['2', '2 phòng'], ['3', '3 phòng'], ['4', 'Từ 4 phòng']], DT = [['0-30', 'Dưới 30 m²'], ['30-50', '30 – 50 m²'], ['50-80', '50 – 80 m²'], ['80-', 'Trên 80 m²']];   // đúng 80 m² tính vào ô cuối
  var THEM = [['oto', 'Ngõ ô tô'], ['thang', 'Thang máy']];
  var GIAP = { 'Hoàn Kiếm': 'Ba Đình,Đống Đa,Hai Bà Trưng,Long Biên', 'Đống Đa': 'Ba Đình,Hoàn Kiếm,Hai Bà Trưng,Thanh Xuân,Cầu Giấy', 'Ba Đình': 'Hoàn Kiếm,Đống Đa,Cầu Giấy,Tây Hồ,Long Biên', 'Cầu Giấy': 'Ba Đình,Đống Đa,Thanh Xuân,Nam Từ Liêm,Bắc Từ Liêm,Tây Hồ',
    'Tây Hồ': 'Ba Đình,Cầu Giấy,Bắc Từ Liêm,Long Biên', 'Thanh Xuân': 'Đống Đa,Cầu Giấy,Hai Bà Trưng,Hoàng Mai,Hà Đông,Nam Từ Liêm,Thanh Trì', 'Hai Bà Trưng': 'Hoàn Kiếm,Đống Đa,Thanh Xuân,Hoàng Mai,Long Biên', 'Hoàng Mai': 'Hai Bà Trưng,Thanh Xuân,Thanh Trì,Long Biên',
    'Long Biên': 'Hoàn Kiếm,Ba Đình,Hai Bà Trưng,Hoàng Mai,Tây Hồ', 'Hà Đông': 'Thanh Xuân,Nam Từ Liêm,Thanh Trì', 'Nam Từ Liêm': 'Cầu Giấy,Bắc Từ Liêm,Thanh Xuân,Hà Đông', 'Bắc Từ Liêm': 'Nam Từ Liêm,Cầu Giấy,Tây Hồ', 'Thanh Trì': 'Hoàng Mai,Thanh Xuân,Hà Đông' };
  var QUAN = ['Đống Đa', 'Ba Đình', 'Hoàn Kiếm', 'Hai Bà Trưng', 'Cầu Giấy', 'Thanh Xuân', 'Tây Hồ', 'Long Biên', 'Hoàng Mai', 'Hà Đông', 'Nam Từ Liêm', 'Bắc Từ Liêm', 'Thanh Trì'];
  function chu(n) { return String(Math.round(n * 100) / 100).replace('.', ','); }
  function co(x, ds) { return ds.some(function (f) { return (x.feats || []).indexOf(f) >= 0; }); }
  function loaiCua(x) { return x.cat === 'chungcu' ? 'cc' : x.cat === 'tapthe' ? 'tt' : /^Đất/.test(x.type) || co(x, ['Đất', 'Cấp 4']) ? 'dat' : 'nha'; }
  /* Tổng số phòng ngủ cả nhà; 0 = bài không ghi rõ. Bài ghi theo từng tầng thì cộng lại; viết mập mờ ("tầng 2, 3: 2 phòng ngủ", "các tầng trên…") thì để 0, không đoán */
  var SO = { 'một': 1, 'hai': 2, 'ba': 3, 'bốn': 4, 'năm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8 };
  function phongNgu(x) {
    if (x.ngu != null) return x.ngu; var m = /(\d+)\s*(?:N|ngủ|PN|phòng ngủ)/i.exec(x.rooms || ''); if (m) return +m[1]; if (/CCMN|Khách sạn|văn phòng/i.test(x.type || '')) return 0;
    var bai = String(x.bai || '').normalize('NFC').toLowerCase().replace(/ô tô\s*(?:đỗ\s*|vào\s*)?ngủ/g, '').replace(/(^|[^\p{L}\d])(một|hai|ba|bốn|năm|sáu|bảy|tám)(?=\s+(?:phòng\s+)?ngủ)/gu, function (_, a, b) { return a + SO[b]; }).replace(/(\d)\s*pn(?!\p{L})/gu, '$1 phòng ngủ');
    if (/căn hộ khép kín|phòng khép kín|mỗi căn/.test(bai)) return 0;
    m = /tổng(?:\s+cộng|\s+công năng)?(?:\s+(?:có|số))?\s*:?\s*(\d{1,2})\s*(?:phòng\s*)?ngủ/.exec(bai); if (m) return +m[1];
    var dong = bai.split('\n').filter(function (l) { return /ngủ/.test(l); }), chung = [], tang = 0;
    dong.forEach(function (l) {
      var g = l.replace(/\d+\s*tầng/g, '');
      if (/tầng\s*\d[^:;]*:/.test(g)) { if (!tang) tang = theoTang(g); return; }
      if (/mỗi|các tầng|tầng\s*(?:\d|một|hai|ba|trên)|thêm|cải tạo/.test(g)) return;
      var s = g.match(/(?:^|[^\d.,])\d{1,2}\s*(?:phòng\s*)?ngủ/g) || []; if (s.length === 1) chung.push(+/\d+/.exec(s[0])[0]); else if (s.length > 1) chung.push(-1);
    });
    if (chung.length > 1 && chung[0] === 1) return 0;   // hai dòng đều ghi 1 phòng: không rõ là một hay hai phòng
    if (chung.length) return chung.every(function (n) { return n === chung[0]; }) && chung[0] > 0 ? chung[0] : 0;
    return tang > 0 ? tang : 0;
  }
  function theoTang(l) {   // "tầng 1: khách; tầng 2, 3: mỗi tầng 2 phòng ngủ; tầng 4: phòng ngủ + thờ" → 5; không chắc → -1
    var tong = 0, hong = false;
    l.replace(/^.*?(?=tầng\s*\d)/, '').replace(/\([^)]*\)/g, '').replace(/có thể[^;,+]*/g, '').split(';').forEach(function (d) {
      if (!/ngủ/.test(d)) return; var i = d.indexOf(':'), dau = d.slice(0, i), sau = d.slice(i + 1), kh = /(\d+)\s*[–-]\s*(\d+)/.exec(dau), so = dau.match(/\d+/g) || []; if (i < 0) { hong = true; return; }
      var n = so.length; if (kh && /[–-]/.test(dau)) n = so.length === 2 ? kh[2] - kh[1] + 1 : so.length === 3 && /\d\s*[–-]\s*\d+\s*[–-]\s*\d/.test(dau) ? 3 : 0; if (!(n > 0)) { if (/tum|lửng/.test(dau)) n = 1; else { hong = true; return; } }
      var p = 0; if (/các phòng ngủ|nhiều phòng ngủ/.test(sau)) hong = true; sau.replace(/(\d{1,2})?\s*(?:phòng\s*)?ngủ/g, function (_, a) { p += a ? +a : 1; return ''; });
      if (n > 1 && !/mỗi tầng/.test(sau)) hong = true; tong += p * n;
    });
    return hong || tong > 20 ? -1 : tong;
  }
  // 1 = có, -1 = không, 0 = bài không ghi. Không ghi thì vẫn cho hiện và báo "chưa rõ", không tự đoán
  function y(x, k) {
    if (k === 'thang') return co(x, ['Thang máy']) ? 1 : (+x.floors > 0 && +x.floors <= 3) || x.cat === 'tapthe' ? -1 : 0;
    if (x.cat === 'chungcu') return 0; if (x.cat === 'tapthe') return -1;
    return co(x, ['Ngõ ô tô', 'Gara ô tô']) || x.type === 'Mặt phố' || co(x, ['Mặt phố']) ? 1 : co(x, ['Ngõ 3 gác', 'Ngõ xe máy']) ? -1 : 0;
  }
  // khách chọn nhiều ô thì đúng một ô là được
  function yNgu(x, ds) { var n = phongNgu(x); return n ? (ds.indexOf(String(Math.min(n, 4))) >= 0 ? 1 : -1) : loaiCua(x) === 'dat' ? -1 : 0; }
  function yDt(x, ds) { return x.area ? (ds.some(function (k) { var T = mucTien(k); return x.area >= T[0] && x.area < T[1]; }) ? 1 : -1) : 0; }
  function hopMuc(x, m) {
    var t = x.type || ''; if (!m) return true;
    if (m === 'xay') return loaiCua(x) === 'dat';
    if (m === 'o') return !/CCMN|văn phòng|Khách sạn/i.test(t);
    if (m === 'kd') return t === 'Mặt phố' || /văn phòng|Khách sạn/i.test(t) || co(x, ['Mặt phố', 'Kinh doanh', 'Cửa hàng', 'Văn phòng', 'Thời trang', 'Nhà hàng']);
    return /CCMN|Khách sạn|văn phòng/i.test(t) || co(x, ['Dòng tiền', 'Căn hộ dịch vụ', 'Chung cư Mini', 'HOMESTAY']);
  }
  function mucTien(k) { var a = String(k).split('-'); return [+a[0] || 0, a[1] ? +a[1] : Infinity]; }
  function loc(ds, nc) {
    var T = mucTien(nc.tien), lo = T[0], hi = T[1], q = nc.quan || [], them = nc.them || [], ngu = nc.ngu || [], dt = nc.dt || [], ra = { dung: [], nhinh: [], khac: [], gan: [] };
    var TEN = {}; THEM.forEach(function (t) { TEN[t[0]] = t[1]; });
    ds.forEach(function (x) {
      if (!(x.price > 0)) return; var trongQuan = !q.length || q.indexOf(x.d) >= 0, trongTien = x.price >= lo && x.price <= hi, nhinh = x.price > hi && x.price <= hi * 1.1 + 1e-9;
      if (!trongTien && !nhinh) return;
      var loaiOk = !(nc.loai || []).length || nc.loai.indexOf(loaiCua(x)) >= 0, k = them.map(function (t) { var v = y(x, t); return [t, v, v > 0 ? TEN[t] : (v ? 'Không có: ' : 'Chưa rõ: ') + thuong(TEN[t])]; }), pn = phongNgu(x), v;
      if (ngu.length) { v = yNgu(x, ngu); k.push(['ngu', v, v > 0 ? pn + ' phòng ngủ' : v ? (pn ? pn + ' phòng ngủ' : 'Không có phòng ngủ') : 'Chưa rõ số phòng ngủ']); } if (dt.length) { v = yDt(x, dt); k.push(['dt', v, v ? 'Rộng ' + chu(x.area) + ' m²' : 'Chưa rõ diện tích']); }
      var thieu = k.filter(function (t) { return t[1] < 0; }), m = hopMuc(x, nc.muc);
      var o = { x: x, diem: 0, co: k.filter(function (t) { return t[1] > 0; }).map(function (t) { return t[2]; }), chua: k.filter(function (t) { return !t[1]; }).map(function (t) { return t[2]; }), thieu: thieu.map(function (t) { return t[2]; }), hon: nhinh ? x.price - hi : 0,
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
  function thuong(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function chuTien(k) { var T = mucTien(k); return T[1] === Infinity ? 'từ ' + chu(T[0]) + ' tỷ' : T[0] ? 'từ ' + chu(T[0]) + ' đến ' + chu(T[1]) + ' tỷ' : 'đến ' + chu(T[1]) + ' tỷ'; }
  function cauNhuCau(nc) {
    var ten = function (B, k) { return (B.filter(function (t) { return t[0] === k; })[0] || [])[1]; }, s = ['Tôi cần tìm nhà:', '- Tài chính: ' + (ten(TIEN, nc.tien) || chuTien(nc.tien)), '- Khu vực: ' + ((nc.quan || []).join(', ') || 'đâu cũng được')];
    if (nc.muc) s.push('- Mua để: ' + ten(MUC, nc.muc).replace(/^Để /, '').toLowerCase()); if ((nc.loai || []).length) s.push('- Loại nhà: ' + nc.loai.map(function (k) { return ten(LOAI, k); }).join(', ')); if ((nc.ngu || []).length) s.push('- Phòng ngủ: ' + nc.ngu.slice().sort().map(function (k) { return ten(NGU, k).toLowerCase(); }).join(', ')); if ((nc.dt || []).length) s.push('- Diện tích: ' + DT.filter(function (t) { return nc.dt.indexOf(t[0]) >= 0; }).map(function (t) { return t[1].toLowerCase(); }).join(', ')); if ((nc.them || []).length) s.push('- Cần thêm: ' + nc.them.map(function (k) { return ten(THEM, k); }).join(', '));
    return s.join('\n');
  }
  var api = { loc: loc, cauNhuCau: cauNhuCau, y: y, loaiCua: loaiCua, hopMuc: hopMuc, phongNgu: phongNgu, TIEN: TIEN, QUAN: QUAN, NGU: NGU, DT: DT };
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }

  /* ---------- giao diện ---------- */
  // cc = { vuot, so } của app.js: cùng cách vuốt, cùng số trang với bảng hàng chính
  api.gan = function (khung, M, ds, cfg, cc) {
    var esc = M.esc, TRONG = { tien: '', tu: '', den: '', quan: [], muc: '', loai: [], ngu: [], dt: [], them: [] }, NC = Object.assign({}, TRONG), MOT = 8, TR = {}, XEP = {}, G = {}, veLai = null, henGo = 0;
    try { NC = Object.assign(NC, JSON.parse(localStorage.getItem('nhu-cau') || '{}')); } catch (e) { /* máy chặn ghi nhớ */ }
    if (NC.them.indexOf('ngu') >= 0) NC.ngu = ['3', '4']; NC.them = NC.them.filter(function (t) { return THEM.some(function (v) { return v[0] === t; }); });   // lựa chọn kiểu cũ còn nhớ trên máy khách
    if (NC.tien && !TIEN.some(function (t) { return t[0] === NC.tien; })) { var cuT = String(NC.tien).split('-'); NC.tu = cuT[0] || ''; NC.den = cuT[1] || ''; NC.tien = ''; }   // mức tiền kiểu cũ
    // xem một căn rồi quay lại: mở đúng trang, đúng chỗ đang xem
    var cach = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {}, st = history.state || {}; if (cach.type === 'back_forward' && st.nc) { TR = st.nc.tr || {}; XEP = st.nc.xep || {}; veLai = st.y; }
    var chip = function (ma, B) { return B.map(function (t) { return '<button type="button" data-nc="' + ma + '" data-v="' + esc(t[0]) + '" aria-pressed="false">' + esc(t[1]) + '</button>'; }).join(''); };
    var hang = function (so, ten, ghi, trong) { return '<fieldset class="nc-hang"><legend><b>' + so + '</b>' + ten + (ghi ? ' <small>' + ghi + '</small>' : '') + '</legend>' + trong + '</fieldset>'; }, bo4 = function (ma, B) { return '<div class="nc-chip">' + chip(ma, B) + '</div>'; };
    khung.innerHTML = '<div class="nc-luoi"><form class="nc-hoi" aria-label="Nhu cầu của bạn">'
      + hang(1, 'Tài chính', '', bo4('tien', TIEN) + '<p class="nc-go"><label for="nc-tu">Từ</label><input id="nc-tu" data-go="tu" inputmode="decimal" autocomplete="off" maxlength="6"><label for="nc-den">đến</label><input id="nc-den" data-go="den" inputmode="decimal" autocomplete="off" maxlength="6"><span>tỷ</span></p><small class="nc-loi" role="alert" hidden></small>')
      + hang(2, 'Khu vực', 'chọn nhiều được', bo4('quan', [['', 'Đâu cũng được']].concat(QUAN.map(function (v) { return [v, v]; }))))
      + hang(3, 'Mua để làm gì', '', bo4('muc', MUC)) + hang(4, 'Loại nhà', 'chọn nhiều được', bo4('loai', LOAI)) + hang(5, 'Số phòng ngủ', 'cả nhà, chọn nhiều được', bo4('ngu', NGU)) + hang(6, 'Diện tích', 'chọn nhiều được', bo4('dt', DT)) + hang(7, 'Cần thêm', 'không bắt buộc', bo4('them', THEM))
      + '<button type="button" class="nc-lai" data-nc-lai>Chọn lại từ đầu</button></form><div class="nc-kq" id="nc-kq"></div></div><div class="nc-day" hidden><button type="button" data-nc-xem></button></div>';
    var $ = function (s, r) { return (r || khung).querySelector(s); }, kq = $('.nc-kq'), day = $('.nc-day'), nut = day.firstChild, oTu = $('[data-go=tu]'), oDen = $('[data-go=den]'), oLoi = $('.nc-loi');
    oTu.value = NC.tu; oDen.value = NC.den; $('form').addEventListener('submit', function (e) { e.preventDefault(); });

    // mức tiền đang chọn: ô có sẵn, hoặc gõ từ … đến …
    function tien() {
      if (NC.tien) return { k: NC.tien }; var so = function (v) { v = String(v).trim().replace(',', '.'); return v === '' ? null : /^\d+(\.\d+)?$/.test(v) ? +v : NaN; }, a = so(NC.tu), b = so(NC.den);
      if (a !== a || b !== b) return { loi: 'Giá chỉ gõ số, ví dụ 5 hoặc 7,5' }; if (a != null && b != null && a > b) return { loi: 'Giá từ đang lớn hơn giá đến' }; if (b === 0) return {};
      return a == null && b == null ? {} : { k: (a == null ? 0 : a) + '-' + (b == null ? '' : b) };
    }
    function the(o, nhom) {
      var x = o.x, m = M.the(x, true), anh = (/<a class="card-img[\s\S]*?<\/a>/.exec(m) || [''])[0].replace(/<span class="(?:tag|gap)[\s\S]*?<\/span>/g, ''), link = (/href="([^"]+)"/.exec(anh) || [])[1], ts = [x.area && M.so(x.area) + '\u00a0m²', x.floors && x.floors + '\u00a0tầng', x.front && 'MT\u00a0' + M.so(x.front) + '\u00a0m', x.rooms].filter(Boolean).join(' · '), l = [];
      if (nhom === 'nhinh') l.push('<li class="cam">Hơn ' + (o.hon >= .1 ? chu(o.hon) + ' tỷ' : Math.round(o.hon * 1000) + ' triệu') + '</li>'); if (nhom === 'khac') l.push('<li class="xanh">' + esc(o.giap.length ? 'Giáp ' + o.giap.join(', ') : 'Vừa tài chính') + '</li>');
      if (o.lech) l.push('<li class="cam">' + (o.lech > 0 ? 'Hơn ' : 'Thấp hơn ') + chu(Math.abs(o.lech)) + ' tỷ</li>');
      o.co.forEach(function (t) { if (!/^Rộng/.test(t)) l.push('<li class="ok">✓ ' + esc(t) + '</li>'); }); o.chua.forEach(function (t) { l.push('<li>' + esc(t) + '</li>'); }); o.thieu.forEach(function (t) { l.push('<li class="cam">' + esc(t) + '</li>'); });
      return '<article class="nc-the" data-ma="' + esc(x.id) + '">' + anh + '<div><h4><a href="' + link + '">' + esc(x.t) + '</a></h4><p class="nc-dc">📍 ' + esc(x.d) + (ts ? ' · ' + esc(ts) : '') + '</p><p class="nc-gia"><b>' + M.giaTxt(x) + '</b> <span>' + M.giaM2(x) + '</span></p>' + (l.length ? '<ul>' + l.join('') + '</ul>' : '') + '</div></article>';
    }
    /* mỗi nhóm một bảng: 8 căn một trang, vuốt trái phải, sắp xếp riêng (người dùng chốt 25/12) */
    var CACH = [['', 'Phù hợp nhất'], ['moi', 'Mới nhất'], ['gia-tang', 'Giá thấp → cao'], ['gia-giam', 'Giá cao → thấp'], ['m2-tang', 'Giá/m² thấp → cao'], ['m2-giam', 'Giá/m² cao → thấp'], ['dt-giam', 'Diện tích lớn → nhỏ'], ['dt-tang', 'Diện tích nhỏ → lớn'], ['ten', 'Tên phố, tòa A → Z']];
    function xep(ds2, c) {
      if (!c) return ds2; var v = function (o) { var x = o.x; return /^gia/.test(c) ? x.price : /^dt/.test(c) ? x.area || null : x.area ? x.price / x.area : null; }, giam = /giam$/.test(c);
      return ds2.slice().sort(function (a, b) {
        if (c === 'moi') return (b.x.ts || 0) - (a.x.ts || 0); if (c === 'ten') return !a.x.pho - !b.x.pho || String(a.x.pho || '').localeCompare(String(b.x.pho || ''), 'vi', { numeric: true });
        var p = v(a), q = v(b); return (p == null) - (q == null) || (giam ? q - p : p - q);   // căn không ghi diện tích xếp cuối
      });
    }
    function nhom(k, ten, ghi, ds2) {
      if (!ds2.length) return ''; G[k] = { goc: ds2 };
      return '<section class="nc-nhom ' + k + '" data-nhom="' + k + '"><div class="nc-hd"><div><h3>' + ten + ' <span>' + ds2.length + ' căn</span></h3><p>' + ghi + '</p></div>' + (ds2.length > 1 ? '<div class="o-xep"><button type="button" data-xep-mo aria-expanded="false" aria-label="Sắp xếp nhóm ' + ten + '">Sắp xếp<i aria-hidden="true"></i></button><div class="xep-ds" hidden>' + CACH.map(function (c) { return '<button type="button" data-xep="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div></div>' : '')
        + '</div><div class="khung-luot"><div class="nc-ds"></div></div><nav class="so-trang" aria-label="Chuyển trang nhóm ' + ten + '" hidden></nav></section>';
    }
    var veThe = function (k, t) { return G[k].ds.slice(t * MOT, (t + 1) * MOT).map(function (o) { return the(o, k); }).join(''); };
    // mép dưới của phần luôn dính ở đầu màn hình
    var duoi = function (o) { var d = document.querySelector('.nc-dau'), y = document.querySelector('.top').getBoundingClientRect().bottom; if (d && getComputedStyle(d).position === 'sticky') y = Math.max(y, d.getBoundingClientRect().bottom); return o.getBoundingClientRect().top - y; };
    function dungNhom(k) {
      var g = G[k], s = $('[data-nhom=' + k + ']'); g.sec = s; g.grid = $('.nc-ds', s); g.luot = $('.khung-luot', s); g.nav = $('.so-trang', s); g.ke = {}; g.hen = 0;
      g.dungKe = function (b) {
        var t = TR[k] + b; if (t < 0 || t >= g.n || g.ke[b]) return g.ke[b]; var o = document.createElement('div'); o.className = 'nc-ds ben'; o.setAttribute('aria-hidden', 'true'); o.innerHTML = veThe(k, t).replace(/loading="lazy"/g, 'loading="eager"'); g.luot.appendChild(o); g.ke[b] = o; return o;
      };
      g.boKe = function () { [1, -1].forEach(function (b) { if (g.ke[b]) g.luot.removeChild(g.ke[b]); }); g.ke = {}; };
      g.v = cc.vuot({ luot: g.luot, grid: g.grid, so: function () { return g.n; }, tr: function () { return TR[k]; }, ke: g.dungKe, dau: function () { return duoi(g.grid); }, doi: function (t) { doiTrang(k, t); },
        cham: function () { clearTimeout(g.hen); g.dungKe(1); g.dungKe(-1); } });
      sapLai(k);
    }
    function sapLai(k) {
      var g = G[k], c = XEP[k] || '', o = $('.o-xep', g.sec); g.ds = xep(g.goc, c); g.n = Math.ceil(g.ds.length / MOT); TR[k] = Math.min(TR[k] || 0, g.n - 1); g.boKe(); g.grid.innerHTML = veThe(k, TR[k]); soTrang(k);
      if (o) { o.dataset.chieu = !c || c === 'moi' ? '' : /giam$/.test(c) ? 'giam' : 'tang'; o.querySelectorAll('[data-xep]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.xep === c)); }); }
    }
    function soTrang(k) { var g = G[k]; g.nav.hidden = g.n < 2; g.nav.innerHTML = cc.so(TR[k], g.n); }
    function doiTrang(k, t) {   // vuốt sang trang đã dựng sẵn thì dùng luôn, ảnh không phải tải lại
      var g = G[k], o = g.ke[t - TR[k]]; if (o) { g.grid.textContent = ''; while (o.firstChild) g.grid.appendChild(o.firstChild); } else g.grid.innerHTML = veThe(k, t);
      TR[k] = t; g.boKe(); soTrang(k); if (matchMedia('(any-pointer: coarse)').matches) g.hen = setTimeout(function () { if (G[k] === g && !g.v.cham()) { g.dungKe(1); g.dungKe(-1); } }, 150);
    }
    function dongXep(tru) { kq.querySelectorAll('.o-xep').forEach(function (o) { if (o !== tru) { $('.xep-ds', o).hidden = true; $('[data-xep-mo]', o).setAttribute('aria-expanded', 'false'); } }); }
    function ve() {
      khung.querySelectorAll('[data-nc]').forEach(function (b) { var k = b.dataset.nc, v = b.dataset.v; b.setAttribute('aria-pressed', String(Array.isArray(NC[k]) ? (v ? NC[k].indexOf(v) >= 0 : !NC[k].length) : NC[k] === v)); });
      for (var c in G) { clearTimeout(G[c].hen); G[c].v.dung(); } G = {};
      var T = tien(); oLoi.hidden = !T.loi; oLoi.textContent = T.loi || '';
      if (!T.k) { kq.innerHTML = '<div class="nc-trong"><b>Chọn mức tài chính để xem nhà</b><p>Các mục khác không bắt buộc, chọn thêm thì kết quả sát hơn.</p></div>'; day.hidden = true; return; }
      var r = loc(ds, Object.assign({}, NC, { tien: T.k })), tong = r.dung.length + r.nhinh.length + r.khac.length + r.gan.length, noi = NC.quan.length > 2 ? NC.quan.length + ' quận đã chọn' : NC.quan.join(', ');
      kq.innerHTML = (r.dung.length ? '' : '<div class="nc-trong"><b>Hiện chưa có căn đúng hết các mục</b><p>' + (tong ? 'Bạn xem các căn gần đúng bên dưới, hoặc bỏ bớt một mục ở phần Cần thêm.' : 'Bạn thử đổi mức tài chính hoặc loại nhà.') + '</p></div>')
        + nhom('dung', 'Đúng nhu cầu của bạn', noi ? 'Đúng tài chính, ở ' + esc(noi) + '.' : 'Đúng tài chính, trên toàn Hà Nội.', r.dung) + nhom('nhinh', 'Nhỉnh hơn một chút', 'Đúng các mục bạn chọn, giá cao hơn tối đa 10%.', r.nhinh) + nhom('khac', 'Vừa tài chính, khu vực khác', 'Quận giáp ranh xếp trước.', r.khac) + nhom('gan', 'Gần đúng nhất', r.gan[0] && r.gan[0].lech ? 'Cùng loại nhà, giá gần mức bạn chọn nhất.' : 'Đúng tài chính, thiếu một vài mục bạn chọn.', r.gan)
        + '<div class="nc-zalo"><b>Muốn được tìm giúp?</b><p>Bấm nút, nhu cầu bạn vừa chọn được chép sẵn, dán vào Zalo là xong.</p><a class="btn btn-primary" data-nc-zalo target="_blank" rel="noopener" href="' + esc(M.zaloHref(cfg.zalo || cfg.hotline)) + '">Gửi nhu cầu qua Zalo</a><span role="status"></span></div>';
      for (var k in G) dungNhom(k);
      day.hidden = false; nut.textContent = tong ? 'Xem ' + tong + ' căn phù hợp ↓' : 'Xem kết quả ↓';
    }
    function nho() { try { localStorage.setItem('nhu-cau', JSON.stringify(NC)); } catch (er) { /* bỏ qua */ } }
    khung.addEventListener('click', function (e) {
      var b = e.target.closest('button, a'); if (!b) return; var k = b.dataset.nc, v = b.dataset.v, s = b.closest('[data-nhom]'), n = s && s.dataset.nhom;
      if (k) { TR = {}; if (Array.isArray(NC[k])) NC[k] = !v ? [] : NC[k].indexOf(v) >= 0 ? NC[k].filter(function (t) { return t !== v; }) : NC[k].concat(v); else NC[k] = NC[k] === v ? '' : v; if (k === 'tien') NC.tu = NC.den = oTu.value = oDen.value = ''; }
      else if (b.hasAttribute('data-xep-mo')) { var o = $('.xep-ds', s), mo = o.hidden; dongXep(b.parentNode); o.hidden = !mo; b.setAttribute('aria-expanded', String(mo)); if (mo) o.scrollIntoView({ block: 'nearest' }); return; }
      else if (b.hasAttribute('data-xep')) { XEP[n] = b.dataset.xep; TR[n] = 0; G[n].v.dung(); sapLai(n); dongXep(); $('[data-xep-mo]', s).focus({ preventScroll: true }); return; }
      else if (b.dataset.tr) { G[n].v.ket(); doiTrang(n, +b.dataset.tr); var tren = duoi(s) - 8; if (tren < 0) window.scrollBy(0, tren); var m = $('[aria-current]', G[n].nav); if (m) m.focus({ preventScroll: true }); return; }
      else if (b.hasAttribute('data-nc-lai')) { NC = Object.assign({}, TRONG, { quan: [], loai: [], ngu: [], dt: [], them: [] }); TR = {}; XEP = {}; oTu.value = oDen.value = ''; }
      else if (b.hasAttribute('data-nc-xem')) return window.scrollBy({ top: duoi(kq) - 12, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      else if (b.hasAttribute('data-nc-zalo')) { var tb = b.parentNode.querySelector('[role=status]'); if (navigator.clipboard) navigator.clipboard.writeText(cauNhuCau(Object.assign({}, NC, { tien: tien().k }))).then(function () { tb.textContent = 'Đã chép nhu cầu, dán vào Zalo nhé.'; }, function () { tb.textContent = 'Máy không cho chép, bạn nhắn giúp nhu cầu qua Zalo.'; }); return; }
      else { if (b.tagName === 'A') try { history.replaceState(Object.assign({}, history.state, { nc: { tr: TR, xep: XEP }, y: window.scrollY }), ''); } catch (er) { /* bỏ qua */ } return; }
      nho(); ve();
    });
    [oTu, oDen].forEach(function (o) { o.addEventListener('input', function () { clearTimeout(henGo); henGo = setTimeout(function () { NC.tu = oTu.value.trim(); NC.den = oDen.value.trim(); NC.tien = ''; TR = {}; nho(); ve(); }, 350); }); o.addEventListener('keydown', function (e) { if (e.key === 'Enter') o.blur(); }); });
    document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.o-xep')) dongXep(); }); khung.addEventListener('keydown', function (e) { if (e.key === 'Escape') dongXep(); });
    // nút nổi ở điện thoại: đã cuộn tới kết quả thì ẩn đi
    if (window.IntersectionObserver) new IntersectionObserver(function (m) { day.classList.toggle('an', m[0].isIntersecting); }, { rootMargin: '0px 0px -35% 0px' }).observe(kq);
    var caoDau = function () { document.documentElement.style.setProperty('--dau', document.querySelector('.top').offsetHeight + 'px'); }; caoDau(); addEventListener('resize', caoDau);
    ve(); if (veLai) { window.scrollTo(0, veLai); requestAnimationFrame(function () { window.scrollTo(0, veLai); }); }
    var ban = function () { return kq.querySelector('.xep-ds:not([hidden])') || Object.keys(G).some(function (k) { return G[k].v.cham() || G[k].luot.classList.contains('dang-vuot'); }); }, doi = function (moi) { ds = moi; if (ban()) return setTimeout(function () { if (ds === moi) doi(moi); }, 600); ve(); };   // khách đang vuốt, đang mở bảng sắp xếp thì chờ
    return { doi: doi };   // bảng hàng vừa đổi: vẽ lại kết quả, giữ nguyên lựa chọn
  };
  g.NhuCau = api;
})(typeof window !== 'undefined' ? window : globalThis);
