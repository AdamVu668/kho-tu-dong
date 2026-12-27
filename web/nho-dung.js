/* Sổ nhớ của build.js (27/12): căn nào không đổi thì lấy lại bản đã soạn, trang đã dựng; chỉ làm lại căn mới, căn vừa sửa.
   Mã nguồn web đổi (ma) thì bỏ cả sổ, dựng lại từ đầu. Tệp hỏng, thiếu thì coi như chưa nhớ gì. Chia 64 ngăn để 10.000 căn vẫn nhẹ máy. */
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const md5 = s => require('crypto').createHash('md5').update(s).digest('hex'), NGAN = 64;
module.exports = function (thuMuc, ma) {
  const doc = ten => { try { const j = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(thuMuc, ten + '.gz'))).toString('utf8')); return j.ma === ma ? j.so : {}; } catch (e) { return {}; } };
  const ghi = (ten, so) => { fs.mkdirSync(thuMuc, { recursive: true }); const f = path.join(thuMuc, ten + '.gz'); fs.writeFileSync(f + '.moi', zlib.gzipSync(JSON.stringify({ ma, so }), { level: 4 })); fs.renameSync(f + '.moi', f); };
  const dem = { soan: 0, trang: 0, doi: false };
  const khac = (cu, moi) => { const a = Object.keys(cu), b = Object.keys(moi); return a.length !== b.length || b.some(k => !cu[k] || cu[k][0] !== moi[k][0]); };
  return {
    dem, md5,
    // sổ đưa cho tuBang: soạn chữ từng căn
    soan() {
      const cu = doc('soan'), moi = {};
      return {
        lay(g) { const k = md5(JSON.stringify(g)), c = cu[g.ma]; if (!c || c[0] !== k) return null; moi[g.ma] = c; return JSON.parse(c[1]); },
        luu(g, x) { dem.soan++; moi[g.ma] = [md5(JSON.stringify(g)), JSON.stringify(x)]; },
        xong() { if (khac(cu, moi)) { dem.doi = true; ghi('soan', moi); } },
      };
    },
    // viec: [{ id, dau, dung(), ghi(html) }]: dấu như cũ thì ghi lại trang đã nhớ
    trang(viec) {
      const ngan = Array.from({ length: NGAN }, () => []); viec.forEach(v => ngan[parseInt(md5(v.id).slice(0, 4), 16) % NGAN].push(v));
      ngan.forEach((l, n) => {
        const cu = doc('trang-' + n), moi = {};
        for (const v of l) { const c = cu[v.id]; if (c && c[0] === v.dau) moi[v.id] = c; else { dem.trang++; moi[v.id] = [v.dau, v.dung()]; } v.ghi(moi[v.id][1]); }
        if (khac(cu, moi)) { dem.doi = true; ghi('trang-' + n, moi); }
      });
    },
  };
};
