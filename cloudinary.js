/* Cloudinary (gói miễn phí): nguồn sửa ảnh dự phòng cuối cùng, CHỈ xoá đồ thừa theo tên món, không sơn lại, không đổi đồ, không xoá người.
   Tệp này dùng chung: bản gốc ở Website-Hoang-Hiep-CHINH-git, app chép y nguyên. Mã là 1 dòng "cloudinary://key:secret@tên". Không in mã ra đâu. */
const { createHash, randomBytes } = require('crypto');
const docMa = s => { const m = /cloudinary:\/\/(\d{6,}):([\w-]{12,})@([\w-]+)/.exec(String(s || '')); return m ? { key: m[1], bi: m[2], ten: m[3] } : null; };
const NGUOI = /\b(person|people|man|men|woman|women|child|children|kid|baby|boy|girl|human|face|hands?|arms?|legs?|foot|feet|reflection)\b/i;
const dsMon = a => [...new Set((Array.isArray(a) ? a : String(a || '').split(/,| and /)).map(x => String(x).replace(/[^A-Za-z0-9 -]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40)).filter(x => x.length > 1 && !NGUOI.test(x)))].slice(0, 10);
const lenh = mon => `e_gen_remove:prompt_(${mon.join(';')});remove-shadow_true/f_jpg,q_90`;
const ky = (p, bi) => createHash('sha1').update(Object.keys(p).sort().map(k => k + '=' + p[k]).join('&') + bi).digest('hex');
const loi = (chu, them = {}) => Object.assign(new Error(chu), them);
const xet = (st, chu) => {
  if ([420, 429].includes(st) || /limit|quota|credits/i.test(chu)) return loi('Cloudinary hết lượt miễn phí', { dung: true, het: true });
  if ([401, 403].includes(st)) return loi('Mã Cloudinary không đúng hoặc đã bị khoá', { dung: true });
  return loi('Cloudinary báo lỗi ' + st);
};
const goi = async (u, o, ms) => { try { return await fetch(u, { ...o, signal: AbortSignal.timeout(ms) }); } catch (e) { throw loi(e.name === 'TimeoutError' ? 'Cloudinary xử lý quá lâu' : 'Không kết nối được Cloudinary'); } };
const gui = async (m, viec, p, them = {}, ms = 120e3) => {
  p = { ...p, timestamp: Math.floor(Date.now() / 1000) }; const f = new FormData();
  for (const [k, v] of Object.entries({ ...p, api_key: m.key, signature: ky(p, m.bi) })) f.append(k, String(v));
  for (const [k, v] of Object.entries(them)) f.append(k, v, 'anh.jpg');
  const r = await goi(`https://api.cloudinary.com/v1_1/${m.ten}/image/${viec}`, { method: 'POST', body: f }, ms), j = await r.json().catch(() => ({}));
  if (!r.ok) throw xet(r.status, String((j.error || {}).message || '')); return j;
};
// buf: ảnh JPEG; mon: tên món tiếng Anh. Trả về ảnh JPEG đã xoá. Xong là xoá ảnh khỏi Cloudinary
async function xoaDo(ma, buf, mon, { cho = 3000 } = {}) {
  const m = docMa(ma); if (!m) throw loi('Mã Cloudinary không đúng', { dung: true });
  const ds = dsMon(mon); if (!ds.length) throw loi('Cloudinary chỉ xoá được đồ thừa');
  const id = 'tam-' + randomBytes(12).toString('hex');
  try {
    const j = await gui(m, 'upload', { eager: lenh(ds), public_id: id }, { file: new Blob([buf], { type: 'image/jpeg' }) }), u = String(((j.eager || [])[0] || {}).secure_url || '');
    if (!u.startsWith('https://res.cloudinary.com/')) throw loi('Cloudinary chưa sửa được ảnh này');
    for (let i = 0; ; i++) {
      const r = await goi(u, {}, 60e3);
      if (r.status === 423 && i < 15) { await new Promise(k => setTimeout(k, cho)); continue; }      // 423 = đang làm
      if (!r.ok) throw xet(r.status, String((r.headers && r.headers.get('x-cld-error')) || ''));
      const b = Buffer.from(await r.arrayBuffer()); if (b.length < 1000) throw loi('Cloudinary không trả về ảnh'); return b;
    }
  } finally { await gui(m, 'destroy', { invalidate: 'true', public_id: id }, {}, 20e3).catch(() => {}); }
}
// thử mã, không tốn lượt
async function thuMa(ma) {
  const m = docMa(ma); if (!m) throw loi('Mã Cloudinary phải có dạng cloudinary://số:chữ@tên');
  const r = await goi(`https://api.cloudinary.com/v1_1/${m.ten}/ping`, { headers: { Authorization: 'Basic ' + Buffer.from(m.key + ':' + m.bi).toString('base64') } }, 20e3); if (!r.ok) throw xet(r.status, '');
}
module.exports = { docMa, dsMon, lenh, ky, xoaDo, thuMa };
