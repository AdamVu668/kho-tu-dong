/* =====================================================================
   LẤY TIN THẬT TỪ KHO (khonhapho.com) CHO WEBSITE
   - Dùng lại phần đăng nhập, đọc tin, viết lại nội dung và xử lý ảnh của run.js
   - Đọc các trang "Tin mới nhất", bỏ căn đã bán / ngoài các quận
   - Ảnh: bỏ ảnh đầu (mặt tiền), lấy tối đa 6 ảnh, phóng – làm sáng – nén như run.js
   - KHÔNG đưa lên web: số nhà, số điện thoại, giá kho, ghi chú gốc, mã tin của kho
   Kết quả: web/.cache/kho.json + web/.cache/anh/*.jpg (ảnh cũ được giữ lại, lần sau không tải lại)
   Biến môi trường: KNP_USER, KNP_PASS; tuỳ chọn WEB_SO_TRANG (mặc định 4 trang = 120 tin), WEB_SANG=0 (không làm sáng ảnh)
   Chạy: node web/kho-web.js && LISTINGS_FILE=web/.cache/kho.json node web/build.js
   ===================================================================== */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const K = require('../run.js');

const CACHE = path.join(__dirname, '.cache');
const ANH = path.join(CACHE, 'anh');
const SO_TRANG = +process.env.WEB_SO_TRANG || 4;
const SANG = process.env.WEB_SANG !== '0';
const maWeb = id => crypto.createHash('sha1').update('hh-web:' + id).digest('hex').slice(0, 10);   // không lộ mã tin của kho
const sach = s => String(s || '').split('\n').filter(l => !K.SDT.test(l)).join('\n').trim();     // chặn lần cuối: dòng nào còn số điện thoại thì bỏ

async function main() {
  if (!process.env.KNP_USER || !process.env.KNP_PASS) throw new Error('Thiếu KNP_USER / KNP_PASS (tài khoản kho).');
  fs.mkdirSync(ANH, { recursive: true });
  const kho = await K.openWs(await K.login());
  console.log('Đã kết nối kho.');
  let goc = [];
  try {
    for (let p = 1; p <= SO_TRANG; p++) {
      const l = await K.search(kho, p, 'created_desc');
      goc = goc.concat(l);
      console.log(`  trang ${p}: ${l.length} tin`);
      if (l.length < K.MOI_TRANG) break;
      await K.sleep(800);
    }
  } finally { kho.close(); }

  const daCo = new Set();
  const ds = goc.map(K.parse).filter(x => x && !x.sold && !daCo.has(x.id) && daCo.add(x.id));
  console.log(`${goc.length} tin trên kho → ${ds.length} căn đang bán trong các quận.`);

  const items = [], giuAnh = new Set();
  for (const x of ds) {
    const ma = maWeb(x.id);
    // ảnh: dùng lại nếu đã xử lý ở lần trước, không thì tải và xử lý
    let anh = fs.readdirSync(ANH).filter(f => f.startsWith(ma + '-')).sort();
    if (!anh.length && x.anh.length) {
      const chon = (x.anh.length > 1 ? x.anh.slice(1) : x.anh).slice(0, K.ANH_MAX);      // bỏ ảnh đầu (thường là mặt tiền)
      for (const u of chon) {
        try {
          const b = await K.xuLyAnh(await K.taiAnh(u), SANG);
          const f = `${ma}-${String(anh.length + 1).padStart(2, '0')}.jpg`;
          fs.writeFileSync(path.join(ANH, f), b); anh.push(f);
        } catch (e) { console.log('  bỏ 1 ảnh lỗi:', e.message); }
      }
      console.log(`  + ${x.t} – ${x.price} tỷ – ${anh.length} ảnh`);
    }
    anh.forEach(f => giuAnh.add(f));
    items.push({
      id: ma, cat: x.cat, catName: x.catName, type: x.type, t: x.t, d: x.d,
      area: x.area || null, floors: x.floors, front: x.front, rooms: x.rooms, price: x.price, legal: x.legal,
      feats: x.feats, desc: x.desc, bai: sach(x.bai), ngay: x.ngay,
      diaChi: [x.cat === 'nhapho' ? x.pho : x.duong || x.pho, x.d].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(', '),   // không có số nhà
      anh: anh.map(f => 'anh/' + f),
    });
  }
  // dọn ảnh của căn không còn trên web (đã bán / trôi khỏi các trang đầu)
  let xoa = 0;
  for (const f of fs.readdirSync(ANH)) if (!giuAnh.has(f)) { fs.unlinkSync(path.join(ANH, f)); xoa++; }
  fs.writeFileSync(path.join(CACHE, 'kho.json'), JSON.stringify({ capNhat: new Date().toISOString(), items }, null, 1));
  console.log(`Xong: ${items.length} căn, ${giuAnh.size} ảnh (xoá ${xoa} ảnh cũ) → ${path.relative(process.cwd(), CACHE)}/kho.json`);
}

main().catch(e => { console.error('LỖI:', e.message); process.exit(1); });
