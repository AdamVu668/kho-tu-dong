/* =====================================================================
   WEBSITE BÁN NHÀ ĐẤT HÀ NỘI – SINH TRANG TĨNH
   - Đọc tin: biến LISTINGS_URL / listingsUrl trong site.config.json (JSON từ Google Sheet)
     hoặc LISTINGS_FILE; nếu không có thì dùng data/sample-listings.json (dữ liệu mẫu)
   - Sinh ra thư mục web/dist: trang chủ, danh sách có bộ lọc, trang từng tin,
     trang theo quận, liên hệ, sitemap.xml, robots.txt
   Chạy: node web/build.js   → mở web/dist/index.html (hoặc: npm run web:dev)
   ===================================================================== */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'dist');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const BASE = (process.env.BASE_PATH || cfg.basePath || '/').replace(/\/?$/, '/');
const SITE = (process.env.SITE_URL || cfg.siteUrl || '').replace(/\/$/, '');
const QUAN = ['Hoàn Kiếm', 'Ba Đình', 'Đống Đa', 'Hai Bà Trưng', 'Cầu Giấy', 'Thanh Xuân', 'Tây Hồ', 'Nam Từ Liêm',
  'Bắc Từ Liêm', 'Hà Đông', 'Long Biên', 'Hoàng Mai', 'Thanh Trì'];
const LOAI = [['nhapho', 'Nhà phố'], ['chungcu', 'Chung cư'], ['tapthe', 'Tập thể']];
const GIA = [['', 'Mọi mức giá'], ['0-3', 'Dưới 3 tỷ'], ['3-5', '3 – 5 tỷ'], ['5-10', '5 – 10 tỷ'], ['10-20', '10 – 20 tỷ'], ['20-', 'Trên 20 tỷ']];

/* ---------- tiện ích ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const so = v => String(Math.round(v * 100) / 100).replace('.', ',');
const giaTxt = p => p == null || p === '' ? 'Thỏa thuận' : +p >= 1 ? so(+p) + ' tỷ' : so(+p * 1000) + ' triệu';
const giaM2 = x => x.price && x.area ? so(Math.round(x.price * 1000 / x.area * 10) / 10) + ' tr/m²' : '';
const ngayTxt = d => { const m = String(d || '').match(/(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
const url = p => BASE + p.replace(/^\//, '');
const telHref = s => 'tel:' + String(s).replace(/[^\d+]/g, '');
const zaloHref = s => 'https://zalo.me/' + String(s).replace(/\D/g, '');

/* ---------- đọc dữ liệu ---------- */
async function docTin() {
  const nguon = process.env.LISTINGS_URL || cfg.listingsUrl;
  let raw, mau = false;
  if (nguon) {
    const r = await fetch(nguon, { redirect: 'follow' });
    if (!r.ok) throw new Error('Không tải được tin: HTTP ' + r.status);
    raw = await r.json();
  } else if (process.env.LISTINGS_FILE) {
    raw = JSON.parse(fs.readFileSync(process.env.LISTINGS_FILE, 'utf8'));
  } else {
    raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'sample-listings.json'), 'utf8'));
    mau = true;
  }
  const items = Array.isArray(raw) ? raw : raw.items || raw.data || [];
  const daSlug = new Set();
  return {
    mau: mau || !!raw.sample,
    items: items.filter(x => x && x.id && x.t && !x.sold).map(x => {
      let s = slug(x.t + ' ' + (x.d || '')) || 'tin';
      if (daSlug.has(s)) s += '-' + slug(x.id).slice(-6);
      daSlug.add(s);
      const anh = (x.anh || x.images || []).map(a => typeof a === 'string' ? a : a && (a.url || a.src)).filter(Boolean)
        .map(a => /^(https?:)?\/\//.test(a) ? a : url(a));          // ảnh nằm cùng web (anh/...) → thêm đường dẫn gốc
      return { ...x, slug: s, anh, price: x.price === '' || x.price == null ? null : +x.price, area: +x.area || null };
    }).sort((a, b) => String(b.ngay || '').localeCompare(String(a.ngay || ''))),
  };
}

/* ---------- khung trang ---------- */
function trang({ title, desc, path: p, body, jsonld, mau }) {
  const canon = SITE ? SITE + url(p) : '';
  const lienHe = [cfg.hotline && `<a class="btn btn-call" href="${telHref(cfg.hotline)}">📞 ${esc(cfg.hotline)}</a>`,
    cfg.zalo && `<a class="btn btn-zalo" href="${zaloHref(cfg.zalo)}" target="_blank" rel="noopener">Zalo</a>`].filter(Boolean).join('');
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${canon ? `<link rel="canonical" href="${esc(canon)}">` : ''}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="vi_VN">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${url('assets/styles.css')}">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
${mau ? '<div class="sample-bar">Đang hiển thị <b>dữ liệu mẫu</b> để xem thử giao diện – chưa phải tin rao thật.</div>' : ''}
<header class="top">
  <div class="wrap top-in">
    <a class="logo" href="${url('')}"><span class="logo-mark">HH</span><span>${esc(cfg.name)}</span></a>
    <nav class="nav">
      <a href="${url('nha-dat/')}">Mua bán</a>
      <a href="${url('nha-dat/?loai=nhapho')}">Nhà phố</a>
      <a href="${url('nha-dat/?loai=chungcu')}">Chung cư</a>
      <a href="${url('khu-vuc/')}">Khu vực</a>
      <a href="${url('lien-he/')}">Liên hệ</a>
    </nav>
    <div class="top-cta">${lienHe || `<a class="btn btn-call" href="${url('lien-he/')}">Ký gửi / Tư vấn</a>`}</div>
  </div>
</header>
<main>
${body}
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <div>
      <div class="logo"><span class="logo-mark">HH</span><span>${esc(cfg.name)}</span></div>
      <p>${esc(cfg.slogan)}</p>
      ${cfg.diaChi ? `<p>📍 ${esc(cfg.diaChi)}</p>` : ''}
      ${cfg.hotline ? `<p>📞 <a href="${telHref(cfg.hotline)}">${esc(cfg.hotline)}</a></p>` : ''}
      ${cfg.email ? `<p>✉️ <a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></p>` : ''}
    </div>
    <div>
      <h4>Khu vực</h4>
      <ul class="foot-links">${QUAN.slice(0, 8).map(q => `<li><a href="${url('khu-vuc/' + slug(q) + '/')}">Nhà đất ${esc(q)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h4>Loại hình</h4>
      <ul class="foot-links">${LOAI.map(([k, v]) => `<li><a href="${url('nha-dat/?loai=' + k)}">${v}</a></li>`).join('')}
      <li><a href="${url('lien-he/')}">Ký gửi nhà đất</a></li></ul>
    </div>
  </div>
  <div class="wrap copy">© ${new Date().getFullYear()} ${esc(cfg.name)}. Thông tin tin đăng mang tính tham khảo, vui lòng liên hệ để xác nhận.</div>
</footer>
${cfg.hotline ? `<a class="float-call" href="${telHref(cfg.hotline)}" aria-label="Gọi hotline">📞</a>` : ''}
<script>window.SITE=${JSON.stringify({ leadUrl: cfg.leadUrl || '', hotline: cfg.hotline || '', zalo: cfg.zalo || '' })};</script>
<script src="${url('assets/app.js')}" defer></script>
</body>
</html>`;
}

/* ---------- thẻ tin ---------- */
function the(x) {
  const thongSo = [x.area && `${so(x.area)} m²`, x.floors && `${x.floors} tầng`, x.front && `MT ${so(x.front)} m`, x.rooms].filter(Boolean);
  const nhan = x.type || x.catName || '';
  return `<article class="card" data-cat="${esc(x.cat)}" data-quan="${esc(slug(x.d))}" data-gia="${x.price ?? ''}" data-dt="${x.area ?? ''}" data-ngay="${esc(x.ngay || '')}" data-text="${esc(slug([x.t, x.d, x.diaChi, x.type, x.catName].join(' ')))}">
  <a class="card-img ph-${esc(x.cat)}" href="${url('tin/' + x.slug + '/')}">
    ${x.anh[0] ? `<img src="${esc(x.anh[0])}" alt="${esc(x.t)}" loading="lazy">` : '<span class="ph-icon" aria-hidden="true"></span>'}
    ${nhan ? `<span class="tag">${esc(nhan)}</span>` : ''}
  </a>
  <div class="card-body">
    <h3><a href="${url('tin/' + x.slug + '/')}">${esc(x.t)}</a></h3>
    <p class="loc">📍 ${esc(x.diaChi || x.d)}</p>
    <ul class="specs">${thongSo.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
    <div class="card-foot">
      <span class="price">${giaTxt(x.price)}</span>
      <span class="ppm">${giaM2(x)}</span>
    </div>
  </div>
</article>`;
}

/* ---------- form tìm kiếm & form liên hệ ---------- */
const chon = (name, opts, label) => `<label class="fld"><span>${label}</span><select name="${name}">${opts.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select></label>`;
const timKiem = (cls = '') => `<form class="search ${cls}" action="${url('nha-dat/')}" method="get">
  <label class="fld fld-q"><span>Từ khóa</span><input name="q" placeholder="Tên phố, dự án, toà nhà…"></label>
  ${chon('quan', [['', 'Tất cả quận']].concat(QUAN.map(q => [slug(q), q])), 'Quận')}
  ${chon('loai', [['', 'Tất cả loại']].concat(LOAI), 'Loại nhà')}
  ${chon('gia', GIA, 'Khoảng giá')}
  <button class="btn btn-primary" type="submit">Tìm nhà</button>
</form>`;
const formLienHe = (tin = '') => `<form class="lead" data-tin="${esc(tin)}">
  <h3>${tin ? 'Hẹn xem nhà / hỏi thêm' : 'Để lại thông tin, chúng tôi gọi lại'}</h3>
  <label class="fld"><span>Họ tên</span><input name="ten" required maxlength="80" autocomplete="name"></label>
  <label class="fld"><span>Số điện thoại</span><input name="sdt" required inputmode="tel" pattern="(\\+?84|0)[0-9 .]{8,12}" autocomplete="tel" placeholder="09xx xxx xxx"></label>
  <label class="fld"><span>Nhu cầu</span><select name="nhuCau"><option>Mua nhà</option><option>Hẹn xem nhà</option><option>Ký gửi bán nhà</option><option>Tư vấn pháp lý</option></select></label>
  <label class="fld"><span>Ghi chú</span><textarea name="ghiChu" rows="3" maxlength="500" placeholder="Khu vực, tài chính, thời gian rảnh…"></textarea></label>
  <button class="btn btn-primary" type="submit">Gửi yêu cầu</button>
  <p class="lead-msg" role="status"></p>
</form>`;

/* ---------- các trang ---------- */
function trangChu(ds, mau) {
  const theoQuan = QUAN.map(q => [q, ds.filter(x => x.d === q).length]);
  return trang({
    mau, path: '', title: `${cfg.name} – Mua bán nhà đất Hà Nội`,
    desc: `Mua bán nhà phố, chung cư, tập thể tại Hà Nội. ${ds.length} tin đang bán, cập nhật hằng ngày, pháp lý rõ ràng.`,
    jsonld: { '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: cfg.name, url: SITE || undefined,
      telephone: cfg.hotline || undefined, address: { '@type': 'PostalAddress', addressLocality: 'Hà Nội', addressCountry: 'VN', streetAddress: cfg.diaChi || undefined } },
    body: `
<section class="hero">
  <div class="wrap">
    <h1>Tìm nhà ở Hà Nội,<br><span>đúng giá – đúng pháp lý</span></h1>
    <p class="hero-sub">${ds.length} căn đang bán tại ${new Set(ds.map(x => x.d)).size} quận nội thành, cập nhật mỗi ngày.</p>
    ${timKiem('search-hero')}
    <div class="quick">${LOAI.map(([k, v]) => `<a href="${url('nha-dat/?loai=' + k)}">${v}</a>`).join('')}
      ${GIA.slice(1, 4).map(([k, v]) => `<a href="${url('nha-dat/?gia=' + k)}">${v}</a>`).join('')}</div>
  </div>
</section>
<section class="wrap sec">
  <div class="sec-head"><h2>Tin mới cập nhật</h2><a href="${url('nha-dat/')}">Xem tất cả →</a></div>
  <div class="grid">${ds.slice(0, 6).map(the).join('')}</div>
</section>
<section class="wrap sec">
  <div class="sec-head"><h2>Nhà đất theo quận</h2><a href="${url('khu-vuc/')}">Tất cả khu vực →</a></div>
  <div class="areas">${theoQuan.map(([q, n]) => `<a class="area" href="${url('khu-vuc/' + slug(q) + '/')}"><b>${esc(q)}</b><span>${n} tin</span></a>`).join('')}</div>
</section>
<section class="wrap sec why">
  <div><h3>Pháp lý kiểm tra trước</h3><p>Mỗi căn đều ghi rõ tình trạng sổ đỏ, sổ hồng hoặc hợp đồng mua bán.</p></div>
  <div><h3>Giá sát thị trường</h3><p>Hiển thị đơn giá theo m² để dễ so sánh giữa các căn cùng khu vực.</p></div>
  <div><h3>Dẫn xem tận nơi</h3><p>Đặt lịch xem nhà theo giờ của bạn, có người hỗ trợ tới khi công chứng.</p></div>
</section>
<section class="wrap sec cta">
  <div class="cta-text"><h2>Bạn muốn bán hoặc ký gửi nhà?</h2><p>Để lại số điện thoại, chúng tôi gọi lại để định giá và đăng tin miễn phí.</p></div>
  ${formLienHe()}
</section>`,
  });
}

function trangDanhSach(ds, mau, { tieuDe, moTa, p, loc = '', h1 }) {
  return trang({
    mau, path: p, title: tieuDe, desc: moTa,
    body: `
<section class="page-head"><div class="wrap"><nav class="crumb"><a href="${url('')}">Trang chủ</a> › ${esc(h1)}</nav><h1>${esc(h1)}</h1><p>${esc(moTa)}</p></div></section>
<section class="wrap list-layout" data-list ${loc}>
  <aside class="filters">${timKiem('search-side')}
    <label class="fld"><span>Sắp xếp</span><select name="sort" data-sort>
      <option value="moi">Mới nhất</option><option value="gia-tang">Giá thấp → cao</option><option value="gia-giam">Giá cao → thấp</option><option value="dt-giam">Diện tích lớn nhất</option>
    </select></label>
  </aside>
  <div>
    <p class="count"><b data-count>${ds.length}</b> tin phù hợp</p>
    <div class="grid" data-grid>${ds.map(the).join('')}</div>
    <p class="empty" data-empty hidden>Chưa có tin phù hợp. Hãy nới khoảng giá hoặc <a href="${url('lien-he/')}">để lại nhu cầu</a> – chúng tôi sẽ tìm giúp.</p>
  </div>
</section>`,
  });
}

function trangTin(x, ds, mau) {
  const lq = ds.filter(y => y !== x && (y.d === x.d || y.cat === x.cat)).slice(0, 3);
  const bang = [['Loại hình', x.type || x.catName], ['Khu vực', x.d], ['Địa chỉ', x.diaChi], ['Diện tích', x.area && so(x.area) + ' m²'],
    ['Số tầng', x.floors], ['Mặt tiền', x.front && so(x.front) + ' m'], ['Phòng', x.rooms], ['Pháp lý', x.legal],
    ['Đơn giá', giaM2(x)], ['Ngày đăng', ngayTxt(x.ngay)]].filter(r => r[1]);
  const moTa = String(x.bai || x.desc || '').split(/\n+/).filter(Boolean);
  const descMeta = `${x.t}, ${x.d}. ${x.area ? so(x.area) + 'm², ' : ''}giá ${giaTxt(x.price)}. ${x.legal || ''}`.trim();
  return trang({
    mau, path: 'tin/' + x.slug + '/', title: `${x.t} – ${giaTxt(x.price)} | ${cfg.name}`, desc: descMeta,
    jsonld: { '@context': 'https://schema.org', '@type': 'RealEstateListing', name: x.t, description: moTa.join(' '),
      url: SITE ? SITE + url('tin/' + x.slug + '/') : undefined, datePosted: x.ngay || undefined, image: x.anh.length ? x.anh : undefined,
      offers: x.price ? { '@type': 'Offer', price: Math.round(x.price * 1e9), priceCurrency: 'VND' } : undefined,
      about: { '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: x.diaChi, addressLocality: x.d, addressRegion: 'Hà Nội', addressCountry: 'VN' } } },
    body: `
<section class="wrap detail">
  <nav class="crumb"><a href="${url('')}">Trang chủ</a> › <a href="${url('khu-vuc/' + slug(x.d) + '/')}">${esc(x.d)}</a> › ${esc(x.t)}</nav>
  <div class="gallery ph-${esc(x.cat)}" data-gallery>
    ${x.anh.length ? `<img class="g-main" src="${esc(x.anh[0])}" alt="${esc(x.t)}">
    ${x.anh.length > 1 ? `<div class="thumbs">${x.anh.map((a, i) => `<button type="button" data-src="${esc(a)}" aria-label="Ảnh ${i + 1}"><img src="${esc(a)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}`
      : '<span class="ph-icon" aria-hidden="true"></span><p class="ph-note">Ảnh đang được cập nhật</p>'}
  </div>
  <div class="detail-grid">
    <div>
      <h1>${esc(x.t)}</h1>
      <p class="loc">📍 ${esc(x.diaChi || x.d)}</p>
      <div class="price-row"><span class="price big">${giaTxt(x.price)}</span>${giaM2(x) ? `<span class="ppm">~ ${giaM2(x)}</span>` : ''}</div>
      <h2>Thông tin chính</h2>
      <table class="facts">${bang.map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join('')}</table>
      ${x.feats && x.feats.length ? `<ul class="chips">${x.feats.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
      <h2>Mô tả</h2>
      <div class="desc">${moTa.map(l => `<p>${esc(l)}</p>`).join('')}</div>
      <h2>Vị trí</h2>
      <div class="map"><iframe title="Bản đồ ${esc(x.t)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=${encodeURIComponent((x.diaChi || x.d) + ', Hà Nội')}&z=15&output=embed"></iframe></div>
      <p class="note">Vị trí trên bản đồ là khu vực tương đối; địa chỉ chính xác được cung cấp khi hẹn xem nhà.</p>
    </div>
    <aside class="side">
      <div class="side-box">
        <p class="side-price">${giaTxt(x.price)}</p>
        ${cfg.hotline ? `<a class="btn btn-primary btn-block" href="${telHref(cfg.hotline)}">📞 Gọi ${esc(cfg.hotline)}</a>` : ''}
        ${cfg.zalo ? `<a class="btn btn-zalo btn-block" href="${zaloHref(cfg.zalo)}" target="_blank" rel="noopener">Nhắn Zalo</a>` : ''}
        ${formLienHe(x.t + ' (' + x.id + ')')}
      </div>
    </aside>
  </div>
  ${lq.length ? `<div class="sec"><div class="sec-head"><h2>Có thể bạn quan tâm</h2></div><div class="grid">${lq.map(the).join('')}</div></div>` : ''}
</section>`,
  });
}

function trangLienHe(mau) {
  return trang({
    mau, path: 'lien-he/', title: `Liên hệ – ${cfg.name}`, desc: 'Tư vấn mua nhà, hẹn xem nhà và ký gửi bán nhà đất tại Hà Nội.',
    body: `
<section class="page-head"><div class="wrap"><nav class="crumb"><a href="${url('')}">Trang chủ</a> › Liên hệ</nav><h1>Liên hệ & ký gửi</h1>
<p>Cần tìm nhà theo tài chính, hẹn xem nhà hay muốn ký gửi bán – để lại thông tin, chúng tôi sẽ gọi lại.</p></div></section>
<section class="wrap contact">
  <div class="contact-info">
    ${cfg.hotline ? `<p class="big-line">📞 <a href="${telHref(cfg.hotline)}">${esc(cfg.hotline)}</a></p>` : ''}
    ${cfg.zalo ? `<p class="big-line">💬 <a href="${zaloHref(cfg.zalo)}" target="_blank" rel="noopener">Zalo ${esc(cfg.zalo)}</a></p>` : ''}
    ${cfg.email ? `<p>✉️ <a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></p>` : ''}
    <p>📍 ${esc(cfg.diaChi || 'Hà Nội')}</p>
    <h3>Ký gửi nhà đất</h3>
    <p>Chúng tôi chụp ảnh, viết tin và đăng bán miễn phí; chỉ thu phí khi giao dịch thành công.</p>
  </div>
  ${formLienHe()}
</section>`,
  });
}

/* ---------- chạy ---------- */
async function main() {
  const { items: ds, mau } = await docTin();
  fs.rmSync(OUT, { recursive: true, force: true });
  const ghi = (p, html) => { const f = path.join(OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
  const urls = [''];

  ghi('index.html', trangChu(ds, mau));
  ghi('nha-dat/index.html', trangDanhSach(ds, mau, { p: 'nha-dat/', h1: 'Mua bán nhà đất Hà Nội',
    tieuDe: `Mua bán nhà đất Hà Nội – ${ds.length} tin | ${cfg.name}`, moTa: 'Nhà phố, chung cư, tập thể đang bán tại các quận Hà Nội. Lọc theo quận, loại nhà, khoảng giá.' }));
  urls.push('nha-dat/');

  const khuVuc = QUAN.map(q => [q, ds.filter(x => x.d === q)]);
  ghi('khu-vuc/index.html', trang({ mau, path: 'khu-vuc/', title: `Nhà đất theo quận Hà Nội | ${cfg.name}`, desc: 'Danh sách nhà đất đang bán theo từng quận Hà Nội.',
    body: `<section class="page-head"><div class="wrap"><nav class="crumb"><a href="${url('')}">Trang chủ</a> › Khu vực</nav><h1>Nhà đất theo quận</h1></div></section>
<section class="wrap sec"><div class="areas">${khuVuc.map(([q, l]) => `<a class="area" href="${url('khu-vuc/' + slug(q) + '/')}"><b>${esc(q)}</b><span>${l.length} tin</span></a>`).join('')}</div></section>` }));
  urls.push('khu-vuc/');
  for (const [q, l] of khuVuc) {
    const p = 'khu-vuc/' + slug(q) + '/';
    ghi(p + 'index.html', trangDanhSach(l, mau, { p, h1: `Nhà đất ${q}`, loc: `data-fixed-quan="${slug(q)}"`,
      tieuDe: `Mua bán nhà đất ${q}, Hà Nội – ${l.length} tin | ${cfg.name}`,
      moTa: `Nhà phố, chung cư, tập thể đang bán tại quận ${q}, Hà Nội. Thông tin diện tích, giá, pháp lý rõ ràng.` }));
    urls.push(p);
  }
  for (const x of ds) { ghi('tin/' + x.slug + '/index.html', trangTin(x, ds, mau)); urls.push('tin/' + x.slug + '/'); }
  ghi('lien-he/index.html', trangLienHe(mau)); urls.push('lien-he/');
  ghi('404.html', trang({ mau, path: '404.html', title: 'Không tìm thấy trang', desc: 'Trang không tồn tại.',
    body: `<section class="wrap sec" style="text-align:center"><h1>Không tìm thấy trang</h1><p>Tin này có thể đã bán. <a href="${url('nha-dat/')}">Xem các căn khác →</a></p></section>` }));

  // ảnh tin lấy từ kho (web/kho-web.js lưu cạnh file tin, trong thư mục anh/)
  const thuMucAnh = process.env.LISTINGS_FILE && path.join(path.dirname(process.env.LISTINGS_FILE), 'anh');
  if (thuMucAnh && fs.existsSync(thuMucAnh)) fs.cpSync(thuMucAnh, path.join(OUT, 'anh'), { recursive: true });
  for (const f of fs.readdirSync(path.join(ROOT, 'assets'))) ghi('assets/' + f, fs.readFileSync(path.join(ROOT, 'assets', f)));
  ghi('robots.txt', `User-agent: *\nAllow: /\n${SITE ? `Sitemap: ${SITE}${url('sitemap.xml')}\n` : ''}`);
  if (SITE) ghi('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${esc(SITE + url(u))}</loc></url>`).join('\n')}\n</urlset>\n`);
  ghi('.nojekyll', '');
  console.log(`Đã tạo ${urls.length} trang (${ds.length} tin${mau ? ', DỮ LIỆU MẪU' : ''}) → ${path.relative(process.cwd(), OUT) || OUT}`);
}

main().catch(e => { console.error('Lỗi:', e.message); process.exit(1); });
