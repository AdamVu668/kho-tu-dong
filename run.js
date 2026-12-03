/* =====================================================================
   MÁY TỰ ĐỘNG LẤY HÀNG KHO (khonhapho.com) → GOOGLE SHEET CỦA HOÀNG HIỆP REALTY
   - Đăng nhập kho, lấy danh sách căn mới cập nhật (qua websocket của kho)
   - Viết lại nội dung theo mẫu, giá = giá kho − 2% làm tròn LÊN tới 0,1 tỷ
   - Ảnh: bỏ ảnh đầu (mặt tiền), phóng 30%, làm sáng ấm, nén nhỏ
   - Gửi từng căn về Google Apps Script (tab "Kho tự động")
   Biến môi trường: KNP_USER, KNP_PASS, SHEET_URL, KHO_KEY
   Chạy thử không gửi: DRY_RUN=1 node run.js  (kết quả ở thư mục ./thu-nghiem)
   ===================================================================== */
const { sha3_512 } = require('js-sha3');
const WebSocket = require('ws');
const sharp = require('sharp');
const Anthropic = require('@anthropic-ai/sdk').default || require('@anthropic-ai/sdk');
const fs = require('fs');
const path = require('path');

const API = 'https://api.khonhapho.com';
const WS_URL = 'wss://api.khonhapho.com/ws';
const ORIGIN = 'https://khonhapho.com';
const GIAM = 0.02;              // trừ 2%
const ANH_MAX = 6;              // số ảnh mỗi căn
const ANH_XET = 14;             // số ảnh tối đa đưa AI xem mỗi căn
const SO_TRANG = 10;            // số trang tối đa (tab Tin mới nhất)
const AI_MODEL = process.env.AI_MODEL || 'claude-haiku-5-5';  // rẻ nhất; muốn chính xác hơn: secret AI_MODEL = claude-sonnet-5-5
const MOI_TRANG = 30;
const DRY = process.env.DRY_RUN === '1';
const QUAN = ['Hoàn Kiếm','Đống Đa','Ba Đình','Hai Bà Trưng','Cầu Giấy','Thanh Xuân','Tây Hồ','Nam Từ Liêm','Hà Đông','Bắc Từ Liêm','Long Biên','Hoàng Mai','Thanh Trì'];
const DUNG = /đã bán|đã chốt|dừng bán|tạm dừng|ngừng bán/i;

const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
const fmt = v => String(v).replace('.', ',');
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Google Apps Script ---------- */
async function sheet(body) {
  if (DRY && body.action !== 'khoConfig') return { ok: true, moi: null };
  const r = await fetch(process.env.SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...body, key: process.env.KHO_KEY }), redirect: 'follow' });
  const t = await r.text();
  try { return JSON.parse(t); } catch (e) { throw new Error('Google Sheet trả về lỗi: ' + t.slice(0, 200)); }
}

/* ---------- Kho ---------- */
async function login() {
  const r = await fetch(API + '/user/login', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: ORIGIN, Referer: ORIGIN + '/' },
    body: JSON.stringify({ user_name: process.env.KNP_USER, password: sha3_512(process.env.KNP_PASS || '') }) });
  const j = await r.json().catch(() => ({}));
  const find = o => { if (o && typeof o === 'object') { if (typeof o.token === 'string') return o.token; for (const k in o) { const x = find(o[k]); if (x) return x; } } return null; };
  const tok = find(j);
  if (!tok) throw new Error('Đăng nhập kho không thành công: ' + (j.message || r.status));
  return tok;
}
function openWs(token) {
  return new Promise((ok, no) => {
    const ws = new WebSocket(WS_URL, { headers: { Origin: ORIGIN } });
    const wait = {};
    ws.on('message', buf => {
      let j; try { j = JSON.parse(buf.toString()); } catch (e) { return; }
      for (const k of Object.keys(j)) if (wait[k]) { wait[k](j[k]); delete wait[k]; }
    });
    ws.on('error', no);
    const call = (cmd, data, ms = 30000) => new Promise((res, rej) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      wait[cmd + '_' + id] = res;
      ws.send(JSON.stringify({ cmd_id: id, cmd, time: id, data }));
      setTimeout(() => rej(new Error('Kho không trả lời: ' + cmd)), ms);
    });
    ws.on('open', async () => {
      try {
        const c = await call('connect', { token });
        if (!c.status) throw new Error('Kết nối kho bị từ chối: ' + c.message);
        ok({ call, close: () => ws.close() });
      } catch (e) { no(e); }
    });
  });
}
const search = (k, page, sort = 'created_desc') => k.call('searchPropertyV2', {
  title: '', branch_id: 1, depart_id: 0, user_id: 0, city: 0, districts: [], streets: [], max_price: '', min_price: '', price_ranges: [],
  project: '', property_features: [], property_type: '', sale_status: '', status: 1, sort, page, limit: MOI_TRANG
}).then(r => (r && r.data && r.data.list) || []);

/* ---------- Ngày đăng của bài trên kho ("30/11/2026 15:48:24") ---------- */
const ngayCua = d => { const m = String(d.created_date || '').match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : ''; };

/* ---------- AI lọc ảnh: bỏ ảnh mặt tiền, ảnh ngoài ngõ/phố, ảnh có người ---------- */
let ai = null;
const tokenDung = { vao: 0, ra: 0 };
const AI_HUONG_DAN = `Bạn giúp một môi giới bất động sản chọn ảnh đẹp để đăng tin bán nhà.
Các ảnh được đánh số theo thứ tự. Với MỖI ảnh, cho:
- "loai": một trong
  "phong_khach", "phong_ngu", "bep" (bếp, phòng ăn), "wc" (nhà vệ sinh, nhà tắm), "cau_thang", "san_thuong" (sân thượng, ban công, sân phơi),
  "thang_may", "gara" (gara, tầng 1 để xe, mặt bằng kinh doanh trong nhà), "phong_trong" (phòng trống, sàn trống chưa rõ công năng), "khac_trong_nha",
  "mat_tien" (mặt tiền, cổng, cửa nhà chụp từ phía trước, đứng ngoài nhìn vào), "ngoai_troi" (ngõ, đường, phố, biển tên đường, xe cộ, toà nhà nhìn từ ngoài),
  "nguoi" (ảnh có bất kỳ người nào, kể cả selfie của môi giới), "giay_to" (sổ đỏ, giấy tờ, bản đồ, chụp màn hình, ảnh có số điện thoại/chữ quảng cáo lớn), "kem" (quá mờ, tối, nghiêng, không rõ).
- "diem": 1-10, mức đẹp để đăng quảng cáo: sáng sủa, rộng, sạch, mới, gọn gàng, góc chụp đẹp = điểm cao; cũ, bẩn, chật, lộn xộn, tối, ẩm mốc = điểm thấp.
Trả lời DUY NHẤT một dòng JSON: {"anh":[{"loai":"...","diem":7}, ...]} đúng số phần tử bằng số ảnh, theo đúng thứ tự.`;
async function aiLocAnh(buffers) {
  if (!process.env.ANTHROPIC_API_KEY || !buffers.length) return null;          // chưa có khoá: không lọc bằng AI
  ai = ai || new Anthropic();
  const content = [];
  for (const [i, b] of buffers.entries()) {
    const nho = await sharp(b).resize({ width: 448, height: 448, fit: 'inside' }).jpeg({ quality: 68 }).toBuffer();   // ảnh nhỏ = ít token
    content.push({ type: 'text', text: `Ảnh ${i + 1}:` });
    content.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: nho.toString('base64') } });
  }
  content.push({ type: 'text', text: `Có ${buffers.length} ảnh. Trả về JSON.` });
  try {
    const haiku = /haiku/.test(AI_MODEL);
    const res = haiku
      // Haiku: tắt suy nghĩ (chỉ cần phân loại), không có chế độ dự phòng phía máy chủ
      ? await ai.messages.create({ model: AI_MODEL, max_tokens: 1200, thinking: { type: 'disabled' }, output_config: { effort: 'low' },
          system: AI_HUONG_DAN, messages: [{ role: 'user', content }] })
      : await ai.beta.messages.create({ model: AI_MODEL, max_tokens: 4000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
          output_config: { effort: 'low' }, system: AI_HUONG_DAN, messages: [{ role: 'user', content }] });
    if (res.usage) tokenDung.vao += res.usage.input_tokens || 0, tokenDung.ra += res.usage.output_tokens || 0;
    if (res.stop_reason === 'refusal') return null;
    const text = res.content.filter(b => b.type === 'text').map(b => b.text).join('');
    const m = text.match(/\{[\s\S]*\}/);
    const arr = m && JSON.parse(m[0]).anh;
    if (!Array.isArray(arr) || arr.length !== buffers.length) return null;
    return arr.map(v => ({ loai: String((v && v.loai) || 'kem'), diem: Math.max(1, Math.min(10, +(v && v.diem) || 1)) }));
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) console.log('  AI bận, thử lại sau:', e.message);
    else if (e instanceof Anthropic.APIError) console.log(`  AI lỗi ${e.status}:`, e.message);
    else console.log('  AI lỗi:', e.message);
    return null;
  }
}

/* ---------- AI viết mô tả ngắn gọn (rẻ: ~1 phần mười đồng mỗi căn với Haiku) ---------- */
const AI_VIET = `Bạn viết tin đăng bán nhà cho một môi giới bất động sản ở Hà Nội.
Từ ghi chú gốc (lộn xộn, viết tắt) hãy viết 2-3 câu mô tả NGẮN GỌN, tự nhiên, tiếng Việt có dấu, tổng dưới 280 ký tự.
Chỉ nói về căn nhà: vị trí, ngõ/phố, tiện ích xung quanh, thiết kế, công năng, nội thất, tiềm năng kinh doanh/cho thuê.
TUYỆT ĐỐI KHÔNG đưa: số điện thoại, số nhà, hoa hồng, phí, % , "môi giới", "MG", "tôn trọng", "thiện chí", "chính chủ", lời mời liên hệ, giá tiền, diện tích, số tầng, mặt tiền, pháp lý/sổ (các ý này đã có ở dòng khác).
Không lặp từ. Không bịa thông tin không có trong ghi chú.
Trả lời DUY NHẤT một dòng JSON: {"mo_ta":"..."}`;
async function aiVietBai(x) {
  if (!process.env.ANTHROPIC_API_KEY || !x.ttGoc) return null;
  ai = ai || new Anthropic();
  const goc = x.ttGoc.split(/\n+/).filter(s => !SDT.test(s)).join('\n').slice(0, 2500);
  try {
    const haiku = /haiku/.test(AI_MODEL);
    const messages = [{ role: 'user', content: `Loại: ${x.t}, ${x.d}\nGhi chú gốc:\n${goc}` }];
    const res = haiku
      ? await ai.messages.create({ model: AI_MODEL, max_tokens: 600, thinking: { type: 'disabled' }, output_config: { effort: 'low' }, system: AI_VIET, messages })
      : await ai.beta.messages.create({ model: AI_MODEL, max_tokens: 2000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
          output_config: { effort: 'low' }, system: AI_VIET, messages });
    if (res.usage) tokenDung.vao += res.usage.input_tokens || 0, tokenDung.ra += res.usage.output_tokens || 0;
    if (res.stop_reason === 'refusal') return null;
    const m = res.content.filter(b => b.type === 'text').map(b => b.text).join('').match(/\{[\s\S]*\}/);
    let s = m && String(JSON.parse(m[0]).mo_ta || '').trim();
    if (!s) return null;
    // kiểm tra lại lần nữa: bỏ vế câu còn sót số điện thoại / chữ cấm
    s = s.split(/(?<=[.!?])\s+/).filter(v => !SDT.test(v) && !BO.test(v)).join(' ');
    return s.length > 20 ? s.slice(0, 400) : null;
  } catch (e) { console.log('  AI viết bài lỗi:', e.message); return null; }
}

/* ---------- Chọn 4-6 ảnh đẹp, ưu tiên đủ loại phòng ---------- */
const TEN_LOAI = { phong_khach: 'Phòng khách', phong_ngu: 'Phòng ngủ', bep: 'Bếp', wc: 'WC', cau_thang: 'Cầu thang', san_thuong: 'Sân thượng',
  thang_may: 'Thang máy', gara: 'Tầng 1', phong_trong: 'Phòng trống', khac_trong_nha: 'Trong nhà', mat_tien: 'Mặt tiền', ngoai_troi: 'Ngoài trời',
  nguoi: 'Có người', giay_to: 'Giấy tờ', kem: 'Ảnh kém' };
const LOAI_BO = ['mat_tien', 'ngoai_troi', 'nguoi', 'giay_to', 'kem'];
const UU_TIEN = ['phong_khach', 'phong_ngu', 'bep', 'san_thuong', 'cau_thang', 'wc', 'thang_may', 'gara', 'phong_trong', 'khac_trong_nha'];
const DIEM_SAN = 5;          // dưới điểm này coi là xấu, chỉ lấy khi thiếu ảnh
const DIEM_XAU = 4;          // dưới điểm này không bao giờ đăng (web tự thêm ảnh minh họa)
function chonAnh(nhan, toiDa = ANH_MAX, toiThieu = 4) {
  const ung = nhan.map((n, i) => ({ ...n, i })).filter(n => !LOAI_BO.includes(n.loai));
  const chon = [], dem = {};
  const lay = n => { chon.push(n.i); dem[n.loai] = (dem[n.loai] || 0) + 1; };
  // vòng 1: mỗi loại phòng 1 ảnh đẹp nhất, theo thứ tự ưu tiên
  for (const l of UU_TIEN) {
    const tot = ung.filter(n => n.loai === l && n.diem >= DIEM_SAN && !chon.includes(n.i)).sort((a, b) => b.diem - a.diem)[0];
    if (tot && chon.length < toiDa) lay(tot);
  }
  // vòng 2: thêm ảnh đẹp còn lại (tối đa 2 ảnh mỗi loại), ví dụ phòng ngủ thứ hai
  ung.filter(n => n.diem >= DIEM_SAN && !chon.includes(n.i)).sort((a, b) => b.diem - a.diem)
    .forEach(n => { if (chon.length < toiDa && (dem[n.loai] || 0) < 2) lay(n); });
  // vòng 3: vẫn thiếu thì lấy cả ảnh điểm thấp hơn
  if (chon.length < toiThieu) ung.filter(n => !chon.includes(n.i) && n.diem >= DIEM_XAU).sort((a, b) => b.diem - a.diem)
    .forEach(n => { if (chon.length < toiThieu) lay(n); });
  // sắp xếp ảnh đã chọn: phòng khách lên đầu làm bìa, rồi theo thứ tự ưu tiên
  return chon.sort((a, b) => (UU_TIEN.indexOf(nhan[a].loai) - UU_TIEN.indexOf(nhan[b].loai)) || (nhan[b].diem - nhan[a].diem));
}

/* ---------- Đọc & viết lại theo mẫu ---------- */
const giaDang = g => g == null ? null : Math.ceil(Math.round(g * (1 - GIAM) * 1000) / 100) / 10;
function decodeKho(s) {
  // kho mã hoá emoji / chữ kiểu dáng thành [e_0x...]: giải mã rồi đưa chữ kiểu dáng về chữ thường, bỏ emoji
  return String(s || '').replace(/\[e_0x([0-9a-f]+)\]/gi, (m, h) => { try { return String.fromCodePoint(parseInt(h, 16)); } catch (e) { return ''; } })
    .normalize('NFKC').normalize('NFC')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}]/gu, '');
}
const BO = /(\bHĐ\b|\bĐC\s|\bĐC\d|NPHN|NPHCM|nguồn|#|mô tả\s*:|\bX\d\b|\d+\s*đến\s*\d+|\bACE\b|anh chị em|ae môi giới|môi giới|dẫn khách|báo tr(ư|)(ớ|o)?c|hoa hồng|\bHH\b|phí môi giới|chia hh|treo thưởng|thưởng|chỉ vàng|đầu chủ|sđt|\bsdt\b|liên hệ|\blh\b|zalo|hotline|chúc anh|chúc ace|may m[ắa]n|hỗ trợ tốt nhất|quay phim|chụp ảnh|quy trình|24\/7|%|thiện chí|tôn trọng|\bMG\b|\bMTG\b|trung gian|chính chủ|\binbox\b|\bib\b|nhắn tin|gọi ngay|\bcall\b|\bnet\b|cọc|xem nhà|xem thực tế|ưu tiên khách|khách thật|giá chào|giá bán|giá:|\d+([.,]\d+)?\s*(tỷ|ty|tr|triệu)(?=[\s.,]|$))/i;
const SDT = /(\+?84|0)\d{2}[\d .-]{6,10}\d/;
function cauCase(s) {
  const L = s.replace(/[^A-Za-zÀ-ỹ]/g, ''), U = L.replace(/[^A-ZÀ-ÝĂĐĨŨƠƯẠ-Ỹ]/g, '');
  if (L.length > 8 && U.length / L.length > 0.7) {
    s = s.toLowerCase(); s = s.charAt(0).toUpperCase() + s.slice(1);
    QUAN.concat(['Hà Nội', 'Ngoại Thương', 'Ngoại Giao', 'Giao Thông', 'Bách Khoa', 'Hồ Tây', 'Hồ Gươm']).forEach(n => { s = s.replace(new RegExp(n.toLowerCase(), 'g'), n); });
  }
  return s;
}
// bỏ từ / cụm từ lặp liền nhau: "căn hộ căn hộ" → "căn hộ", "Bán bán" → "Bán"
function boLap(s) {
  let truoc; s = String(s || '').replace(/\[object Object\]/g, '').replace(/\s{2,}/g, ' ');
  do { truoc = s; s = s.replace(/(^|[^\p{L}\p{N}])((?:[\p{L}\p{N}]+\s+){0,2}[\p{L}\p{N}]+)\s+\2(?![\p{L}\p{N}])/giu, '$1$2'); } while (s !== truoc);
  return s.replace(/\s+([,.])/g, '$1').replace(/,\s*,/g, ',').trim();
}
// vế câu trùng thông tin đã có ở dòng thông số (diện tích, tầng, mặt tiền, sổ, quận...)
const TRUNG_TT = /(diện tích|\bdt\b)\s*:?\s*[\d.,]*\s*(m2|m²|m)?|[\d.,]+\s*(m2|m²)|[\d.,]+\s*tầng|tầng\s*\d+|(mặt tiền|\bmt\b)\s*:?\s*[\d.,]*\s*m?|sổ (đỏ|hồng)( chính chủ)?|sổ vuông( vắn)?( đẹp)?|pháp lý.*|quận\s+[\p{L}]+(\s+[\p{L}]+)?/giu;
// Tóm tắt ngắn gọn: cắt theo từng vế câu, bỏ vế có số điện thoại / hoa hồng / câu môi giới / trùng thông số, bỏ vế lặp
function tomTat(content, max) {
  const out = [], daCo = new Set(); let len = 0;
  decodeKho(content).split(/\n+/).map(s => s.replace(/^[\s\-–•*+>.]+/, '').replace(/\s+/g, ' ').trim())
    .filter(s => s.length > 4 && !SDT.test(s))
    .forEach(dong => {
      if (/^(T|Tầng)\s*\d+([,\s]*\d+)*\s*:/i.test(dong) || /^pháp lý/i.test(dong) || /^giá/i.test(dong)) return;
      dong = cauCase(dong).replace(/[.:]{2,}/g, '.').replace(/\.{3,}/g, ',').replace(/\s+-\s+/g, ', ');
      dong.split(/[.;!?]+|,\s+/).map(v => boLap(v.replace(/^[\s,:]+|[\s,:]+$/g, ''))).forEach(v => {
        if (BO.test(v)) return;
        v = v.replace(TRUNG_TT, '').replace(/\s{2,}/g, ' ').replace(/^[\s,:;-]+|[\s,:;-]+$/g, '');     // bỏ phần trùng thông số, giữ phần còn lại
        if (v.length < 6 || !/\p{L}{2}/u.test(v)) return;
        if (out.length && /^\p{Lu}\p{Ll}/u.test(v)) v = v.charAt(0).toLowerCase() + v.slice(1);
        const k = norm(v).replace(/[^a-z0-9]/g, '');
        if (daCo.has(k) || [...daCo].some(x => x.includes(k) || k.includes(x))) return;
        if (len + v.length + 2 > max) return;
        daCo.add(k); out.push(v); len += v.length + 2;
      });
    });
  if (!out.length) return '';
  const s = out.join(', ');
  return s.charAt(0).toUpperCase() + s.slice(1) + '.';
}
function phapLyChiTiet(content) {
  const l = decodeKho(content).split(/\n+/).find(s => /pháp lý/i.test(s)) || '';
  return l.replace(/^.*?pháp lý\s*:?\s*/i, '').replace(/^hiện trạng\s*/i, '').replace(/[.!\s]+$/, '').trim();
}
function parse(d) {
  const ten = v => !v ? '' : typeof v === 'string' ? v : (v.name || v.title || '');
  const quan = ten(d.district), pho = ten(d.street).trim(), duAn = ten(d.project).trim();
  if (!QUAN.includes(quan)) return null;
  const st = (d.sale_status && d.sale_status.name) || '';
  const feats = (d.property_feature || []).map(f => f.name).filter(Boolean);
  const has = f => feats.some(x => norm(x) === norm(f));
  const loai = (d.property_type && d.property_type.name) || '';
  const isCC = /chung cư/i.test(loai), isTT = has('Căn hộ tập thể');
  const area = +d.useable_area > 0 ? +d.useable_area : +d.area || 0;
  const floors = +d.floor || null, front = +d.facade || null;
  const c4 = has('Cấp 4') || (!isCC && floors != null && floors <= 1);
  const giaKho = d.price ? Math.round(d.price / 1e7) / 100 : null;     // VNĐ → tỷ
  let cat = 'nhapho', catName = 'Nhà phố', type = '';
  if (isTT) { cat = 'tapthe'; catName = 'Tập thể'; }
  else if (isCC) { cat = 'chungcu'; catName = 'Chung cư'; }
  else type = has('Khách sạn') || has('Nhà nghỉ') ? 'Khách sạn' : has('Biệt thự') ? 'Biệt thự'
    : has('Chung cư Mini') || has('Căn hộ dịch vụ') ? 'Toà CCMN' : has('Mặt phố') ? 'Mặt phố'
    : has('Đất') || c4 ? 'Đất/C4' : has('Văn phòng') ? 'Toà văn phòng' : has('Liền kề') ? 'Liền kề'
    : has('Kho xưởng') ? 'Kho xưởng' : 'Nhà riêng';
  const pre = { 'Mặt phố': 'Nhà mặt phố', 'Khách sạn': 'Khách sạn', 'Biệt thự': 'Biệt thự', 'Toà CCMN': 'Toà CCMN', 'Toà văn phòng': 'Toà văn phòng',
    'Liền kề': 'Liền kề', 'Kho xưởng': 'Kho xưởng', 'Đất/C4': c4 && floors ? 'Nhà cấp 4' : 'Đất' }[type];
  const t = isCC || isTT ? (isTT ? 'Tập thể ' : 'Căn hộ ') + (duAn || pho || quan)
    : (pre || (has('Ngõ ô tô') ? 'Nhà ngõ ô tô' : 'Nhà riêng')) + ' ' + (pho || quan);
  const price = giaDang(giaKho);
  let legal = (d.legal_status && d.legal_status.name) || '';
  if (/sổ đỏ\s*\/\s*sổ hồng|sổ hồng/i.test(legal)) legal = 'Sổ hồng'; else if (/^sổ đỏ$/i.test(legal)) legal = 'Sổ đỏ';
  else if (/chưa sổ|chờ/i.test(legal)) legal = 'Chờ sổ'; else if (/thiếu seri/i.test(legal)) legal = 'Có sổ';
  const dd = feats.filter(f => !/^(Mặt phố|Biệt thự|Khách sạn|Văn phòng|Đất|Chung cư Mini|Cấp 4|Căn hộ|Căn hộ tập thể)$/i.test(f));
  // Bố cục bài: 1) Tiêu đề  2) Mô tả ngắn gọn  3) Pháp lý + giá
  const p1 = boLap('Bán ' + (isTT ? 'căn hộ ' : '') + t.charAt(0).toLowerCase() + t.slice(1) + ', ' + quan);
  const thongSo = 'Diện tích ' + fmt(area) + ' m²' +
    (!isCC && !isTT && floors > 1 ? ', ' + fmt(floors) + ' tầng' : '') + (c4 && !isCC ? ', nhà cấp 4' : '') +
    ((isCC || isTT) && floors ? ', tầng ' + floors : '') + (front >= 4 && !isCC && !isTT ? ', mặt tiền ' + fmt(front) + ' m' : '') + '.' +
    (dd.length ? ' ' + dd.join(', ') + '.' : '');
  let tt = tomTat(d.content, 260);
  [duAn, pho, quan].filter(Boolean).forEach(n => { tt = tt.replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), n); });
  const p2 = boLap(thongSo + (tt ? ' ' + tt : ''));
  const plct = phapLyChiTiet(d.content).replace(/sổ (đỏ|hồng)(\s*\/\s*sổ (đỏ|hồng))?|chính chủ/gi, '').replace(/\s{2,}/g, ' ').replace(/^[\s,.;-]+|[\s,.;-]+$/g, '');
  const p3 = (legal || plct ? 'Pháp lý: ' + [legal, plct].filter(Boolean).join(', ') + '. ' : '') + (price == null ? 'Giá: thỏa thuận.' : 'Giá chào ' + fmt(price) + ' tỷ, có thương lượng.');
  const imgs = (d.images || []).map(x => x && (x.location || x.url)).filter(Boolean);
  return {
    id: String(d._id), cat, catName, type, t, d: quan, area, floors: isCC || isTT ? null : floors, front: front >= 4 ? front : null,
    lvl: (isCC || isTT) && floors ? 'Tầng ' + floors : '', rooms: '', price, giaKho, legal, st, feats,
    desc: dd.slice(0, 3).join(', ') || (c4 ? 'Nhà cấp 4' : ''), bai: [p1, p2, p3].filter(Boolean).join('\n\n'),
    anh: imgs.slice(0, ANH_XET), ngay: ngayCua(d), thongSo, ttGoc: decodeKho(d.content),
    diaChi: [ten(d.house_number) || String(d.house_number || '').trim(), pho, duAn, quan].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(', '), goc: String(d.title || '').split('\n')[0].replace(/\s+(Hà Nội|HĐ)\b.*$/i, '').slice(0, 200), sold: DUNG.test(st)
  };
}

/* ---------- Ảnh: phóng 30%, sáng ấm, nén ---------- */
async function taiAnh(url) {
  const r = await fetch(url); if (!r.ok) throw new Error('ảnh lỗi ' + r.status);
  return sharp(Buffer.from(await r.arrayBuffer())).rotate().toBuffer();            // xoay đúng chiều trước
}
async function xuLyAnh(buf) {
  const m = await sharp(buf).metadata(), W = m.width, H = m.height;
  const cw = Math.round(W / 1.3), ch = Math.round(H / 1.3);
  const out = await sharp(buf)
    .extract({ left: Math.round((W - cw) / 2), top: Math.round((H - ch) * 0.42), width: cw, height: ch })
    .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
    .modulate({ brightness: 1.08, saturation: 1.08 })
    .linear([1.06, 1.0, 0.93], [4, 2, 0])
    .sharpen({ sigma: 0.8 })
    .jpeg({ quality: 70, mozjpeg: true, progressive: true }).toBuffer();
  return out;
}

/* ---------- Chạy ---------- */
(async () => {
  const kq = { added: 0, updated: 0, removed: 0, skipped: 0 };
  let cfg = { max: 15, districts: [] };
  try {
    if (!DRY) { cfg = await sheet({ action: 'khoConfig', force: true }); if (!cfg.ok) throw new Error(cfg.error); }
    else cfg.max = +process.env.DRY_MAX || 3;
    const token = await login();
    const kho = await openWs(token);
    console.log('Đã kết nối kho.');
    // Tab "Tin mới nhất": lấy hết bài của NGÀY MỚI NHẤT trên kho (bài đầu tiên thuộc ngày nào thì lấy cả ngày đó)
    let all = [], ngayMoi = '';
    for (let p = 1; p <= SO_TRANG; p++) {
      const l = await search(kho, p, 'created_desc');
      if (!l.length) break;
      if (!ngayMoi) ngayMoi = ngayCua(l[0]);
      const cungNgay = l.filter(x => ngayCua(x) === ngayMoi);
      all = all.concat(cungNgay);
      if (cungNgay.length < l.length || l.length < MOI_TRANG) break;
      await sleep(800);
    }
    console.log(`Tab Tin mới nhất: ngày ${ngayMoi.split('-').reverse().join('/')} có ${all.length} bài.`);
    // Thêm 2 trang "Tin nổi bật" (cập nhật gần đây) để biết căn nào đổi giá / đã bán
    let capNhat = [];
    for (let p = 1; p <= 2; p++) { capNhat = capNhat.concat(await search(kho, p, 'updated_desc')); await sleep(800); }
    kho.close();
    const ds = all.map(parse).filter(Boolean)
      .filter(x => !cfg.districts || !cfg.districts.length || cfg.districts.includes(x.d));
    kq.skipped = all.length - ds.length;
    console.log(`${ds.length} căn thuộc 13 quận (bỏ ${kq.skipped} căn ngoài quận / thiếu thông tin).`);
    const theoDoi = ds.concat(capNhat.map(parse).filter(Boolean).filter(x => !ds.some(y => y.id === x.id)));
    const sync = await sheet({ action: 'khoSync', items: theoDoi.map(x => ({ id: x.id, price: x.price, giaKho: x.giaKho, st: x.st, sold: x.sold })) });
    if (!sync.ok) throw new Error(sync.error);
    kq.updated = sync.capNhat || 0; kq.removed = sync.go || 0;
    const moiAll = DRY ? ds.filter(x => !x.sold).map(x => x.id) : sync.moi;
    const moi = moiAll.filter(id => ds.some(x => x.id === id));      // chỉ đăng bài của ngày mới nhất
    const lam = ds.filter(x => moi.includes(x.id) && !x.sold).slice(0, cfg.max);
    console.log(`Căn mới cần đăng: ${lam.length}`);
    if (DRY) fs.mkdirSync('thu-nghiem', { recursive: true });
    for (const x of lam) {
      // tải ảnh gốc → AI ghi loại phòng + chấm điểm → chọn 4-6 ảnh đẹp; tất cả ảnh vẫn gửi lên để anh tự chọn khi duyệt
      const goc = [];
      for (const u of x.anh) { try { goc.push(await taiAnh(u)); } catch (e) { console.log('  bỏ 1 ảnh lỗi:', e.message); } }
      const nhan = await aiLocAnh(goc);
      const thuTu = nhan ? chonAnh(nhan) : goc.map((_, i) => i).filter(i => goc.length < 2 || i > 0).slice(0, ANH_MAX);   // không có AI: bỏ ảnh đầu
      if (nhan) console.log(`  AI: chọn ${thuTu.length}/${goc.length} ảnh: ${thuTu.map(i => TEN_LOAI[nhan[i].loai] + ' ' + nhan[i].diem).join(', ')}`);
      if (thuTu.length < 3) console.log(`  ${x.t}: chỉ có ${thuTu.length} ảnh đẹp, web sẽ thêm ảnh minh họa`);
      // AI viết lại phần mô tả ngắn gọn (nếu có khoá AI); không có thì dùng bản tự tóm tắt
      const moTa = await aiVietBai(x);
      if (moTa) x.bai = [x.bai.split('\n\n')[0], boLap(x.thongSo + ' ' + moTa), x.bai.split('\n\n').slice(2).join('\n\n')].filter(Boolean).join('\n\n');
      const anh = [];
      const thuTuGui = thuTu.concat(goc.map((_, i) => i).filter(i => !thuTu.includes(i)));   // ảnh chọn trước, ảnh còn lại sau
      for (const i of thuTuGui) {
        try {
          const b = await xuLyAnh(goc[i]);
          const chonAnhNay = thuTu.includes(i);
          const ghiChu = nhan ? `${TEN_LOAI[nhan[i].loai] || nhan[i].loai} · ${nhan[i].diem}` : '';
          if (DRY) fs.writeFileSync(path.join('thu-nghiem', `${x.id}-${String(anh.length + 1).padStart(2, '0')}-${chonAnhNay ? 'CHON' : 'khac'}-${(ghiChu || 'x').replace(/[^\w]+/g, '_')}.jpg`), b);
          anh.push({ data: 'data:image/jpeg;base64,' + b.toString('base64'), chon: chonAnhNay, nhan: ghiChu });
        } catch (e) { console.log('  bỏ 1 ảnh:', e.message); }
      }
      x.aiLoc = !!nhan;
      const { anh: _, sold, ngay, thongSo, ttGoc, ...item } = x;
      if (DRY) { fs.writeFileSync(path.join('thu-nghiem', `${x.id}.json`), JSON.stringify(item, null, 1)); kq.added++; console.log(`  [thử] ${x.t} – ${x.price} tỷ – ${anh.length} ảnh`); continue; }
      const r = await sheet({ action: 'khoAdd', item, images: anh });
      if (r.ok && !r.dup) { kq.added++; console.log(`  + ${x.t} – ${x.price} tỷ – ${r.images} ảnh – ${r.status}`); }
      else if (!r.ok) console.log('  lỗi:', r.error);
    }
    console.log('Xong:', JSON.stringify(kq), `| AI dùng ${tokenDung.vao} token vào, ${tokenDung.ra} token ra (${AI_MODEL})`);
    await sheet({ action: 'khoDone', ...kq });
  } catch (e) {
    console.error('LỖI:', e.message);
    try { await sheet({ action: 'khoDone', ...kq, error: e.message }); } catch (x) {}
    process.exit(1);
  }
})();
