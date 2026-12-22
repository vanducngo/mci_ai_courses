/* Hoạt hình riêng của Buổi 5 Python LV1 (Pandas: Series, DataFrame, lấy/lọc, làm sạch, apply). Khung dùng chung: _chung/slide_engine/hoat_hinh.js
   Bộ hàm vẽ ô code (maCode, ketQua, o...) chép từ Buổi 4; thêm oBang/bang: bảng gồm các ô di chuyển được.
   Dữ liệu trong hình lấy đúng các dòng của sales_data_raw.csv và code trùng ô tương ứng của b5_thuchanh_trenlop_giangvien.ipynb. */
HOAT_HINH(({ tao, g, chu, dat, tinh, VANG, XANH, DO, LUC }) => {
  const MONO = 'Consolas,ui-monospace,monospace';
  const CAM = '#e8890c';
  const MAU = { k: '#c586c0', f: '#dcdcaa', s: '#ce9178', n: '#b5cea8', c: '#6a9955', v: '#9cdcfe', o: '#d4d4d4' };
  const KW = new Set(['for', 'in', 'if', 'elif', 'else', 'while', 'not', 'and', 'or', 'True', 'False', 'None', 'def', 'return', 'lambda', 'import', 'as']);
  const FN = new Set(['print', 'len', 'sum', 'max', 'min', 'sorted', 'range', 'list', 'dict', 'int', 'float', 'str', 'round', 'type']);

  function toMau(t, dong) {
    const re = /(#.*$)|(f?"[^"]*"|'[^']*')|(\d[\d_.]*)|([A-Za-z_\u00C0-\u1EF9][\w\u00C0-\u1EF9]*)|(\s+)|(.)/gu;
    let m;
    while ((m = re.exec(dong))) {
      const [x, c, s, n, w] = m;
      const loai = c ? 'c' : s ? 's' : n ? 'n' : w ? (KW.has(w) ? 'k' : FN.has(w) ? 'f' : 'v') : 'o';
      tao('tspan', { text: x, style: `fill:${MAU[loai]}` }, t);
    }
  }

  /* Ô code tối. sang(i): vạch vàng; phu(i): vạch mờ thứ hai; i = -1 thì ẩn */
  function maCode(cha, x, y, w, dong, fs = 26) {
    const lh = Math.round(fs * 1.5), pad = 18, h = dong.length * lh + pad * 2;
    tao('rect', { x, y, width: w, height: h, rx: 14, style: 'fill:#1e1f26;stroke:none' }, cha);
    const vach2 = tao('rect', { x: x + 6, y: y + pad, width: w - 12, height: lh, rx: 6, style: 'fill:#ffffff12;stroke:#ffd43b77;stroke-width:2;stroke-dasharray:6 6;opacity:0' }, cha);
    const vach = tao('rect', { x: x + 6, y: y + pad, width: w - 12, height: lh, rx: 6, style: 'fill:#ffd43b30;stroke:#ffd43b;stroke-width:2;opacity:0' }, cha);
    dong.forEach((d, i) => {
      const t = tao('text', { x: x + 22, y: y + pad + lh * i + lh * .72, 'font-size': fs, style: `font-family:${MONO};white-space:pre` }, cha);
      toMau(t, d);
    });
    return {
      h, lh,
      sang(i, tre = 0) { dat(vach, { y: Math.max(i, 0) * lh, o: i < 0 ? 0 : 1, tre }); },
      phu(i, tre = 0) { dat(vach2, { y: Math.max(i, 0) * lh, o: i < 0 ? 0 : 1, tre }); },
    };
  }

  /* Khung kết quả. hien(n): hiện n dòng đầu. Dòng bắt đầu bằng "!" tô đỏ */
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

  function khoi(cha, x, y, dong, a = {}) {
    const t = chu(cha, x, y, '', a);
    dong.forEach((d, i) => {
      const sp = tao('tspan', { x, dy: i ? '1.4em' : 0 }, t);
      sp.innerHTML = d;
    });
    return t;
  }
  /* Lời giải thích theo nấc: ds[k] là các dòng hiện ở nấc k */
  function loiGiai(cha, x, y, ds, fs = 32) {
    const ts = ds.map(s => {
      const t = khoi(cha, x, y, s, { 'text-anchor': 'start', 'font-size': fs, style: 'fill:var(--chu);font-weight:600' });
      t.style.opacity = 0;
      return t;
    });
    return (k, tre = 0) => ts.forEach((t, i) => dat(t, { o: i === k ? 1 : 0, tre }));
  }

  /* đặt vị trí, nhớ vị trí cũ: chỉ đổi độ mờ thì không cần nhắc lại x, y */
  function dd(n, a = {}) {
    if ('x' in a) n.px = a.x;
    if ('y' in a) n.py = a.y;
    dat(n, { x: n.px || 0, y: n.py || 0, s: a.s ?? 1, o: a.o ?? 1, tre: a.tre || 0 });
  }
  const mo = (e, hien, tre = 0) => dat(e, { o: hien ? 1 : 0, tre });

  /* Ô của bảng, tâm (0,0). n.vien: khung vàng tô sáng */
  function oBang(cha, w, h, t, { fs = 22, vien = '#c3c8d4', nen = 'var(--the)', mauChu = 'var(--chu)', dam = 600 } = {}) {
    const n = g(cha);
    n.khung = tao('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 8, style: `fill:${nen};stroke:${vien};stroke-width:2` }, n);
    n.vien = tao('rect', { x: -w / 2 - 4, y: -h / 2 - 4, width: w + 8, height: h + 8, rx: 10, style: `fill:#ffd43b30;stroke:${VANG};stroke-width:4;opacity:0` }, n);
    n.chu = chu(n, 0, fs * .36, t, { 'font-size': fs, style: `fill:${mauChu};font-weight:${dam};font-family:${MONO};white-space:pre` });
    return n;
  }
  const chuIdx = (cha, t, fs = 22) => chu(cha, 0, fs * .36, String(t), { 'font-size': fs, style: `fill:var(--mo);font-weight:700;font-family:${MONO}` });

  /* Bảng: hàng tiêu đề + các dòng + cột nhãn (index) bên trái. C[r][c] là ô, H[c] tiêu đề, I[r] nhãn */
  function bang(cha, { x0, y0, rong, rh = 64, iw = 60, hdr, rows, idx, fs = 22 }) {
    const xs = [];
    let x = x0 + iw;
    rong.forEach(w => { xs.push(x + w / 2); x += w; });
    const cy = r => y0 + rh / 2 + rh * (r + 1);
    const H = hdr.map((t, c) => { const n = oBang(cha, rong[c] - 8, rh - 10, t, { fs: fs - 2, vien: XANH, dam: 800, nen: '#2f7fc11a' }); dd(n, { x: xs[c], y: cy(-1) }); return n; });
    const I = (idx || rows.map((_, r) => r)).map((t, r) => { const n = chuIdx(cha, t, fs); dd(n, { x: x0 + iw / 2, y: cy(r) }); return n; });
    const C = rows.map((row, r) => row.map((t, c) => {
      const n = oBang(cha, rong[c] - 8, rh - 10, String(t), { fs, mauChu: t === 'NaN' ? DO : 'var(--chu)' });
      dd(n, { x: xs[c], y: cy(r) });
      return n;
    }));
    return { H, I, C, xs, cy };
  }
  /* Ô giá trị True/False tô màu */
  const oBool = (cha, v, w = 120, h = 54, fs = 22) => oBang(cha, w, h, v ? 'True' : 'False', { fs, vien: v ? LUC : DO, mauChu: v ? LUC : DO, dam: 800, nen: v ? '#1f9d6b18' : '#e5533d14' });
  const nhanCot = (cha, x, y, t, mau = 'var(--mo)', fs = 22) => chu(cha, x, y, t, { 'font-size': fs, style: `fill:${mau};font-weight:800;font-family:${MONO}` });

  function dauMui(svg) {
    const goc = svg.ownerSVGElement || svg;
    if (goc.dataset.mt) return;
    const id = goc.dataset.mt = 'mt-b5-' + document.querySelectorAll('marker').length;
    const defs = tao('defs', {}, goc);
    const m = tao('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
    tao('path', { d: 'M0 0 L10 5 L0 10 z', style: 'fill:var(--mo)' }, m);
  }
  const muiTen = (cha, d, a = {}) => tao('path', { d, style: 'fill:none;stroke:var(--mo);stroke-width:4;stroke-linecap:round;stroke-linejoin:round', 'marker-end': `url(#${(cha.ownerSVGElement || cha).dataset.mt})`, ...a }, cha);
  const T = (mau, s) => `<tspan style="fill:${mau};font-weight:800">${s}</tspan>`;
  const M = s => `<tspan style="font-family:${MONO};font-weight:800">${s}</tspan>`;
  /* Dải màu phủ một vùng (tô dòng/cột) */
  const dai = (cha, x, y, w, h, mau) => { const r = tao('rect', { x, y, width: w, height: h, rx: 10, style: `fill:${mau}22;stroke:${mau};stroke-width:3` }, cha); r.style.opacity = 0; return r; };

  return {
    /* ===== Series: list → cột có nhãn (cell 2–4) ===== */
    'series'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 980, [
        'doanh_thu = pd.Series([15, 20, 12, 30, 25],',
        '                      index=["T2", "T3", "T4", "T5", "T6"],',
        '                      name="doanh_thu")',
        'doanh_thu["T5"]',
        'doanh_thu.sum()',
      ], 24);
      const v = [15, 20, 12, 30, 25], nh = ['T2', 'T3', 'T4', 'T5', 'T6'];
      const CX = 1480, IX = 1320, y = i => 150 + i * 86;
      const tieuDe = nhanCot(svg, 1340, 52, 'list: chỉ có vị trí 0, 1, 2…', 'var(--mo)', 26);
      const viTri = v.map((_, i) => { const t = chuIdx(svg, i, 22); dd(t, { x: 1080 + i * 140, y: 150 }); return t; });
      const chips = v.map(x => oBang(svg, 110, 64, x, { fs: 32, vien: XANH, dam: 800 }));
      const so = v.map((_, i) => { const t = chuIdx(svg, i, 30); t.style.fill = XANH; return t; });
      const ten = nh.map(t => { const n = chuIdx(svg, t, 30); n.style.fill = XANH; return n; });
      const hIdx = nhanCot(svg, IX, 100, 'index', XANH, 24);
      const hVal = nhanCot(svg, CX, 100, 'giá trị', XANH, 24);
      const hTen = nhanCot(svg, CX, 590, 'Name: doanh_thu', 'var(--mo)', 24);
      const kq30 = oBang(svg, 100, 64, '30', { fs: 32, vien: VANG, dam: 800 });
      const kqTong = oBang(svg, 130, 70, '102', { fs: 34, vien: LUC, mauChu: LUC, dam: 800 });
      const nhanTong = nhanCot(svg, 1660, 380, '.sum()', LUC, 24);
      const bong = v.map(x => oBang(svg, 110, 64, x, { fs: 32, vien: XANH, dam: 800 }));
      const gt = loiGiai(svg, 0, 300, [
        ['list: một dãy giá trị, chỉ đánh số theo vị trí'],
        [M('pd.Series(list)') + ' dựng dãy thành một cột', 'bên trái là ' + T(XANH, 'nhãn (index)') + ': tự đánh 0, 1, 2…'],
        [M('index=[...]') + ' đặt nhãn riêng cho từng giá trị', M('name="doanh_thu"') + ' đặt tên cho cả cột'],
        [M('doanh_thu["T5"]') + ' tra theo nhãn → 30', 'giống tra dict bằng khóa'],
        [M('.sum()') + ' cộng cả cột, không cần vòng for', 'tương tự: ' + M('.mean()  .max()  .idxmax()')],
      ]);
      return st => {
        C.sang([-1, 0, 1, 3, 4][st]); C.phu(st === 2 ? 2 : -1);
        gt(st, 300);
        mo(tieuDe, st === 0);
        viTri.forEach(t => dd(t, { o: st === 0 ? 1 : 0 }));
        chips.forEach((n, i) => { dd(n, st === 0 ? { x: 1080 + i * 140, y: 90 } : { x: CX, y: y(i) }); mo(n.vien, st === 3 && i === 3); });
        so.forEach((t, i) => dd(t, { x: IX, y: y(i), o: st === 1 ? 1 : 0, tre: st === 1 ? 500 : 0 }));
        ten.forEach((t, i) => dd(t, { x: IX, y: y(i), o: st >= 2 ? 1 : 0, tre: st === 2 ? 300 : 0 }));
        [hIdx, hVal].forEach(t => mo(t, st >= 1, 500));
        mo(hTen, st >= 2, 300);
        dd(kq30, { x: 1660, y: y(3), o: st === 3 ? 1 : 0, tre: st === 3 ? 300 : 0 });
        bong.forEach((n, i) => dd(n, st === 4 ? { x: 1660, y: 430, o: 0, s: .4 } : { x: CX, y: y(i), o: 0 }));
        dd(kqTong, { x: 1660, y: 440, o: st === 4 ? 1 : 0, tre: st === 4 ? 500 : 0 });
        mo(nhanTong, st === 4, 500);
        ten.forEach((t, i) => { t.style.fill = st === 3 && i === 3 ? VANG : XANH; });
      };
    },

    /* ===== Hai cấu trúc: Series và DataFrame (sau cell 1) ===== */
    'cau-truc'(svg) {
      const y = r => 230 + r * 90;
      const nhanIdx = (cha, x, r) => { const t = chuIdx(cha, r, 30); t.style.fill = XANH; dd(t, { x, y: y(r) }); return t; };
      // Series
      const lopS = g(svg);
      nhanCot(lopS, 140, 150, 'nhãn', XANH, 24); nhanCot(lopS, 320, 150, 'giá trị', 'var(--mo)', 24);
      [15, 20, 12].forEach((v, r) => { nhanIdx(lopS, 140, r); const n = oBang(lopS, 150, 70, v, { fs: 32, vien: XANH, dam: 800 }); dd(n, { x: 320, y: y(r) }); });
      tao('path', { d: `M75 ${y(0) - 45} V${y(2) + 45}`, style: `stroke:${XANH};stroke-width:3;stroke-dasharray:6 6` }, lopS);
      chu(lopS, 240, 560, 'Series', { 'font-size': 48, style: 'fill:var(--chu);font-weight:800' });
      chu(lopS, 240, 600, 'một cột', { 'font-size': 26, style: 'fill:var(--mo);font-weight:600' });
      // DataFrame
      const lopD = g(svg); lopD.style.opacity = 0;
      const XI = 820, XS = 1030, XG = 1300;
      nhanCot(lopD, XI, 150, 'nhãn', XANH, 24);
      [['san_pham', XS, 240], ['gia', XG, 220]].forEach(([t, x, w]) => { const n = oBang(lopD, w, 60, t, { fs: 24, vien: XANH, dam: 800, nen: '#2f7fc11a' }); dd(n, { x, y: 150 }); });
      [['Laptop', '25000000'], ['Chuột', '350000'], ['Màn hình', '5500000']].forEach(([a, b], r) => {
        nhanIdx(lopD, XI, r);
        const n1 = oBang(lopD, 240, 70, a, { fs: 28, dam: 700 }); dd(n1, { x: XS, y: y(r) });
        const n2 = oBang(lopD, 220, 70, b, { fs: 28, dam: 700 }); dd(n2, { x: XG, y: y(r) });
      });
      tao('path', { d: `M755 ${y(0) - 45} V${y(2) + 45}`, style: `stroke:${XANH};stroke-width:3;stroke-dasharray:6 6` }, lopD);
      chu(lopD, 1060, 560, 'DataFrame', { 'font-size': 48, style: 'fill:var(--chu);font-weight:800' });
      chu(lopD, 1060, 600, 'một bảng, nhiều cột', { 'font-size': 26, style: 'fill:var(--mo);font-weight:600' });
      const muiSD = g(svg); muiSD.style.opacity = 0;
      chu(muiSD, 600, y(1) + 12, '→', { 'font-size': 60, style: 'fill:var(--mo);font-weight:800' });
      // nấc 3: một cột, một dòng
      const dCot = dai(svg, XG - 122, 112, 244, y(2) + 42 - 112, VANG);
      const nCot = chu(svg, XG, 495, 'một cột = một Series', { 'font-size': 26, style: `fill:${VANG};font-weight:800` }); nCot.style.opacity = 0;
      const dDong = dai(svg, XI - 50, y(1) - 42, XG + 120 - (XI - 50), 84, LUC);
      const nDong = chu(svg, XG + 140, y(1) + 10, '← một dòng = một đơn hàng', { 'text-anchor': 'start', 'font-size': 24, style: `fill:${LUC};font-weight:800` }); nDong.style.opacity = 0;
      const gt = loiGiai(svg, 0, 690, [
        [T(XANH, 'Nhãn') + ' (index) bên trái: pandas tự đánh 0, 1, 2… nếu mình không đặt. Bên phải là giá trị'],
        ['DataFrame = nhiều Series đứng cạnh nhau, ' + T(XANH, 'dùng chung một cột nhãn') + ', mỗi cột có tên'],
        [M('df["gia"]') + ' lấy một cột ra → được ' + T(VANG, 'một Series') + ' · mỗi dòng là ' + T(LUC, 'một bản ghi')],
      ], 30);
      return st => {
        gt(st, 300);
        mo(lopD, st >= 1, 300); mo(muiSD, st >= 1, 200);
        mo(dCot, st === 2, 200); mo(nCot, st === 2, 300);
        mo(dDong, st === 2, 700); mo(nDong, st === 2, 800);
      };
    },

    /* ===== Tính cả cột cùng lúc (cell 5) ===== */
    'vector'(svg) {
      const C = maCode(svg, 0, 0, 900, [
        '# Cách cũ: vòng for, từng phần tử một',
        'muc_tieu = []',
        'for x in [15, 20, 12, 30, 25]:',
        '    muc_tieu.append(x * 1.1)',
        '# Pandas: cả cột cùng lúc',
        'muc_tieu = doanh_thu * 1.1',
        'vuot = doanh_thu > 18',
      ], 24);
      const v = [15, 20, 12, 30, 25], kq = ['16.5', '22.0', '13.2', '33.0', '27.5'], nh = ['T2', 'T3', 'T4', 'T5', 'T6'];
      const XI = 1010, XV = 1150, XM = 1370, XB = 1590, y = i => 150 + i * 84;
      nhanCot(svg, XV, 70, 'doanh_thu', XANH, 24);
      const hM = nhanCot(svg, XM, 70, 'muc_tieu', LUC, 24);
      const hB = nhanCot(svg, XB, 70, 'vuot', LUC, 24);
      nh.forEach((t, i) => dd(chuIdx(svg, t, 26), { x: XI, y: y(i) }));
      const goc = v.map((x, i) => { const n = oBang(svg, 120, 62, x, { fs: 30, vien: XANH, dam: 800 }); dd(n, { x: XV, y: y(i) }); return n; });
      const forC = kq.map(x => oBang(svg, 130, 62, x, { fs: 30, vien: CAM, dam: 800 }));
      const pdC = kq.map(x => oBang(svg, 130, 62, x, { fs: 30, vien: LUC, dam: 800 }));
      const bC = v.map(x => oBool(svg, x > 18, 130, 62, 26));
      const nhan11 = chu(svg, (XV + XM) / 2, 52, '× 1.1', { 'font-size': 26, style: `fill:${LUC};font-weight:800` });
      const nhan18 = chu(svg, XB, 590, '> 18 ?', { 'font-size': 26, style: `fill:${LUC};font-weight:800;font-family:${MONO}` });
      const gt = loiGiai(svg, 0, 440, [
        ['Mục tiêu tuần sau: mỗi ngày tăng 10%'],
        ['Vòng for: lấy ' + T(CAM, 'từng giá trị một'), 'tính rồi thêm vào list, 5 vòng'],
        ['Pandas: ' + M('doanh_thu * 1.1'), T(LUC, 'cả cột tính cùng lúc'), ', không viết vòng lặp'],
        ['So sánh cũng chạy cho cả cột:', 'ra một cột ' + T(LUC, 'True') + ' / ' + T(DO, 'False') + ', dùng để lọc ở Phần 3'],
      ]);
      return st => {
        C.sang([-1, 3, 5, 6][st]); C.phu(st === 1 ? 2 : -1);
        gt(st, 300);
        goc.forEach((n, i) => mo(n.vien, st === 1, 0));
        forC.forEach((n, i) => dd(n, { x: XM, y: y(i), o: st === 1 ? 1 : 0, tre: st === 1 ? 300 + i * 550 : 0 }));
        pdC.forEach((n, i) => dd(n, st >= 2 ? { x: XM, y: y(i), o: 1, tre: 200 } : { x: XV, y: y(i), o: 0 }));
        bC.forEach((n, i) => dd(n, { x: XB, y: y(i), o: st >= 3 ? 1 : 0, tre: st === 3 ? 300 : 0 }));
        mo(hM, st >= 1); mo(hB, st >= 3); mo(nhan11, st === 2); mo(nhan18, st >= 3);
      };
    },

    /* ===== dict of list → DataFrame (cell 7) ===== */
    'dict-df'(svg) {
      const C = maCode(svg, 0, 0, 760, [
        'bang = pd.DataFrame({',
        '    "san_pham": ["Laptop", "Chuột", "Màn hình"],',
        '    "gia": [25_000_000, 350_000, 5_500_000],',
        '    "so_luong": [2, 10, 3],',
        '})',
        'bang',
      ], 23);
      const khoa = ['san_pham', 'gia', 'so_luong'];
      const gtri = [['Laptop', 'Chuột', 'Màn hình'], ['25000000', '350000', '5500000'], ['2', '10', '3']];
      const rong = [210, 210, 160], X0 = 940, IW = 70, RH = 78;
      const xs = []; let x = X0 + IW; rong.forEach(w => { xs.push(x + w / 2); x += w; });
      const cy = r => 120 + RH * (r + 1);
      const K = khoa.map((t, c) => oBang(svg, rong[c] - 10, RH - 12, t, { fs: 22, vien: XANH, dam: 800, nen: '#2f7fc11a' }));
      const V = gtri.map((ds, c) => ds.map(t => oBang(svg, rong[c] - 10, RH - 12, t, { fs: 24 })));
      const I = [0, 1, 2].map(r => { const t = chuIdx(svg, r, 26); dd(t, { x: X0 + IW / 2, y: cy(r) }); return t; });
      const dCot = dai(svg, xs[1] - 108, cy(-1) - 40, 216, RH * 4 + 4, LUC);
      const nhanS = chu(svg, xs[1], cy(2) + 80, 'một cột = một Series', { 'font-size': 26, style: `fill:${LUC};font-weight:800` });
      const ngoac = chu(svg, 860, 92, '{', { 'font-size': 110, style: 'fill:var(--mo);font-weight:300' });
      const gt = loiGiai(svg, 0, 380, [
        ['Dict: mỗi ' + T(XANH, 'khóa') + ' đi kèm một ' + T(VANG, 'list giá trị')],
        ['pd.DataFrame(dict):', 'khóa thành ' + T(XANH, 'tên cột'), 'list xếp dọc xuống thành cột'],
        ['Pandas tự thêm cột nhãn 0, 1, 2', 'mỗi dòng là một sản phẩm'],
        [T(LUC, 'Mỗi cột là một Series'), 'các Series đứng cạnh nhau,', 'dùng chung cột nhãn bên trái'],
      ]);
      return st => {
        C.sang([0, 1, 5, 5][st]); C.phu(st === 1 ? 3 : -1);
        gt(st, 300);
        mo(ngoac, st === 0);
        K.forEach((n, c) => dd(n, st === 0 ? { x: 990, y: 110 + c * 110 } : { x: xs[c], y: cy(-1), tre: c * 150 }));
        V.forEach((ds, c) => ds.forEach((n, r) => dd(n, st === 0 ? { x: 1180 + r * 200, y: 110 + c * 110, s: .9 } : { x: xs[c], y: cy(r), tre: c * 150 + 200 })));
        I.forEach(t => dd(t, { o: st >= 2 ? 1 : 0, tre: st === 2 ? 300 : 0 }));
        mo(dCot, st >= 3); mo(nhanS, st >= 3, 300);
      };
    },

    /* ===== list of dict → DataFrame (cell 8) ===== */
    'listdict-df'(svg) {
      const khoa = ['ma', 'san_pham', 'gia', 'so_luong'];
      const rows = [['DH01', 'Laptop', '25000000', '2'], ['DH02', 'Chuột', '350000', '10'], ['DH03', 'Màn hình', '5500000', '3'], ['DH04', 'Tai nghe', '1200000', '5']];
      const rong = [130, 200, 210, 150], X0 = 250, IW = 80, RH = 76;
      const xs = []; let x = X0 + IW; rong.forEach(w => { xs.push(x + w / 2); x += w; });
      const xL = X0 + IW - 30, xR = x + 20;
      const cy = r => 110 + RH * (r + 1);
      const C = maCode(svg, 1150, 0, 590, ['df_don = pd.DataFrame(don_hang)'], 26);
      const H = khoa.map((t, c) => { const n = oBang(svg, rong[c] - 10, RH - 12, t, { fs: 22, vien: XANH, dam: 800, nen: '#2f7fc11a' }); dd(n, { x: xs[c], y: cy(-1) }); return n; });
      const the = rows.map((row, r) => {
        const n = g(svg);
        n.khung = tao('rect', { x: xL, y: -62, width: xR - xL, height: 106, rx: 16, style: `fill:none;stroke:${VANG};stroke-width:3` }, n);
        n.ngoac = [chu(n, xL + 14, 14, '{', { 'font-size': 50, style: `fill:${VANG}` }), chu(n, xR - 14, 14, '}', { 'font-size': 50, style: `fill:${VANG}` })];
        n.khoa = khoa.map((k, c) => chu(n, xs[c], -36, k, { 'font-size': 18, style: `fill:${XANH};font-weight:700;font-family:${MONO}` }));
        row.forEach((t, c) => { const o = oBang(n, rong[c] - 10, RH - 14, t, { fs: 22 }); dd(o, { x: xs[c], y: 0 }); });
        return n;
      });
      const I = rows.map((_, r) => { const t = chuIdx(svg, r, 26); dd(t, { x: X0 + IW / 2 - 10, y: cy(r) }); return t; });
      const gt = loiGiai(svg, 1150, 200, [
        ['Mỗi đơn là một dict,', 'cả danh sách là list of dict', '(giống Buổi 3–4)'],
        ['Các khóa chung', 'thành ' + T(XANH, 'tên cột')],
        ['Mỗi dict thành ' + T(VANG, 'một dòng'), 'pandas tự đánh nhãn 0, 1, 2, 3'],
        [T(XANH, 'dict of list') + ': mỗi khóa → 1 cột', T(VANG, 'list of dict') + ': mỗi dict → 1 dòng', 'Cả hai đều ra cùng một bảng'],
      ], 30);
      return st => {
        C.sang(st >= 2 ? 0 : -1);
        gt(st, 300);
        H.forEach(n => dd(n, { o: st >= 1 ? 1 : 0, tre: st === 1 ? 200 : 0 }));
        the.forEach((n, r) => {
          dd(n, { x: 0, y: st >= 2 ? cy(r) : 260 + r * 135, tre: st === 2 ? r * 120 : 0 });
          n.khoa.forEach(t => mo(t, st === 0));
          mo(n.khung, st < 2); n.ngoac.forEach(t => mo(t, st < 2));
        });
        I.forEach(t => dd(t, { o: st >= 2 ? 1 : 0, tre: st === 2 ? 600 : 0 }));
      };
    },

    /* ===== Cột mới = cột × cột (cell 9) ===== */
    'cot-moi'(svg) {
      const C = maCode(svg, 0, 0, 1000, [
        'print(type(df_don["gia"]))',
        'df_don["thanh_tien"] = df_don["gia"] * df_don["so_luong"]',
        'print(f"Tổng doanh thu: {df_don[\'thanh_tien\'].sum():,}")',
        'df_don',
      ], 24);
      const B = bang(svg, {
        x0: 0, y0: 230, rong: [130, 210, 150, 230], rh: 74, iw: 60,
        hdr: ['ma', 'gia', 'so_luong', 'thanh_tien'],
        rows: [['DH01', '25000000', '2', '50000000'], ['DH02', '350000', '10', '3500000'], ['DH03', '5500000', '3', '16500000'], ['DH04', '1200000', '5', '6000000']],
      });
      const nhan = [0, 1, 2, 3].map(r => chu(svg, B.xs[1] + 105, B.cy(r) + 10, '×', { 'font-size': 30, style: `fill:${CAM};font-weight:800` }));
      const bang2 = [0, 1, 2, 3].map(r => chu(svg, B.xs[2] + 75, B.cy(r) + 10, '=', { 'font-size': 30, style: `fill:${LUC};font-weight:800` }));
      const tong = oBang(svg, 230, 66, '76,000,000', { fs: 26, vien: LUC, mauChu: LUC, dam: 800 });
      dd(tong, { x: B.xs[3], y: B.cy(4) + 30 });
      const nhanTong = chu(svg, B.xs[3] - 130, B.cy(4) + 40, '.sum() →', { 'text-anchor': 'end', 'font-size': 26, style: `fill:${LUC};font-weight:800;font-family:${MONO}` });
      const kieu = nhanCot(svg, B.xs[1], 210, "<class 'pandas.Series'>", XANH, 20);
      const gt = loiGiai(svg, 1020, 270, [
        ['Mỗi cột lấy ra là một Series', M('type(...)') + ' cho thấy điều đó'],
        ['Cột × cột: nhân ' + T(CAM, 'theo từng dòng'), 'dòng 0 với dòng 0, dòng 1 với dòng 1…', 'cả cột cùng lúc, không cần for'],
        ['Gán vào tên cột chưa có', '→ pandas ' + T(LUC, 'thêm cột mới') + ' vào bảng'],
        [M('.sum()') + ' cộng cả cột: 76,000,000', 'Buổi 4 phải viết ' + T(LUC, 'vòng for') + ',', 'giờ chỉ một dòng'],
      ], 30);
      return st => {
        C.sang([0, 1, 1, 2][st]);
        gt(st, 300);
        mo(kieu, st === 0);
        [0, 1, 2, 3].forEach(r => { mo(B.C[r][1].vien, st === 0 || st === 1); mo(B.C[r][2].vien, st === 1); mo(nhan[r], st >= 1); mo(bang2[r], st >= 2); dd(B.C[r][3], { o: st >= 2 ? 1 : 0, tre: st === 2 ? 300 + r * 120 : 0 }); });
        mo(B.C[0][1].vien, st <= 1);
        dd(B.H[3], { o: st >= 2 ? 1 : 0 });
        dd(tong, { o: st >= 3 ? 1 : 0, tre: st === 3 ? 300 : 0 }); mo(nhanTong, st >= 3, 300);
      };
    },

    /* ===== df["cot"] ra Series, df[["a","b"]] ra DataFrame (cell 15–16) ===== */
    'ngoac'(svg) {
      const C = maCode(svg, 0, 0, 1100, [
        'df["Ten_San_Pham"]',
        'df[["Ma_Don_Hang", "Ten_San_Pham", "Don_Gia"]]',
      ], 26);
      const hdr = ['Ma_Don_Hang', 'Ten_San_Pham', 'Don_Gia', 'Kenh_Ban_Hang'];
      const rows = [['DH001', 'Màn hình LG 27 inch', '5500000', 'Đại lý'], ['DH002', 'Bàn phím cơ Logitech', '1800000', 'Online'], ['DH003', 'iPhone 15 Pro', '28000000', 'Showroom']];
      const rong = [170, 270, 160, 190];
      const B = bang(svg, { x0: 0, y0: 200, rong, rh: 70, iw: 50, hdr, rows, fs: 21 });
      // bản sao: một cột → Series
      const RX = 1080, sX = RX + 60 + 135;
      const sI = [0, 1, 2].map(r => chuIdx(svg, r, 22));
      const sV = rows.map(r => oBang(svg, 262, 60, r[1], { fs: 21 }));
      const sTen = nhanCot(svg, sX, B.cy(2) + 70, 'Name: Ten_San_Pham', 'var(--mo)', 22);
      // bản sao: ba cột → DataFrame
      const chon = [0, 1, 2], rr = [170, 270, 160];
      const dxs = []; let x = RX + 50; rr.forEach(w => { dxs.push(x + w / 2); x += w; });
      const dH = chon.map((c, k) => oBang(svg, rr[k] - 8, 60, hdr[c], { fs: 19, vien: XANH, dam: 800, nen: '#2f7fc11a' }));
      const dC = rows.map(row => chon.map((c, k) => oBang(svg, rr[k] - 8, 60, row[c], { fs: 21 })));
      const dI = [0, 1, 2].map(r => chuIdx(svg, r, 22));
      const loai = nhieuNhan(svg, 1400, 150, [['Series', XANH], ['DataFrame', LUC]]);
      const gt = loiGiai(svg, 0, 540, [
        ['Bảng có 4 cột. Muốn lấy cột nào thì gọi tên cột trong ngoặc vuông'],
        [M('df["Ten_San_Pham"]') + ': một tên cột → ' + T(XANH, 'Series') + ' (một cột, không có ô tiêu đề)'],
        [M('df[[ ... ]]') + ': ngoặc trong là ' + T(LUC, 'một list tên cột') + ' → ' + T(LUC, 'DataFrame'), 'Lấy được nhiều cột, đúng thứ tự trong list'],
      ], 30);
      return st => {
        C.sang(st === 0 ? -1 : st - 1);
        gt(st, 300); loai(st - 1);
        B.C.forEach(row => row.forEach((n, c) => mo(n.vien, (st === 1 && c === 1) || (st === 2 && c < 3))));
        B.H.forEach((n, c) => mo(n.vien, (st === 1 && c === 1) || (st === 2 && c < 3)));
        sI.forEach((t, r) => dd(t, st === 1 ? { x: RX + 30, y: B.cy(r), o: 1, tre: 300 } : { x: B.xs[0] - 140, y: B.cy(r), o: 0 }));
        sV.forEach((n, r) => dd(n, st === 1 ? { x: sX, y: B.cy(r), o: 1, tre: 300 } : { x: B.xs[1], y: B.cy(r), o: 0 }));
        mo(sTen, st === 1, 600);
        dH.forEach((n, k) => dd(n, st === 2 ? { x: dxs[k], y: B.cy(-1), o: 1, tre: 300 } : { x: B.xs[chon[k]], y: B.cy(-1), o: 0 }));
        dC.forEach((row, r) => row.forEach((n, k) => dd(n, st === 2 ? { x: dxs[k], y: B.cy(r), o: 1, tre: 300 } : { x: B.xs[chon[k]], y: B.cy(r), o: 0 })));
        dI.forEach((t, r) => dd(t, { x: RX + 25, y: B.cy(r), o: st === 2 ? 1 : 0, tre: st === 2 ? 300 : 0 }));
      };
    },

    /* ===== loc[0:2, [cột]] (cell 18) ===== */
    'loc'(svg) {
      const C = maCode(svg, 0, 0, 1500, ['print(len(df.loc[0:2]), "dòng với loc[0:2] ·", len(df.iloc[0:2]), "dòng với iloc[0:2]")', 'df.loc[0:2, ["Ma_Don_Hang", "Ten_Nhan_Vien", "Don_Gia"]]'], 24);
      const hdr = ['Ma_Don_Hang', 'Ten_Nhan_Vien', 'Kenh_Ban_Hang', 'Don_Gia'];
      const rows = [['DH001', 'Trần Thị Bình', 'Đại lý', '5500000'], ['DH002', 'Phạm Hoàng Dũng', 'Online', '1800000'], ['DH003', 'nguyễn văn an', 'Showroom', '28000000'], ['DH004', 'Trần Thị Bình', 'Online', '25000000'], ['DH005', 'Trần Thị Bình', 'Đại lý', '28000000']];
      const rong = [170, 230, 190, 160], RH = 66;
      const B = bang(svg, { x0: 0, y0: 130, rong, rh: RH, iw: 50, hdr, rows, fs: 21 });
      const W = 50 + 750;
      const dDong = dai(svg, 4, B.cy(0) - RH / 2 + 2, W - 8, RH * 3 - 4, VANG);
      const cotChon = [0, 1, 3];
      const dCot = cotChon.map(c => dai(svg, B.xs[c] - rong[c] / 2 + 2, B.cy(-1) - RH / 2 + 2, rong[c] - 4, RH * 6 - 4, XANH));
      const RX = 1000, rr = [170, 230, 160];
      const rxs = []; let x = RX + 50; rr.forEach(w => { rxs.push(x + w / 2); x += w; });
      const kH = cotChon.map((c, k) => oBang(svg, rr[k] - 8, RH - 10, hdr[c], { fs: 19, vien: XANH, dam: 800, nen: '#2f7fc11a' }));
      const kC = [0, 1, 2].map(r => cotChon.map((c, k) => oBang(svg, rr[k] - 8, RH - 10, rows[r][c], { fs: 21 })));
      const kI = [0, 1, 2].map(r => chuIdx(svg, r, 22));
      const ngoac = (x, r0, r1, mau) => tao('path', { d: `M${x} ${B.cy(r0) - RH / 2 + 6} h18 V${B.cy(r1) + RH / 2 - 6} h-18`, style: `fill:none;stroke:${mau};stroke-width:4` }, svg);
      const soSanh = g(svg); soSanh.style.opacity = 0;
      soSanh.appendChild(ngoac(W + 20, 0, 2, VANG)); soSanh.appendChild(ngoac(W + 70, 0, 1, LUC));
      const nhanSS = (y, html) => { const t = chu(soSanh, W + 110, y, '', { 'text-anchor': 'start', 'font-size': 28, style: 'fill:var(--chu);font-weight:700' }); t.innerHTML = html; };
      nhanSS(B.cy(0) + 40, M('iloc[0:2]') + ': ' + T(LUC, 'vị trí 0, 1') + ' → 2 dòng, như cắt list');
      nhanSS(B.cy(2) + 10, M('loc[0:2]') + ': ' + T(VANG, 'nhãn 0, 1, 2') + ' → 3 dòng');
      const nhanD = chu(svg, W + 20, B.cy(1) + 10, '0:2', { 'text-anchor': 'start', 'font-size': 32, style: `fill:${VANG};font-weight:800;font-family:${MONO}` });
      const gt = loiGiai(svg, 0, 560, [
        [M('df.loc[dòng, cột]') + ': chọn theo ' + T(VANG, 'nhãn dòng') + ' và ' + T(XANH, 'tên cột')],
        [M('0:2') + ' lấy dòng có nhãn 0, 1 ' + T(DO, 'và cả 2'), 'Khác cắt list ' + M('[0:2]') + ' chỉ lấy 0, 1: loc tính theo nhãn, lấy đến hết nhãn cuối'],
        ['List tên cột chọn đúng 3 cột, bỏ qua cột Kenh_Ban_Hang'],
        ['Kết quả là phần giao của dòng đã chọn và cột đã chọn: một bảng nhỏ 3 × 3'],
        [M('loc') + ' theo ' + T(VANG, 'nhãn') + ': lấy cả nhãn cuối · ' + M('iloc') + ' theo ' + T(LUC, 'vị trí') + ': bỏ vị trí cuối', 'Dòng print ở đầu ô chứng minh: 3 dòng so với 2 dòng'],
      ], 30);
      return st => {
        C.sang(st === 4 ? 0 : st >= 1 ? 1 : -1);
        gt(st, 300);
        mo(soSanh, st === 4, 300);
        mo(dDong, st === 1 || st === 2); mo(nhanD, st === 1 || st === 2);
        dCot.forEach(r => mo(r, st === 2));
        [0, 1, 2].forEach(r => cotChon.forEach(c => mo(B.C[r][c].vien, st === 3)));
        kH.forEach((n, k) => dd(n, st === 3 ? { x: rxs[k], y: B.cy(-1), o: 1, tre: 300 } : { x: B.xs[cotChon[k]], y: B.cy(-1), o: 0 }));
        kC.forEach((row, r) => row.forEach((n, k) => dd(n, st === 3 ? { x: rxs[k], y: B.cy(r), o: 1, tre: 300 } : { x: B.xs[cotChon[k]], y: B.cy(r), o: 0 })));
        kI.forEach((t, r) => dd(t, { x: RX + 25, y: B.cy(r), o: st === 3 ? 1 : 0, tre: st === 3 ? 300 : 0 }));
      };
    },

    /* ===== Lọc: điều kiện → cột True/False → giữ dòng True (cell 19) ===== */
    'loc-dk'(svg) {
      const C = maCode(svg, 0, 0, 1000, [
        'dieu_kien = df["Don_Gia"] > 20_000_000',
        'don_dat = df[dieu_kien]',
      ], 26);
      const hdr = ['Ma_Don_Hang', 'Ten_San_Pham', 'Don_Gia'];
      const rows = [['DH001', 'Màn hình LG 27 inch', '5500000'], ['DH002', 'Bàn phím cơ Logitech', '1800000'], ['DH003', 'iPhone 15 Pro', '28000000'], ['DH004', 'Laptop Dell XPS', '25000000'], ['DH005', 'iPhone 15 Pro', '28000000'], ['DH006', 'iPhone 15 Pro', '28000000']];
      const dung = [false, false, true, true, true, true];
      const rong = [160, 280, 160], RH = 66;
      const B = bang(svg, { x0: 0, y0: 140, rong, rh: RH, iw: 50, hdr, rows, fs: 21 });
      const XB = 790;
      const hB = oBang(svg, 150, RH - 10, 'dieu_kien', { fs: 19, vien: LUC, dam: 800, nen: '#1f9d6b18' }); dd(hB, { x: XB, y: B.cy(-1) });
      const bC = dung.map((v, r) => { const n = oBool(svg, v, 150, RH - 10, 22); dd(n, { x: XB, y: B.cy(r) }); return n; });
      const so = nhanCot(svg, B.xs[2], B.cy(5) + 64, '> 20_000_000 ?', CAM, 24);
      const RX = 960, xs2 = [RX + 50 + 80, RX + 50 + 160 + 140, RX + 50 + 440 + 80];
      const giu = [2, 3, 4, 5];
      const kH = hdr.map((t, c) => oBang(svg, rong[c] - 8, RH - 10, t, { fs: 19, vien: XANH, dam: 800, nen: '#2f7fc11a' }));
      const kC = giu.map(r => rows[r].map((t, c) => oBang(svg, rong[c] - 8, RH - 10, t, { fs: 21 })));
      const kI = giu.map(r => chuIdx(svg, r, 24));
      const gt = loiGiai(svg, 960, 140, [
        ['Câu hỏi: đơn nào có', 'đơn giá trên 20 triệu?'],
        ['So sánh cả cột ' + M('Don_Gia'), 'ra cột ' + T(LUC, 'True') + ' / ' + T(DO, 'False'), 'mỗi dòng một giá trị'],
        [M('df[dieu_kien]') + ': đặt cột', 'True/False vào ngoặc vuông', T(DO, 'False') + ' → bỏ dòng', T(LUC, 'True') + ' → giữ dòng'],
        [],
      ], 30);
      const gt2 = loiGiai(svg, 960, 560, [[], [], [], ['Bảng mới giữ ' + T(VANG, 'nhãn cũ') + ' 2, 3, 4, 5', 'không đánh số lại từ 0']], 28);
      return st => {
        C.sang([-1, 0, 1, 1][st]);
        gt(st, 300); gt2(st, 600);
        B.C.forEach((row, r) => { mo(row[2].vien, st === 1); row.forEach(n => dd(n, { o: st >= 2 && !dung[r] ? .25 : 1 })); mo(row[0].vien, st === 2 && dung[r]); });
        B.I.forEach((t, r) => dd(t, { o: st >= 2 && !dung[r] ? .25 : 1 }));
        dd(hB, { o: st >= 1 ? 1 : 0 }); mo(so, st === 1);
        bC.forEach((n, r) => dd(n, { o: st >= 1 ? (st >= 2 && !dung[r] ? .4 : 1) : 0, tre: st === 1 ? 300 + r * 100 : 0 }));
        kH.forEach((n, c) => dd(n, st === 3 ? { x: xs2[c], y: B.cy(-1), o: 1, tre: 200 } : { x: B.xs[c], y: B.cy(-1), o: 0 }));
        kC.forEach((row, k) => row.forEach((n, c) => dd(n, st === 3 ? { x: xs2[c], y: B.cy(k), o: 1, tre: 200 + k * 120 } : { x: B.xs[c], y: B.cy(giu[k]), o: 0 })));
        kI.forEach((t, k) => dd(t, st === 3 ? { x: RX + 25, y: B.cy(k), o: 1, tre: 200 + k * 120 } : { x: 25, y: B.cy(giu[k]), o: 0 }));
      };
    },

    /* ===== & và | (cell 20) ===== */
    'va-hoac'(svg) {
      const C = maCode(svg, 0, 0, 1740, ['vip_online = df[(df["Loai_Khach_Hang"] == "VIP") & (df["Kenh_Ban_Hang"] == "Online")]'], 25);
      const loai = ['VIP', 'VIP', 'VIP', 'Cá nhân', 'Cá nhân', 'VIP'], kenh = ['Đại lý', 'Online', 'Showroom', 'Online', 'Đại lý', 'Online'];
      const A = loai.map(x => x === 'VIP'), Bv = kenh.map(x => x === 'Online');
      const B = bang(svg, { x0: 0, y0: 110, rong: [180, 170], rh: 66, iw: 50, hdr: ['Loai_Khach_Hang', 'Kenh_Ban_Hang'], rows: loai.map((x, i) => [x, kenh[i]]), fs: 21 });
      const cot = [[480, 'là VIP?', A], [660, 'là Online?', Bv], [880, 'VIP & Online', A.map((a, i) => a && Bv[i])], [1100, 'VIP | Online', A.map((a, i) => a || Bv[i])]];
      const cols = cot.map(([x, t, ds], k) => {
        const h = oBang(svg, k >= 2 ? 190 : 160, 56, t, { fs: 19, vien: k === 2 ? CAM : k === 3 ? XANH : LUC, dam: 800, nen: 'var(--the)' }); dd(h, { x, y: B.cy(-1) });
        const cs = ds.map((v, r) => { const n = oBool(svg, v, 150, 54, 22); dd(n, { x, y: B.cy(r) }); return n; });
        return [h, cs];
      });
      const gt = loiGiai(svg, 1240, 150, [
        ['Hai điều kiện,', 'mỗi cái ra một cột True/False'],
        ['Điều kiện 1:', M('Loai_Khach_Hang == "VIP"')],
        ['Điều kiện 2:', M('Kenh_Ban_Hang == "Online"')],
        [T(CAM, '&') + ' (VÀ): True khi', T(CAM, 'cả hai') + ' đều True', '→ dòng 1 và dòng 5'],
        [T(XANH, '|') + ' (HOẶC): True khi', T(XANH, 'ít nhất một') + ' cái True'],
      ], 30);
      const luuY = loiGiai(svg, 1240, 560, [[], [], [], ['Mỗi điều kiện bọc trong', T(DO, 'ngoặc tròn') + '. Không dùng', M('and') + ' / ' + M('or') + ' với cột'], ['Mỗi điều kiện bọc trong', T(DO, 'ngoặc tròn') + '. Không dùng', M('and') + ' / ' + M('or') + ' với cột']], 28);
      return st => {
        C.sang(st >= 1 ? 0 : -1);
        gt(st, 300); luuY(st, 300);
        cols.forEach(([h, cs], k) => { const hien = st >= k + 1; dd(h, { o: hien ? 1 : 0 }); cs.forEach((n, r) => dd(n, { o: hien ? 1 : 0, tre: st === k + 1 ? 300 + r * 80 : 0 })); });
        B.C.forEach((row, r) => { mo(row[0].vien, st === 1 && A[r]); mo(row[1].vien, st === 2 && Bv[r]); });
      };
    },

    /* ===== drop trả về bảng mới, phải gán lại (cell 24) ===== */
    'gan-lai'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 940, [
        'df.drop(columns="Cot_Rac_Can_Xoa")',
        'print("Chưa gán lại:", df.shape)',
        'df = df.drop(columns="Cot_Rac_Can_Xoa")',
        'print("Đã gán lại:", df.shape)',
      ], 25);
      const kq = ketQua(svg, 0, C.h + 30, 940, ['Chưa gán lại: (100, 11)', 'Đã gán lại: (100, 10)'], 28);
      function bangNho(soCot, cotDo) {
        const n = g(svg), W = 300, H = 230;
        tao('rect', { x: -W / 2, y: -H / 2, width: W, height: H, rx: 14, style: 'fill:var(--the);stroke:var(--mo);stroke-width:3' }, n);
        const cw = (W - 20) / soCot;
        for (let k = 0; k < soCot; k++) {
          tao('rect', { x: -W / 2 + 10 + k * cw + 2, y: -H / 2 + 14, width: cw - 4, height: H - 28, rx: 4, style: `fill:${k === cotDo ? '#e5533d55' : '#2f7fc126'};stroke:none` }, n);
        }
        chu(n, 0, H / 2 + 44, `100 dòng × ${soCot} cột`, { 'font-size': 26, style: 'fill:var(--chu);font-weight:800' });
        return n;
      }
      const goc = bangNho(11, 10), moi1 = bangNho(10, -1), moi2 = bangNho(10, -1);
      dd(goc, { x: 1170, y: 380 });
      const ten = g(svg);
      chu(ten, 0, -14, 'df', { 'font-size': 40, style: `fill:#d6338a;font-weight:800;font-family:${MONO}` });
      tao('path', { d: 'M-16 0 L16 0 L0 26 Z', style: 'fill:#d6338a' }, ten);
      const mat = chu(svg, 1540, 610, 'không ai giữ → mất', { 'font-size': 26, style: `fill:${DO};font-weight:800` });
      const nhanMoi = chu(svg, 1540, 200, 'bảng mới', { 'font-size': 26, style: `fill:${LUC};font-weight:800` });
      const gt = loiGiai(svg, 0, 470, [
        ['Biến ' + M('df') + ' đang trỏ vào bảng 11 cột', 'cột cuối là cột rác'],
        [M('df.drop(...)') + ' tạo ra ' + T(LUC, 'một bảng mới') + ' 10 cột', 'nhưng không gán cho biến nào', '→ bảng mới mất, ' + M('df') + ' vẫn 11 cột'],
        [M('df = df.drop(...)') + ': ' + T(LUC, 'gán lại'), M('df') + ' chuyển sang trỏ vào bảng mới', 'Giống Buổi 4: kết quả ra qua return, muốn giữ thì gán'],
      ], 30);
      return st => {
        C.sang([-1, 0, 2][st]); C.phu(st >= 1 ? (st === 1 ? 1 : 3) : -1);
        kq(st, 500); gt(st, 300);
        dd(moi1, { x: 1540, y: 380, o: st === 1 ? .35 : 0, tre: st === 1 ? 300 : 0 });
        dd(moi2, { x: 1540, y: 380, o: st === 2 ? 1 : 0, tre: st === 2 ? 200 : 0 });
        dd(goc, { o: st === 2 ? .25 : 1, tre: st === 2 ? 700 : 0 });
        dd(ten, { x: st === 2 ? 1540 : 1170, y: 220, tre: st === 2 ? 500 : 0 });
        mo(mat, st === 1, 1100); mo(nhanMoi, st === 1, 0);
      };
    },

    /* ===== Ô trống: isna → dropna → fillna (cell 23, 26–27) ===== */
    'o-trong'(svg) {
      const C = maCode(svg, 0, 0, 1100, [
        'df = df.dropna(subset=["Ten_Nhan_Vien"])',
        'df["Chiet_Khau_Phan_Tram"] = df["Chiet_Khau_Phan_Tram"].fillna(0)',
        'df["Phong_Ban"] = df["Phong_Ban"].fillna("Chưa rõ")',
        'df["So_Luong"] = df["So_Luong"].fillna(1)',
      ], 23);
      const hdr = ['Ma_Don_Hang', 'Ten_Nhan_Vien', 'Phong_Ban', 'So_Luong', 'Chiet_Khau_Phan_Tram'];
      const rows = [['DH013', 'Vũ Thị Hạnh', 'NaN', '8.0', '20.0'], ['DH021', 'Lê Văn Cúc', 'Kinh doanh 2', '6.0', 'NaN'], ['DH038', 'NaN', 'Kinh doanh 2', '8.0', '5.0'], ['DH046', 'Trần Thị Bình', 'Kinh doanh 1', 'NaN', '20.0']];
      const rong = [160, 220, 190, 130, 250], RH = 70;
      const B = bang(svg, { x0: 0, y0: 230, rong, rh: RH, iw: 50, hdr, rows, idx: [12, 20, 37, 45], fs: 21 });
      const nan = [[0, 2, 'Chưa rõ'], [1, 4, '0.0'], [3, 3, '1.0']];
      const dien = nan.map(([r, c, t]) => oBang(svg, rong[c] - 8, RH - 10, t, { fs: 21, vien: LUC, mauChu: LUC, dam: 800, nen: '#1f9d6b18' }));
      B.C.forEach(row => row.forEach(n => { if (n.chu.textContent === 'NaN') n.vien.style.stroke = DO; }));
      const gach = tao('path', { d: `M10 ${B.cy(2)} H${50 + 950}`, style: `stroke:${DO};stroke-width:5;opacity:0` }, svg);
      const viTri = st => [0, 1, 2, 3].map(r => (st >= 3 && r === 3 ? B.cy(2) : B.cy(r)));
      const gt = loiGiai(svg, 1130, 20, [
        ['4 đơn có ô trống (NaN),', M('df.isna().sum()') + ' đếm', 'số ô trống từng cột'],
        ['Ô trống tô đỏ: mỗi cột', 'cần một cách xử lý riêng'],
        [M('dropna') + ': không biết tên', 'nhân viên thì không tính', 'được doanh số → ' + T(DO, 'xóa dòng')],
        [M('fillna') + ': ' + T(LUC, 'điền giá trị hợp lý'), 'chiết khấu trống → 0', 'phòng ban → "Chưa rõ"', 'số lượng → 1', 'dòng 37 đã bị xóa'],
      ], 28);
      return st => {
        C.sang([-1, -1, 0, 1][st]); C.phu(st === 3 ? 3 : -1);
        gt(st, 300);
        const ys = viTri(st);
        B.C.forEach((row, r) => row.forEach((n, c) => { dd(n, { y: ys[r], o: (st >= 3 && (r === 2 || n.chu.textContent === 'NaN')) ? 0 : st === 2 && r === 2 ? .3 : 1 }); mo(n.vien, st === 1 && n.chu.textContent === 'NaN'); }));
        B.I.forEach((t, r) => dd(t, { y: ys[r], o: st >= 3 && r === 2 ? 0 : st === 2 && r === 2 ? .3 : 1 }));
        mo(gach, st === 2);
        dien.forEach((n, k) => { const [r, c] = nan[k]; dd(n, { x: B.xs[c], y: ys[r], o: st >= 3 ? 1 : 0, tre: st === 3 ? 300 + k * 250 : 0 }); });
      };
    },

    /* ===== apply: hàm chạy trên từng ô (cell 29) ===== */
    'apply'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 1100, [
        'def chuan_hoa_ten(ten):',
        '    return ten.strip().title()',
        '',
        'df["Ten_Nhan_Vien"] = df["Ten_Nhan_Vien"].apply(chuan_hoa_ten)',
      ], 23);
      const vao = ['" nguyễn văn an "', '"TRẦN THỊ BÌNH"', '"lê văn cúc"', '"Vũ Thị Hạnh"'];
      const ra = ['"Nguyễn Văn An"', '"Trần Thị Bình"', '"Lê Văn Cúc"', '"Vũ Thị Hạnh"'];
      const XV = 200, XM = 830, XR = 1440, y = i => 330 + i * 100;
      nhanCot(svg, XV, 270, 'trước', 'var(--mo)', 24); nhanCot(svg, XR, 270, 'sau', LUC, 24);
      vao.forEach((t, i) => { const n = oBang(svg, 340, 70, t, { fs: 24, vien: CAM }); dd(n, { x: XV, y: y(i) }); });
      const may = g(svg);
      tao('rect', { x: XM - 190, y: 380, width: 380, height: 200, rx: 26, style: `fill:var(--the);stroke:${XANH};stroke-width:4` }, may);
      chu(may, XM, 470, 'chuan_hoa_ten', { 'font-size': 30, style: `fill:${XANH};font-weight:800;font-family:${MONO}` });
      chu(may, XM, 520, '.strip().title()', { 'font-size': 24, style: `fill:var(--mo);font-weight:700;font-family:${MONO}` });
      muiTen(svg, `M${XV + 190} 480 H${XM - 200}`); muiTen(svg, `M${XM + 200} 480 H${XR - 190}`);
      const dang = vao.map(t => oBang(svg, 340, 70, t, { fs: 24, vien: VANG }));
      const kq = ra.map(t => oBang(svg, 300, 70, t, { fs: 24, vien: LUC, mauChu: LUC, dam: 800 }));
      const gt = loiGiai(svg, 1150, 40, [
        [M('.apply(ham)') + ': đưa ' + T(VANG, 'từng ô'), 'của cột vào hàm'],
        ['Ô 1 vào hàm: bỏ khoảng trắng', 'thừa, viết hoa chữ đầu'], ['Ô 2…'], ['Ô 3…'],
        ['Giá trị ' + M('return') + ' của mỗi lần', 'gom lại thành ' + T(LUC, 'cột mới')],
        ['Giống vòng for viết sẵn,', 'gán lại vào cột cũ: 8 cách viết', 'tên còn 5 tên đúng'],
      ], 28);
      return st => {
        C.sang(st >= 1 ? 3 : -1); C.phu(st >= 1 && st <= 4 ? 1 : -1, 200);
        gt(st, 200);
        dang.forEach((n, i) => dd(n, i === st - 1 ? { x: XM, y: 330, o: 1, s: .8, tre: 100 } : i < st - 1 ? { x: XM, y: 330, o: 0, s: .8 } : { x: XV, y: y(i), o: 0 }));
        kq.forEach((n, i) => dd(n, { x: XR, y: y(i), o: i < st ? 1 : 0, tre: i === st - 1 ? 800 : 0 }));
      };
    },

    /* ===== def → lambda (cell 30) ===== */
    'lambda'(svg) {
      const FS = 46, CW = FS * .55, X0 = 70, Y1 = 150, Y2 = 230;
      tao('rect', { x: 0, y: 60, width: 1100, height: 240, rx: 18, style: 'fill:#1e1f26' }, svg);
      const manh = (s) => { const t = tao('text', { x: 0, y: 0, 'font-size': FS, style: `font-family:${MONO};white-space:pre` }, svg); toMau(t, s); return t; };
      const pDef = manh('def doi('), pGia = manh('gia'), pDong = manh('):'), pHai = manh(':'), pLam = manh('lambda '), pRet = manh('return '), pBt = manh('gia / 1_000_000');
      const dungLop = g(svg);
      maCode(dungLop, 0, 400, 1100, ['df["Gia_Trieu"] = df["Don_Gia"].apply(lambda gia: gia / 1_000_000)'], 26);
      const gt = loiGiai(svg, 1160, 100, [
        ['Hàm một dòng viết bằng def:', 'nhận ' + M('gia') + ', trả về', M('gia / 1_000_000')],
        ['Bỏ ' + M('def') + ' và tên hàm,', 'thay bằng chữ ' + T('#c586c0', 'lambda'), 'bỏ ngoặc tròn quanh tham số'],
        ['Bỏ ' + M('return') + ': lambda', T(LUC, 'tự trả về') + ' giá trị của', 'biểu thức sau dấu hai chấm'],
        ['Viết thẳng vào ' + M('apply()'), 'không cần đặt tên hàm', T(CAM, 'Hàm nhiều dòng, có if/elif') + ':', 'vẫn viết bằng def'],
      ], 30);
      return st => {
        gt(st, 300);
        const lam = st >= 1, gon = st >= 2;
        dd(pDef, { x: X0, y: Y1, o: lam ? 0 : 1, tre: lam ? 400 : 0 });
        dd(pLam, { x: X0, y: Y1, o: lam ? 1 : 0, tre: lam ? 500 : 0 });
        dd(pGia, { x: X0 + (lam ? 7 : 8) * CW, y: Y1, tre: lam ? 500 : 0 });
        dd(pDong, { x: X0 + 11 * CW, y: Y1, o: lam ? 0 : 1 });
        dd(pHai, { x: X0 + 10 * CW, y: Y1, o: lam ? 1 : 0, tre: lam ? 500 : 0 });
        dd(pRet, { x: X0 + 4 * CW, y: Y2, o: gon ? 0 : 1, tre: gon ? 300 : 0 });
        dd(pBt, gon ? { x: X0 + 12 * CW, y: Y1, tre: 600 } : { x: X0 + 11 * CW, y: Y2 });
        mo(dungLop, st >= 3, 300);
      };
    },
  };

  /* Nhãn đổi theo nấc (vd. "Series" rồi "DataFrame") */
  function nhieuNhan(cha, x, y, ds) {
    const ts = ds.map(([t, m]) => { const e = chu(cha, x, y, t, { 'font-size': 34, style: `fill:${m};font-weight:800` }); e.style.opacity = 0; return e; });
    return k => ts.forEach((t, i) => dat(t, { o: i === k ? 1 : 0 }));
  }
});
