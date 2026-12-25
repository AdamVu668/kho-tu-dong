/* Thiệp chúc ngày lễ trên web Hoàng Hiệp.
   Tự hiện đúng ngày theo giờ Việt Nam, mỗi khách 1 lần mỗi ngày, tự tắt sau 6 giây.
   Xem thử: thêm ?thiep=duong-lich | tet | gio-to | 30-4 | 2-9 vào link. */
(function (W) {
  'use strict';
  var CHO = 6000, TEN = 'Hoàng Hiệp Realty', SDT = '0973.94.7766';
  // mùng 1 Tết và Giỗ Tổ theo lịch âm Việt Nam (giờ thứ 7). Không dùng lịch âm của trình duyệt: Tết 2027 nó tính lệch 1 ngày
  var TET = { 2027: '02-06', 2028: '01-26', 2029: '02-13', 2030: '02-02', 2031: '01-23', 2032: '02-11', 2033: '01-31', 2034: '02-19', 2035: '02-08', 2036: '01-28' };
  var GIO = { 2027: '04-16', 2028: '04-04', 2029: '04-23', 2030: '04-12', 2031: '04-01', 2032: '04-19', 2033: '04-09', 2034: '04-28', 2035: '04-17', 2036: '04-06' };
  var CON = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'], CAN = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ'];

  // ngày Việt Nam, dù máy khách đặt múi giờ nào
  function ngayVN(luc) { return new Date((luc == null ? Date.now() : luc) + 7 * 36e5).toISOString().slice(0, 10); }
  function lech(a, b) { return Math.round((Date.parse(a) - Date.parse(b)) / 864e5); }
  function dipNao(n) {
    var nam = +n.slice(0, 4), md = n.slice(5), d;
    if (md === '12-31' || md === '01-01') return { k: 'duong-lich', nam: md === '12-31' ? nam + 1 : nam };
    if (TET[nam] && (d = lech(n, nam + '-' + TET[nam])) >= -2 && d <= 4) return { k: 'tet', nam: nam };
    if (GIO[nam] === md) return { k: 'gio-to', nam: nam };
    if (md === '04-30' || md === '05-01') return { k: '30-4', nam: nam };
    if (md === '09-01' || md === '09-02') return { k: '2-9', nam: nam };
    return null;
  }

  /* ---------- hình vẽ ---------- */
  function sao(x, y, r, mau) { var p = []; for (var i = 0; i < 10; i++) { var g = -Math.PI / 2 + i * Math.PI / 5, b = i % 2 ? r * .382 : r; p.push((x + b * Math.cos(g)).toFixed(1) + ',' + (y + b * Math.sin(g)).toFixed(1)); } return '<polygon points="' + p.join(' ') + '" fill="' + mau + '"/>'; }
  function phao(x, y, r, mau) { var s = ''; for (var i = 0; i < 16; i++) { var g = i * Math.PI / 8, a = i % 2 ? .62 : 1, c = Math.cos(g), d = Math.sin(g); s += '<path d="M' + (x + c * r * .28).toFixed(1) + ' ' + (y + d * r * .28).toFixed(1) + 'L' + (x + c * r * a).toFixed(1) + ' ' + (y + d * r * a).toFixed(1) + '"/><circle cx="' + (x + c * r * (a + .1)).toFixed(1) + '" cy="' + (y + d * r * (a + .1)).toFixed(1) + '" r="1.8" fill="' + mau + '" stroke="none"/>'; } return '<g class="phao" stroke="' + mau + '" stroke-width="2.4" stroke-linecap="round">' + s + '</g>'; }
  function hoa(x, y, r, m1, m2) { var s = ''; for (var i = 0; i < 5; i++) s += '<ellipse cx="0" cy="' + (-r * .62) + '" rx="' + r * .44 + '" ry="' + r * .56 + '" transform="rotate(' + i * 72 + ')"/>'; return '<g transform="translate(' + x + ' ' + y + ')"><g fill="' + m1 + '">' + s + '</g><circle r="' + r * .26 + '" fill="' + m2 + '"/></g>'; }
  function den(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0-60V-26" stroke="#ffd877" stroke-width="2"/><rect x="-12" y="-28" width="24" height="7" rx="2" fill="#ffd05a"/><ellipse rx="30" ry="23" fill="#e3262b"/><path d="M0-23C-16-12-16 12 0 23M0-23C16-12 16 12 0 23M0-23V23" fill="none" stroke="#ffb04a" stroke-width="1.6"/><rect x="-12" y="21" width="24" height="7" rx="2" fill="#ffd05a"/><path d="M-6 28V48M0 28V54M6 28V48" stroke="#ffd05a" stroke-width="2.2"/></g>'; }
  function chim(x, y, s) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 0C-10-3-16-14-30-16C-24-6-20 2-10 7C-16 10-22 10-28 9C-20 18-4 18 6 10C12 6 16 5 24 6L18 0C16-5 10-6 6-2C8-14 4-24-6-32C-8-20-6-8 0 0Z" fill="#fff"/>'; }
  function sen(x, y, s) { var c = function (g, m, h) { return '<path d="M0 0C-13-14-11-' + (h - 12) + ' 0-' + h + 'C11-' + (h - 12) + ' 13-14 0 0Z" fill="' + m + '" transform="rotate(' + g + ')"/>'; }; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + c(-74, '#f7a8c0', 40) + c(74, '#f7a8c0', 40) + c(-48, '#f48bab', 48) + c(48, '#f48bab', 48) + c(-23, '#fbc3d3', 54) + c(23, '#fbc3d3', 54) + c(0, '#fff0f4', 56) + '</g>'; }
  // cờ bay: nền đỏ, sao vàng 5 cánh ở giữa
  function co(x, y, w) { var h = w * 2 / 3; return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0C' + w * .25 + ' ' + -h * .13 + ' ' + w * .3 + ' ' + h * .13 + ' ' + w * .52 + ' ' + h * .05 + 'C' + w * .74 + ' ' + -h * .05 + ' ' + w * .82 + ' ' + h * .06 + ' ' + w + ' 0V' + h + 'C' + w * .82 + ' ' + h * 1.06 + ' ' + w * .74 + ' ' + h * .95 + ' ' + w * .52 + ' ' + h * 1.05 + 'C' + w * .3 + ' ' + h * 1.13 + ' ' + w * .25 + ' ' + h * .87 + ' 0 ' + h + 'Z" fill="#da251d"/>' + sao(w * .5, h * .56, h * .3, '#ffec2d') + '</g>'; }

  var pho = '<path d="M0 230V178H26V150H58V186H78V128H92V112H112V128H126V190H148V160H186V196H204V98L222 80L240 98V188H262V146H296V176H316V120H352V184H372V156H404V182H420V230Z"/>';
  function cuaSo() { var s = '', d = [[34, 158], [46, 158], [34, 172], [98, 124], [98, 142], [112, 142], [98, 160], [160, 170], [172, 170], [214, 104], [226, 104], [214, 122], [226, 140], [214, 158], [272, 156], [284, 156], [272, 170], [326, 130], [338, 130], [326, 148], [338, 166], [382, 166], [392, 166]]; for (var i = 0; i < d.length; i++) s += '<rect x="' + d[i][0] + '" y="' + d[i][1] + '" width="6" height="8"/>'; return s; }
  var HINH = {
    'duong-lich': '<rect width="420" height="230" fill="url(#tn)"/>' + phao(92, 66, 44, '#ffd36b') + phao(318, 58, 50, '#ff8f7a') + phao(212, 44, 30, '#9fe0d0') + '<g fill="#0b3b3c">' + pho + '</g><g fill="#ffd98a">' + cuaSo() + '</g>',
    'tet': '<rect width="420" height="230" fill="url(#tn)"/><circle cx="210" cy="128" r="82" fill="#ffcf5c" opacity=".2"/><circle cx="210" cy="128" r="60" fill="#ffcf5c" opacity=".26"/>'
      + '<g fill="none" stroke="#5b2a1c" stroke-linecap="round"><path d="M-6 34C60 44 112 66 168 118" stroke-width="8"/><path d="M58 50C84 38 108 36 134 20M98 72C98 98 90 116 72 136M134 92C152 88 170 78 184 62" stroke-width="4.5"/><path d="M426 214C378 206 336 192 300 158" stroke-width="7"/><path d="M362 200C352 178 350 162 356 144" stroke-width="4"/></g>'
      + [[30, 38, 15], [66, 44, 17], [100, 34, 14], [134, 20, 16], [102, 76, 17], [92, 108, 13], [72, 136, 16], [140, 94, 16], [184, 62, 14], [168, 118, 17], [300, 158, 17], [336, 184, 15], [356, 144, 16], [376, 206, 16], [404, 208, 13]].map(function (h) { return hoa(h[0], h[1], h[2], '#ffb3c4', '#e8435f'); }).join('') + den(286, 74, .95) + den(362, 58, .72),
    'gio-to': '<rect width="420" height="230" fill="url(#tn)"/><g fill="none" stroke="#ffe3a0" opacity=".5"><circle cx="210" cy="98" r="86" stroke-width="1.6"/><circle cx="210" cy="98" r="79" stroke-width="5" stroke-dasharray="2 5"/><circle cx="210" cy="98" r="68" stroke-width="1.6"/><circle cx="210" cy="98" r="60" stroke-width="7" stroke-dasharray="7 5"/><circle cx="210" cy="98" r="50" stroke-width="1.6"/></g>'
      + '<path d="M0 230V172C48 138 88 154 128 126C160 104 184 118 210 112C238 104 262 118 296 130C336 144 372 142 420 176V230Z" fill="#1c5a3f"/><path d="M0 230V200C70 176 130 178 178 168H242C300 180 356 178 420 204V230Z" fill="#0f3f2d"/>'
      + '<g><path d="M150 168H270V176H150Z" fill="#c9a35a"/><rect x="164" y="132" width="92" height="36" fill="#b0402b"/><g fill="#ffdc8a"><rect x="172" y="136" width="5" height="32"/><rect x="190" y="136" width="5" height="32"/><rect x="225" y="136" width="5" height="32"/><rect x="243" y="136" width="5" height="32"/></g><rect x="201" y="140" width="18" height="28" fill="#5d1c12"/><path d="M136 134C152 130 160 120 166 110H254C260 120 268 130 284 134C262 138 158 138 136 134Z" fill="#7a2517"/><rect x="180" y="96" width="60" height="14" fill="#b0402b"/><path d="M160 100C172 96 180 88 186 78H234C240 88 248 96 260 100C240 104 180 104 160 100Z" fill="#7a2517"/><path d="M184 78H236" stroke="#ffd36b" stroke-width="3"/></g>'
      + '<path d="M186 230L196 176H224L234 230Z" fill="#d8bd84"/><g stroke="#a98a4c" stroke-width="2"><path d="M195 184H225M193 194H227M191 205H229M189 217H231"/></g>',
    '30-4': '<rect width="420" height="230" fill="url(#tn)"/><g stroke="#fff" opacity=".13" stroke-width="16"><path d="M210 240L-20 60M210 240L60-20M210 240L210-20M210 240L360-20M210 240L440 60"/></g><path d="M118 34V212" stroke="#f6e7c0" stroke-width="5" stroke-linecap="round"/><circle cx="118" cy="31" r="6" fill="#ffd34d"/>' + co(121, 42, 168) + chim(334, 66, .95) + chim(372, 116, .62) + chim(58, 92, .7)
      + '<g fill="#7d1210"><path d="M0 230V202H30V186H60V206H88V230ZM420 230V196H392V178H366V200H340V186H314V230Z"/><path d="M70 230V212H350V230Z"/></g>',
    '2-9': '<rect width="420" height="230" fill="url(#tn)"/><circle cx="210" cy="92" r="96" fill="#ffd34d" opacity=".14"/><circle cx="210" cy="92" r="66" fill="#ffd34d" opacity=".14"/>'
      + '<path d="M208 20V84" stroke="#fff1c9" stroke-width="3.5"/>' + co(210, 22, 66)
      + '<g><path d="M192 84H224L227 98H189Z" fill="#f0cf8d"/><path d="M194 98H222L228 172H188Z" fill="#e6bf78"/><path d="M204 108H212V122H204ZM203 132H213V148H203Z" fill="#9b5a2a"/><path d="M166 172H250L256 192H160Z" fill="#d9ab61"/><path d="M130 192H286L294 212H122Z" fill="#c99850"/><path d="M96 212H320L328 230H88Z" fill="#b98540"/><path d="M198 230V216C198 206 218 206 218 216V230Z" fill="#7d431d"/></g>' + sen(52, 226, 1.05) + sen(108, 232, .72) + sen(368, 226, 1.05) + sen(312, 232, .72)
  };
  var THIEP = {
    'duong-lich': { nen: ['#0b2f45', '#1d6a6a'], mau: '#0f3d3e', tua: function (n) { return 'Chúc mừng năm mới ' + n; }, loi: 'Kính chúc quý khách và gia đình một năm mới bình an, mạnh khỏe, sớm tìm được ngôi nhà như ý.' },
    'tet': { nen: ['#b3141b', '#e8542f'], mau: '#b3141b', tua: function (n) { return 'Chúc mừng năm mới ' + CAN[n % 10] + ' ' + CON[n % 12]; }, loi: 'Kính chúc quý khách và gia đình năm mới an khang thịnh vượng, vạn sự như ý, tân gia phát lộc.' },
    'gio-to': { nen: ['#d98a2b', '#f3cf7a'], mau: '#8a3b12', tua: function () { return 'Giỗ Tổ Hùng Vương'; }, loi: 'Mùng 10 tháng 3 âm lịch, cùng hướng về cội nguồn. Kính chúc quý khách và gia đình sum vầy, bình an.' },
    '30-4': { nen: ['#e2452f', '#f59a3c'], mau: '#b81f18', tua: function () { return 'Mừng ngày 30/4 và 1/5'; }, loi: 'Chào mừng ngày Giải phóng miền Nam, thống nhất đất nước và Quốc tế Lao động. Chúc quý khách kỳ nghỉ lễ thật vui.' },
    '2-9': { nen: ['#a80f16', '#dc3a2a'], mau: '#a80f16', tua: function () { return 'Mừng Quốc khánh 2/9'; }, loi: 'Chào mừng ngày Quốc khánh nước Cộng hòa Xã hội Chủ nghĩa Việt Nam. Kính chúc quý khách và gia đình hạnh phúc, bình an.' }
  };

  var CSS = '.thiep{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:16px;background:rgba(8,20,22,.6);opacity:0;transition:opacity .25s ease-out}.thiep.mo{opacity:1}'
    + '.thiep-the{position:relative;width:min(420px,100%);max-height:calc(100vh - 32px);overflow:auto;border-radius:20px;background:#fffdf8;color:#2a2320;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.4);transform:translateY(14px) scale(.97);transition:transform .3s cubic-bezier(.2,.8,.3,1)}.thiep.mo .thiep-the{transform:none}'
    + '.thiep svg{display:block;width:100%;height:auto}.thiep-chu{padding:20px 24px 22px}.thiep h2{margin:0 0 8px;font-size:1.5rem;line-height:1.25;font-weight:700;text-wrap:balance}.thiep p{margin:0;font-size:1rem;line-height:1.55;text-wrap:pretty}.thiep .ky{margin-top:14px;font-weight:700}.thiep .ky a{color:inherit;white-space:nowrap}'
    + '.thiep-x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;font:600 18px/1 system-ui,sans-serif;cursor:pointer}.thiep-x:focus-visible{outline:3px solid #fff;outline-offset:-5px}'
    + '.thiep-gio{position:sticky;bottom:0;height:4px;transform-origin:left;animation:thiep-gio linear forwards}.thiep.dung .thiep-gio{animation-play-state:paused}@keyframes thiep-gio{to{transform:scaleX(0)}}'
    + '@media(prefers-reduced-motion:reduce){.thiep,.thiep-the{transition:none}}';

  function hien(dip) {
    var t = THIEP[dip.k]; if (!t || document.querySelector('.thiep')) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var o = document.createElement('div'), truoc = document.activeElement; o.className = 'thiep';
    o.innerHTML = '<div class="thiep-the" role="dialog" aria-modal="true" aria-labelledby="thiep-tua"><svg viewBox="0 0 420 230" aria-hidden="true"><defs><linearGradient id="tn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + t.nen[0] + '"/><stop offset="1" stop-color="' + t.nen[1] + '"/></linearGradient></defs>' + HINH[dip.k] + '</svg><button type="button" class="thiep-x" aria-label="Đóng thiệp">✕</button><div class="thiep-chu"><h2 id="thiep-tua" style="color:' + t.mau + '">' + t.tua(dip.nam) + '</h2><p>' + t.loi + '</p><p class="ky" style="color:' + t.mau + '">' + TEN + ' · <a href="tel:' + SDT.replace(/\D/g, '') + '">' + SDT + '</a></p></div><div class="thiep-gio" style="background:' + t.mau + ';animation-duration:' + CHO + 'ms"></div></div>';
    document.body.appendChild(o); var xong = false;
    function tat() { if (xong) return; xong = true; document.removeEventListener('keydown', phim, true); o.classList.remove('mo'); setTimeout(function () { o.remove(); st.remove(); }, 260); if (truoc && truoc.focus) truoc.focus({ preventScroll: true }); }
    function phim(e) { if (e.key === 'Escape') { e.stopPropagation(); tat(); } }
    document.addEventListener('keydown', phim, true);
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('.thiep-x')) tat(); });
    // khách đang rê chuột đọc thì đồng hồ dừng lại
    var the = o.firstChild; the.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') o.classList.add('dung'); }); the.addEventListener('pointerleave', function () { o.classList.remove('dung'); });
    o.querySelector('.thiep-gio').addEventListener('animationend', tat);
    void o.offsetWidth; o.classList.add('mo'); o.querySelector('.thiep-x').focus({ preventScroll: true });
  }

  function chay() {
    var thu = W.THIEP_XEM || new URLSearchParams(location.search).get('thiep'), n = ngayVN();
    if (thu && THIEP[thu]) return hien({ k: thu, nam: +n.slice(0, 4) + (n.slice(5) > '09-02' ? 1 : 0) });
    var d = dipNao(n); if (!d) return;
    try { if (localStorage.getItem('thiep') === n) return; localStorage.setItem('thiep', n); } catch (e) { /* máy chặn ghi nhớ: vẫn hiện */ }
    hien(d);
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { dipNao: dipNao, ngayVN: ngayVN }; return; }
  W.THIEP_THU = { dipNao: dipNao, ngayVN: ngayVN };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chay); else chay();
})(typeof window !== 'undefined' ? window : this);
