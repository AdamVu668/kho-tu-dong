/* =====================================================================
   WEBSITE HOÀNG HIỆP REALTY – SINH TRANG TĨNH
   - Tin: Google Trang tính (cfg.sheetUrl), CHỈ tin đã duyệt ở trang Đăng tin. Không đọc thẳng khonhapho.
   - Sinh web/dist: trang chủ, danh sách, từng căn, theo quận, liên hệ, sitemap, trang Đăng tin (web/goc)
   - Căn mới duyệt: assets/app.js tự đọc Trang tính nên hiện ngay, không phải chờ dựng lại
   Chạy: node web/build.js   (LISTINGS_FILE=tệp.json để thử không cần mạng)
   ===================================================================== */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = process.env.OUT_DIR || path.join(ROOT, 'dist');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const BASE = (process.env.BASE_PATH || cfg.basePath || '/').replace(/\/?$/, '/');
const SITE = (process.env.SITE_URL || cfg.siteUrl || '').replace(/\/$/, '');
// địa chỉ báo với Google là trang gốc (người dùng chọn link gửi khách bdshn.pages.dev 26/12): hai nơi cùng nội dung, chỉ một nơi được tính
const CHINH = (cfg.linkChinh || '').replace(/\/$/, ''), daydu = u => CHINH ? CHINH + '/' + u.replace(BASE, '') : SITE ? SITE + u : '';
const QUAN = ['Hoàn Kiếm', 'Ba Đình', 'Đống Đa', 'Hai Bà Trưng', 'Cầu Giấy', 'Thanh Xuân', 'Tây Hồ', 'Nam Từ Liêm',
  'Bắc Từ Liêm', 'Hà Đông', 'Long Biên', 'Hoàng Mai', 'Thanh Trì'];
const GIA = [['', 'Mọi mức giá'], ['0-6', 'Dưới 6 tỷ'], ['6-10', '6 – 10 tỷ'], ['10-20', '10 – 20 tỷ'], ['20-50', '20 – 50 tỷ'], ['50-100', '50 – 100 tỷ'], ['100-', 'Trên 100 tỷ']];

// ảnh phố máy tự vẽ (ve-pho.js, nhánh anh-pho, web.yml chép vào web/anh-pho-tu-ve). Chưa có, sổ hỏng thì web vẫn dựng như cũ
const TU_VE = path.join(ROOT, 'anh-pho-tu-ve'); cfg.matPho = {};
try { for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(path.join(TU_VE, 'so.json'), 'utf8')))) if (/^mp-[\w-]+\.jpg$/.test(v.tep || '') && fs.existsSync(path.join(TU_VE, v.tep))) cfg.matPho[k] = v.tep.slice(0, -4); } catch (e) { if (e.code !== 'ENOENT') console.log('Sổ ảnh phố tự vẽ hỏng, bỏ qua: ' + e.message); }

const win = {}; new Function('window', 'module', fs.readFileSync(path.join(ROOT, 'assets', 'loc.js'), 'utf8'))(win, undefined);   // bộ lọc chữ của app FB A-Z (máy sinh, đừng sửa tay)
// mã phiên bản tệp: đổi tệp thì đổi link, trình duyệt của khách không dùng lại bản cũ
const PB = require('crypto').createHash('md5').update(fs.readdirSync(path.join(ROOT, 'assets')).sort().map(f => fs.readFileSync(path.join(ROOT, 'assets', f), 'utf8').replace(/\r/g, '')).join('')).digest('hex').slice(0, 8);
// sắp xếp: có ở Bộ lọc và nút "Sắp xếp" bên phải hàng Dạng bảng / Dạng thẻ (người dùng đổi chỗ tối 25/12)
const XEP = [['moi', 'Mới nhất'], ['dt-giam', 'Diện tích lớn → nhỏ'], ['dt-tang', 'Diện tích nhỏ → lớn'], ['ten', 'Tên phố, tòa A → Z'], ['gia-tang', 'Giá thấp → cao'], ['gia-giam', 'Giá cao → thấp'], ['m2-tang', 'Giá/m² thấp → cao'], ['m2-giam', 'Giá/m² cao → thấp']];
const NUT_XEP = `<div class="o-xep"><button type="button" data-xep-mo aria-expanded="false">Sắp xếp<i aria-hidden="true"></i></button><div class="xep-ds" hidden>${XEP.map(([v, t]) => `<button type="button" data-xep="${v}" aria-pressed="false">${t}</button>`).join('')}</div></div>`;
const NUT_KIEU = `<div class="thanh-ds"><div class="kieu" role="group" aria-label="Kiểu xem"><button type="button" data-kieu="bang" aria-pressed="true">☰ Dạng bảng</button><button type="button" data-kieu="the" aria-pressed="false">▦ Dạng thẻ</button></div>${NUT_XEP}</div>`;
// chung cư, tập thể có mức giá riêng (người dùng chốt 25/12); các mục còn lại dùng GIA
const GIA_RIENG = { chungcu: [['', 'Mọi mức giá'], ['0-4', 'Dưới 4 tỷ'], ['4-6', '4 – 6 tỷ'], ['6-10', '6 – 10 tỷ'], ['10-20', '10 – 20 tỷ'], ['20-', 'Trên 20 tỷ']],
  tapthe: [['', 'Mọi mức giá'], ['0-3', 'Dưới 3 tỷ'], ['3-4', '3 – 4 tỷ'], ['4-5', '4 – 5 tỷ'], ['5-6', '5 – 6 tỷ'], ['6-', 'Trên 6 tỷ']] };
const DAU_BANG = `<div class="bang-dau" aria-hidden="true"><span>Căn nhà</span><span>Thông số</span><span>Giá</span></div>`;
const { esc, slug, giaTxt, url, theBang, telHref, zaloHref, LOAI: MOI_LOAI, tuBang, the, formLienHe, thanTin, moTaTin, tieuDe, biaPho, gonAnh, ganNhau } = require('./assets/mau.js')({ cfg, BASE, BO: win.LOC_TIN });
let KHO_PB = '', LOAI = MOI_LOAI, COGAP = false; const LUC = +process.env.LUC || Date.now();   // giờ dựng trang: bảng hàng nhớ trên máy khách cũ hơn thì không dùng

// sổ nhớ: chỉ dựng lại căn thay đổi (người dùng duyệt 27/12). GitHub giữ thư mục này giữa các lượt (web.yml); xoá đi thì dựng lại từ đầu, kết quả y hệt
const nho = require('./nho-dung.js')(process.env.NHO_DIR || path.join(ROOT, '.nho-dung'), require('crypto').createHash('md5').update([PB, fs.readFileSync(__filename, 'utf8').replace(/\r/g, ''), JSON.stringify(cfg), BASE, SITE].join('|')).digest('hex'));

/* ---------- đọc tin ĐÃ DUYỆT từ Google Trang tính (cùng nơi trang Đăng tin lưu) ---------- */
async function docTin() {
  let raw, loi = '';
  if (process.env.LISTINGS_FILE) raw = JSON.parse(fs.readFileSync(process.env.LISTINGS_FILE, 'utf8'));
  for (let i = 0; !raw && i < 6; i++) {   // Google thỉnh thoảng trả lỗi: thử lại
    if (i) await new Promise(r => setTimeout(r, 8000));
    try { const j = await (await fetch(cfg.sheetUrl + '?action=list&moc=' + LUC, { redirect: 'follow', signal: AbortSignal.timeout(90000) })).json(); if (j && j.ok && Array.isArray(j.items)) raw = j; else loi = 'trả về sai dạng'; } catch (e) { loi = e.message; }
  }
  if (!raw) throw new Error('Không đọc được Google Trang tính: ' + loi);
  const items = raw.items || raw, so = nho.soan(), ds = tuBang(items, so); if (!ds.length) throw new Error('Không có tin nào. Giữ nguyên web cũ.');
  so.xong(); COGAP = ds.some(x => x.gap.length); LOAI = MOI_LOAI.filter(([k]) => k !== 'chothue' || ds.some(x => x.cat === k)); return ds;
}

/* ---------- khung trang ---------- */
// mở một căn thì LUÔN ở đầu trang: điện thoại hay giữ vị trí cuộn của trang trước, hoặc bản đồ cuối trang giành tiêu điểm rồi kéo xuống (người dùng báo 25/12)
const DAU_TRANG = `<script>(function(){try{if(performance.getEntriesByType('navigation')[0].type==='back_forward')return}catch(e){}var cham=0,ve=function(){if(!cham&&(window.scrollY||window.pageYOffset)>0)scrollTo(0,0)},thoi=function(){cham=1};try{history.scrollRestoration='manual'}catch(e){}['touchstart','pointerdown','wheel','keydown'].forEach(function(n){addEventListener(n,thoi,{passive:true,capture:true})});['scroll','DOMContentLoaded','load','pageshow'].forEach(function(n){addEventListener(n,ve,{passive:true})});ve()})();</script>`;
function trang({ title, desc, path: p, body, jsonld, anh, ma, h, lop = '', nc, goc = p, an }) {
  const canon = an ? '' : daydu(url(goc));
  const lienHe = [cfg.hotline && `<a class="btn btn-call" href="${telHref(cfg.hotline)}"><i class="ic-goi" aria-hidden="true"></i>${esc(cfg.hotline)}</a>`,
    cfg.zalo && `<a class="btn btn-zalo" href="${zaloHref(cfg.zalo)}">Zalo</a>`].filter(Boolean).join('');
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${canon ? `<link rel="canonical" href="${esc(canon)}"><meta property="og:url" content="${esc(canon)}">` : ''}${an ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="vi_VN">
<meta name="theme-color" content="#ffffff">
<script>try{if(localStorage.getItem('cheDo')==='toi'){document.documentElement.setAttribute('data-nen','toi');document.querySelector('meta[name=theme-color]').content='#142130'}}catch(e){}</script>
${anh ? `<meta property="og:image" content="${esc(anh)}">` : daydu(url('')) ? `<meta property="og:image" content="${esc(daydu(url('anh-bia.jpg')))}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">` : ''}
<link rel="manifest" href="${url('manifest.json')}"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Hoàng Hiệp"><link rel="icon" href="${url('app-icon-192.png')}"><link rel="apple-touch-icon" href="${url('app-icon-180.png')}">
<link rel="preconnect" href="https://lh3.googleusercontent.com">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<link rel="stylesheet" href="${url('assets/styles.css')}?v=${PB}">${nc ? `<link rel="stylesheet" href="${url('assets/nhu-cau.css')}?v=${PB}">` : ''}
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<header class="top">
  <div class="wrap top-in">
    <a class="logo" href="${url('')}"><img class="logo-anh" src="${url('logo-hh.png')}" width="44" height="44" alt=""><span>${esc(cfg.tenDau || cfg.name)}</span></a>
    <nav class="nav${p === '' ? ' nav-chu' : ''}" aria-label="Loại nhà">
      <a href="${url('')}" data-muc="">Trang chủ</a>
      <a class="nav-gap" href="${url('nha-dat/?loai=hang-gap')}" data-muc="hang-gap"${COGAP ? '' : ' hidden'}>Bán gấp</a>
      ${BA_LOAI.map(([k, v]) => `<a href="${url('nha-dat/?loai=' + k)}" data-muc="${k}">${v}</a>`).join('\n      ')}
      <a class="nav-lh" href="${url('lien-he/')}">Liên hệ</a>
    </nav>
    <div class="top-cta"><button class="doi-nen" type="button" aria-label="Chế độ tối" aria-pressed="false" title="Chế độ sáng / tối"><svg class="h-trang" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg><svg class="h-troi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/></svg></button>${lienHe || `<a class="btn btn-call" href="${url('lien-he/')}">Ký gửi / Tư vấn</a>`}</div>
  </div>
</header>
${ma ? DAU_TRANG : ''}<main data-main${lop ? ` class="${lop}"` : ''}>
${body}
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <div>
      <div class="logo"><img class="logo-anh" src="${url('logo-hh.png')}" width="44" height="44" alt=""><span>${esc(cfg.name)}</span></div>
      <p class="khau">TIN CẬY - TẬN TÂM - TỐC ĐỘ</p><p class="khau khau-2">Minh bạch thông tin - Kết nối giá trị - Đồng hành dài lâu</p>
      ${cfg.email ? `<p>✉️ <a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></p>` : ''}
    </div>
    <div>
      <h4>Loại hình</h4>
      <ul class="foot-links">${LOAI.map(([k, v]) => `<li><a href="${url((TRANG_LOAI.find(t => t[0] === k) || [])[1] || 'nha-dat/?loai=' + k)}">${v}</a></li>`).join('')}
      <li><a href="${url('lien-he/')}">Ký gửi nhà đất</a></li></ul>
    </div>
  </div>
  <div class="wrap copy">© ${new Date().getFullYear()} ${esc(cfg.name)}. Để nắm bắt các thông tin trên Website chuẩn nhất tới hiện tại xin vui lòng liên hệ ${cfg.hotline ? `<a href="${telHref(cfg.hotline)}">Hotline</a>` : 'Hotline'} để xác nhận tình trạng và giá mới nhất.</div>
</footer>
<button class="ve-dau" type="button" aria-label="Về đầu trang" title="Về đầu trang"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>
<div class="noi">${cfg.zalo ? `<a class="float-call noi-zalo" href="${zaloHref(cfg.zalo)}" aria-label="Nhắn Zalo">Zalo</a>` : ''}${cfg.hotline ? `<a class="float-call" href="${telHref(cfg.hotline)}" aria-label="Gọi ${esc(cfg.hotline)}"><i class="ic-goi" aria-hidden="true"></i></a>` : ''}</div>
<script>window.SITE=${JSON.stringify({ sheetUrl: cfg.sheetUrl, base: BASE, ma: ma || '', h: h || '', luc: LUC, kieu: KIEU.map(k => [slug(k), k.replace('Toà', 'Tòa')]), gia: { '': GIA, ...GIA_RIENG }, cfg: { name: cfg.name, hotline: cfg.hotline || '', zalo: cfg.zalo || '', matPho: cfg.matPho, qr: cfg.zalo && fs.existsSync(path.join(ROOT, 'assets', 'qr-' + cfg.zalo + '.svg')) ? 'assets/qr-' + cfg.zalo + '.svg' : '' } })};</script>
<script src="${url('assets/loc.js')}?v=${PB}" defer></script><script src="${url('assets/mau.js')}?v=${PB}" defer></script>${nc ? `<script src="${url('assets/nhu-cau.js')}?v=${PB}" defer></script>` : ''}${body.includes('data-list') ? `<script src="${url('assets/so-kho.js')}?v=${KHO_PB}" defer></script>` : ''}<script src="${url('assets/thiep.js')}?v=${PB}" defer></script><script src="${url('assets/app.js')}?v=${PB}" defer></script>
</body>
</html>`;
}

const NC = 'tim-nha-theo-nhu-cau/';   // trang khách bấm chọn nhu cầu (người dùng duyệt 25/12)
/* ---------- 3 loại nhà chính: thanh mục, và 3 ô lớn ở trang chủ trên điện thoại (người dùng chốt 25/12) ---------- */
const BA_LOAI = [['nhapho', 'Nhà phố'], ['chungcu', 'Chung cư'], ['tapthe', 'Tập thể']];
const HINH_LOAI = {
  nhapho: '<path d="M4 11 12 4l8 7M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
  chungcu: '<path d="M7 21V3h10v18M4 21h16M10 7h1M13 7h1M10 11h1M13 11h1M10 15h1M13 15h1"/>',
  tapthe: '<path d="M3 20V7h18v13zM3 11.3h18M3 15.6h18M9 7v13M15 7v13"/>',
};
const oLoai = ds => `<nav class="o-loai" aria-label="Chọn loại nhà">${BA_LOAI.map(([k, v]) => `<a href="${url('nha-dat/?loai=' + k)}"><svg viewBox="0 0 24 24" aria-hidden="true">${HINH_LOAI[k]}</svg><b>${v}</b><span><i data-dem="${k}">${ds.filter(x => x.cat === k).length}</i> căn</span></a>`).join('')}</nav>`;

/* ---------- form tìm kiếm & form liên hệ ---------- */
const chon = (name, opts, label) => `<label class="fld"><span>${label}</span><select name="${name}">${opts.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select></label>`;
const KIEU = ['Mặt phố', 'Nhà riêng', 'Toà CCMN', 'Toà văn phòng', 'Đất/C4', 'Liền kề', 'Biệt thự', 'Khách sạn'];   // loại hình của nhà phố (bỏ Kho xưởng, thay Loại khác bằng mục hàng gấp: người dùng chốt 25/12)
// ô tìm: gõ chữ, ✕ xoá nhanh, ▾ mở danh sách tên phố / tên tòa đang có trên web, xếp theo chữ cái (người dùng chốt 25/12). Danh sách do app.js đổ vào
const oTim = id => `<div class="o-tim" data-o-tim><input id="${id}" name="q" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" aria-label="Từ khóa" aria-expanded="false" aria-controls="${id}-ds" placeholder="VD: mặt phố Đống Đa"><button type="button" class="tim-xoa" data-tim-xoa aria-label="Xóa chữ đang tìm" hidden>✕</button><button type="button" class="tim-mo" data-tim-mo aria-label="Mở danh sách tên phố, tên tòa"><i></i></button><div class="tim-ds" id="${id}-ds" data-tim-ds hidden></div></div>`;
const timKiem = (cls = '') => `<form class="search ${cls}" action="${url('nha-dat/')}" method="get">
  <div class="fld fld-q"><span>Từ khóa</span>${oTim('tim-ds')}</div>
  ${chon('quan', [['', 'Tất cả quận']].concat(QUAN.map(q => [slug(q), q])), 'Quận')}
  <div data-khung-loai>${chon('chon', [['', 'Tất cả'], ...BA_LOAI], 'Loại hình')}<div class="ht" data-ht hidden><label><input type="checkbox" value="coi">Đã cơi nới</label><label><input type="checkbox" value="goc">Nguyên bản</label></div></div>
  <div class="fld fld-gia"><span>Khoảng giá</span><button type="button" class="gia-mo" data-gia-mo aria-expanded="false">Mọi mức giá</button>
    <div class="gia-bang" data-gia-bang hidden><div data-gia-muc></div><p class="gia-go"><label for="gia-tu">Từ</label><input id="gia-tu" name="tu" inputmode="decimal" autocomplete="off"><label for="gia-den">đến</label><input id="gia-den" name="den" inputmode="decimal" autocomplete="off"><span>tỷ</span></p><small class="loi-gia" role="alert" hidden></small></div></div>
  <button class="btn btn-primary" type="submit">Tìm nhà</button>
</form>`;
/* ---------- các trang ---------- */
// Trang chủ và trang danh sách CÙNG MỘT THÂN: bấm Bán gấp, Nhà phố, Chung cư, Tập thể là đổi tại chỗ, không tải lại trang (người dùng chốt 25/12). chi-chu, chi-ds: phần chỉ hiện ở Trang chủ / ở danh sách
const daDS = () => `<section class="page-head chi-ds"><div class="wrap"><h1 data-h1>Mua bán nhà đất Hà Nội</h1></div></section>`;
function thanChung(ds) {
  const theoQuan = QUAN.map(q => [q, ds.filter(x => x.d === q).length]);
  return `
<section class="hero hero-gon chi-chu">
  <div class="wrap">
    <h1>Tìm nhà ở Hà Nội, <span>đúng giá – đúng pháp lý</span></h1>
    <p class="hero-sub"><span data-tong>${ds.length}</span> căn đang bán tại ${new Set(ds.map(x => x.d)).size} quận nội thành, cập nhật mỗi ngày.</p>
    <form class="tim-gon" action="${url('nha-dat/')}" method="get" role="search">${oTim('tim-chu')}<button class="btn btn-primary" type="submit">Tìm nhà</button></form>
    <a class="nut-nc" href="${url(NC)}"><span><b>Tìm nhà theo nhu cầu</b><small>A/c điền Giá, Khu vực, Mục đích, web sẽ hỗ trợ tìm</small></span><i aria-hidden="true">›</i></a>
    ${oLoai(ds)}
  </div>
</section>
${daDS()}
${khungDanhSach(ghimChu(ds), 'data-chung data-trang-chu', `<h2 class="dau-ds">Tất cả nhà đang bán <span><i data-dem="">${ds.length}</i> căn</span></h2>`)}
<section class="wrap sec chi-chu">
  <div class="sec-head"><h2>Nhà đất theo quận</h2><a href="${url('khu-vuc/')}">Tất cả khu vực →</a></div>
  <div class="areas">${theoQuan.map(([q, n]) => `<a class="area" href="${url('khu-vuc/' + slug(q) + '/')}"><b>${esc(q)}</b><span>${n} tin</span></a>`).join('')}</div>
</section>
<section class="wrap sec cta chi-chu">
  <div class="cta-text"><h2>A/c muốn bán hoặc ký gửi nhà?</h2><p>Xin vui lòng để lại nhu cầu và số điện thoại, bên em sẽ liên hệ lại ngay để tư vấn và hỗ trợ.</p></div>
  ${formLienHe()}
</section>${cfg.hotline || cfg.zalo ? `
<section class="wrap sec lh-em chi-chu">
  <h2>Liên hệ với em</h2>
  <p>Anh chị cứ gọi, nhắn Zalo cho em bất kỳ thời gian nào, 24/7 tất cả các ngày trong tuần.</p>
  <span class="lh-247">Hỗ trợ 24/7</span>
  ${cfg.hotline ? `<a class="lh-so" href="${telHref(cfg.hotline)}">${esc(cfg.hotline)}</a>` : ''}
  <div class="lh-nut">${cfg.hotline ? `<a class="btn lh-goi" href="${telHref(cfg.hotline)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h3.6l1.7 4.4-2.2 1.6a12.5 12.5 0 0 0 6.4 6.4l1.6-2.2 4.4 1.7V19a1.9 1.9 0 0 1-2 1.9A16.6 16.6 0 0 1 3.1 5.5a1.9 1.9 0 0 1 1.9-2z"/></svg>Gọi ngay</a>` : ''}${cfg.zalo ? `<a class="btn lh-zalo" href="${zaloHref(cfg.zalo)}"><i aria-hidden="true">Zalo</i>Nhắn Zalo</a>` : ''}</div>
</section>` : ''}`;
}
function trangChu(ds) {
  return trang({
    lop: 'o-chu', path: '', title: `${cfg.name} – Mua bán nhà đất Hà Nội`,
    desc: `Mua bán nhà phố, chung cư, tập thể tại Hà Nội. ${ds.length} tin đang bán, cập nhật hằng ngày, pháp lý rõ ràng.`,
    jsonld: { '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: cfg.name, url: daydu(url('')) || undefined, image: daydu(url('anh-bia.jpg')) || undefined, areaServed: 'Hà Nội',
      telephone: cfg.hotline || undefined, address: { '@type': 'PostalAddress', addressLocality: 'Hà Nội', addressCountry: 'VN', streetAddress: cfg.diaChi || undefined } },
    body: thanChung(ds),
  });
}

// ⭐ Trang chủ: tin nổi bật đứng đầu 3 ngày kể từ lúc đăng, tối đa 3 căn (người dùng chốt 26/12); app.js xếp lại y như vậy lúc khách mở
function ghimChu(ds) { const d = ds.filter(x => x.gap.length && Date.now() - x.ts < 3 * 864e5).sort((a, b) => b.ts - a.ts).slice(0, 3); return [...d, ...ds.filter(x => !d.includes(x))]; }
// danh sách + bộ lọc: Trang chủ (dòng tên mục "Tất cả nhà đang bán" có luôn nút Bộ lọc), trang từng loại, trang quận dùng chung
function khungDanhSach(ds, loc, dau = '') {
  return `<section class="wrap list-layout xem-bang" data-list ${loc}>
  ${dau}
  <button class="btn nut-loc" type="button" data-mo-loc aria-expanded="false">Bộ lọc</button>
  <aside class="filters">${timKiem('search-side')}
    <label class="fld"><span>Sắp xếp</span><select name="sort" data-sort>
      ${XEP.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}
    </select></label>
  </aside>
  <div>
    <div class="loc-con" data-loc-con role="group" aria-label="Chọn loại chi tiết" hidden></div>
    ${NUT_KIEU}
    ${DAU_BANG}
    <div class="khung-luot" data-khung-luot><div class="grid" data-grid>${ds.slice(0, 8).map(theBang).join('')}</div></div>
    <nav class="so-trang" data-so-trang aria-label="Chuyển trang" hidden></nav>
    <p class="cuoi-nc"><a href="${url(NC)}"><span>Chưa thấy căn ưng ý?</span> <b>Tìm nhà theo nhu cầu <i aria-hidden="true">→</i></b></a></p>
    <p class="empty" data-empty hidden>Chưa có tin phù hợp. Hãy nới khoảng giá hoặc <a href="${url('lien-he/')}">để lại nhu cầu</a> – chúng tôi sẽ tìm giúp.</p>
  </div>
</section>`;
}

// đường đi "Trang chủ › Cầu Giấy › Nhà riêng Xuân Thủy" cho Google hiện dưới kết quả tìm
const duongDi = (...ds) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Trang chủ', ''], ...ds].map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: daydu(url(p)) || undefined })) });
// danh sách chữ của mọi căn: trang chỉ bày 8 căn, Google cần đường dẫn tới đủ các căn. Khách bấm mới mở ra
const moiCan = (ds, ten) => ds.length > 8 ? `<section class="wrap sec moi-can"><details><summary>Danh sách đủ ${ds.length} căn ${esc(ten)}</summary><ul>${ds.map(x => `<li><a href="${url('tin/' + x.slug + '/')}">${esc(x.t)}</a> <span>${[x.area && String(x.area).replace('.', ',') + ' m²', giaTxt(x)].filter(Boolean).join(' · ')}</span></li>`).join('')}</ul></details></section>` : '';
const oQuan = ds => `<section class="wrap sec"><div class="sec-head"><h2>Xem theo quận</h2></div><div class="areas">${QUAN.map(q => `<a class="area" href="${url('khu-vuc/' + slug(q) + '/')}"><b>${esc(q)}</b><span>${ds.filter(x => x.d === q).length} tin</span></a>`).join('')}</div></section>`;
// ba trang riêng cho Google: người ta hay tìm "bán nhà phố Hà Nội", "bán chung cư Hà Nội"… (27/12)
const TRANG_LOAI = [['nhapho', 'nha-pho/', 'Nhà phố Hà Nội', 'Bán nhà phố Hà Nội', 'Nhà mặt phố, nhà riêng, nhà ngõ, đất, biệt thự, liền kề'], ['chungcu', 'chung-cu/', 'Căn hộ chung cư Hà Nội', 'Bán căn hộ chung cư Hà Nội', 'Căn hộ chung cư từ studio tới 4 phòng ngủ'], ['tapthe', 'tap-the/', 'Căn hộ tập thể Hà Nội', 'Bán căn hộ tập thể Hà Nội', 'Căn hộ tập thể đủ các tầng, căn cơi nới và nguyên bản']];
function trangDanhSach(ds, { tieuDe, moTa, p, loc = '', h1, duoi = '' }) {
  return trang({
    path: p, title: tieuDe, desc: moTa, jsonld: duongDi([h1, p]),
    body: `<section class="page-head"><div class="wrap"><h1 data-h1>${esc(h1)}</h1><p>${esc(moTa)}</p></div></section>
${khungDanhSach(ds, loc)}${duoi}`,
  });
}

function trangTin(x, ds) {
  return trang({ path: 'tin/' + x.slug + '/', title: tieuDe(x), desc: moTaTin(x), anh: biaPho(x) ? daydu(biaPho(x)) : x.anh[0], ma: x.id, h: x.h,
    jsonld: [duongDi([x.d, 'khu-vuc/' + slug(x.d) + '/'], [x.t, 'tin/' + x.slug + '/']), { '@context': 'https://schema.org', '@type': 'RealEstateListing', name: x.t, description: x.bai.replace(/\n+/g, ' '),
      url: daydu(url('tin/' + x.slug + '/')) || undefined, datePosted: x.ngay || undefined, image: x.anh.length ? x.anh : undefined,
      offers: x.price && x.cat !== 'chothue' ? { '@type': 'Offer', price: Math.round(x.price * 1e9), priceCurrency: 'VND' } : undefined,
      about: { '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: x.diaChi, addressLocality: x.d, addressRegion: 'Hà Nội', addressCountry: 'VN' } } }],
    body: thanTin(x, ds) });
}

function trangLienHe() {
  return trang({
    path: 'lien-he/', jsonld: duongDi(['Liên hệ', 'lien-he/']), title: `Liên hệ – ${cfg.name}`, desc: 'Tư vấn mua nhà, hẹn xem nhà và ký gửi bán nhà đất tại Hà Nội.',
    body: `
<section class="page-head"><div class="wrap"><nav class="crumb"><a href="${url('')}">Trang chủ</a> › Liên hệ</nav><h1>Liên hệ & ký gửi</h1>
<p>Cần tìm nhà theo tài chính, hẹn xem nhà hay muốn ký gửi bán – để lại thông tin, chúng tôi sẽ gọi lại.</p></div></section>
<section class="wrap contact">
  <div class="contact-info">
    ${cfg.hotline ? `<p class="big-line"><i class="ic-goi" aria-hidden="true"></i><a href="${telHref(cfg.hotline)}">${esc(cfg.hotline)}</a></p>` : ''}
    ${cfg.zalo ? `<p class="big-line">💬 <a href="${zaloHref(cfg.zalo)}">Zalo ${esc(cfg.zalo)}</a></p>` : ''}
    ${cfg.email ? `<p>✉️ <a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></p>` : ''}
    <p>📍 ${esc(cfg.diaChi || 'Hà Nội')}</p>
    <h3>Ký gửi nhà đất</h3>
    <p>Chúng tôi chụp ảnh, viết tin và đăng bán miễn phí; chỉ thu phí khi giao dịch thành công.</p>
  </div>
  ${formLienHe()}
</section>`,
  });
}

// Tìm nhà theo nhu cầu: khách bấm chọn, máy khách tự lọc (assets/nhu-cau.js). nhu-cau.json là các căn lúc dựng web, app.js đọc bảng hàng mới rồi cập nhật
const nhuCau = require('./assets/nhu-cau.js'), gonNC = x => { const y = { ...x, anh: x.anh.slice(0, 3), ngu: nhuCau.phongNgu(x) }; for (const k of ['bai', 'td', 'dau', 'legal', 'ngay', 'con', 'trung', 'diaChi']) delete y[k]; return y; };   // bỏ các ô trang nhu cầu không dùng (27/12)
function trangNhuCau() {
  return trang({ path: NC, nc: 1, jsonld: duongDi(['Tìm nhà theo nhu cầu', NC]), title: `Tìm nhà theo nhu cầu | ${cfg.name}`, desc: 'Chọn mức tài chính, khu vực, loại nhà: xem ngay các căn phù hợp tại Hà Nội. Không cần để lại số điện thoại.',
    body: `<div class="wrap"><div class="nc-dau"><h1>Tìm nhà theo nhu cầu</h1><button type="button" class="nc-dong" data-lui aria-label="Thoát, về chỗ đang xem trước đó">✕</button></div>
<div data-nhu-cau="${url('nhu-cau.json')}?v=${LUC}"><p class="nc-trong" role="status">Đang tải…</p></div></div>` });
}

/* ---------- chạy ---------- */
async function main() {
  const ds = await docTin();
  const daTao = new Set(), ghi = (p, html) => { const f = path.join(OUT, p), d = path.dirname(f); if (!daTao.has(d)) { fs.mkdirSync(d, { recursive: true }); daTao.add(d); } fs.writeFileSync(f, html); };
  // chép thư mục ảnh: tấm nào đã có, cùng cỡ và không cũ hơn thì khỏi chép lại
  const chep = (tu, den) => { fs.mkdirSync(den, { recursive: true }); for (const e of fs.readdirSync(tu, { withFileTypes: true })) { const a = path.join(tu, e.name), b = path.join(den, e.name); if (e.isDirectory()) { chep(a, b); continue; } const x = fs.statSync(a), y = fs.statSync(b, { throwIfNoEntry: false }); if (!y || y.size !== x.size || y.mtimeMs < x.mtimeMs) fs.copyFileSync(a, b); } };
  const urls = [''], ngay = {};
  /* ⭐ Kho lớn vẫn nhẹ (người dùng duyệt 27/12): khách chỉ tải sổ số liệu gọn để lọc, sắp xếp (assets/so-kho.js); thẻ của căn nào sắp hiện mới tải, mỗi ngăn 32 căn (the/<số>.json).
     Ngăn đánh số từ căn cũ nhất nên thêm căn mới không làm xê dịch ngăn cũ. Chữ để tìm: tim-0.json (tên, đặc điểm), tim.json (cả bài), chỉ tải khi khách gõ */
  const NGAN = 32, the1 = ds.map(x => theBang(x).trim()), dauTep = t => nho.md5(t).slice(0, 6), oDau = (h, k) => { const m = new RegExp(' data-' + k + '="([^"]*)"').exec(h); return m ? m[1].replace(/&(amp|lt|gt|quot|#39);/g, (_, c) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[c]) : ''; };
  const tu = { cat: [], kieu: [], quan: [], con: [], pho: [] }, soTu = (k, v) => { let i = tu[k].indexOf(v); if (i < 0) i = tu[k].push(v) - 1; return i; };
  const dong = ds.map((x, i) => { const d = k => oDau(the1[i], k); return [d('ma'), soTu('cat', d('cat')), soTu('kieu', d('kieu-nha')), soTu('kieu', d('kieu-phu')), d('gap') ? +d('ts') || 1 : 0, soTu('con', d('con')), d('gia') === '' ? '' : +d('gia'), +d('dt') || 0, soTu('quan', d('quan')), d('ngay'), soTu('pho', d('pho')), d('h')]; });
  const ngan = []; ds.forEach((x, i) => { const n = Math.floor((ds.length - 1 - i) / NGAN); (ngan[n] = ngan[n] || {})[x.id] = [the1[i], gonAnh(x)]; });
  const lo = ngan.map((o, n) => { const t = JSON.stringify(o); ghi('the/' + n + '.json', t); return dauTep(t); });
  const kho = 'window.SO_KHO=' + JSON.stringify({ luc: LUC, ngan: NGAN, lo, tu, dong }).replace(/\u2028|\u2029/g, ' ') + ';'; KHO_PB = nho.md5(kho).slice(0, 8);
  ghi('tim-0.json', JSON.stringify(Object.fromEntries(ds.map((x, i) => [x.id, '-' + oDau(the1[i], 'text') + '-']))));
  // sổ ảnh chia 100 ngăn theo 2 số cuối của mã: vuốt ảnh ở trang bài, trang nhu cầu chỉ tải ngăn cần
  { const a = {}; ds.forEach(x => { const k = x.id.slice(-2); (a[k] = a[k] || {})[x.id] = gonAnh(x); }); for (const k in a) ghi('anh/' + k + '.json', JSON.stringify(a[k])); }

  ghi('index.html', trangChu(ds));
  // không kèm bộ lọc thì về Trang chủ: Tất cả và Trang chủ đã gộp làm một
  ghi('nha-dat/index.html', trang({ lop: 'o-ds cho-loc', path: 'nha-dat/', goc: '', title: `Mua bán nhà đất Hà Nội – ${ds.length} tin | ${cfg.name}`, desc: 'Nhà phố, chung cư, tập thể đang bán tại các quận Hà Nội. Lọc theo quận, loại nhà, khoảng giá.',
    body: `<script>if (!location.search && !location.hash) location.replace(${JSON.stringify(url(''))});</script>` + thanChung(ds) }));

  const khuVuc = QUAN.map(q => [q, ds.filter(x => x.d === q)]);
  ghi('khu-vuc/index.html', trang({ path: 'khu-vuc/', jsonld: duongDi(['Khu vực', 'khu-vuc/']), title: `Nhà đất theo quận Hà Nội | ${cfg.name}`, desc: `${ds.length} căn nhà phố, chung cư, tập thể đang bán, xếp theo 13 quận Hà Nội. Chọn quận để xem giá, diện tích và ảnh từng căn.`,
    body: `<section class="page-head"><div class="wrap"><nav class="crumb"><a href="${url('')}">Trang chủ</a> › Khu vực</nav><h1>Nhà đất theo quận</h1></div></section>
<section class="wrap sec"><div class="areas">${khuVuc.map(([q, l]) => `<a class="area" href="${url('khu-vuc/' + slug(q) + '/')}"><b>${esc(q)}</b><span>${l.length} tin</span></a>`).join('')}</div></section>
<section class="wrap sec"><div class="sec-head"><h2>Theo loại nhà</h2></div><div class="areas">${TRANG_LOAI.map(([k, p, h1]) => `<a class="area" href="${url(p)}"><b>${h1}</b><span>${ds.filter(x => x.cat === k).length} tin</span></a>`).join('')}</div></section>` }));
  urls.push('khu-vuc/');
  for (const [q, l] of khuVuc) {
    const p = 'khu-vuc/' + slug(q) + '/';
    ghi(p + 'index.html', trangDanhSach(l, { p, h1: `Nhà đất ${q}`, loc: `data-fixed-quan="${slug(q)}"`, duoi: moiCan(l, 'tại ' + q),
      tieuDe: `Mua bán nhà đất ${q}, Hà Nội – ${l.length} tin | ${cfg.name}`,
      moTa: `Nhà phố, chung cư, tập thể đang bán tại quận ${q}, Hà Nội. Thông tin diện tích, giá, pháp lý rõ ràng.` }));
    urls.push(p);
  }
  for (const [k, p, h1, ten, gi] of TRANG_LOAI) {
    const l = ds.filter(x => x.cat === k); if (!l.length) continue;
    ghi(p + 'index.html', trangDanhSach(l, { p, h1, loc: `data-loai-dau="${k}"`, tieuDe: `${ten} – ${l.length} căn | ${cfg.name}`, moTa: `${gi} đang bán tại Hà Nội. ${l.length} căn có ảnh, giá, diện tích, cập nhật hằng ngày.`, duoi: oQuan(l) })); urls.push(p);
  }
  for (const x of ds) { ngay[urls.length] = /^\d{4}-\d\d-\d\d$/.test(x.ngay || '') ? x.ngay : ''; urls.push('tin/' + x.slug + '/'); }
  // trang bài phụ thuộc căn đó và 3 căn gợi ý; giờ dựng thì điền lại mỗi lượt
  const DL = '"luc":' + LUC, dauX = new Map(ds.map(x => [x.id, nho.md5(JSON.stringify(x))])), chung = [COGAP, LOAI.map(l => l[0]), new Date().getFullYear()].join();
  nho.trang(ds.map(x => ({ id: x.id, dau: nho.md5([chung, dauX.get(x.id), ...ganNhau(x, ds).map(y => dauX.get(y.id))].join('|')), dung: () => trangTin(x, ds).replace(DL, '"luc":@@'), ghi: h => ghi('tin/' + x.slug + '/index.html', h.replace('"luc":@@', DL)) })));
  ghi('lien-he/index.html', trangLienHe()); urls.push('lien-he/');
  // biểu tượng ngoài màn hình điện thoại: mở như app riêng, bấm bao nhiêu lần cũng chỉ một cửa sổ (người dùng nhờ 27/12)
  ghi('manifest.json', JSON.stringify({ id: './', name: 'Hoàng Hiệp Realty', short_name: 'Hoàng Hiệp', start_url: './', scope: './', display: 'standalone', launch_handler: { client_mode: 'focus-existing' }, background_color: '#ffffff', theme_color: '#ffffff', lang: 'vi', icons: [192, 512].map(n => ({ src: 'app-icon-' + n + '.png', sizes: n + 'x' + n, type: 'image/png' })) }));
  ghi(NC + 'index.html', trangNhuCau()); urls.push(NC); { const chu = {}; ds.forEach(x => { chu[x.id] = '-' + slug([x.t, x.d, x.diaChi, x.pho, x.legal, ...(x.feats || []), x.bai].join(' ')) + '-'; }); ghi('tim.json', JSON.stringify(chu)); }
  ghi('nhu-cau.json', JSON.stringify({ luc: LUC, ds: ds.map(gonNC) }));
  ghi('404.html', trang({ path: '404.html', an: 1, title: 'Không tìm thấy trang', desc: 'Trang không tồn tại.',
    body: `<section class="wrap sec" data-404 style="text-align:center"><h1>Không tìm thấy trang</h1><p data-loi><a href="${url('')}">Xem các căn đang bán →</a></p></section>
<script>/* link của một căn: báo đang tải NGAY, không để khách thấy chữ "không tìm thấy" rồi bỏ đi */
if (/\\/tin\\/(?:[^/]*-)?[a-z]{2,5}\\d{3,6}\\/?$/i.test(location.pathname)) { document.title = 'Đang tải thông tin căn nhà…'; document.querySelector('[data-404]').innerHTML = '<div class="dang-tai" role="status"><div class="o-cho anh"></div><h1>Đang tải ảnh và giá căn nhà…</h1><p data-loi>Anh/chị chờ vài giây nhé.</p><div class="o-cho"></div><div class="o-cho ngan"></div></div>'; }</script>` }));

  for (const f of fs.readdirSync(path.join(ROOT, 'assets'))) ghi('assets/' + f, fs.readFileSync(path.join(ROOT, 'assets', f))); ghi('assets/so-kho.js', kho);
  chep(path.join(ROOT, 'anh-tuyen-pho'), path.join(OUT, 'anh-tuyen-pho'));   // ảnh thật dọc phố, ngõ, dùng chung cho tin thiếu ảnh cùng phố
  for (const t of Object.values(cfg.matPho)) fs.copyFileSync(path.join(TU_VE, t + '.jpg'), path.join(OUT, 'anh-tuyen-pho', t + '.jpg'));
  chep(path.join(ROOT, 'anh-minh-hoa'), path.join(OUT, 'anh-minh-hoa'));   // ảnh minh họa AI cho tin dưới 3 ảnh
  for (const d of ['anh-tuyen-pho', 'anh-minh-hoa']) { const o = path.join(OUT, d), n = path.join(o, 'nho'); fs.mkdirSync(n, { recursive: true }); for (const f of fs.readdirSync(o)) if (/\.jpg$/.test(f) && !f.startsWith('mp-') && !fs.existsSync(path.join(n, f))) fs.copyFileSync(path.join(o, f), path.join(n, f)); }   // ảnh chưa có bản nhỏ thì dùng tạm bản to, không để ảnh vỡ
  fs.cpSync(path.join(ROOT, 'goc'), OUT, { recursive: true });   // trang Đăng tin + biểu tượng
  ghi('can.json', JSON.stringify(Object.fromEntries(ds.flatMap(x => [x.id, ...(x.trung || [])].map(m => [m, x.slug])))));   // link kiểu cũ #can/MÃ -> trang của căn
  ghi('robots.txt', `User-agent: *\nAllow: /\nDisallow: ${url('dang-tin.html')}\n${daydu(url('')) ? `Sitemap: ${daydu(url('sitemap.xml'))}\n` : ''}`);
  if (daydu(url(''))) ghi('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u, i) => `  <url><loc>${esc(daydu(url(u)))}</loc>${ngay[i] ? `<lastmod>${ngay[i]}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
  ghi('.nojekyll', '');
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'doi=' + (nho.dem.doi ? 1 : 0) + '\n');
  console.log(`Dựng lại ${nho.dem.trang} trang bài, soạn lại ${nho.dem.soan} căn; phần còn lại dùng bản đã nhớ`);
  console.log(`Đã tạo ${urls.length} trang (${ds.length} tin) → ${path.relative(process.cwd(), OUT) || OUT}`);
}

main().catch(e => { console.error('Lỗi:', e.message); process.exit(1); });
