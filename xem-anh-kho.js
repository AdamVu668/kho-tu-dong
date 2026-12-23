/* Lấy danh sách ảnh trên kho của vài căn để xem lại. CHỈ ĐỌC kho, không ghi Google Trang tính, không dùng AI.
   Kho mã này công khai, nên kết quả được khoá mã trước khi in: chỉ máy của chủ web (giữ khoá riêng) mở được. */
const crypto = require('crypto'), zlib = require('zlib'), fs = require('fs'), path = require('path');
const khoa = (du, pub) => { const k = crypto.randomBytes(32), iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', k, iv), d = Buffer.concat([c.update(zlib.gzipSync(JSON.stringify(du), { level: 9 })), c.final()]); return Buffer.concat([crypto.publicEncrypt({ key: pub, oaepHash: 'sha256' }, k), iv, c.getAuthTag(), d]).toString('base64'); };
const mo = (chu, rieng) => { const b = Buffer.from(chu, 'base64'), k = crypto.privateDecrypt({ key: rieng, oaepHash: 'sha256' }, b.subarray(0, 384)), g = crypto.createDecipheriv('aes-256-gcm', k, b.subarray(384, 396)); g.setAuthTag(b.subarray(396, 412)); return JSON.parse(zlib.gunzipSync(Buffer.concat([g.update(b.subarray(412)), g.final()]))); };
async function chay(M, ids, pub) {
  const can = new Set(ids), ra = {}, t0 = Date.now(), kho = await M.moKho(); let p = 1;
  for (; p <= 400 && can.size && Date.now() - t0 < 12 * 60e3; p++) { const l = await M.search(kho, p, 'created_desc'); if (!l.length) break; for (const x of l.map(M.parse)) if (x && can.delete(String(x.id))) ra[x.id] = { sold: !!x.sold, anh: x.anhTat }; await M.sleep(600); }
  kho.close(); console.log(`Đọc ${p - 1} trang kho, thấy ${Object.keys(ra).length}/${ids.length} căn.`);
  console.log('KET-QUA-BAT-DAU'); for (const d of khoa(ra, pub).match(/.{1,180}/g)) console.log(d); console.log('KET-QUA-HET'); return ra;
}
if (require.main === module) { const ids = String(process.env.MA_CAN || '').split(/\D+/).filter(Boolean).slice(0, 40); if (!ids.length) { console.log('::error::Chưa nhập mã căn'); process.exit(1); } chay(require('./run.js'), ids, fs.readFileSync(path.join(__dirname, 'xem-anh-kho.pub'), 'utf8')).then(() => process.exit(0), e => { console.log('::error::' + String(e.message).replace(/https?:\S+/g, '').slice(0, 150)); process.exit(1); }); }
module.exports = { khoa, mo, chay };
