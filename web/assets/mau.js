/* Khuôn thẻ tin + trang từng căn. Dùng chung: web/build.js (dựng trang) và trình duyệt (căn mới duyệt hiện ngay, chưa cần dựng lại) */
(function (g) {
/* 🛏 Tổng số phòng ngủ cả nhà; 0 = bài không ghi rõ (người dùng dạy 27/12). Bài tả theo từng tầng thì cộng lại:
   "Tầng 2–3: mỗi tầng 2 phòng" = 4 phòng ngủ ("phòng" không nói phòng gì là phòng ngủ); "Tầng 2–4: phòng ngủ" = mỗi tầng 1 = 3 phòng.
   "Tầng 2, 3, 4: 3 phòng ngủ" = 3 cả thảy. "Tầng 2, 3: 2 phòng ngủ" có thể là 2 hay 4, "tầng 2–4: 2 phòng ngủ" cũng vậy: để 0, không đoán. */
const SO_CHU = { 'một': 1, 'hai': 2, 'ba': 3, 'bốn': 4, 'năm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8 };
// 🛏 bài có nói phòng mà chưa cộng ra được số phòng ngủ thì ghi đúng điều bài nói, đừng ghi trơn "Chưa rõ" (người dùng dặn 27/12): "24 phòng khép kín", "Mỗi tầng 2 phòng ngủ"
function taPhong(x) {
  if (x.cat !== 'nhapho' || x.ngu || /văn phòng/i.test(x.type || '') || /Đất/.test(x.type || '') && !/phòng ngủ/.test(x.bai || '')) return '';
  const b = String(x.bai || '').normalize('NFC').split('\n').slice(1).filter(l => !/có thể|xây (?:tòa|được)|phù hợp|quy hoạch|văn phòng/iu.test(l)).join('\n').toLowerCase(); let m;
  if ((m = /(?<![\d.,–-])(\d{1,3})\s*(phòng|căn hộ|căn)\s*(khép kín|ngủ)(?!\p{L})/u.exec(b)) && +m[1] > 4 || (m = /tổng(?:\s+cộng)?(?:\s+(?:có|số))?\s*:?\s*(\d{1,3})\s*(phòng|căn hộ)(?!\p{L})\s*(khép kín|ngủ)?/u.exec(b))) return m[1] + ' ' + m[2] + (m[3] ? ' ' + m[3] : '');
  const tung = b.split('\n').filter(l => /^-?\s*tầng\s*\d[^:;]*:/.test(l)).map(l => l.replace(/^[\s+–-]+/, '')), n = tung.length ? theoTang(tung.join(';'), parseInt(x.floors, 10) || 0, 0, 200) : 0; if (n > 1) return n + ' phòng';
  if ((m = /mỗi tầng (?:gồm |có |chia |bố trí )?(\d)\s*(phòng ngủ|ngủ|phòng|căn hộ)(?!\p{L})(?!\s*(?:khách|bếp|vệ|wc|thờ|tắm))/u.exec(b))) return 'Mỗi tầng ' + m[1] + ' ' + (m[2] === 'ngủ' ? 'phòng ngủ' : m[2]);
  if ((m = /^-?\s*(tầng\s*\d[\d\s,–-]*):\s*(\d{1,2})\s*(?:phòng\s*)?ngủ/mu.exec(b))) return m[1].trim().replace(/^t/, 'T') + ': ' + m[2] + ' phòng ngủ';
  return '';
}
function phongNgu(x) {
  let m = /(\d+)\s*(?:N|ngủ|PN|phòng ngủ)/i.exec(x.rooms || ''); if (m) return +m[1]; if (/CCMN|Khách sạn|văn phòng/i.test(x.type || '')) return 0;
  const bai = String(x.bai || '').normalize('NFC').toLowerCase().replace(/ô tô\s*(?:đỗ\s*|vào\s*)?ngủ/g, '').replace(/(^|[^\p{L}\d])(một|hai|ba|bốn|năm|sáu|bảy|tám)(?=\s+(?:phòng|ngủ)(?!\p{L}))/gu, (_, a, b) => a + SO_CHU[b]).replace(/(\d)\s*pn(?!\p{L})/gu, '$1 phòng ngủ').replace(/(\d)\s*pkk(?!\p{L})/gu, '$1 phòng khép kín').replace(/tầng\s*(\d+)\s*(?:đến|tới)\s*(?:tầng\s*)?(\d+)/g, 'tầng $1–$2').replace(/(tầng\s*\d[\d\s,–-]*?)\s+(?=mỗi tầng)/g, '; $1: ');
  m = /tổng(?:\s+cộng|\s+công năng)?(?:\s+(?:có|số))?\s*:?\s*(\d{1,2})\s*(?:phòng\s*)?ngủ/.exec(bai); if (m) return +m[1];
  if (/căn hộ khép kín|(?:[2-9]|\d\d) căn hộ|mỗi căn(?!\p{L})|phòng homestay/u.test(bai)) return 0;   // nhà chia căn cho thuê: không nói là mấy phòng ngủ
  const chung = [], tung = []; let moi = 0;
  bai.split('\n').forEach(l => {
    if (/tầng\s*\d[^:;]*:/.test(l)) { tung.push(l.replace(/^[\s+–-]+/, '')); return; } const g = l.replace(/\d+\s*tầng/g, '').replace(/có thể.*/, '').replace(/(\d) phòng (?=riêng(?: biệt)?(?:\s*(?:[,.;+]|cùng|và|$)))/g, '$1 phòng ngủ ');
    { const k = /mỗi tầng\s*(\d)\s*(?:phòng\s*)?ngủ/.exec(g); if (k) moi = +k[1]; }
    if (!/ngủ/.test(g) || /mỗi|các tầng|tầng\s*(?:\d|một|hai|ba|trên)|thêm|cải tạo/.test(g)) return;
    const s = g.match(/(?:^|[^\d.,])\d{1,2}\s*(?:phòng\s*)?ngủ/g) || []; if (s.length === 1) chung.push(+/\d+/.exec(s[0])[0]); else if (s.length > 1) chung.push(-1);
  });
  const tang = tung.length ? theoTang(tung.join(';'), parseInt(x.floors, 10) || 0, moi) : 0;
  if (chung.length > 1 && chung[0] === 1) return 0;   // hai dòng đều ghi 1 phòng: không rõ là một hay hai phòng
  if (chung.length) return chung.every(n => n === chung[0]) && chung[0] > 0 ? chung[0] : 0;
  return tang > 0 ? tang : 0;
}
function theoTang(l, cao, moi, tran) {   // không chắc → -1. cao: số tầng của nhà, còn tầng giữa nào bài không nói tới thì coi như chưa rõ
  let tong = 0, hong = false; const da = new Set(), co = new Set();
  l.replace(/^.*?(?=tầng\s*\d)/, '').replace(/(\d)\s*:\s*(\d)[.,](\d)\s*:/g, '$1, $2, $3:').replace(/(\d)\s*:\s*(\d)\s*[;,]?\s*(?=mỗi tầng)/g, '$1, $2: ').replace(/tầng\s*([1-8])([2-9])\s*:/g, (k, a, b) => +b === +a + 1 ? 'tầng ' + a + ', ' + b + ':' : k)   // gõ thiếu dấu: "tầng 3: 4 mỗi tầng", "tầng 34:"
   .replace(/\([^)]*\)/g, '').replace(/có thể[^;,+]*/g, '').split(';').map((d, i, D) => d.replace(/^(\s*tầng\s*)(\d+)\s*,\s*(\d+)\s*:/, (k, c, a, b) => { for (let v = +a + 1; v < +b; v++) if (D.some(y => new RegExp('tầng[^:]*(?<!\\d)' + v + '(?!\\d)[^:]*:').test(y))) return k; return b - a > 1 ? c + a + '–' + b + ':' : k; }))   // "tầng 2, 6: mỗi tầng…" mà không đâu tả tầng 3, 4, 5 thì là tầng 2 tới 6
   .forEach(d => {
    const i = d.indexOf(':'), dau = i < 0 ? '' : d.slice(0, i), ts = new Set(); let truoc = 0, sau = i < 0 ? d : d.slice(i + 1);
    dau.replace(/(\d+)|[–-]|đến/g, (k, so) => { if (!so) { truoc = -truoc; return ''; } const v = +so; if (truoc < 0) for (let t = -truoc + 1; t < v; t++) ts.add(t); ts.add(v); truoc = v; return ''; });
    // phòng không nói là phòng gì thì tính là phòng ngủ; phòng khách, bếp, thờ, tắm, làm việc… thì không
    let p = 0, ro = 0; if (/ngủ hoặc|hoặc (?:phòng )?ngủ/.test(sau)) sau = sau.replace(/[^,;+]*(?:ngủ hoặc|hoặc (?:phòng )?ngủ)[^,;+]*/g, '');   // "khách hoặc ngủ": không chắc là phòng ngủ thì không tính phòng đó, các tầng khác vẫn đếm
    if (/(?:các|nhiều|những) phòng(?: ngủ|\s*(?:[,.;+]|$))|\d\s*[–-]\s*\d\s*(?:phòng|ngủ)/.test(sau)) hong = true;
    const tret = ts.size === 1 && ts.has(1) && /thông sàn|kinh doanh|cho thuê/.test(sau);   // tầng 1 để kinh doanh: "1 phòng rộng" không phải phòng ngủ
    sau.replace(/văn phòng/g, '').replace(/(\d{1,2})?\s*(?:phòng\s*)?ngủ|(\d{1,2})\s*(?:phòng|p)(?!\p{L})(?!\s*(?:nhỏ |to |rộng |lớn )?(?:khách|bếp|ăn|thờ|tắm|vệ|(?:wc|vs)(?! giữa| ngoài)|giặt|kho|để|làm|sinh|đọc|xông|kỹ|thay|học|tập|gym|chức|trọ|cho thuê|kinh|phơi|máy|bảo|đa|karaoke|giải|chờ|họp|nghe|trống|livestream|live|vui|chơi|chứa|tủ|quần|massage|spa|xưởng))/gu, (_, a, b) => { if (b && tret) return ''; p += +(a || b || 1); if (a || b) ro += +(a || b); return ''; });
    if (!p && !tret && (/(?<!\d\s*)phòng (?:khép kín|master)/.test(sau) || /^\s*master/.test(sau))) { p = 1; if (moi > 1) hong = true; }   // "phòng khép kín", "phòng Master" không ghi số: như "phòng ngủ"
    const n = ts.size || (/tum|lửng|hầm/.test(dau) ? 1 : 0); ts.forEach(t => co.add(t)); if (!p) return; if (!n) { hong = true; return; }
    if ([...ts].some(t => da.has(t))) hong = true; ts.forEach(t => da.add(t));
    if (n === 1 || /(?:mỗi|1|một|\/)\s*tầng/.test(sau) || /^\s*tầng\s*\d+\s*phòng/.test(sau) || !ro || (ro === 1 && p === 1)) tong += p * n;   // mỗi tầng N phòng; không ghi số, hoặc ghi 1: mỗi tầng một phòng
    else if (ro === p && (p > n || (p === n && n > 2))) tong += p; else hong = true;
  });
  if (tong) for (let t = 2; t < cao; t++) if (!co.has(t)) hong = true;
  return hong || tong > (tran || 12) ? -1 : tong;
}
function taoMau({ cfg, BASE, BO }) {
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const so = v => String(Math.round(v * 100) / 100).replace('.', ',');
const giaTxt = x => x.price == null ? 'Thỏa thuận' : x.cat === 'chothue' ? so(+x.price) + ' triệu/tháng' : x.price >= 1 ? so(+x.price) + ' tỷ' : so(x.price * 1000) + ' triệu';
const giaM2 = x => x.cat !== 'chothue' && x.price && x.area ? so(Math.round(x.price * 1000 / x.area * 10) / 10) + ' tr/m²' : '';
const ngayTxt = d => { const m = String(d || '').match(/(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
const url = p => BASE + p.replace(/^\//, '');
const telHref = s => 'tel:' + String(s).replace(/[^\d+]/g, '');
const zaloHref = s => 'https://zalo.me/' + String(s).replace(/\D/g, '');
// ảnh Google trả đúng cỡ xin. PHẢI có referrerpolicy=no-referrer, thiếu thì Google chặn
const co = (u, c) => /lh3\.googleusercontent\.com/.test(u) ? u.replace(/=[^/=]*$/, '') + '=' + c : u;
// dấu của một tin trên bảng hàng: khác dấu là tin đã đổi. Trình duyệt chỉ soạn lại đúng tin đổi, không soạn lại cả bảng
const bam = g => { const s = JSON.stringify(g); let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
const LOAI = [['nhapho', 'Nhà phố'], ['chungcu', 'Chung cư'], ['tapthe', 'Tập thể'], ['chothue', 'Cho thuê']], TEN_LOAI = Object.fromEntries(LOAI);
const giaMoi = (t, x) => x.cat !== 'chothue' && x.price > 0 ? t.replace(/(Giá chào\s+)\d+(?:[.,]\d+)?(?=\s*tỷ)/giu, (m, d) => d + String(x.price).replace('.', ',')) : t;   // đổi giá: câu "Giá chào" theo ô Giá
// Tin dưới 3 ảnh thật: bù cho đủ 3 bằng ẢNH THẬT, mới, đẹp, gọn của nhà tương tự trong kho (người dùng chốt 23/12, thay cho ảnh AI), luôn ghi rõ "Ảnh minh họa". Ảnh ở web/anh-minh-hoa
// mỗi bộ: [diện tích, giá, mã căn cho ảnh, tên ảnh]. Bán đất CHỈ dùng ảnh lô đất, không lấy ảnh nhà
const MAU = {
  nha: [[19, 4.2, 'DDNP2914', 'nha-01 nha-02 nha-03'], [14.3, 2.6, 'DDNP1450', 'nha-04 nha-05'], [23, 6.7, 'DDNP8933', 'nha-06 nha-07 nha-08'], [38, 10.1, 'DDNP3686', 'nha-09 nha-10 nha-11'], [35, 12.7, 'CGNP2460', 'nha-12 nha-13 nha-14'], [38, 8.5, 'BTLNP9691', 'nha-15 nha-16 nha-17'], [35.5, 9.1, 'BTLNP3925', 'nha-18 nha-19'], [53, 9.7, 'DDNP3682', 'nha-20 nha-21 nha-22'], [43, 8.5, 'THNP6906', 'nha-23 nha-24 nha-25'], [46, 24.1, 'DDNP9201', 'nha-26 nha-27 nha-28'], [47, 10.1, 'CGNP8699', 'nha-29 nha-30 nha-31'], [43, 13.8, 'TXNP1324', 'nha-32 nha-33'], [45, 13.3, 'BDNP3418', 'nha-34 nha-35 nha-36'], [48, 14.7, 'DDNP9740', 'nha-37 nha-38 nha-39'], [88, 43.2, 'BDNP7793', 'nha-40 nha-41 nha-42'], [50, 21.6, 'DDNP8017', 'nha-43 nha-44 nha-45']],
  matpho: [[107, 60.7, 'DDNP9263 DDNP8017', 'matpho-48 nha-44 nha-43'], [45, 13.3, 'BDNP3418', 'nha-34 nha-35 nha-36'], [71, 28.5, 'DDNP1157', 'matpho-50 matpho-51 matpho-52']],
  ccmn: [[47, 13.7, 'DDNP4552', 'ccmn-53 ccmn-54 ccmn-55'], [48, 8.8, 'BTLNP6633', 'ccmn-56 ccmn-57'], [115, 34.3, 'DDNP9095', 'ccmn-58 ccmn-59 ccmn-60'], [52.7, 13.3, 'DDNP4867', 'ccmn-61 ccmn-62 ccmn-63'], [95, 34.8, 'DDNP8811', 'ccmn-64 ccmn-65 ccmn-66']],
  canho: [[57, 3.4, 'LBCC8953', 'canho-67 canho-68 canho-69'], [62, 5.3, 'HDCC3196', 'canho-70 canho-71 canho-72'], [86.3, 4.5, 'NTLCC3483', 'canho-73 canho-74'], [68, 6.2, 'CGCC7082', 'canho-75 canho-76 canho-77'], [96, 10, 'BTLCC5930', 'canho-78 canho-79'], [68, 5.7, 'TXCC8984', 'canho-80 canho-81']],
  tapthe: [[60, 3.9, 'DDTT4722', 'tapthe-82 tapthe-83 tapthe-84']],
  khachsan: [[180, 34.3, 'HKNP1697', 'khachsan-85 khachsan-86 khachsan-87']],
  dat: [[75, 9.4, 'HDNP9086 DDNP7447', 'dat-88 dat-89 dat-90']] };
// 🛣 ẢNH TUYẾN PHỐ (người dùng đồng ý 23/12): tin dưới 3 ảnh mà cùng phố đã có ảnh chụp rộng dọc phố, ngõ của căn khác thì lấy 1 tấm trước, còn thiếu mới dùng ảnh nhà tương tự.
// [quận, [tệp, mã căn chụp ảnh đó]…]. Ảnh thật trong kho mình, ở web/anh-tuyen-pho; thêm ảnh: cong-cu/web-hoang-hiep/anh-tuyen-pho/xuat.js
const PHO = { 'Tôn Thất Thiệp': ['Hoàn Kiếm', ['ton-that-thiep-1', 'HKNP9734']], 'Đội Cấn': ['Ba Đình', ['doi-can-1', 'BDNP5441']], 'An Dương Vương': ['Tây Hồ', ['an-duong-vuong-1', 'THNP3348']], 'Mai Anh Tuấn': ['Đống Đa', ['mai-anh-tuan-1', 'DDNP4195'], ['mai-anh-tuan-2', 'DDNP4195']], 'Bùi Xương Trạch': ['Thanh Xuân', ['bui-xuong-trach-1', 'TXNP6064']], 'Đặng Tiến Đông': ['Đống Đa', ['dang-tien-dong-1', 'DDNP5990']], 'Nguyễn Văn Huyên': ['Cầu Giấy', ['nguyen-van-huyen-1', 'CGNP1157']], 'Nguyễn Phúc Lai': ['Đống Đa', ['nguyen-phuc-lai-1', 'DDNP3036'], ['nguyen-phuc-lai-2', 'DDNP2704']], 'Nguyễn Lương Bằng': ['Đống Đa', ['nguyen-luong-bang-1', 'DDNP2064']], 'Chợ Khâm Thiên': ['Đống Đa', ['cho-kham-thien-1', 'DDNP4176']], 'Trường Chinh': ['Đống Đa', ['truong-chinh-1', 'DDNP2697']], 'Thịnh Quang': ['Đống Đa', ['thinh-quang-1', 'DDNP9010']], 'Khương Thượng': ['Đống Đa', ['khuong-thuong-1', 'DDNP4829'], ['khuong-thuong-2', 'DDNP4829']], 'Hồ Văn Chương': ['Đống Đa', ['ho-van-chuong-1', 'DDNP9155']], 'Ô Chợ Dừa': ['Đống Đa', ['o-cho-dua-1', 'DDNP7803']], 'Trung Phụng': ['Đống Đa', ['trung-phung-1', 'DDNP4613']], 'Linh Quang': ['Đống Đa', ['linh-quang-1', 'DDNP4908']], 'Ô Đồng Lầm': ['Đống Đa', ['o-dong-lam-1', 'DDNP9263']], 'Nguyễn Chí Thanh': ['Đống Đa', ['nguyen-chi-thanh-1', 'DDNP8957']] };
function anhPho(x) {
  const p = Object.keys(PHO).find(k => String(x.tc || x.t || '').normalize('NFC').endsWith(' ' + k)); if (!p || (x.d && PHO[p][0] !== x.d)) return [];
  const L = PHO[p].slice(1).filter(([, id]) => id !== x.id && !(x.trung || []).includes(id)); return L.length ? [url('anh-tuyen-pho/' + L[String(x.id).charCodeAt(String(x.id).length - 1) % L.length][0] + '.jpg')] : [];
}
const coPho = x => !!phoML(x) || Object.keys(PHO).some(k => PHO[k][0] === x.d && String(x.tc || x.t || '').normalize('NFC').endsWith('mặt phố ' + k));   // phố đã có ảnh thật: ve-pho.js không vẽ
// 🏬 ẢNH MẶT PHỐ dựng theo bản đồ (người dùng duyệt 23/12): CHỈ nhà mặt phố, mỗi phố 1 ảnh dùng chung, xếp sau ảnh thật, nhãn "Ảnh minh họa". Nhà trong ngõ không dùng.
// Phố nào ảnh thật của tin đã chụp rõ (PHO) thì không cần. Thêm phố: cong-cu/web-hoang-hiep/anh-tuyen-pho/ban-do (dung-anh.js, xem ảnh, rồi xuat-ai.js)
const MAT_PHO = { 'Chùa Láng|Đống Đa': 'mp-chua-lang-3', 'Hào Nam|Đống Đa': 'mp-hao-nam-3', 'Xã Đàn|Đống Đa': 'mp-xa-dan', 'Sơn Tây|Ba Đình': 'mp-son-tay', ...((cfg && cfg.matPho) || {}) };   // cfg.matPho: ảnh máy tự vẽ (ve-pho.js), web/build.js đọc từ nhánh anh-pho
function anhMatPho(x) {
  if (x.type !== 'Mặt phố') return [];
  const k = Object.keys(MAT_PHO).find(k => { const [p, q] = k.split('|'); return q === x.d && new RegExp('mặt phố ' + p + '$', 'iu').test(String(x.tc || x.t || '').normalize('NFC')); });
  return k ? [url('anh-tuyen-pho/' + MAT_PHO[k] + '.jpg')] : [];
}
// 🛣 ẢNH TUYẾN PHỐ KIỂU 2 (người dùng duyệt 25/12): ảnh Mapillary thật chụp dọc phố, chỉ chỉnh nắng, trời xanh, biển hiệu trơn bằng AI miễn phí (đổi 26/12, xem lenh.txt; trước đó: người dùng chốt đêm 25/12). Dùng cho MỌI nhà phố, tập thể cùng phố, cùng quận: mỗi căn 1 tấm, xếp SAU ảnh thật, căn 0 ảnh thì đứng đầu.
// 'Phố|Quận': 'tệp người-chụp năm mã-ảnh', một phố nhiều ảnh thì nối bằng '; ' (người dùng chốt 25/12: các căn cùng phố không dùng trùng ảnh, xem chiaPho). Giấy phép CC BY-SA 4.0: BẮT BUỘC giữ dòng ghi nguồn dưới ảnh (nguonPho). Máy ghi bằng cong-cu/web-hoang-hiep/anh-tuyen-pho/kieu-2/xuat-web.js, đừng sửa tay
// ML-DAU
const ML = {
  'Xuân Đỉnh|Bắc Từ Liêm': 'ml-xuan-dinh-bac-tu-liem bemaps_hn_kien 2023 3253004594990888',
  'Trường Chinh|Đống Đa': 'ml-truong-chinh-dong-da theonenetwork 2024 2033706150424741',
  'Đường Láng|Đống Đa': 'ml-duong-lang-dong-da phoenix_mapping_front 2023 715164603756315',
  'Lê Quang Đạo|Nam Từ Liêm': 'ml-le-quang-dao-nam-tu-liem bemaps2_hn 2023 263704622991414',
  'Thái Hà|Đống Đa': 'ml-thai-ha-dong-da bemaps2_hn 2023 1454938615132274',
  'Khâm Thiên|Đống Đa': 'ml-kham-thien-dong-da phoenix_mapping_front 2023 1386434938884646',
  'Cầu Cốc|Nam Từ Liêm': 'ml-cau-coc-nam-tu-liem hn_front_1 2025 9838024069613753',
  'Lạc Long Quân|Tây Hồ': 'ml-lac-long-quan-tay-ho bemaps_hn_kien 2023 204670875819385',
  'Đặng Tiến Đông|Đống Đa': 'ml-dang-tien-dong-dong-da bemaps2_hn 2023 902389411440973',
  'Chùa Láng|Đống Đa': 'ml-chua-lang-dong-da phoenix_mapping_front 2023 3075056449455741',
  'Đội Cấn|Ba Đình': 'ml-doi-can-ba-dinh bemaps2_hn 2023 330668412985905',
  'Xã Đàn|Đống Đa': 'ml-xa-dan-dong-da phoenix_mapping_front 2023 307039445342827',
  'Tôn Đức Thắng|Đống Đa': 'ml-ton-duc-thang-dong-da phoenix_mapping_front 2023 1753484965122138',
  'Yên Lộ|Hà Đông': 'ml-yen-lo-ha-dong bemaps2_hn 2023 253747830743635',
  'Minh Khai|Hai Bà Trưng': 'ml-minh-khai-hai-ba-trung phoenix_mapping_front 2023 355477966915011',
  'Nguyễn Phúc Lai|Đống Đa': 'ml-nguyen-phuc-lai-dong-da bemaps2_hn 2023 1564423884316592',
  'Nguyễn Chí Thanh|Đống Đa': 'ml-nguyen-chi-thanh-dong-da theonenetwork 2025 1234420291407164',
  'Phú Đô|Nam Từ Liêm': 'ml-phu-do-nam-tu-liem l1ndemann 2019 286130839886539',
  'Xuân Phương|Nam Từ Liêm': 'ml-xuan-phuong-nam-tu-liem bemaps2_hn 2023 366085492451437',
  'Đông Ngạc|Bắc Từ Liêm': 'ml-dong-ngac-bac-tu-liem hn_front_1 2025 1945978099226226',
  'Chợ Khâm Thiên|Đống Đa': 'ml-cho-kham-thien-dong-da phoenix_mapping_front 2023 1033118227717483',
  'Yên Lãng|Đống Đa': 'ml-yen-lang-dong-da theonenetwork 2024 1021558055790880',
  'Hoàng Mai|Hoàng Mai': 'ml-hoang-mai-hoang-mai bemaps_hn_kien 2023 335913085671085',
  'Đông Thắng|Bắc Từ Liêm': 'ml-dong-thang-bac-tu-liem hn_left_2 2025 9412692795496438',
  'Thông Phong|Đống Đa': 'ml-thong-phong-dong-da phoenix_mapping_front 2023 324013903403047',
  'Nguyễn Lương Bằng|Đống Đa': 'ml-nguyen-luong-bang-dong-da phoenix_mapping_front 2023 854936132792489',
  'Thổ Quan|Đống Đa': 'ml-tho-quan-dong-da phoenix_mapping_front 2023 1238177603534726',
  'Tây Sơn|Đống Đa': 'ml-tay-son-dong-da phoenix_mapping_front 2023 1070737087147260',
  'An Dương Vương|Tây Hồ': 'ml-an-duong-vuong-tay-ho bemaps2_hn 2024 445785151194673',
  'Trung Kính|Cầu Giấy': 'ml-trung-kinh-cau-giay theonenetwork 2024 1126669701883420',
  'Lương Định Của|Đống Đa': 'ml-luong-dinh-cua-dong-da phoenix_mapping_front 2023 688910796589816',
  'Thụy Phương|Bắc Từ Liêm': 'ml-thuy-phuong-bac-tu-liem bemaps2_hn 2023 7682152678467680',
  'Xuân La|Tây Hồ': 'ml-xuan-la-tay-ho bemaps_hn_kien 2023 701113548141433',
  'Đặng Văn Ngữ|Đống Đa': 'ml-dang-van-ngu-dong-da phoenix_mapping_front 2023 1038559140652021',
  'An Dương Vương|Bắc Từ Liêm': 'ml-an-duong-vuong-bac-tu-liem bemaps2_hn 2024 1026071725860700',
  'Nguyễn Trãi|Thanh Xuân': 'ml-nguyen-trai-thanh-xuan phoenix_mapping_front 2023 327148259750439',
  'Yên Hòa|Cầu Giấy': 'ml-yen-hoa-cau-giay bemaps2_hn 2023 2001896613515823',
  'Phương Mai|Đống Đa': 'ml-phuong-mai-dong-da theonenetwork 2024 1152520519293941',
  'Đặng Thùy Trâm|Cầu Giấy': 'ml-dang-thuy-tram-cau-giay hn_front_1 2025 1234123204747602',
  'Khương Trung|Thanh Xuân': 'ml-khuong-trung-thanh-xuan phoenix_mapping_front 2023 830141825286368',
  'Yên Nghĩa|Hà Đông': 'ml-yen-nghia-ha-dong bemaps2_hn 2023 802138395010003',
  'Phú Diễn|Bắc Từ Liêm': 'ml-phu-dien-bac-tu-liem bemaps2_hn 2023 1037930384093444',
  'Pháo Đài Láng|Đống Đa': 'ml-phao-dai-lang-dong-da phoenix_mapping_front 2023 636384211928055',
  'Thái Thịnh 1|Đống Đa': 'ml-thai-thinh-1-dong-da bemaps2_hn 2023 1130259338349391',
  'Đê La Thành|Đống Đa': 'ml-de-la-thanh-dong-da phoenix_mapping_front 2023 692067528935425',
  'Đông Các|Đống Đa': 'ml-dong-cac-dong-da phoenix_mapping_front 2023 1337230363866495',
  'Hoàng Cầu|Đống Đa': 'ml-hoang-cau-dong-da theonenetwork 2024 1281953906277365',
  'Hoàng Ngọc Phách|Đống Đa': 'ml-hoang-ngoc-phach-dong-da phoenix_mapping_front 2023 1453423015198734',
  'Yên Phúc|Hà Đông': 'ml-yen-phuc-ha-dong bemaps_hn_kien 2023 859656608986451',
  'Hoàng Đạo Thúy|Thanh Xuân': 'ml-hoang-dao-thuy-thanh-xuan theonenetwork 2025 1389711445778615',
  'Vũ Tông Phan|Thanh Xuân': 'ml-vu-tong-phan-thanh-xuan phoenix_mapping_front 2023 1363313327557792',
  'Nguyễn Khả Trạc|Cầu Giấy': 'ml-nguyen-kha-trac-cau-giay bemaps_hn_kien 2023 1872526126482664',
  'Lạc Long Quân|Cầu Giấy': 'ml-lac-long-quan-cau-giay bemaps_hn_kien 2023 315941337748725',
  'Hồ Văn Chương|Đống Đa': 'ml-ho-van-chuong-dong-da phoenix_mapping_front 2023 177519821962626',
  'Kim Ngưu|Hai Bà Trưng': 'ml-kim-nguu-hai-ba-trung theonenetwork 2025 1360627362381843',
  'Hồ Tùng Mậu|Cầu Giấy': 'ml-ho-tung-mau-cau-giay bemaps2_hn 2023 1226241212112144',
  'Dương Quảng Hàm|Cầu Giấy': 'ml-duong-quang-ham-cau-giay theonenetwork 2024 431232083161191',
  'Âu Cơ|Tây Hồ': 'ml-au-co-tay-ho bemaps2_hn 2023 1676324686187458',
  'Khương Thượng|Đống Đa': 'ml-khuong-thuong-dong-da phoenix_mapping_front 2023 1475678196586727',
  'Ngô Thì Sỹ|Hà Đông': 'ml-ngo-thi-sy-ha-dong bemaps2_hn 2023 1262263741059440',
  'Ngô Gia Tự|Long Biên': 'ml-ngo-gia-tu-long-bien bemaps2_hn 2024 1644177349319509',
  'Nguyễn Văn Huyên|Cầu Giấy': 'ml-nguyen-van-huyen-cau-giay theonenetwork 2024 1647073362726744',
  'Nguyễn Gia Bồng|Long Biên': 'ml-nguyen-gia-bong-long-bien minh_quoc 2026 2138302323427694',
  'Trung Phụng|Đống Đa': 'ml-trung-phung-dong-da phoenix_mapping_front 2023 672452844798471',
  'Nhuệ Giang|Hà Đông': 'ml-nhue-giang-ha-dong bemaps2_hn 2023 6648340525280501',
  'Bạch Đằng|Hai Bà Trưng': 'ml-bach-dang-hai-ba-trung bemaps2_hn 2023 1331579834391225',
  'Huỳnh Thúc Kháng|Ba Đình': 'ml-huynh-thuc-khang-ba-dinh theonenetwork 2024 315725741595095',
  'Phú Minh|Bắc Từ Liêm': 'ml-phu-minh-bac-tu-liem bemaps2_hn 2023 366598225740687',
  'Nhật Chiêu|Tây Hồ': 'ml-nhat-chieu-tay-ho l1ndemann 2020 1146249792518297',
  'Hoàng Quốc Việt|Cầu Giấy': 'ml-hoang-quoc-viet-cau-giay theonenetwork 2024 7940064862712395',
  'Bích Câu|Đống Đa': 'ml-bich-cau-dong-da phoenix_mapping_front 2023 1305947970289423',
  'Lương Khánh Thiện|Hoàng Mai': 'ml-luong-khanh-thien-hoang-mai hn_front_1 2025 1506887593631795' };
// ML-CUOI
const phoML = (x) => { if (x.cat === 'chungcu' && x.anh.length > 2) return ''; const cc = x.cat === 'chungcu', t = slug(cc && x.diaChi ? String(x.diaChi).split(', ' + x.d)[0] : x.tc || x.t); return Object.keys(ML).filter(k => { const [p, q] = k.split('|'); return q === x.d && (x.pho && !cc ? slug(x.pho) === slug(p) : t.endsWith('-' + slug(p))); }).sort((a, b) => b.length - a.length)[0] || ''; };
// mỗi ảnh phố có 3 khung hình: nguyên ảnh, góc trái (-b), góc phải (-c), cắt sẵn lúc đưa lên (xuat-web.js), không tốn lượt AI
const khoML = (k) => { const L = ML[k].split('; ').map(v => v.split(' ')[0]); return ['', '-b', '-c'].flatMap(d => L.map(t => t + d)); };
// 1 ảnh phố làm bìa, thiếu thì minhHoa bù ảnh cùng loại nhà (người dùng chốt 26/12); nhà mặt phố đủ 3 ảnh thật: 3 ảnh phố (chốt 25/12)
const anhML = (x) => { const k = phoML(x); if (!k) return []; const L = khoML(k), n = x.type === 'Mặt phố' && x.anh.length > 2 ? 3 : 1; return Array.from({ length: n }, (_, i) => url('anh-tuyen-pho/' + L[((x.mlSo || 0) + i) % L.length] + '.jpg')); };
// ⭐ ẢNH PHỐ MAPILLARY LÀM BÌA (người dùng chốt 25/12): BẤT CỨ căn nào có dùng ảnh Mapillary thì ảnh đó đứng đầu bài, không trừ căn nào, kể cả khi phố đông căn phải tạm dùng chung ảnh (chốt lại chiều 25/12).
const biaPho = (x) => anhML(x)[0] || '';
const nhoML = (a) => a.replace(/(anh-tuyen-pho|anh-minh-hoa)\/(?!nho\/|mp-)([^/]+)$/, '$1/nho/$2');   // bản 320 điểm ảnh cho danh sách, hàng ảnh nhỏ
const chiaPho = (ds) => { const n = {}; for (const x of ds.slice().sort((a, b) => a.ts - b.ts || (a.id < b.id ? -1 : 1))) { const k = phoML(x); if (k) { x.mlSo = n[k] || 0; n[k] = x.mlSo + 1; } } return ds; };   // căn đăng trước lấy ảnh 1, căn sau lấy ảnh 2, 3…; căn mới vào không làm đổi ảnh căn cũ
const nguonPho = (a) => { const v = Object.values(ML).flatMap(v => v.split('; ')).map(v => v.split(' ')).find(v => a.replace(/-[bc]\.jpg$/, '.jpg').endsWith('/' + v[0] + '.jpg') || a === v[0] + '.jpg'); return v ? `Ảnh phố: <a href="https://www.mapillary.com/app/?pKey=${v[3]}" rel="nofollow noopener" target="_blank">${esc(v[1])} / Mapillary</a>, ${v[2]}, giấy phép <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi" rel="nofollow noopener" target="_blank">CC BY-SA 4.0</a>, đã chỉnh nắng, trời và biển hiệu.` : ''; };
const laAnhPho = (a) => /anh-tuyen-pho\/(?!mp-|ml-)/.test(a);
const nhanMH = (a) => laAnhPho(a) ? 'Ảnh tuyến phố minh họa' : 'Ảnh minh họa';
// ⭐ ẢNH MINH HỌA PHẢI HỢP CĂN NHÀ, thà ít mà đúng, không ép đủ 3 (người dùng chốt tối 26/12). Nhãn từng ảnh do xem mắt mà ghi; thêm ảnh mới vào MAU thì phải ghi nhãn ở đây
const TAM = s => new Set(s.split(' ')), CO_THANG_MAY = TAM('nha-10 nha-34 nha-40'), CO_LAU = TAM('nha-01 nha-03 nha-04 nha-05 nha-13 nha-15 nha-18 nha-19 nha-21 nha-23 nha-24 nha-30 nha-31 nha-32 nha-36 nha-37 nha-39 nha-44 matpho-50');   // CO_LAU: thấy cầu thang trong nhà hoặc ban công tầng trên
const chuTin = x => (String(x.t || '') + '\n' + String(x.bai || '')).normalize('NFC').toLowerCase();
const coThangMay = x => /thang máy/.test(chuTin(x).replace(/(?:không|chưa|chờ|sẵn chờ|có thể|dễ|tiện|đủ chỗ|để|thêm|lắp|làm|hố|ô)\s+(?:có\s+|lắp\s+|làm\s+|đặt\s+|chờ\s+|thêm\s+)*thang máy/g, ''));
const nhaCu = x => /nhà (?:đã |hơi |quá )?(?:cũ|nát)(?!\p{L})|(?:tặng|cho) (?:luôn )?nhà|bán đất (?:tặng|có nhà)|(?:tiện|phá đi|đập đi|mua về|về) xây (?:mới|lại)|xác định (?:bán|mua) đất|(?:cần|phải) (?:xây|sửa) lại/u.test(chuTin(x));
const laDat = x => { const t = String(x.tc || x.t || '').normalize('NFC'); return x.type === 'Mặt phố' ? /^đất(?!\p{L})/iu.test(t) : /^đất/i.test(x.type || '') && /^(đất|nhà (?:lô góc )?cấp 4)(?!\p{L})/iu.test(t); };
function hopAnh(x, a) {
  if (/^dat-/.test(a)) return !/mặt phố/i.test(String(x.tc || x.t || '').normalize('NFC')) && !(x.area > 150);   // kho chỉ có ảnh lô nhỏ trong ngõ
  if (nhaCu(x)) return false;   // nhà cũ, bán đất tặng nhà: không gắn nội thất mới
  if (CO_THANG_MAY.has(a)) return +x.floors !== 1 && coThangMay(x);
  return !(+x.floors === 1 && CO_LAU.has(a));
}
function minhHoa(x, so = 3 - x.anh.length) {
  const ml = anhML(x); if (ml.length) return [...ml, ...nhaTuongTu(x, so - ml.length, 1)];   // 1 ảnh phố + ảnh thật còn dùng được + ảnh minh họa cho đủ 3 (người dùng chốt 26/12)
  const mp = anhMatPho(x); if (so <= 0) return mp;   // đủ ảnh thật thì vẫn thêm 1 ảnh phố
  const duong = anhPho(x).concat(mp).slice(0, 1); if (duong.length) return [...duong, ...nhaTuongTu(x, so - 1, 1)];
  return nhaTuongTu(x, so);
}
function nhaTuongTu(x, so, coPhoRoi) {
  if (so <= 0 || (x.tuDang && x.anh.length)) return [];   // tin người dùng tự đăng đã có ảnh: giữ đúng ảnh đó, chỉ thêm ảnh đúng tuyến phố
  const t = x.type || '', b = x.cat === 'chungcu' ? 'canho' : x.cat === 'tapthe' ? 'tapthe' : /CCMN|chung cư mini/i.test(t) ? 'ccmn' : /khách sạn/i.test(t) ? 'khachsan' : laDat(x) ? 'dat' : /mặt phố|văn phòng|kho xưởng/i.test(t) ? 'matpho' : 'nha';
  // gần diện tích và giá nhất đứng trước; 3 bộ gần nhất thì chọn theo mã căn để các tin không trùng ảnh nhau
  const lech = (a, m) => a > 0 && m > 0 ? Math.abs(Math.log(a / m)) : .3, cua = m => m[2].split(' ').some(k => k === x.id || (x.trung || []).includes(k));
  const L = MAU[b].filter(m => b === 'dat' || !cua(m)).sort((p, q) => lech(x.area, p[0]) + lech(x.price, p[1]) / 2 - lech(x.area, q[0]) - lech(x.price, q[1]) / 2);
  const n = Math.min(3, L.length), i = n ? [...String(x.id)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7) % n : 0;
  let anh = [...L.slice(i, i + 1), ...L.slice(0, i), ...L.slice(i + 1)].flatMap(m => m[3].split(' ')); if (b === 'dat' && cua(MAU.dat[0])) anh = anh.slice(x.id === 'DDNP7447' ? 0 : 2);
  anh = [...new Set(anh)]; let hop = anh.filter(a => hopAnh(x, a));
  if (!hop.length && !coPhoRoi && !x.anh.length) hop = [b === 'dat' ? 'dat-89' : /^(nha|matpho)$/.test(b) && nhaCu(x) ? 'nha-38' : anh.find(a => !CO_THANG_MAY.has(a) && !(+x.floors === 1 && CO_LAU.has(a))) || anh[0]];   // căn trắng ảnh: 1 ảnh trung tính cùng loại
  return hop.slice(0, so).map(k => url('anh-minh-hoa/' + k + '.jpg'));
}
function docPhong(x) {
  if (x.cat !== 'chungcu' && x.cat !== 'tapthe') return '';
  return BO.docPhong([x.rooms, x.bai || x.desc].filter(Boolean).join('.\n'), true);   // đọc cả "hai phòng ngủ", "2 nhà vệ sinh", "+ WC khép kín" (24/12)
}
// 🏷 nhóm nhỏ của từng tab (người dùng chốt 25/12). Chung cư theo số phòng, tập thể theo nhóm tầng và hiện trạng. Không rõ thì để trống, chỉ nằm ở "Tất cả"
// TANG: nhóm tầng của căn tập thể lấy trước 25/12 (1, 2 = tầng 2-3, 4 = tầng 4-5); căn mới máy lấy kho ghi ở ô Tầng. Không ghi số phòng, địa chỉ ở đây: kho mã công khai
const TANG = { TXTT3748: 1, DDTT4369: 2, DDTT9459: 2, DDTT6686: 4, BTLTT2916: 2, DDTT1107: 2, DDTT2097: 4, DDTT2611: 2, DDTT7295: 4, DDTT4266: 1, DDTT6226: 1, DDTT9992: 4, DDTT1441: 2, DDTT2328: 2, DDTT7322: 2, DDTT6001: 2, DDTT9554: 4, DDTT2734: 2, DDTT3253: 1, DDTT4909: 2, DDTT1055: 2, DDTT4722: 2, DDTT4084: 1, DDTT6535: 4, DDTT4796: 4, DDTT4529: 4 };
const HT = ['Đã cơi nới', 'Nguyên bản'];
function nhomCon(x, g) {
  const s = String(g.bai || '').normalize('NFC'), f = g.feats || [], so1 = v => +String(v).replace(',', '.');
  if (x.cat === 'chungcu') {
    if (/duplex|penthouse|thông tầng/iu.test([g.t, x.t, g.rooms, f.join(' '), s.split('\n')[0]].join(' ')) || /căn (?:hộ )?(?:duplex|penthouse|thông tầng)/iu.test(s)) return ['dup'];
    const n = +(/^(\d+) ngủ/.exec(x.rooms) || [])[1] || (/studio/iu.test([g.t, g.rooms, s].join(' ')) ? 1 : 0); if (!n) return [];
    return [Math.min(n, 4) + 'n'];      // 1PN/Studio, 2PN, 3PN, 4PN+ (người dùng chốt 25/12, bỏ nhóm 1N+, 2N+)
  }
  if (x.cat !== 'tapthe') return [];
  const m = /tầng\s*(\d+)/iu.exec(g.lvl || ''), t = m ? +m[1] : TANG[x.id] || 0, ra = t === 1 ? ['t1'] : t === 2 || t === 3 ? ['t23'] : t === 4 || t === 5 ? ['t45'] : [];
  // hiện trạng: nút ở trang Đăng tin → chữ trong bài → diện tích sử dụng hơn trên sổ từ 1/4 trở lên
  const dung = Math.max(0, ...[...s.matchAll(/(?:sử dụng|thực tế)[^\d\n]{0,25}(\d+(?:[.,]\d+)?)\s*m/giu)].map(k => so1(k[1]))), tren = so1((/(?:trên (?:sổ(?: đỏ)?|giấy))[^\d\n]{0,8}(\d+(?:[.,]\d+)?)\s*m/iu.exec(s) || [])[1] || 0) || x.area;
  const ht = f.includes(HT[0]) ? 'coi' : f.includes(HT[1]) ? 'goc' : /nguyên bản|chưa cơi nới/iu.test(s) ? 'goc' : /cơi nới|chuồng cọp|(?:đã|được) (?:cơi|nới) /iu.test(s) || (tren && dung >= tren * 1.25) ? 'coi' : '';
  return ht ? ra.concat(ht) : ra;
}
// 🔎 tên trong danh sách ở ô tìm (người dùng chốt 25/12): nhà phố, tập thể là tên phố; chung cư là tên tòa, không kèm địa chỉ
const TOA_GOI = { DDCC1988: 'ROX Center', DDCC3443: 'M3-M4 Nguyễn Chí Thanh – Tòa A', DDCC5867: 'M3-M4 Nguyễn Chí Thanh' };
function tenTim(x) {
  if (x.cat === 'chungcu') {
    if (TOA_GOI[x.id]) return TOA_GOI[x.id];
    const k = BO.tenToa.BANG[x.id] ? BO.tenToa.tim(x.id) : null, m = k ? null : /^Căn hộ (?:((?:(?:Tòa|Tháp|Sảnh|Nhà) [^\s,]+|[A-Z]+\d+[A-Z\d.-]*(?=,)))(?: - |, | ))?(.+)$/u.exec(x.t), khoi = k ? k.khoi : m && m[1], ten = k ? k.ten : m ? m[2] : '';
    return ten ? ten.split(', ')[0] + (khoi ? ' – ' + khoi : '') : '';
  }
  const p = x.diaChi.endsWith(', ' + x.d) ? x.diaChi.slice(0, -x.d.length - 2) : '';
  return p.replace(/,\s*lô góc$/iu, '').replace(/^ngõ (?:ô tô|ba gác|3 gác)\s+/iu, '').trim();
}
// tin trong Google Trang tính (đã duyệt) -> tin cho web. Chữ qua bộ lọc của app FB A-Z (loc.js)
// 🔥 2 dấu người dùng bấm ở trang Đăng tin (25/12), lưu chung ô Đặc điểm: tách riêng ra x.gap, không để lẫn vào đặc điểm nhà
const GAP = ['Hàng kín/F0', 'Bán gấp'];
// 🌟 Nổi bật (người dùng dặn 26/12): chữ và icon tự chọn ở trang Đăng tin, lưu thành MỘT mục "Nổi bật: 🔥 Hàng kín · F0" trong ô Đặc điểm. Căn cũ chỉ có GAP thì hiện như trước
const NB = /^Nổi bật:\s*/, nbCua = g => ((g.feats || []).find(f => NB.test(f)) || '').replace(NB, '').trim().slice(0, 80), coGap = g => !!(g.f0 || (g.feats || []).some(f => GAP.includes(f) || NB.test(f)));
// nhãn nền đỏ, mỗi căn một nhãn. Dạng bảng: cạnh tên quận; dạng thẻ: góc phải ảnh (người dùng duyệt 25/12)
const nhanGap = (x, c = '') => { const v = (x.nb || (!(x.gap || []).length ? '' : x.gap.includes('Bán gấp') ? 'Bán gấp' : x.gap[0])).replace(/(?<![\p{L}\d])F0(?!\d)/gu, 'F⁰'); return v ? `<span class="gap${c}${(x.gap || []).includes('Bán gấp') ? ' gap-ban' : ''}">${esc(v)}</span>` : ''; };
// 🏷 tên tóm tắt trên web (người dùng dạy 27/12): loại nhà + tên phố TRƯỚC, đặc điểm SAU: "Mặt phố Quán Thánh, Lô góc", "Nhà riêng Yên Lạc, Lô góc, Ngõ ô tô", "Tòa CHDV Kim Mã, Lô góc"
// đặc điểm: Lô góc, Thang máy, Gara, Ngõ ô tô, Kinh doanh (người dùng chốt thứ tự 27/12), tối đa 3, chỉ lấy điều bài đã ghi; không có ý nào thì lấy 1 ý khác
const KD = /(?<!\p{L})kinh doanh(?!\p{L}|\s+(?:online|căn hộ|homestay|sầm uất|sâm uất|tấp nập|nhộn nhịp|bất động sản))/giu;
const coKD = x => { const s = String(x.bai || '').normalize('NFC').split('\n').slice(1).join('\n'); for (const m of s.matchAll(KD)) if (!/(?:không|khó|chưa|(?<!mở )ra|gần|cách|cạnh|khu vực|khu|trục|trung tâm|hoạt động|mật độ|nhu cầu|tuyến|quanh)(?!\p{L})[^.;\n+]{0,18}$/iu.test(s.slice(Math.max(0, m.index - 40), m.index))) return true; return x.type === 'Mặt phố' && x.feats.includes('Kinh doanh'); };
const tenGon = x => {
  const y = (x.td && x.td.y) || {}, co = {}; let s = String(x.t).normalize('NFC');
  s = s.replace(/(?<!\p{L})lô góc,?\s+(?=\S)|,?\s+lô góc$/iu, () => { co.goc = 1; return ''; }).replace(/(?<!\p{L})(ngõ ô tô|ngõ (?:xe )?(?:3|ba) gác|mặt ngõ)\s+(?=[\p{Lu}\d])/u, (m, a) => { co.oto = a === 'ngõ ô tô'; return ''; });
  const mp = /mặt phố /iu.test(s), dat = /^đất/iu.test(s), c4 = /cấp 4/iu.test(s);
  if (mp) s = s.replace(/^.*?mặt phố\s+/iu, (dat ? 'Đất ' : '') + 'Mặt phố '); else s = s.replace(/^[Nn]hà (?=[\p{Lu}\d])/u, 'Nhà riêng ').replace(/^To[àa] văn phòng /iu, 'Tòa Văn phòng ');
  const duoi = [(co.goc || y.goc) && 'Lô góc', !dat && y.thang && 'Thang máy', !dat && (y.gara || /ô tô vào nhà/.test(y.oto || '')) && 'Gara', !mp && (co.oto || /ngõ ô tô|đỗ cửa/.test(y.oto || '')) && 'Ngõ ô tô', coKD(x) && 'Kinh doanh'].filter(Boolean);
  if (!duoi.length) { const k = [[y.tien, 'Dòng tiền'], [y.thue, 'Đang cho thuê'], [y.san, 'Sân vườn'], [mp && y.viahe, 'Vỉa hè rộng'], [y.mat2, '2 mặt tiền'], [y.mat, y.mat], [y.hau, 'Nở hậu']].find(v => v[0]); if (k) duoi.push(k[1][0].toUpperCase() + k[1].slice(1)); }
  return [s.trim(), ...(mp && c4 ? ['Nhà cấp 4'] : []), ...duoi.slice(0, 3)].join(', ');
};
const datDau = x => { const c = x.td && BO.tieuDe.cau(x.price ? { ...x.td, gia: BO.tieuDe.giaChu(x.price) } : x.td); if (c && x.cat !== 'chothue') x.bai = /^\P{L}*bán\s/iu.test(x.bai) ? x.bai.replace(/^[^\n]*/, () => c) : c + '\n\n' + x.bai; };
// ✍ ý người dùng dặn thêm cho đúng một căn (27/12). Không ghi số nhà, số ngõ: kho công khai
const THEM_Y = { HMNP4696: 'Chỉ 10m ra mặt phố Định Công Thượng.' };
const themY = (bai, id) => { const y = THEM_Y[id]; if (!y || bai.includes(y)) return bai; const L = bai.split('\n'); let k = L.findIndex(l => /^\+ Ngõ /u.test(l)) + 1; if (!k) k = L.findIndex(l => /^\+ (?:Pháp lý|Giá)/u.test(l)); if (k < 1) k = L.length; L.splice(k, 0, '+ ' + y); return L.join('\n'); };
// ✍ bài hỏng từ lúc lấy kho (ký tự ẩn làm mất chữ "Tầng"): soạn lại theo đúng bài gốc người dùng gửi 27/12. Chỉ thay khi bảng hàng còn câu hỏng; người dùng sửa bài trên trang Đăng tin rồi thì thôi
const SOAN_LAI = { DDNP4083: [/^\+[ \u200b]*: 1 phòng ngủ/mu, '+ Vị trí đẹp trung tâm, giao thông thuận tiện đi các ngả, gần trường học, chợ, trung tâm thương mại.\n+ Công năng: tầng 1: khu để xe rộng rãi, bếp và phòng khách ấm cúng; tầng 2: 1 phòng ngủ rộng, 1 vệ sinh khép kín; tầng 3: 1 phòng ngủ thoáng mát, 1 vệ sinh khép kín; tầng 4: phòng thờ, sân phơi thoáng đãng, nhiều ánh sáng.\n+ Nhà vuông vắn, mặt tiền đẹp, xây chắc chắn, thiết kế hiện đại.\n+ Khu dân trí cao, an ninh tốt.'] };
const SUA_CAU = { DDNP2819: [/^\+ Tầng: 2 đến : Văn phòng[^\n]*$/mu, '+ Dòng tiền 50 triệu/tháng từ văn phòng cho thuê, tầng 6, 7 có phòng ngủ và WC.'] };
const soanLai = g => { const b = String(g.bai || ''), s = SOAN_LAI[g.ma], c = SUA_CAU[g.ma]; if (s && s[0].test(b)) { const L = b.split('\n').filter(l => l.trim()); return { ...g, bai: [L[0], ...L.filter(l => /^\+ (?:Diện tích|Ngõ)/u.test(l)), s[1], ...L.filter(l => /^Pháp lý/u.test(l))].join('\n') }; } return c ? { ...g, bai: b.replace(c[0], c[1]) } : g; };
function tuBang(ds, nho) {   // nho: sổ nhớ của build.js, căn không đổi thì lấy lại bản đã soạn (27/12)
  const xong = ds.filter(g => g && g.ma && g.t && TEN_LOAI[g.cat] && !g.dl).map(goc => { const cu = nho && nho.lay(goc); if (cu) return cu; const h = bam(goc), g = soanLai(BO.kieuNha.sua(goc));   // loại hình theo bộ chuẩn (app\mo-dun\kieu-nha.js)
    const x = { id: String(g.ma), cat: g.cat, catName: TEN_LOAI[g.cat], type: g.type || '', t: BO.ten(g.t, g.cat).replace(/^Tập thể (?:nhà )?tập thể\s+/iu, 'Tập thể '), d: g.d || '', area: +g.area || null, floors: g.floors || '', rooms: '', legal: g.legal || '',
      ro: g.ro || '', price: g.price === '' || g.price == null ? null : +g.price, feats: [...new Set(g.feats || [])].filter(f => f && !/^(?:Căn hộ|Kho xưởng)/.test(f) && !GAP.includes(f) && !NB.test(f) && !HT.includes(f)), gap: GAP.filter((v, i) => (g.feats || []).includes(v) || (!i && g.f0)).concat(nbCua(g) ? ['Nổi bật'] : []), nb: nbCua(g), anh: (g.imgs || []).filter(u => /^https:\/\//.test(u)), tuDang: !+g.nk, ts: +g.nk || +g.ts || 0 };
    x.nguon = g; x.h = h;
    const mt = parseFloat(String(g.front || '').replace(',', '.')); x.front = mt && !(mt > x.area / 2) && x.cat !== 'tapthe' && x.cat !== 'chungcu' ? mt : '';   // mặt tiền gõ nhầm thì không hiện
    x.ngay = x.ts ? new Date(x.ts + 7 * 36e5).toISOString().slice(0, 10) : ''; x.rooms = docPhong(g);
    x.bai = giaMoi(BO.bai(g.bai || g.desc || '', g.cat), x).trim(); if (x.cat === 'nhapho') x.bai = BO.boNghe(BO.tenPho(x.bai), x); x.bai = BO.boViTri(x.bai, x);   // nhà mặt phố không ghi rõ nghề đang kinh doanh (25/12); tên phố đúng cả ở dòng giới thiệu khi chia sẻ link, trên Google
    // 🏢 chung cư: tiêu đề có tên toà "Căn hộ Tòa B - 283 Khương Trung" (người dùng chốt 24/12, app\mo-dun\ten-toa.js)
    if (x.cat === 'chungcu') { const k = BO.tenToa.BANG[x.id] && BO.tenToa.web(BO.tenToa.tim(x.id)); x.t = k || BO.tenToa.phay(BO.tenPho(x.t)); if (k || !BO.tenToa.thieu(x.t)) x.bai = x.bai.replace(/^Bán căn hộ[^\n]*/u, 'Bán ' + x.t.replace(/^Căn hộ/, 'căn hộ chung cư') + ', ' + x.d); }
    { const n = /sửa (?:lại )?thành (\d) phòng ngủ/iu.exec(x.bai); if (n) x.bai = x.bai.replace(/^(\+ Diện tích[^\n]*?)\d phòng ngủ/mu, '$1' + n[1] + ' phòng ngủ'); }   // chủ đã sửa số phòng: dòng diện tích ghi số phòng hiện tại
    if (BO.tenToa.PHO[x.id]) { x.t = 'Tập thể ' + BO.tenToa.PHO[x.id]; x.bai = x.bai.replace(/^Bán[^\n]*/u, 'Bán căn hộ tập thể ' + BO.tenToa.PHO[x.id] + ', ' + x.d); }
    x.t = BO.tenPho(x.t); if (x.cat === 'nhapho') x.t = BO.loGocTen(x.t, x.bai);   // tên phố đúng, có lô góc thì lên tiêu đề (24/12)
    if (x.cat === 'nhapho' && BO.laBaGac(x.bai)) { x.t = BO.theoNgo(x.t, x.bai); x.bai = BO.theoNgo(x.bai); x.feats = x.feats.map(f => f === 'Ngõ ô tô' ? 'Ngõ 3 gác' : f).filter((f, i, a) => a.indexOf(f) === i); }   // ngõ theo bài tả, không theo ô kho
    x.t = BO.gonTen(x.t); { const L = x.bai.split('\n'); L[0] = BO.gonTen(L[0]); x.bai = L.join('\n'); }   // tiêu đề tối đa 99 ký tự, cả tin cũ lẫn mới (người dùng chốt 24/12)
    x.bai = BO.soatLoi(BO.boYLap(x.bai), x); if (x.cat === 'tapthe') x.bai = BO.baiTapThe(x.bai, x.area); { const L = x.bai.split('\n'); L[0] = BO.boLapTen(L[0]); x.bai = L.join('\n'); }   // một ý chỉ nói một lần (người dùng dặn 27/12)
    const duong = x.t.replace(/(?<!\p{L})lô góc,?\s+/iu, '').replace(/^(?:\d+ tầng )?(?:nhà (?:mặt phố|mặt ngõ|riêng|ngõ ô tô|trong ngõ|ngõ|phố|liền kề)|to[àa](?: nhà)?(?: ccmn| văn phòng)?|tòa(?: nhà)?(?: ccmn| văn phòng)?|căn hộ(?: chung cư| tập thể)?|chung cư(?: mini)?|ccmn|khách sạn|tập thể|biệt thự|liền kề|đất|nhà)\s+(?=\p{Lu}|\d)/iu, '').replace(/^(?:cấp 4|lô góc|mặt phố)\s+/iu, '').replace(/^(?:căn hộ )?(?:chung cư|tập thể|cấp 4)$/iu, '');
    x.diaChi = [duong !== x.t || x.cat !== 'nhapho' ? duong : '', x.d].filter(Boolean).join(', ');
    x.slug = slug(x.t + ' ' + x.d) + '-' + x.id.toLowerCase();   // mã ở cuối: đổi tên tin thì link cũ vẫn tìm ra căn
    x.t = BO.kieuNha.hien(x.t, x.ro); { const L = BO.kieuNha.than(x.bai, x.ro).split('\n'); L[0] = BO.kieuNha.hien(L[0], x.ro); x.bai = L.join('\n'); }   // ghi rõ "Tòa CCMN" hay "Tòa CHDV" (người dùng chốt 24/12), link giữ như cũ
    x.ngu = phongNgu(x); x.taP = taPhong(x); x.phu = x.cat === 'nhapho' ? BO.kieuNha.mucPhu(x.type, x.t, x.bai) : '';   // đất, C4 hiện ở hai mục (người dùng chốt 27/12)
    // 🏷 dòng đầu bài = câu "Bán …" theo từng loại nhà, app đăng Facebook dùng đúng câu này (người dùng giao 27/12, app\mo-dun\tieu-de-loai.js). Tên ngắn x.t vẫn giữ, chỉ viết hoa "Mặt phố"
    const td = BO.tieuDe.tuTin(x.nguon); if (td) { x.td = td; x.dau = BO.tieuDe.dauQuan(td); datDau(x); }
    x.bai = themY(x.bai, x.id);
    x.tc = x.t; if (x.cat === 'nhapho') x.t = tenGon(x);   // tc: tên kiểu cũ, chỉ để dò ảnh phố, ảnh minh họa
    x.con = nhomCon(x, x.nguon); x.pho = tenTim(x); delete x.nguon;
    if (nho) nho.luu(goc, x); return x;
  }); { const so = new Map(); return chiaPho(xong.sort((a, b) => b.ts - a.ts).reduce((ra, x) => gopTrung(ra, x, so), [])); }
}
// Một nhà có 2 mã trên kho thì web chỉ hiện 1 lần: cùng loại, tên, quận, diện tích, số tầng, giá, mặt tiền gần bằng nhau VÀ bài viết giống nhau từ 80%.
// Chung cư, tập thể không tự gộp (cùng toà hay có nhiều căn y hệt nhau), chỉ gộp khi có trong sổ CUNG_NHA vì trùng cả số căn (25/12). Giữ thông tin tin có mặt tiền to hơn, bộ ảnh nhiều hơn; mã kia ghi vào x.trung để link cũ vẫn mở được.
// Cùng một nhà nhưng hai tin ghi khác nhau (diện tích, giá, lời tả) nên máy không tự nhận ra: đối theo địa chỉ kho, người dùng chốt gộp 25/12. { mã phụ: mã chính }
const CUNG_NHA = { LBNP4363: 'LBNP7091', LBNP5221: 'LBNP7547', HDNP9181: 'HDNP6039', BTLNP4483: 'BTLNP5602', BTLNP7509: 'BTLNP3500', DDCC8700: 'DDCC1742', DDNP2099: 'DDNP1939', DDNP8900: 'DDNP9480', DDNP7697: 'DDNP2300', DDTT4909: 'DDTT1055',
  DDNP2435: 'DDNP2819', CGNP8922: 'CGNP4095', DDNP4552: 'DDNP6943' };   // 27/12
const maNha = m => CUNG_NHA[m] || String(m);
const chuBai = x => new Set(slug(x.bai).split('-').filter(Boolean));
function motNha(a, b) {
  if (maNha(a.id) === maNha(b.id)) return true;
  if (a.cat === 'chungcu' || a.cat === 'tapthe' || a.price == null || !a.area || ['cat', 'type', 't', 'd', 'area', 'floors', 'price'].some(k => a[k] !== b[k]) || (a.front && b.front && Math.abs(a.front - b.front) > .3)) return false;
  const A = chuBai(a), B = chuBai(b); let c = 0; A.forEach(w => { if (B.has(w)) c++; });
  return Math.min(A.size, B.size) >= 25 && c / Math.max(A.size, B.size) >= .8;
}
// so[khoá] = vị trí các căn có thể là cùng một nhà: 10.000 căn mà so từng cặp thì mất hàng phút (27/12)
const khoaGop = x => [maNha(x.id), ['cat', 'type', 't', 'd', 'area', 'floors', 'price'].map(k => x[k]).join('|')];
function gopTrung(ra, x, so) {
  const ghi = (y, i) => khoaGop(y).forEach(k => { const l = so.get(k); if (!l) so.set(k, [i]); else if (!l.includes(i)) l.push(i); });
  const i = khoaGop(x).flatMap(k => so.get(k) || []).sort((a, b) => a - b).find(j => motNha(ra[j], x)); if (i === undefined) return ra.push(x), ghi(x, ra.length - 1), ra;
  const y = ra[i], so2 = maNha(x.id) === maNha(y.id), chinh = z => +(maNha(z.id) === z.id);   // có trong sổ: giữ bài cũ (mã chính), chỉ đổi theo giá rẻ hơn (người dùng chốt đêm 25/12)
  const hon = so2 ? chinh(x) - chinh(y) : (+x.front || 0) - (+y.front || 0) || x.anh.length - y.anh.length, giu = hon > 0 ? x : y, bo = giu === x ? y : x;
  ra[i] = { ...giu, anh: bo.anh.length > giu.anh.length ? bo.anh : giu.anh, ts: y.ts, ngay: y.ngay, gap: [...GAP, 'Nổi bật'].filter(v => giu.gap.includes(v) || bo.gap.includes(v)), nb: giu.nb || bo.nb, trung: [...(giu.trung || []), bo.id, ...(bo.trung || [])] };
  if (so2 && bo.price > 0 && bo.price < (giu.price || 1e9)) { ra[i].price = bo.price; ra[i].bai = giaMoi(giu.bai, bo); ra[i].h = giu.h + '-' + bo.price; datDau(ra[i]); }   // đổi dấu để web đang mở cũng thay giá
  ghi(ra[i], i); return ra;
}
// ảnh trên thẻ: hiện TRỌN tấm ảnh, ảnh dọc thì hai bên là chính ảnh đó phóng mờ (tệp rất nhỏ). Dạng bảng chỉ cần 1 ảnh cỡ nhỏ cho nhanh, bấm Dạng thẻ thì app.js đổi sang ảnh to (doiKieu)
function anhThe(x, bang) {
  const cc = 'loading="lazy" decoding="async"';
  if (!x.anh[0] || biaPho(x)) { const m = biaPho(x) || minhHoa(x)[0]; return `<img class="ro" src="${esc(bang ? nhoML(m) : m)}" alt="${nhanMH(m)}" ${cc}><span class="mh">Ảnh minh họa</span>`; }
  const a = x.anh[0], g = /lh3\.googleusercontent\.com/.test(a);
  return `<img class="ro" src="${esc(co(a, bang ? 'w200' : 'w900'))}" alt="${esc(x.t)}" ${cc} referrerpolicy="no-referrer">`;
}
// mọi ảnh của một căn, đúng thứ tự trong bài: [ảnh, bản nhỏ, là ảnh minh họa]. Trang chi tiết và vuốt ảnh ở Dạng thẻ dùng chung
const dsAnh = (x) => { const mh = minhHoa(x).map(a => [a, nhoML(a), 1]), that = x.anh.map(a => [a, co(a, 'w240'), 0]); return biaPho(x) ? mh.concat(that) : that.concat(mh); };
const LH3 = /^https:\/\/lh3\.googleusercontent\.com\/d\/([\w-]+)(?:=[^/=]*)?$/;
const gonAnh = (x) => dsAnh(x).map(([a, , mh]) => { const m = !mh && LH3.exec(a); return m ? m[1] : (mh ? '!' : '') + a; }).join(' ');   // sổ ảnh gọn cho anh-the.json
const lopAnh = (s, alt, nho) => { const mh = s[0] === '!', a = mh ? s.slice(1) : /^https?:|\//.test(s) ? s : 'https://lh3.googleusercontent.com/d/' + s, g = /lh3\.googleusercontent\.com/.test(a);
  return `<img class="ro" src="${esc(nho ? (g ? co(/=/.test(a) ? a : a + '=w240', 'w240') : nhoML(a)) : co(/=/.test(a) || !g ? a : a + '=w900', 'w900'))}" alt="${mh ? nhanMH(a) : esc(alt)}" referrerpolicy="no-referrer" draggable="false">${mh ? `<span class="mh">${nhanMH(a)}</span>` : ''}`; };
// Dạng thẻ (người dùng chốt đêm 25/12): tên quận nằm ở góc dưới trái ảnh, giá ≈ đơn giá ngay dưới tiêu đề; dòng 📍 chỉ còn ở Dạng bảng vì ảnh bảng quá nhỏ để ghi tên quận
const loaiGoc = x => x.phu && x.type === 'Đất/C4' ? x.phu : x.type, loaiChinh = x => BO.kieuNha.nhan(loaiGoc(x), '', x.ro);
const theBang = x => the(x, true);
function the(x, bang) {
  const thongSo = [x.area && `${so(x.area)} m²`, x.floors && `${x.floors} tầng`, x.front && `MT ${so(x.front)} m`, x.rooms].filter(Boolean);
  // căn ở hai mục (đất, C4): chỉ ghi loại theo vị trí; nhãn bấm được chỉ hiện khi đang xem mục Đất/C4 (người dùng chốt lại 27/12)
  const nhan = loaiChinh(x) || x.catName || '', soAnh = dsAnh(x).length;
  return `<article class="card" data-ma="${esc(x.id)}"${nhanGap(x) ? ' data-nb="1"' : ''} data-cat="${esc(x.cat)}" data-kieu-nha="${x.cat === 'nhapho' ? esc(slug(x.type)) : ''}"${x.phu ? ` data-kieu-phu="${esc(slug(x.phu))}"` : ''}${(x.gap || []).length ? ` data-gap="1" data-ts="${+x.ts || 0}"` : ''}${(x.con || []).length ? ` data-con="${x.con.join(' ')}"` : ''} data-quan="${esc(slug(x.d))}" data-gia="${x.price ?? ''}" data-dt="${x.area ?? ''}" data-ngay="${esc(x.ngay || '')}" data-h="${esc(x.h || '')}" data-pho="${esc(x.pho || '')}" data-text="${esc(slug([x.t, x.d, x.diaChi, x.type, x.phu, x.catName, x.rooms, x.floors && x.floors + ' tầng', ...(x.feats || []), ...(x.gap || []), x.nb, x.pho, x.id, ...(x.trung || [])].join(' ')))}">
  <a class="card-img ph-${esc(x.cat)}" href="${url('tin/' + x.slug + '/')}">
    ${anhThe(x, bang)}
    ${nhan ? `<span class="tag">${esc(nhan)}</span>` : ''}${nhanGap(x, ' gap-anh')}${x.d ? `<span class="tag-quan">${esc(x.d)}</span>` : ''}${soAnh > 1 ? `<span class="tag-so" data-n="${soAnh}">1/${soAnh}</span>` : ''}
  </a>
  <div class="card-body">
    <h3><a href="${url('tin/' + x.slug + '/')}">${esc(x.t)}</a></h3>
    <p class="loc"><span class="dc">📍 ${x.diaChi && x.d && x.diaChi !== x.d && x.diaChi.endsWith(', ' + x.d) ? `<span class="pho">${esc(x.diaChi.slice(0, -x.d.length))}</span>${esc(x.d)}` : esc(x.diaChi || x.d)}</span>${nhanGap(x)}</p>
    <div class="card-foot">
      <span class="price">${giaTxt(x)}</span>
      <span class="ppm">${giaM2(x)}</span>
    </div>
    <ul class="specs">${x.phu ? `<li class="nhan-loai"><button type="button" data-sang="${esc(slug(loaiGoc(x)))}" title="Xem căn này ở mục ${esc(nhan)}">${esc(nhan)}</button></li>` : ''}${thongSo.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
  </div>
</article>`;
}

const formLienHe = (tin = '') => `<form class="lead" data-tin="${esc(tin)}">
  <h3>${tin ? 'Hẹn xem nhà / hỏi thêm' : 'Điền thông tin tại đây'}</h3>
  <label class="fld"><span>Họ tên</span><input name="ten" required maxlength="80" autocomplete="name"></label>
  <label class="fld"><span>Số điện thoại</span><input name="sdt" required inputmode="tel" pattern="(\\+?84|0)[0-9 .]{8,12}" autocomplete="tel" placeholder="09xx xxx xxx"></label>
  <label class="fld"><span>Nhu cầu</span><select name="nhuCau"><option>Mua nhà</option><option>Hẹn xem nhà</option><option>Ký gửi bán nhà</option><option>Tư vấn pháp lý</option></select></label>
  <label class="fld"><span>Ghi chú</span><textarea name="ghiChu" rows="3" maxlength="500" placeholder="Khu vực, tài chính, thời gian rảnh…"></textarea></label>
  <button class="btn btn-primary" type="submit">Gửi yêu cầu</button>
  <p class="lead-msg" role="status"></p>
</form>`;


// 3 căn đứng đầu theo cach, như sắp cả bảng rồi lấy 3 nhưng chỉ đi một lượt
const ba = (ds, hop, cach) => { const r = []; for (const y of ds) { if (!hop(y)) continue; let i = r.length; while (i && cach(y, r[i - 1]) < 0) i--; if (i < 3) { r.splice(i, 0, y); if (r.length > 3) r.pop(); } } return r; };
const ganNhau = (x, ds) => ba(ds, y => y.id !== x.id && (y.d === x.d || y.cat === x.cat), (a, b) => (b.d === x.d) + (b.cat === x.cat) - (a.d === x.d) - (a.cat === x.cat) || Math.abs(a.price - x.price) - Math.abs(b.price - x.price));
function thanTin(x, ds) {
  const lq = ganNhau(x, ds);
  const bang = [['Loại hình', loaiChinh(x) || x.catName], ['Khu vực', x.d], ['Địa chỉ', x.diaChi], ['Diện tích', x.area && so(x.area) + ' m²'],
    ['Số tầng', x.floors], ['Mặt tiền', x.front && so(x.front) + ' m'], ['Phòng', x.rooms], ['Phòng ngủ', !x.rooms && x.ngu ? x.ngu + ' phòng' : ''], ['Số phòng', !x.rooms && !x.ngu ? x.taP : ''], ['Pháp lý', x.legal],
    ['Đơn giá', giaM2(x)], ['Ngày đăng', ngayTxt(x.ngay)]].filter(r => r[1]);
  const hinh = dsAnh(x);
  const moTa = BO.khuon(x.bai || x.desc || '', x).split(/\n+/).filter(Boolean);

  return `
<section class="wrap detail">
  <nav class="crumb" hidden><a href="${url('')}">Trang chủ</a> › <a href="${url('khu-vuc/' + slug(x.d) + '/')}">${esc(x.d)}</a> › ${esc(x.t)}</nav>
  <button type="button" class="lui-duoi" data-lui><span aria-hidden="true">‹</span> Quay lại</button>
  <div class="gallery ph-${esc(x.cat)}" data-gallery>
    <button type="button" class="g-lui" data-lui aria-label="Thoát, quay lại danh sách">✕</button>
    <div class="khung" data-khung tabindex="0" role="group" aria-label="Ảnh căn nhà, vuốt sang trái phải để xem">${hinh.map(([a, nho, mh], i) => `<div class="o-anh"${i ? ' hidden' : ''}><img class="nen" ${i ? 'data-src' : 'src'}="${esc(nho)}" alt="" aria-hidden="true" referrerpolicy="no-referrer" draggable="false"><img class="g-main" ${i ? 'data-src' : 'src'}="${esc(a)}" alt="${esc(mh ? nhanMH(a) : x.t + ', ảnh ' + (i + 1))}" referrerpolicy="no-referrer" draggable="false">${mh ? `<span class="mh">${nhanMH(a)}</span>` : ''}</div>`).join('')}${hinh.length > 1 ? `<button type="button" class="g-di" data-di="-1" aria-label="Ảnh trước">‹</button><button type="button" class="g-di sau" data-di="1" aria-label="Ảnh sau">›</button><span class="g-so" data-so aria-live="polite">1 / ${hinh.length}</span>` : ''}${hinh.some(h => h[2]) ? '<button type="button" class="g-tin" data-tin-anh aria-expanded="false" aria-controls="anh-tin" aria-label="Chú thích, nguồn ảnh minh họa"></button>' : ''}<button type="button" class="g-dong" data-dong aria-label="Đóng ảnh">✕</button></div>
    ${hinh.some(h => h[2]) ? `<div class="anh-tin" id="anh-tin" data-anh-tin hidden><p class="mh-note">${hinh.some(h => laAnhPho(h[0])) ? 'Ảnh tuyến phố minh họa là ảnh thật chụp ở phố này, không phải ngõ của căn nhà. ' : ''}${hinh.some(h => h[2] && !laAnhPho(h[0])) ? 'Ảnh có chữ “Ảnh minh họa” chỉ để tham khảo, không phải ảnh chụp căn này. ' : ''}${hinh.some(h => /mp-son-tay/.test(h[0])) ? 'Ảnh phố Sơn Tây đã chỉnh sửa từ ảnh của Phan Minh Tuấn, <a href="https://commons.wikimedia.org/wiki/File:Ph%E1%BB%91_S%C6%A1n_T%C3%A2y,_H%C3%A0_N%E1%BB%99i_001.JPG" rel="nofollow noopener" target="_blank">Wikimedia Commons</a>, giấy phép <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi" rel="nofollow noopener" target="_blank">CC BY-SA 4.0</a>. ' : ''} Anh chị liên hệ để xem nhà thực tế.</p>${hinh.map(h => h[2] ? nguonPho(h[0]) : '').filter(Boolean).slice(0, 1).map(n => `<p class="nguon-anh">${n}</p>`).join('')}<button type="button" data-tin-anh aria-label="Đóng chú thích">✕</button></div>` : ''}
    ${hinh.length > 1 ? `<div class="thumbs" data-dai>${hinh.map(([a, nho, mh], i) => `<button type="button" data-src="${esc(a)}"${mh ? ` data-mh="${nhanMH(a)}"` : ''} aria-label="${mh ? nhanMH(a) : 'Ảnh ' + (i + 1)}"><img src="${esc(nho)}" alt="" referrerpolicy="no-referrer" draggable="false"></button>`).join('')}</div>` : ''}
  </div>
  <div class="detail-grid">
    <div>
      <h1>${esc(x.t)}</h1>
      ${nhanGap(x) ? `<p class="loc">${nhanGap(x)}</p>` : ''}
      <div class="price-row"><span class="price big">${giaTxt(x)}</span>${giaM2(x) ? `<span class="ppm">≈ ${giaM2(x)}</span>` : ''}</div>
      <h2>Thông tin chính</h2>
      <table class="facts">${bang.map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join('')}</table>
      <h2>Mô tả</h2>
      <div class="desc">${moTa.map((l, i) => `<p>${esc(i ? (/^-\s*(?:tầng|tum|hầm|trệt|sân thượng)/iu.test(l) ? '- ' : '+ ') + l.replace(/^[\s+•*–-]+/, '') : l)}</p>`).join('')}</div>
      <h2>Vị trí</h2>
      <div class="map"><iframe title="Bản đồ ${esc(x.t)}" referrerpolicy="no-referrer-when-downgrade"
        data-src="https://maps.google.com/maps?q=${encodeURIComponent((x.diaChi || x.d) + ', Hà Nội')}&z=15&output=embed"></iframe></div>
      <p class="note">Vị trí trên bản đồ là khu vực tương đối; địa chỉ chính xác được cung cấp khi hẹn xem nhà.</p>
    </div>
    <aside class="side">
      <div class="side-box">
        ${cfg.hotline ? `<a class="btn btn-primary btn-block" href="${telHref(cfg.hotline)}"><i class="ic-goi" aria-hidden="true"></i>Gọi ${esc(cfg.hotline)}</a>` : ''}
        ${cfg.zalo ? `<a class="btn btn-zalo btn-block" href="${zaloHref(cfg.zalo)}">Nhắn Zalo</a>` : ''}
        ${formLienHe(x.t + ' (' + x.id + ')')}
      </div>
    </aside>
  </div>
  ${lq.length ? `<div class="sec"><div class="sec-head"><h2>Có thể bạn quan tâm</h2></div><div class="grid">${lq.map(y => the(y)).join('')}</div></div>` : ''}
</section>`;
}
// tiêu đề trên Google: "Bán nhà riêng Xuân Thủy, Cầu Giấy 36m² – 13,6 tỷ"
const banGi = x => x.dau ? x.dau : (x.cat === 'chothue' ? 'Cho thuê ' : 'Bán ') + (/^.[A-ZĐ]/.test(x.t) ? x.t : x.t[0].toLowerCase() + x.t.slice(1)) + (x.d && !x.t.includes(x.d) ? ', ' + x.d : '');
const tieuDe = x => { const a = banGi(x), dt = (x.td && x.td.dt) || x.area ? ' ' + so((x.td && x.td.dt) || x.area) + 'm²' : '', g = ' – ' + giaTxt(x), t = a + dt + g; return t.length <= 65 - cfg.name.length - 3 ? t + ' | ' + cfg.name : t.length <= 70 ? t : a + g; };
const moTaTin = x => { const td = x.cat === 'tapthe' && x.td, ts = [x.area && 'diện tích ' + (td && td.dtsd ? 'sử dụng ' : '') + so((td && td.dt) || x.area) + 'm²', x.floors && x.floors + ' tầng', x.front && 'mặt tiền ' + so(x.front) + 'm', x.rooms].filter(Boolean).join(', '), s = [banGi(x) + ', Hà Nội' + (ts ? ': ' + ts : ''), 'Giá ' + giaTxt(x) + (giaM2(x) ? ' (' + giaM2(x) + ')' : ''), x.legal].filter(Boolean).join('. ') + '.', d = ' Xem ảnh, vị trí và hẹn xem nhà.'; return s.length + d.length <= 160 ? s + d : s; };
// ⭐ Bảng hàng mới từ Google (người dùng nhờ làm mượt 26/12): so với các căn đang có, chỉ soạn căn khác dấu. Chạy trong nen.js (luồng ngầm) để màn hình không đứng lúc khách đang vuốt.
// tin này + tin có thể là cùng một nhà (kho có 2 mã): soạn chung để vẫn gộp đúng
function cungNha(items, ds) { const k = g => g.cat + '|' + g.d + '|' + g.area + '|' + g.price, co = {}; ds.forEach(g => { co[k(g)] = co[maNha(g.ma)] = 1; }); return items.filter(g => co[k(g)] || co[maNha(g.ma)]); }
function soanMoi(items, cu, kieu, quan) {   // cu: { mã: dấu đang có }; kieu 'ds' trả thẻ đã vẽ sẵn, 'nc' trả tin cho trang Tìm nhà theo nhu cầu
  const doi = items.filter(g => !(quan && slug(g.d) !== quan) && cu[g.ma] !== bam(g)), ra = doi.length ? tuBang(cungNha(items, doi)) : [];
  return { co: items.map(g => String(g.ma)), doi: doi.map(g => String(g.ma)), gap: items.some(g => coGap(g)),
    ra: kieu === 'nc' ? ra : ra.map(x => ({ id: x.id, h: x.h, quan: slug(x.d), trung: x.trung || [], anh: gonAnh(x), html: cu[x.id] === x.h ? '' : theBang(x).trim() })) };
}
return { phongNgu, ganNhau, soanMoi, cungNha, dsAnh, gonAnh, lopAnh, biaPho, bam, GAP, coGap, theBang, coPho, esc, slug, so, giaTxt, giaM2, url, telHref, zaloHref, co, LOAI, tuBang, maNha, CUNG_NHA, the, formLienHe, thanTin, moTaTin, tieuDe };
}
if (typeof module === 'object' && module && module.exports) { module.exports = taoMau; taoMau.phongNgu = phongNgu; taoMau.taPhong = taPhong; } else g.TAO_MAU = taoMau;
})(typeof window === 'object' ? window : globalThis);
