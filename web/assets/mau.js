/* Khuôn thẻ tin + trang từng căn. Dùng chung: web/build.js (dựng trang) và trình duyệt (căn mới duyệt hiện ngay, chưa cần dựng lại) */
(function (g) {
function taoMau({ cfg, BASE, BO }) {
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const so = v => String(Math.round(v * 100) / 100).replace('.', ',');
const giaTxt = x => x.price == null ? 'Thỏa thuận' : x.cat === 'chothue' ? so(+x.price) + ' triệu/tháng' : x.price >= 1 ? so(+x.price) + ' tỷ' : so(x.price * 1000) + ' triệu';
const giaM2 = x => x.cat !== 'chothue' && x.price && x.area ? so(Math.round(x.price * 1000 / x.area * 10) / 10) + ' tr/m²' : '';
const ngayTxt = d => { const m = String(d || '').match(/(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
const url = p => BASE + p.replace(/^\//, '');
const telHref = s => 'tel:' + String(s).replace(/[^\d+]/g, '');
const zaloHref = s => 'https://zalo.me/' + String(s).replace(/\D/g, '');
// ảnh Google trả đúng cỡ xin. PHẢI có referrerpolicy=no-referrer, thiếu thì Google chặn
const co = (u, c) => /lh3\.googleusercontent\.com/.test(u) ? u.replace(/=[^/=]*$/, '') + '=' + c : u;
const LOAI = [['nhapho', 'Nhà phố'], ['chungcu', 'Chung cư'], ['tapthe', 'Tập thể'], ['chothue', 'Cho thuê']], TEN_LOAI = Object.fromEntries(LOAI);
const giaMoi = (t, x) => x.cat !== 'chothue' && x.price > 0 ? t.replace(/(Giá chào\s+)\d+(?:[.,]\d+)?(?=\s*tỷ)/giu, (m, d) => d + String(x.price).replace('.', ',')) : t;   // đổi giá: câu "Giá chào" theo ô Giá
// Tin dưới 3 ảnh thật: bù ảnh minh họa AI cho đủ 3 (người dùng chốt 23/12), hợp loại nhà, luôn ghi rõ "Ảnh minh họa". Ảnh ở web/anh-minh-hoa; tấm đầu mỗi bộ dùng làm bìa khi tin không có ảnh thật
// {r} = dáng nhà theo dài x rộng (người dùng chốt 23/12): dài = diện tích ÷ mặt tiền; vuong (sâu dưới 1,8 lần mặt tiền), vua, dai (từ 3,2 lần). Bán đất CHỈ dùng ảnh lô đất, không lấy ảnh nhà
const MINH_HOA = { nha: ['nha-{r}-khach', 'nha-{r}-ngu', 'nha-{r}-bep'], matpho: ['matpho-{r}-tret', 'nha-{r}-khach', 'nha-{r}-ngu'], dat: ['dat-{r}-truoc', 'dat-{r}-cheo', 'dat-{r}-cao'],
  canho: ['canho-khach', 'canho-ngu', 'canho-khu'], tapthe: ['tapthe-khach', 'tapthe-ngu', 'tapthe-cay'], ccmn: ['ccmn-phong', 'ccmn-ban', 'ccmn-hanh'], vp: ['vp-ban', 'vp-hop', 'vp-phong'],
  khachsan: ['khachsan-phong', 'khachsan-sanh', 'khachsan-doi'], bietthu: ['bietthu-khach', 'bietthu-ngu', 'bietthu-vuon'] };
// AI dựng lại từ chính ảnh bị loại của căn đó (giữ hình dáng, bố cục; bỏ người, biển, số nhà): dùng trước bộ chung. Số = số tấm can-<mã>-<n>.jpg
const RIENG = { DDNP8557: 2, DDNP9026: 1, DDNP4016: 1, DDNP1256: 1 };
const dang = x => { const r = x.front && x.area ? x.area / x.front / x.front : 2.5; return r < 1.8 ? 'vuong' : r < 3.2 ? 'vua' : 'dai'; };
function minhHoa(x, so = 3 - x.anh.length) {
  if (so <= 0) return [];
  const t = x.type || '', b = x.cat === 'chungcu' ? 'canho' : x.cat === 'tapthe' ? 'tapthe' : /CCMN|chung cư mini/i.test(t) ? 'ccmn' : /văn phòng|kho xưởng/i.test(t) ? 'vp' : /khách sạn/i.test(t) ? 'khachsan' : /biệt thự|liền kề/i.test(t) ? 'bietthu' : /mặt phố/i.test(t) ? 'matpho' : /^đất/i.test(t) && /^(đất|nhà cấp 4)(?!\p{L})/iu.test(x.t) ? 'dat' : 'nha';
  const rieng = Array.from({ length: RIENG[x.id] || 0 }, (_, i) => 'can-' + x.id + '-' + (i + 1));
  return rieng.concat(MINH_HOA[b].map(k => k.replace('{r}', dang(x)))).slice(0, so).map(k => url('anh-minh-hoa/' + k + '.jpg'));
}
function docPhong(x) {
  if (x.cat !== 'chungcu' && x.cat !== 'tapthe') return '';
  const s = slug([x.rooms, x.bai].join(' . ')), n = /(?:^|-)([1-6])-?(?:n(?=\d|-|$)|pn|phong-ngu|ngu)(?![a-z])/.exec(s), v = /(?:^|-|n)([1-6])-?(?:wc|vs|ve-sinh)(?![a-z])/.exec(s);
  return n ? n[1] + ' ngủ' + (v ? ', ' + v[1] + ' vệ sinh' : '') : '';
}
// tin trong Google Trang tính (đã duyệt) -> tin cho web. Chữ qua bộ lọc của app FB A-Z (loc.js)
function tuBang(ds) {
  return ds.filter(g => g && g.ma && g.t && TEN_LOAI[g.cat] && !g.dl).map(g => {
    const x = { id: String(g.ma), cat: g.cat, catName: TEN_LOAI[g.cat], type: g.type || '', t: BO.ten(g.t, g.cat).replace(/^Tập thể (?:nhà )?tập thể\s+/iu, 'Tập thể '), d: g.d || '', area: +g.area || null, floors: g.floors || '', rooms: '', legal: g.legal || '',
      price: g.price === '' || g.price == null ? null : +g.price, feats: [...new Set(g.feats || [])].filter(f => f && !/^Căn hộ/.test(f)), anh: (g.imgs || []).filter(u => /^https:\/\//.test(u)), ts: +g.nk || +g.ts || 0 };
    const mt = parseFloat(String(g.front || '').replace(',', '.')); x.front = mt && !(mt > x.area / 2) && x.cat !== 'tapthe' && x.cat !== 'chungcu' ? mt : '';   // mặt tiền gõ nhầm thì không hiện
    x.ngay = x.ts ? new Date(x.ts + 7 * 36e5).toISOString().slice(0, 10) : ''; x.rooms = docPhong(g);
    x.bai = giaMoi(BO.bai(g.bai || g.desc || '', g.cat), x).trim();
    const duong = x.t.replace(/^(?:\d+ tầng )?(?:nhà (?:mặt phố|mặt ngõ|riêng|ngõ ô tô|trong ngõ|ngõ|phố|liền kề)|to[àa](?: nhà)?(?: ccmn| văn phòng)?|tòa(?: nhà)?(?: ccmn| văn phòng)?|căn hộ(?: chung cư| tập thể)?|chung cư(?: mini)?|ccmn|khách sạn|tập thể|biệt thự|liền kề|đất|nhà)\s+(?=\p{Lu}|\d)/iu, '').replace(/^(?:cấp 4|lô góc|mặt phố)\s+/iu, '').replace(/^(?:căn hộ )?(?:chung cư|tập thể|cấp 4)$/iu, '');
    x.diaChi = [duong !== x.t || x.cat !== 'nhapho' ? duong : '', x.d].filter(Boolean).join(', ');
    x.slug = slug(x.t + ' ' + x.d) + '-' + x.id.toLowerCase();   // mã ở cuối: đổi tên tin thì link cũ vẫn tìm ra căn
    return x;
  }).sort((a, b) => b.ts - a.ts).reduce(gopTrung, []);
}
// Một nhà có 2 mã trên kho thì web chỉ hiện 1 lần: cùng loại, tên, quận, diện tích, số tầng, giá, mặt tiền gần bằng nhau VÀ bài viết giống nhau từ 80%.
// Chung cư không gộp (cùng toà hay có nhiều căn y hệt nhau). Giữ thông tin tin có mặt tiền to hơn, bộ ảnh nhiều hơn; mã kia ghi vào x.trung để link cũ vẫn mở được.
const chuBai = x => new Set(slug(x.bai).split('-').filter(Boolean));
function motNha(a, b) {
  if (a.cat === 'chungcu' || a.price == null || !a.area || ['cat', 'type', 't', 'd', 'area', 'floors', 'price'].some(k => a[k] !== b[k]) || (a.front && b.front && Math.abs(a.front - b.front) > .3)) return false;
  const A = chuBai(a), B = chuBai(b); let c = 0; A.forEach(w => { if (B.has(w)) c++; });
  return Math.min(A.size, B.size) >= 25 && c / Math.max(A.size, B.size) >= .8;
}
function gopTrung(ra, x) {
  const i = ra.findIndex(y => motNha(y, x)); if (i < 0) return ra.push(x), ra;
  const y = ra[i], hon = (+x.front || 0) - (+y.front || 0) || x.anh.length - y.anh.length, giu = hon > 0 ? x : y, bo = giu === x ? y : x;
  ra[i] = { ...giu, anh: bo.anh.length > giu.anh.length ? bo.anh : giu.anh, ts: y.ts, ngay: y.ngay, trung: [...(giu.trung || []), bo.id, ...(bo.trung || [])] }; return ra;
}
function the(x) {
  const thongSo = [x.area && `${so(x.area)} m²`, x.floors && `${x.floors} tầng`, x.front && `MT ${so(x.front)} m`, x.rooms].filter(Boolean);
  const nhan = x.type || x.catName || '';
  return `<article class="card" data-ma="${esc(x.id)}" data-cat="${esc(x.cat)}" data-kieu-nha="${x.cat === 'nhapho' ? esc(slug(x.type) || 'loai-khac') : ''}" data-quan="${esc(slug(x.d))}" data-gia="${x.price ?? ''}" data-dt="${x.area ?? ''}" data-ngay="${esc(x.ngay || '')}" data-text="${esc(slug([x.t, x.d, x.diaChi, x.type, x.catName].join(' ')))}">
  <a class="card-img ph-${esc(x.cat)}" href="${url('tin/' + x.slug + '/')}">
    ${x.anh[0] ? `<img src="${esc(co(x.anh[0], 'w600'))}" alt="${esc(x.t)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : `<img src="${esc(minhHoa(x)[0])}" alt="Ảnh minh họa" loading="lazy" decoding="async"><span class="mh">Ảnh minh họa</span>`}
    ${nhan ? `<span class="tag">${esc(nhan)}</span>` : ''}
  </a>
  <div class="card-body">
    <h3><a href="${url('tin/' + x.slug + '/')}">${esc(x.t)}</a></h3>
    <p class="loc">📍 ${x.diaChi && x.d && x.diaChi !== x.d && x.diaChi.endsWith(', ' + x.d) ? `<span class="pho">${esc(x.diaChi.slice(0, -x.d.length))}</span>${esc(x.d)}` : esc(x.diaChi || x.d)}</p>
    <ul class="specs">${thongSo.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
    <div class="card-foot">
      <span class="price">${giaTxt(x)}</span>
      <span class="ppm">${giaM2(x)}</span>
    </div>
  </div>
</article>`;
}


const formLienHe = (tin = '') => `<form class="lead" data-tin="${esc(tin)}">
  <h3>${tin ? 'Hẹn xem nhà / hỏi thêm' : 'Để lại thông tin, chúng tôi gọi lại'}</h3>
  <label class="fld"><span>Họ tên</span><input name="ten" required maxlength="80" autocomplete="name"></label>
  <label class="fld"><span>Số điện thoại</span><input name="sdt" required inputmode="tel" pattern="(\\+?84|0)[0-9 .]{8,12}" autocomplete="tel" placeholder="09xx xxx xxx"></label>
  <label class="fld"><span>Nhu cầu</span><select name="nhuCau"><option>Mua nhà</option><option>Hẹn xem nhà</option><option>Ký gửi bán nhà</option><option>Tư vấn pháp lý</option></select></label>
  <label class="fld"><span>Ghi chú</span><textarea name="ghiChu" rows="3" maxlength="500" placeholder="Khu vực, tài chính, thời gian rảnh…"></textarea></label>
  <button class="btn btn-primary" type="submit">Gửi yêu cầu</button>
  <p class="lead-msg" role="status"></p>
</form>`;


const ganNhau = (x, ds) => ds.filter(y => y.id !== x.id && (y.d === x.d || y.cat === x.cat)).sort((a, b) => (b.d === x.d) + (b.cat === x.cat) - (a.d === x.d) - (a.cat === x.cat) || Math.abs(a.price - x.price) - Math.abs(b.price - x.price)).slice(0, 3);
function thanTin(x, ds) {
  const lq = ganNhau(x, ds);
  const bang = [['Loại hình', x.type || x.catName], ['Khu vực', x.d], ['Địa chỉ', x.diaChi], ['Diện tích', x.area && so(x.area) + ' m²'],
    ['Số tầng', x.floors], ['Mặt tiền', x.front && so(x.front) + ' m'], ['Phòng', x.rooms], ['Pháp lý', x.legal],
    ['Đơn giá', giaM2(x)], ['Ngày đăng', ngayTxt(x.ngay)]].filter(r => r[1]);
  const hinh = x.anh.map(a => [a, co(a, 'w240'), 0]).concat(minhHoa(x).map(a => [a, a, 1]));
  const moTa = String(x.bai || x.desc || '').split(/\n+/).filter(Boolean);

  return `
<section class="wrap detail">
  <nav class="crumb"><a href="${url('')}">Trang chủ</a> › <a href="${url('khu-vuc/' + slug(x.d) + '/')}">${esc(x.d)}</a> › ${esc(x.t)}</nav>
  <div class="gallery ph-${esc(x.cat)}" data-gallery>
    <img class="g-main" src="${esc(hinh[0][0])}" alt="${esc(hinh[0][2] ? 'Ảnh minh họa' : x.t)}" referrerpolicy="no-referrer"><span class="mh"${hinh[0][2] ? '' : ' hidden'}>Ảnh minh họa</span>
    ${hinh.length > 1 ? `<div class="thumbs">${hinh.map(([a, nho, mh], i) => `<button type="button" data-src="${esc(a)}"${mh ? ' data-mh="1"' : ''} aria-label="${mh ? 'Ảnh minh họa' : 'Ảnh ' + (i + 1)}"><img src="${esc(nho)}" alt="" loading="lazy" referrerpolicy="no-referrer"></button>`).join('')}</div>` : ''}
    ${x.anh.length < 3 ? '<p class="mh-note">Ảnh có chữ “Ảnh minh họa” do AI tạo, không phải ảnh chụp căn này. Anh chị liên hệ để xem nhà thực tế.</p>' : ''}
  </div>
  <div class="detail-grid">
    <div>
      <h1>${esc(x.t)}</h1>
      <p class="loc">📍 ${esc(x.diaChi || x.d)}</p>
      <div class="price-row"><span class="price big">${giaTxt(x)}</span>${giaM2(x) ? `<span class="ppm">~ ${giaM2(x)}</span>` : ''}</div>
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
        <p class="side-price">${giaTxt(x)}</p>
        ${cfg.hotline ? `<a class="btn btn-primary btn-block" href="${telHref(cfg.hotline)}">📞 Gọi ${esc(cfg.hotline)}</a>` : ''}
        ${cfg.zalo ? `<a class="btn btn-zalo btn-block" href="${zaloHref(cfg.zalo)}" target="_blank" rel="noopener">Nhắn Zalo</a>` : ''}
        ${formLienHe(x.t + ' (' + x.id + ')')}
      </div>
    </aside>
  </div>
  ${lq.length ? `<div class="sec"><div class="sec-head"><h2>Có thể bạn quan tâm</h2></div><div class="grid">${lq.map(the).join('')}</div></div>` : ''}
</section>`;
}
const moTaTin = x => `${x.t}, ${x.d}. ${x.area ? so(x.area) + 'm², ' : ''}giá ${giaTxt(x)}. ${x.legal || ''}`.trim();
return { esc, slug, so, giaTxt, giaM2, url, telHref, zaloHref, co, LOAI, tuBang, the, formLienHe, thanTin, moTaTin };
}
if (typeof module === 'object' && module && module.exports) module.exports = taoMau; else g.TAO_MAU = taoMau;
})(typeof window === 'object' ? window : globalThis);
