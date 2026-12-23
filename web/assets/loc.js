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
  const SO1 = { 'một': 1, 'mốt': 1, 'hai': 2, 'ba': 3, 'bốn': 4, 'tư': 4, 'năm': 5, 'lăm': 5, 'sáu': 6, 'bảy': 7, 'bẩy': 7, 'tám': 8, 'chín': 9 }, S1 = 'một|hai|ba|bốn|năm|sáu|bảy|bẩy|tám|chín', S2 = 'mốt|hai|ba|bốn|tư|năm|lăm|sáu|bảy|bẩy|tám|chín';
  const DON_VI = '(?=\\s+(?:phòng|tầng|mét(?!\\p{L})|m(?!\\p{L})|triệu|tỷ|ngủ|vệ sinh|căn|thang máy|mặt (?:thoáng|tiền|phố|ngõ)|thoáng|phút|ô tô|bếp|giường)(?!\\p{L}))';
  const CHU_SO = new RegExp('(?<![\\p{L}\\d]|(?:mỗi|hàng|tầng|phòng|tháng|/)\\s?)(?:(?:(' + S1 + ')\\s+mươi|(mười))(?:\\s+(' + S2 + '))?|(hai|ba|bốn|năm|sáu|bảy|bẩy|tám|chín))' + DON_VI, 'giu');
  const KHOE = /(?<!\p{L})(?:(?:rất|cực|siêu)\s+)?(?:vip|sang xịn|xịn sò|đỉnh cao|đẳng cấp|tuyệt vời|tuyệt đẹp|tuyệt đối|hoàn hảo|siêu phẩm|tuyệt phẩm)(?!\p{L})|(?<!\p{L})(?:cực kỳ|cực kì|siêu(?!\s*thị|\s*xe)|cực(?=\s+(?:đẹp|cao|hiếm|tốt|thoáng|rộng|gần|sang|giá trị|đỉnh)))\s*(?:đỉnh(?!\p{L}))?/giu;
  const HO_TEN = /(?<=[,;.]\s+|(?:gần|ra|phố|đường|chợ|cạnh|và)\s)(phạm|nguyễn|trần|hoàng|đống|tôn|tây|thái|chùa|vũ|đặng)(?=\s\p{Lu}\p{Ll})/gu;
  const TEN_PHO = ['Đống Đa', 'Đường Láng', 'La Thành', 'Thái Hà', 'Thái Thịnh', 'Khâm Thiên', 'Thổ Quan', 'Chùa Bộc', 'Tây Sơn', 'Xã Đàn', 'Tôn Đức Thắng', 'Nguyễn Chí Thanh', 'Hào Nam', 'Ô Chợ Dừa', 'Hoàng Cầu', 'Cầu Giấy', 'Thanh Xuân', 'Nhân Hòa', 'Phạm Ngọc Thạch', 'Hồ Gươm'], RE_PHO = new RegExp('(?<!\\p{L})(?:' + TEN_PHO.join('|') + ')(?!\\p{L})', 'giu');
  const suaPho = (l) => l.replace(RE_PHO, (m) => m === m.toUpperCase() || m === 'đường Láng' ? m : TEN_PHO.find(t => t.toLowerCase() === m.toLowerCase()) || m);
  const nheKhoe = (l) => l.replace(/(?<!\p{L})(?:cực kỳ|cực kì|cực|siêu)\s+(?=(?:đẹp|cao|hiếm|tốt|thoáng|rộng|gần|tiện|thuận tiện|sang|to|lớn|giá trị)(?!\p{L}))/giu, (m) => /^\p{Lu}/u.test(m) ? 'Rất ' : 'rất ').replace(/(rất cao) cấp/giu, 'cao cấp')
    .replace(/kinh doanh\s+(?:cực\s+)?(?:đỉnh cao|đỉnh|vip)(?!\p{L})/giu, (m) => m.slice(0, 10) + ' tốt').replace(/(ở hay kinh doanh đều|dòng tiền) (?:vip|đỉnh)(?: cao)?(?!\p{L})/giu, (m, a) => /đều$/iu.test(a) ? a + ' tốt' : a).replace(/(mặt ngõ|mặt phố) vip nhất phố/giu, '$1').replace(/(?<!\p{L})(phân lô|mặt phố|khu vực) vip(?!\p{L})/giu, '$1').replace(/đẹp tuyệt vời(?: ông mặt trời)?/giu, 'đẹp').replace(/(vị trí|nhà) tuyệt đẹp/giu, '$1 đẹp');
  function chuanChu(chu) {
    return String(chu == null ? '' : chu).split('\n').map((l, i) => {
      l = l.replace(CHU_SO, (m, c, muoi, d, le) => le ? SO1[le.toLowerCase()] : (c ? SO1[c.toLowerCase()] * 10 : 10) + (d ? SO1[d.toLowerCase()] : 0)).replace(HO_TEN, (m) => m.charAt(0).toUpperCase() + m.slice(1)).replace(/(nhà cấp) bốn/giu, '$1 4'); l = suaPho(l); if (i) { l = nheKhoe(l);
        if (/(?<!\p{L})(?:ngay|tại|nằm ở)\s*,/iu.test(l)) { const v = l.split(/\s*,\s+/), co = new Set(), g = v.filter((x, k) => { const n = x.replace(/^\+\s*/, '').replace(/[.\s]+$/, '').toLowerCase(); if (/^(?:nhà\s+)?(?:nằm\s+)?(?:ngay|tại|nằm ở)$/u.test(n) || co.has(n)) return false; co.add(n); return true; }); if (g.length && g.length < v.length) l = (/^\+/.test(l) && !/^\+/.test(g[0]) ? '+ ' : '') + g.join(', ').replace(/([^.])$/, /\.\s*$/.test(l) ? '$1.' : '$1'); } }
      if (!i || !new RegExp(KHOE.source, 'iu').test(l)) return l;
      const d = /^[^\p{L}\d]*/u.exec(l)[0], cham = /\.\s*$/.test(l), ve = l.slice(d.length).replace(/\.\s*$/, '').split(/,\s+/).map(v => { if (!new RegExp(KHOE.source, 'iu').test(v)) return v;
        const n = v.replace(KHOE, ' ').replace(/\s+/g, ' ').trim(); return n.split(' ').length < 3 || /^(?:vị trí|định nghĩa|công năng|dòng tiền|kinh doanh|đầy đủ|căn nhà|ngôi nhà|nhà)\s*\S*$/iu.test(n) || /(?<!\p{L})(?:tại|về|là|và|với|có)$/iu.test(n) || /^định nghĩa/iu.test(n) ? (/nội thất/iu.test(n) ? n : '') : n; }).filter(Boolean);
      if (!ve.length) return null; const s = ve.join(', '); return d + s.charAt(0).toUpperCase() + s.slice(1) + (cham ? '.' : '');
    }).filter(l => l !== null).join('\n');
  }
  const PHU = /(?:chưa|tương lai|sẽ|tiềm năng|không|có thể|chờ|sắp|dự kiến|để|tiện|hợp|đang làm|quy hoạch)[^,.;]{0,24}$/iu, XA = /(?:cách|ra|gần|cạnh|sát|tới|đến|sau|vài|chỉ|\d\s*(?:m|mét|phút))[^,.;]{0,24}$/iu, bangSo = (s) => +String(s).replace(',', '.');
  function diemManh(chu, x) {
    const t = String(chu).replace(/^\+\s*/gm, ''), can = x.cat === 'chungcu' || x.cat === 'tapthe', ra = {}, tim = (k, re, lam, chan) => { if (ra[k]) return; for (const m of t.matchAll(re)) { const tr = t.slice(0, m.index).split('\n').pop(), ca = tr + t.slice(m.index).split('\n')[0]; if (PHU.test(tr) || (chan && chan(tr, ca, m))) continue; const v = lam(m); if (v) { ra[k] = v; return; } } };
    tim('tien', /(?<![\d,.–-])(\d+(?:[,.]\d+)?(?:\s?[–-]\s?\d+(?:[,.]\d+)?)?)\s*(triệu|tr|tỷ)\s*(?:\/|mỗi|một|1)\s*(?:1\s*)?(tháng|năm)/giu, (m) => (/doanh thu/iu.test(m.input.slice(0, m.index).split('\n').pop()) && !/dòng tiền/iu.test(m.input.slice(0, m.index).split('\n').pop()) ? 'doanh thu ' : 'dòng tiền ') + m[1].replace(/\s/g, '') + ' ' + (/^tr/i.test(m[2]) ? 'triệu' : 'tỷ') + '/' + m[3].toLowerCase(), (tr, ca) => /(?:mỗi|1|một|từng)\s+(?:phòng|căn|sàn|tầng)|\/\s*(?:phòng|căn|sàn)|phí|thu nhập|(?<!\p{L})(?:trước (?:đây|cho|kia)|nhu cầu|phù hợp|dự kiến)|^\s*(?:công năng\s*:\s*)?tầng\s*\d+\s*:/iu.test(ca) || !/thuê|dòng tiền|doanh thu|thu/iu.test(ca));
    tim('phong', /(?<![\d,.–-])(\d+)\s*(?:phòng|căn)(?: hộ)? (?:cho thuê |ngủ )?khép kín/giu, m => +m[1] >= 5 && +m[1] < 100 ? m[1] + ' phòng khép kín' : '', (tr) => /(?:mỗi|1|một|từng)\s+(?:tầng|sàn)[^,.;]*$|tầng\s*\d[^,.;]*$/iu.test(tr));
    if (!can) tim('goc', /(?:lô|căn|nhà) góc(?!\p{L})/giu, () => 'lô góc'); else tim('goc', /căn góc(?!\p{L})/giu, () => 'căn góc');
    tim('mat', /(?<!\d)([2-4]) (?:mặt )?thoáng/giu, m => m[1] + ' mặt thoáng');
    if (!can) {
      tim('oto', /ô tô (?:tránh|vào (?:tận )?nhà|đỗ (?:tận )?cửa|đỗ ngày đêm|đỗ trước cửa)/giu, m => { const s = m[0].toLowerCase(); return /tránh/.test(s) ? 'ô tô tránh' : /vào/.test(s) ? 'ô tô vào nhà' : 'ô tô đỗ cửa'; }, (tr, ca, m) => XA.test(tr) || /^\s*(?:cách|gần|\d|chỉ \d|khoảng)/iu.test(ca.slice(tr.length + m[0].length)));
      tim('phodi', /cách (?:mặt )?phố[^,.;\n\d]{0,14}(\d+)\s*(?:m|mét)(?!\p{L}|²)/giu, m => +m[1] <= 200 ? 'cách phố ' + m[1] + ' m' : '');
      tim('phodi', /vài bước(?: chân)?[^,.;\n]{0,10} ra (?:mặt )?phố|cách (?:mặt )?phố (?:chỉ )?vài bước/giu, () => 'vài bước ra phố');
      tim('thang', /thang máy/giu, () => 'có thang máy', (tr) => /(?:ô|chừa|lắp|làm|hố|vị trí|gần)[^,.;]{0,14}$/iu.test(tr));
      tim('ham', /(?:có|1|2) (?:tầng )?hầm(?!\p{L})|tầng hầm/giu, () => 'có tầng hầm'); tim('gara', /gara(?: ô tô)?/giu, () => 'có gara');
      tim('viahe', /vỉa hè(?: rộng| lớn| to)?/giu, m => /rộng|lớn|to/i.test(m[0]) ? 'vỉa hè rộng' : 'có vỉa hè', (tr) => XA.test(tr) || x.type !== 'Mặt phố'); tim('hau', /nở hậu/giu, () => 'nở hậu');
      if (x.front >= 5) ra.mt = 'mặt tiền ' + String(x.front).replace('.', ',') + ' m'; }
    tim('thue', /đang (?:có khách |cho )(?:[^,.;\n]{0,14})?thuê/giu, () => ra.tien ? '' : 'đang cho thuê', (tr) => /tầng\s*\d[^;]*$/iu.test(tr));
    tim('kd', /kinh doanh (?:tốt|sầm uất|đa ngành|mọi mặt hàng|ngày đêm|đỉnh|đông)/giu, () => 'kinh doanh tốt', (tr) => XA.test(tr) || /cách [^,.;]*$/iu.test(tr)); tim('view', /view (hồ|công viên|sông|vườn hoa)/giu, m => 'view ' + m[1].toLowerCase());
    tim('nt', /(?:full|đầy đủ|đủ|toàn bộ|trọn bộ) nội thất|nội thất (?:đầy đủ|đủ|full)/giu, () => 'đủ nội thất'); tim('ongay', /(?:về|vào|dọn vào|dọn về) ở (?:được )?(?:ngay|luôn)|ở được (?:ngay|luôn)/giu, () => 'về ở ngay');
    if (can && x.rooms) ra.rooms = String(x.rooms).replace(/(\d)\s*ngủ/, '$1 phòng ngủ').split(',')[0]; tim('bancong', /ban công rộng|(\d) ban công/giu, m => m[0].toLowerCase());
    if (ra.tien || ra.thue) delete ra.ongay;
    const loai = can ? 'can' : /CCMN|khách sạn/i.test(x.type || '') ? 'toa' : /mặt phố|văn phòng/i.test(x.type || '') ? 'pho' : 'nha';
    const TT = { toa: 'tien phong thang goc oto mat phodi thue mt nt hau', pho: 'goc tien mat mt viahe thang ham kd view thue oto nt hau', nha: 'oto goc phodi mat gara thang mt view tien hau ongay nt kd thue', can: 'goc rooms view mat nt ongay bancong tien' }[loai].split(' ');
    return TT.map(k => ra[k]).filter(Boolean);
  }
  const NHAN_OTO = /^\P{L}*ngõ (?:ô tô|oto)(?:\s*,\s*xe vào nhà thuận tiện)?\s*\.?\s*$/iu, XA_OTO = /(?:ra|cách|gần|sát|mặt|bước|đường|tới|đến|lý thuyết)[^.\n]{0,30}$/iu;
  function laBaGac(nguon) {
    const s = String(nguon || '').normalize('NFC').split('\n').filter((l, i) => !NHAN_OTO.test(l) && !/^\P{L}*(?:bán\s+)?nhà ngõ (?:ô tô|oto)/iu.test(l)).join('\n');
    if (!/(?:3|ba) gác\s+(?:\p{L}+\s+){0,2}(?:đỗ|đậu|tránh|vào|đi)(?!\p{L})|(?<!\p{L})ngõ[^.\n]{0,40}(?:3|ba) gác/iu.test(s)) return false;
    return ![...s.matchAll(/(?:ô tô|oto)\s+(?:\p{L}+\s+){0,1}(?:đỗ|đậu|vào|tránh|dừng)(?!\p{L})|(?<!\p{L})ngõ (?:ô tô|oto)(?!\p{L})/giu)].some(m => !XA_OTO.test(s.slice(Math.max(0, m.index - 45), m.index)));
  }
  function theoNgo(bai, nguon) {
    if (!bai || !/ngõ (?:ô tô|oto)/iu.test(bai) || !laBaGac(nguon || bai)) return bai;
    const H = (m, t) => m === m.toUpperCase() ? t.toUpperCase() : /^\p{Lu}/u.test(m) ? t[0].toUpperCase() + t.slice(1) : t;
    let L = String(bai).normalize('NFC').split('\n').map(l => l.replace(/nhà ngõ (?:ô tô|oto)(?!\p{L})/giu, m => H(m, 'nhà riêng')));
    const coGac = L.some(l => /(?:3|ba) gác/iu.test(l));
    return L.filter(l => !(coGac && NHAN_OTO.test(l))).map(l => l.replace(/ngõ (?:ô tô|oto)(?!\p{L})/giu, (m, i) => XA_OTO.test(l.slice(0, i)) ? m : H(m, 'ngõ xe 3 gác')).replace(/(ngõ xe 3 gác),? (?:xe|ô tô) (?:vào|đỗ|đậu|tránh)[^.,;\n]*/giu, '$1')).join('\n');
  }
  function khuon(bai, x) {
    bai = theoNgo(bai);
    const L = chuanChu(bai).split('\n').map(l => l.trim()).filter(Boolean); if (L.length < 3) return L.length ? dauCong(L.join('\n')) : ''; x = x || {};
    if (/^\+ (?:Diện tích|Giá)/mu.test(L.join('\n')) && /^\+ Giá/mu.test(L.join('\n')) && /^\+ Pháp lý/u.test(L[L.length - 1])) return dauCong(L.join('\n'));
    const boD = (l) => l.replace(/^\+\s*/, ''), iG = L.findIndex((l, i) => i && /(?:^|\.\s+|\+\s)Giá (?:chào|thuê|:|bán)[^\n]*$/u.test(l) && l.length < 220); if (iG < 0 || !/^(?:Bán|Cho thuê|Sang nhượng)/iu.test(L[0])) return dauCong(L.join('\n'));
    const m = /^(.*?)(Giá(?: chào| thuê| bán|:)[^\n]*)$/u.exec(boD(L[iG])), pl = m[1].trim(), gia = m[2].trim(), than = L.filter((l, i) => i && i !== iG).map(boD);
    const iDT = than.findIndex(l => /^diện tích/iu.test(l)), dt = iDT >= 0 ? than.splice(iDT, 1)[0] : '', tang = [], conLai = [], gopSo = (s) => s.replace(/^((?:tầng|t)\s*)(\d+(?:,\s*\d+)+)(?=\s*:)/iu, (m, a, ds) => { const n = ds.split(/,\s*/).map(Number); return n.length > 1 && n.every((v, k) => !k || v === n[k - 1] + 1) ? a + n[0] + '–' + n[n.length - 1] : m; });
    for (const l of than) { const c = /^công năng\s*:\s*((?:tầng|trệt|tum|hầm).*)$/iu.exec(l), n = /^(?:tầng|t)\s*\d/iu.test(l); if (!c) { (n && /^(?:tầng|t)\s*\d+(?:\s*[–-]\s*\d+)?\s*:/iu.test(l) ? tang : conLai).push(l); continue; } c[1].replace(/\.\s*$/, '').split(/;\s*/).forEach(v => tang.push(gopSo(v.charAt(0).toUpperCase() + v.slice(1)) + '.')); }
    const co = diemManh([...conLai, ...tang].join('\n'), x), T0 = L[0].toLowerCase(), chuaCo = co.filter(v => !T0.includes(v)), dau = chuaCo.shift();
    const td = dau && !/ – /.test(L[0]) && (L[0] + dau).length < 95 ? L[0].replace(/[.\s]+$/, '') + ' – ' + dau : L[0]; if (td === L[0] && dau) chuaCo.unshift(dau);
    const tom = chuaCo.slice(0, 4), noi = ' ' + (td + ' ' + tom.join(' ')).toLowerCase() + ' ';
    const giu = conLai.filter(l => !l.replace(/\.\s*$/, '').toLowerCase().split(/,\s+/).every(v => v.split(' ').length <= 3 && noi.includes(v.trim())));
    return dauCong([td, tom.length >= 2 ? tom.join(', ').replace(/^./u, c => c.toUpperCase()) + '.' : '', dt, gia, ...tang, ...giu, ...(tom.length === 1 && !giu.length ? [tom[0].replace(/^./u, c => c.toUpperCase()) + '.'] : []), pl].filter(Boolean).join('\n'));
  }
  function sach(chu) { return boTenKhu(sachGoc(quyUoc(boIcon(chu)))); }
  function sachGoc(chu) {
    const goc = String(chu == null ? '' : chu); if (!goc.trim()) return goc;
    let dau = true, bo = false;
    const ra = goc.split(/\r?\n/).map(l => { if (!l.trim()) return l; const t = sachDong(l.normalize('NFC'), dau); dau = false; if (t === null) bo = true; return t; }).filter(l => l !== null).join('\n');
    return bo ? ra.replace(/\n{3,}/g, '\n\n').trim() : ra;
  }
  const laNoiBo = (dong) => sachDong(String(dong || '').normalize('NFC'), false) === null;
  const api = { sach, boIcon, dauCong, chuanChu, khuon, diemManh, theoNgo, laBaGac, quyUoc, laNoiBo, laTapThe, boTenKhu };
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
  khuon: L.khuon, theoNgo: L.theoNgo, laBaGac: L.laBaGac, chuanChu: L.chuanChu,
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
