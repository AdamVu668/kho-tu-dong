/* 🏬 TỰ VẼ ẢNH MẶT PHỐ (người dùng chốt 23/12: "phải làm tự động hết").
   ẢNH THẬT TRƯỚC (anh-that.js: Mapillary, Wikimedia), không có mới vẽ. Nhà trong ngõ dưới 3 ảnh chỉ được dùng ảnh thật của phố, không dùng ảnh vẽ.
   Đọc tin đã duyệt → phố nào có nhà mặt phố mà chưa có ảnh phố → tra OpenStreetMap (chỉ gửi TÊN PHỐ) → Google Express (miễn phí) vẽ → Gemini đọc từng chữ, soát lỗi → đạt mới lưu.
   Ảnh + sổ nằm ở nhánh "anh-pho" (thư mục KHO), không đụng nhánh main nên người dùng đẩy web không bị vướng. Web chỉ ghi "Ảnh minh họa". KHÔNG dùng Street View, KHÔNG có số nhà.
   Chạy tay: VE_LAI="Thái Hà" vẽ lại một phố. Mã: GX_KEY, GEMINI_API_KEY (secret). */
const fs = require('fs'), path = require('path');
const PHO = require('./streetPhotoService.js'), CHUAN = require('./chuan.js'), THAT = require('./anh-that.js');   // streetPhotoService.js chép từ app FB A-Z, đừng sửa ở đây
const KHO = process.env.KHO_ANH || path.join(__dirname, 'anh-pho'), SO = path.join(KHO, 'so.json');
const MODEL = ['gemini-3-pro-image', 'gemini-nano-banana-2.1', 'gemini-3.1-flash-image', 'gemini-3.1-flash-lite-image'], NHE = /lite/;   // bản Pro viết chữ Việt đúng nhất. Bỏ gemini-2.5-flash-image: thử 23/12 gần như tấm nào cũng sai chữ, chỉ tốn thời gian
const MOI_LUOT = 3, NGHI_NGAY = 3;      // tối đa 3 phố mỗi lượt; một phố hỏng 6 lần liền thì nghỉ 3 ngày
const GIU = new Set(['Sơn Tây|Ba Đình']);      // đang có ảnh chụp thật (Wikimedia)
const KIEU_CU = new Set(['Chùa Láng|Đống Đa', 'Hào Nam|Đống Đa', 'Xã Đàn|Đống Đa']), VE_DAT = new Set(['Hào Nam|Đống Đa']);      // đã có ảnh AI ở web/anh-tuyen-pho; VE_DAT: tấm đẹp rồi, chỉ thay bằng ảnh thật
const TIM_LAI = 30, TIM_LUOT = 6;      // không có ảnh thật thì 30 ngày sau tìm lại; mỗi lượt tìm tối đa 6 phố
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const chuHoa = s => String(s || '').normalize('NFC').toUpperCase().replace(/\s+/g, ' ').trim();
const nghi = ms => new Promise(r => setTimeout(r, ms));

// phố nào cần vẽ: chưa có ảnh trước (tin ít ảnh thật nhất đứng đầu), rồi tới ảnh kiểu cũ và ảnh do bản nhẹ vẽ
function canVe(ds, so, { coThat = () => false, veLai = '', bay = Date.now() } = {}) {
  const g = {}, coRoi = k => !!(so[k] || {}).tep || KIEU_CU.has(k);
  for (const x of ds) {
    const t = String(x.t || '').normalize('NFC'), mp = x.type === 'Mặt phố' && /mặt phố ([\p{L}\d ]+)$/iu.exec(t), m = x.d && (mp || (x.cat === 'nhapho' && x.anh.length < 3 && /, /.test(x.diaChi || '') && [0, x.diaChi.split(', ')[0]])); if (!m) continue;
    const k = m[1].trim() + '|' + x.d; if (GIU.has(k) || (coThat(x) && !veLai)) continue;
    const o = g[k] = g[k] || { k, pho: m[1].trim(), quan: x.d, soTin: 0, itAnh: 99, chiThat: true }; if (mp) o.chiThat = false; o.soTin++; o.itAnh = Math.min(o.itAnh, x.anh.length);
  }
  return Object.values(g).filter(o => { const s = so[o.k] || {}; if (veLai) return chuHoa(o.pho) === chuHoa(veLai); return timThat(s, bay) || veDuoc(o, s, bay); })
    .sort((a, b) => coRoi(a.k) - coRoi(b.k) || ((so[a.k] || {}).hong || 0) - ((so[b.k] || {}).hong || 0) || a.itAnh - b.itAnh || b.soTin - a.soTin);
}

const LENH_SOAT = `You are a strict checker of ONE photo of a street in Hanoi. Image 1 is the whole photo; images 2 to 4 are enlarged pieces of the same photo: read the signs letter by letter there. Return JSON only:
- "chu": every readable text on every sign and on the blue street-name plate (up to 14), copied LETTER BY LETTER with exactly the Vietnamese accents that are drawn, mistakes included. Never correct spelling: if the sign shows "THỜI TRÀNG" write "THỜI TRÀNG", not "THỜI TRANG".
- "chu_sai": those texts from "chu" that are misspelled Vietnamese, wrong accents or nonsense letters. Real shop names, brand names, foreign words, and text cut off by a tree or the photo edge are NOT wrong. Ignore small print.
- "dia_chi": every house number or street address (number + street name) readable on a sign or wall. Vehicle plates, prices, phone numbers, opening hours and the plain street-name plate do not count.
- "day_dien": true only if thick tangled bundles of cables fill the sky.
- "meo": true if a building, car, scooter or person is clearly warped, melted, floating or impossible.
- "cu_nat": true if the street looks old, shabby or run down.
- "duong_pho": true if it is a wide view along a city street with a row of buildings.
- "mot_nha": true if one single building is clearly the subject and fills most of the photo.
- "tau_tren_cao": true if an elevated metro / railway viaduct is clearly visible.
- "giua": what separates the two directions of the road: "khong" (nothing, only painted lines), "hang_rao" (metal railing), "cay" (planted median), "be_tong" (plain kerb median), "cau" (piers of the viaduct).
- "diem": 0-10, how much it looks like a real, attractive photo.
{"chu":[],"chu_sai":[],"dia_chi":[],"day_dien":false,"meo":false,"cu_nat":false,"duong_pho":true,"mot_nha":false,"tau_tren_cao":false,"giua":"khong","diem":0}`;
const docSoat = t => { const k = JSON.parse(String(t).replace(/^[^{]*/, '').replace(/[^}]*$/, '')); return k && ['chu', 'chu_sai', 'dia_chi'].every(o => Array.isArray(k[o])) && ['day_dien', 'meo', 'cu_nat', 'duong_pho', 'mot_nha', 'tau_tren_cao'].every(o => typeof k[o] === 'boolean') && +k.diem >= 0 ? k : null; };
// Người dùng chốt 23/12: chỉ cấm địa chỉ nhà; logo, biển số xe, người, tên hiệu cứ để tự nhiên. Chữ viết sai dấu thì vẫn loại
// Chữ giống hệt tên trong lời tả / từ quen nhưng khác dấu ("THỜI TRÀNG") là sai, kể cả khi AI soát nói không sao
const QUEN = ['THỜI TRANG', 'CÀ PHÊ', 'NGÂN HÀNG', 'NHÀ HÀNG', 'NHÀ THUỐC', 'SIÊU THỊ', 'ĐIỆN THOẠI', 'TẠP HÓA', 'NỘI THẤT', 'TRÀ SỮA'], boDau = s => slug(s).replace(/-/g, ' ');
// mong: không gian thật của phố theo bản đồ. Ảnh vẽ khác hẳn thì loại (Hào Nam phải có đường tàu trên cao, Chùa Láng không có dải phân cách)
const mongCua = (dc, osm) => { const g = (osm && osm.kg) || {}, p = (osm && osm.pho) || {}; return { tau: /giua|ben/.test(g.tauTrenCao || ''), coTheTau: !!g.tauTrenCao, haiChieuLien: !p.duongDoi && !p.oneway && !p.divider && p.lanes > 0 && p.lanes < 3 && !/central|split down/.test(PHO.buildRealtimeStreetPrompt(dc, osm).split('Smooth')[0]) }; };
const saiCanh = (k, m) => m ? [m.tau && !k.tau_tren_cao && 'thiếu đường tàu trên cao', !m.coTheTau && k.tau_tren_cao && 'phố này không có đường tàu trên cao', m.haiChieuLien && /hang_rao|cay|be_tong|cau/.test(k.giua || '') && 'phố này không có dải phân cách'].filter(Boolean) : [];
// khác 1-2 chữ cái: "WINMORT+" / "WINMART+", "RÀO NAM" / "HÀO NAM"
const lech = (a, b) => { let r = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + (a[i - 1] !== b[j - 1])); r = n; } return r[b.length]; };
function lyDo(k, duocGhi) {
  const dung = [...new Set([...duocGhi, ...duocGhi.map(c => c.replace(/^PHỐ /, '')), ...QUEN].map(chuHoa))];
  const khacDau = k.chu.map(chuHoa).filter(c => !dung.includes(c) && c !== boDau(c).toUpperCase() && dung.some(o => boDau(o) === boDau(c) && o.replace(/Ó/g, 'O') !== c.replace(/Ó/g, 'O'))), ganGiong = k.chu.map(chuHoa).filter(c => c.length >= 5 && !dung.some(o => o === c || o.startsWith(c) || c.startsWith(o)) && dung.some(o => o.length >= 5 && lech(c, o) <= (o.length > 7 ? 2 : 1))), sai = [...new Set([...ganGiong, ...k.chu_sai.map(chuHoa).filter(c => !dung.includes(c)), ...khacDau])];
  return [sai.length && 'chữ sai: ' + sai.slice(0, 4).join(' / '), k.dia_chi.some(x => /\d/.test(x)) && 'lộ địa chỉ: ' + k.dia_chi.slice(0, 3).join(' / '), k.day_dien && 'dây điện', k.meo && 'hình méo', k.cu_nat && 'phố cũ kỹ', !k.duong_pho && 'không phải cảnh phố', k.mot_nha && 'chỉ thấy một nhà', +k.diem < 7 && 'điểm ' + k.diem].filter(Boolean);
}
// soát 2 lần độc lập, cả hai cùng sạch mới lấy: một lần hay đọc sót dấu
async function soat(jpg, duocGhi, goi = fetch, mong) {
  // ảnh cả khung + 3 mảnh phóng to: chỉ xem cả khung thì AI tự "sửa" chữ sai trong đầu ("RÀO NAM" đọc thành "HÀO NAM")
  const sharp = require('sharp'), m = await sharp(jpg).metadata(), w = Math.round(m.width * .4), manh = await Promise.all([0, .3, .6].map(x => sharp(jpg).extract({ left: Math.round(m.width * x), top: Math.round(m.height * .3), width: w, height: Math.round(m.height * .4) }).resize(1280).jpeg({ quality: 90 }).toBuffer()));
  const p = [...[jpg, ...manh].map(d => ({ inline_data: { mime_type: 'image/jpeg', data: d.toString('base64') } })), { text: LENH_SOAT }], loi = [];
  for (const k of await Promise.all([0, 0.6].map(nhiet => CHUAN.hoiGemini(process.env.GEMINI_API_KEY, p, nhiet, goi, docSoat)))) loi.push(...saiCanh(k, mong), ...lyDo(k, duocGhi));   // soát 2 lần cùng lúc
  return [...new Set(loi)];
}

// cảnh đúng, chỉ sai chính tả: sửa đúng các biển đó, giữ nguyên phần còn lại
const lenhSuaChu = (sai, ten) => `Edit this street photo. Correct ONLY the lettering on signs; keep the camera angle, street, viaduct, buildings, vehicles, people, light and every sign's position, size and colours exactly as they are. These signs are misspelled: ${sai.join('; ')}. Every readable sign must carry one of these texts, copied letter by letter with every Vietnamese accent: ${ten.map(x => '"' + x + '"').join(', ')}. Any other sign with broken or misspelled words: replace the words with a simple logo or product picture, no letters. The blue street plate must read exactly "${ten.find(x => /^PHỐ /.test(x)) || ten[0]}". No house number, no street address.`;
async function ve(lenh, goi = fetch, ds = MODEL, anh) {
  const loi = [];
  for (const m of ds) {
    const goc = /2\.5/.test(m) ? 'https://us-central1-aiplatform.googleapis.com' : 'https://aiplatform.googleapis.com'; let r, j;
    try { r = await goi(goc + '/v1/publishers/google/models/' + m + ':generateContent', { method: 'POST', signal: AbortSignal.timeout(90000), headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GX_KEY.trim() }, body: JSON.stringify({ contents: [{ role: 'user', parts: [...(anh ? [{ inlineData: { mimeType: 'image/jpeg', data: anh.toString('base64') } }] : []), { text: lenh }] }], generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: '4:3' } } }) }); j = await r.json(); } catch { loi.push(m + ' không trả lời'); continue; }
    if (r.status === 401 || r.status === 403) throw Object.assign(new Error('Mã GX_KEY sai hoặc hết hạn 90 ngày'), { dung: true });
    const a = r.ok && ((((j.candidates || [])[0] || {}).content || {}).parts || []).filter(p => !p.thought && p.inlineData).pop();
    if (a) return { du: Buffer.from(a.inlineData.data, 'base64'), model: m }; loi.push(m + ' ' + (r.ok ? 'không ra ảnh' : r.status === 429 ? 'hết lượt' : r.status));
  }
  throw Object.assign(new Error(loi.join(', ')), { het: loi.every(l => /hết lượt/.test(l)) });
}

const timThat = (s, bay) => !s.nguon && !(s.timToi > bay), veDuoc = (o, s, bay) => !o.chiThat && !VE_DAT.has(o.k) && (!s.tep || NHE.test(s.model || '')) && !(s.nghiToi > bay);
async function chay({ goi = fetch, ds, coThat, bay = Date.now(), cho = 40000 } = {}) {
  if (!process.env.GX_KEY || !process.env.GEMINI_API_KEY) { console.log('Chưa có GX_KEY hoặc GEMINI_API_KEY, bỏ qua'); return 0; }
  fs.mkdirSync(KHO, { recursive: true }); const so = fs.existsSync(SO) ? JSON.parse(fs.readFileSync(SO, 'utf8')) : {}, sharp = require('sharp');
  const veLai = (process.env.VE_LAI || '').trim(), can = canVe(ds, so, { coThat, veLai, bay }); console.log(`Còn ${can.length} phố cần vẽ`); let xong = 0, luot = 0, tim = 0;
  for (const o of can) {
    const t0 = Date.now();
    if (luot >= MOI_LUOT && tim >= TIM_LUOT) break; const s = so[o.k] = so[o.k] || {}, dc = { type: 'mat_pho', houseNumber: null, alley: null, street: o.pho, district: o.quan };
    const cat = path.join(KHO, `cho-soat-${slug(o.k)}.jpg`), dangCho = !veLai && s.cho && fs.existsSync(cat);   // lượt trước vẽ xong mà máy soát bận: soát tiếp, khỏi vẽ lại. Web chỉ nhận tệp mp-*
    let osm; if (!dangCho && s.banDo && s.banDo.den > bay) osm = s.banDo.osm;   // bản đồ một phố nhớ 30 ngày, khỏi tra lại
    else if (!dangCho) try { osm = await PHO.lookupOSM(dc); if (osm.nguon !== 'nominatim') s.banDo = { osm, den: bay + 30 * 864e5 }; } catch { console.log(`${o.pho}: bản đồ không trả lời, để lượt sau`); continue; }
    // ảnh thật trước
    if (!dangCho && (timThat(s, bay) || veLai) && tim < TIM_LUOT && osm.nguon !== 'nominatim') { tim++; let r = null;
      try { r = await THAT.timAnhThat(dc, osm, { goi, cho: Math.min(cho, 6000), hoi: (p, doc) => CHUAN.hoiGemini(process.env.GEMINI_API_KEY, p, 0, goi, doc) }); if (!process.env.MAPILLARY_TOKEN && !r.jpg) s.timToi = bay + 2 * 864e5; else if (!r.jpg) s.timToi = bay + TIM_LAI * 864e5; console.log(`${o.pho}: tìm ảnh thật (${r.dem}) ${r.jpg ? 'CÓ, ' + r.nguon.loai + ' ' + r.nguon.nam : 'không có tấm đạt'}`); } catch (e) { console.log(`${o.pho}: tìm ảnh thật chưa được – ${e.message}`); }
      if (r && r.jpg) { const tep = `mp-that-${slug(o.k)}-${bay.toString(36)}.jpg`; fs.writeFileSync(path.join(KHO, tep), r.jpg); if (s.tep) fs.rmSync(path.join(KHO, s.tep), { force: true }); so[o.k] = { banDo: s.banDo, tep, nguon: r.nguon, ngay: new Date(bay + 7 * 36e5).toISOString().slice(0, 10) }; xong++; continue; } }
    if (!dangCho && !(veLai && !o.chiThat) && !veDuoc(o, s, bay)) continue; if (luot >= MOI_LUOT) continue;
    if (!dangCho && osm.nguon === 'nominatim') { console.log(`${o.pho}: bản đồ chính đang bận, chưa biết đặc điểm phố, để lượt sau`); continue; }
    const mong = dangCho ? s.cho.mong : mongCua(dc, osm), p = dangCho || osm.pho; if (!dangCho && (!p || !(PHO.laPhoLon(dc, p) || p.lanes || p.width))) { s.nghiToi = bay + 30 * 864e5; console.log(`${o.pho}: bản đồ không ghi đường rộng hẹp, không vẽ`); await nghi(Math.min(cho, 1500)); continue; }   // không đoán: AI hay vẽ phố nhỏ thành phố lớn
    if (luot++) await nghi(cho);
    const lenh = dangCho ? '' : PHO.buildRealtimeStreetPrompt(dc, osm, { date: new Date(bay) }), duocGhi = dangCho ? s.cho.duocGhi : [...lenh.matchAll(/"([^"]+)"/g)].map(m => m[1]);
    try {
      const a = dangCho ? { model: s.cho.model } : await ve(lenh, goi, (s.tep || KIEU_CU.has(o.k)) && !veLai ? MODEL.filter(m => !NHE.test(m)) : MODEL);   // đã có ảnh thì chỉ thay bằng bản tốt
      const nho = b => sharp(b).resize(1280, 960, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
      let jpg = dangCho ? fs.readFileSync(cat) : await sharp(a.du).resize(1280, 960, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer(); let loi;
      for (let i = 0; !loi; i++) try { loi = await soat(jpg, duocGhi, goi, mong); } catch (e) { if (i < 1 && !e.thieuMa) { await nghi(cho / 2); continue; } fs.writeFileSync(cat, jpg); s.cho = { model: a.model, duocGhi, mong }; throw new Error('vẽ xong nhưng máy soát bận (' + e.message + '), lượt sau soát tiếp'); }
      delete s.cho; fs.rmSync(cat, { force: true });
      for (let i = 0; i < 2 && loi.length && loi.every(l => /^chữ sai/.test(l)); i++) try { const b = await ve(lenhSuaChu(loi.map(l => l.slice(9)), duocGhi), goi, MODEL, jpg), moi = await nho(b.du); console.log(`${o.pho}: ${loi.join('; ')} → sửa chữ (${b.model})`); loi = await soat(moi, duocGhi, goi, mong); jpg = moi; a.model = b.model; } catch (e) { if (e.dung) throw e; break; }
      if (loi.length) { s.hong = (s.hong || 0) + 1; if (s.hong % 6 === 0) s.nghiToi = bay + NGHI_NGAY * 864e5; console.log(`${o.pho}: loại (${a.model}) – ${loi.join('; ')}`); continue; }
      const tep = `mp-tu-ve-${slug(o.k)}-${bay.toString(36)}.jpg`; fs.writeFileSync(path.join(KHO, tep), jpg); if (s.tep) fs.rmSync(path.join(KHO, s.tep), { force: true });
      so[o.k] = { banDo: s.banDo, tep, model: a.model, ngay: new Date(bay + 7 * 36e5).toISOString().slice(0, 10) }; xong++; console.log(`${o.pho}: ĐẠT (${a.model}), ${Math.round((Date.now() - t0) / 1000)} giây`);
    } catch (e) { console.log(`${o.pho}: ${e.message}`); if (e.dung) console.log('::error::' + e.message); if (e.dung || e.het) luot = MOI_LUOT; }      // hết lượt: lượt sau thử tiếp, không tính là hỏng
  }
  fs.writeFileSync(SO, JSON.stringify(so, null, 1)); if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `moi=${xong}\n`); return xong;
}
async function main() {
  const W = path.join(__dirname, 'web'), cfg = JSON.parse(fs.readFileSync(path.join(W, 'site.config.json'), 'utf8')), win = {}; new Function('window', 'module', fs.readFileSync(path.join(W, 'assets/loc.js'), 'utf8'))(win, undefined);
  const M = require('./web/assets/mau.js')({ cfg, BASE: '/', BO: win.LOC_TIN }); let raw;
  if (process.env.LISTINGS_FILE) raw = JSON.parse(fs.readFileSync(process.env.LISTINGS_FILE, 'utf8'));
  for (let i = 0; !raw && i < 4; i++) { if (i) await nghi(8000); try { const j = await (await fetch(cfg.sheetUrl + '?action=list', { signal: AbortSignal.timeout(90000) })).json(); if (j && j.ok && Array.isArray(j.items)) raw = j; } catch { } }
  if (!raw) throw new Error('Không đọc được bảng hàng'); const ds = M.tuBang(raw.items || raw), coThat = M.coPho;
  if (process.env.MAPILLARY_TOKEN && !fs.existsSync(path.join(W, 'assets/mapillary.svg'))) { console.log('Chưa có logo Mapillary (web/assets/mapillary.svg): điều khoản bắt hiện logo nên chưa lấy ảnh ở đó'); delete process.env.MAPILLARY_TOKEN; }
  if (process.env.CHI_XEM) return console.log(canVe(ds, {}, { coThat }).map(o => `${o.pho} (${o.quan}): ${o.soTin} tin, ít nhất ${o.itAnh} ảnh`).join('\n')); await chay({ ds, coThat });
}
module.exports = { saiCanh, mongCua, canVe, docSoat, lyDo, soat, ve, chay, MODEL };
if (require.main === module) main().catch(e => { console.log('::error::' + String(e.message).replace(/https?:\S+/g, '')); process.exit(1); });
