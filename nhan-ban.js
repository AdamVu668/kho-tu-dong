/* Bản sao bảng "Kho tài nguyên" của khonhapho sang một file Google Trang tính RIÊNG của chủ web (người dùng nhờ 27/12).
   Chỉ lấy đúng những cột đang hiện trên bảng kho. KHÔNG lấy căn cước, email, SĐT chủ nhà, nội dung bài.
   Kho mã này công khai: KHÔNG in địa chỉ, tên, SĐT, link file ra nhật ký, chỉ in số lượng. */
const DAY_DU = false;          // đọc đủ cả kho mỗi đêm một lần (lần đầu: ngay lượt tới). Chờ chủ web đồng ý mới bật
const LO = 500, NGHI = 700;
const ten = v => !v ? '' : typeof v === 'object' ? String(v.name || '').trim() : typeof v === 'string' ? v.trim() : '';
const so = v => +v > 0 ? +v : 0;
// 1 căn → các ô y như kho hiện: "60/65 6 7.8" (đất/sử dụng, tầng, mặt tiền), nhà 1 tầng ghi C4, căn hộ ghi T11
function dongKho(d) {
  const a = so(d.area), u = so(d.useable_area), dt = a || u, cc = /chung cư/i.test(ten(d.property_type)), f = so(d.floor), m = so(d.facade), gia = so(d.price), au = d.author || {};
  const tg = String(d.created_date || '').match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  return {
    id: String(d._id), tg: tg ? `${tg[3]}-${tg[2]}-${tg[1]}` : '', st: ten(d.sale_status), dc: String(d.house_number || '').trim(), pho: ten(d.street) || '-', quan: ten(d.district),
    ts: [u && a && u !== a ? `${a}/${u}` : dt || '', f ? (cc ? 'T' + f : f === 1 ? 'C4' : f) : '', m || ''].filter(x => x !== '').join(' '),
    gia: gia ? Math.round(gia / 1e6) / 1e3 : '', dg: gia && dt ? Math.round(gia / dt / 1e6) : '',
    ai: String(au.full_job_title || '').trim() + (au.block_name ? ` (${au.block_name})` : ''), sdt: String(au.phone || '').trim(),
    dd: (d.property_feature || []).map(ten).filter(Boolean).join(', ')
  };
}
const goi = async (sheet, body) => { const r = await sheet(body); if (!r.ok) throw new Error(r.error || 'Google không ghi được'); return r; };
// mỗi lượt lấy kho: ghi các căn mới, căn vừa đổi mà lượt đó đã đọc sẵn, không hỏi kho thêm lần nào
async function theoLuot(sheet, ds) {
  const xem = new Set(), items = ds.filter(d => d && d._id && !xem.has(d._id) && xem.add(d._id)).map(dongKho); let moi = 0, doi = 0;
  for (let i = 0; i < items.length; i += LO) { const r = await goi(sheet, { action: 'nbGhi', items: items.slice(i, i + LO), dau: true }); moi += r.moi; doi += r.doi; }
  const x = await goi(sheet, { action: 'nbXong' });
  console.log(`Bản sao kho: thêm ${moi}, đổi ${doi}, tổng ${x.dong} căn (chưa có trên web ${x.chua}).`); return x;
}
// đọc đủ cả kho, chậm rãi; đứt giữa chừng thì phần đã ghi vẫn còn, lượt sau làm lại
async function dayDu(sheet, moKho, trang, conGio = () => true) {
  const kho = await moKho(), ids = new Set(); let lo = [], tong = 0, moi = 0;
  const day = async () => { if (lo.length) { moi += (await goi(sheet, { action: 'nbGhi', items: lo })).moi; lo = []; } };
  try {
    for (let p = 1; p <= 2000; p++) {
      if (!conGio()) { await day(); console.log(`Bản sao kho: hết giờ ở ${ids.size}/${tong} căn, lượt sau đọc lại.`); return null; }
      const r = await trang(kho, p); if (r.tong) tong = r.tong; if (!r.list.length) break;
      for (const d of r.list) if (d && d._id && !ids.has(d._id)) { ids.add(d._id); lo.push(dongKho(d)); }
      if (lo.length >= LO) await day(); await new Promise(k => setTimeout(k, NGHI));
    }
  } finally { kho.close(); }
  await day(); const x = await goi(sheet, { action: 'nbXong', ids: [...ids].map(String), tong });
  console.log(`Bản sao kho: đọc đủ ${ids.size}/${tong} căn, thêm ${moi}, gỡ ${x.go}, tổng ${x.dong} (chưa có trên web ${x.chua}).`); return x;
}
module.exports = { DAY_DU, dongKho, theoLuot, dayDu };
