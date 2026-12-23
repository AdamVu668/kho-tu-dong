/* 📷 TÌM ẢNH THẬT CỦA PHỐ trước khi dùng AI (người dùng chốt 23/12): Mapillary + Wikimedia Commons, chỉ ảnh cho dùng lại (CC BY, CC BY-SA, CC0).
   Luôn giữ tên người chụp, link ảnh gốc, giấy phép để web ghi nguồn. Mapillary: điều khoản mục 11 bắt hiện logo + link. KHÔNG lấy ảnh báo, trang nhà đất, Google, Street View. KHÔNG gỡ chỗ Mapillary đã làm mờ. */
const TU_NAM = 2021, UA = { 'User-Agent': 'anh-duong-pho/1.0' }, nghi = ms => new Promise(r => setTimeout(r, ms));
const GIAY = /^(?:CC0|Public domain|CC BY(?:-SA)? [234]\.0)/i, chu = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
const xa = (a, b) => Math.hypot((a[0] - b[0]) * 111000, (a[1] - b[1]) * 103600);

async function wikimedia(dc, goi = fetch, cho = 6000) {
  const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=50&gsrsearch=' + encodeURIComponent(dc.street + ' Hanoi') + '&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=1600&iiextmetadatafilter=DateTimeOriginal|LicenseShortName|LicenseUrl|ImageDescription|Artist|Categories'; let j;
  for (let i = 0; i < 4; i++) { if (i) await nghi(cho * i); const r = await goi(u, { headers: UA, signal: AbortSignal.timeout(20000) }); const s = await r.text(); try { j = JSON.parse(s); } catch { j = null; } if (r.ok && j && !j.error) break; j = null; }
  if (!j) throw new Error('Wikimedia đang bận');
  const ten = new RegExp('(?:phố|đường|đ\\.) ' + dc.street + '(?!\\p{L})|(?<!\\p{L})' + dc.street + ' (?:street|road|str)', 'iu');   // "Lê Duẩn" còn là tên người: phải có chữ phố / đường / street
  return Object.values((j.query || {}).pages || {}).map(p => { const i = (p.imageinfo || [{}])[0], m = i.extmetadata || {}, g = k => chu((m[k] || {}).value); return { loai: 'Wikimedia Commons', anh: i.thumburl || i.url, trang: i.descriptionurl, nguoi: g('Artist').slice(0, 60) || 'không rõ tên', giay: g('LicenseShortName'), linkGiay: /^https?:\/\/creativecommons\.org\//.test(g('LicenseUrl')) ? g('LicenseUrl').replace(/^http:/, 'https:') : '', nam: +((/(20\d\d)/.exec(g('DateTimeOriginal')) || [])[1]) || 0, rong: i.width, cao: i.height, mime: i.mime, ta: (p.title + ' ' + g('ImageDescription') + ' ' + g('Categories')).normalize('NFC') }; })
    .filter(x => x.mime === 'image/jpeg' && x.rong >= 1200 && x.rong > x.cao && x.nam >= TU_NAM && GIAY.test(x.giay) && ten.test(x.ta) && /hà nội|hanoi/i.test(x.ta)).sort((a, b) => b.nam - a.nam).slice(0, 8);
}

// diem: [[vĩ độ, kinh độ, hướng phố 0-180]…] rải dọc tim phố (khongGian ở streetPhotoService.js)
async function mapillary(diem, key, goi = fetch) {
  if (!key || !diem || !diem.length) return []; const n = Math.min(6, diem.length), moc = Array.from({ length: n }, (_, i) => diem[Math.floor((i + .5) * diem.length / n)]), ra = new Map(); let hong = 0;
  for (const [la, lo] of moc) {
    const d = .0013, u = 'https://graph.mapillary.com/images?fields=id,captured_at,computed_compass_angle,compass_angle,computed_geometry,geometry,creator,width,height,quality_score,is_pano,thumb_2048_url&is_pano=false&limit=300&start_captured_at=' + TU_NAM + '-01-01T00:00:00Z&bbox=' + [lo - d, la - d, lo + d, la + d].map(x => x.toFixed(6)).join(',');
    try { const r = await goi(u, { headers: { Authorization: 'OAuth ' + key.trim() }, signal: AbortSignal.timeout(20000) }), j = await r.json(); if (r.status === 401 || r.status === 403 || (j.error && j.error.code === 190)) throw Object.assign(new Error('Mã MAPILLARY_TOKEN không đúng'), { sai: true }); if (!r.ok) { hong++; continue; } for (const x of j.data || []) ra.set(x.id, x); } catch (e) { if (e.sai) throw e; hong++; }
  }
  if (hong === n) throw new Error('Mapillary không trả lời');
  const ds = [...ra.values()].map(x => { const c = ((x.computed_geometry || x.geometry || {}).coordinates) || [], p = [c[1], c[0]], g = x.computed_compass_angle != null ? x.computed_compass_angle : x.compass_angle, q = c.length ? diem.reduce((m, d) => { const k = xa(p, d); return k < m.k ? { k, d } : m; }, { k: 1e9 }) : { k: 1e9 }, l = q.d && g != null ? Math.abs(((g - q.d[2]) % 180 + 180) % 180) : 90;
    return { loai: 'Mapillary', id: x.id, anh: x.thumb_2048_url, trang: 'https://www.mapillary.com/app/?pKey=' + x.id, nguoi: chu((x.creator || {}).username).slice(0, 60) || 'người dùng Mapillary', giay: 'CC BY-SA 4.0', linkGiay: 'https://creativecommons.org/licenses/by-sa/4.0/', nam: new Date(x.captured_at).getUTCFullYear(), rong: x.width, cao: x.height, diem: x.quality_score == null ? .5 : x.quality_score, gio: (new Date(x.captured_at).getUTCHours() + 7) % 24, k: q.k, lech: Math.min(l, 180 - l), p, pano: x.is_pano }; })
    .filter(x => x.anh && !x.pano && x.k < 14 && x.lech < 30 && x.rong >= 1200 && x.rong > x.cao && x.nam >= TU_NAM && x.gio >= 7 && x.gio <= 16).sort((a, b) => b.nam + b.diem * 2 - a.nam - a.diem * 2);
  const chon = []; for (const x of ds) { if (chon.length >= 10) break; if (chon.every(y => xa(x.p, y.p) > 40)) chon.push(x); } return chon;   // cách nhau 40 m cho đỡ trùng cảnh
}

const LENH_CHON = `These are real photos offered to illustrate one Hanoi street on a property website. Numbered in order. For EACH photo return:
- "doc_pho": true if it is a wide daytime view ALONG a public street with buildings on the sides.
- "dep": 0-10, how attractive, sharp, bright and tidy it is. Sunny, clear, modern scene scores high; grey, blurry, tilted, rubbish, flooding or heavy jam scores low.
- "nguoi_gan": true if a real person's face is recognisable or a person is the subject.
- "dia_chi": true if a house number together with a street name, or a phone number, is clearly readable on a sign.
- "mot_nha": true if one single house or shop is the subject.
- "trong_xe": true if a dashboard, windscreen reflection, bonnet, handlebar or large black border takes a noticeable part.
- "nhay_cam": true for accidents, police action, protests, funerals, night scenes, or flood.
Return JSON only: [{"so":1,"doc_pho":true,"dep":0,"nguoi_gan":false,"dia_chi":false,"mot_nha":false,"trong_xe":false,"nhay_cam":false}]`;
const docChon = n => t => { const a = JSON.parse(String(t).replace(/^[^[]*/, '').replace(/[^\]]*$/, '')); return Array.isArray(a) && a.length === n && a.every((k, i) => k && +k.dep >= 0 && typeof k.doc_pho === 'boolean' && (k.so == null || +k.so === i + 1)) ? a : null; };
const dat = k => k.doc_pho && !k.nguoi_gan && !k.dia_chi && !k.mot_nha && !k.trong_xe && !k.nhay_cam && +k.dep >= 7;

// → { jpg, nguon } | null. Ném lỗi khi chưa hỏi được (khác với "đã tìm, không có")
async function timAnhThat(dc, osm, { goi = fetch, hoi, cho } = {}) {
  const diem = ((osm && osm.kg) || {}).diem, loi = []; let ds = [];
  const [m, w] = await Promise.allSettled([mapillary(diem, process.env.MAPILLARY_TOKEN, goi), wikimedia(dc, goi, cho)]); for (const r of [m, w]) r.status === 'fulfilled' ? ds.push(...r.value) : loi.push(r.reason.message);
  const sharp = require('sharp'), co = [];
  for (const x of ds) { try { const r = await goi(x.anh, { headers: UA, signal: AbortSignal.timeout(30000) }); if (!r.ok) continue; co.push({ x, jpg: await sharp(Buffer.from(await r.arrayBuffer())).rotate().resize(1280, 960, { fit: 'cover' }).jpeg({ quality: 84, mozjpeg: true }).toBuffer() }); } catch { } if (co.length >= 12) break; }
  let tot = null; for (let i = 0; i < co.length; i += 6) { const lo = co.slice(i, i + 6), k = await hoi([...await Promise.all(lo.map(async o => ({ inline_data: { mime_type: 'image/jpeg', data: (await sharp(o.jpg).resize(1024).toBuffer()).toString('base64') } }))), { text: LENH_CHON }], docChon(lo.length)); k.forEach((v, j) => { if (dat(v) && (!tot || +v.dep > tot.dep)) tot = { ...lo[j], dep: +v.dep }; }); }
  const dem = `Mapillary ${ds.filter(x => x.loai === 'Mapillary').length}, Wikimedia ${ds.filter(x => x.loai !== 'Mapillary').length}`;
  if (tot) { const { loai, trang, nguoi, giay, linkGiay, nam } = tot.x; return { jpg: tot.jpg, dem, nguon: { loai, trang, nguoi, giay, linkGiay, nam } }; }
  if (loi.length) throw new Error(loi.join(', ') + ' (' + dem + ')'); return { dem };
}
module.exports = { wikimedia, mapillary, timAnhThat, docChon, dat };
