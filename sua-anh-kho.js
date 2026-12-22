/* Dọn ảnh nhà cũ, bừa bộn trước khi lên web (người dùng chốt 23/12).
   Gemini tả từng ảnh → Cloudflare Workers AI (gói miễn phí) dọn → Gemini so với ảnh gốc, lệch thì bỏ.
   KHÔNG gắn chữ lên ảnh sửa, nên chỉ được dọn đồ, sơn sạch cùng màu, làm mới đúng món đang có: không đổi gạch, kiểu tủ, không thêm đồ, thêm cửa.
   Chưa có CF_TOKEN / CF_ACCOUNT (secret trên GitHub) thì bỏ qua, ảnh đi như cũ. */
const sharp = require('sharp');
const CF = 'https://api.cloudflare.com/client/v4/accounts/', MODEL = '@cf/black-forest-labs/flux-2-klein-4b';
const coMa = () => !!(process.env.CF_TOKEN && process.env.CF_ACCOUNT && process.env.GEMINI_API_KEY);
const BUA_SUA = 3;      // phòng mới, đẹp: bừa từ mức này (0-10) mới nhờ AI dọn đồ; gọn rồi thì chỉ làm sáng ấm ở run.js
let het = false, daGoi = 0;      // hết lượt miễn phí thì thôi hỏi trong lần chạy này

const LENH_TA = `These are photos of one real house for sale, numbered in order. They will be tidied by an image editor that only follows exact words. For EACH photo return:
- "tinh": "moi" if the room is new or well kept and looks nice; "cu" if walls, floor or furniture look old, stained, worn or faded; "xay" if the home is being built or renovated (bare brick or cement, building materials, tools). Judge all photos together: same home, same standard.
- "bua": 0-10, how messy: 0 = nothing lying around, 10 = very cluttered.
- "phong": room type in English, e.g. "bedroom", "narrow kitchen corridor".
- "giu": every fixed thing and large furniture with colour, material and place, e.g. "tall dark wood wardrobe on the right, ceiling fan, wood window with bars at the back, black and white star floor tiles, staircase at the far left". Under 45 words.
- "bo": loose clutter to remove: clothes, bags, boxes, buckets, toys, papers, bottles, cables, standing fans, mosquito net. Empty string if none. Under 25 words. Framed pictures may stay.
- "tuong": wall colour in English.
- "cuaso": number of windows you can see (0 if none).
- "nguoi": true if a real person is visible (not pictures or TV).
- "ngoai": true if it is an outdoor photo.
Return JSON only: [{"so":1,"tinh":"moi","bua":2,"phong":"","giu":"","bo":"","tuong":"","cuaso":0,"nguoi":false,"ngoai":false}], one object per photo, same order.`;
const docTa = n => chu => { const a = JSON.parse(String(chu).replace(/^[^[{]*/, '').replace(/[^\]}]*$/, '')); if (!Array.isArray(a) || a.length !== n || a.some((k, i) => !k || !['moi', 'cu', 'xay'].includes(k.tinh) || !(+k.bua >= 0) || !k.phong || !k.giu || (k.so != null && +k.so !== i + 1))) return null; return a; };
const gon = (s, n) => String(s || '').replace(/[^\w ,.'()/-]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

function lenhDon(k, nguoi, tranh) {
  const cs = Math.max(0, Math.round(+k.cuaso) || 0);
  return `Edit this real photo of a ${gon(k.phong, 60)}. Only tidy and clean it, the home itself does not change. ` +
    `${nguoi ? 'Remove every person and their reflection. ' : ''}${gon(k.bo, 200) ? `Remove ${gon(k.bo, 200)}. ` : 'Remove loose clutter. '}${k.tinh === 'xay' ? 'Also remove building materials, tools, rubble, rubbish and dust. ' : ''}Show the plain wall or floor behind removed things. ` +
    `Keep in the same place, same size, same colour and same material: ${gon(k.giu, 360)}. ${k.tinh === 'cu' ? 'These things look clean and well kept, like new. ' : ''}` +
    (k.tinh === 'cu' ? `Walls: same ${gon(k.tuong, 30)} colour, freshly painted, no stains or cracks. Same floor tiles and pattern, clean. Beds made neatly, tables empty. `
      : k.tinh === 'xay' ? 'The home is still under construction: keep the unfinished walls, floor, ceiling and pipes exactly as they are. Do not paint, tile or finish anything. '
      : 'Walls, floor and furniture are already new: leave them exactly as they are. ') +
    `${cs ? `Exactly ${cs} window${cs > 1 ? 's' : ''}, no other window.` : 'There is no window: add no window.'} Add nothing: no new furniture, door, lamp or view. ` +
    `Professional real-estate photo: natural balanced light, true warm colours in harmony with the wood and floor, soft shadows, not overexposed, not all white, sharp. Same camera angle. No text.${tranh ? ` Avoid: ${gon(tranh, 160)}.` : ''}`;
}
const LENH_SO = `Photo 1 is a real room. Photo 2 is the same room after an AI tidied it. Tidying, removed small loose things, clean walls and better light are fine. Compare carefully and answer true / false:
- "cua": a door, window, staircase, beam or wall was added, removed, moved or clearly resized, or a window shows an invented view.
- "mat": a fixed or large thing is gone or became another thing: kitchen counter, sink, stove, toilet, bathtub, shower, bed, sofa, wardrobe, built-in cabinet.
- "them": furniture or equipment that was not there was added.
- "vatlieu": floor tiles, wall tiles or cabinets changed to a different material, pattern or colour.
- "meo": something is warped, melted, floating, half erased or impossible.
- "nguoi": a real person or part of a person is still in photo 2 (framed pictures and TV do not count).
- "trang": photo 2 is washed out, almost everything white.
- "loi": the problems in a few English words, empty if none.
Return JSON only: {"cua":false,"mat":false,"them":false,"vatlieu":false,"meo":false,"nguoi":false,"trang":false,"loi":""}`;
const O_SO = ['cua', 'mat', 'them', 'vatlieu', 'meo', 'nguoi', 'trang'];
const docSo = chu => { let k = JSON.parse(String(chu).replace(/^[^[{]*/, '').replace(/[^\]}]*$/, '')); if (Array.isArray(k)) k = k[0]; if (!k || O_SO.some(o => typeof k[o] !== 'boolean')) return null; return { hong: O_SO.filter(o => k[o]), loi: String(k.loi || '') }; };

async function goiCF(buf, lenh) {
  const m = await sharp(buf).metadata(), q = 1024 / Math.max(m.width, m.height), co = v => String(Math.max(256, Math.round(v * q / 16) * 16));
  const vao = await sharp(buf).resize(511, 511, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 95 }).toBuffer();   // Cloudflare chỉ nhận ảnh vào dưới 512 điểm
  for (let lan = 0; ; lan++) {
    const f = new FormData(); f.append('prompt', lenh); f.append('input_image_0', new Blob([vao], { type: 'image/jpeg' }), 'anh.jpg'); f.append('width', co(m.width)); f.append('height', co(m.height));
    let r, j = {}; daGoi++;
    try { r = await fetch(CF + process.env.CF_ACCOUNT.trim() + '/ai/run/' + MODEL, { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.CF_TOKEN.trim() }, body: f, signal: AbortSignal.timeout(90e3) }); j = await r.json().catch(() => ({})); }
    catch (e) { if (lan) throw new Error('Cloudflare không trả lời'); continue; }
    const b = Buffer.from((j.result || {}).image || '', 'base64'); if (r.ok && b.length > 1000) return sharp(b).resize(m.width, m.height, { fit: 'inside' }).sharpen({ sigma: .7 }).jpeg({ quality: 80, mozjpeg: true, progressive: true }).toBuffer();
    const e = (j.errors || [])[0] || {};
    if (e.code === 3036 || /daily free allocation/i.test(e.message || '')) { het = true; throw new Error('Cloudflare hết lượt miễn phí hôm nay'); }
    if ([401, 403, 404].includes(r.status)) { het = true; throw new Error('Mã Cloudflare trên GitHub chưa đúng hoặc thiếu quyền Workers AI'); }
    if (lan) throw new Error('Cloudflare báo lỗi ' + r.status);
    await new Promise(k => setTimeout(k, 4000));
  }
}
const nho = async (b, c = 768) => ({ inline_data: { mime_type: 'image/jpeg', data: (await sharp(b).resize(c, c, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 80 }).toBuffer()).toString('base64') } });

// anh = [{ i, buf, nguoi }] (buf: ảnh đã cắt mép). Trả về { sua: Map(i → ảnh đã dọn), het, loi }. Ảnh không cần sửa hoặc sửa hỏng thì không có trong Map
async function donAnh(anh, CHUAN, { log = console.log } = {}) {
  const sua = new Map(), hong = new Set(); if (!anh.length || !coMa()) return { sua, het: false }; if (het) return { sua, het: true };
  const key = process.env.GEMINI_API_KEY; let ta;
  try { const parts = []; for (const [k, a] of anh.entries()) parts.push({ text: `Photo ${k + 1}:` }, await nho(a.buf, 640)); ta = await CHUAN.hoiGemini(key, [...parts, { text: LENH_TA }], 0, fetch, docTa(anh.length)); }
  catch (e) { log('  Dọn ảnh: chưa tả được ảnh: ' + e.message); return { sua, het: false, loi: e.message }; }
  const can = anh.map((a, k) => ({ ...a, k: ta[k] })).filter(x => !x.k.ngoai && (x.nguoi || x.k.tinh === 'cu' || +x.k.bua >= BUA_SUA)).sort((a, b) => (b.nguoi ? 1 : 0) - (a.nguoi ? 1 : 0) || (b.k.tinh === 'cu') - (a.k.tinh === 'cu') || b.k.bua - a.k.bua);
  let bo = 0;
  for (const x of can) {
    let tranh = '';
    for (let lan = 0; lan < 2 && !het; lan++) try {
      const b = await goiCF(x.buf, lenhDon(x.k, x.nguoi, tranh)), s = await CHUAN.hoiGemini(key, [{ text: 'Photo 1:' }, await nho(x.buf), { text: 'Photo 2:' }, await nho(b), { text: LENH_SO }], 0, fetch, docSo);
      if (s.hong.length) { tranh = s.loi; bo++; continue; }
      if (x.nguoi) { const k = await CHUAN.xemKy((await nho(b, 1280)).inline_data.data, key); if (!k || k.bo) { tranh = 'any person'; bo++; continue; } }
      sua.set(x.i, b); break;
    } catch (e) { log('  Dọn ảnh: ' + e.message); break; }
    if (het) break;
    if (!sua.has(x.i) && x.k.tinh === 'cu') hong.add(x.i);
  }
  if (can.length) log(`  Dọn ảnh: cần ${can.length}, dùng được ${sua.size}, bỏ ${bo} bản AI làm lệch.`);
  return { sua, hong, het };      // hong: ảnh cũ mà AI dọn không đạt, run.js bỏ bớt để bài không lẫn ảnh mới ảnh cũ
}
module.exports = { donAnh, coMa, lenhDon, docTa, docSo, LENH_TA, LENH_SO, daGoi: () => daGoi, datLai: () => { het = false; daGoi = 0; } };
