/* Lọc tin, đổi ảnh, gửi form liên hệ, cập nhật tin mới – chạy trên trình duyệt */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var bo = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  var SITE = window.SITE || {}, M = window.TAO_MAU && window.LOC_TIN ? window.TAO_MAU({ cfg: SITE.cfg, BASE: SITE.base, BO: window.LOC_TIN }) : null;

  /* ---------- bấm một căn ở mục Đã đăng: chỉ đúng bài đó có nút quay lại trang Đăng tin. Danh sách, trang chủ, bấm Xem web, sửa xong quay về bài thì KHÔNG có nút: nó che lúc lướt tìm nhà (người dùng báo 27/12) ---------- */
  var tuDT = !!SITE.ma && [location.search, document.referrer].some(function (u) { return /[?&]tu=dang-tin(?:&|$)/.test(u); });
  // Sửa bài xong lùi về trang trình duyệt còn giữ sẵn: tải lại để thấy bản mới
  var moLuc = Date.now(); addEventListener('pageshow', function (e) { try { if (e.persisted && +sessionStorage.getItem('hh_doi') > moLuc) location.reload(); } catch (x) { /* bỏ qua */ } });
  try { if (/[?&]do=1/.test(location.search)) sessionStorage.setItem('hh_do', '[]'); } catch (e) { /* bỏ qua */ }   // ghi trước khi trang chủ dọn link
  function veDT() {
    var trang = SITE.base + 'dang-tin.html#da-dang', con = false;
    // trang Đăng tin còn mở ở thẻ bên kia: đóng thẻ này là về đúng chỗ, bài đang viết dở còn nguyên. Không đóng được thì mở lại trang
    try { con = window.opener && !window.opener.closed && /\/dang-tin(?:\.html)?$/.test(window.opener.location.pathname); } catch (e) { con = false; }
    if (!con) { location.href = trang; return; }
    try { window.opener.focus(); } catch (e) { /* thôi */ } window.close(); setTimeout(function () { location.href = trang; }, 500);
  }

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

  /* ---------- bấm link nào cũng mở ở ĐẦU trang ---------- */
  // iPhone: trang còn đang trôi theo tay vuốt thì lệnh về đầu trang bị bỏ qua, nên nhắc lại vài nhịp; khách chạm hay cuộn thì thôi ngay (người dùng báo lỗi đêm 25/12)
  var luotVe = 0, thoiVe = function () { luotVe++; };
  ['touchstart', 'pointerdown', 'wheel', 'keydown', 'popstate'].forEach(function (k) { addEventListener(k, thoiVe, { passive: true, capture: true }); });
  // nút sáng / tối ở đầu trang (người dùng dặn 26/12): mặc định sáng, máy khách tự nhớ. Đoạn đặt sẵn màu nằm trong <head> (build.js) để không chớp trắng
  (function () {
    var b = document.querySelector('.doi-nen'), g = document.documentElement, m = document.querySelector('meta[name=theme-color]'); if (!b) return;
    var dat = function (toi) { if (toi) g.setAttribute('data-nen', 'toi'); else g.removeAttribute('data-nen'); if (m) m.content = toi ? '#142130' : '#ffffff'; b.setAttribute('aria-pressed', toi ? 'true' : 'false'); };
    var doc = function () { try { return localStorage.getItem('cheDo') === 'toi'; } catch (e) { return g.getAttribute('data-nen') === 'toi'; } };
    dat(doc());
    b.addEventListener('click', function () { var toi = g.getAttribute('data-nen') !== 'toi'; dat(toi); try { localStorage.setItem('cheDo', toi ? 'toi' : 'sang'); } catch (e) { /* không lưu được thì thôi */ } });
    addEventListener('pageshow', function (e) { if (e.persisted) dat(doc()); }); addEventListener('storage', function (e) { if (e.key === 'cheDo') dat(doc()); });
  })();
  // nút Về đầu trang (người dùng nhờ 26/12): cuộn quá một màn hình mới hiện
  (function () {
    var b = document.querySelector('.ve-dau'), cho = false; if (!b) return;
    var xem = function () { cho = false; b.classList.toggle('hien', window.scrollY > Math.max(500, innerHeight * .9)); };
    addEventListener('scroll', function () { if (!cho) { cho = true; requestAnimationFrame(xem); } }, { passive: true }); xem();
    b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); b.blur(); });
  })();
  function veDau() {
    var toi = ++luotVe, ve = function () { if (toi === luotVe && window.scrollY > 0) window.scrollTo(0, 0); };
    window.scrollTo(0, 0); requestAnimationFrame(ve); [50, 120, 250, 450, 700].forEach(function (t) { setTimeout(ve, t); });
  }
  var kieuMo = ((performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {}).type;
  if (kieuMo === 'navigate' && !location.hash) veDau();
  /* ‹ Vuốt lùi, bấm quay lại: về ĐÚNG căn vừa bấm (người dùng báo 27/12: iPhone nhảy xuống cuối trang). iPhone có thể mang chỗ cuộn của bài vừa đọc sang danh sách ngắn hơn, nên kẹt ở đáy.
     Nhớ căn vừa bấm và khoảng cách tới mép trên, trang hiện lại thì giữ căn đó đúng chỗ hơn một giây; khách chạm hay cuộn thì thôi ngay. Dùng cho mọi trang */
  var choCu = null, lucBam = 0, henBay = null;
  function giuYen(o, lam) { var y = o.getBoundingClientRect().top; lam(); window.scrollBy(0, o.getBoundingClientRect().top - y); }   // nội dung phía trên cao thấp đổi mà o không nhảy chỗ
  function giuCho(c) {
    if (!c) return; var toi = ++luotVe, ve = function () {
      if (toi !== luotVe) return; var y = c.y, n = c.ma && $$('[data-ma="' + c.ma + '"]').filter(function (x) { return x.getClientRects().length; })[c.k || 0];
      if (n) y = window.scrollY + n.getBoundingClientRect().top - c.tren; if (Math.abs(window.scrollY - y) > 2) window.scrollTo(0, Math.max(0, y));
    };
    addEventListener('scroll', ve, { passive: true });
    ve(); requestAnimationFrame(ve); [50, 120, 250, 450, 700, 1000, 1400].forEach(function (g) { setTimeout(ve, g); }); setTimeout(function () { removeEventListener('scroll', ve); }, 1450);
  }
  function nhoCho(the) {
    var c = { y: Math.round(window.scrollY) }, ma = the && the.getAttribute('data-ma');
    if (ma && /^[\w-]+$/.test(ma)) { c.ma = ma; c.tren = the.getBoundingClientRect().top; c.k = Math.max(0, $$('[data-ma="' + ma + '"]').filter(function (x) { return x.getClientRects().length; }).indexOf(the)); }
    choCu = c; try { history.replaceState(Object.assign({}, history.state, { y: c.y, cho: c }), ''); } catch (e) { /* còn choCu */ }
  }
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; lucBam = Date.now(); nhoCho(a.closest('[data-ma]')); });
  addEventListener('pagehide', function () { if (Date.now() - lucBam > 1e4) nhoCho(null); });
  addEventListener('pageshow', function (e) { if (e.persisted) { lucBam = 0; giuCho(choCu); } });

  /* ---------- kiểu xem: bảng (mặc định) hay thẻ, nhớ lựa chọn trên máy khách ---------- */
  var soAnh = { ngan: {}, moi: {} };
  function doiKieu(k) {
    $$('[data-list]').forEach(function (o) { o.classList.toggle('xem-bang', k === 'bang'); });
    $$('[data-kieu]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.kieu === k)); });
    // dạng thẻ: đổi sang ảnh to cho nét (cả ảnh trên Google lẫn ảnh phố), ảnh dọc lấp đầy ô, không nền mờ (26/12)
    if (k !== 'the') return; taiSoAnh();
    $$('[data-list]').forEach(netAnh);
  }
  // máy hẹp, thanh mục phải vuốt ngang: đưa mục đang xem vào giữa, tính lại khi phông chữ đã nạp xong
  function giuaMuc() { var th = $('.nav'), m = th && $('[aria-current]', th); if (m && th.scrollWidth > th.clientWidth) th.scrollLeft = m.offsetLeft - th.offsetLeft - (th.clientWidth - m.offsetWidth) / 2; }
  giuaMuc(); if (document.fonts && document.fonts.ready) { document.fonts.ready.then(giuaMuc); if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', giuaMuc); }
  // Ảnh tải hỏng (mạng chập chờn, Google tạm từ chối): tự tải lại 3 lần, đổi đường dự phòng, không để dấu hỏi (người dùng báo 28/12)
  function duongAnh(goc, lan) {
    var g = /^https:\/\/lh3\.googleusercontent\.com\/d\/([\w-]+)(?:=w(\d+))?/.exec(goc), w = g && +(g[2] || 900);
    if (!g) return /^(data|blob):/.test(goc) ? goc : goc.split('?')[0] + '?lai=' + lan;
    return lan === 1 ? 'https://lh3.googleusercontent.com/d/' + g[1] + '=w' + (w + 1) : lan === 2 ? 'https://drive.google.com/thumbnail?id=' + g[1] + '&sz=w' + w : goc;
  }
  function taiLai(m) {
    var s = m.getAttribute('src'); if (!s || m.hhHen) return;
    if (!m.hhGoc || s !== m.hhDang) { m.hhGoc = s; m.hhLan = 0; }
    m.classList.add('anh-loi'); if (m.hhLan >= 3) return; m.hhLan++;
    m.hhHen = setTimeout(function () { m.hhHen = 0; if (m.getAttribute('src') !== s) return; m.hhDang = duongAnh(m.hhGoc, m.hhLan); m.src = m.hhDang; }, [600, 2500, 8000][m.hhLan - 1] * (0.8 + Math.random() * 0.5));
  }
  document.addEventListener('error', function (e) { if (e.target && e.target.tagName === 'IMG') taiLai(e.target); }, true);
  document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IMG') e.target.classList.remove('anh-loi'); }, true);
  $$('img').forEach(function (m) { if (m.complete && !m.naturalWidth) taiLai(m); });   // hỏng trước khi mã này chạy
  function thuLaiHet() { if (!document.hidden) $$('img.anh-loi').forEach(function (m) { if (!m.hhHen && m.hhLan >= 3) { m.src = m.hhDang = m.hhGoc; m.hhLan = 0; } }); }
  window.addEventListener('online', thuLaiHet); document.addEventListener('visibilitychange', thuLaiHet); window.addEventListener('pageshow', thuLaiHet);
  function netAnh(o) { $$('img.ro', o).forEach(function (m) { var s = m.getAttribute('src'), t = s.replace(/(anh-tuyen-pho|anh-minh-hoa)\/nho\//, '$1/').replace(/=w200$/, '=w900'); if (t !== s) m.src = t; }); }
  // ảnh của từng căn để vuốt ngay trên thẻ: thẻ tải theo ngăn thì có sẵn (soAnh.moi); thẻ nằm sẵn trong trang, căn gợi ý thì hỏi ngăn anh/<2 số cuối của mã>.json (27/12)
  function taiSoAnh(ds) {
    var k = {}; (ds || $$('[data-list] .card, .detail > .sec .card, .nc-the').map(function (c) { return c.dataset.ma; })).forEach(function (ma) { if (ma && soAnh.moi[ma] == null) k[ma.slice(-2)] = 1; });
    return Promise.all(Object.keys(k).map(function (n) {
      return soAnh.ngan[n] || (soAnh.ngan[n] = fetch(SITE.base + 'anh/' + n + '.json?v=' + (SITE.luc || 0)).then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (d) { for (var m in d) if (soAnh.moi[m] == null) soAnh.moi[m] = d[m]; }).catch(function () { delete soAnh.ngan[n]; }));
    }));
  }
  function kieuNay() { try { return localStorage.getItem('kieuXem') === 'the' ? 'the' : 'bang'; } catch (e) { return $('[data-kieu=the][aria-pressed=true]') ? 'the' : 'bang'; } }
  if (kieuNay() === 'the') doiKieu('the');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-kieu]'); if (!b) return; doiKieu(b.dataset.kieu);
    try { localStorage.setItem('kieuXem', b.dataset.kieu); } catch (er) { /* không lưu được thì thôi */ }
  });

  /* ---------- từ khóa ghép nhiều ý: "nhà mặt phố đống đa", "tòa văn phòng cầu giấy", "chung cư 2 ngủ mỹ đình" (người dùng chốt 25/12) ---------- */
  var MUC = ['nhapho', 'chungcu', 'tapthe', 'chothue'], mucCua = function (v) { return !v || v === 'hang-gap' ? '' : MUC.indexOf(v) >= 0 ? v : 'nhapho'; };
  var Y = [   // [chữ đã bỏ dấu, ý nghĩa]. Đọc từ trên xuống
    ['(?:toa-)?chdv|(?:toa-)?can-ho-dich-vu', { kieu: 'toa-ccmn', chu: 'chdv' }], ['(?:toa-)?chung-cu-mini|(?:toa-)?ccmn', { kieu: 'toa-ccmn' }], ['(?:toa-(?:nha-)?)?van-phong', { kieu: 'toa-van-phong' }], ['khach-san', { kieu: 'khach-san' }],
    ['(?:nha-)?biet-thu', { kieu: 'biet-thu' }], ['(?:nha-)?lien-ke', { kieu: 'lien-ke' }], ['(?:nha-)?mat-pho', { kieu: 'mat-pho' }], ['nha-rieng', { kieu: 'nha-rieng' }], ['nha-cap-4|cap-4|c4|dat-c4', { kieu: 'dat-c4' }], ['^(?:can-|tim-)?(?:mua-|ban-)?(?:lo-|manh-)?dat(?!-thanh)', { kieu: 'dat-c4' }],
    ['(?:can-ho-)?chung-cu', { muc: 'chungcu' }], ['(?:can-ho-|nha-)?tap-the', { muc: 'tapthe' }], ['nha-pho', { muc: 'nhapho' }], ['(?:hang-)?(?:can-)?ban-gap|hang-kin(?:-f0)?|hang-gap|f0', { gap: 1 }],
    ['studio', { con: '1n' }], ['duplex|penthouse|thong-tang', { con: 'dup' }], ['tang-1', { con: 't1' }], ['tang-[23](?:-3)?', { con: 't23' }], ['tang-[45](?:-5)?', { con: 't45' }], ['(?:da-)?coi-noi', { con: 'coi' }], ['nguyen-ban', { con: 'goc' }],
  ].map(function (y) { var dau = y[0].charAt(0) === '^'; return [new RegExp((dau ? '^-' : '-') + '(?:' + y[0].replace(/^\^/, '') + ')(?=-)', 'g'), y[1]]; });
  var DEM = /^(?:nha|ban|can-ho|can|mua|tim|quan|duong|pho|o(?!-to)|tai|khu|gan(?!-(?:ho|cho|truong|benh-vien|metro|ga|cong-vien|sieu-thi|bien|song|pho)(?:-|$))|toa-nha|co|va)(?:-|$)/;
  // cách gõ khác của cùng một ý; và chữ nào nhà cũng có thì bỏ (người dùng báo gõ từ khóa không ra hết, 27/12)
  var KHAC = [[/-(?:oto|otto|xe-hoi)(?=-)/g, '-o-to'], [/-(?:khu-)?do-thi(?=-)/g, '-kdt'], [/-(cho|truong|benh)-(\d)/g, '-$1-$2'], [/-([a-z]{2,3}(?:np|cc|tt|ct))-(\d{4})(?=-)/g, '-$1$2'], [/-(?:tai-|o-)?ha-noi(?=-)|-bat-dong-san(?=-)|-bds(?=-)|-nha-dat(?=-)|-gia-(?:re|tot|mem)(?=-)|-chinh-chu(?=-)|-can-(?:mua|tim)(?=-)/g, '|']];
  var SO = '(\\d+(?:p\\d+)?)', soGo = function (v) { return +v.replace('p', '.'); };
  // "dưới 10 tỷ", "5 đến 7 tỷ", "50m2": đọc thành khoảng. Gõ một số trơn thì lấy xê dịch 10%
  function khoang(s, dv, ghi) {
    var q = function (re, lam) { s = s.replace(new RegExp(re, 'g'), function (a, x, y) { ghi(lam(soGo(x), typeof y === 'string' && soGo(y))); return '|'; }); };
    q('-(?:tu-)?' + SO + '(?:-?' + dv + ')?-(?:den-|toi-)?' + SO + '-?' + dv + '(?=-)', function (x, y) { return [Math.min(x, y), Math.max(x, y)]; });
    q('-(?:gia-)?(?:duoi|khong-qua|toi-da|den)-' + SO + '-?' + dv + '(?=-)', function (x) { return [0, x]; }); q('-(?:gia-)?(?:tren|tu|hon)-' + SO + '-?' + dv + '(?=-)', function (x) { return [x, 1e9]; });
    q('-(?:gia-)?(?:khoang-|tam-|dien-tich-|dt-)*' + SO + '-?' + dv + '(?=-)', function (x) { return [x * .9, x * 1.1]; }); return s;
  }
  function hieu(q, dsQuan) {
    var k = { chu: [], con: [], roi: [], muc_: [] }, s = '-' + bo(String(q || '').replace(/(\d)[.,](\d)/g, '$1p$2').replace(/m²/gi, 'm2')) + '-'; if (s === '--') return k;
    KHAC.forEach(function (x) { s = s.replace(x[0], x[1]); }); s = khoang(s, '(?:ty|ti)', function (v) { k.gia = v; }); s = khoang(s, '(?:m2|met-vuong|m-vuong)', function (v) { k.dt = v; }); s = s.replace(/(\d)p(?=\d)/g, '$1-');
    Y.forEach(function (y) { s = s.replace(y[0], function () { var v = y[1]; if (v.kieu) k.kieu = v.kieu; if (v.muc) k.muc = v.muc; if (v.gap) k.gap = 1; if (v.con) k.con.push(v.con); if (v.chu) k.chu.push('-' + v.chu + '-'); return '|'; }); });
    s = s.replace(/-(\d)-?(?:pn|n|phong-ngu|ngu)(?:-?\d-?(?:vs|wc|ve-sinh))?(?=-)/g, function (_, n) { k.chu.push('-' + n + '-ngu-'); return '|'; }).replace(/-(\d+)-tang(?=-)/g, function (_, n) { k.chu.push('-' + n + '-tang-'); return '|'; });
    dsQuan.forEach(function (v) { s = s.replace(new RegExp('-' + v + '(?=-)', 'g'), function () { k.chu.push('-' + v + '-'); return '|'; }); });
    s.split('|').forEach(function (p) { p = p.replace(/^-+|-+$/g, ''); var t; do { t = p; p = p.replace(DEM, ''); } while (p !== t); if (p) k.roi.push('-' + p); });
    return k;
  }
  function khopKhoa(c, k) {
    var t = c.text, con = c.con;   // c: tin đã đọc sẵn (doc)
    return (!k.muc || c.cat === k.muc) && (!k.kieu || c.kieu === k.kieu || c.phu === k.kieu) && (!k.gap || c.gap) && k.con.every(function (v) { return con.indexOf(' ' + v + ' ') >= 0; })
      && k.chu.every(function (v) { return t.indexOf(v) >= 0; }) && (!k.gia || (c.gia != null && c.gia >= k.gia[0] && c.gia <= k.gia[1])) && (!k.dt || (c.dt && c.dt >= k.dt[0] && c.dt <= k.dt[1])) && k.roi.every(function (p, i) { return coChu(c, p, k.muc_[i] || 0); });
  }
  // Tìm chữ theo 4 nấc, dừng ở nấc đầu tiên có căn: 0 đúng cụm ở tên, đặc điểm; 1 đủ chữ ở tên, đặc điểm; 2 đúng cụm trong nội dung bài; 3 đủ chữ trong nội dung bài
  var chuBai = null;
  function coChu(c, p, nac) {
    var t = nac < 2 ? c.text : (chuBai && chuBai[c.ma]) || c.text, cuoi = function (w) { return w.length < 3 || /^\d+$/.test(w) ? '-' + w + '-' : '-' + w; }, tu = p.slice(1).split('-');   // chữ ngắn phải khớp nguyên chữ, chữ dài đang gõ dở vẫn ra
    if (/^-\d{4}$/.test(p) && c.ma && c.ma.slice(-4) === p.slice(1)) return true;
    return nac % 2 ? tu.every(function (w) { return t.indexOf(cuoi(w)) >= 0; }) : t.indexOf(p.slice(0, p.length - tu[tu.length - 1].length - 1) + cuoi(tu[tu.length - 1])) >= 0;
  }
  function chonNac(k, tin) { k.roi.forEach(function (p, i) { var n = 0; while (n < 3 && !tin.some(function (c) { return coChu(c, p, n); })) n++; k.muc_[i] = n; }); return k; }
  // chữ để tìm chỉ tải khi khách chạm vào ô tìm, hoặc mở link có từ khóa: tim-0.json (tên, đặc điểm) rồi tim.json (cả bài, nặng hơn, cần tới mới tải)
  var taiSo = function (tep, xong) { var hen = null; return function () { if (!hen) hen = fetch(SITE.base + tep + '?v=' + (SITE.luc || 0)).then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(xong, function () { xong({}); setTimeout(function () { hen = null; }, 5000); }); return hen; }; };
  var chuTen = null, taiChu = taiSo('tim.json', function (d) { chuBai = d; }), taiTen = taiSo('tim-0.json', function (d) { chuTen = d; });

  /* ---------- 🔒 chủ web gõ ĐỊA CHỈ THẬT như trên khonhapho thì ra đúng bài của nhà đó (người dùng nhờ 27/12) ----------
     Địa chỉ có số nhà nên KHÔNG BAO GIỜ nằm trong web, trong link, hay cất trên máy: chỉ máy đã đăng nhập mới hỏi được Google, giữ trong bộ nhớ của trang đang mở. Khách gõ số nhà thì như trước */
  function khoaChu() { var lay = function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }; return lay('hh_phien') ? { phien: lay('hh_phien') } : lay('hh_pin') ? { pin: lay('hh_pin') } : null; }
  var BO_DC = /^(?:so|ngo|ngach|hem|pho|duong|nha|can|ho|phong|p|toa|quan|ha|noi)$/;
  // "192.1 Thái Thịnh 64/80 9 4.2 42 tỷ Đống Đa": lấy phần trước diện tích. so: từng cụm số nhà; tu: chữ tên phố, tòa
  function docDC(v) {
    var d = { so: [], tu: [] }, o = String(v || '').split('\n')[0].replace(/([.,/-])\s+(?=\d)/g, '$1').split(/\s+/).filter(Boolean), co = false;
    for (var i = 0; i < o.length; i++) {
      if (co && /^\d+(?:[.,]\d+)?(?:\/\d.*)?$/.test(o[i]) && (/^(?:\d|[a-z]\d)/i.test(o[i + 1] || '') || /^[^\d\s]+ \d\S* \d\S* t[ỷyỉi]/i.test(o.slice(i + 1, i + 5).join(' ')))) { d.cat = o.slice(i + 1).filter(function (w) { return /\d/.test(w); }).length > 1; break; }   // d.cat: dán cả dòng tiêu đề của kho
      var g = []; bo(o[i]).split('-').forEach(function (w) { if (!w) return; w = w.replace(/^p(?=\d)/, ''); if (/\d/.test(w)) g.push(w); else { co = true; if (!BO_DC.test(w)) d.tu.push(w); } }); if (g.length) d.so.push(g);
    }
    return d;
  }
  // 4 đúng y số nhà; 3 cùng ngõ, gõ thiếu phần sau; 2 đúng số nhưng gõ ngược ("số 1 ngõ 192"); 1 đủ các số; 0 không phải
  function diemDC(d, h) {
    var q = [].concat.apply([], h.so); if (!q.length && !h.tu.length) return 0;
    if (!h.tu.every(function (w, i) { return d.tu.some(function (x) { return x === w || (i === h.tu.length - 1 && w.length > 1 && x.indexOf(w) === 0); }); })) return 0; if (!q.length) return 1;
    var k = q.join('.'), diem = 0, het = [].concat.apply([], d.so);
    d.so.forEach(function (g) { var v = g.join('.'); diem = Math.max(diem, v === k ? 4 : (v + '.').indexOf(k + '.') === 0 ? 3 : q.length > 1 && g.slice().reverse().join('.') === k ? 2 : 0); });
    return diem || (q.every(function (w) { return het.indexOf(w) >= 0; }) ? 1 : 0);
  }
  /* Gõ trơn tên phòng, tên căn "P204", "M112.B12", "CT9 1204", "PA1203", hay mã số trên kho "#162531" cũng ra (người dùng nhờ 27/12): tìm được trên khonhapho thì tìm được ở đây.
     p: gõ rõ là phòng, chỉ xét chung cư, tập thể; im: gõ toàn số, tên tòa nên vẫn bày kèm kết quả tìm chữ như cũ */
  function docPhong(q) {
    var g = bo(q), m = /^(?:ma-(?:so-)?(?:kho-)?)?(\d{5,8})$/.exec(g); if (m) return { kho: m[1], im: true };
    var dau = /^(?:phong|can-?ho|can|ph|ch|pc|p)-?(?=[a-z]{0,2}\d)/, p = dau.test(g), l = g.replace(dau, ''); if (!/^[a-z]{0,3}\d{1,5}[a-z]?\d{0,3}(?:-[a-z]{0,3}\d{1,5}[a-z]?\d{0,3})*$/.test(l) || l.replace(/\D/g, '').length < (p ? 2 : 3)) return null;
    return { o: l.split('-').map(loiPhong), p: p, im: !p };
  }
  function loiPhong(w) { return w.replace(/^(?:phong|ph|ch|pc|p)(?=[a-z]?\d)/, ''); }
  // 5 đúng phòng; 4 đủ các phần, khác thứ tự; 3 gõ thiếu phần đuôi ("P204" ra cả P204A); 0 không phải
  function diemPhong(d, c, ma) {
    if (c.p && !/^..(?:CC|TT)/.test(ma)) return 0; var h = [].concat.apply([], d.so).map(loiPhong), k = c.o.join(''), noi = c.o.length > 1 || /[a-z]/.test(k), i, j, t;
    for (i = 0; i < h.length; i++) for (t = '', j = i; j < h.length && t.length < k.length && (j === i || noi); j++) { t += h[j]; if (t === k) return 5; }
    if (c.o.length > 1) return c.o.every(function (w) { return h.indexOf(w) >= 0; }) ? 4 : 0;
    return h.some(function (w) { return (w.indexOf(k) === 0 && /^[a-z]/.test(w.slice(k.length))) || (/^[a-z]\d+$/.test(w) && w.slice(1) === k); }) ? 3 : 0;   // "P1203" ra cả A1203
  }
  /* Mã căn -> mã trên kho, chỉ nhớ ở máy đã đăng nhập để bấm Mở trên kho là đi ngay, khỏi chờ Google vài giây (người dùng báo 27/12). Không cất địa chỉ; hết đăng nhập thì xóa */
  var soKho = { doc: function () { try { return khoaChu() ? JSON.parse(localStorage.getItem('hh_kho') || '{}') : (localStorage.removeItem('hh_kho'), {}); } catch (e) { return {}; } },
    ghi: function (ds, het) { try { if (!khoaChu()) return; var o = het ? {} : soKho.doc(); ds.forEach(function (x) { if (x.src === 'kho' && x.id && x.ma) o[String(x.ma).toUpperCase()] = String(x.id); }); if (het) o.luc = Date.now(); localStorage.setItem('hh_kho', JSON.stringify(o)); } catch (e) { /* không nhớ được thì hỏi Google như cũ */ } } };
  var soDC = { hen: null, ds: null, loi: '' };
  function taiDC() {
    var k = khoaChu(); if (!k || !SITE.sheetUrl) return Promise.resolve(); if (soDC.ds && Date.now() - soDC.luc > 18e4) soDC.hen = null;   // quá 3 phút thì hỏi lại, căn mới đăng cũng tìm ra
    if (!soDC.hen) soDC.hen = fetch(SITE.sheetUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ action: 'mine', q: '', limit: 9999 }, k)) }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) throw new Error(j.hetPhien ? 'Hết phiên đăng nhập, đăng nhập lại ở trang Đăng tin thì mới tìm được theo địa chỉ.' : 'Chưa tra được địa chỉ, thử lại sau.');
      soDC.loi = ''; soDC.luc = Date.now(); soKho.ghi(j.items || [], true); soDC.ds = (j.items || []).map(function (x) { return { ma: String(x.ma || ''), kho: x.src === 'kho' ? String(x.id || '') : '', an: !!x.hidden, d: [x.goc, x.diaChi].filter(Boolean).map(function (v) { var d = docDC(v); d.tu = d.tu.concat(bo(x.d).split('-')); return d; }) }; });
    }).catch(function (e) { soDC.hen = null; soDC.loi = e instanceof TypeError ? 'Mạng đang chậm, chưa tra được địa chỉ.' : e.message; setTimeout(function () { soDC.loi = ''; }, 15000); });
    return soDC.hen;
  }
  // null: không phải tìm địa chỉ. cho: đang hỏi Google. diem: mã trên web -> điểm. an: căn đang ẩn trên web
  function timDC(q, tin) {
    if (!q || !/\d/.test(q) || !SITE.sheetUrl || !khoaChu() || /^\s*[a-z]{4,6}\d{4}\s*$/i.test(q) && !/^\s*(?:phong|canho)/i.test(q)) return null; var h = docDC(q), c = docPhong(q); if (!c && (!h.so.length || (!h.tu.length && !/\d\s*[./]\s*\d/.test(q) && !/^\s*(?:số|so|ngõ|ngo|p)\b/i.test(q)))) return null;
    if (!h.cat && /\d\s*(?:tỷ|ty|tỉ|m2|m²|pn|ngủ|ngu|phòng|phong|tầng|tang)(?![\p{L}\d])|(?:tầng|tang)\s*\d/iu.test(q) && !/\d\s*[./]\s*\d+\S*\s+\p{L}/u.test(q)) return null;
    var im = !!(c && c.im); if (!soDC.ds) return { cho: !soDC.loi, loi: soDC.loi, diem: {}, so: 0, an: [], im: im }; var r = { diem: {}, so: 0, an: [], im: im }, cao = 0;
    var ra = soDC.ds.map(function (x) { var v = c && c.kho ? (x.kho === c.kho ? 5 : 0) : Math.max.apply(null, x.d.map(function (d) { return Math.max(c ? diemPhong(d, c, x.ma) : 0, c && c.p ? 0 : diemDC(d, h)); }).concat(0)); cao = Math.max(cao, v); return [x, v]; }).filter(function (x) { return x[1]; }).filter(function (x) { return x[1] > 1 || cao <= 1; });
    ra.forEach(function (x) { var m = '-' + x[0].ma.toLowerCase() + '-', c = x[0].ma && tin.filter(function (y) { return y.ma === x[0].ma || y.text.indexOf(m) >= 0; })[0]; if (!c) return x[0].an ? r.an.push(x[0].ma) : 0; if (!r.diem[c.ma]) r.so++; r.diem[c.ma] = Math.max(r.diem[c.ma] || 0, x[1]); }); return r;
  }

  /* ---------- số trang: bảng hàng và trang Tìm nhà theo nhu cầu dùng chung ---------- */
  // Dãy số trượt (người dùng dặn 26/12): vuốt trái phải trên dãy số, số nào dừng ở giữa là sang trang đó, không phải bấm. Bấm số vẫn được; bấm giữ ‹ › thì số tự lăn, thả ra là sang trang.
  //   doi(k): đổi sang trang k. Trả về hàm ve(trang, soTr) để vẽ lại. Trượt thì dãy số đứng yên một chỗ trên màn hình để trượt tiếp được
  function dayTrang(nav, doi) {
    var lan = null, tr = 0, n = 0, giua = -1, tay = false, cham = false, hen = 0, giuHen = 0, chanBam = 0, chuot = null;
    var nut = function (v, chu, ten) { return '<button type="button" data-tr="' + v + '" aria-label="' + ten + '">' + chu + '</button>'; };
    var buoc = function () { var b = lan.children; return b.length > 1 ? b[1].offsetLeft - b[0].offsetLeft : 50; };
    var toi = function (k, em) { lan.scrollTo({ left: k * buoc(), behavior: em && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' }); };
    var to = function (k) { if (k === giua) return; if (lan.children[giua]) lan.children[giua].removeAttribute('aria-current'); giua = k; lan.children[k].setAttribute('aria-current', 'page'); $('.tr-dem', nav).textContent = 'Trang ' + (k + 1) + ' / ' + n; };
    var oGiua = function () { return Math.max(0, Math.min(n - 1, Math.round(lan.scrollLeft / buoc()))); };
    var xong = function () {   // số đã đứng yên
      if (cham || chuot || giuHen) return; if (!tay) { if (lan.clientWidth && oGiua() !== tr) toi(tr); return; }
      tay = false; var k = oGiua(); to(k); if (k === tr) return; giuYen(nav, function () { doi(k, nav); });
    };
    var cho = function () { clearTimeout(hen); hen = setTimeout(xong, 170); };
    var dung = function () {
      nav.innerHTML = nut(0, '‹', 'Trang trước') + '<div class="lan-tr">' + Array.from({ length: n }, function (_, i) { return nut(i, i + 1, 'Trang ' + (i + 1)); }).join('') + '</div>' + nut(1, '›', 'Trang sau') + '<small class="tr-dem" aria-hidden="true"></small>';
      lan = $('.lan-tr', nav); giua = -1; lan.addEventListener('scroll', function () { if (tay) to(oGiua()); cho(); }, { passive: true });
      lan.addEventListener('touchstart', function () { tay = cham = true; }, { passive: true }); ['touchend', 'touchcancel'].forEach(function (t) { lan.addEventListener(t, function () { cham = false; cho(); }, { passive: true }); });
      lan.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) tay = true; }, { passive: true });
      lan.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && e.button === 0) chuot = { x: e.clientX, s: lan.scrollLeft, keo: false }; });
      lan.addEventListener('dragstart', function (e) { e.preventDefault(); });
    };
    // bấm giữ ‹ ›
    nav.addEventListener('pointerdown', function (e) {
      var b = e.target.closest('button'); if (!b || b.parentNode !== nav || b.disabled || e.button) return; var h = b === nav.firstChild ? -1 : 1, dem = 0;
      var chay = function () { var k = giua + h; if (k < 0 || k >= n) return; tay = true; to(k); toi(k); giuHen = setTimeout(chay, ++dem > 12 ? 55 : 130); }; clearTimeout(giuHen); giuHen = setTimeout(chay, 380);
    });
    nav.addEventListener('contextmenu', function (e) { if (e.pointerType !== 'mouse') e.preventDefault(); });
    document.addEventListener('pointermove', function (e) { if (!chuot) return; var dx = e.clientX - chuot.x; if (!chuot.keo && Math.abs(dx) < 5) return; if (!chuot.keo) { chuot.keo = tay = true; lan.classList.add('keo'); } lan.scrollLeft = chuot.s - dx; });
    ['pointerup', 'pointercancel'].forEach(function (t) { document.addEventListener(t, function () {
      if (giuHen) { clearTimeout(giuHen); giuHen = 0; if (tay) { chanBam = Date.now() + 350; cho(); } }
      if (chuot) { var k = chuot.keo; chuot = null; if (k) { chanBam = Date.now() + 350; toi(oGiua(), true); lan.classList.remove('keo'); cho(); } }
    }); });
    nav.addEventListener('click', function (e) { if (Date.now() < chanBam) { e.stopImmediatePropagation(); e.preventDefault(); } else tay = false; }, true);
    if (window.ResizeObserver) new ResizeObserver(function () { if (lan && lan.clientWidth && !tay) toi(tr); }).observe(nav);   // vừa hiện ra, xoay máy
    return function (t, soTr) {
      nav.hidden = soTr < 2; if (soTr !== n || !lan) { n = soTr; tr = t; dung(); to(t); toi(t); } else { var xa = Math.abs(oGiua() - t); tr = t; to(t); if (xa) toi(t, xa < 6); }
      var l = nav.firstChild, p = lan.nextSibling; l.dataset.tr = t - 1; l.disabled = t < 1; p.dataset.tr = t + 1; p.disabled = t >= n - 1;
    };
  }
  // 🔒 vuốt ngang KHÔNG sang trang nữa (người dùng dặn 26/12): chuyển trang bằng dãy số trượt, ‹ ›

  /* ---------- Dạng thẻ: vuốt ảnh từng căn ngay trên thẻ, không cần mở bài (người dùng dặn 26/12). Chỉ vuốt trên ảnh, vuốt chỗ khác không có gì xảy ra ---------- */
  /* 🔒 Lướt ảnh tay chéo tới gần 60 độ thì trang đứng yên. CHỈ gắn ở ảnh: chiều 27/12 em gắn cho cả màn hình, ngón cái vuốt lên hơi chéo lúc đầu là danh sách đứng hình, người dùng báo ngay.
     Chỗ chữ, danh sách: để máy tự cuộn (touch-action: pan-y trong styles.css tự bỏ qua cú vuốt ngang), KHÔNG bắt touchmove ở đó.
     iPhone chốt cuộn hay không ngay ở nhịp chạm đầu nên nhịp đầu cũng phải quyết; lỡ giữ nhầm một cú cuộn dọc thì tự cuộn thay */
  function huongTay(dx, dy) { dx = Math.abs(dx); dy = Math.abs(dy); return Math.max(dx, dy) < 8 ? '' : dx > dy * .6 ? 'x' : 'y'; }
  function khoaTrang(o, nhan) {
    var a = null, hg = '', giu = false, yCu = 0, tCu = 0, toc = 0, troi = 0;
    o.addEventListener('touchstart', function (e) { cancelAnimationFrame(troi); var t = e.touches[0]; hg = ''; giu = false; toc = 0; a = e.touches.length === 1 && nhan(t) ? { x: t.clientX, y: t.clientY } : null; }, { passive: true });
    o.addEventListener('touchmove', function (e) {
      if (!a || e.touches.length > 1) { a = null; return; } var t = e.touches[0], dx = Math.abs(t.clientX - a.x), dy = Math.abs(t.clientY - a.y); if (!hg) hg = huongTay(dx, dy);
      if (!e.cancelable || (!giu && (hg === 'y' || (!hg && dx < dy)))) { a = null; return; } e.preventDefault();
      if (hg === 'y') { window.scrollBy(0, yCu - t.clientY); toc = (yCu - t.clientY) / Math.max(1, e.timeStamp - tCu); } else if (!giu) { giu = true; yCu = a.y; tCu = e.timeStamp; return; }
      if (hg === 'y' || !hg) { if (hg) yCu = t.clientY; tCu = e.timeStamp; }
    }, { passive: false });
    o.addEventListener('touchend', function () {
      if (a && hg === 'y' && Math.abs(toc) > .1) { var v = toc, luc = performance.now(), chay = function (n) { var ms = Math.min(40, Math.max(0, n - luc)); luc = n; window.scrollBy(0, v * ms); v *= Math.pow(.997, ms); if (Math.abs(v) > .03) troi = requestAnimationFrame(chay); }; troi = requestAnimationFrame(chay); } a = null;
    }, { passive: true });
  }
  // Mượt (người dùng dặn 26/12): ảnh kế nằm sẵn hai bên từ trước khi chạm; chạm giữa lúc đang trượt thì ảnh dừng ngay dưới tay, không nhảy cóc.
  // Máy tắt hiệu ứng (Windows, iPhone "Giảm chuyển động") VẪN phải trượt nốt theo tay: bỏ đoạn này thì ảnh nhảy cái rụp
  function vuotAnhThe(grid) {
    if (!grid || grid._vuot) return; grid._vuot = true; var beAnh = function (h) { return h.clientWidth < 150; }, nhaCua = function (h) { return h.closest('[data-ma]'); }, tenCua = function (h) { return ($('h3, h4', nhaCua(h)) || {}).textContent || ''; };
    var x0 = null, y0, x = 0, tay = 0, goc = 0, ngang = false, daKeo = false, hop = null, vet = [], w = 0;
    var hopCua = function (e) { var h = !e.target.closest ? null : e.target.closest('.card-img'); return h && $('.tag-so', h) && !h.closest('.xem-bang') ? h : null; };
    var ds = function (h) { var the = nhaCua(h), ma = the && the.dataset.ma, s = soAnh.moi[ma], d = s ? s.split(' ') : null; return d && d.length > 1 ? d : null; };
    var maThe = function (h) { return [(nhaCua(h) || { dataset: {} }).dataset.ma]; };
    var so = function (h) { return +(h.dataset.i || 0); }, vong = function (k, n) { return ((k % n) + n) % n; };
    // h._o = { '-1': ảnh trái, 0: ảnh đang xem, 1: ảnh phải }; -2, 2: ảnh vừa đi qua khi vuốt dồn, trượt xong thì gỡ
    var lop = function (h) { if (h._o) return h._o; var o = document.createElement('span'); o.className = 'o-the'; $$('img, .mh', h).forEach(function (m) { if (m.tagName === 'IMG') { m.decoding = 'sync'; setTimeout(function () { m.decoding = 'async'; }, 300); } o.appendChild(m); }); h.insertBefore(o, h.firstChild); h._o = { 0: o }; return h._o; };
    var bo1 = function (h, b) { var o = lop(h); if (o[b]) o[b].remove(); o[b] = null; };
    var them = function (h, b) {
      var d = ds(h), o = lop(h); if (!d || o[b]) return o[b]; var e = document.createElement('span'); e.className = 'o-the ben'; e.innerHTML = M.lopAnh(d[vong(so(h) + b, d.length)], tenCua(h), beAnh(h));
      e.style.transform = 'translate3d(' + b * 100 + '%,0,0)'; h.insertBefore(e, o[0].nextSibling); $$('img', e).forEach(function (m) { m.decoding = 'async'; if (m.decode) m.decode().catch(function () {}); }); o[b] = e; return e;
    };
    var taiXa = function (h, b) { var d = ds(h); if (!d || d.length < 4) return; var t = document.createElement('template'); t.innerHTML = M.lopAnh(d[vong(so(h) + 2 * b, d.length)], '', beAnh(h)); $$('img', t.content).forEach(function (m) { var i = new Image(); i.referrerPolicy = 'no-referrer'; i.src = m.getAttribute('src'); h._xa = i; }); };   // tải trước thêm một ảnh nữa cho người vuốt nhanh
    var dat = function (h, v, ms) { var o = lop(h); x = v; [-2, -1, 0, 1, 2].forEach(function (b) { if (!o[b]) return; o[b].style.transition = ms ? 'transform ' + ms + 'ms cubic-bezier(.22,.75,.3,1)' : 'none'; o[b].style.transform = 'translate3d(calc(' + b * 100 + '% + ' + v + 'px),0,0)'; }); };
    var dungLai = function (h) { if (!h._troi) return 0; clearTimeout(h._troi); h._troi = 0; var v = $('.o-the:not(.ben)', h).getBoundingClientRect().left - h.getBoundingClientRect().left; dat(h, v); return v; };   // đang trượt dở: đứng yên ngay tại chỗ
    var veCho = function (h, v, ms) { dat(h, v); void h.offsetWidth; dat(h, 0, ms); h._troi = setTimeout(function () { h._troi = 0; bo1(h, 2); bo1(h, -2); dat(h, 0); them(h, 1); them(h, -1); }, ms + 40); };
    var sang = function (h, b, v, ms) {   // ảnh bên thành ảnh đang xem rồi trượt nốt vào chỗ
      var o = lop(h), d = ds(h); if (!d) { veCho(h, v, ms); taiSoAnh(maThe(h)).then(function () { if (ds(h) && h.isConnected && h !== hop) chuyen(h, b); }); return; }   // sổ ảnh chưa về kịp: về xong thì sang ảnh luôn, không bỏ cú lướt đầu (27/12)
      if (!them(h, b)) return veCho(h, v, ms); bo1(h, 2); bo1(h, -2); o[-2 * b] = o[-b]; o[-b] = o[0]; o[0] = o[b]; o[b] = null; o[0].classList.remove('ben'); o[-b].classList.add('ben');
      h.dataset.i = vong(so(h) + b, d.length); $('.tag-so', h).textContent = (so(h) + 1) + '/' + d.length; veCho(h, v + b * w, ms); taiXa(h, b);
    };
    var chuyen = function (h, b) { var di = function () { var v = dungLai(h); w = h.clientWidth; sang(h, b, v, 280); }; if (ds(h)) di(); else taiSoAnh(maThe(h)).then(function () { if (ds(h)) di(); }); };
    var tha = function (huy) {
      var h = hop, keo = ngang; hop = x0 = null; ngang = false; if (h && keo && nhaCua(h)) nhaCua(h).classList.remove('dang-luot'); if (!h || (!keo && !x)) return;
      var v = vet[0], c = vet[vet.length - 1], toc = keo && !huy && v && c[0] > v[0] ? (c[1] - v[1]) / (c[0] - v[0]) : 0, doi = (keo ? tay : x) - goc /* quãng tay thật: sổ ảnh chưa về thì ảnh chỉ nhích 1/4 quãng tay, đừng lấy đó mà bỏ cú lướt (27/12) */, nhanh = Math.abs(toc) > .25 && Math.abs(doi) > 12, du = nhanh || Math.abs(doi) > w * .3, chieu = nhanh ? toc : doi, b = x < 0 ? 1 : -1;
      // vuốt nhanh thì theo chiều tay; vuốt dồn lúc ảnh trước chưa trượt xong vẫn sang thêm một ảnh, còn kéo ngược lại chỗ cũ thì chỉ về chỗ
      if (du && chieu * b > 0 && goc && chieu * goc < 0) b = -b;
      var di = keo && !huy && (du ? chieu * b < 0 : Math.abs(x) > w * .3), con = di ? Math.abs(x + b * w) : Math.abs(x);
      var ms = Math.round(Math.max(160, Math.min(320, con / Math.max(Math.abs(toc), .9) * 1.4)));   // vuốt nhanh thì trượt nhanh, kéo chậm thì về êm
      if (di) sang(h, b, x, ms); else veCho(h, x, ms);
    };
    grid.addEventListener('pointerdown', function (e) {
      daKeo = false; if (!e.isPrimary) { tha(true); return; }
      var h = hopCua(e); if (!h || e.button || e.target.closest('[data-di-the]')) return; if (e.pointerType !== 'mouse' && (e.clientX < 24 || e.clientX > innerWidth - 24)) return;
      hop = h; x0 = e.clientX; y0 = e.clientY; ngang = false; vet = []; w = h.clientWidth; x = goc = dungLai(h); if (ds(h)) { them(h, 1); them(h, -1); taiXa(h, 1); } else taiSoAnh(maThe(h));
    });
    grid.addEventListener('pointermove', function (e) {
      if (x0 == null || !e.isPrimary) return; var dx = e.clientX - x0;
      if (!ngang) { var hg = huongTay(dx, e.clientY - y0); if (!hg) return; if (hg === 'y') { tha(true); return; } ngang = daKeo = true; nhaCua(hop).classList.add('dang-luot'); x0 += Math.max(-8, Math.min(8, dx)); dx = e.clientX - x0; /* máy bận: cả cú lướt chỉ báo 1–2 nhịp, đừng lấy nhịp đầu làm mốc (27/12) */ try { grid.setPointerCapture(e.pointerId); } catch (er) { /* bỏ qua */ } }
      vet.push([e.timeStamp, e.clientX]); if (vet.length > 5) vet.shift(); var v = Math.max(-w, Math.min(w, goc + dx)), co = v ? them(hop, v < 0 ? 1 : -1) : true; tay = v; dat(hop, co ? v : v * .25);
    });
    grid.addEventListener('pointerup', function (e) { if (e.isPrimary) tha(); }); grid.addEventListener('pointercancel', function (e) { if (e.isPrimary) tha(true); });
    grid.addEventListener('dragstart', function (e) { if (hopCua(e)) e.preventDefault(); });
    grid.addEventListener('click', function (e) {
      var d = e.target.closest('[data-di-the]'); if (d) { e.preventDefault(); e.stopPropagation(); return chuyen(d.closest('.card-img'), +d.dataset.diThe); }
      if (daKeo) { daKeo = false; e.preventDefault(); e.stopPropagation(); }
    }, true);
    // chỉ làm lại khi có thẻ mới; ảnh kế vừa dựng thêm thì bỏ qua
    var theoThe = function (viec) { if (window.MutationObserver) new MutationObserver(function (ds3) { if (ds3.some(function (m) { return [].some.call(m.addedNodes, function (n) { return n.nodeType === 1 && (n.classList.contains('card-img') || n.querySelector('.card-img')); }); })) viec(); }).observe(grid, { childList: true, subtree: true }); viec(); };
    theoThe(function () { $$('.card-img', grid).forEach(function (h) { if (h._khoa) return; h._khoa = true; khoaTrang(h, function (t) { return !h.closest('.xem-bang') && t.clientX >= 24 && t.clientX <= innerWidth - 24; }); }); });
    if (!(navigator.connection || {}).saveData && !grid.closest('[data-list]')) setTimeout(function () { taiSoAnh(); }, 1200);   // trang bài, trang nhu cầu: tải sẵn sổ ảnh
    // thẻ hiện ra màn hình thì để sẵn ảnh kế; ra khỏi màn hình thì gỡ hai bên cho nhẹ máy
    if (window.IntersectionObserver) {
      var tietKiem = (navigator.connection || {}).saveData, sanSang = function (h) { clearTimeout(h._cho); h._cho = setTimeout(function () { if (h._thay && !h.closest('.xem-bang') && ds(h)) them(h, 1); }, 80); };
      var io = new IntersectionObserver(function (ds2) { ds2.forEach(function (v) {
        var h = v.target; h._thay = v.isIntersecting && h.isConnected;
        if (!h._thay) { clearTimeout(h._cho); if (h._o && h !== hop && !h._troi) { bo1(h, 1); bo1(h, -1); } return; }
        if (tietKiem || h.closest('.xem-bang')) return; if (ds(h)) sanSang(h); else taiSoAnh(maThe(h)).then(function () { sanSang(h); });
      }); }, { rootMargin: '50% 0px' });
      var nhin = function () { io.disconnect(); $$('.card-img', grid).forEach(function (h) { if ($('.tag-so', h)) io.observe(h); }); };
      theoThe(nhin); var oDs = grid.closest('[data-list]'); if (oDs) new MutationObserver(nhin).observe(oDs, { attributes: true, attributeFilter: ['class'] });
    }
    // máy tính: rê chuột vào ảnh thì hiện nút ‹ ›
    grid.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse') return; var h = hopCua(e); if (!h || $('[data-di-the]', h)) return; if (ds(h)) { them(h, 1); them(h, -1); } else taiSoAnh(maThe(h));
      [[-1, '‹'], [1, '›']].forEach(function (v) { var n = document.createElement('span'); n.className = 'di-the' + (v[0] > 0 ? ' sau' : ''); n.dataset.diThe = v[0]; n.setAttribute('aria-hidden', 'true'); n.textContent = v[1]; h.appendChild(n); });
    });
  }

  /* ---------- danh sách có bộ lọc ---------- */
  var list = $('[data-list]'), main = $('[data-main]');
  if (list) {
    var form = $('form.search', list), grid = $('[data-grid]', list), sortSel = $('[data-sort]', list), oQ = form.elements.q, chonSel = form.elements.chon, oCon = $('[data-loc-con]', list), oTrang = $('[data-so-trang]', list), nutLoc = $('[data-mo-loc]', list);
    var loaiDau = list.getAttribute('data-loai-dau') || '', duongDau = location.pathname, fixedQuan = list.getAttribute('data-fixed-quan'), chung = list.hasAttribute('data-chung'), h1 = $('[data-h1]'), h1Goc = h1 ? h1.textContent : '';
    var dsQuan = $$('option', form.elements.quan).map(function (o) { return o.value; }).filter(Boolean), MOT = 8;   // 8 căn một trang (người dùng chốt 25/12)
    var H1 = { nhapho: 'Nhà phố Hà Nội', chungcu: 'Căn hộ chung cư Hà Nội', tapthe: 'Căn hộ tập thể Hà Nội', 'hang-gap': 'Hàng cần bán gấp' };
    var KIEU = SITE.kieu || [], laKieu = function (v) { return KIEU.some(function (k) { return k[0] === v; }); }, GIA = SITE.gia || { '': [['', 'Mọi mức giá']] };
    // hàng nút dưới bộ lọc, và các lựa chọn ở ô Loại hình: tab nào ra loại của tab đó, "Tất cả" vẫn ở lại tab (người dùng chốt 25/12)
    var TANG = [['t1', 'Tầng 1'], ['t23', 'Tầng 2-3'], ['t45', 'Tầng 4-5']], HT = ['coi', 'goc'];
    var CON = { nhapho: KIEU, chungcu: [['1n', '1PN/Studio'], ['2n', '2PN'], ['3n', '3PN'], ['4n', '4PN+'], ['dup', 'Duplex/<wbr>Penthouse']], tapthe: [['t1', 'Tầng 1'], TANG[1], TANG[2], ['coi', 'Đã cơi nới'], ['goc', 'Nguyên bản']] };
    var CHON = { '': [['nhapho', 'Nhà phố'], ['chungcu', 'Chung cư'], ['tapthe', 'Tập thể']], nhapho: KIEU, chungcu: [['1n', '1PN/Studio'], ['2n', '2PN'], ['3n', '3PN'], ['4n', '4PN+'], ['dup', 'Duplex/Penthouse']], tapthe: TANG };
    var GOI_Y = innerWidth > 960 ? { nhapho: 'Tên phố, ngõ, quận, loại hình', chungcu: 'Tên dự án, tòa nhà, quận', tapthe: 'Tên phố, quận, tầng' } : { nhapho: 'VD: mặt phố Đống Đa', chungcu: 'VD: Vinhomes Skylake', tapthe: 'VD: Thái Thịnh tầng 1' };

    // ⭐ Cho mượt (26/12): trang chỉ giữ 8 căn đang xem. Cả kho là sổ số liệu gọn so-kho.js; căn nào sắp hiện mới tải thẻ theo ngăn (taiThe), dựng thành thẻ (theCua), dựng rồi thì nhớ lại (27/12)
    var GIAI = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }, dauThe = function (h) { var d = {}, m, re = / data-([a-z0-9-]+)="([^"]*)"/g, s = h.slice(0, h.indexOf('>')); while ((m = re.exec(s))) d[m[1].replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); })] = m[2].replace(/&(amp|lt|gt|quot|#39);/g, function (_, k) { return GIAI[k]; }); return d; };
    var theCua = function (x) { if (!x.c) { if (!x.html) return null; var o = document.createElement('div'); o.innerHTML = x.html; x.c = o.firstElementChild; o.removeChild(x.c); } if (!x.net && list && !list.classList.contains('xem-bang')) { x.net = true; netAnh(x.c); } return x.c; };
    // mỗi thẻ đọc một lần rồi nhớ, lọc 600 căn không phải hỏi lại trang
    var doc = function (h) { var d = dauThe(h); return { c: null, html: h, d: d, ma: d.ma, cat: d.cat, kieu: d.kieuNha, phu: d.kieuPhu || '', gap: d.gap === '1', ts: +d.ts || 0, con: ' ' + (d.con || '') + ' ', gia: d.gia === '' ? null : +d.gia, dt: +d.dt || 0, quan: d.quan, ngay: d.ngay || '', ten: d.pho || '', pho: bo(d.pho), text: '-' + d.text + '-' }; };
    // một dòng của sổ kho: xem build.js. Chữ để tìm (text) chỉ có khi khách gõ, napTen điền vào
    var KHO = window.SO_KHO, docDong = function (r, i) { var T = KHO.tu, pho = T.pho[r[10]]; return { c: null, html: '', ngan: Math.floor((KHO.dong.length - 1 - i) / KHO.ngan), d: { h: r[11] }, ma: r[0], cat: T.cat[r[1]], kieu: T.kieu[r[2]], phu: T.kieu[r[3]], gap: !!r[4], ts: r[4], con: ' ' + T.con[r[5]] + ' ', gia: r[6] === '' ? null : r[6], dt: r[7], quan: T.quan[r[8]], ngay: r[9], ten: pho, pho: bo(pho), text: '' }; };
    var tin = KHO ? KHO.dong.map(docDong) : $$('.card', grid).map(function (c) { return doc(c.outerHTML); }); if (fixedQuan) tin = tin.filter(function (x) { return x.quan === fixedQuan; });
    var dauGoc = {}; tin.forEach(function (x) { dauGoc[x.ma] = x.d.h; });
    var napTen = function () { if (chuTen) tin.forEach(function (x) { if (!x.text || (x.tam && chuTen[x.ma])) x.tam = !chuTen[x.ma], x.text = chuTen[x.ma] || '-' + x.pho + '-' + x.quan + '-' + x.ma.toLowerCase() + '-'; }); };
    // tải thẻ của các căn sắp hiện. Web vừa dựng lại nên ngăn có thể xê dịch: tìm thêm ở hai ngăn bên cạnh, vẫn không có thì căn đó đã gỡ
    var nganThe = {}, taiNgan = function (n) {
      if (!KHO || n < 0 || n >= KHO.lo.length) return Promise.resolve({}); if (nganThe[n]) return nganThe[n];
      return (nganThe[n] = fetch(SITE.base + 'the/' + n + '.json?v=' + KHO.lo[n]).then(function (r) { if (r.status === 404) return {}; if (!r.ok) throw r.status; return r.json(); }).catch(function (e) { delete nganThe[n]; throw e; }));
    };
    var taiThe = function (ds) {
      var thieu = function () { return ds.filter(function (x) { return !x.c && !x.html && !x.mat; }); };
      var nhan = function (o) { thieu().forEach(function (x) { var v = o[x.ma]; if (!v) return; x.html = v[0]; if (soAnh.moi[x.ma] == null) soAnh.moi[x.ma] = v[1]; }); };
      var dot = function (lech) { var k = {}; thieu().forEach(function (x) { lech.forEach(function (l) { k[x.ngan + l] = 1; }); }); return Promise.all(Object.keys(k).map(function (n) { return taiNgan(+n).then(nhan); })); };
      return dot([0]).then(function () { return thieu().length ? dot([-1, 1]) : 0; }).then(function () { thieu().forEach(function (x) { x.mat = true; }); });
    };
    { var san = {}; $$('.card', grid).forEach(function (c) { san[c.dataset.ma] = c; }); tin.forEach(function (x) { if (san[x.ma]) x.c = san[x.ma]; }); }
    // đang lọc gì: loai = nhapho, chungcu, tapthe, hang-gap hoặc một loại nhà phố; con = số phòng / tầng; ht = cơi nới / nguyên bản (đi kèm được với tầng); pho = tên chọn trong danh sách
    var L = {}, chu = false, trang = 0, soTr = 1;
    var tenPho = function (s) { var t = tin.filter(function (x) { return x.pho === s; })[0]; return t ? t.ten : ''; };
    var docLink = function () {
      var p = new URLSearchParams(location.search), g = function (k) { return p.get(k) || ''; };
      L = { loai: g('loai') || loaiDau, con: g('con').replace(/^([12])n[tc]$/, '$1n'), ht: g('ht'), pho: g('pho'), gia: g('gia') }; if (HT.indexOf(L.con) >= 0) { L.ht = L.con; L.con = ''; }
      oQ.value = L.pho ? tenPho(L.pho) : g('q'); if (L.pho && !oQ.value) { oQ.value = L.pho.replace(/-/g, ' '); L.pho = ''; }
      ['tu', 'den'].forEach(function (k) { form.elements[k].value = g(k); }); form.elements.quan.value = fixedQuan || g('quan'); sortSel.value = g('sort') || 'moi'; if (!sortSel.value) sortSel.value = 'moi';
      chu = chung && !['q', 'quan', 'loai', 'pho', 'gia', 'tu', 'den', 'con', 'ht', 'sort'].some(g) && location.pathname === SITE.base;   // khách từ Facebook, Zalo, Google vào có đuôi fbclid, utm…: vẫn là Trang chủ
      trang = (history.state || {}).trang || 0;
    };
    var mang = function (m, o) { return m.some(function (x) { return x[0] === o; }); };
    var chuGia = function (muc, tu, den) { if (tu != null || den != null) { var s = function (v) { return String(v).replace('.', ','); }; return tu != null && den != null ? 'Từ ' + s(tu) + ' đến ' + s(den) + ' tỷ' : tu != null ? 'Từ ' + s(tu) + ' tỷ' : 'Đến ' + s(den) + ' tỷ'; } return (GIA[muc] || GIA['']).filter(function (x) { return x[0] === L.gia; })[0][1]; };
    var daVe = {}, veHtml = function (o, k, h) { if (daVe[k] !== h) { daVe[k] = h; o.innerHTML = h; } };   // chữ không đổi thì không vẽ lại
    var nut = function (t, v, ten, dang, them) { return '<button type="button" ' + t + '="' + v + '" aria-pressed="' + !!dang + '">' + ten + (them == null ? '' : ' <i>' + them + '</i>') + '</button>'; };

    var veDay = dayTrang(oTrang, function (k, giu) { doiTrang(k, giu); }), veTrang = function () { veDay(trang, soTr); };
    // bày đúng 8 căn của trang đang xem: chỉ đụng tới các căn đổi chỗ, không lọc lại cả danh sách
    var raDs = [], luotBay = 0, neoTr = null, oCham = null, daBay = Promise.resolve(), bay = function () {
      var luot = ++luotBay, can = raDs.slice(trang * MOT, (trang + 1) * MOT), hien = can.map(theCua), dau = grid.firstElementChild, sau;
      if (hien.some(function (c) { return !c; })) {   // thẻ chưa về: giữ nguyên căn đang hiện, làm mờ nhẹ, về là thay ngay
        list.classList.add('cho-the'); veTrang();
        daBay = taiThe(can).then(function () {
          if (luot !== luotBay) return daBay; if (can.some(function (x) { return x.mat; })) { tin = tin.filter(function (x) { return !x.mat; }); apply(); } else if (neoTr) giuYen(neoTr, bay); else bay(); return daBay;
        }, function () {
          if (luot !== luotBay) return daBay; list.classList.remove('cho-the');
          if (!oCham) { oCham = document.createElement('p'); oCham.className = 'tim-bao'; oCham.setAttribute('role', 'status'); oCham.innerHTML = 'Mạng đang chậm, chưa tải được các căn này. <button class="btn btn-primary" type="button">Tải lại</button>'; $('button', oCham).addEventListener('click', function () { bay(); }); grid.parentNode.insertBefore(oCham, grid); } oCham.hidden = false;
        });
        return;
      }
      list.classList.remove('cho-the'); if (oCham) oCham.hidden = true;
      hien.forEach(function (c) { c.hidden = false; if (c === dau) dau = dau.nextElementSibling; else grid.insertBefore(c, dau); });
      while (dau) { sau = dau.nextElementSibling; grid.removeChild(dau); dau = sau; }
      veTrang(); sanKe(); daBay = Promise.resolve();
    };
    // tải sẵn ảnh trang sau lúc máy rảnh, bấm số là hiện ngay
    var henKe = 0, sanKe = function () { clearTimeout(henKe); henKe = setTimeout(function () { var ke = raDs.slice((trang + 1) * MOT, (trang + 2) * MOT); taiThe(ke).then(function () { if (matchMedia('(any-pointer: coarse)').matches) ke.forEach(function (x) { var c = theCua(x); if (c) $$('img[loading=lazy]', c).forEach(function (m) { m.loading = 'eager'; }); }); }, function () { /* lúc bấm sang trang thì tải */ }); }, document.readyState === 'complete' ? 200 : 1500); };

    var oBao = null, apply = function () {
      if (!L.pho && oQ.value.trim() && !chuTen) { var goLuc = oQ.value; list.classList.add('cho-the'); daBay = taiTen().then(function () { if (oQ.value === goLuc) { apply(); return daBay; } }); return; }
      napTen(); var khoa = chonNac(hieu(L.pho ? '' : oQ.value, dsQuan), tin), doiChu = !chuBai && khoa.muc_.some(function (n) { return n > 1; }), quan = form.elements.quan.value;
      // gõ loại khác với tab đang mở thì chuyển sang đúng tab
      var mucKhoa = khoa.kieu ? 'nhapho' : khoa.muc; if (mucKhoa && L.loai && (mucCua(L.loai) !== mucKhoa || (khoa.kieu && L.loai !== khoa.kieu && L.loai !== 'nhapho'))) { L.loai = mucKhoa; L.con = L.ht = ''; }
      var muc = mucCua(L.loai);
      if (!(muc === 'chungcu' && mang(CON.chungcu, L.con)) && !(muc === 'tapthe' && mang(TANG, L.con))) L.con = ''; if (muc !== 'tapthe' || HT.indexOf(L.ht) < 0) L.ht = '';
      if (!mang(GIA[muc] || GIA[''], L.gia)) L.gia = '';
      // gõ giá từ … đến … thì dùng 2 ô đó, tính cả 2 đầu
      var so = function (k) { var v = form.elements[k].value.trim().replace(',', '.'); return v === '' ? null : /^\d+(\.\d+)?$/.test(v) ? +v : NaN; }, tu = so('tu'), den = so('den'), go = tu != null || den != null;
      var loi = tu !== tu || den !== den ? 'Giá chỉ gõ số, ví dụ 5 hoặc 7,5' : tu != null && den != null && tu > den ? 'Giá từ đang lớn hơn giá đến' : '', oLoi = $('.loi-gia', form); oLoi.hidden = !loi; oLoi.textContent = loi; if (loi) { go = false; tu = den = null; }
      if (go) L.gia = ''; var g = L.gia.split('-'), gMin = go ? tu : g[0] ? +g[0] : null, gMax = go ? den : g[1] ? +g[1] : null;
      var dem = {}, tong = 0, ra = tin.filter(function (x) {
        if (!khopKhoa(x, khoa) || (L.pho && x.pho !== L.pho) || (quan && x.quan !== quan) || (gMin != null && !(x.gia != null && x.gia >= gMin)) || (gMax != null && !(x.gia != null && (go ? x.gia <= gMax : x.gia < gMax)))) return false;
        var co = function (v) { return x.con.indexOf(' ' + v + ' ') >= 0; };
        if (muc && x.cat === muc) { tong++; if (muc === 'nhapho') { dem[x.kieu] = (dem[x.kieu] || 0) + 1; if (x.phu) dem[x.phu] = (dem[x.phu] || 0) + 1; } else x.con.trim().split(' ').forEach(function (v) { if (HT.indexOf(v) >= 0 ? !L.con || co(L.con) : !L.ht || co(L.ht)) dem[v] = (dem[v] || 0) + 1; }); }
        return (!L.loai || x.cat === L.loai || x.kieu === L.loai || (x.phu && x.phu === L.loai) || (L.loai === 'hang-gap' && x.gap)) && (!L.con || co(L.con)) && (!L.ht || co(L.ht));
      });
      if (doiChu) taiChu().then(locMoi);
      // mục đang mở chưa có mà mục khác có: bày luôn các căn đó, nói rõ, đừng để trống (27/12)
      var goChu = !L.pho && oQ.value.trim(), khacMuc = false; if (!ra.length && !doiChu && goChu && L.loai) { ra = tin.filter(function (x) { return khopKhoa(x, khoa) && (!quan || x.quan === quan); }); khacMuc = ra.length > 0; }
      // 🔒 địa chỉ thật: đúng nhà nào ra nhà đó, ở mục nào cũng ra
      var dc = L.pho ? null : timDC(oQ.value, tin); if (dc && dc.cho) taiDC().then(function () { if (timDC(oQ.value, tin)) apply(); });
      if (dc && dc.so) { var cu = dc.im && !khacMuc ? ra : []; ra = tin.filter(function (x) { return dc.diem[x.ma] || cu.indexOf(x) >= 0; }); khacMuc = false; } if (dc && dc.im && !dc.so && !dc.an.length && !dc.cho && !dc.loi && ra.length) dc = null; if (dc && dc.cho && !ra.length) doiChu = true;
      if (!oBao) { oBao = document.createElement('p'); oBao.className = 'tim-bao'; oBao.setAttribute('role', 'status'); grid.parentNode.insertBefore(oBao, grid); }
      oBao.hidden = !khacMuc; oBao.textContent = khacMuc ? 'Mục này chưa có căn hợp với “' + goChu + '”. Đây là ' + ra.length + ' căn ở mục khác.' : '';
      if (dc) { oBao.hidden = false; oBao.textContent = dc.cho ? '🔒 Đang tra địa chỉ trên kho…' : dc.loi ? '🔒 ' + dc.loi : dc.so ? '🔒 Đúng địa chỉ: ' + dc.so + ' căn đang có trên web.' : dc.an.length ? '🔒 Nhà này đã đăng nhưng đang ẩn: ' + dc.an.join(', ') + '.' : '🔒 Chưa có bài nào của địa chỉ này trên web.' + (ra.length ? ' Dưới đây là căn có chữ gần giống.' : ''); }
      var p = new URLSearchParams(), dat = function (k, v) { if (v) p.set(k, v); };
      if (!L.pho) dat('q', dc ? Object.keys(dc.diem)[0] || '' : oQ.value); if (!fixedQuan) dat('quan', quan); dat('loai', L.loai); dat('pho', L.pho); dat('gia', L.gia); dat('tu', form.elements.tu.value.trim()); dat('den', form.elements.den.value.trim()); dat('con', L.con); dat('ht', L.ht); if (sortSel.value !== 'moi') p.set('sort', sortSel.value);
      var ghim = !chu || p.toString(), s = sortSel.value, n = ra.length;   // tin nổi bật lên đầu mỗi tab, không hết hạn
      // Trang chủ (người dùng chốt 26/12): tin nổi bật đứng đầu 3 ngày kể từ lúc đăng, tối đa 3 căn, rồi về xếp theo ngày. build.js (ghimChu) xếp y như vậy
      var dau3 = ghim ? [] : ra.filter(function (x) { return x.gap && Date.now() - x.ts < 3 * 864e5; }).sort(function (a, b) { return b.ts - a.ts; }).slice(0, 3), cho = function (x) { var i = dau3.indexOf(x); return i < 0 ? 3 : i; };
      ra.sort(function (a, b) { if (dc && dc.so) { var hon = dc.diem[b.ma] - dc.diem[a.ma]; if (hon) return hon; }
        if (s === 'gia-tang') return (a.gia == null ? 1e9 : a.gia) - (b.gia == null ? 1e9 : b.gia);
        if (s === 'gia-giam') return (b.gia == null ? -1 : b.gia) - (a.gia == null ? -1 : a.gia);
        if (s === 'dt-giam') return b.dt - a.dt;
        if (s === 'dt-tang') return (a.dt || 1e9) - (b.dt || 1e9);
        if (s === 'ten') return !a.ten - !b.ten || a.ten.localeCompare(b.ten, 'vi', { numeric: true });
        if (s === 'm2-tang' || s === 'm2-giam') { var ma = a.gia && a.dt ? a.gia / a.dt : 0, mb = b.gia && b.dt ? b.gia / b.dt : 0; return !ma - !mb || (s === 'm2-tang' ? ma - mb : mb - ma); }
        return (ghim ? b.gap - a.gap : cho(a) - cho(b)) || (b.ngay < a.ngay ? -1 : b.ngay > a.ngay ? 1 : 0);
      });
      soTr = Math.max(1, Math.ceil(n / MOT)); trang = Math.min(trang, soTr - 1); raDs = ra; bay(); list.classList.add('san'); main.classList.remove('cho-loc'); list.classList.toggle('o-dat', L.loai === 'dat-c4');
      // hàng nút + các ô trong bộ lọc theo tab
      oCon.hidden = !CON[muc]; var dang = function (v) { return muc === 'nhapho' ? L.loai === v : HT.indexOf(v) >= 0 ? L.ht === v : L.con === v || (muc === 'chungcu' && /^[12]n[tc]$/.test(L.con) && L.con.slice(0, 2) === v); };
      if (CON[muc]) veHtml(oCon, 'con', nut('data-con', '', 'Tất cả', !L.con && !L.ht && L.loai === muc, tong) + CON[muc].map(function (x) { return nut('data-con', x[0], x[1], dang(x[0]), dem[x[0]] || 0); }).join(''));
      var oKhung = $('[data-khung-loai]', form), ds = CHON[muc] || [], coKieu = muc === 'nhapho' ? (L.loai === 'nhapho' ? '' : L.loai) : L.con;
      oKhung.hidden = L.loai === 'hang-gap' || !ds.length; veHtml(chonSel, 'chon', '<option value="">Tất cả</option>' + ds.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('') + (muc === 'chungcu' && /^[12]n$/.test(L.con) ? '<option value="' + L.con + '">' + L.con[0] + 'N và ' + L.con[0] + 'N+</option>' : '')); chonSel.value = coKieu;
      $('[data-ht]', form).hidden = muc !== 'tapthe'; $$('[data-ht] input', form).forEach(function (o) { o.checked = o.value === L.ht; });
      veHtml($('[data-gia-muc]', form), 'gia', (GIA[muc] || GIA['']).map(function (x) { return nut('data-gia', x[0], x[1], !go && x[0] === L.gia); }).join('')); $('[data-gia-mo]', form).textContent = chuGia(muc, tu, den);
      oQ.placeholder = GOI_Y[muc] || 'VD: mặt phố Đống Đa'; $$('[data-o-tim]').forEach(nutXoa);
      $$('[data-xep]', list).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.xep === s)); });
      $$('.o-xep', list).forEach(function (o) { var c = s !== 'moi' && $('[data-xep="' + s + '"]', o); o.dataset.chieu = !c ? '' : /giam$/.test(s) ? 'giam' : 'tang'; });
      $('[data-empty]', list).hidden = n > 0 || doiChu; if (!n && fixedQuan && goChu) { var oRong = $('[data-empty]', list), aHN = $('.ca-hn', oRong); if (!aHN) { aHN = document.createElement('a'); aHN.className = 'ca-hn'; oRong.appendChild(document.createTextNode(' ')); oRong.appendChild(aHN); } aHN.href = SITE.base + 'nha-dat/?q=' + encodeURIComponent(goChu); aHN.textContent = 'Tìm “' + goChu + '” trên cả Hà Nội'; }
      $$('.nav [data-muc]').forEach(function (m) { var dung = !fixedQuan && (m.dataset.muc ? (muc || L.loai) === m.dataset.muc : !L.loai); if (dung) { m.setAttribute('aria-current', 'page'); giuaMuc(); } else m.removeAttribute('aria-current'); });   // mục đang xem
      if (h1 && !fixedQuan) { var ten = H1[L.loai] || (muc === 'nhapho' ? (KIEU.filter(function (k) { return k[0] === L.loai; })[0] || ['', 'Nhà phố'])[1] + ' Hà Nội' : quan ? 'Nhà đất Hà Nội' : h1Goc); if (quan) { var tq = form.elements.quan.selectedOptions[0].text; ten = / Hà Nội$/.test(ten) ? ten.replace(/Hà Nội$/, tq) : ten + ' ' + tq; } if (h1.textContent !== ten) h1.textContent = ten; if (chung) document.title = (chu ? SITE.cfg.name + ' – Mua bán nhà đất Hà Nội' : ten + ' | ' + SITE.cfg.name); }
      if (chung) { main.classList.toggle('o-chu', chu); main.classList.toggle('o-ds', !chu); $('.nav').classList.toggle('nav-chu', chu); if (chu) list.setAttribute('data-trang-chu', ''); else list.removeAttribute('data-trang-chu'); }
      // Trang chủ mà đang lọc thì link là trang danh sách: tải lại, gửi link đi vẫn ra đúng kết quả
      var link = loaiDau && p.toString() === 'loai=' + loaiDau ? duongDau : (fixedQuan ? location.pathname : p.toString() ? SITE.base + 'nha-dat/' : SITE.base) + (p.toString() ? '?' + p : '');
      if (link !== location.pathname + location.search || ((history.state || {}).trang || 0) !== trang) try { history.replaceState(Object.assign({}, history.state, { trang: trang }), '', link); } catch (e) { /* iPhone chặn khi đổi link quá 100 lần trong 30 giây */ }
    };

    // bảng mở ra luôn thấy đủ (người dùng báo 25/12): dưới ô đủ chỗ thì mở xuống, không thì mở lên; cả hai đều chật thì cuộn trang, chật nữa thì cuộn trong bảng
    var datBang = function (n, b) {
      b.classList.remove('len'); b.style.maxHeight = ''; var can = b.offsetHeight + 12, cho = function () { var r = n.getBoundingClientRect(), t = $('.top').getBoundingClientRect(), k = window.visualViewport; return [(k ? k.height : innerHeight) - r.bottom, r.top - Math.max(0, t.bottom)]; }, c = cho();
      if (c[0] < can && c[1] < can) { window.scrollBy(0, Math.min(can - c[0], Math.max(0, c[1]))); c = cho(); }
      var to = Math.max(c[0], c[1]); b.classList.toggle('len', c[0] < can && c[1] > c[0]); if (to < can) b.style.maxHeight = Math.max(140, to - 12) + 'px';
    };
    /* ô tìm: danh sách tên phố, tên tòa xếp theo chữ cái; chọn là ra đúng phố, tòa đó; ✕ xoá nhanh */
    var nutXoa = function (o) { $('[data-tim-xoa]', o).hidden = !$('input', o).value; };
    var dongTim = function () { $$('[data-tim-ds]').forEach(function (d) { d.hidden = true; }); $$('[data-o-tim] input').forEach(function (i) { i.setAttribute('aria-expanded', 'false'); }); };
    var soVi = new Intl.Collator('vi', { numeric: true });   // tạo một lần: gọi localeCompare từng cặp làm điện thoại khựng khi mở danh sách phố
    var moTim = function (o, loc) {
      var d = $('[data-tim-ds]', o), i = $('input', o), muc = form.contains(o) ? mucCua(L.loai) : '', gap = form.contains(o) && L.loai === 'hang-gap', dem = {}, ten = {}, go = loc ? bo(i.value).split('-').filter(Boolean) : [];
      tin.forEach(function (x) { if (x.pho && (!muc || x.cat === muc) && (!gap || x.gap)) { dem[x.pho] = (dem[x.pho] || 0) + 1; ten[x.pho] = x.ten; } });
      var ks = Object.keys(ten).filter(function (k) { return go.every(function (w) { return ('-' + k).indexOf('-' + w) >= 0; }); }).sort(function (a, b) { return soVi.compare(ten[a], ten[b]); });
      if (loc && (!go.length || !ks.length)) return dongTim();
      dongTim(); d.textContent = ''; ks.forEach(function (k) { var b = document.createElement('button'), n = document.createElement('i'); b.type = 'button'; b.dataset.pho = k; b.textContent = ten[k]; n.textContent = dem[k] + ' căn'; b.appendChild(n); d.appendChild(b); });
      if (!ks.length) d.innerHTML = '<p>Chưa có căn nào.</p>'; d.scrollTop = 0; d.hidden = false; i.setAttribute('aria-expanded', 'true'); if (!loc) datBang(i, d);
    };
    $$('[data-o-tim]').forEach(function (o) {
      var i = $('input', o), trong = form.contains(o);
      o.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.hasAttribute('data-tim-mo')) return $('[data-tim-ds]', o).hidden ? moTim(o) : dongTim();
        if (b.hasAttribute('data-tim-xoa')) { i.value = ''; dongTim(); if (trong) { L.pho = ''; locMoi(); } nutXoa(o); return i.focus(); }
        dongTim(); if (!trong) { i.value = ''; nutXoa(o); return di(SITE.base + 'nha-dat/?pho=' + b.dataset.pho); }
        L.pho = b.dataset.pho; i.value = tenPho(L.pho); locMoi();
      });
      i.addEventListener('focus', function () { taiTen(); if (tin.length < 3000) taiChu(); taiDC(); }); i.addEventListener('input', function () { nutXoa(o); moTim(o, true); if (trong) { L.pho = ''; locMoi(); } });
      o.addEventListener('keydown', function (e) {
        var d = $('[data-tim-ds]', o), ds = $$('button', d), k = ds.indexOf(document.activeElement);
        if (e.key === 'Escape' && !d.hidden) { e.stopPropagation(); dongTim(); i.focus(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); if (d.hidden) moTim(o, !!i.value); ds = $$('button', d); if (ds[k + 1]) ds[k + 1].focus(); }
        else if (e.key === 'ArrowUp' && k >= 0) { e.preventDefault(); (ds[k - 1] || i).focus(); }
      });
    });
    document.addEventListener('pointerdown', function (e) { if (!e.target.closest('[data-o-tim]')) dongTim(); });

    /* chuyển tab tại chỗ, không tải lại trang */
    var di = function (link) {
      if (!chung) { location.href = link; return; }
      try { history.replaceState(Object.assign({}, history.state, { y: window.scrollY }), ''); } catch (e) { /* bỏ qua */ }
      history.pushState({ trang: 0 }, '', link); moLoc(false); moGia(false); dongTim(); docLink(); apply(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); veDau();
    };
    document.addEventListener('click', function (e) {
      var a = chung && e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin || a.hash) return;
      if (a.pathname !== SITE.base + 'nha-dat/' && !(a.pathname === SITE.base && !a.search)) return; e.preventDefault(); di(a.pathname + a.search);
    });
    addEventListener('popstate', function () { if (!chung) return; var y = (history.state || {}).y || 0; docLink(); apply(); giuCho({ y: y }); var l2 = luotVe; daBay.then(function () { if (l2 === luotVe) giuCho({ y: y }); }); });
    var timChu = $('.tim-gon'); if (timChu) timChu.addEventListener('submit', function (e) { e.preventDefault(); var i = $('input', timChu), v = i.value.trim(); dongTim(); if (!v) return; i.value = ''; nutXoa($('[data-o-tim]', timChu)); di(SITE.base + 'nha-dat/?q=' + encodeURIComponent(v)); });

    // điện thoại: bộ lọc gập lại để khách thấy nhà ngay, bấm nút mới mở
    var moLoc = function (mo) { list.classList.toggle('mo-loc', mo); nutLoc.setAttribute('aria-expanded', String(mo)); };
    var moGia = function (mo) { var b = $('[data-gia-bang]', form), n = $('[data-gia-mo]', form); b.hidden = !mo; n.setAttribute('aria-expanded', String(mo)); if (mo) datBang(n, b); };
    document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.fld-gia') && !$('[data-gia-bang]', form).hidden) moGia(false); });
    form.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('[data-gia-bang]', form).hidden) { e.stopPropagation(); moGia(false); $('[data-gia-mo]', form).focus(); } });
    nutLoc.addEventListener('click', function () { moLoc(!list.classList.contains('mo-loc')); });
    var locMoi = function () { trang = 0; apply(); };
    oCon.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var v = b.dataset.con, muc = mucCua(L.loai);
      if (!v) { L.loai = muc; L.con = L.ht = ''; } else if (muc === 'nhapho') L.loai = v; else if (HT.indexOf(v) >= 0) L.ht = L.ht === v ? '' : v; else L.con = L.con === v && muc === 'tapthe' ? '' : v;
      locMoi(); var m = $('button[data-con="' + v + '"]', oCon); if (m) m.focus({ preventScroll: true });
    });
    /* sang trang: bấm số, ‹ › hoặc vuốt trái phải ngay trên danh sách (người dùng nhờ 25/12) */
    var duoiDau = function (o) { return o.getBoundingClientRect().top - $('.top').getBoundingClientRect().bottom; };
    var doiTrang = function (t, giu) { trang = t; neoTr = giu || null; /* đang trượt dãy số: thẻ về muộn thì dãy số vẫn đứng yên một chỗ (27/12) */ bay(); try { history.replaceState(Object.assign({}, history.state, { trang: t }), ''); } catch (e) { /* bỏ qua */ } };
    vuotAnhThe(grid);
    // 🏷 mục Đất/C4: bấm nhãn "Nhà riêng" thì sang mục Nhà riêng, tới đúng căn này (người dùng dặn 27/12). Nút Quay lại về chỗ cũ
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sang]'); if (!b) return; e.preventDefault(); e.stopPropagation(); var ma = b.closest('[data-ma]').dataset.ma, kieu = b.dataset.sang;
      try { history.replaceState(Object.assign({}, history.state, { y: window.scrollY }), ''); history.pushState({ trang: 0 }, ''); } catch (x) { /* bỏ qua */ }
      L.loai = kieu; locMoi(); if (L.loai !== kieu) { oQ.value = ''; L.loai = kieu; locMoi(); }
      var i = raDs.map(function (x) { return x.ma; }).indexOf(ma); if (i < 0) return; if (i >= MOT) doiTrang(Math.floor(i / MOT));
      daBay.then(function () { var c = raDs[i] && theCua(raDs[i]); if (!c || !c.isConnected) return; c.classList.add('vua-sang'); setTimeout(function () { c.classList.remove('vua-sang'); }, 2600);
      var toi = function () { window.scrollTo(0, Math.max(0, window.scrollY + c.getBoundingClientRect().top - (innerHeight - c.offsetHeight) / 2)); }; toi(); requestAnimationFrame(toi); var a = $('h3 a', c); if (a) a.focus({ preventScroll: true }); });
    });
    oTrang.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tr]'); if (!b) return; doiTrang(+b.dataset.tr); var tren = duoiDau($('.thanh-ds', list)) - 12; if (tren < 0) window.scrollBy(0, tren);
      var m = $('[aria-current]', oTrang); if (m) m.focus({ preventScroll: true });
    });
    // nút Sắp xếp: mở bảng chọn cách sắp xếp
    var moXep = function (o) { $$('.o-xep', list).forEach(function (x) { var mo = x === o; $('.xep-ds', x).hidden = !mo; $('[data-xep-mo]', x).setAttribute('aria-expanded', String(mo)); if (mo) $('.xep-ds', x).scrollIntoView({ block: 'nearest' }); }); };
    $$('.o-xep', list).forEach(function (o) {
      o.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.hasAttribute('data-xep-mo')) return moXep($('.xep-ds', o).hidden ? o : null);
        sortSel.value = b.dataset.xep; moXep(null); locMoi(); $('[data-xep-mo]', o).focus({ preventScroll: true });
      });
      o.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('.xep-ds', o).hidden) { moXep(null); $('[data-xep-mo]', o).focus(); } });
    });
    document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.o-xep')) moXep(null); });
    // trang riêng của 1 quận: đổi sang quận khác thì mở danh sách quận đó, giữ các ô đang lọc và để nguyên bộ lọc cho khách bấm tiếp (người dùng nhờ 25/12)
    if (fixedQuan) form.elements.quan.addEventListener('change', function (e) {
      e.stopPropagation(); var p = new URLSearchParams(location.search), q = e.target.value; e.target.value = fixedQuan; if (q === fixedQuan) return; if (q) p.set('quan', q);
      try { sessionStorage.setItem('mo-loc', '1'); } catch (x) { /* không nhớ được thì bộ lọc gập lại */ } location.href = SITE.base + 'nha-dat/' + (p.toString() ? '?' + p : '');
    });
    try { if (sessionStorage.getItem('mo-loc')) { sessionStorage.removeItem('mo-loc'); moLoc(true); } } catch (x) { /* bỏ qua */ }
    form.addEventListener('submit', function (e) { e.preventDefault(); dongTim(); moGia(false); locMoi(); moLoc(false); });
    form.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gia-mo], [data-gia]'); if (!b) return; if (b.hasAttribute('data-gia-mo')) return moGia($('[data-gia-bang]', form).hidden);
      L.gia = b.dataset.gia; form.elements.tu.value = form.elements.den.value = ''; moGia(false); locMoi();   // chọn mức có sẵn thì bỏ giá gõ tay
    });
    form.addEventListener('input', function (e) { if (/^(tu|den)$/.test(e.target.name)) locMoi(); });
    form.addEventListener('change', function (e) {
      var o = e.target, muc = mucCua(L.loai); if (/^(q|tu|den)$/.test(o.name)) return;
      if (o === chonSel) { if (!muc || muc === 'nhapho') L.loai = o.value || muc; else L.con = o.value; } else if (o.type === 'checkbox') L.ht = o.checked ? o.value : '';
      locMoi();
    });
    sortSel.addEventListener('change', locMoi);
    docLink(); apply(); henBay = function () { return daBay; };
  }
  // trang phải tải lại khi lùi (máy đã bỏ trang cũ): dựng xong danh sách rồi mới về chỗ
  if (kieuMo === 'back_forward') (function () {
    var st = history.state || {}; if (st.y == null) return; choCu = st.cho && st.cho.y === st.y ? st.cho : { y: st.y }; giuCho(choCu);
    var luot = luotVe; var lai = function () { if (luot === luotVe) { giuCho(choCu); luot = luotVe; } }; addEventListener('load', lai); if (henBay) henBay().then(lai);   // khách chưa chạm vào thì mới về chỗ
  })();

  /* ---------- ảnh chi tiết: vuốt từng ảnh, hết thì quay lại ảnh đầu; vuốt dải ảnh nhỏ cũng đi từng ảnh; chạm ảnh to để xem cả màn hình (người dùng chốt 25/12) ---------- */
  function boAnh(kh) {
    if (!kh || kh.dataset.san) return; kh.dataset.san = '1';
    var khung = $('[data-khung]', kh), o = $$('.o-anh', khung), dai = $('[data-dai]', kh), nho = dai ? $$('button', dai) : [], n = o.length, i = 0, so = $('[data-so]', khung);
    var vong = function (v) { return ((v % n) + n) % n; };
    var tai = function (k) { $$('img[data-src]', o[vong(k)]).forEach(function (m) { m.src = m.dataset.src; m.removeAttribute('data-src'); }); };
    // lệch của ảnh k so với ảnh đang xem, đi đường ngắn hơn; còn 2 ảnh thì tuỳ hướng tay kéo
    var lech = function (k, keo) { var d = vong(k - i); if (d * 2 > n || (d * 2 === n && keo > 0)) d -= n; return d; };
    var dat = function (keoTo, keoNho, em) {
      var w = khung.clientWidth;
      o.forEach(function (e, k) { var d = lech(k, keoTo); e.hidden = Math.abs(d) > 1; e.style.transition = em && Math.abs(d - (e._d == null ? d : e._d)) <= 1 ? 'transform .22s ease-out' : 'none'; e.style.transform = 'translate3d(' + (d * w + keoTo) + 'px,0,0)'; e._d = d; });
      nho.forEach(function (e, k) { var d = lech(k, keoNho), x = d * 104 + keoNho; e.style.transition = em && Math.abs(d - (e._d == null ? d : e._d)) <= 1 ? 'transform .22s ease-out' : 'none'; e.style.transform = 'translate3d(' + x + 'px,0,0)'; e._d = d; if (d) e.removeAttribute('aria-current'); else e.setAttribute('aria-current', 'true'); });
      if (so) so.textContent = (i + 1) + ' / ' + n;
    };
    var di = function (b) { i = vong(i + b); tai(i); dat(0, 0, true); tai(i + 1); tai(i - 1); };
    var chuyen = function (b) {   // đang kéo dở ảnh bên nào thì trượt tiếp từ đó
      if (n < 2) return; o.forEach(function (e, k) { e._d = lech(k, -b); }); di(b);
    };
    var mo = function () { if (kh.classList.contains('toan')) return; kh.classList.add('toan'); document.documentElement.classList.add('khoa'); history.pushState(Object.assign({}, history.state, { anh: 1 }), ''); dat(0, 0); };
    kh._dong = function () { if (!kh.classList.contains('toan')) return; kh.classList.remove('toan'); document.documentElement.classList.remove('khoa'); dat(0, 0); };
    var keo = function (vung, nhoTo) {
      var x0 = null, y0, dx = 0, ngang, lucDau, daKeo = false;
      vung.addEventListener('pointerdown', function (e) { if (e.button || !e.isPrimary) { x0 = null; dat(0, 0, true); return; } x0 = e.clientX; y0 = e.clientY; dx = 0; ngang = false; daKeo = false; lucDau = e.timeStamp; });
      vung.addEventListener('pointermove', function (e) {
        if (x0 == null || !e.isPrimary) return; dx = e.clientX - x0;
        if (!ngang) { var hg = huongTay(dx, e.clientY - y0); if (!hg) return; if (hg === 'y') { x0 = null; return; } ngang = daKeo = true; try { vung.setPointerCapture(e.pointerId); } catch (er) { /* bỏ qua */ } if (n > 1) { tai(i + 1); tai(i - 1); } }
        if (n > 1) { var g = Math.max(-1, Math.min(1, dx / (nhoTo ? 104 : khung.clientWidth))); dat(g * khung.clientWidth, g * 104); }
      });
      var tha = function (e) {
        if (x0 == null) return; x0 = null; if (!ngang) return;
        var nhanh = Math.abs(dx) / Math.max(1, e.timeStamp - lucDau) > .3, du = Math.abs(dx) > (nhoTo ? 30 : khung.clientWidth * .22);
        if (n > 1 && e.type === 'pointerup' && (du || (nhanh && Math.abs(dx) > 12))) di(dx < 0 ? 1 : -1); else dat(0, 0, true);
      };
      vung.addEventListener('pointerup', tha); vung.addEventListener('pointercancel', tha);
      vung.addEventListener('click', function (e) {
        if (daKeo) { daKeo = false; e.preventDefault(); return; }
        var b = e.target.closest('button');
        if (b && b.hasAttribute('data-tin-anh')) return;   // nút ⓘ: xử lý riêng, không phóng to ảnh
        if (b && b.dataset.di) return chuyen(+b.dataset.di);
        if (b && b.hasAttribute('data-dong')) return void history.back();
        if (b && nho.indexOf(b) >= 0) { var d = lech(nho.indexOf(b), 0); if (d) { if (Math.abs(d) > 1) o.forEach(function (x) { x._d = null; }); di(d); } return; }
        if (!nhoTo) mo();
      });
    };
    keo(khung, false); if (dai) keo(dai, true); if (n > 1) [khung, dai].forEach(function (v) { if (v) khoaTrang(v, function () { return true; }); });
    khung.addEventListener('keydown', function (e) { if (e.target !== khung) return; if (e.key === 'ArrowRight') chuyen(1); else if (e.key === 'ArrowLeft') chuyen(-1); else if (e.key === 'Enter') mo(); });
    addEventListener('resize', function () { if (kh.isConnected) dat(0, 0); });
    dat(0, 0); var truoc = function () { tai(1); tai(-1); }; if (n > 1) { if (document.readyState === 'complete') truoc(); else addEventListener('load', truoc); }
  }
  boAnh($('[data-gallery]')); vuotAnhThe($('.detail > .sec .grid'));   // "Có thể bạn quan tâm" cũng lướt ảnh được (người dùng dặn 27/12)
  // ⓘ trên ảnh: hiện, ẩn dòng chú thích và nguồn ảnh minh họa
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tin-anh]'), kh = b && b.closest('[data-gallery]'); if (!kh) return; var t = $('[data-anh-tin]', kh); t.hidden = !t.hidden; $('.g-tin', kh).setAttribute('aria-expanded', String(!t.hidden)); if (t.hidden) $('.g-tin', kh).focus({ preventScroll: true });
  });
  addEventListener('popstate', function () { var k = $('.gallery.toan'); if (k) k._dong(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('.gallery.toan')) history.back(); });

  /* ---------- mở vào, thoát ra nhanh ---------- */
  // vừa chạm vào một căn là tải trang đó luôn, nhấc tay lên thì trang đã về gần xong
  var daTai = {};
  function taiTruoc(e) { var a = e.target.closest && e.target.closest('a[href*="/tin/"]'); if (!a || a.origin !== location.origin || daTai[a.href]) return; daTai[a.href] = 1; fetch(a.href).then(function (r) { return r.text(); }).catch(function () { delete daTai[a.href]; }); }
  document.addEventListener('pointerdown', taiTruoc, { passive: true }); document.addEventListener('pointerover', function (e) { if (e.pointerType === 'mouse') taiTruoc(e); }, { passive: true });
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-ve-dt]')) return veDT();
    if (e.target.closest('[data-lui]')) bamLui();
  });
  // Quay lại (iPhone phải bấm hai lần, người dùng báo 27 và 28/12): nhận ngay lúc nhấc ngón tay, cả khi iPhone tự hủy cú chạm (đang trôi trang, đang hiện thanh công cụ) mà ngón tay không hề kéo đi.
  // Chạm rồi thì báo "Đang quay lại…" và khóa tới lúc trang về: mạng chậm mà bấm tiếp là lùi quá hai trang (đã thử lõi Safari và Chrome)
  var luiLuc = 0, chamLui = null;
  var baoLui = function (dang) { $$('.lui-duoi').forEach(function (n) { n.classList.toggle('dang-lui', dang); n.lastChild.textContent = dang ? ' Đang quay lại…' : ' Quay lại'; }); };
  function bamLui() { if (Date.now() - luiLuc < 5000) return; luiLuc = Date.now(); baoLui(true); document.dispatchEvent(new Event('hh-lui')); luiVe(); setTimeout(function () { baoLui(false); }, 5000); }
  addEventListener('pageshow', function () { luiLuc = 0; baoLui(false); });
  document.addEventListener('touchstart', function (e) { var t = e.touches[0]; chamLui = e.touches.length === 1 && e.target.closest && e.target.closest('[data-lui]') ? { x: t.clientX, y: t.clientY, luc: Date.now(), cuon: window.scrollY } : null; }, { passive: true });   // ngón cái đặt nghiêng hay lăn 20–35px: vẫn là bấm, miễn trang không cuộn theo
  document.addEventListener('touchmove', function (e) { var c = chamLui, t = e.touches[0]; if (c && Math.hypot(t.clientX - c.x, t.clientY - c.y) > 40) chamLui = null; }, { passive: true });
  ['touchend', 'touchcancel'].forEach(function (k) {
    document.addEventListener(k, function (e) { var c = chamLui, t = e.changedTouches[0]; chamLui = null; if (!c || Date.now() - c.luc > 1500 || Math.abs(window.scrollY - c.cuon) > 12 || t && Math.hypot(t.clientX - c.x, t.clientY - c.y) > 40) return; if (e.cancelable) e.preventDefault(); bamLui(); }, { passive: false });
  });
  function luiVe() {
    var tu = document.referrer;
    if (tuDT) return veDT(); if (/\/dang-tin(?:\.html)?(?:[?#]|$)/.test(tu)) { location.href = SITE.base; return; }   // vừa sửa xong quay về bài: thoát ra là về web, không rơi lại trang Đăng tin
    if (tu && tu.indexOf(location.origin + SITE.base) === 0 && history.length > 1) history.back(); else location.href = SITE.base;
  }

  // nút ‹ Quay lại phía dưới: chỉ hiện khi dấu ✕ trên ảnh đã khuất, khỏi che giá ở đầu bài
  // Bài đổi giá, đổi ảnh thì máy vẽ lại cả bài, nút cũng là nút mới: phải canh lại, không thì nút biến mất (28/12)
  var canhLui = null;
  function hienLui() {
    if (canhLui) canhLui.disconnect(); var n = $('.lui-duoi'), x = $('.g-lui'); if (!n || !x) return; if (!window.IntersectionObserver) return n.classList.add('hien');
    canhLui = new IntersectionObserver(function (v) { n.classList.toggle('hien', !v[v.length - 1].isIntersecting); }, { rootMargin: '-60px 0px 0px' }); canhLui.observe(x);
  }
  hienLui();
  // iPhone nuốt cú chạm khi trang còn đang trôi (chỉ để dừng trang, web không nhận được gì), nên phải bấm 2 lần. Trang trôi thì giấu nút, đứng yên mới hiện: đã thấy nút là bấm được ngay (28/12)
  (function () {
    if (!(window.CSS && CSS.supports && CSS.supports('-webkit-touch-callout', 'none'))) return; var hen = 0, goc = document.documentElement;
    var dung = function () { clearTimeout(hen); if (!goc.classList.contains('dang-troi')) return; goc.classList.remove('dang-troi'); document.dispatchEvent(new Event('hh-dung')); };
    addEventListener('scroll', function () { goc.classList.add('dang-troi'); clearTimeout(hen); hen = setTimeout(dung, 160); }, { passive: true }); addEventListener('pageshow', dung);
  })();
  // Sổ đo cú chạm: chỉ hiện khi tự mở web với ?do=1 ở cuối link, để biết iPhone thật báo gì (28/12). Đóng thẻ là tắt
  (function () {
    var so; try { so = JSON.parse(sessionStorage.getItem('hh_do')); } catch (e) { return; } if (!so) return;
    var o = document.createElement('pre'); o.className = 'so-do'; document.body.appendChild(o);
    var ghi = function (e) {
      if (e.type === 'pageshow' && e.persisted) try { so = JSON.parse(sessionStorage.getItem('hh_do')) || so; } catch (x) { /* bỏ qua */ }   // trang giữ sẵn còn sổ cũ: lấy sổ mới, không đè mất phần ghi trong bài (28/12)
      var t = (e.changedTouches || [])[0], d = new Date();
      so.push(d.getSeconds() + '.' + String(d.getMilliseconds()).padStart(3, '0') + ' ' + e.type + (e.persisted ? ' giữ' : '') + (t ? ' ' + String(e.target.className || e.target.tagName).slice(0, 18) + ' y' + Math.round(t.clientY) + '/' + innerHeight : ' ' + location.pathname.slice(-22) + ' ls' + history.length));
      so = so.slice(-22); o.textContent = so.join('\n'); try { sessionStorage.setItem('hh_do', JSON.stringify(so)); } catch (x) { /* bỏ qua */ }
    };
    ['touchstart', 'touchend', 'touchcancel', 'click', 'pageshow', 'pagehide', 'popstate', 'hh-lui', 'hh-dung'].forEach(function (k) { addEventListener(k, ghi, { passive: true, capture: true }); });
  })();

  if (tuDT) { var nutDT = document.createElement('button'); nutDT.type = 'button'; nutDT.className = 've-dt'; nutDT.setAttribute('data-ve-dt', ''); nutDT.textContent = '‹ Về trang Đăng tin'; document.body.appendChild(nutDT); }

  /* ---------- bấm số điện thoại, Zalo ---------- */
  // Điện thoại: để máy tự mở phần gọi, ứng dụng Zalo. Máy tính không gọi được, Zalo lại bắt đăng nhập: hiện bảng có số, mã QR để quét bằng điện thoại
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="tel:"], a[href^="https://zalo.me/"]'), c = SITE.cfg || {}; if (!a || a.closest('.bang-lh') || !M || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    e.preventDefault(); var h = $('.bang-lh');
    if (!h) {
      h = document.createElement('dialog'); h.className = 'bang-lh'; h.setAttribute('aria-label', 'Liên hệ');
      h.innerHTML = '<button type="button" class="g-dong" data-tat aria-label="Đóng">✕</button><p>Gọi hoặc nhắn Zalo</p><b>' + M.esc(c.hotline || c.zalo) + '</b>' + (c.qr ? '<img src="' + SITE.base + c.qr + '" alt="Mã QR Zalo" width="190" height="190"><small>Quét bằng camera điện thoại để mở Zalo</small>' : '')
        + '<button type="button" class="btn btn-primary btn-block" data-chep>Chép số điện thoại</button>' + (c.zalo ? '<a class="btn btn-zalo btn-block" href="zalo://conversation?phone=' + String(c.zalo).replace(/\D/g, '') + '">Mở Zalo trên máy tính này</a>' : '');
      document.body.appendChild(h);
      h.addEventListener('click', function (ev) {
        if (ev.target === h || ev.target.closest('[data-tat]')) return h.close(); var b = ev.target.closest('[data-chep]'); if (!b) return;
        var so = String(c.hotline || c.zalo).replace(/\D/g, ''); (navigator.clipboard ? navigator.clipboard.writeText(so) : Promise.reject()).then(function () { b.textContent = 'Đã chép ' + so; }, function () { b.textContent = 'Số: ' + so; });
      });
    }
    h.showModal();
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

  /* ---------- bản đồ: khách kéo gần tới mới tải, mở căn nhanh hơn và bản đồ không kéo trang xuống cuối ---------- */
  function banDo(g) {
    var f = $('iframe[data-src]', g); if (!f) return; var mo = function () { if (!f.dataset.src) return; var m = f.cloneNode(false); m.src = f.dataset.src; m.removeAttribute('data-src'); f.replaceWith(m); f = m; };   // thay khung mới có sẵn địa chỉ: đổi src khung cũ thì iPhone thêm một nấc lịch sử, Quay lại phải bấm hai lần
    if (!window.IntersectionObserver) return mo(); var o = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { o.disconnect(); mo(); } }, { rootMargin: '250px' }); o.observe(f);
  }
  banDo(document);

  /* ---------- 🔒 khung riêng của chủ web: mã căn, mở trên kho, sửa trong app (người dùng nhờ đêm 25/12) ---------- */
  // Chỉ hiện trên máy đã đăng nhập trang Đăng tin (dấu đăng nhập nằm trong trình duyệt đó). Địa chỉ kho không có trong web: phải hỏi Google, Google chỉ trả khi đăng nhập còn đúng, nên khách có tự bày ra khung này cũng không xem được gì.
  // Kho là web người khác, không gắn nút vào được, cũng không lồng vào khung được (kho không nhận đăng nhập trong khung).
  // Máy tính: kho mở ở cửa sổ riêng nằm bên phải, chừa dải trái có nút "‹ Về bài đang xem", bấm là đóng kho. Điện thoại không có cửa sổ con: mở cùng thẻ, nhắc cách quay lại (người dùng báo 27/12)
  function cuaSoKho() {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || innerWidth < 900) return null;
    var dai = 250, w = null; try { w = window.open('', 'kho_hh', 'popup=yes,left=' + (screenX + dai) + ',top=' + (screenY + 70) + ',width=' + Math.max(640, outerWidth - dai - 10) + ',height=' + Math.max(480, outerHeight - 90)); } catch (e) { /* bị chặn thì mở cùng thẻ */ }
    if (!w) return null; var n = $('.ve-kho') || document.createElement('button'); n.type = 'button'; n.className = 've-kho'; n.textContent = '‹ Về bài đang xem'; document.body.appendChild(n);
    var het = function () { clearInterval(hen); n.remove(); }, hen = setInterval(function () { if (w.closed) het(); }, 500); n.onclick = function () { w.close(); het(); window.focus(); }; return { di: function (l) { w.location.href = l; w.focus(); }, dong: function () { w.close(); het(); } };
  }
  function chuWeb(o, ma) {
    var lay = function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, khoa = lay('hh_phien') ? { phien: lay('hh_phien') } : lay('hh_pin') ? { pin: lay('hh_pin') } : null, cho = $('.price-row', o);
    if (!ma || !cho || !SITE.sheetUrl || $('.chu-web', o) || !khoa && !lay('hh_tk')) return;
    var h = document.createElement('div'), sua = SITE.base + 'dang-tin.html#ma=' + encodeURIComponent(ma) + '&ve=' + encodeURIComponent(location.pathname); h.className = 'chu-web';
    h.innerHTML = '<p>🔒 Chỉ anh thấy · Mã căn <b></b></p><div><button type="button" class="btn">Mở trên kho ↗</button><a class="btn">Sửa trong app</a></div><p class="chu-bao" role="status" hidden></p>';
    $('b', h).textContent = ma; $('a', h).href = sua; cho.insertAdjacentElement('afterend', h);
    if (!khoa) { $('button', h).remove(); $('a', h).textContent = 'Đăng nhập lại'; var het = $('.chu-bao', h); het.textContent = 'Máy này đã hết hạn đăng nhập.'; het.hidden = false; return; }   // từng đăng nhập mà hết hạn: nhắc, đừng biến mất
    var bao = $('.chu-bao', h), nut = $('button', h), noi = function (t) { bao.textContent = t; bao.hidden = !t; };
    // Google trả lời mất vài giây nên hỏi sẵn ngay khi mở bài; bấm là đi thẳng sang kho (người dùng báo chậm 27/12). Chỉ nhớ trong trang đang mở
    var san = null, hoi = function () {
      if (!san) san = fetch(SITE.sheetUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ action: 'mine', q: ma }, khoa)) }).then(function (r) { return r.json(); }).then(function (j) {
        if (j.hetPhien) throw new Error('Hết phiên đăng nhập. Anh bấm Sửa trong app để đăng nhập lại.'); if (!j.ok) throw new Error(j.error || 'Chưa mở được, anh thử lại.');
        var g = (j.items || []).filter(function (v) { return v.src === 'kho' && String(v.ma).toUpperCase() === ma.toUpperCase(); })[0]; if (!g || !g.id) throw new Error('Căn này không lấy từ kho nên không có trang trên kho.');
        soKho.ghi([g]); return linkKho = duongKho(g.id);
      }).catch(function (e) { san = null; throw e; }); return san;
    }, duongKho = function (id) { return 'https://khonhapho.com/warehouse/detail/' + encodeURIComponent(id); }, coSan = soKho.doc()[ma.toUpperCase()], linkKho = coSan ? duongKho(coSan) : ''; if (!linkKho) hoi().catch(function () { /* lúc bấm hỏi lại, báo lỗi ở đó */ });
    var noiSan = document.createElement('link'); noiSan.rel = 'preconnect'; noiSan.href = 'https://khonhapho.com'; document.head.appendChild(noiSan);
    addEventListener('pageshow', function (e) { if (e.persisted) noi(''); });   // từ kho lùi về thì bỏ câu "Đang mở kho"
    nut.addEventListener('click', function () {
      if (nut.disabled) return; nut.disabled = true; var cs = cuaSoKho(); noi(cs ? 'Đang tìm trên kho…' : 'Đang mở kho… Xem xong bấm nút ‹ của trình duyệt, hoặc vuốt từ mép trái, là về lại bài này.');
      var di = function (link) { if (cs) { noi(''); cs.di(link); } else location.href = link; }; if (linkKho) { di(linkKho); nut.disabled = false; return; }
      hoi().then(function (link) { di(link);
      }).catch(function (e) { if (cs) cs.dong(); noi(e instanceof TypeError ? 'Mạng đang chậm, anh thử lại.' : e.message); }).then(function () { nut.disabled = false; });
    });
  }
  // chủ web mở bất kỳ trang nào: lấy sẵn sổ mã kho ở phía sau, nửa ngày một lần
  if (khoaChu() && Date.now() - (soKho.doc().luc || 0) > 432e5) setTimeout(taiDC, 4000);
  window.CHU_WEB = chuWeb; if (M && SITE.ma) chuWeb(main, SITE.ma);
  /* Mở web từ biểu tượng ngoài màn hình: iPhone coi là một máy riêng, không dùng chung đăng nhập với trình duyệt nên khung 🔒 biến mất (người dùng báo 27/12).
     Chỉ trong kiểu mở đó mới có dòng nhỏ để đăng nhập: trong bài nằm ngay dưới giá, trang khác ở cuối trang; xem bằng trình duyệt thì khách không thấy */
  (function () {
    var rieng = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches, c = $('footer.foot'), co = false; if (!rieng || !c) return;
    try { co = !!(localStorage.getItem('hh_phien') || localStorage.getItem('hh_pin') || localStorage.getItem('hh_tk')); } catch (e) { /* coi như chưa */ } if (co) return;
    var a = document.createElement('a'); a.className = 'chu-dn'; a.textContent = '🔒 Chủ web đăng nhập'; a.href = SITE.base + 'dang-tin.html' + (SITE.ma ? '#ma=' + encodeURIComponent(SITE.ma) + '&ve=' + encodeURIComponent(location.pathname) : ''); var gia = SITE.ma && $('main .price-row'); if (gia) gia.insertAdjacentElement('afterend', a); else c.appendChild(a);
  })();

  /* ---------- đọc tin mới nhất: căn vừa duyệt hiện ngay, căn đã gỡ thì bỏ, đổi giá thì đổi theo ---------- */
  // Google trả bảng hàng mất 3–7 giây nên nhớ lại trên máy khách: mở trang là dùng bản nhớ trước, quá 1 phút thì hỏi Google lại ở phía sau.
  // Máy đã đăng nhập trang Đăng tin thì lần nào cũng hỏi lại, để sửa bài xong là thấy ngay (người dùng báo chậm 27/12)
  // Mỗi thẻ có dấu data-h: chỉ tin khác dấu mới soạn lại, không soạn cả bảng (việc đó làm điện thoại đứng hình vài giây)
  var NHO = SITE.base + 'bang-hang-nho';
  /* ⭐ Chỉ hỏi Google phần ĐÃ ĐỔI kể từ lúc dựng web (người dùng duyệt 27/12): vài KB thay cho cả bảng hàng, kho 10.000 căn vẫn nhẹ. gocLuc = giờ dựng của dữ liệu đang có trên trang.
     Google không còn nhớ bản dựng đó, hoặc trang 404 cần xem mọi căn: đọc cả bảng như trước. Cả hai để nguyên dạng chữ, bảng to thì luồng ngầm đọc */
  var gocLuc = SITE.luc || 0, canDu = false, laDoi = function (t) { return +(/^(?:\{"luc":\d+,"goc":)?\{"ok":true,"doi":(\d+)/.exec(t || '') || [])[1] || 0; };
  function docNho() {
    if (!window.caches) return Promise.resolve(null);
    return caches.open('bang-hang').then(function (c) { return c.match(NHO); }).then(function (r) { return r && r.text(); }).then(function (t) { var luc = +(/^\{"luc":(\d+),/.exec(t || '') || [])[1]; var g = laDoi(t); return luc > gocLuc && Date.now() - luc < 864e5 && (!g || (g === gocLuc && !canDu)) ? { luc: luc, chu: t } : null; }).catch(function () { return null; });
  }
  // ⚡ khách hỏi bản chép ở Cloudflare trước (dưới 1 giây); quá 2,5 giây, lỗi, hoặc bên đó không chắc đủ thì hỏi Google như cũ. Chủ web luôn hỏi Google để thấy ngay bài vừa sửa
  var nhanhHong = false;
  function hoiDoi() {
    var google = function () { return fetch(SITE.sheetUrl + '?action=doi&luc=' + gocLuc).then(function (r) { return r.text(); }); };
    if (!SITE.nhanh || nhanhHong || laChu) return google();
    return new Promise(function (ok, no) {
      setTimeout(function () { no(new Error('chậm')); }, 2500);
      fetch(SITE.nhanh + '?luc=' + gocLuc).then(function (r) { return r.text(); }).then(function (t) { if (laDoi(t) !== gocLuc) throw new Error('không đủ'); JSON.parse(t); ok(t); }).catch(no);
    }).catch(function () { nhanhHong = true; return google(); });
  }
  function docTin(lan) {
    var du = canDu || !gocLuc;
    return (du ? fetch(SITE.sheetUrl + '?action=list').then(function (r) { return r.text(); }) : hoiDoi())
      .then(function (t) {
        if (!du && laDoi(t) !== gocLuc) { if (/^\s*</.test(t)) throw new Error('Google bận'); canDu = true; return docTin(lan); }
        if (du && (!/"ok"\s*:\s*true/.test(t) || !/"items"\s*:\s*\[\s*\{/.test(t))) throw new Error('rỗng');
        if (window.caches) caches.open('bang-hang').then(function (c) { return c.put(NHO, new Response('{"luc":' + Date.now() + ',"goc":' + t + '}')); }).catch(function () { /* không nhớ được thì lần sau đọc lại */ });
        return t;
      })
      .catch(function (e) { if (lan >= 4) throw e; return new Promise(function (ok) { setTimeout(ok, 2000 * lan); }).then(function () { return docTin(lan + 1); }); });
  }
  var tho = null, viec = {}, soViec = 0, docDoi = function (t) { var j = JSON.parse(t); return j.items ? j : j.goc; }, mucTin = function (t) { return docDoi(t).items || []; };
  var hienGap = function (co, them) { $$('.nav-gap').forEach(function (a) { if (co || !them) a.hidden = !co; }); };   // them: mới biết phần đã đổi, chưa đủ để ẩn mục Bán gấp
  // nhờ luồng ngầm (nen.js) làm; máy cũ không có, hoặc luồng ngầm lỗi thì làm ngay trên trang như trước
  function nhoNen(d) {
    var taiCho = function () { if (d.kieu === 'tin') return { nguyen: false }; return { kq: M.soanMoi(mucTin(d.chu), d.cu, d.kieu, d.quan) }; };
    if (!window.Worker || tho === false) return Promise.resolve().then(taiCho);
    return new Promise(function (ok, hong) {
      var het = function () { tho = false; Object.keys(viec).forEach(function (k) { var f = viec[k]; delete viec[k]; f({ loi: 1 }); }); };
      try { if (!tho) { var pb = (/\?v=.*$/.exec(($('script[src*="assets/app.js"]') || {}).src || '') || [''])[0]; tho = new Worker(SITE.base + 'assets/nen.js' + pb); tho.pb = pb; tho.onmessage = function (e) { var f = viec[e.data.so]; delete viec[e.data.so]; if (f) f(e.data); }; tho.onerror = het; } }
      catch (e) { tho = false; }
      d.so = ++soViec; viec[d.so] = function (r) { if (!r.loi) return ok(r); try { ok(taiCho()); } catch (e) { hong(e); } }; if (!tho) return het();
      var g = location.origin + SITE.base + 'assets/'; tho.postMessage(Object.assign({ loc: g + 'loc.js' + tho.pb, mau: g + 'mau.js' + tho.pb, base: SITE.base, cfg: SITE.cfg }, d));
    });
  }
  var o404 = $('[data-404]'), maLink = (/\/tin\/(?:[^/]*-)?([a-z]{2,5}\d{3,6})\/?$/i.exec(location.pathname) || [])[1], oTong = $('[data-tong]');
  // trang Tìm nhà theo nhu cầu: hiện ngay các căn có lúc dựng web, đọc xong bảng hàng thì chỉ soạn lại căn khác dấu
  var oNC = $('[data-nhu-cau]'), nc = null, ncDS = null, ncGoc = {};
  var veNC = function (ds) { ncDS = ds; vuotAnhThe(oNC); if (nc) nc.doi(ds); else { oNC.textContent = ''; nc = window.NhuCau.gan(oNC, M, ds, SITE.cfg, { day: dayTrang }); } };
  var ncSan = oNC && M && window.NhuCau ? fetch(oNC.dataset.nhuCau).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { gocLuc = j.luc; j.ds.forEach(function (x) { ncGoc[x.id] = x.h; }); veNC(j.ds); }).catch(function () { /* thì chờ bảng hàng */ }) : null;
  function capNC(chu) {
    return ncSan.then(function () {
      if (!ncDS && laDoi(chu)) return docDu(); if (!ncDS) return nhoNen({ kieu: 'nc', chu: chu, cu: {} }).then(function (r) { veNC(r.kq.ra); });
      var cu = {}, d = laDoi(chu) ? docDoi(chu) : null; ncDS.forEach(function (x) { cu[x.id] = x.h; }); if (d && (coCap(d) || veCu(ncGoc, cu, d))) return docDu();
      return nhoNen({ kieu: 'nc', chu: chu, cu: cu }).then(function (r) {
        var k = r.kq, co = {}, bo = {}; if (d) k.co = conLai(ncDS.map(function (x) { return x.id; }), d.mat).concat(k.co); k.co.forEach(function (m) { co[m] = 1; });
        if (!k.doi.length && ncDS.every(function (x) { return co[x.id]; })) return;
        k.doi.forEach(function (m) { bo[m] = 1; }); k.ra.forEach(function (x) { bo[x.id] = 1; (x.trung || []).forEach(function (m) { bo[m] = 1; }); });
        var con = ncDS.filter(function (x) { return co[x.id] && !bo[x.id]; }), moi = con.concat(k.ra).sort(function (a, b) { return b.ts - a.ts; }), dau = function (d) { return d.map(function (x) { return x.id + x.h; }).join(); };
        if (dau(moi) !== dau(ncDS)) veNC(moi);
      });
    });
  }
  /* ⚡ bấm thẻ là mở ngay (người dùng báo 27/12): tải sẵn trang của các thẻ đang ở trước mắt, chạm vào thẻ nào thì tải thẻ đó trước. Máy chủ cho nhớ 10 phút nên quá 9 phút thì tải lại */
  (function () {
    var luc = {}, hang = [], dang = 0, hen = 0, lucTai = Date.now(), goc = SITE.base + 'tin/', mang = navigator.connection || {}, it = mang.saveData || /2g/.test(mang.effectiveType || '');
    if (!window.fetch || !SITE.base) return;
    var tai = function (h, gap) {
      if (luc[h] && Date.now() - luc[h] < 54e4) return Promise.resolve();
      luc[h] = Date.now();
      return fetch(h, { credentials: 'same-origin', priority: gap ? 'high' : 'low' }).then(function (r) { if (!r.ok) throw r.status; return r.text(); }).catch(function (e) { if (e === 404) luc[h] = Date.now() - 48e4; else delete luc[h]; });   // căn vừa đăng, trang chưa dựng xong: 1 phút sau mới hỏi lại
    };
    var chay = function () { while (dang < 2 && hang.length) { dang++; tai(hang.shift()).then(function () { dang--; chay(); }); } };
    var la = function (a) { return a && a.origin === location.origin && a.pathname.indexOf(goc) === 0 && a.pathname !== location.pathname; };
    var quet = function () {
      if (document.hidden) return;
      var cao = innerHeight, co = {}; hang = [];
      $$('a[href*="/tin/"]').forEach(function (a) {
        if (!la(a) || co[a.pathname]) return;
        var r = a.getBoundingClientRect(); if (r.width < 9 || r.bottom < -cao / 2 || r.top > cao * 1.5 || r.right < 0 || r.left > innerWidth) return;
        co[a.pathname] = 1; hang.push(a.pathname);
      });
      // khách xem lâu: tệp kiểu dáng sắp hết hạn nhớ thì lấy lại trước
      if (Date.now() - lucTai > 48e4) { lucTai = Date.now(); $$('link[rel=stylesheet][href*="/assets/"],script[src*="/assets/"]').forEach(function (e) { fetch(e.href || e.src, { priority: 'low' }).catch(function () {}); }); }
      chay();
    };
    var henQuet = function (ms) { if (it) return; clearTimeout(hen); hen = setTimeout(quet, ms); };
    if (document.readyState === 'complete') henQuet(500); else addEventListener('load', function () { henQuet(500); });
    addEventListener('scroll', function () { henQuet(250); }, { passive: true });
    addEventListener('pointerup', function () { henQuet(600); }, { passive: true });
    addEventListener('pageshow', function (e) { $$('.dang-mo').forEach(function (o) { o.classList.remove('dang-mo'); }); if (e.persisted) henQuet(500); });
    ['touchstart', 'mousedown', 'mouseover'].forEach(function (s) {
      document.addEventListener(s, function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (la(a)) tai(a.pathname, true); }, { passive: true });
    });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!la(a) || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
      (a.closest('.card') || a).classList.add('dang-mo');
    });
  })();
  if (!M || !SITE.sheetUrl || !(list || SITE.ma || ncSan || (o404 && maLink))) return;
  // link cũ sai tên nhưng căn đã có trang riêng: chuyển sang ngay, khỏi chờ bảng hàng
  if (o404 && maLink) fetch(SITE.base + 'can.json').then(function (r) { return r.json(); }).then(function (m) { var g = m[maLink.toUpperCase()]; if (g && location.pathname.indexOf('/tin/' + g + '/') < 0) location.replace(SITE.base + 'tin/' + g + '/'); }).catch(function () { /* thì chờ bảng hàng */ });
  var cham = o404 && maLink && setTimeout(function () { var p = $('[data-loi]', o404), h = (SITE.cfg || {}).hotline; if (p) p.innerHTML = 'Mạng hơi chậm, ảnh và giá sắp hiện ra.' + (h ? ' Cần gấp anh/chị gọi <a href="' + M.telHref(h) + '">' + h + '</a>.' : ''); }, 9000);
  var cungNha = M.cungNha, hGoc = SITE.h;
  if (o404 || (list && !window.SO_KHO)) canDu = true; else if (list) gocLuc = window.SO_KHO.luc;
  var tapMa = function (d) { var o = {}; d.items.forEach(function (g) { o[g.ma] = 1; }); d.mat.forEach(function (m) { o[m] = 1; }); return o; };
  // phần đã đổi tính từ lúc dựng web. Căn trang này đã đổi mà lần này không thấy nữa là đã sửa về như cũ: đọc cả bảng cho chắc
  var veCu = function (goc, nay, d) { var o = tapMa(d), k; for (k in goc) if (nay[k] !== goc[k] && !o[k]) return true; for (k in nay) if (!(k in goc) && !o[k]) return true; return false; };
  var coCap = function (d) { return Object.keys(tapMa(d)).some(function (m) { return M.CUNG_NHA[m] || Object.keys(M.CUNG_NHA).some(function (p) { return M.CUNG_NHA[p] === m; }); }); };
  var docDu = function () { canDu = true; return docTin(1).then(function (t) { return bay1(t, true); }); };
  var conLai = function (co, mat) { var o = {}; mat.forEach(function (m) { o[m] = 1; }); return co.filter(function (m) { return !o[m]; }); };
  function capDS(chu) {
    var cu = {}, d = laDoi(chu) ? docDoi(chu) : null; tin.forEach(function (x) { cu[x.ma] = x.d.h; }); if (d && (coCap(d) || veCu(dauGoc, cu, d))) return docDu();
    return nhoNen({ kieu: 'ds', chu: chu, cu: cu, quan: fixedQuan || '' }).then(function (r) { if (d) { r.kq.co = conLai(tin.map(function (x) { return x.ma; }), d.mat).concat(r.kq.co); r.kq.them = true; } ghepDS(r.kq); list.dataset.capNhat = Date.now(); });   // dấu cho bài thử biết tin mới đã vào
  }
  function ghepDS(k) {
    var co = {}, the = {}, con = {}, bo = {}, moi = {}, them = [], thay = false; tin.forEach(function (x) { the[x.ma] = x; }); k.co.forEach(function (m) { co[m] = 1; });
    var bo1 = function (ma) { if (the[ma]) { bo[ma] = 1; delete the[ma]; thay = true; } };
    Object.keys(the).forEach(function (ma) { if (!co[ma]) bo1(ma); }); k.ra.forEach(function (x) { con[x.id] = 1; }); k.doi.forEach(function (ma) { if (!con[ma]) bo1(ma); }); k.ra.forEach(function (x) { x.trung.forEach(bo1); });
    k.ra.forEach(function (x) { if (!x.html || (fixedQuan && x.quan !== fixedQuan) || (the[x.id] && the[x.id].d.h === x.h)) return; soAnh.moi[x.id] = x.anh; thay = true; if (the[x.id]) moi[x.id] = doc(x.html); else them.push(doc(x.html)); });
    if (thay) tin = them.concat(tin.filter(function (x) { return !bo[x.ma]; }).map(function (x) { return moi[x.ma] || x; }));
    hienGap(k.gap, k.them);
    if (!thay) return;
    // khách đang xem giữa chừng thì giữ nguyên căn đang ở trước mắt, không để trang nhảy
    var neo = window.scrollY > 0 && $$('.card:not([hidden]) h3', main).filter(function (h) { var r = h.getBoundingClientRect(); return r.height && r.top >= 60; })[0], y0 = neo ? neo.getBoundingClientRect().top : 0;
    if (L.pho && !tenPho(L.pho)) L.pho = '';
    apply();
    if (oTong) {
      oTong.textContent = tin.length; $$('[data-dem]').forEach(function (o) { o.textContent = tin.filter(function (x) { return !o.dataset.dem || x.cat === o.dataset.dem; }).length; });
    }
    if (neo && neo.isConnected && neo.offsetParent) window.scrollBy(0, neo.getBoundingClientRect().top - y0);
  }
  function xemTin(chu, xong) {   // căn đang mở không đổi gì thì luồng ngầm báo ngay, khỏi đọc bảng hàng trên trang
    var d = laDoi(chu) ? docDoi(chu) : null, lam = function () { return capTin(mucTin(chu), xong, !!d); };
    if (d) {   // căn này không nằm trong phần đã đổi thì trang đang đúng
      if (tapMa(d)[SITE.ma]) return coCap(d) ? docDu() : Promise.resolve(lam()); if (SITE.h !== hGoc) return docDu();
      clearTimeout(cham); hienGap(d.items.some(function (g) { return M.coGap(g); }), true); return Promise.resolve(true);
    }
    if (o404 || !SITE.ma) return Promise.resolve(lam());
    return nhoNen({ kieu: 'tin', chu: chu, ma: SITE.ma, h: SITE.h }).then(function (r) { if (!r.nguyen) return lam(); clearTimeout(cham); $$('.nav-gap').forEach(function (a) { a.hidden = !r.gap; }); return true; });
  }
  function capTin(items, xong, them) {
    clearTimeout(cham);
    hienGap(items.some(function (g) { return M.coGap(g); }), them);
    var ma = SITE.ma || maLink.toUpperCase(), g = items.filter(function (y) { return String(y.ma) === ma; })[0], ds = null, x = null;
    if (g && !o404 && M.bam(g) === SITE.h) return true;
    if (g) {   // căn mới, căn đã đổi: chỉ soạn căn này và vài căn cùng quận, giá gần nhau để gợi ý
      ds = M.tuBang(cungNha(items, [g]).concat(items.filter(function (y) { return y !== g && y.d === g.d && y.cat === g.cat && !(y.area === g.area && y.price === g.price) && M.maNha(y.ma) !== M.maNha(g.ma); }).sort(function (a, b) { return Math.abs(a.price - g.price) - Math.abs(b.price - g.price); }).slice(0, 6)));
      x = ds.filter(function (y) { return y.id === ma || (y.trung || []).indexOf(ma) >= 0; })[0];
    }
    if (!x) {
      if (!xong) return false;
      if (o404) {   // đã đọc xong bảng hàng mà không có: lúc này mới nói đã bán, kèm các căn cùng quận
        var gan = items.filter(function (y) { return location.pathname.indexOf('-' + M.slug(y.d) + '-') >= 0; }); if (gan.length < 3) gan = items;
        document.title = 'Căn này đã bán hoặc tạm dừng'; main.innerHTML = '<section class="wrap sec xem-bang"><div class="da-ban">Căn này đã bán hoặc tạm dừng. Anh/chị xem các căn đang bán bên dưới nhé.</div><div class="grid">' + M.tuBang(gan.slice(-14)).slice(0, 8).map(M.theBang).join('') + '</div><p style="text-align:center;margin-top:18px"><a href="' + SITE.base + '">Xem tất cả →</a></p></section>'; return true;
      }
      if ($('.da-ban', main)) return true; var p = document.createElement('p'); p.className = 'da-ban wrap';
      p.innerHTML = 'Căn này đã bán hoặc tạm dừng. <a href="' + SITE.base + '">Xem các căn khác →</a>'; main.prepend(p); return true;
    }
    if ($('.gallery.toan')) return true;   // khách đang phóng to ảnh thì để yên
    var y = window.scrollY, lq = !o404 && $$('.sec', main).pop(); main.innerHTML = M.thanTin(x, ds); if (lq) { var l2 = $$('.sec', main).pop(); if (l2) l2.replaceWith(lq); else $('.detail', main).appendChild(lq); }
    boAnh($('[data-gallery]', main)); vuotAnhThe($('.detail > .sec .grid', main)); banDo(main); hienLui(); if (window.CHU_WEB) window.CHU_WEB(main, x.id); document.title = M.tieuDe(x); SITE.h = x.h; window.scrollTo(0, y);
    if (o404) { history.replaceState(null, '', M.url('tin/' + x.slug + '/')); SITE.ma = x.id; o404 = null; }
    return true;
  }
  var laChu = (function () { try { return !!(localStorage.getItem('hh_phien') || localStorage.getItem('hh_tk') || localStorage.getItem('hh_pin')); } catch (e) { return false; } })();
  var lucDoc = 0, dangHoi = false, bay1 = function (t, xong) { return ncSan ? capNC(t) : list ? capDS(t) : xemTin(t, xong); };
  var hoiLai = function (lan) { if (dangHoi) return Promise.resolve(); dangHoi = true; return docTin(lan).then(function (t) { lucDoc = Date.now(); dangHoi = false; return bay1(t, true); }, function (e) { dangHoi = false; throw e; }); };
  // quay lại thẻ đang mở sẵn: hỏi bản mới; trang Đăng tin vừa lưu (cùng trình duyệt): dùng luôn bản vừa lấy về, không phải tải lại trang
  var veLai = function () { if (!document.hidden && lucDoc && Date.now() - lucDoc > (laChu ? 5e3 : 6e4)) hoiLai(4).catch(function () { /* giữ bản đang có */ }); };
  document.addEventListener('visibilitychange', veLai); addEventListener('pageshow', function (e) { if (e.persisted) veLai(); });
  if (window.BroadcastChannel) new BroadcastChannel('bang-hang').onmessage = function () { docNho().then(function (n) { if (n && n.luc > lucDoc) { lucDoc = n.luc; return bay1(n.chu, true); } }).catch(function () { /* lần mở sau có */ }); };
  Promise.resolve(ncSan).then(docNho).then(function (n) {
    if (n) lucDoc = n.luc;
    return Promise.resolve(n && (ncSan || list ? bay1(n.chu).then(function () { return true; }) : xemTin(n.chu, false))).then(function (xong) {
      if (xong && Date.now() - n.luc < (laChu ? 5e3 : 6e4)) return;
      return hoiLai(1);
    });
  }).catch(function () {
    if (ncSan) return ncSan.then(function () { if (!ncDS) oNC.innerHTML = '<p class="nc-trong">Mạng đang chậm, chưa tải được danh sách nhà. <button class="btn btn-primary" type="button" onclick="location.reload()">Tải lại</button></p>'; });
    clearTimeout(cham); if (!(o404 && maLink)) return; var h = (SITE.cfg || {}).hotline;
    o404.innerHTML = '<h1>Mạng đang chậm, chưa tải được căn này</h1><p><button class="btn btn-primary" type="button" onclick="location.reload()">Tải lại</button></p>' + (h ? '<p>Hoặc gọi <a href="' + M.telHref(h) + '">' + h + '</a> để hỏi căn này.</p>' : '');
  });
})();
