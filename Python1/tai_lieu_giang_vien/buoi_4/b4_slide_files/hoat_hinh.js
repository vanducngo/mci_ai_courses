/* Hoạt hình riêng của Buổi 4 Python LV1 (while, hàm, phạm vi biến, luồng xử lý). Khung dùng chung: _chung/slide_engine/hoat_hinh.js
   Bộ hàm vẽ (maCode, ketQua, o...) chép từ Buổi 3. Mỗi hoạt hình vẽ ô code bên trái, vạch vàng chỉ dòng đang chạy.
   Code trong đây phải trùng ô tương ứng của notebook b4_thuchanh_trenlop_giangvien.ipynb. */
HOAT_HINH(({ tao, g, chu, hop, dat, tinh, VANG, XANH, DO, LUC }) => {
  const MONO = 'Consolas,ui-monospace,monospace';
  const CAM = '#e8890c';
  const MAU = { k: '#c586c0', f: '#dcdcaa', s: '#ce9178', n: '#b5cea8', c: '#6a9955', v: '#9cdcfe', o: '#d4d4d4' };
  const KW = new Set(['for', 'in', 'if', 'elif', 'else', 'while', 'break', 'continue', 'not', 'and', 'or', 'True', 'False', 'None', 'del', 'pass', 'def', 'return']);
  const FN = new Set(['print', 'len', 'sum', 'max', 'min', 'sorted', 'range', 'set', 'list', 'dict', 'int', 'float', 'str', 'round']);

  function toMau(t, dong) {
    const re = /(#.*$)|(f?"[^"]*"|'[^']*')|(\d[\d_.]*)|([A-Za-z_\u00C0-\u1EF9][\w\u00C0-\u1EF9]*)|(\s+)|(.)/gu;
    let m;
    while ((m = re.exec(dong))) {
      const [x, c, s, n, w] = m;
      const loai = c ? 'c' : s ? 's' : n ? 'n' : w ? (KW.has(w) ? 'k' : FN.has(w) ? 'f' : 'v') : 'o';
      tao('tspan', { text: x, style: `fill:${MAU[loai]}` }, t);
    }
  }

  /* Ô code tối. Một dòng có thể là mảng các biến thể (chọn bằng chon). sang(i): vạch vàng; phu(i): vạch mờ thứ hai */
  function maCode(cha, x, y, w, dong, fs = 26) {
    const lh = Math.round(fs * 1.5), pad = 18, h = dong.length * lh + pad * 2;
    tao('rect', { x, y, width: w, height: h, rx: 14, style: 'fill:#1e1f26;stroke:none' }, cha);
    const vach2 = tao('rect', { x: x + 6, y: y + pad, width: w - 12, height: lh, rx: 6, style: 'fill:#ffffff12;stroke:#ffd43b77;stroke-width:2;stroke-dasharray:6 6;opacity:0' }, cha);
    const vach = tao('rect', { x: x + 6, y: y + pad, width: w - 12, height: lh, rx: 6, style: 'fill:#ffd43b30;stroke:#ffd43b;stroke-width:2;opacity:0' }, cha);
    const bt = dong.map((d, i) => (Array.isArray(d) ? d : [d]).map((s, k) => {
      const t = tao('text', { x: x + 22, y: y + pad + lh * i + lh * .72, 'font-size': fs, style: `font-family:${MONO};white-space:pre` }, cha);
      toMau(t, s);
      if (k) t.style.opacity = 0;
      return t;
    }));
    return {
      h, lh, y0: y + pad,
      sang(i, tre = 0) { dat(vach, { y: Math.max(i, 0) * lh, o: i < 0 ? 0 : 1, tre }); },
      phu(i, tre = 0) { dat(vach2, { y: Math.max(i, 0) * lh, o: i < 0 ? 0 : 1, tre }); },
      chon(i, k, tre = 0) { bt[i].forEach((t, j) => dat(t, { o: j === k ? 1 : 0, tre })); },
      giua(i) { return y + pad + lh * i + lh / 2; },
    };
  }

  /* Khung kết quả. hien(n): hiện n dòng đầu. Dòng bắt đầu bằng "!" tô đỏ (báo lỗi) */
  function ketQua(cha, x, y, w, dong, fs = 24, nhan = 'Kết quả') {
    const lh = Math.round(fs * 1.45);
    tao('rect', { x, y, width: w, height: dong.length * lh + 64, rx: 14, style: 'fill:#15161c;stroke:#ffffff22;stroke-width:2' }, cha);
    chu(cha, x + 20, y + 30, nhan.toUpperCase(), { 'text-anchor': 'start', 'font-size': 17, 'letter-spacing': 3, style: 'fill:#9aa1b5;font-weight:600' });
    const ts = dong.map((s, i) => {
      const loi = s.startsWith('!');
      const t = chu(cha, x + 20, y + 52 + lh * i + lh * .7, loi ? s.slice(1) : s, { 'text-anchor': 'start', 'font-size': fs, style: `fill:${loi ? '#ff7b72' : '#e6e6e6'};font-family:${MONO};white-space:pre` });
      t.style.opacity = 0;
      return t;
    });
    return (n, tre = 0) => ts.forEach((t, i) => dat(t, { o: i < n ? 1 : 0, tre: i === n - 1 ? tre : 0 }));
  }

  function nhieu(cha, x, y, ds, a = {}) {
    const ts = ds.map(s => {
      const t = Array.isArray(s) ? khoi(cha, x, y, s, a) : chu(cha, x, y, s, a);
      t.style.opacity = 0;
      return t;
    });
    return (k, tre = 0) => ts.forEach((t, i) => dat(t, { o: i === k ? 1 : 0, tre }));
  }
  function khoi(cha, x, y, dong, a = {}) {
    const t = chu(cha, x, y, '', a);
    dong.forEach((d, i) => {
      const sp = tao('tspan', { x, dy: i ? '1.4em' : 0 }, t);
      sp.innerHTML = d;
    });
    return t;
  }

  /* Hộp có chữ, tâm ở (0,0), di chuyển bằng dat. vien: lớp tô sáng */
  function o(cha, w, h, t, { mau = 'var(--mo)', fs = 30, mono = false, nen = 'var(--the)', dam = 700 } = {}) {
    const n = g(cha);
    tao('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, style: `fill:${nen};stroke:${mau};stroke-width:3` }, n);
    n.vien = tao('rect', { x: -w / 2 - 4, y: -h / 2 - 4, width: w + 8, height: h + 8, rx: 14, style: `fill:#ffd43b38;stroke:${VANG};stroke-width:5;opacity:0` }, n);
    n.chu = chu(n, 0, fs * .36, t, { 'font-size': fs, style: `fill:var(--chu);font-weight:${dam};${mono ? 'font-family:' + MONO : ''}` });
    return n;
  }
  // con chip giá trị (số, chuỗi) để bay qua lại
  const chip = (cha, t, mau = VANG, w = 0) => o(cha, w || Math.max(90, String(t).length * 18 + 36), 58, t, { mau, fs: 28, mono: true });
  function chiTo(cha, ten, mau = '#d6338a') {
    const n = g(cha);
    chu(n, 0, -40, ten, { 'font-size': 30, style: `fill:${mau};font-weight:800;font-family:${MONO}` });
    tao('path', { d: 'M-14 -28 L14 -28 L0 -6 Z', style: `fill:${mau}` }, n);
    return n;
  }
  const muiTen = (cha, d, a = {}) => tao('path', { d, style: 'fill:none;stroke:var(--mo);stroke-width:4;stroke-linecap:round;stroke-linejoin:round', 'marker-end': `url(#${(cha.ownerSVGElement || cha).dataset.mt})`, ...a }, cha);
  function dauMui(svg) {
    const goc = svg.ownerSVGElement || svg;      // mỗi svg một đầu mũi tên riêng: marker ở slide đang ẩn không được vẽ
    if (goc.dataset.mt) return;
    const id = goc.dataset.mt = 'mt-b4-' + document.querySelectorAll('marker').length;
    const defs = tao('defs', {}, goc);
    const m = tao('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
    tao('path', { d: 'M0 0 L10 5 L0 10 z', style: 'fill:var(--mo)' }, m);
  }
  const mo = (e, hien, tre = 0) => dat(e, { o: hien ? 1 : 0, tre });
  const CHU = (fs, them = '') => ({ 'font-size': fs, style: `fill:var(--chu);${them}` });
  const TRAI = (fs, them = '') => ({ 'text-anchor': 'start', 'font-size': fs, style: `fill:var(--chu);font-weight:600;${them}` });
  const T = (mau, s) => `<tspan style="fill:${mau};font-weight:800">${s}</tspan>`;
  const M = s => `<tspan style="font-family:${MONO};font-weight:800">${s}</tspan>`;

  /* Vùng "ngoài hàm" (nét liền) và "phòng" của hàm (nét đứt, bật tắt cả nhóm) */
  function vung(cha, x, y, w, h, ten) {
    tao('rect', { x, y, width: w, height: h, rx: 18, style: 'fill:none;stroke:var(--mo);stroke-width:2' }, cha);
    chu(cha, x + 20, y + 34, ten, { 'text-anchor': 'start', 'font-size': 20, 'letter-spacing': 2, style: 'fill:var(--mo);font-weight:700' });
  }
  function phong(cha, x, y, w, h, ten, mau = XANH) {
    const n = g(cha);
    tao('rect', { x, y, width: w, height: h, rx: 18, style: `fill:${mau}14;stroke:${mau};stroke-width:3;stroke-dasharray:12 8` }, n);
    chu(n, x + 20, y + 36, ten, { 'text-anchor': 'start', 'font-size': 24, style: `fill:${mau};font-weight:800` });
    return n;
  }
  /* Biến: tên bên trái, hộp giá trị. gan(v) đổi chữ trong hộp */
  function bien(cha, ten, x, y, { w = 200, mau = VANG } = {}) {
    const n = g(cha);
    chu(n, x - w / 2 - 16, y + 10, ten, { 'text-anchor': 'end', 'font-size': 28, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
    tao('rect', { x: x - w / 2, y: y - 30, width: w, height: 60, rx: 10, style: `fill:var(--the);stroke:${mau};stroke-width:3` }, n);
    const t = chu(n, x, y + 10, '', { 'font-size': 28, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
    n.gan = v => { t.textContent = v; };
    return n;
  }

  /* Nấc 0 để trống cho đề bài (HTML data-until="1"), hoạt hình bắt đầu từ nấc 1: học viên tự làm trước khi thấy code */
  const sauDe = ve => svg => {
    const lop = g(svg), chay = ve(lop);
    return st => { mo(lop, st >= 1); chay(Math.max(st - 1, 0)); };
  };

  return {
    /* ===== while: hỏi, làm, hỏi lại (cell 2) ===== */
    'while': sauDe(svg => {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 800, [
        'muc_tieu = 20',
        'moi_thang = 3',
        'da_co = 0',
        'so_thang = 0',
        'while da_co < muc_tieu:',
        '    da_co += moi_thang',
        '    so_thang += 1',
        '    print(f"Tháng {so_thang}: có {da_co} triệu")',
        'print(f"Sau {so_thang} tháng có {da_co} triệu")',
      ], 24);
      const kq = ketQua(svg, 0, C.h + 30, 800, [1, 2, 3, 4, 5, 6, 7].map(k => `Tháng ${k}: có ${3 * k} triệu`).concat('Sau 7 tháng có 21 triệu'), 22);
      const CX = 1180;
      const dk = o(svg, 440, 96, 'da_co < 20 ?', { mau: VANG, fs: 38, mono: true }); dat(dk, { x: CX, y: 60 });
      const than = o(svg, 440, 150, '', { mau: XANH }); dat(than, { x: CX, y: 300 });
      khoi(svg, CX, 268, ['da_co += 3', 'so_thang += 1', 'print(...)'], { 'font-size': 28, style: `fill:var(--chu);font-weight:700;font-family:${MONO}` });
      muiTen(svg, `M${CX} 112 V218`);
      muiTen(svg, `M${CX - 225} 300 H${CX - 290} V60 H${CX - 232}`);
      chu(svg, CX - 330, 190, 'hỏi lại', { 'font-size': 24, style: 'fill:var(--mo);font-weight:600', transform: `rotate(-90 ${CX - 320} 190)` });
      chu(svg, CX + 40, 175, 'True', { 'font-size': 26, style: `fill:${LUC};font-weight:800` });
      muiTen(svg, `M${CX + 225} 60 H${CX + 300}`);
      chu(svg, CX + 262, 40, 'False', { 'font-size': 26, style: `fill:${DO};font-weight:800` });
      const thoat = o(svg, 150, 80, 'dừng', { mau: DO, fs: 30 }); dat(thoat, { x: CX + 385, y: 60 });
      const hoi = nhieu(svg, CX, 470, ['', ...[0, 1, 2, 3, 4, 5, 6].map(k => `${3 * k} < 20 → True: làm tiếp`), '21 < 20 → False: thoát'], { 'font-size': 34, style: 'font-weight:800' });
      svg.querySelectorAll('text').forEach(t => { if (/→ True/.test(t.textContent)) t.style.fill = LUC; if (/→ False/.test(t.textContent)) t.style.fill = DO; });
      const so = nhieu(svg, CX, 560, [0, 1, 2, 3, 4, 5, 6, 7, 7].map(k => `vòng ${k}:  da_co = ${3 * k},  so_thang = ${k}`), { 'font-size': 30, style: `fill:var(--chu);font-weight:700;font-family:${MONO}` });
      const OX = 1560, DAY = 720, K = 18, OW = 120;
      tao('rect', { x: OX, y: DAY - 24 * K, width: OW, height: 24 * K, rx: 10, style: 'fill:none;stroke:var(--mo);stroke-width:3' }, svg);
      const khoiT = [1, 2, 3, 4, 5, 6, 7].map(k => {
        const r = tao('rect', { x: OX + 6, y: DAY - 3 * k * K + 2, width: OW - 12, height: 3 * K - 4, rx: 6, style: `fill:${k === 7 ? LUC : XANH}` }, svg);
        const t = chu(svg, OX + OW + 12, DAY - 3 * k * K + 33, 3 * k, { 'text-anchor': 'start', 'font-size': 22, style: `fill:var(--mo);font-family:${MONO}` });
        return [r, t];
      });
      tao('path', { d: `M${OX - 30} ${DAY - 20 * K} H${OX + OW + 50}`, style: `stroke:${DO};stroke-width:4;stroke-dasharray:10 7` }, svg);
      chu(svg, OX - 14, DAY - 20 * K + 42, 'mục tiêu 20', { 'text-anchor': 'end', 'font-size': 24, style: `fill:${DO};font-weight:800` });
      chu(svg, OX + OW / 2, DAY + 40, 'da_co', { 'font-size': 26, style: `fill:var(--mo);font-weight:800;font-family:${MONO}` });
      return st => {
        const dangLap = st >= 1 && st <= 7;
        C.sang(st === 0 ? 2 : dangLap ? 7 : 8); C.phu(st >= 1 ? 4 : -1);
        kq(st >= 8 ? 8 : st, 600); hoi(st); so(st, dangLap ? 500 : 0);
        mo(dk.vien, st >= 1); mo(than.vien, dangLap, 300); mo(thoat.vien, st >= 8, 300);
        khoiT.forEach(([r, t], k) => { dat(r, { o: st > k ? 1 : 0, tre: st - 1 === k ? 500 : 0 }); dat(t, { o: st > k ? 1 : 0, tre: st - 1 === k ? 500 : 0 }); });
      };
    }),

    /* ===== break và continue (cell 5) ===== */
    'break-continue'(svg) {
      const C = maCode(svg, 0, 0, 780, [
        'don = [120, -1, 300, 0, 500]',
        'for gia_tri in don:',
        '    if gia_tri == -1:',
        '        continue          # đơn lỗi: bỏ qua',
        '    if gia_tri == 0:',
        '        print("Gặp 0: kết thúc ca")',
        '        break             # thoát hẳn',
        '    print("Xử lý đơn", gia_tri)',
      ], 25);
      const kq = ketQua(svg, 0, C.h + 30, 780, ['Xử lý đơn 120', 'Xử lý đơn 300', 'Gặp 0: kết thúc ca'], 28);
      const v = [120, -1, 300, 0, 500], B = 150, Y = 120, cx = i => 945 + i * 172;
      const hops = v.map((x, i) => { const n = o(svg, B, 96, x, { mau: XANH, fs: 38, mono: true }); dat(n, { x: cx(i), y: Y }); return n; });
      const tro = chiTo(svg, 'gia_tri');
      const nhan = [['✓ xử lý', LUC], ['↷ continue', CAM], ['✓ xử lý', LUC], ['■ break', DO], ['không xét', 'var(--mo)']];
      const tags = nhan.map(([t, m], i) => chu(svg, cx(i), Y + 100, t, { 'font-size': 28, style: `fill:${m};font-weight:800` }));
      const gt = nhieu(svg, 1290, 400, [
        ['Duyệt lần lượt từng đơn'],
        ['120: không phải -1, không phải 0', '→ chạy tới print: xử lý'],
        ['-1: gặp ' + T(CAM, 'continue'), '→ bỏ phần còn lại của vòng này,', 'sang đơn tiếp theo'],
        ['300: xử lý bình thường'],
        ['0: gặp ' + T(DO, 'break'), '→ thoát hẳn vòng lặp,', 'đơn 500 không được xét'],
      ], { 'font-size': 34, style: 'fill:var(--chu);font-weight:700' });
      const dongIn = [-1, 7, 3, 7, 6];
      return st => {
        C.sang(dongIn[st]); C.phu(st >= 1 ? 1 : -1);
        kq([0, 1, 1, 2, 3][st], 500); gt(st);
        dat(tro, { x: cx(Math.max(st - 1, 0)), y: Y - 50, o: st >= 1 ? 1 : 0 });
        hops.forEach((n, i) => { mo(n.vien, st - 1 === i); dat(n, { x: cx(i), y: Y, o: st >= 4 && i === 4 ? .3 : 1 }); });
        tags.forEach((t, i) => mo(t, i === 4 ? st >= 4 : st > i, 400));
      };
    },

    /* ===== while True + break: mã giảm giá (cell 6) ===== */
    'while-true': sauDe(svg => {
      const C = maCode(svg, 0, 0, 900, [
        'ma_dung = "SALE50"',
        'cac_lan_nhap = ["sale10", "SALE5O", "SALE50"]   # 3 lần khách gõ',
        'lan = 0',
        'while True:',
        '    ma = cac_lan_nhap[lan]',
        '    lan += 1',
        '    if ma == ma_dung:',
        '        print(f"Lần {lan}: {ma} → đúng mã, giảm 50%")',
        '        break',
        '    print(f"Lần {lan}: {ma} → sai mã")',
        '    if lan == 3:',
        '        print("Sai 3 lần: khóa mã")',
        '        break',
      ], 23);
      const kq = ketQua(svg, 0, C.h + 30, 900, ['Lần 1: sale10 → sai mã', 'Lần 2: SALE5O → sai mã', 'Lần 3: SALE50 → đúng mã, giảm 50%'], 23);
      const cx = i => 1080 + i * 270, Y = 120;
      chu(svg, 1215, 40, 'cac_lan_nhap', { 'font-size': 26, style: `fill:var(--mo);font-weight:700;font-family:${MONO}` });
      const the = ['"sale10"', '"SALE5O"', '"SALE50"'].map((t, i) => { const n = o(svg, 230, 80, t, { mau: XANH, fs: 32, mono: true }); dat(n, { x: cx(i), y: Y }); return n; });
      const tags = [['✗ sai', DO], ['✗ sai', DO], ['✓ đúng', LUC]].map(([t, m], i) => chu(svg, cx(i), Y + 85, t, { 'font-size': 30, style: `fill:${m};font-weight:800` }));
      const tro = chiTo(svg, 'ma');
      chu(svg, 1350, 255, 'ma_dung', { 'font-size': 26, style: `fill:var(--mo);font-weight:700;font-family:${MONO}` });
      const dung = o(svg, 260, 76, '"SALE50"', { mau: VANG, fs: 32, mono: true }); dat(dung, { x: 1350, y: 310 });
      const ss = nhieu(svg, 1350, 420, ['', '"sale10" == "SALE50" → False', '"SALE5O" == "SALE50" → False', '"SALE50" == "SALE50" → True', ''], { 'font-size': 30, style: `font-weight:800;font-family:${MONO}` });
      svg.querySelectorAll('text').forEach(t => { if (/→ True$/.test(t.textContent)) t.style.fill = LUC; if (/→ False$/.test(t.textContent)) t.style.fill = DO; });
      const lan = nhieu(svg, 1350, 490, ['lan = 0', 'lan = 1', 'lan = 2', 'lan = 3', 'lan = 3'], { 'font-size': 30, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
      const gt = nhieu(svg, 1350, 580, [
        [T(VANG, 'while True') + ': điều kiện luôn đúng,', 'chỉ thoát khi gặp ' + T(DO, 'break')],
        ['Lần 1 sai, lan = 1 chưa bằng 3', '→ quay lại đầu vòng lặp'],
        ['Lần 2 sai (chữ O, không phải số 0)', 'lan = 2 → lặp tiếp'],
        ['Lần 3 đúng → ' + T(DO, 'break') + ': thoát ngay,', 'không chạy các dòng phía dưới'],
        ['Nếu cả 3 lần đều sai:', 'lan == 3 → ' + T(DO, 'break') + ' ở dòng cuối'],
      ], CHU(30, 'font-weight:700'));
      return st => {
        C.sang([-1, 9, 9, 8, 12][st]); C.phu(st >= 1 && st <= 3 ? 3 : st === 4 ? 10 : -1);
        kq([0, 1, 2, 3, 3][st], 500); ss(st, 300); lan(st, 300); gt(st);
        dat(tro, { x: cx(Math.min(Math.max(st - 1, 0), 2)), y: Y - 48, o: st >= 1 && st <= 3 ? 1 : 0 });
        the.forEach((n, i) => mo(n.vien, st - 1 === i));
        tags.forEach((t, i) => mo(t, st > i, 400));
        mo(dung.vien, st >= 1 && st <= 3, 200);
      };
    }),

    /* ===== Hàm như một cái máy (khái niệm, dùng thanh_tien của cell 9) ===== */
    'ham-may'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 1000, [
        'def thanh_tien(don_gia, so_luong, giam_gia):',
        '    return don_gia * so_luong * (1 - giam_gia / 100)',
        '',
        'a = thanh_tien(7190, 1, 5)',
      ], 28);
      const gt = nhieu(svg, 0, 300, [
        ['Hàm giống một ' + T(VANG, 'cái máy có tên') + '.', 'Lắp một lần, dùng bao nhiêu lần cũng được.'],
        [T(VANG, 'def') + ': lắp máy tên ' + M('thanh_tien'), 'có 3 khe nhận nguyên liệu,', 'gọi là 3 ' + T(XANH, 'tham số') + '.'],
        [T(VANG, 'Gọi hàm') + ': đưa giá trị thật vào khe', 'theo đúng thứ tự:', M('don_gia=7190 · so_luong=1 · giam_gia=5')],
        [T(VANG, 'Thân hàm') + ': máy chạy công thức', 'với các giá trị vừa nhận.'],
        [T(LUC, 'return') + ': đưa kết quả ra khỏi máy.'],
        ['Kết quả quay về ' + T(VANG, 'đúng chỗ gọi hàm') + ':', M('a = 6830.5')],
      ], TRAI(32));
      const MX = 1260;
      const may = o(svg, 560, 230, '', { mau: VANG }); dat(may, { x: MX, y: 495 });
      chu(svg, MX, 590, 'thanh_tien', { 'font-size': 32, style: `fill:${VANG};font-weight:800;font-family:${MONO}` });
      const xs = [MX - 180, MX, MX + 180];
      xs.forEach(x => tao('path', { d: `M${x - 60} 352 L${x + 60} 352 L${x + 30} 380 L${x - 30} 380 Z`, style: 'fill:var(--the);stroke:var(--mo);stroke-width:3' }, svg));
      const nhan = ['don_gia', 'so_luong', 'giam_gia'].map((t, i) => chu(svg, xs[i], 420, t, { 'font-size': 26, style: `fill:${XANH};font-weight:800;font-family:${MONO}` }));
      const vao = ['7190', '1', '5'].map((t, i) => { const n = chip(svg, t, VANG, 110); dat(n, { x: xs[i], y: 250, o: 0 }); return n; });
      const ct1 = chu(svg, MX, 485, '7190 * 1 * (1 - 5 / 100)', { 'font-size': 28, style: `fill:var(--chu);font-weight:700;font-family:${MONO}` });
      const ct2 = chu(svg, MX, 535, '= 6830.5', { 'font-size': 30, style: `fill:${LUC};font-weight:800;font-family:${MONO}` });
      const ra = muiTen(svg, `M${MX} 612 V660`);
      const raN = chu(svg, MX + 20, 645, 'return', { 'text-anchor': 'start', 'font-size': 26, style: `fill:${LUC};font-weight:800;font-family:${MONO}` });
      const bA = bien(svg, 'a', 1620, 700, { w: 190 });
      const kq = chip(svg, '6830.5', LUC, 170);
      return st => {
        C.sang([-1, 0, 3, 1, 1, 3][st]); C.phu(st >= 2 && st <= 4 ? 0 : -1);
        gt(st);
        nhan.forEach(t => dat(t, { o: st >= 1 ? 1 : .25 }));
        vao.forEach((n, i) => dat(n, { x: xs[i], y: st >= 2 ? 330 : 250, o: st >= 2 ? 1 : 0, tre: i * 150 }));
        mo(may.vien, st === 3 || st === 4);
        mo(ct1, st >= 3, 300); mo(ct2, st >= 4);
        mo(ra, st >= 4); mo(raN, st >= 4);
        mo(bA, st >= 5);
        dat(kq, { x: st >= 5 ? 1620 : MX, y: st >= 4 ? 700 : 560, o: st >= 4 ? 1 : 0, tre: st === 4 ? 300 : 0 });
      };
    },

    /* ===== def = lắp máy, gọi = bỏ tên vào khe (cell 8) =====
       1 def · 2-4 chao("An"): vào khe, chạy, in ra · 5-7 chao("Bình") · 8 tổng kết */
    'def-goi'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 760, [
        'def chao(ten):',
        '    print(f"Xin chào {ten}!")',
        '',
        'chao("An")',
        'chao("Bình")',
      ], 30);
      const gt = nhieu(svg, 0, 340, [
        ['Đọc code: theo bạn, dòng nào', 'làm chữ hiện ra màn hình?'],
        [T(VANG, 'def') + ': mới ' + T(VANG, 'lắp máy') + ' tên chao,', 'có 1 khe nhận tên là ' + T(XANH, 'ten') + '.', 'Máy chưa chạy, màn hình chưa có gì.'],
        [T(VANG, 'Gọi') + ' ' + M('chao("An")') + ':', 'bỏ "An" vào khe ' + T(XANH, 'ten') + '.'],
        ['Máy chạy thân hàm,', 'chỗ nào ghi ' + T(XANH, 'ten') + ' thì thay bằng "An".'],
        [T(LUC, 'print') + ' đưa lời chào ra màn hình.', 'Hết thân hàm là xong một lần gọi.'],
        ['Gọi lần 2 ' + M('chao("Bình")') + ':', 'vẫn máy đó, bỏ tên khác vào khe.'],
        ['Máy chạy lại từ đầu,', 'lần này ' + T(XANH, 'ten') + ' là "Bình".'],
        ['Ra lời chào mới.', 'Không phải viết lại dòng print.'],
        [T(VANG, 'def') + ' một lần = lắp máy một lần.', T(VANG, 'Gọi') + ' bao nhiêu lần, máy chạy bấy nhiêu lần.'],
      ], TRAI(32));

      const MX = 1310, KHE = 72, NGAN = 235;
      const may = g(svg);
      tao('path', { d: `M${MX - 130} 100 L${MX + 130} 100 L${MX + 80} 150 L${MX - 80} 150 Z`, style: `fill:var(--the);stroke:${XANH};stroke-width:4` }, may);
      chu(may, MX + 150, 132, 'khe: ten', { 'text-anchor': 'start', 'font-size': 26, style: `fill:${XANH};font-weight:800;font-family:${MONO}` });
      const than = o(may, 720, 290, '', { mau: VANG }); dat(than, { x: MX, y: 295 });
      const den = tao('circle', { cx: MX - 325, cy: 185, r: 11, style: 'fill:var(--mo)' }, may);
      const tt = nhieu(may, MX - 304, 193, ['chờ được gọi', 'đang chạy'], { 'text-anchor': 'start', 'font-size': 23, style: 'fill:var(--mo);font-weight:700' });
      const bT = bien(may, 'ten', MX, NGAN, { w: 200, mau: XANH });
      const lenh = nhieu(may, MX, 335, ['print(f"Xin chào {ten}!")', 'print("Xin chào An!")', 'print("Xin chào Bình!")'], { 'font-size': 32, style: `fill:var(--chu);font-weight:700;font-family:${MONO}` });
      chu(may, MX, 415, 'chao', { 'font-size': 36, style: `fill:${VANG};font-weight:800;font-family:${MONO}` });
      muiTen(may, `M${MX} 444 V500`);
      const kq = ketQua(svg, MX - 360, 516, 720, ['Xin chào An!', 'Xin chào Bình!'], 34, 'Màn hình');

      // chuyển động riêng: độ mờ có độ trễ khác với di chuyển
      const di = (n, x, y, hien, treMo = 0) => {
        n.style.transition = `transform .9s cubic-bezier(.4,0,.2,1), opacity .3s ${treMo}ms`;
        n.style.transitionDelay = `0ms, ${treMo}ms`;
        n.style.transform = `translate(${x}px,${y}px)`;
        n.style.opacity = hien ? 1 : 0;
      };
      const luot = [['"An"', 3, 2, 130], ['"Bình"', 4, 5, 145]].map(([t, dong, bd, x]) => ({ n: chip(svg, t, XANH, 170), dong, bd, x }));
      const loi = [['Xin chào An!', 4, 578], ['Xin chào Bình!', 7, 628]].map(([t, ra, y]) => ({ n: chip(svg, t, LUC, 330), ra, y }));
      let truoc = 0;
      return st => {
        const chay = [3, 4, 6, 7].includes(st);
        C.sang([-1, 0, 3, 1, 1, 4, 1, 1, -1][st]); C.phu([-1, 1, 0, 3, 3, 0, 4, 4, -1][st]);
        gt(st); mo(may, st >= 1);
        mo(than.vien, chay); den.style.fill = chay ? LUC : 'var(--mo)'; tt(chay ? 1 : 0);
        lenh(st === 3 || st === 4 ? 1 : st === 6 || st === 7 ? 2 : 0, chay ? 500 : 0);
        // giá trị: từ dòng gọi → khe → ngăn ten
        luot.forEach(({ n, dong, bd, x }) => {
          if (st < bd) di(n, x, C.giua(dong), false);
          else di(n, MX, st === bd ? KHE : NGAN, st <= bd + 2);
        });
        // lời chào: bấm tới nấc in thì rơi từ thân máy xuống màn hình, tới nơi thành dòng kết quả
        loi.forEach(({ n, ra, y }) => {
          n.getAnimations().forEach(x => x.cancel());
          n.style.opacity = 0;
          if (st === ra && truoc === ra - 1 && !tinh()) n.animate([
            { transform: `translate(${MX}px,325px)`, opacity: 0 },
            { transform: `translate(${MX}px,325px)`, opacity: 1, offset: .2 },
            { transform: `translate(${MX}px,475px)`, opacity: 1, offset: .65 },
            { transform: `translate(${MX - 200}px,${y}px)`, opacity: 1, offset: .92 },
            { transform: `translate(${MX - 200}px,${y}px)`, opacity: 0 },
          ], { duration: 1500, easing: 'ease-in-out' });
        });
        truoc = st;
        kq(st >= 7 ? 2 : st >= 4 ? 1 : 0, 1300);
      };
    },

    /* ===== Đối số → tham số, lời gọi thay bằng kết quả (cell 9) ===== */
    'tra-ve'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 960, [
        'def thanh_tien(don_gia, so_luong, giam_gia):',
        '    return don_gia * so_luong * (1 - giam_gia / 100)',
        '',
        'a = thanh_tien(7190, 1, 5)',
        'b = thanh_tien(629, 3, 0)',
        'print(a, b, a + b)',
      ], 26);
      const kq = ketQua(svg, 0, C.h + 30, 960, ['6830.5 1887.0 8717.5'], 26);
      chu(svg, 1040, 30, 'LỜI GỌI HÀM ĐƯỢC THAY BẰNG KẾT QUẢ', { 'text-anchor': 'start', 'font-size': 20, 'letter-spacing': 2, style: 'fill:var(--mo);font-weight:700' });
      const MONOL = (fs, mau = 'var(--chu)') => ({ 'text-anchor': 'start', 'font-size': fs, style: `fill:${mau};font-weight:800;font-family:${MONO}` });
      const a1 = chu(svg, 1040, 100, 'a = thanh_tien(7190, 1, 5)', MONOL(30));
      const a2 = chu(svg, 1040, 180, 'a = 6830.5', MONOL(34, LUC));
      const b1 = chu(svg, 1040, 270, 'b = thanh_tien(629, 3, 0)', MONOL(30));
      const b2 = chu(svg, 1040, 350, 'b = 1887.0', MONOL(34, LUC));
      const m1 = muiTen(svg, 'M1100 115 V150'), m2 = muiTen(svg, 'M1100 285 V320');
      chu(svg, 0, 530, 'Đối số', TRAI(32, 'font-weight:800'));
      chu(svg, 0, 565, 'giá trị thật lúc gọi', TRAI(24, 'fill:var(--mo)'));
      chu(svg, 0, 680, 'Tham số', TRAI(32, 'font-weight:800'));
      chu(svg, 0, 715, 'tên dùng bên trong hàm', TRAI(24, 'fill:var(--mo)'));
      const xs = [560, 900, 1240];
      const ds = xs.map(x => { const n = o(svg, 200, 64, '', { mau: VANG, fs: 32, mono: true }); dat(n, { x, y: 520 }); return n; });
      xs.forEach((x, i) => { const n = o(svg, 250, 64, ['don_gia', 'so_luong', 'giam_gia'][i], { mau: XANH, fs: 30, mono: true }); dat(n, { x, y: 670 }); });
      const noi = xs.map(x => muiTen(svg, `M${x} 556 V632`, { style: `fill:none;stroke:${VANG};stroke-width:4` }));
      const ct = nhieu(svg, 900, 765, ['', '7190 * 1 * (1 - 5 / 100) = 6830.5', '629 * 3 * (1 - 0 / 100) = 1887.0'], { 'font-size': 30, style: `fill:${LUC};font-weight:800;font-family:${MONO}` });
      return st => {
        C.sang([-1, 3, 1, 3, 4, 5][st]); C.phu(st === 1 || st === 4 ? 0 : st === 2 ? 3 : -1);
        kq(st >= 5 ? 1 : 0, 300);
        const v = st >= 4 ? ['629', '3', '0'] : ['7190', '1', '5'];
        ds.forEach((n, i) => { n.chu.textContent = v[i]; dat(n, { x: xs[i], y: 520, o: st >= 1 ? 1 : 0, tre: i * 150 }); });
        noi.forEach((e, i) => mo(e, st === 1 || st === 4, 300 + i * 150));
        ct([0, 0, 1, 1, 2, 2][st], 300);
        mo(a1, st >= 1); mo(m1, st >= 3); mo(a2, st >= 3, 300);
        mo(b1, st >= 4); mo(m2, st >= 4, 600); mo(b2, st >= 4, 900);
      };
    },

    /* ===== print khác return (cell 10) ===== */
    'print-return'(svg) {
      const C = maCode(svg, 0, 0, 780, [
        'def cong_print(x, y):',
        '    print(x + y)',
        '',
        'def cong_return(x, y):',
        '    return x + y',
        '',
        'p = cong_print(2, 3)',
        'r = cong_return(2, 3)',
        'print("p =", p)',
        'print("r =", r)',
        'print("r * 10 =", r * 10)',
        '# ❌ p * 10 sẽ lỗi vì p là None',
      ], 24);
      const kq = ketQua(svg, 0, C.h + 30, 780, ['5', 'p = None', 'r = 5', 'r * 10 = 50'], 24);
      const LX = 1090, RX = 1530;
      const mL = o(svg, 380, 120, 'cong_print(2, 3)', { mau: XANH, fs: 28, mono: true }); dat(mL, { x: LX, y: 80 });
      const mR = o(svg, 380, 120, 'cong_return(2, 3)', { mau: LUC, fs: 28, mono: true }); dat(mR, { x: RX, y: 80 });
      chu(svg, LX, 175, 'print(x + y)', { 'font-size': 24, style: `fill:var(--mo);font-family:${MONO}` });
      chu(svg, RX, 175, 'return x + y', { 'font-size': 24, style: `fill:var(--mo);font-family:${MONO}` });
      tao('rect', { x: 900, y: 240, width: 380, height: 130, rx: 14, style: 'fill:#15161c;stroke:#ffffff33;stroke-width:3' }, svg);
      chu(svg, 920, 270, 'MÀN HÌNH (chỉ để xem)', { 'text-anchor': 'start', 'font-size': 18, 'letter-spacing': 2, style: 'fill:#9aa1b5;font-weight:700' });
      const bP = bien(svg, 'p', LX, 470, { w: 180 }), bR = bien(svg, 'r', RX, 470, { w: 180 });
      bP.gan(''); bR.gan('');
      const c5L = chip(svg, '5', XANH, 90), cNone = chip(svg, 'None', DO, 160), c5R = chip(svg, '5', LUC, 160);
      const tP = chu(svg, LX, 560, 'p * 10 → ❌ lỗi', { 'font-size': 28, style: `fill:${DO};font-weight:800;font-family:${MONO}` });
      const tR = chu(svg, RX, 560, 'r * 10 = 50 ✓', { 'font-size': 28, style: `fill:${LUC};font-weight:800;font-family:${MONO}` });
      const gt = nhieu(svg, 1310, 650, [
        ['Hai hàm cùng tính 2 + 3,', 'chỉ khác cách đưa kết quả ra.'],
        [T(XANH, 'print') + ': hiện 5 lên màn hình cho người xem.', 'Không có return → trả về ' + T(DO, 'None') + ' → p = None.'],
        [T(LUC, 'return') + ': đưa 5 về tận chỗ gọi → r = 5,', 'dùng để tính tiếp được.'],
        ['In ra: p là None, r là 5.'],
        ['Muốn dùng kết quả để tính tiếp → ' + T(LUC, 'return') + '.', T(XANH, 'print') + ' chỉ để xem.'],
      ], CHU(28, 'font-weight:700'));
      return st => {
        C.sang([-1, 6, 7, 9, 10][st]); C.phu([-1, 1, 4, 8, -1][st]);
        kq([0, 1, 1, 3, 4][st], 600); gt(st);
        mo(mL.vien, st === 1); mo(mR.vien, st === 2);
        dat(c5L, { x: st >= 1 ? 1090 : LX, y: st >= 1 ? 325 : 80, o: st >= 1 ? 1 : 0 });
        dat(cNone, { x: LX, y: st >= 1 ? 470 : 80, o: st >= 1 ? 1 : 0, tre: st === 1 ? 700 : 0 });
        dat(c5R, { x: RX, y: st >= 2 ? 470 : 80, o: st >= 2 ? 1 : 0 });
        mo(tP, st >= 4); mo(tR, st >= 4, 300);
      };
    },

    /* ===== return kết thúc hàm ngay (cell 11) ===== */
    'return-dung'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 800, [
        'def xep_loai(doanh_so):',
        '    if doanh_so >= 300:',
        '        return "A"',
        '    if doanh_so >= 200:',
        '        return "B"',
        '    return "C"',
        '    print("Dòng này không bao giờ chạy")',
        '',
        'print(xep_loai(350), xep_loai(220), xep_loai(90))',
      ], 26);
      const gach = tao('line', { x1: 70, y1: C.giua(6), x2: 690, y2: C.giua(6), style: `stroke:${DO};stroke-width:4;opacity:0` }, svg);
      const kq = ketQua(svg, 0, C.h + 30, 800, ['A B C'], 26);
      const gt = nhieu(svg, 0, 590, [
        [T(LUC, 'return') + ' trả kết quả và ' + T(DO, 'kết thúc hàm ngay') + '.'],
        ['350 >= 300 → True → return "A":', 'thoát hàm, không xét tiếp.'],
        ['220: điều kiện đầu False, điều kiện 2 True', '→ return "B".'],
        ['90: cả hai đều False → tới return "C".'],
        ['Dòng print cuối hàm ' + T(DO, 'không bao giờ chạy') + ':', 'mọi đường đều gặp return trước.'],
      ], TRAI(28));
      const bD = bien(svg, 'doanh_so', 1200, 40, { w: 200 });
      const RX = 1150, YS = [160, 290, 420, 550];
      const hang = ['doanh_so >= 300 ?', 'doanh_so >= 200 ?', 'return "C"', 'print(...)'].map((t, i) => {
        const n = o(svg, 420, 84, t, { mau: i === 2 ? LUC : i === 3 ? DO : 'var(--mo)', fs: 28, mono: true }); dat(n, { x: RX, y: YS[i], o: i === 3 ? .4 : 1 }); return n;
      });
      [0, 1, 2].forEach(i => muiTen(svg, `M${RX} ${YS[i] + 42} V${YS[i + 1] - 46}`));
      chu(svg, RX, YS[3] + 75, 'không bao giờ tới', { 'font-size': 24, style: `fill:${DO};font-weight:700` });
      const tag = [0, 1, 2].map(i => chu(svg, RX + 230, YS[i] + 10, '', { 'text-anchor': 'start', 'font-size': 28, style: 'font-weight:800' }));
      const raA = chip(svg, 'return "A"', LUC, 200), raB = chip(svg, 'return "B"', LUC, 200);
      dat(raA, { x: 1610, y: YS[0], o: 0 }); dat(raB, { x: 1610, y: YS[1], o: 0 });
      const tom = nhieu(svg, RX, 700, ['', 'xep_loai(350) → "A"', 'xep_loai(220) → "B"', 'xep_loai(90) → "C"', 'Kết quả: A B C'], { 'font-size': 32, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
      const duong = [[], [0], [0, 1], [0, 1, 2], []];
      const nhanTag = [[], [['True', LUC]], [['False', DO], ['True', LUC]], [['False', DO], ['False', DO]], []];
      return st => {
        C.sang([-1, 2, 4, 5, 8][st]); C.phu(st >= 1 && st <= 3 ? 8 : -1);
        mo(gach, st >= 4); kq(st >= 4 ? 1 : 0); gt(st); tom(st, 600);
        bD.gan(['', '350', '220', '90', ''][st]);
        hang.forEach((n, i) => { const k = duong[st].indexOf(i); dat(n.vien, { o: k < 0 ? 0 : 1, tre: k < 0 ? 0 : k * 300 }); });
        tag.forEach((t, i) => { const v = nhanTag[st][i]; t.textContent = v ? v[0] : ''; t.style.fill = v ? v[1] : ''; });
        dat(raA, { x: 1610, y: YS[0], o: st === 1 ? 1 : 0, tre: 400 }); dat(raB, { x: 1610, y: YS[1], o: st === 2 ? 1 : 0, tre: 700 });
      };
    },

    /* ===== Thiếu return → None (cell 13) ===== */
    'thieu-return'(svg) {
      const C = maCode(svg, 0, 0, 800, [
        'def loi_nhuan(doanh_thu, chi_phi):',
        '    ket_qua = doanh_thu - chi_phi',
        ['', '    return ket_qua'],
        '',
        'print("Lợi nhuận:", loi_nhuan(500, 350))',
      ], 30);
      tao('rect', { x: 0, y: C.h + 30, width: 800, height: 110, rx: 14, style: 'fill:#15161c;stroke:#ffffff22;stroke-width:2' }, svg);
      chu(svg, 20, C.h + 60, 'KẾT QUẢ', { 'text-anchor': 'start', 'font-size': 17, 'letter-spacing': 3, style: 'fill:#9aa1b5;font-weight:600' });
      const kq = nhieu(svg, 20, C.h + 112, ['', 'Lợi nhuận: None', 'Lợi nhuận: 150'], { 'text-anchor': 'start', 'font-size': 30, style: `fill:#e6e6e6;font-family:${MONO}` });
      const gt = nhieu(svg, 0, 500, [
        ['Code chạy không báo lỗi,', 'nhưng in ra ' + T(DO, 'None') + '. Vì sao?'],
        ['Gọi hàm: doanh_thu = 500, chi_phi = 350'],
        ['Tính ket_qua = 150, nằm ' + T(XANH, 'trong hàm') + '.'],
        ['Hết thân hàm mà ' + T(DO, 'không có return') + ':', 'ket_qua mất theo hàm,', 'Python trả về ' + T(DO, 'None') + '.'],
        ['print nhận None → in "Lợi nhuận: None"'],
        ['Thêm ' + T(LUC, 'return ket_qua') + ' → 150 được', 'đưa ra ngoài cho print.'],
      ], TRAI(30));
      const P = phong(svg, 900, 30, 840, 390, 'Bên trong hàm loi_nhuan');
      const bD = bien(P, 'doanh_thu', 1440, 130), bC = bien(P, 'chi_phi', 1440, 230), bK = bien(P, 'ket_qua', 1440, 330);
      bD.gan('500'); bC.gan('350'); bK.gan('150');
      vung(svg, 900, 470, 840, 300, 'CHỖ GỌI HÀM');
      const goi = o(svg, 460, 76, 'loi_nhuan(500, 350)', { mau: VANG, fs: 30, mono: true }); dat(goi, { x: 1320, y: 570 });
      const cNone = chip(svg, 'None', DO, 160), c150 = chip(svg, '150', LUC, 160);
      return st => {
        C.chon(2, st >= 5 ? 1 : 0);
        C.sang([-1, 0, 1, 4, 4, 2][st]); C.phu(st >= 1 && st <= 3 ? 4 : st === 5 ? 4 : -1);
        kq([0, 0, 0, 0, 1, 2][st], 300); gt(st);
        dat(P, { o: st === 1 || st === 2 || st === 5 ? 1 : st === 3 ? 0 : 0, tre: st === 3 ? 500 : 0 });
        mo(bK, st >= 2);
        mo(goi.vien, st >= 1);
        dat(cNone, { x: st >= 3 && st <= 4 ? 1320 : 1440, y: st >= 3 && st <= 4 ? 680 : 330, o: st >= 3 && st <= 4 ? 1 : 0 });
        dat(c150, { x: st >= 5 ? 1320 : 1440, y: st >= 5 ? 680 : 330, o: st >= 5 ? 1 : 0, tre: st === 5 ? 300 : 0 });
      };
    },

    /* ===== Biến cục bộ: sống trong hàm (cell 16) ===== */
    'pham-vi'(svg) {
      const C = maCode(svg, 0, 0, 820, [
        'def cong_sau(so):',
        '    them = 6',
        '    return so + them',
        '',
        'a = cong_sau(5)',
        'print(a)',
        '# ❌ Bỏ dấu # ở dòng dưới để xem lỗi NameError:',
        '# print(them)',
      ], 28);
      const kq = ketQua(svg, 0, C.h + 30, 820, ['11', "!NameError: name 'them' is not defined"], 26);
      const gt = nhieu(svg, 0, 590, [
        ['Biến tạo trong hàm sống ở đâu?'],
        ['Gọi cong_sau(5): mở một ' + T(XANH, '"phòng" riêng') + '.', 'Tham số so = 5 nằm trong phòng.'],
        ['them = 6 cũng nằm trong phòng.'],
        ['return 11 ra ngoài, gán vào a.', 'Hàm xong: ' + T(XANH, 'phòng đóng') + ', so và them mất.'],
        ['print(a) → 11'],
        ['print(them) ở ngoài: tìm không thấy', '→ ' + T(DO, 'NameError')],
      ], TRAI(30));
      vung(svg, 900, 0, 840, 770, 'NGOÀI HÀM (TOÀN CỤC)');
      const bA = bien(svg, 'a', 1500, 120, { w: 180 }); bA.gan('');
      const P = phong(svg, 960, 220, 720, 340, 'Trong hàm cong_sau (cục bộ)');
      const bS = bien(P, 'so', 1360, 330, { w: 180, mau: XANH }), bT = bien(P, 'them', 1360, 440, { w: 180, mau: XANH });
      bS.gan('5'); bT.gan('6');
      const c11 = chip(svg, '11', LUC, 180);
      const tim = khoi(svg, 1320, 650, ['them ? → không có ở ngoài hàm', '→ NameError'], { 'font-size': 30, style: `fill:${DO};font-weight:800` });
      return st => {
        C.sang([-1, 4, 1, 2, 5, 7][st]); C.phu([-1, 0, 4, 4, -1, -1][st]);
        kq([0, 0, 0, 0, 1, 2][st], 300); gt(st);
        dat(P, { o: st === 1 || st === 2 ? 1 : 0, tre: st === 3 ? 800 : 0 });
        mo(bT, st >= 2);
        dat(c11, { x: st >= 3 ? 1500 : 1360, y: st >= 3 ? 120 : 440, o: st >= 3 ? 1 : 0 });
        mo(bA, st >= 3); mo(tim, st >= 5, 300);
      };
    },

    /* ===== Gán trong hàm tạo biến mới (cell 17) ===== */
    'gan-trong-ham'(svg) {
      const C = maCode(svg, 0, 0, 760, [
        'thue = 8',
        'def doi_thue():',
        '    thue = 10',
        '    print("Trong hàm:", thue)',
        '',
        'doi_thue()',
        'print("Ngoài hàm:", thue)',
      ], 30);
      const kq = ketQua(svg, 0, C.h + 30, 760, ['Trong hàm: 10', 'Ngoài hàm: 8'], 28);
      const gt = nhieu(svg, 0, 600, [
        ['Gán biến trong hàm có làm đổi', 'biến bên ngoài không?'],
        ['thue = 8 ở ngoài hàm (toàn cục).'],
        ['Gọi doi_thue(): mở phòng riêng.'],
        ['thue = 10 trong hàm: tạo ' + T(CAM, 'biến MỚI'), 'trong phòng, không đụng thue bên ngoài.'],
        ['print trong hàm dùng thue trong phòng → 10'],
        ['Hàm xong, phòng đóng.', 'Bên ngoài thue ' + T(LUC, 'vẫn là 8') + '.'],
      ], TRAI(30));
      vung(svg, 880, 0, 860, 770, 'NGOÀI HÀM (TOÀN CỤC)');
      const bG = bien(svg, 'thue', 1500, 120, { w: 180 }); bG.gan('8');
      const P = phong(svg, 940, 240, 740, 300, 'Trong hàm doi_thue (cục bộ)');
      const bL = bien(P, 'thue', 1360, 400, { w: 180, mau: CAM }); bL.gan('10');
      const ghi = chu(svg, 1310, 640, 'Hai biến khác nhau, chỉ trùng tên', { 'font-size': 30, style: `fill:${CAM};font-weight:800` });
      return st => {
        C.sang([-1, 0, 5, 2, 3, 6][st]); C.phu([-1, -1, 1, 5, 5, -1][st]);
        kq([0, 0, 0, 0, 1, 2][st], 300); gt(st);
        mo(bG, st >= 1);
        dat(P, { o: st >= 2 && st <= 4 ? 1 : 0 });
        mo(bL, st >= 3 && st <= 4, 200); mo(ghi, st === 3 || st === 4, 400);
      };
    },

    /* ===== Muốn đổi giá trị: return rồi gán lại (cell 18) ===== */
    'tang-gia'(svg) {
      const C = maCode(svg, 0, 0, 820, [
        'def tang_gia(gia):',
        '    gia = gia * 1.1          # chỉ đổi biến cục bộ gia',
        '    return round(gia)',
        '',
        'gia = 1000',
        'tang_gia(gia)',
        'print("Quên gán lại:", gia)',
        'gia = tang_gia(gia)',
        'print("Gán lại     :", gia)',
      ], 26);
      const kq = ketQua(svg, 0, C.h + 30, 820, ['Quên gán lại: 1000', 'Gán lại     : 1100'], 26);
      const gt = nhieu(svg, 0, 620, [
        ['Muốn hàm đổi giá trị bên ngoài', 'thì làm sao?'],
        ['gia = 1000 ở ngoài hàm.'],
        ['tang_gia(gia): giá trị 1000 được ' + T(XANH, 'chép'), 'vào tham số gia trong phòng.'],
        ['Trong phòng gia thành 1100, return 1100', 'nhưng ' + T(DO, 'không ai nhận') + ' → bỏ đi.'],
        ['gia bên ngoài vẫn là 1000.'],
        [M('gia = tang_gia(gia)') + ': ' + T(LUC, 'nhận'), 'kết quả return rồi gán lại vào gia.'],
        [T(VANG, 'Vào qua tham số, ra qua return.')],
      ], TRAI(30));
      vung(svg, 880, 0, 860, 770, 'NGOÀI HÀM (TOÀN CỤC)');
      const bG = bien(svg, 'gia', 1500, 110, { w: 200 }); bG.gan('1000');
      const P = phong(svg, 940, 220, 740, 300, 'Trong hàm tang_gia (cục bộ)');
      const bL = bien(P, 'gia', 1360, 380, { w: 200, mau: XANH });
      const vao = chip(svg, '1000', XANH, 200);
      const mat = chip(svg, '1100', DO, 200), giu = chip(svg, '1100', LUC, 200);
      const matN = chu(svg, 1360, 700, 'không ai nhận → bỏ đi', { 'font-size': 28, style: `fill:${DO};font-weight:800` });
      const quy = o(svg, 760, 80, 'Vào qua tham số → ra qua return', { mau: VANG, fs: 32 }); dat(quy, { x: 1310, y: 680 });
      return st => {
        C.sang([-1, 4, 5, 2, 6, 7, 8][st]); C.phu([-1, -1, 0, 5, -1, 2, -1][st]);
        kq([0, 0, 0, 0, 1, 1, 2][st], 300); gt(st);
        mo(bG, st >= 1);
        dat(P, { o: st === 2 || st === 3 || st === 5 ? 1 : 0 });
        bL.gan(st === 2 ? '1000' : '1100.0');
        dat(vao, { x: st === 2 ? 1360 : 1500, y: st === 2 ? 380 : 110, o: st === 2 ? 1 : 0 });
        dat(mat, { x: 1360, y: st === 3 ? 620 : 380, o: st === 3 ? .45 : 0, tre: st === 3 ? 300 : 0 });
        mo(matN, st === 3, 600);
        dat(giu, { x: st >= 5 ? 1500 : 1360, y: st >= 5 ? 110 : 380, o: st >= 5 ? 1 : 0, tre: st === 5 ? 300 : 0 });
        dat(quy, { x: 1310, y: 680, o: st >= 6 ? 1 : 0 });
      };
    },

    /* ===== Luồng xử lý: nhảy vào hàm rồi quay về (cell 19) ===== */
    'luong'(svg) {
      dauMui(svg);
      const C = maCode(svg, 70, 0, 840, [
        'def buoc(ten):',
        '    print("   → vào hàm buoc với", ten)',
        '    return ten.upper()',
        '',
        'print("1. Bắt đầu")',
        'for sp in ["laptop", "chuột"]:',
        '    kq = buoc(sp)',
        '    print("2. Quay lại vòng for, nhận", kq)',
        'print("3. Kết thúc")',
      ], 27);
      const kq = ketQua(svg, 1000, 0, 740, ['1. Bắt đầu', '   → vào hàm buoc với laptop', '2. Quay lại vòng for, nhận LAPTOP', '   → vào hàm buoc với chuột', '2. Quay lại vòng for, nhận CHUỘT', '3. Kết thúc'], 25);
      const y6 = C.giua(6), y0 = C.giua(0), y2 = C.giua(2);
      const goi = g(svg);
      muiTen(goi, `M62 ${y6} C8 ${y6}, 8 ${y0}, 60 ${y0}`, { style: `fill:none;stroke:${VANG};stroke-width:5` });
      chu(goi, 22, (y6 + y0) / 2, 'gọi', { 'font-size': 24, style: `fill:${VANG};font-weight:800`, transform: `rotate(-90 22 ${(y6 + y0) / 2})` });
      const ve = g(svg);
      muiTen(ve, `M918 ${y2} C975 ${y2}, 975 ${y6}, 920 ${y6}`, { style: `fill:none;stroke:${LUC};stroke-width:5` });
      chu(ve, 962, (y2 + y6) / 2, 'quay về', { 'font-size': 24, style: `fill:${LUC};font-weight:800`, transform: `rotate(90 962 ${(y2 + y6) / 2})` });
      const bS = bien(svg, 'sp', 1300, 380, { w: 260 }), bT = bien(svg, 'ten', 1300, 470, { w: 260, mau: XANH }), bK = bien(svg, 'kq', 1300, 560, { w: 260, mau: LUC });
      chu(svg, 1480, 480, '← chỉ có khi đang ở trong hàm', { 'text-anchor': 'start', 'font-size': 20, style: 'fill:var(--mo);font-weight:600' });
      const gt = nhieu(svg, 70, 510, [
        ['Đoán trước: dòng nào được in trước?'],
        ['def chỉ ghi nhớ hàm, bỏ qua thân hàm.', 'Dòng chạy đầu tiên: ' + M('print("1. Bắt đầu")')],
        ['Vòng 1: sp = "laptop", gọi buoc(sp)', '→ ' + T(VANG, 'nhảy vào hàm') + ', ten = "laptop"'],
        ['return "LAPTOP" → ' + T(LUC, 'quay về đúng chỗ gọi') + ',', 'kq = "LAPTOP", chạy tiếp dòng print'],
        ['Vòng 2: lại nhảy vào hàm với ten = "chuột"'],
        ['Quay về, kq = "CHUỘT"'],
        ['Hết vòng for → ' + M('print("3. Kết thúc")')],
      ], TRAI(30));
      return st => {
        C.sang([-1, 4, 1, 7, 1, 7, 8][st]); C.phu([-1, -1, 6, 2, 6, 2, -1][st]);
        kq(st, 300); gt(st);
        mo(goi, st === 2 || st === 4); mo(ve, st === 3 || st === 5);
        bS.gan(st >= 4 ? '"chuột"' : st >= 2 ? '"laptop"' : ''); mo(bS, st >= 2);
        bT.gan(st === 4 ? '"chuột"' : '"laptop"'); mo(bT, st === 2 || st === 4);
        bK.gan(st >= 5 ? '"CHUỘT"' : '"LAPTOP"'); mo(bK, st >= 3);
      };
    },

    /* ===== Hàm gọi hàm (cell 20) ===== */
    'goi-ham'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 720, [
        'def tien_hang(gia, sl):',
        '    return gia * sl',
        '',
        'def tien_giam(tien, nhom_khach):',
        '    if nhom_khach == "VIP":',
        '        return tien * 10 / 100',
        '    return 0',
        '',
        'def tong_don(gia, sl, nhom_khach):',
        '    t = tien_hang(gia, sl)',
        '    return t - tien_giam(t, nhom_khach)',
        '',
        'print(tong_don(9797, 2, "VIP"))',
        'print(tong_don(9797, 2, "Cá nhân"))',
      ], 22);
      const kq = ketQua(svg, 0, C.h + 30, 720, ['17634.6', '19594'], 24);
      const TX = 1270, HX = 1010, GX = 1490, YC = 330;
      const tT = o(svg, 560, 84, '', { mau: VANG, fs: 28, mono: true }); dat(tT, { x: TX, y: 60 });
      const tH = o(svg, 380, 84, 'tien_hang(9797, 2)', { mau: XANH, fs: 28, mono: true }); dat(tH, { x: HX, y: YC });
      const tG = o(svg, 480, 84, '', { mau: XANH, fs: 28, mono: true }); dat(tG, { x: GX, y: YC });
      const dH = muiTen(svg, `M${TX - 150} 104 L${HX + 20} ${YC - 46}`), dG = muiTen(svg, `M${TX + 150} 104 L${GX - 20} ${YC - 46}`);
      chu(svg, TX - 150, 215, 'gọi ①', { 'font-size': 24, style: `fill:var(--mo);font-weight:700` });
      chu(svg, TX + 80, 215, 'gọi ②', { 'font-size': 24, style: `fill:var(--mo);font-weight:700` });
      const r1 = chip(svg, 't = 19594', LUC, 210), r2 = chip(svg, '', LUC, 170);
      const ct = nhieu(svg, TX, 480, ['', '', '', '', '19594 − 1959.4 = 17634.6', '19594 − 0 = 19594'], { 'font-size': 36, style: `fill:${LUC};font-weight:800;font-family:${MONO}` });
      const gt = nhieu(svg, TX, 580, [
        ['Bài lớn chia thành 3 hàm nhỏ, mỗi hàm một việc.'],
        ['Gọi ' + M('tong_don(9797, 2, "VIP")')],
        ['tong_don gọi tien_hang → nhận 19594,', 'gán vào t'],
        ['Gọi tiếp tien_giam(t, "VIP") → nhận 1959.4'],
        ['Lấy t trừ tiền giảm → return 17634.6', '→ print in ra'],
        ['Khách "Cá nhân": tien_giam trả 0', '→ kết quả 19594'],
      ], CHU(30, 'font-weight:700'));
      return st => {
        C.sang([-1, 8, 1, 5, 10, 6][st]); C.phu([-1, 12, 9, 10, 12, 13][st]);
        kq([0, 0, 0, 0, 1, 2][st], 300); gt(st); ct(st, 300);
        const vip = st < 5;
        tT.chu.textContent = vip ? 'tong_don(9797, 2, "VIP")' : 'tong_don(9797, 2, "Cá nhân")';
        tG.chu.textContent = vip ? 'tien_giam(19594, "VIP")' : 'tien_giam(19594, "Cá nhân")';
        r2.chu.textContent = vip ? '1959.4' : '0';
        mo(tT.vien, st >= 1); mo(tH.vien, st === 2); mo(tG.vien, st === 3 || st === 5);
        dat(dH, { o: st >= 2 ? 1 : .3 }); dat(dG, { o: st >= 3 ? 1 : .3 });
        dat(r1, { x: st >= 2 ? HX - 90 : HX, y: st >= 2 ? 190 : YC, o: st >= 2 ? 1 : 0, tre: st === 2 ? 400 : 0 });
        dat(r2, { x: st >= 3 ? GX + 160 : GX, y: st >= 3 ? 190 : YC, o: st >= 3 ? 1 : 0, tre: st === 3 ? 400 : 0 });
      };
    },
  };
});
