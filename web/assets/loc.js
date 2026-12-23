(function (g) {
  const T = '(?<!\\p{L})', S = '(?!\\p{L})';
  const NANG = new RegExp([
    'YCCC\\p{L}*', T + '(?:ký|kí)\\s+phiếu' + S, T + 'phiếu (?:yêu cầu|dẫn khách|xem nhà)', T + 'CCCD' + S, '(?:4|bốn) số cuối', T + 'đầu khách' + S, 'phản hồi của (?:khách|kh)' + S, '(?:mục đích|họ tên) (?:của )?khách(?: mua)?(?=\\s*[,:.]|$)',
    'gửi (?:luôn |ngay |đầy đủ |đủ )*(?:thông tin|tt)(?: khách)?(?: cho)?[^.\\n]{0,30}(?:đảm bảo|quyền lợi|khách|chốt)', 'báo cáo đầy đủ', 'đảm bảo quyền lợi', 'quay video(?: khách)?' + S, 'dẫn xong' + S, 'dẫn khách (?:báo|xong|phải|gửi|qua|trước)', 'khách xem (?:trong|ngoài)',
    T + 'hoa hồng\\s*(?::|\\d|cho|mg|môi giới|đầu)', 'bài viết,? yêu cầu', 'sẵn sàng trên bài viết',
  ].join('|'), 'iu');
  const NHE = new RegExp('^\\P{L}*(?:' + [
    '(?:không )?(?:truyền thông(?: nhà)?)', 'báo cáo (?:thông tin|khách)[^,.]*', 'hái hoa[^,.]*', 'chúc (?:ace|anh em|các bác)[^,.]*', 'khách cọc[^,.]*', 'hỗ trợ chủ rút sổ[^,.]*', 'mua bán nhanh gọn', 'tránh ồn ào', '(?:đã )?(?:sẵn sàng|sẫn sàng|sẵn) (?:giao dịch|bàn giao, yêu cầu)(?: (?:ngay|luôn|nhanh(?: chóng)?))?', 'giao dịch (?:ngay|luôn|hanh thông|nhanh(?: chóng| gọn)?)', '(?:chủ nhà |chủ )?cất két(?: giao dịch)?(?: nhanh(?: chóng)?)?', 'chốt (?:nhà|ngay|nhanh|luôn|deal)[^,.]*', '(?:sớm )?(?:hái|chia) hoa(?: hồng)?', 'sớm chốt[^,.]*',
    '(?:pp|đầu chủ|đc|chuyên viên)\\s+\\p{L}+(?: \\p{L}+)?', 'làm việc tế nhị', 'tế nhị[^,.]*', 'xin c[áả]m ơn', '(?:gia đình|chủ nhà|gia chủ|chủ)(?:\\s+(?!xây|ở|mua|từ|năm|sửa|làm|bán|có|đang|đã)\\p{L}+){1,4},?\\s*(?:sinh\\s+|sn\\s*)?(?:19[3-9]\\d|200\\d)', 'giá vào việc[^,.]*', '(?:chủ )?(?:rất )?mót bán', 'sđcc[^,.]*', '(?:xem chi tiết|link|chi tiết (?:tại|xem))\\s*:?', 'nhiều triệu đô[^,.]*',
  ].join('|') + ')\\P{L}*$', 'iu');
  const LINK = /(?:https?:\/\/|www\.)\S+|(?<![\p{L}\d@.])[a-z\d-]+(?:\.[a-z\d-]+)*\.(?:com|vn|net|app|org|info|me|gl|ly|page|site|shop|io)(?:\/\S*)?(?![\p{L}\d])/giu;
  const SDT = /(?<!\d)(?:\+?84|0)(?:[\s.\-]?\d){8,10}(?!\d)/;
  const hoaDau = (s) => s.replace(/^(\P{L}*)(\p{Ll})/u, (x, a, c) => /\d/.test(a) ? x : a + c.toUpperCase());
  const chuCai = (s) => (s.match(/\p{L}/gu) || []).length;

  function sachDong(l, dau) {
    let t = l, doi = false;
    if (LINK.test(t)) { LINK.lastIndex = 0; t = t.replace(LINK, '').replace(/(?:xem (?:thêm|chi tiết)|chi tiết|link|website|web)\s*(?:tại|ở|bài)?\s*:?\s*$/iu, ''); doi = true; if (!dau && chuCai(t) < 6 && !SDT.test(t)) return null; }
    LINK.lastIndex = 0;
    if (SDT.test(t) && !NANG.test(t)) return doi ? t.trim() : l;
    if (NANG.test(t) && !dau && !/\d\s*(?:tỷ|tỉ)(?!\p{L})/iu.test(t)) return null;
    const m = t.split(/([,;.]+\s+)/), ve = []; for (let i = 0; i < m.length; i += 2) ve.push([m[i], m[i + 1] || '']);
    const giu = []; for (const [v, d] of ve) { if (/\d\s*(?:tỷ|tỉ)(?!\p{L})/iu.test(v) || !(NHE.test(v) || NANG.test(v))) giu.push([v, d]); else if (giu.length && /\./.test(d)) giu[giu.length - 1][1] = d.replace(/^[,;.]+/, '.'); }
    if (giu.length !== ve.length) {
      if (!giu.length) { if (!dau) return null; } else {
        const dauDong = /^[^\p{L}\d]*/u.exec(t)[0], cham = /\.\s*$/.test(t); t = ''; giu.forEach(([v, d], i) => { const x = i ? v : v.replace(/^[^\p{L}\d]+/u, ''); t += (/[.]\s*$/.test(t) ? hoaDau(x) : x) + (i < giu.length - 1 ? d : ''); });
        t = dauDong + t.replace(/[\s,;.]+$/, '') + (cham ? '.' : ''); t = hoaDau(t); doi = true;
      }
    }
    return doi ? t.replace(/[ \t]{2,}/g, ' ').replace(/\s*:?\s*[,.]\s*(?=[,.](?:\s|$))/g, '').replace(/\s+([,.])(?=\s|$)/g, '$1').replace(/:\./g, '.').replace(/\s+$/, '') : l;
  }
  const TT = '(?:tập thể|ktt)', NAM_O = new RegExp('(?:căn hộ|căn|bán|thuộc|nằm|trong|tại|ở)[^.\\n,;]{0,25}' + T + TT + S, 'iu'), KHONG_PHAI = /(?:gần|cạnh|sát|sau|đối diện|sân chơi|sinh hoạt|bể|không phải)[^.\n,;]{0,20}(?:tập thể|ktt)/giu;
  function laTapThe(chu) {
    const t = String(chu || '').normalize('NFC').replace(KHONG_PHAI, ''), d1 = t.split(/\r?\n/).find(l => l.trim()) || '';
    if (new RegExp(T + TT + S, 'iu').test(d1)) return true;
    return !/(?<!\p{L})(?:nhà (?:riêng|mặt|ngõ|phố|cấp|đất)|biệt thự|liền kề|đất|toà văn phòng|tòa văn phòng|ccmn|khách sạn)(?!\p{L})/iu.test(d1) && NAM_O.test(t);
  }
  const DAU_KHU = '(?:(?:[Kk]hu(?: nhà)?|KHU(?: NHÀ)?|[Dd]ãy(?: nhà)?|DÃY(?: NHÀ)?|[Tt](?:òa|oà)(?: nhà)?|T(?:ÒA|OÀ)(?: NHÀ)?|[Nn]hà|NHÀ|[Ll]ô|LÔ|[Bb]lock|BLOCK|[Đđ]ơn nguyên|ĐƠN NGUYÊN|[Ss]ố|SỐ)\\s+)';
  const MA = '(?!(?:M[23]|QL\\d|VĐ\\d|DT\\d|MT\\d|PN\\d|VS\\d|WC\\d|TL\\d))[A-ZĐ]{1,2}\\d{1,3}[A-Za-z]?', CUOI = '(?![\\p{L}\\d²³])', TRUOC = '(?<![\\p{L}\\d.,/])';
  const QUAN = 'Ba Đình|Cầu Giấy|Đống Đa|Hai Bà Trưng|Hoàn Kiếm|Thanh Xuân|Hoàng Mai|Long Biên|Hà Đông|Tây Hồ|Nam Từ Liêm|Bắc Từ Liêm|Hà Nội', QUAN_RE = QUAN + '|' + QUAN.toUpperCase();
  const KHU_RE = [
    [new RegExp(TRUOC + DAU_KHU + '+(?:' + MA + '|[A-ZĐ](?:\\d{1,3})?|\\d{1,3}[A-Z]?)' + CUOI + '(?!\\s*(?:tầng|TẦNG|phòng|PHÒNG|m²|m2|M²|M2|mặt|MẶT|ngủ|NGỦ|[.,]\\d))', 'gu'), ''],
    [new RegExp(TRUOC + '(?!T\\d)' + MA + CUOI, 'gu'), ''],
    [new RegExp(TRUOC + 'T\\d{1,2}[A-Z]?' + CUOI + '(?=\\s*(?:[-–—,.]|$|(?:[Pp]hố|PHỐ|[Nn]gõ|NGÕ|[Đđ]ường|ĐƯỜNG|\\p{Lu}\\p{L})))', 'gmu'), ''],
    [new RegExp('((?:[Kk]hu|KHU)\\s+(?:[Tt]ập thể|TẬP THỂ|[Tt]ập Thể)|KTT)(?:\\s+(?!(?:' + QUAN_RE + ')' + S + ')(?:của\\s+)?(?:\\p{Lu}[\\p{L}\\d]*))+', 'gu'), '$1'],
    [/((?:tập thể|ktt))\s+(?:của\s+)?(?:đại học|học viện|trường|cục|bộ|viện|bệnh viện|nhà máy|xí nghiệp|công ty|tổng công ty|quân đội|công an|sở|ban|liên đoàn)(?![\p{L}])(?:\s+(?!(?:phố|đường|ngõ|quận|phường|diện|giá|có|với|gồm|rộng|ở|tại|nằm|gần|và)(?!\p{L}))[\p{L}\d]+){0,5}/giu, '$1'],
  ];
  function boTenKhu(chu, ep) {
    const goc = String(chu == null ? '' : chu); if (!ep && !laTapThe(goc)) return goc;
    let dau = true;
    return goc.split(/\r?\n/).map(l0 => { if (!l0.trim()) return l0; const l = l0.normalize('NFC'), la1 = dau; dau = false; if (SDT.test(l)) return l0;
      let t = l; for (const [re, r] of KHU_RE) t = t.replace(re, r); if (t === l) return l0;
      t = t.replace(/\(\s*\)/g, '').replace(/[ \t]{2,}/g, ' ').replace(/\s+(?:nằm |ngay |vị trí )?(?:tại|ở|thuộc|trong|TẠI|Ở|THUỘC)(?=\s*(?:[,.;]|$))/gu, '').replace(/([–—-])\s*(?:[–—,-]\s*)+/g, '$1 ').replace(/,\s*(?:[,–—-]\s*)+/g, ', ').replace(/\s+([,.;])/g, '$1').replace(/((?:BÁN|Bán)(?: GẤP| NHANH)?)\s*[–—,-]\s*/u, '$1 ').replace(/\s*[–—,-]\s*(?=\.?\s*$)/u, '').trim();
      t = t.replace(/^([^\p{L}\d]*?)[,–—-]\s*/u, '$1'); if (!la1 && chuCai(t) < 8) return null; return hoaDau(t);
    }).filter(l => l !== null).join('\n');
  }
  const QH = /qu[iy]\s+hoạch|(?<!\p{L})QH(?!\p{L})/iu, SO_NH = /sổ[^,.;\n]{0,40}(?:ngân hàng|(?<!\p{L})bank)|(?:ngân hàng|bank)(?![^,.;\n]{0,25}(?:hỗ trợ|cho vay))[^,.;\n]{0,25}(?<!\p{L})(?:sổ|nợ|vay)(?!\p{L})|(?:nợ|đang vay|còn vay)\s+(?:tiền\s+|của\s+)?(?:ngân hàng|bank)|(?:cất|gửi|nằm)\s+(?:ở |trong |tại )?(?:ngân hàng|bank)|dư nợ|thế chấp|giải chấp|tất toán|rút sổ/iu;
  const MAY = '(?<![\\p{L}\\d.,])(?:\\d{1,2}|hai|ba|bốn|một)\\s+', MAY_SO = new RegExp(MAY + 'sổ' + S, 'iu'), MAY_CHU = new RegExp(MAY + 'chủ' + S + '(?!\\s+(?:đề|ở|đầu tư|xây))', 'iu'), PL_SO = /(?<!\p{L})sổ\s+(?:đỏ|hồng)(?!\p{L})/iu;
  const hoaTheo = (mau, t) => mau === mau.toUpperCase() ? t.toUpperCase() : t;
  function quyUocDong(l, dau) {
    if (!(QH.test(l) || SO_NH.test(l) || MAY_SO.test(l)) || SDT.test(l)) return l;
    let t = l;
    if (/metro|đường sắt|vành đai|(?<!\p{L})cầu \p{Lu}/iu.test(t)) t = t.replace(/\s*,?\s*theo (?:bản )?qu[iy] hoạch(?: đang lấy ý kiến)?/giu, (m) => /dự kiến|khởi công|thi công/iu.test(l) ? '' : hoaTheo(m, ' dự kiến'));
    if (MAY_SO.test(t)) { const mot = MAY_CHU.test(t);
      t = t.replace(new RegExp(MAY + '(sổ\\s+(?:đỏ|hồng))' + S, 'giu'), '$1').replace(new RegExp('\\s*(?:[,;+&]|và|-|–)?\\s*(?:cùng |chung )?' + MAY + 'chủ' + S + '(?!\\s+(?:đề|ở|đầu tư|xây))', 'giu'), '');
      t = PL_SO.test(t) ? t.replace(new RegExp('\\s*[,;+&-]?\\s*(?:có )?' + MAY + 'sổ' + S, 'giu'), '') : t.replace(new RegExp(MAY + '(sổ)' + S + '(?:\\s+riêng(?: biệt)?(?!\\p{L}))?', 'iu'), (m, a) => hoaTheo(a, 'sổ đầy đủ'));
      if (mot && !/chính chủ/iu.test(t)) t = t.replace(/sổ\s+(?:đỏ|hồng)(?!\p{L})|sổ đầy đủ/iu, (m) => /đầy/iu.test(m) ? hoaTheo(m, 'sổ chính chủ') : m + hoaTheo(m, ' chính chủ')); t = hoaDau(t); }
    if (QH.test(t) || SO_NH.test(t)) {
      t = t.replace(/nói không với[^.\n]*/giu, '');
      const m = t.split(/(\s*[,;.]+\s+|\s+[-–—|]\s+)/), ve = []; for (let i = 0; i < m.length; i += 2) ve.push([m[i], m[i + 1] || '']);
      const CO_GIA = /\d\s*(?:tỷ|tỉ)(?!\p{L})/iu, giu = []; for (const x of ve) { const v = x[0]; if (v.trim() && (!(QH.test(v) || SO_NH.test(v)) || (CO_GIA.test(v) && /giá|bán/iu.test(v) && !/nợ|vay/iu.test(v)))) giu.push(x); else if (giu.length && /\./.test(x[1])) giu[giu.length - 1][1] = x[1]; }
      if (!giu.length) return dau ? t.replace(/(?:không |ko )?(?:dính |lo |vướng )?qu[iy] hoạch/giu, '').replace(/\s{2,}/g, ' ').trim() : null;
      const dd = /^[^\p{L}\d]*/u.exec(t)[0], cham = /\.\s*$/.test(l); t = giu.map(([v, d], i) => (i ? v : v.replace(/^[^\p{L}\d]+/u, '')) + (i < giu.length - 1 ? d : '')).join(''); t = dd + t.replace(/[\s,;.–-]+$/, '') + (cham ? '.' : ''); t = hoaDau(t);
    }
    if (!dau && chuCai(t) < 4) return null; return t.replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.])(?=\s|$)/g, '$1');
  }
  function quyUoc(chu) { const goc = String(chu == null ? '' : chu); if (!/qu[iy]\s+hoạch|QH|sổ|ngân hàng|bank|nợ|thế chấp|giải chấp/iu.test(goc.normalize('NFC'))) return goc; let dau = true; return goc.split(/\r?\n/).map(l => { if (!l.trim()) return l; const n = l.normalize('NFC'), t = quyUocDong(n, dau); dau = false; return t === n ? l : t; }).filter(l => l !== null).join('\n'); }
  const ICON = /(?:(?![©®™])\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u2190-\u21FF\u25A0-\u27BF\u2B00-\u2BFF]|[\uFE0E\uFE0F\u200D\u20E3])+/gu;
  function boIcon(chu) {
    const goc = String(chu == null ? '' : chu); if (goc.search(ICON) < 0) return goc;
    return goc.split('\n').map(l => { if (l.search(ICON) < 0) return l;
      const t = l.replace(/(\d)\uFE0F?\u20E3/gu, '$1').replace(ICON, ' ').replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.;:!?)])/g, '$1').trim(); return /[\p{L}\d]/u.test(t) ? t : null; }).filter(l => l !== null).join('\n');
  }
  function dauCong(chu) {
    let dau = true; return String(chu == null ? '' : chu).split('\n').map(l => { if (!l.trim()) return l; if (dau) { dau = false; return l.replace(/^\s*\+\s*/, ''); } if (SDT.test(l)) return l;
      const t = l.replace(/^[\s\-–—•*+·]+/u, '').trimEnd(); return t ? '+ ' + t : null; }).filter(l => l !== null).join('\n');
  }
  function sach(chu) { return boTenKhu(sachGoc(quyUoc(boIcon(chu)))); }
  function sachGoc(chu) {
    const goc = String(chu == null ? '' : chu); if (!goc.trim()) return goc;
    let dau = true, bo = false;
    const ra = goc.split(/\r?\n/).map(l => { if (!l.trim()) return l; const t = sachDong(l.normalize('NFC'), dau); dau = false; if (t === null) bo = true; return t; }).filter(l => l !== null).join('\n');
    return bo ? ra.replace(/\n{3,}/g, '\n\n').trim() : ra;
  }
  const laNoiBo = (dong) => sachDong(String(dong || '').normalize('NFC'), false) === null;
  const api = { sach, boIcon, dauCong, quyUoc, laNoiBo, laTapThe, boTenKhu };
  if (typeof module === 'object' && module.exports) module.exports = api; else g.LocBai = api;
})(typeof window === 'object' ? window : this);
(() => {
'use strict';
const L = window.LocBai;
const DC_RE = /(?<!\p{L})(?:(?:ngõ|ngách|hẻm|kiệt)\s+(?:số\s+)?\d+(?![\d.,]*\s*(?:gác|m|mét|ô tô|oto|xe|mặt|thoáng|tầng)(?!\p{L}))|số(?:\s+nhà)?\s+\d+(?!\s*(?:tầng|phòng|m|mét)(?!\p{L}))|(?:phòng|căn)\s+(?:số\s+)?[A-Z]?\d{3,}|nhà\s+\d{2,}(?!\d|[.,]?\d*\s*(?:cm|m|mét|tầng|phòng|tỷ|năm)(?!\p{L})))/iu;
const MAU_THUA = /^(?:thiết kế(?: chi tiết| nhà)?|thiết kê|mô tả chi tiết|thông tin (?:sản phẩm|căn hộ|căn nhà)|thông số(?: vàng| nổi bật)?|điểm nổi bật|ưu điểm(?: nổi bật)?|cụ thể công năng|công năng|kết cấu(?: nhà)?|trong nhà|trên sổ|vị trí|tiện ích)$/iu;
const boMau = (l) => { const d = /^[^\p{L}\d]*/u.exec(l)[0], cham = /\.\s*$/.test(l), v = l.slice(d.length).replace(/\.\s*$/, '').split(/,\s+/), g = v.filter(x => !MAU_THUA.test(x.trim())); return g.length === v.length ? l : g.length ? d + g[0].charAt(0).toUpperCase() + g.join(', ').slice(1) + (cham ? '.' : '') : null; };
const suaGo = (t) => String(t || '').normalize('NFC').replace(/(?<![\d.,])\d{3,}(?=mặt(?!\p{L}))/giu, '').replace(/(?<!\p{L})(ngõ)\s+(?:3|ba)\s+gác/giu, '$1 xe 3 gác').replace(/^\P{L}*(?:gia đình|chủ nhà|gia chủ|chủ)\s+\p{Lu}[^\n]{0,40}(?:19[3-9]\d|200\d)\.?[ \t]*(?:\n|$)/gimu, '').replace(/\n{3,}/g, '\n\n');
const TANG = /,?\s*(?:ở\s*)?(?<!\p{L})(?:tầng|lầu)\s*(?:số\s*)?(?:\d+(?:\s*\/\s*\d+)?|thấp|trung|cao|đẹp)(?![\p{L}\d])/giu;
const lap = s => { let t; do { t = s; s = s.replace(/(^|[^\p{L}\p{N}])((?:[\p{L}\p{N}]+[ \t]+){0,2}[\p{L}\p{N}]+)[ \t]+\2(?![\p{L}\p{N}])/giu, '$1$2'); } while (s !== t); return s; };
const hoa = s => s.replace(/^([^\p{L}\d]*)(\p{Ll})/u, (_, a, c) => a + c.toUpperCase());
window.LOC_TIN = {
  ten(t, cat) {
    t = lap(String(t || '').normalize('NFC').trim());
    if (cat === 'tapthe') { t = L.boTenKhu(t, true).replace(/^(?:căn hộ\s+)?tập thể\s*/iu, '').trim(); return ('Tập thể ' + t).trim(); }
    if (cat === 'chungcu') { const r = t.replace(/^(?:căn hộ|chung cư)\s*/iu, '').replace(/\s*chung cư\s+\d*\s*/iu, ' ').trim(); return r ? 'Căn hộ ' + r : 'Căn hộ chung cư'; }
    return t;
  },
  bai(s, cat) {
    const canHo = cat === 'chungcu' || cat === 'tapthe'; s = suaGo(String(s || '').replace(/\[object Object\]/g, ''));
    s = s.split(/\r?\n/).map((l, i) => DC_RE.test(l) ? (i ? null : l.replace(DC_RE, '')) : l).filter(l => l !== null).join('\n');
    if (cat === 'tapthe') s = L.boTenKhu(s, true);
    s = s.replace(/^Pháp lý: Sổ[^\n]*$/gmu, m => m.replace(/sẵn sàng giao dịch/u, 'ssgdx'));
    s = L.sach(s).replace(/^(Pháp lý:[^\n]*)$/gmu, m => m.replace(/,\s*[^,.\n]*(?:cất két|giao dịch)[^,.\n]*(?=[,.])/giu, '')).split('\n').map(l => l.replace('ssgdx', 'sẵn sàng giao dịch')).map((l, i) => i && l.trim() ? boMau(l) : l).filter(l => l !== null);
    return s.map(l => hoa(lap(canHo ? l.replace(TANG, '') : l).replace(/\s+([,.])/g, '$1').replace(/^(\+\s*)[,.]\s*/, '$1'))).filter(l => !/^[+\s.,]+$/.test(l) || !l.trim()).join('\n').trim();
  }
};
})();
