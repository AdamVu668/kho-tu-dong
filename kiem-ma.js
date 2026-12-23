// 🔑 Kiểm mã AI còn dùng được không (người dùng nhờ 23/12): mỗi mã hỏi 1 câu nhẹ, không tạo ảnh, không in mã.
// Dùng chung: app gọi ở server.js (chữ đỏ), GitHub gọi ở kiem-ma-ai.js (gửi thư). Sửa ở app rồi chép sang kho web.
// ket: ok | hong (sai, bị khoá, hết hạn) | sapHet | khongRo (mạng lỗi, hết lượt, quá tải: KHÔNG báo hỏng)
const MA = [
  { id: 'cf', ten: 'Cloudflare', viec: 'sửa ảnh', can: ['cfToken', 'cfAccount'] },
  { id: 'gx', ten: 'Google Express', viec: 'sửa ảnh', can: ['gxKey'] },
  { id: 'hf', ten: 'Hugging Face', viec: 'sửa ảnh', can: ['hfToken'] },
  { id: 'gemini', ten: 'Gemini', viec: 'viết bài, lọc ảnh', can: ['geminiKey'] },
  { id: 'groq', ten: 'Groq', viec: 'viết bài', can: ['groqKey'] },
];
const CACH = {
  cf: 'Mở dash.cloudflare.com bằng đúng tài khoản cũ, tạo mã (API Token) mới, chọn không đặt ngày hết hạn. Không cần đổi mail.',
  gx: 'Hết 90 ngày dùng thử thì bật thanh toán trong chính tài khoản Google đó để dùng tiếp, hoặc bỏ trống: ảnh vẫn được sửa bằng Cloudflare và Hugging Face.',
  hf: 'Mở huggingface.co → Settings → Access Tokens, tạo mã mới trong tài khoản cũ.',
  gemini: 'Mở aistudio.google.com/app/apikey, tạo mã mới.',
  groq: 'Mở console.groq.com/keys, tạo mã mới.',
};
const HOI = {
  async cf(c, goi) {
    const H = { headers: { Authorization: 'Bearer ' + c.cfToken } }, G = 'https://api.cloudflare.com/client/v4/', r = await goi(G + 'accounts/' + c.cfAccount + '/ai/models/search?per_page=1', H);
    if ([400, 401, 403, 404].includes(r.s)) return { ket: 'hong' }; if (!r.ok) return { ket: 'khongRo' };
    const v = await goi(G + 'user/tokens/verify', H).catch(() => ({})), het = Date.parse((((v.j || {}).result) || {}).expires_on || '');
    return het && het - Date.now() < 7 * 864e5 ? { ket: 'sapHet', ngay: het } : { ket: 'ok' };
  },
  async gx(c, goi) {
    for (const m of ['gemini-3.1-flash-lite', 'gemini-3.5-flash']) {
      const r = await goi('https://aiplatform.googleapis.com/v1/publishers/google/models/' + m + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': c.gxKey }, body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'Reply OK' }] }], generationConfig: { maxOutputTokens: 5 } }) });
      if (r.ok) return { ket: 'ok' }; if ([401, 403].includes(r.s) || /api key/i.test(r.loi)) return { ket: 'hong' };
    }
    return { ket: 'khongRo' };
  },
  async hf(c, goi) { const r = await goi('https://huggingface.co/api/whoami-v2', { headers: { Authorization: 'Bearer ' + c.hfToken } }); return { ket: r.ok ? 'ok' : r.s === 401 ? 'hong' : 'khongRo' }; },
  async gemini(c, goi) { const r = await goi('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1', { headers: { 'x-goog-api-key': c.geminiKey } }); return { ket: r.ok ? 'ok' : [401, 403].includes(r.s) || /api key/i.test(r.loi) ? 'hong' : 'khongRo' }; },
  async groq(c, goi) { const r = await goi('https://api.groq.com/openai/v1/models', { headers: { Authorization: 'Bearer ' + c.groqKey } }); return { ket: r.ok ? 'ok' : r.s === 401 ? 'hong' : 'khongRo' }; },
};
async function kiemMa(cai, chi, tai = fetch, cho = 3000) {
  const goi = async (u, o) => { const r = await tai(u, { ...o, signal: AbortSignal.timeout(30000) }), j = await r.json().catch(() => ({})); return { ok: r.ok, s: r.status, j, loi: String(((j || {}).error || {}).message || '') }; };
  return Promise.all(MA.filter(m => (!chi || chi === m.id)).map(async m => {
    const c = {}; for (const k of m.can) c[k] = String((cai || {})[k] || '').trim(); const ra = { id: m.id, ten: m.ten, viec: m.viec, cach: CACH[m.id] };
    if (m.can.some(k => !c[k])) return { ...ra, ket: 'chuaCo' };
    const hoi = () => HOI[m.id](c, goi).catch(() => ({ ket: 'khongRo' })); let r = await hoi();
    if (r.ket === 'hong') { await new Promise(x => setTimeout(x, cho)); r = await hoi(); }   // hỏi lại 1 lần cho chắc rồi mới báo
    return { ...ra, ...r };
  }));
}
const chuBao = (x) => x.ket === 'sapHet' ? `Mã ${x.ten} (${x.viec}) sẽ hết hạn ngày ${new Date(x.ngay + 7 * 36e5).toISOString().slice(0, 10).split('-').reverse().join('/')}` : `Mã ${x.ten} (${x.viec}) không dùng được nữa: ${x.id === 'gx' ? 'đã hết 90 ngày dùng thử, hoặc mã bị xoá' : 'mã sai, bị xoá hoặc hết hạn'}`;

// phần cho app: tự kiểm 2 phút sau khi mở, rồi 12 giờ/lần; vừa đổi mã thì kiểm lại ngay lần hỏi kế
function choApp(DB, { tai, chay = true } = {}) {
  let ds = [], luc = 0, dau = '', dang = null; const vt = () => require('crypto').createHash('sha256').update(JSON.stringify(MA.flatMap(m => m.can).map(k => DB.cai[k] || ''))).digest('hex');
  const kiem = () => dang || (dang = (async () => { const d = vt(), cu = dau === d ? ds : []; const m = await kiemMa(DB.cai, null, tai); ds = m.map(x => x.ket === 'khongRo' ? cu.find(y => y.id === x.id) || x : x); dau = d; luc = Date.now(); })().catch(() => { luc = Date.now(); }).finally(() => { dang = null; }));
  if (chay) { setTimeout(kiem, 12e4).unref(); setInterval(kiem, 12 * 36e5).unref(); }
  return { kiem, API: { 'GET /api/ma-ai': () => { if (luc && dau !== vt()) kiem(); return { luc, ds: dau === vt() ? ds.filter(x => x.ket === 'hong' || x.ket === 'sapHet').map(x => ({ id: x.id, chu: chuBao(x), cach: x.cach })) : [] }; } } };
}
module.exports = { kiemMa, chuBao, choApp, MA };
