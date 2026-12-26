/* Luồng chạy ngầm: đọc bảng hàng Google, làm sạch chữ, vẽ sẵn thẻ căn. Không đụng tới trang nên khách vuốt vẫn mượt (26/12) */
self.onmessage = function (e) {
  var d = e.data;
  try {
    if (!self.M) { self.window = self; importScripts(d.loc, d.mau); self.M = self.TAO_MAU({ cfg: d.cfg, BASE: d.base, BO: self.LOC_TIN }); }
    var j = JSON.parse(d.chu), items = j.items || (j.goc && j.goc.items);
    if (d.kieu === 'tin') { var g = items.filter(function (y) { return String(y.ma) === d.ma; })[0]; return self.postMessage({ so: d.so, nguyen: !!g && self.M.bam(g) === d.h, gap: items.some(function (y) { return self.M.coGap(y); }) }); }
    self.postMessage({ so: d.so, kq: self.M.soanMoi(items, d.cu, d.kieu, d.quan) });
  } catch (er) { self.postMessage({ so: d.so, loi: String(er && er.message) }); }
};
