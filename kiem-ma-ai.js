/* Mỗi ngày kiểm 1 lần các mã AI trên GitHub: mã hỏng / hết hạn thì lượt chạy báo hỏng để GitHub gửi thư, tên mã hiện ngay trong thư.
   Đã gửi thư trong 7 ngày qua thì chỉ nhắc nhẹ, không gửi thêm mỗi ngày. CHI = cf | gx | hf | gemini | groq */
const { kiemMa, chuBao, MA } = require('./kiem-ma.js');
const E = process.env, CAI = { cfToken: E.CF_TOKEN, cfAccount: E.CF_ACCOUNT, gxKey: E.GX_KEY, hfToken: E.HF_TOKEN, geminiKey: E.GEMINI_API_KEY, groqKey: E.GROQ_KEY };
async function daBao(ten, tai = fetch) {
  try {
    const lay = async (p) => { const r = await tai(`https://api.github.com/repos/${E.GITHUB_REPOSITORY}/actions/${p}`, { headers: { Authorization: 'Bearer ' + E.GH_TOKEN, Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); };
    const tu = new Date(Date.now() - 6.5 * 864e5).toISOString().slice(0, 19) + 'Z', l = (await lay(`workflows/kiem-ma-ai.yml/runs?status=failure&per_page=10&created=%3E%3D${tu}`)).workflow_runs || [];
    for (const r of l) if (((await lay(`runs/${r.id}/jobs?per_page=20`)).jobs || []).some(j => j.name === ten && j.conclusion === 'failure')) return true;
  } catch (e) { console.log('Không xem được lượt trước: ' + e.message); }
  return false;
}
async function chay(tai) {
  const m = MA.find(x => x.id === E.CHI); if (!m) { console.log('Thiếu CHI'); return 1; }
  const [x] = await kiemMa(CAI, m.id, tai, tai ? 0 : 3000), ten = 'Mã ' + m.ten;
  if (x.ket !== 'hong' && x.ket !== 'sapHet') { console.log(`${ten}: ${{ ok: 'dùng tốt', chuaCo: 'chưa dán trên GitHub, bỏ qua', khongRo: 'chưa hỏi được, mai kiểm lại' }[x.ket]}`); return 0; }
  const cu = await daBao(ten, tai); console.log(`::${cu ? 'warning' : 'error'}::${chuBao(x)}. ${x.cach} Có mã mới thì dán vào Settings → Secrets → Actions trên GitHub.`); return cu ? 0 : 1;
}
module.exports = { chay, daBao };
if (require.main === module) chay().then(c => { process.exitCode = c; });
