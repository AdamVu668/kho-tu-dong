/* So 2 cách xem kỹ ảnh bằng Gemini thật: từng tấm (đang dùng) và gộp LO tấm một lần. 23/12 thử 6 tấm: sót 1 ảnh mặt tiền; 27/12 thử 3 tấm. Chạy ở workflow "Thử gộp kiểm ảnh".
   Lấy ảnh thô trên kho, CHỈ ĐỌC: không ghi Google Trang tính, không lưu, không in ảnh hay địa chỉ. Chỉ in số thứ tự và con số. */
const sharp = require('sharp'), CHUAN = require('./chuan.js'), M = require('./run.js');
const KEY = process.env.GEMINI_API_KEY, NHO = process.env.THU_NHANH ? 1 : 1000, ngu = s => new Promise(r => setTimeout(r, s * NHO));
const LO = +(process.env.THU_LO || 3), SO = +(process.env.THU_SO || 45);
let goi = 0; const HET = Symbol('het');
const b64 = async (b, c, q) => (await sharp(b).rotate().resize({ width: c, height: c, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: q }).toBuffer()).toString('base64');
async function hoi(viec) {   // hết lượt của phút thì đợi; 3 lần vẫn hết = hết lượt ngày
  for (let lan = 0; ; lan++) try { goi++; const k = await viec(); await ngu(5); return k; }
    catch (e) { const het = /hết lượt/.test(e.message); if (lan >= 2) { if (het) { console.log('Hết lượt Gemini. Google báo: ' + ((e.han || []).join('; ') || 'không nói rõ')); throw HET; } return null; } await ngu(het ? 65 : 10); }
}
const chay = async () => {
  if (!KEY) throw new Error('Chưa có GEMINI_API_KEY');
  await hoi(() => CHUAN.hoiGemini(KEY, [{ text: 'Return JSON only: {"ok":true}' }], 0, fetch, t => JSON.parse(t)));   // hết lượt thì biết ngay, khỏi đọc kho
  const kho = await M.moKho(), ds = []; for (const p of [2, 5, 8]) { ds.push(...(await M.search(kho, p, 'created_desc')).map(M.parse).filter(x => x && !x.sold && x.anhTat.length >= 5)); await ngu(1); } kho.close();
  // vòng 1: xem lướt để gom nhiều ảnh khó (có người, mặt tiền, số nhà), thêm ảnh sạch
  const kho1 = []; for (const [c, x] of ds.slice(0, 16).entries()) {
    if (kho1.length >= SO * 2 && kho1.filter(y => y.bo).length >= SO * .6) break;   // đủ ảnh khó thì thôi, đỡ tốn lượt
    const buf = []; for (const u of x.anhTat.slice(0, 12)) try { buf.push(await M.taiAnh(u)); } catch (e) {}
    const nho = await Promise.all(buf.map(b => b64(b, 640, 72))), k = nho.length ? await hoi(() => CHUAN.xemAnh(nho, KEY)) : null; if (k) k.forEach((q, i) => kho1.push({ ten: `căn ${c + 1} ảnh ${i + 1}`, b: buf[i], bo: q.bo }));
  }
  const loai = l => kho1.filter(x => l === '' ? !x.bo : new RegExp(l).test(x.bo)), de = [...loai('người').slice(0, SO / 3), ...loai('Mặt tiền').slice(0, SO / 5), ...loai('số nhà').slice(0, SO / 8)]; de.push(...loai('').slice(0, SO - de.length));
  de.sort((a, b) => kho1.indexOf(a) - kho1.indexOf(b)); console.log(`Đề thử: ${de.length} ảnh (vòng lướt thấy ${loai('người').length} ảnh có người, ${loai('Mặt tiền').length} mặt tiền, ${loai('số nhà').length} số nhà / biển trong ${kho1.length} ảnh)`);
  for (const x of de) x.d = await b64(x.b, 1280, 82);
  const g0 = goi; for (let i = 0; i < de.length; i += LO) { const lo = de.slice(i, i + LO), k = await hoi(() => CHUAN.xemKyLo(lo.map(x => x.d), KEY)); lo.forEach((x, j) => { x.lo = k ? k[j].bo : null; }); }
  const g1 = goi; for (const x of de) { const k = await hoi(() => CHUAN.xemKy(x.d, KEY)); x.le = k ? k.bo : null; } const g2 = goi;
  const xong = de.filter(x => x.lo !== null && x.le !== null), sot = xong.filter(x => x.le && !x.lo), chat = xong.filter(x => !x.le && x.lo);
  for (const x of sot) { const k = await hoi(() => CHUAN.xemKy(x.d, KEY)); x.lai = k ? k.bo : null; }   // hỏi lại: chính cách cũ có chắc không
  console.log(`Gộp ${LO} ảnh một lượt.`); console.log(`So được ${xong.length} ảnh. Cả hai cùng loại: ${xong.filter(x => x.le && x.lo).length}. Cả hai cùng cho qua: ${xong.filter(x => !x.le && !x.lo).length}. Lượt gọi: gộp ${g1 - g0}, từng tấm ${g2 - g1}.`);
  console.log(`Gộp bỏ sót (từng tấm loại, gộp cho qua): ${sot.length}`); sot.forEach(x => console.log(`  ${x.ten}: ${x.le}; hỏi lại từng tấm: ${x.lai === null ? 'không trả lời' : x.lai || 'lại cho qua'}`));
  console.log(`Gộp chặt hơn (gộp loại, từng tấm cho qua): ${chat.length}`); chat.forEach(x => console.log(`  ${x.ten}: ${x.lo}`));
  const that = sot.filter(x => x.lai); console.log(`Tổng lượt Gemini bài thử này dùng: ${goi}.`); console.log(`KẾT LUẬN: gộp sót chắc chắn ${that.length} ảnh, trong đó có người ${that.filter(x => /người/.test(x.le)).length}.`); return { sot: sot.length, that: that.length, chat: chat.length, xong: xong.length };
};
if (require.main === module) chay().then(() => process.exit(0), e => { if (e === HET) process.exit(0); console.log('::error::' + String(e.message).replace(/https?:\S+/g, '').slice(0, 150)); process.exit(1); });
module.exports = { chay, HET };
