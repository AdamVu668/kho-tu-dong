/* Bản sao bảng "Kho tài nguyên" của khonhapho sang một file Google Trang tính RIÊNG của chủ web (người dùng nhờ 27/12).
   Chỉ lấy đúng những cột đang hiện trên bảng kho. KHÔNG lấy căn cước, email, nội dung bài. SĐT chủ nhà: chỉ các căn do chính tài khoản này đăng (xem chuNha).
   Kho mã này công khai: KHÔNG in địa chỉ, tên, SĐT, link file ra nhật ký, chỉ in số lượng. */
const MOI_LUOT = 5, NGHI = 1500;      // đọc dần cả kho: mỗi lượt lấy kho đọc thêm 5 trang, nghỉ 1,5 giây giữa 2 trang (chủ web dặn 27/12: giãn ra, lúc nào xong cũng được)
const LO = 500;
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
// đọc dần cả kho: tiếp từ trang lần trước (lùi 1 trang phòng kho vừa thêm bớt căn), hết kho thì quay lại từ đầu. daCo: các căn lượt này đã đọc ở phần căn mới
async function docDan(sheet, trang, daCo = []) {
  const mo = await goi(sheet, { action: 'nbMo' }), tu = Math.max(1, (mo.trang || 1) - 1), den = (mo.trang || 1) + MOI_LUOT - 1, ds = []; let tong = 0, het = false, toi = mo.trang || 1;
  for (let p = tu; p <= den; p++) {
    const r = await trang(p); if (r.tong) tong = r.tong;
    if (!r.list.length) { het = tong > 0 && p > 1; break; }      // trang trống mà kho không báo tổng số thì coi như kho lỗi, lượt sau đọc lại
    ds.push(...r.list); toi = p + 1; await new Promise(k => setTimeout(k, module.exports.nghi));
  }
  const co = new Set(), items = ds.filter(d => d && d._id && !co.has(d._id) && co.add(d._id)).map(dongKho); let moi = 0;
  if (items.length) moi = (await goi(sheet, { action: 'nbGhi', items })).moi;
  const x = await goi(sheet, { action: 'nbDoc', ids: items.map(i => i.id).concat(daCo.filter(d => d && d._id).map(d => String(d._id))), trang: Math.max(toi, mo.trang || 1), het, tong });
  console.log(`Đọc dần kho: ${x.daDoc}/${tong || '?'} căn, thêm ${moi}${x.het ? ', ĐỦ MỘT VÒNG, gỡ ' + x.go : ''}.`); return x;
}
/* SĐT chủ nhà (chủ web nhờ 28/12). Kho để số này trong khung "Chỉ bạn có thể xem", chỉ hiện cho người đăng căn đó. Vì vậy chỉ hỏi mục "Kho của tôi" (searchYourProperty);
   KHÔNG lấy số của căn người khác đăng. Kho trả lẫn căn của người khác thì bỏ cả lượt, không ghi số nào. */
const soChu = v => { v = String(v || '').replace(/\s+/g, ' ').trim().slice(0, 60); return !/\*/.test(v) && v.replace(/\D/g, '').length >= 9 ? v : ''; };      // số kho che bằng dấu * thì coi như chưa có
async function chuNha(sheet, trang) {
  const ds = [], co = new Set();
  for (let p = 1; p <= 20; p++) {
    const r = await trang(p); if (!r.ok) throw new Error('kho không trả mục Kho của tôi');
    const l = r.list.filter(d => d && d._id && !co.has(d._id) && co.add(d._id)); ds.push(...l);
    if (!l.length || (r.tong && ds.length >= r.tong)) break; await new Promise(k => setTimeout(k, module.exports.nghi));
  }
  const nguoi = new Set(ds.map(d => d.author_id ? String(d.author_id) : '')); if (nguoi.has('') || nguoi.size > 1) throw new Error('mục Kho của tôi lẫn căn người khác, không ghi');
  const items = ds.map(d => ({ id: String(d._id), cn: soChu(d.owner_phone) })).filter(x => x.cn), x = items.length ? await goi(sheet, { action: 'nbChuNha', items }) : { co: 0, ghi: 0 };
  console.log(`SĐT chủ nhà: tài khoản này đăng ${ds.length} căn, ${items.length} căn có số, ${x.co} căn đã nằm trong file, ghi ${x.ghi} ô.`); return x;
}
module.exports = { dongKho, theoLuot, docDan, chuNha, nghi: NGHI };
