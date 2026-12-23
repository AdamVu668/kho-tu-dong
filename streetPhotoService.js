// 🛣 ẢNH ĐƯỜNG PHỐ cho 1 dòng thông số: tách địa chỉ → báo Street View có gì (chỉ để NGƯỜI xem) → ảnh thật của mình làm nét, hoặc dựng ảnh theo bản đồ OpenStreetMap.
// Điều khoản Google Maps Platform 3.2.3(a)(b)(c) (đọc 23/12/2026) CẤM tải, lưu, sửa, tạo ảnh mới từ Street View, kể cả bằng AI: module này KHÔNG tải ảnh Street View. Đừng thêm lại.
// Số nhà, số ngõ không gửi cho OpenStreetMap, AI. Chỉ gửi Google Maps khi có GOOGLE_MAPS_API_KEY.
const suaGX = (...a) => require('../sua-anh.js').suaGX(...a), suaCF = (...a) => require('../sua-anh.js').suaCF(...a);   // chỉ nạp khi vẽ: máy trên GitHub dùng chung tệp này, không có sua-anh.js
const QUAN = { 'Ba Đình': [21.035, 105.822], 'Hoàn Kiếm': [21.029, 105.852], 'Tây Hồ': [21.068, 105.822], 'Long Biên': [21.045, 105.888], 'Cầu Giấy': [21.033, 105.793], 'Đống Đa': [21.014, 105.827], 'Hai Bà Trưng': [21.008, 105.856], 'Hoàng Mai': [20.975, 105.858], 'Thanh Xuân': [20.995, 105.812], 'Nam Từ Liêm': [21.018, 105.768], 'Bắc Từ Liêm': [21.063, 105.765], 'Hà Đông': [20.962, 105.772], 'Thanh Trì': [20.94, 105.845], 'Gia Lâm': [21.02, 105.94], 'Đông Anh': [21.14, 105.85], 'Hoài Đức': [21.03, 105.71] };
// số đứng trước các tên này là số nhà trong NGÕ có tên (cùng danh sách TEN_NGO ở chuan-goc.js)
const NGO_TEN = /^(?:Thổ Quan|Thông Phong|Quan Thổ(?: \d)?|Chợ Khâm Thiên|Thiên Hùng)(?!\p{L})/iu;
const HUYEN = new Set(['Thanh Trì', 'Gia Lâm', 'Đông Anh', 'Hoài Đức']), L = '(?!\\p{L})', T = '(?<!\\p{L})';
const nghi = (ms) => new Promise(r => setTimeout(r, ms));

function parseListingAddress(dong) {
  const s = String(dong || '').normalize('NFC').split('\n')[0].replace(/[…]|\.{3,}/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(?:(?:cần )?bán(?: gấp)?|chính chủ|nhà(?= (?:mặt phố|mặt đường|\d))|mặt phố|mặt đường)\s+(?:(?:nhà|gấp|mặt phố|mặt đường|số)\s+)*/iu, ''); if (!s) throw new Error('Thiếu dòng thông số');
  // quận: tên đứng CUỐI cùng ("1B Sơn Tây … Ba Đình"); tên phố trùng tên quận ở đầu dòng không bị nhầm
  let district = '', vt = -1; for (const q of Object.keys(QUAN)) for (const m of s.matchAll(new RegExp(T + q + L, 'giu'))) if (m.index > vt || (m.index === vt && q.length > district.length)) { vt = m.index; district = q; }
  let than = vt > 0 ? s.slice(0, vt).trim() : s; const that = /\(\s*(?:số |biển |số biển )*thực tế:?\s*(\d+[A-Z]?)\s*\)/iu.exec(than); than = than.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const phoTu = (x) => { const r = []; if (NGO_TEN.test(x)) return NGO_TEN.exec(x)[0]; for (const w of x.trim().split(' ')) { if (/^\P{L}*\d/u.test(w) || /^T\d/i.test(w) || /^[,;–-]$/.test(w)) break; r.push(w.replace(/[,;]$/, '')); if (/[,;]$/.test(w)) break; } return r.join(' ').replace(/^(?:mặt )?(?:phố|đường)\s+/iu, ''); };
  const ra = { type: '', houseNumber: null, alley: null, street: '', district: district || null, searchQuery: '' }; let m;
  if ((m = new RegExp(T + '(?:ngõ|ngách|hẻm)\\s+(\\d+[A-Z]?)(?:[./]\\S+)?\\s+(.+)$', 'iu').exec(than))) { ra.type = 'ngo'; ra.alley = m[1]; ra.street = phoTu(m[2]); if (/^\s*(?:P\.?\s*\d|phòng|căn|nhà [A-Z]\d|tt|tập thể)/iu.test(than)) ra.tapThe = true; }
  else if ((m = /^(\d+[A-Z]?)[./](\S*\d\S*)\s+(\p{L}.*)$/iu.exec(than))) { ra.type = 'ngo'; ra.alley = m[1]; ra.houseNumber = m[2].split(/[./]/).pop(); ra.street = phoTu(m[3]); }
  else if ((m = /^(\d+[A-Z]?)\s+(\d+[A-Z]?)\s+(\p{L}.*)$/iu.exec(than)) && !/^(?:tầng|T\d)/iu.test(m[3])) { ra.type = 'ngo'; ra.alley = m[1]; ra.houseNumber = m[2]; ra.street = phoTu(m[3]); ra.canXem = 'Có thể thiếu dấu chấm giữa số ngõ và số nhà, xem lại bài tả'; }
  else if ((m = /^(\d+[A-Z]?\d?)\s+(\p{L}.*)$/iu.exec(than))) { ra.street = phoTu(m[2]); ra.houseNumber = m[1]; if (NGO_TEN.test(ra.street)) { ra.type = 'ngo'; ra.alley = ra.street; } else { ra.type = 'mat_pho'; if (that) { ra.houseNumber = that[1]; ra.soTrenGiay = m[1]; } } }
  if (ra.street && (ra.street === ra.street.toLowerCase() || ra.street === ra.street.toUpperCase())) ra.street = ra.street.toLowerCase().replace(/(?<!\p{L})\p{L}/gu, c => c.toUpperCase());   // gõ "thái hà"
  if (!ra.type || !ra.street) throw new Error('Không đọc được địa chỉ: ' + s.slice(0, 80));
  return ghiTim(ra);
}
function ghiTim(ra) {
  const district = ra.district, q = district ? `, ${HUYEN.has(district) ? 'huyện' : 'quận'} ${district}` : '';
  ra.searchQuery = (ra.type === 'mat_pho' ? `${ra.houseNumber} ${ra.street}` : ra.alley === ra.street ? `Ngõ ${ra.street}` : `Ngõ ${ra.alley} ${ra.street}`) + q; return ra;
}

// gọi mạng: hết giờ, quá tải (429, 5xx) thì đợi rồi thử lại 1 lần
async function goi(url, opt = {}, ms = 10000, lan = 2) {
  let loi; for (let i = 0; i < lan; i++) {
    if (i) await nghi(1500);
    try { const r = await fetch(url, { ...opt, signal: AbortSignal.timeout(ms) }); if (r.ok) return await r.json(); loi = new Error('HTTP ' + r.status); if (r.status !== 429 && r.status < 500) throw Object.assign(loi, { thoi: true }); } catch (e) { if (e.thoi) throw e; loi = e.name === 'TimeoutError' ? new Error('quá lâu') : e; }
  } throw loi;
}

// Street View: CHỈ cho biết có hay không, chụp tháng nào, link để người dùng tự mở xem
async function checkStreetView(dc, key = process.env.GOOGLE_MAPS_API_KEY) {
  const q = dc.searchQuery + ', Hà Nội, Việt Nam', link = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); if (!key) return { status: 'CHUA_CO_KHOA', link };
  try { const j = await goi('https://maps.googleapis.com/maps/api/streetview/metadata?source=outdoor&location=' + encodeURIComponent(q) + '&key=' + encodeURIComponent(key)); if (j.status !== 'OK') return { status: j.status || 'LOI', link };
    return { status: 'OK', date: j.date || null, link: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=' + encodeURIComponent(j.pano_id) }; } catch (e) { return { status: 'LOI', loi: String(e.message).replace(key, '***'), link }; }
}

// OpenStreetMap: chỉ gửi TÊN PHỐ; ngõ thì lọc trên máy
const UA = { 'User-Agent': 'ban-do-duong-pho/1.0' }, NHO = new Map(), TEN = (x) => String(x || '').normalize('NFC').toLowerCase().replace(/^(?:phố|đường)\s+/u, '').trim();
const xa = (a, b) => Math.hypot((a.lat - b.lat) * 111000, (a.lon - b.lon) * 103600);   // mét
// loại cửa hàng thật quanh nhà (OpenStreetMap) → [cách tả, chữ trên biển]
const CUA_HANG = { electronics: 'ĐIỆN MÁY', mobile_phone: 'ĐIỆN THOẠI', computer: 'MÁY TÍNH', clothes: 'THỜI TRANG', shoes: 'GIÀY DÉP', cafe: 'CÀ PHÊ', restaurant: 'NHÀ HÀNG', bank: 'NGÂN HÀNG', pharmacy: 'NHÀ THUỐC', supermarket: 'SIÊU THỊ', convenience: 'TẠP HÓA', beauty: 'SPA', hairdresser: 'SALON TÓC', furniture: 'NỘI THẤT', jewelry: 'TRANG SỨC', optician: 'KÍNH MẮT', bakery: 'BÁNH NGỌT', books: 'NHÀ SÁCH' };
// tên cửa hàng thật trên bản đồ: bỏ tên có số nhà / địa chỉ / tên phố, tên dài quá AI viết sai
const tenGon = (ten, dc) => { const x = String(ten || '').normalize('NFC').split(/\s[-–|(]\s?|[(,;]/)[0].replace(/\s+/g, ' ').trim(); return x.length >= 3 && x.length <= 24 && !/\d{2,}|["\\]/.test(x) && !TEN(x).includes(TEN(dc.street)) && !/(?:^|\s)(?:số|ngõ|đường|phố)\s/iu.test(x) ? x : ''; };
// phố bản đồ chưa ghi tên cửa hàng: đặt tên riêng như thật
const TEN_DAT = ['Thời trang An Nhiên', 'Cà phê Góc Phố', 'Nhà thuốc Minh Tâm', 'Phở Gia Truyền', 'Kính mắt Sao Mai', 'Bánh mì Bà Lan', 'Salon Tóc Hương', 'Điện thoại Hoàng Long', 'Trà sữa Mộc', 'Giày da Tuấn Anh', 'Nội thất Phú Gia', 'Hoa tươi Thảo Vy', 'Nha khoa Việt Mỹ', 'Bún chả Hà Thành', 'Mẹ và Bé Bông', 'Spa Thanh Trà'];
const datTen = (pho, n) => { const h = [...pho].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7); return Array.from({ length: n }, (_, i) => TEN_DAT[(h + i * 5) % TEN_DAT.length]); };
async function lookupOSM(dc) {
  const k = dc.street + '|' + dc.district; if (!NHO.has(k)) NHO.set(k, await traOSM(dc)); const { doan, nguon, cay, cot = 0, via = 0, kg = null, hang = [] } = NHO.get(k);
  const duong = doan.filter(w => TEN(w.name) === TEN(dc.street) && !/footway|path|steps|cycleway/.test(w.highway)), gan = doanGan(dc, doan, duong), pho = tomTat(gan || duong); if (pho && gan) { pho.dungDoan = true; if (pho.oneway && (tomTat(duong) || {}).duongDoi) pho.duongDoi = true; } let ngo = null;
  // quận bỏ trống: đoán theo quận có tâm gần phố nhất, ghi rõ là đoán
  const v = (gan || duong).filter(w => w.lat); let quanDoan = null; if (!dc.district && v.length) quanDoan = Object.entries(QUAN).map(([q, [a, b]]) => [q, xa(v[0], { lat: a, lon: b })]).sort((a, b) => a[1] - b[1])[0][0];
  const o = v[0], shops = gan && o ? hang.filter(h => gan.some(w => xa(w, h) < 130)) : hang, cuaHang = [...new Set(shops.map(h => CUA_HANG[h.loai]).filter(Boolean))].slice(0, 5);
  const nhom = {}; for (const h of shops) { const t = CUA_HANG[h.loai] && tenGon(h.ten, dc); if (t && !(nhom[h.loai] = nhom[h.loai] || []).includes(t)) nhom[h.loai].push(t); }   // mỗi loại 1 tên trước, tối đa 2: phố không toàn ngân hàng
  const tenBien = [...new Set([0, 1].flatMap(i => Object.values(nhom).map(x => x.sort((a, b) => a.length - b.length)[i]).filter(Boolean)))].slice(0, 6);
  if (dc.type === 'ngo') { const t = dc.alley === dc.street ? null : new RegExp('^ngõ (?:số )?' + dc.alley + L, 'iu'); const d = t ? doan.filter(w => t.test(String(w.name || '').normalize('NFC')) && TEN(w.name).endsWith(TEN(dc.street))) : []; if (d.length) ngo = tomTat(d); }
  return { nguon, pho, ngo, cay, cot, via, kg, cuaHang, tenBien, quanDoan, viTri: o ? { lat: o.lat, lon: o.lon } : null };
}
// số nhà → đoạn phố: ngõ mang số cùng bên (chẵn / lẻ) gần số nhà nhất cho biết nhà nằm khoảng nào ("121 Thái Hà" ở cạnh ngõ 117, 121, 131). Tính trên máy, không gửi số nhà đi đâu
function doanGan(dc, doan, duong) {
  const so = dc.type === 'mat_pho' ? parseInt(dc.houseNumber, 10) : 0; if (!so) return null;
  const moc = doan.map(w => ({ w, n: +(/^ngõ (?:số )?(\d+)(?!\d|\s*\/)/iu.exec(String(w.name || '').normalize('NFC')) || [])[1] })).filter(o => o.n && o.n % 2 === so % 2 && Math.abs(o.n - so) <= 20 && o.w.lat && TEN(o.w.name).endsWith(TEN(dc.street))).sort((a, b) => Math.abs(a.n - so) - Math.abs(b.n - so))[0]; if (!moc) return null;
  const chinh = duong.filter(w => w.lat && w.highway !== 'service').map(w => ({ w, d: xa(w, moc.w) })).sort((a, b) => a.d - b.d), co = chinh.filter(o => o.w.lanes), L2 = (co.length ? co : chinh).filter(o => o.d < 250).slice(0, 3); return L2.length ? L2.map(o => o.w) : null;
}
// ĐẶC ĐIỂM RIÊNG của phố (người dùng nhắc 23/12: ảnh Hào Nam giống Tôn Đức Thắng vì phố nào cũng tả một khuôn): đường tàu trên cao, hồ, sông, đường sắt, hàng cây, dải giữa rộng hẹp, số tầng.
// Chỉ tính thứ chạy DỌC phố (từ 30% số đoạn), không tính thứ chỉ cắt ngang một chỗ
function khongGian(els) {
  const duong = els.filter(e => e.geometry && e.tags && e.tags.highway), khac = els.filter(e => e.geometry && e.tags && !e.tags.highway), P = o => ({ lat: o.lat, lon: o.lon }); if (!duong.length) return null;
  const day = g => g.slice(1).reduce((r, b, i) => { const a = g[i], n = Math.max(1, Math.ceil(xa(a, b) / 8)); for (let k = 1; k <= n; k++) r.push({ lat: a.lat + (b.lat - a.lat) * k / n, lon: a.lon + (b.lon - a.lon) * k / n }); return r; }, [P(g[0])]);   // rải điểm mỗi 8 m
  const D = duong.map(e => ({ e, d: day(e.geometry) })), diem = D.flatMap(o => o.d.filter((_, i) => i % 3 === 0).map(p => ({ p, o }))), gan = (p, ds) => ds.reduce((m, q) => { const k = xa(p, q); return k < m.k ? { k, q } : m; }, { k: 1e9 });
  const doc = (loc, m) => { const ds = khac.filter(loc).flatMap(e => day(e.geometry)); return ds.length ? diem.filter(x => gan(x.p, ds).k < m).length / diem.length : 0; };
  const caoLoc = e => /^(subway|light_rail)$/.test(e.tags.railway || '') && (e.tags.bridge || +e.tags.layer > 0), cao = doc(caoLoc, 25), dsCao = khac.filter(caoLoc).flatMap(e => day(e.geometry));
  // hai nửa đường cách nhau bao xa (tim tới tim), đường tàu nằm giữa hay bên cạnh
  const mot = D.filter(o => o.e.tags.oneway === 'yes'), cach = [], giua = [];
  for (const o of mot) for (const p of o.d.filter((_, i) => i % 3 === 1)) { const a = o.d[0], z = o.d[o.d.length - 1], ux = z.lon - a.lon, uy = z.lat - a.lat, doiDien = mot.filter(x => x !== o && ((x.d[x.d.length - 1].lon - x.d[0].lon) * ux + (x.d[x.d.length - 1].lat - x.d[0].lat) * uy) < 0).flatMap(x => x.d), q = gan(p, doiDien); if (!(q.k > 4 && q.k < 45)) continue; cach.push(q.k);
    if (dsCao.length) { const c = gan(p, dsCao); if (c.k < 25) giua.push(((c.q.lon - p.lon) * (q.q.lon - p.lon) + (c.q.lat - p.lat) * (q.q.lat - p.lat)) > 0 && c.k < q.k); } }
  cach.sort((a, b) => a - b); const tang = els.filter(e => e.tags && e.tags.building).map(e => +e.tags['building:levels']).filter(Boolean).sort((a, b) => a - b), ten = l => [...new Set(khac.filter(l).map(e => e.tags.name).filter(Boolean))][0] || '';
  const nuoc = e => e.tags.natural === 'water' || e.tags.waterway, songLoc = e => nuoc(e) && !e.tags.tunnel, w = doc(songLoc, 45);
  // tim phố + hướng phố: để biết ảnh thật có chụp đúng phố, nhìn dọc phố không
  const huong = D.flatMap(o => o.d.slice(1).map((b, i) => { const a = o.d[i]; return [+b.lat.toFixed(6), +b.lon.toFixed(6), Math.round((Math.atan2((b.lon - a.lon) * 103600, (b.lat - a.lat) * 111000) * 180 / Math.PI + 360) % 180)]; })), buoc = Math.ceil(huong.length / 150) || 1;
  return { diem: huong.filter((_, i) => i % buoc === 0), tauTrenCao: cao >= .3 ? (giua.length && giua.filter(Boolean).length * 2 > giua.length ? 'giua' : 'ben') : cao >= .08 ? 'mot-doan' : '', tau: doc(e => e.tags.railway === 'rail', 30) >= .3, nuoc: w >= .3 ? 'doc' : w >= .08 ? 'mot-doan' : '', tenNuoc: ten(songLoc), hangCay: doc(e => e.tags.natural === 'tree_row', 20) >= .3, congVien: doc(e => e.tags.leisure === 'park', 30) >= .3, cachTim: cach.length ? Math.round(cach[cach.length >> 1]) : null, tang: tang.length >= 8 ? tang[tang.length >> 1] : null };
}
async function traOSM(dc) {
  const [la, lo] = QUAN[dc.district] || [21.02, 105.82], d = QUAN[dc.district] ? .045 : .1, ten = dc.street.replace(/[^\p{L}\p{N} ]/gu, ' ').trim();
  try { const j = await goi('https://overpass-api.de/api/interpreter', { method: 'POST', headers: { ...UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(`[out:json][timeout:25];way["highway"]["name"~"${ten}$",i](${la - d},${lo - d},${la + d},${lo + d})->.w;.w out tags center;node(around.w:15)["natural"="tree"];out count;(node(around.w:15)["power"="pole"];node(around.w:15)["highway"="street_lamp"];);out count;way(around.w:20)["footway"="sidewalk"];out count;(node(around.w:25)["shop"];node(around.w:25)["amenity"~"^(cafe|bank|pharmacy|restaurant)$"];);out 300;way.w["highway"~"^(trunk|primary|secondary|tertiary|residential|unclassified)$"]["name"~"^((phố|đường) )?${ten}$",i]->.m;.m out tags geom;(way(around.m:35)["railway"~"^(subway|light_rail|rail)$"];way(around.m:45)["waterway"~"^(river|canal)$"];way(around.m:45)["natural"~"^(water|tree_row)$"];way(around.m:30)["leisure"="park"];);out tags geom;way(around.m:22)["building"]["building:levels"];out tags 200;`) }, 30000, 1);
    if (!j.remark) { const w = j.elements.filter(e => e.type === 'way' && !e.geometry && !e.tags.building).map(e => ({ ...e.tags, ...(e.center || {}) })); if (w.length) { const dem = j.elements.filter(e => e.type === 'count').map(e => +(e.tags || {}).total || 0); return { nguon: 'overpass', doan: w, cay: dem[0] || 0, cot: dem[1] || 0, via: dem[2] || 0, kg: khongGian(j.elements), hang: j.elements.filter(e => e.type === 'node' && e.tags).map(e => ({ loai: e.tags.shop || e.tags.amenity, ten: e.tags.name || '', lat: e.lat, lon: e.lon })) }; } } } catch { }
  // Overpass bận: hỏi Nominatim (cũng của OpenStreetMap)
  const v = [lo - d, la + d, lo + d, la - d].join(','), j = await goi('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=40&dedupe=0&extratags=1&accept-language=vi&bounded=1&viewbox=' + v + '&q=' + encodeURIComponent(ten), { headers: UA });
  return { nguon: 'nominatim', doan: j.filter(x => x.category === 'highway').map(x => ({ ...(x.extratags || {}), highway: x.type, name: x.name, lat: +x.lat || undefined, lon: +x.lon || undefined })), cay: null };
}
// 1 phố gồm nhiều đoạn: lấy giá trị gặp nhiều nhất; không có dữ liệu thì để null, không đoán
function tomTat(ds) {
  if (!ds.length) return null; const nhieu = (f) => { const g = {}; for (const w of ds) { const v = f(w); if (v != null && v !== '') g[v] = (g[v] || 0) + 1; } return (Object.entries(g).sort((a, b) => b[1] - a[1])[0] || [null])[0]; };
  const via = (w) => w['sidewalk:both'] ? 'both' : w.sidewalk || (w['sidewalk:left'] || w['sidewalk:right'] ? 'one' : null), motChieu = ds.filter(w => w.oneway === 'yes').length * 2 > ds.length;
  const divider = nhieu(w => /median|barrier|fence|guard|kerb|hedge|block/i.test(w.divider || '') ? w.divider : null), doi = motChieu && ds.length > 3 && ['trunk', 'primary', 'secondary'].includes(nhieu(w => w.highway));   // phố lớn vẽ thành 2 nửa, mỗi nửa 1 chiều = đường đôi có dải phân cách
  return { doan: ds.length, highway: nhieu(w => w.highway), oneway: motChieu, duongDoi: !!doi, lanes: +nhieu(w => w.lanes) || null, viaRong: parseFloat(nhieu(w => w['sidewalk:both:width'] || w['sidewalk:width'] || w['sidewalk:right:width'] || w['sidewalk:left:width'])) || null, sidewalk: nhieu(via), width: parseFloat(nhieu(w => w.width)) || null, divider: divider || null, surface: nhieu(w => w.surface) };
}

function muaHaNoi(ngay = new Date()) {
  const [nam, thang] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit' }).format(ngay).split('-').map(Number);
  const m = thang === 12 || thang <= 2 ? ['mùa đông', 'cool dry winter day, soft pale daylight under a light overcast sky, people wear jackets, some trees with thinner foliage'] : thang <= 4 ? ['mùa xuân', 'mild humid spring day, soft hazy daylight, fresh young green leaves, people wear light jackets'] : thang <= 8 ? ['mùa hè', 'hot summer day, bright morning sunlight, dense deep green trees, people wear light summer clothes and sun-protection jackets on motorbikes'] : ['mùa thu', 'dry autumn day, clear gentle golden daylight, full green trees, people wear light clothes'];
  return { nam, thang, mua: m[0], ta: m[1] };
}
// phố lớn, trục thương mại (người dùng chốt 23/12): luôn tả kiểu Hà Nội hiện đại. giua = dải phân cách, lan = số làn mỗi chiều; để trống thì theo bản đồ
const HANG_RAO = 'a low concrete median topped with a dark green metal railing', CAY_XANH = 'a landscaped green median with trimmed shrubs and trees';
const PHO_LON = { 'Thái Hà': { giua: HANG_RAO, lan: 2 }, 'Tôn Đức Thắng': { giua: HANG_RAO, lan: 2 }, 'Xã Đàn': { giua: CAY_XANH, lan: 4 }, 'Nguyễn Chí Thanh': { giua: CAY_XANH }, 'Cầu Giấy': { giua: HANG_RAO, them: '' }, 'Trần Duy Hưng': { giua: CAY_XANH }, 'Láng Hạ': { giua: CAY_XANH }, 'Kim Mã': { giua: CAY_XANH }, 'Trần Vỹ': {}, 'Chùa Láng': {}, 'Hào Nam': {}, 'La Thành': {} };   // {} = chỉ nhận là phố lớn, có dải phân cách hay không thì theo bản đồ
const laPhoLon = (dc, p = {}) => dc.type === 'mat_pho' && (Object.keys(PHO_LON).some(k => TEN(k) === TEN(dc.street)) || /^(?:trunk|primary|secondary)$/.test(p.highway || '') || p.duongDoi || p.lanes > 2);
function buildRealtimeStreetPrompt(dc, osm = {}, { date = new Date(), hideSignboards = false } = {}) {
  const t = muaHaNoi(date), p = (osm && osm.pho) || {}, n = (osm && osm.ngo) || {}, thang = new Date(Date.UTC(2000, t.thang - 1)).toLocaleString('en', { month: 'long', timeZone: 'UTC' }), noi = `${dc.street} street, ${dc.district ? dc.district + ' district, ' : ''}Hanoi, Vietnam, in ${thang} ${t.nam}`;
  const CAM = 'The ONLY forbidden thing: no house number and no street address on any sign or wall. Everything else stays natural, as in a real photo. No single house is the subject. Landscape 4:3.';
  if (dc.type === 'ngo') { const r = n.width || 2.5; return `A realistic street-level photo of an alley near ${noi}. It is a narrow residential alley off ${dc.street} street: only about ${r} m wide wall to wall${r < 3.2 ? ', so narrow that two motorbikes can just pass and no car can enter' : ''}, concrete surface, no lane markings, no raised sidewalk, tube houses close on both sides rising much higher than the alley is wide, potted plants by the walls, a few parked motorbikes. Do not make the alley wider than described.
Daytime, ${t.ta}. Candid everyday smartphone photo looking along the alley receding into the distance, true natural colours, no HDR. No person or moving vehicle near the camera. Tidy, lived-in, well-kept houses. ${hideSignboards ? 'Every shop sign is a plain flat coloured panel with no letters or logos at all.' : 'Hardly any shop signs.'} ${CAM}`; }
  const lon = laPhoLon(dc, p), k = PHO_LON[Object.keys(PHO_LON).find(x => TEN(x) === TEN(dc.street))] || {}, kg = (osm && osm.kg) || {}, rongGiua = kg.cachTim && p.lanes ? Math.max(1, Math.round(kg.cachTim - p.lanes * 3)) : 0, giua = k.giua || (kg.tauTrenCao === 'giua' ? 'a wide central median carrying the concrete piers of the elevated metro line' : /fence|guard|barrier/i.test(p.divider || '') ? HANG_RAO : p.duongDoi || p.divider ? `a ${rongGiua >= 6 ? `wide planted median about ${rongGiua} m across, with grass, shrubs and trees` : 'plain low concrete kerb median with some low plants, no metal fence'}` : ''), lan = k.lan || ((p.oneway || p.duongDoi) && p.lanes) || 0;
  const duong = giua ? `a dual road split down the middle by ${giua}${lan ? `, ${lan} lanes each way` : ''}` : p.oneway ? `a one-way street${p.lanes ? ` with ${p.lanes} lane${p.lanes > 1 ? 's' : ''}` : ''}` : p.lanes ? (p.lanes < 3 ? 'an undivided two-way street, one lane each way, no median' : `an undivided two-way street with ${p.lanes} lanes in total, no median`) : 'a city street';
  // đặc điểm nhận ra phố: đặt thành câu riêng, bắt buộc có
  const VC = 'the elevated Cat Linh - Ha Dong style metro viaduct: a continuous light-grey concrete box-girder deck about 10 m above the ground on thick single round concrete piers, with a short green-and-white metro train on it', net = [
    kg.tauTrenCao === 'giua' && `${VC}. It runs lengthwise along the middle of the street, directly above the median, receding into the distance, and dominates the street space`, kg.tauTrenCao === 'ben' && `${VC}. It runs lengthwise along one side of the street, parallel to the road, receding into the distance`, kg.tauTrenCao === 'mot-doan' && 'an elevated concrete metro viaduct seen in the distance',
    kg.nuoc === 'doc' && 'open water (a lake or river with a stone embankment, railing and trees) along one side of the street', kg.tau && 'a railway track running beside the street', kg.hangCay && 'long regular rows of trees along the street', kg.congVien && 'a small public garden on one side'].filter(Boolean);
  const bien = [...new Set([...((osm && osm.tenBien) || []), ...datTen(dc.street, 6)])].slice(0, 6), via = p.sidewalk === 'no' ? 'no raised sidewalk, shopfronts open straight onto the road' : `${p.sidewalk === 'left' || p.sidewalk === 'right' || p.sidewalk === 'one' ? (p.oneway ? 'stone-paved sidewalk' : 'a stone-paved sidewalk mostly on one side') : 'stone-paved sidewalks on both sides'}, ${p.viaRong ? `about ${p.viaRong} m wide` : lon && !/tertiary|residential/.test(p.highway || '') ? 'about 3 to 4 m wide' : 'narrow, about 2 m wide'}, with a row of parked scooters`;
  const mac = { 'mùa đông': 'people in stylish winter jackets', 'mùa xuân': 'people in light jackets, fresh green leaves', 'mùa hè': 'people in light summer clothes, dense green trees', 'mùa thu': 'people in light clothes, full green trees' }[t.mua];
  return `Crisp high-resolution commercial real estate photograph of ${noi}: modern, prosperous present-day Hanoi. Three-quarter street-level architectural perspective, taken from the edge of the sidewalk and looking along the modern storefronts across the road, which fill the right side of the frame and recede into the distance; the camera is NOT in the middle of the road. Shot on a 24mm architectural lens, straight verticals.
The street is ${duong}${p.width ? `, roadway about ${p.width} m wide` : ''}${k.them ? ', ' + k.them : ''}.${net.length ? ` This exact street is recognised by, and the photo MUST clearly show: ${net.join('; ')}.` : ''} Smooth dark asphalt with fresh lane markings, ${via}, ${osm && osm.cay > 5 ? 'regular rows of mature green street trees' : 'mature green street trees here and there'}, ${osm && osm.cot > 5 ? 'street lamps and a few slim concrete utility poles along the kerb' : 'modern street lamps along the kerb'}.
${lon ? `Architecture: a realistic lively mix of ${kg.tang ? `${Math.max(3, kg.tang - 2)} to ${kg.tang + 2}` : '5 to 8'} storey glass-fronted commercial buildings, offices, flagship showrooms and shophouses, every one different in height, width, colour and age: one blue-glass office block with aluminum cladding, several shophouses with lit glass shopfronts over two or three floors, plain white or light grey buildings with bare concrete side walls. It must look like a real grown Hanoi street, NOT a uniform new development, not skyscrapers.` : 'Architecture: well-kept contemporary Hanoi shophouses, 4 to 6 storeys, freshly painted or stone-clad, with large glass shopfronts at street level, varied widths.'} Cables are tidy, no tangled bundles across the sky. No old tiled-roof houses, no laundry on balconies, no rusty metal roofs, no flashing LED text signs.
Warm golden sunshine from the side, blue sky with a few soft white clouds, gentle real shadows of trees and buildings on the road, true natural colours, sharp from foreground to background; no fog, no haze, no grey murky light. ${thang}: ${mac}.
Traffic of ${t.nam}: a few modern cars including new Vietnamese electric SUVs, new scooters and electric scooters, moderate and orderly, with people walking, shopping and riding naturally. A few small red Vietnamese flags on the shopfronts.
${hideSignboards ? 'Every shop sign is a plain flat coloured panel with no letters or logos at all.' : `Shop signs look like the real signs of a real Hanoi street, never generic: each shop has its own name, own colours, own lettering style, some with a logo, a product picture or a small slogan; lightboxes, raised letters, vertical blade signs and window stickers mixed together at different sizes. The biggest, clearest signs read exactly, copied letter by letter with every Vietnamese accent: ${bien.map(x => `"${x}"`).join(', ')}. Each name appears once. Correct Vietnamese spelling is essential: never write misspelled, half-formed or invented words; if a slogan or small line cannot be written perfectly, use a logo or product picture instead. Signs further away are naturally too small to read. No blank sign panels. A small blue enamel street-name plate on a pole reads "PHỐ ${dc.street.toUpperCase()}".`} ${CAM}`;
}
const lenhLamNet = (hideSignboards) => `Improve the technical quality of this real street photo only: sharper detail, less haze and noise, balanced clean daylight, natural colours. Keep every building, window, road surface, tree, cable, vehicle and person exactly as they are, same framing. Do not add, remove, move, widen or modernise anything. ${hideSignboards ? 'The single exception: remove all letters, numbers and logos from every shop sign and banner, leaving each one a plain flat panel in its own existing colour.' : 'Keep every shop sign with exactly the same words and spelling.'}`;

// AI ảnh: Google Express → Cloudflare, dùng lại hàm sẵn có của app. khoa: { gxKey, cfToken, cfAccount }, bỏ trống thì đọc biến môi trường
const layKhoa = (k) => k || { gxKey: process.env.GX_KEY, cfToken: process.env.CF_TOKEN, cfAccount: process.env.CF_ACCOUNT };
async function goiAI(lenh, anh, khoa) {
  const k = layKhoa(khoa), loi = [], NG = [['google', k.gxKey, () => suaGX(k.gxKey, anh ? anh.toString('base64') : '', 'image/jpeg', lenh)], ['cloudflare', k.cfToken && k.cfAccount, () => suaCF(k, { du: anh ? 'data:image/jpeg;base64,' + anh.toString('base64') : '', rong: 1280, cao: 960 }, lenh)]];
  for (const [ten, co, chay] of NG) { if (!co) { loi.push(ten + ': chưa có mã'); continue; } try { const r = await chay(); return { image: r.du, mime: r.kieu, model: r.model }; } catch (e) { loi.push(ten + ': ' + e.message); } }
  throw new Error('Chưa dựng được ảnh. ' + loi.join(' | '));
}
const enhanceStreetPhoto = (anh, { hideSignboards = false, khoa } = {}) => { if (!Buffer.isBuffer(anh) || anh[0] !== 0xff || anh[1] !== 0xd8) throw new Error('Cần ảnh JPG'); return goiAI(lenhLamNet(hideSignboards), anh, khoa); };

// luồng chính. ownPhoto = ảnh mình chụp / ảnh kho (JPG); không có thì dựng theo bản đồ. generate:false = chỉ xem lời tả, không tốn lượt AI
async function getStreetPhoto(dong, { ownPhoto, hideSignboards = false, date = new Date(), generate = true, khoa, mapsKey } = {}) {
  const address = parseListingAddress(dong), streetView = await checkStreetView(address, mapsKey), ra = { address, streetView };
  if (ownPhoto) return { ...ra, source: 'anh-that', label: '', ...(generate ? await enhanceStreetPhoto(ownPhoto, { hideSignboards, khoa }) : {}) };
  try { ra.osm = await lookupOSM(address); if (ra.osm.quanDoan) { address.district = ra.osm.quanDoan; address.quanTuDoan = true; ghiTim(address); } } catch (e) { ra.osm = null; ra.osmLoi = e.message; }   // bản đồ hỏng vẫn dựng được từ tên phố
  const g = 'https://www.google.com/maps/', vt = ra.osm && ra.osm.viTri; ra.mapLinks = { timDiaChi: g + 'search/?api=1&query=' + encodeURIComponent(address.searchQuery + ', Hà Nội, Việt Nam'), streetView: vt ? `${g}@?api=1&map_action=pano&viewpoint=${vt.lat},${vt.lon}` : null, openStreetMap: vt ? `https://www.openstreetmap.org/#map=18/${vt.lat}/${vt.lon}` : null };   // link để NGƯỜI mở xem
  ra.source = 'ai-theo-ban-do'; ra.label = 'Ảnh minh họa'; ra.prompt = buildRealtimeStreetPrompt(address, ra.osm, { date, hideSignboards }); return generate ? { ...ra, ...await goiAI(ra.prompt, null, khoa) } : ra;
}
module.exports = { khongGian, xoaNho: () => NHO.clear(), parseListingAddress, checkStreetView, lookupOSM, tomTat, muaHaNoi, laPhoLon, buildRealtimeStreetPrompt, enhanceStreetPhoto, getStreetPhoto };
