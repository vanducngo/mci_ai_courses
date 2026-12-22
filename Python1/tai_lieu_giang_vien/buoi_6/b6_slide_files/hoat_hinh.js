/* Hoạt hình riêng của Buổi 6 Python LV1 (groupby, agg, apply theo nhóm, pivot_table). Khung dùng chung: _chung/slide_engine/hoat_hinh.js
   Bộ hàm vẽ (maCode, ketQua, oBang, bang...) chép từ Buổi 5. Số liệu trong hình lấy đúng output của b6_thuchanh_trenlop_giangvien.ipynb
   (bảng don 8 đơn và smarttech_sales.csv). */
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
    const id = goc.dataset.mt = 'mt-b6-' + document.querySelectorAll('marker').length;
    const defs = tao('defs', {}, goc);
    const m = tao('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
    tao('path', { d: 'M0 0 L10 5 L0 10 z', style: 'fill:var(--mo)' }, m);
  }
  const muiTen = (cha, d, a = {}) => tao('path', { d, style: 'fill:none;stroke:var(--mo);stroke-width:4;stroke-linecap:round;stroke-linejoin:round', 'marker-end': `url(#${(cha.ownerSVGElement || cha).dataset.mt})`, ...a }, cha);
  const T = (mau, s) => `<tspan style="fill:${mau};font-weight:800">${s}</tspan>`;
  const M = s => `<tspan style="font-family:${MONO};font-weight:800">${s}</tspan>`;
  /* Dải màu phủ một vùng (tô dòng/cột) */
  const dai = (cha, x, y, w, h, mau) => { const r = tao('rect', { x, y, width: w, height: h, rx: 10, style: `fill:${mau}22;stroke:${mau};stroke-width:3` }, cha); r.style.opacity = 0; return r; };

  const MAU6 = [VANG, XANH, DO, LUC, CAM, '#8e5bd6'];
  const DON = [['DH1', 'An', 'Online', 12], ['DH2', 'Bình', 'Cửa hàng', 30], ['DH3', 'An', 'Cửa hàng', 8], ['DH4', 'Cúc', 'Online', 25],
    ['DH5', 'Bình', 'Online', 15], ['DH6', 'An', 'Online', 20], ['DH7', 'Cúc', 'Cửa hàng', 10], ['DH8', 'Bình', 'Online', 5]];
  const vienMau = (n, m) => { n.khung.style.stroke = m || ''; n.khung.style.strokeWidth = m ? 3 : ''; };
  const khung = (cha, x, y, w, h, mau, ten) => {
    const n = g(cha);
    tao('rect', { x, y, width: w, height: h, rx: 16, style: `fill:${mau}12;stroke:${mau};stroke-width:3;stroke-dasharray:10 7` }, n);
    if (ten) chu(n, x + 14, y - 12, ten, { 'text-anchor': 'start', 'font-size': 22, style: `fill:${mau};font-weight:800` });
    n.style.opacity = 0;
    return n;
  };

  return {
    /* ===== groupby: tách → tính → gộp (cell 3) ===== */
    'tach-tinh-gop'(svg) {
      const C = maCode(svg, 0, 0, 820, ['don.groupby("nhan_vien")["doanh_thu"].sum()'], 26);
      const B = bang(svg, { x0: 0, y0: 110, rong: [100, 150, 140], rh: 66, iw: 40, hdr: ['ma', 'nhan_vien', 'doanh_thu'], rows: DON.map(d => [d[0], d[1], d[3]]), fs: 22 });
      const nhom = [['An', [0, 2, 5], 40], ['Bình', [1, 4, 7], 50], ['Cúc', [3, 6], 35]];
      const DX = 560, goc = [150, 380, 610];
      const viTri = {};
      nhom.forEach(([, ds], k) => ds.forEach((r, j) => { viTri[r] = goc[k] + j * 62; }));
      const hop = nhom.map(([ten, ds], k) => khung(svg, B.xs[0] + DX - 70, goc[k] - 36, 470, ds.length * 62 + 10, MAU6[k], 'nhóm ' + ten));
      const tong = nhom.map(([, , t], k) => { const n = oBang(svg, 110, 62, t, { fs: 30, vien: MAU6[k], mauChu: 'var(--chu)', dam: 800 }); return n; });
      const nhanSum = nhom.map(([, ds], k) => chu(svg, 1090, goc[k] + (ds.length - 1) * 31 + 10, 'sum →', { 'font-size': 24, style: `fill:var(--mo);font-weight:800;font-family:${MONO}` }));
      const kqI = nhom.map(([ten]) => chuIdx(svg, ten, 28));
      const kqTieuDe = nhanCot(svg, 1500, 220, 'nhan_vien', 'var(--mo)', 22);
      const kqTen = nhanCot(svg, 1560, 560, 'Name: doanh_thu', 'var(--mo)', 22);
      const gt = loiGiai(svg, 880, 40, [
        ['Doanh thu từng nhân viên?'],
        [T(VANG, '1. Tách') + ': dòng cùng tên gom một nhóm'],
        [T(VANG, '2. Tính') + ': cộng doanh thu trong từng nhóm'],
        [T(VANG, '3. Gộp') + ': mỗi nhóm một dòng, tên nhóm làm nhãn'],
      ], 30);
      return st => {
        C.sang(st >= 1 ? 0 : -1);
        gt(st, 300);
        B.C.forEach((row, r) => {
          const k = nhom.findIndex(([, ds]) => ds.includes(r));
          row.forEach((n, c) => { dd(n, st >= 1 ? { x: B.xs[c] + DX, y: viTri[r], o: st >= 3 ? .35 : 1, tre: st === 1 ? 100 * r : 0 } : { x: B.xs[c], y: B.cy(r), o: 1 }); vienMau(n, st >= 1 ? MAU6[k] : ''); });
          mo(row[2].vien, st === 2);
        });
        B.I.forEach(t => dd(t, { o: st >= 1 ? 0 : 1 }));
        hop.forEach(n => dat(n, { o: st >= 1 ? (st >= 3 ? .35 : 1) : 0, tre: st === 1 ? 600 : 0 }));
        nhom.forEach(([, ds], k) => {
          const giua = goc[k] + (ds.length - 1) * 31;
          dd(tong[k], st >= 3 ? { x: 1600, y: 280 + k * 90, o: 1, tre: 200 } : { x: 1200, y: giua, o: st === 2 ? 1 : 0, tre: st === 2 ? 300 + k * 200 : 0 });
          mo(nhanSum[k], st === 2, 300 + k * 200);
          dd(kqI[k], { x: 1470, y: 280 + k * 90, o: st >= 3 ? 1 : 0, tre: st >= 3 ? 600 : 0 });
        });
        mo(kqTieuDe, st >= 3, 600); mo(kqTen, st >= 3, 600);
      };
    },

    /* ===== Nhóm theo 2 cột, nhãn 2 tầng, as_index=False (cell 5–6) ===== */
    'nhom-2-cot'(svg) {
      const C = maCode(svg, 0, 0, 1180, [
        'don.groupby(["nhan_vien", "kenh"])["doanh_thu"].sum()',
        'don.groupby(["nhan_vien", "kenh"], as_index=False)["doanh_thu"].sum()',
      ], 23);
      const B = bang(svg, { x0: 0, y0: 120, rong: [130, 160, 130], rh: 64, iw: 40, hdr: ['nhan_vien', 'kenh', 'doanh_thu'], rows: DON.map(d => [d[1], d[2], d[3]]), fs: 22 });
      const cap = [['An', 'Cửa hàng', 8], ['An', 'Online', 32], ['Bình', 'Cửa hàng', 30], ['Bình', 'Online', 20], ['Cúc', 'Cửa hàng', 10], ['Cúc', 'Online', 25]];
      const capCua = DON.map(d => cap.findIndex(([a, b]) => a === d[1] && b === d[2]));
      const yR = k => 230 + k * 66;
      // dạng nhãn 2 tầng
      const lop2 = g(svg); lop2.style.opacity = 0;
      nhanCot(lop2, 690, 180, 'nhan_vien', 'var(--mo)', 20); nhanCot(lop2, 860, 180, 'kenh', 'var(--mo)', 20);
      cap.forEach(([a, b, v], k) => {
        if (k % 2 === 0) { const t = chuIdx(lop2, a, 26); dd(t, { x: 690, y: yR(k) }); }
        const t2 = chuIdx(lop2, b, 24); dd(t2, { x: 860, y: yR(k) });
        const n = oBang(lop2, 100, 54, v, { fs: 26, vien: MAU6[k], dam: 800 }); dd(n, { x: 1030, y: yR(k) });
      });
      tao('path', { d: `M610 ${yR(0) - 30} V${yR(5) + 30}`, style: `stroke:${XANH};stroke-width:3` }, lop2);
      chu(lop2, 610, yR(5) + 70, 'nhãn 2 tầng', { 'font-size': 24, style: `fill:${XANH};font-weight:800` });
      // dạng bảng phẳng
      const lopP = g(svg); lopP.style.opacity = 0;
      bang(lopP, { x0: 1200, y0: yR(0) - 33 - 66, rong: [140, 160, 130], rh: 66, iw: 40, hdr: ['nhan_vien', 'kenh', 'doanh_thu'], rows: cap, fs: 22 });
      const gt = loiGiai(svg, 1220, 20, [
        [], ['Mỗi cặp (nhân viên, kênh)', 'là một nhóm: 6 nhóm'],
        ['Kết quả có ' + T(XANH, 'nhãn 2 tầng') + ':', 'tên nhân viên chỉ ghi một lần'],
        [M('as_index=False') + ': nhãn thành', T(LUC, 'cột thường') + ', đánh số lại 0…5'],
      ], 28);
      return st => {
        C.sang(st === 0 ? -1 : st === 3 ? 1 : 0);
        gt(st, 300);
        B.C.forEach((row, r) => row.forEach(n => vienMau(n, st >= 1 ? MAU6[capCua[r]] : '')));
        dat(lop2, { o: st === 2 ? 1 : st === 3 ? .15 : 0, tre: st === 2 ? 300 : 0 });
        dat(lopP, { o: st === 3 ? 1 : 0, tre: st === 3 ? 300 : 0 });
      };
    },

    /* ===== agg đặt tên cột (cell 13) ===== */
    'agg-ten'(svg) {
      const C = maCode(svg, 0, 0, 820, [
        'bao_cao = df.groupby("Category").agg(',
        '    doanh_thu=("Doanh_Thu_Trieu", "sum"),',
        '    so_don=("Order_ID", "count"),',
        '    sl_tb=("Quantity", "mean"),',
        '    giam_tb=("Discount_Pct", "mean"),',
        ')',
      ], 25);
      const nganh = ['Điện thoại', 'Laptop', 'Tablet', 'Đồng hồ', 'Phụ kiện'];
      const so = [['91315.1', '1771', '3.3', '4.2'], ['67160.5', '977', '3.1', '4.4'], ['22526.1', '606', '3.2', '4.5'], ['6067.7', '393', '3.3', '4.6'], ['3517.4', '1253', '3.4', '4.2']];
      const B = bang(svg, { x0: 870, y0: 20, rong: [170, 120, 110, 120], rh: 66, iw: 170, hdr: ['doanh_thu', 'so_don', 'sl_tb', 'giam_tb'], rows: so, idx: nganh, fs: 24 });
      const tieuDe = nhanCot(svg, 955, 53, 'Category', 'var(--mo)', 20);
      const mau = [LUC, XANH, CAM, '#8e5bd6'];
      const gt = loiGiai(svg, 0, C.h + 50, [
        ['Mỗi ngành một dòng. Mỗi cặp', M('tên_mới=("cột_gốc", "phép_tính")'), 'tạo một cột của báo cáo'],
        [T(LUC, 'doanh_thu') + ': cộng ' + M('Doanh_Thu_Trieu')],
        [T(XANH, 'so_don') + ': đếm ' + M('Order_ID')],
        [T(CAM, 'sl_tb') + ': trung bình ' + M('Quantity')],
        [T('#8e5bd6', 'giam_tb') + ': trung bình ' + M('Discount_Pct'), 'Mỗi cột tính trên một cột gốc khác,', 'tên cột do mình đặt'],
      ], 30);
      return st => {
        C.sang(st === 0 ? 0 : st); gt(st, 300);
        B.H.forEach((n, c) => { dd(n, { o: st > c ? 1 : 0, tre: st === c + 1 ? 300 : 0 }); vienMau(n, mau[c]); });
        B.C.forEach(row => row.forEach((n, c) => { dd(n, { o: st > c ? 1 : 0, tre: st === c + 1 ? 400 : 0 }); mo(n.vien, st === c + 1); }));
        mo(tieuDe, true);
      };
    },

    /* ===== apply: mỗi nhóm trả về một bảng nhỏ (cell 17) ===== */
    'apply-top'(svg) {
      const C = maCode(svg, 0, 0, 1180, [
        'def top(bang, n=2):',
        '    return bang.sort_values("Doanh_Thu_Trieu", ascending=False).head(n)',
        '',
        'df.groupby("Category").apply(top)[["Order_ID", "Channel", "Doanh_Thu_Trieu"]]',
      ], 22);
      const NH = [
        ['Laptop', 977, [['0', '31.506'], ['3971', '647.824'], ['17', '65.491'], ['3651', '639.844']]],
        ['Phụ kiện', 1253, [['2', '1.887'], ['1572', '30.723'], ['3', '2.265'], ['4573', '30.567']]],
        ['Tablet', 606, [['7', '12.500'], ['1735', '383.042'], ['12', '7.410'], ['3358', '348.680']]],
      ];
      const XG = [170, 520, 870], Y0 = 260, RH = 64;
      const the = NH.map(([ten, so, ds], k) => {
        khung(svg, XG[k] - 150, Y0 - 50, 300, 4 * RH + 74, MAU6[k], `${ten} · ${so} đơn`).style.opacity = 1;
        return ds.map(([i, v]) => { const n = g(svg); const t = chuIdx(n, i, 20); dd(t, { x: -90, y: 0 }); const o = oBang(n, 150, RH - 12, v, { fs: 24 }); dd(o, { x: 40, y: 0 }); n.o = o; return n; });
      });
      chu(svg, 1050, Y0 + 120, '…', { 'font-size': 60, style: 'fill:var(--mo)' });
      // vị trí sau khi sắp xếp giảm dần: 2 đơn lớn nhất lên đầu
      const thuTu = [[2, 0, 3, 1], [2, 0, 3, 1], [2, 0, 3, 1]];
      const RX = 1290, ry = j => 270 + j * 60;
      const kq = NH.flatMap(([ten, , ds], k) => [1, 3].map((di, j) => {
        const n = g(svg); n.style.opacity = 0;
        if (j === 0) { const t = chuIdx(n, ten, 22); dd(t, { x: -120, y: 0 }); t.style.fill = MAU6[k]; }
        const t2 = chuIdx(n, ds[di][0], 20); dd(t2, { x: 0, y: 0 });
        const o = oBang(n, 150, 52, ds[di][1], { fs: 24, vien: MAU6[k], dam: 800 }); dd(o, { x: 130, y: 0 });
        n.k = k; n.j = j;
        return n;
      }));
      tao('path', { d: `M${RX - 190} ${ry(0) - 30} V${ry(5) + 30}`, style: `stroke:${XANH};stroke-width:3;opacity:0`, class: 'gach2' }, svg);
      const gt = loiGiai(svg, 0, 600, [
        ['Hàm ' + M('top') + ' nhận ' + T(VANG, 'cả bảng con') + ' của một nhóm, không phải một ô'],
        [T(VANG, 'Tách') + ': mỗi ngành một bảng con (slide chỉ vẽ 4 dòng mỗi ngành)'],
        ['Trong từng bảng con: ' + M('sort_values') + ' giảm dần rồi ' + M('head(2)') + ' lấy 2 dòng đầu'],
        [T(VANG, 'Dán') + ' các bảng nhỏ lại: nhãn 2 tầng = tên ngành + nhãn dòng cũ'],
        [M('agg') + ': mỗi nhóm trả về ' + T(XANH, 'một số') + ' · ' + M('apply') + ': mỗi nhóm trả về ' + T(LUC, 'một bảng nhỏ')],
      ], 30);
      return st => {
        C.sang([-1, 3, 1, 3, -1][st]); gt(st, 300);
        the.forEach((ds, k) => ds.forEach((n, i) => {
          const vt = st >= 2 ? thuTu[k][i] : i;
          dd(n, { x: XG[k], y: Y0 + 20 + vt * RH, o: st >= 3 && vt >= 2 ? .25 : 1, tre: st === 2 ? 200 : 0 });
          mo(n.o.vien, st === 2 && vt < 2, 600);
        }));
        kq.forEach(n => dd(n, { x: RX, y: ry(n.k * 2 + n.j), o: st >= 3 ? 1 : 0, tre: st === 3 ? 300 + n.k * 200 : 0 }));
        svg.querySelectorAll('.gach2').forEach(e => mo(e, st >= 3, 900));
      };
    },

    /* ===== Điền ô trống theo trung bình nhóm (cell 19) ===== */
    'dien-nhom'(svg) {
      const rows = [['Phụ kiện', '300.0'], ['Phụ kiện', 'NaN'], ['Phụ kiện', '500.0'], ['Laptop', '25000.0'], ['Laptop', '31000.0'], ['Laptop', 'NaN']];
      const B = bang(svg, { x0: 0, y0: 20, rong: [180, 150], rh: 70, iw: 40, hdr: ['nhom', 'gia'], rows, fs: 24 });
      const XC = 560, XN = 800;
      const hC = oBang(svg, 200, 58, 'TB cả bảng', { fs: 20, vien: DO, dam: 800 }); dd(hC, { x: XC, y: B.cy(-1) });
      const hN = oBang(svg, 200, 58, 'gia_dien', { fs: 20, vien: LUC, dam: 800, nen: '#1f9d6b18' }); dd(hN, { x: XN, y: B.cy(-1) });
      const cC = rows.map(([, v]) => oBang(svg, 190, 58, v === 'NaN' ? '14200.0' : v, { fs: 24, vien: v === 'NaN' ? DO : '#c3c8d4', mauChu: v === 'NaN' ? DO : 'var(--chu)', dam: v === 'NaN' ? 800 : 600 }));
      const dien = ['300.0', '400.0', '500.0', '25000.0', '31000.0', '28000.0'];
      const cN = dien.map((v, r) => oBang(svg, 190, 58, v, { fs: 24, vien: rows[r][1] === 'NaN' ? LUC : '#c3c8d4', mauChu: rows[r][1] === 'NaN' ? LUC : 'var(--chu)', dam: rows[r][1] === 'NaN' ? 800 : 600 }));
      const hopPK = khung(svg, 10, B.cy(0) - 40, 380, 3 * 70 + 10, XANH, ''), hopLT = khung(svg, 10, B.cy(3) - 40, 380, 3 * 70 + 10, CAM, '');
      const tbPK = chu(svg, 420, B.cy(1) + 10, 'TB = 400', { 'text-anchor': 'start', 'font-size': 26, style: `fill:${XANH};font-weight:800` });
      const tbLT = chu(svg, 420, B.cy(4) + 10, 'TB = 28000', { 'text-anchor': 'start', 'font-size': 26, style: `fill:${CAM};font-weight:800` });
      const C = maCode(svg, 0, 560, 1740, [
        'def dien_tb(cot):',
        '    return cot.fillna(cot.mean())',
        'gia["gia_dien"] = gia.groupby("nhom", group_keys=False)["gia"].apply(dien_tb)',
      ], 24);
      const gt = loiGiai(svg, 960, 60, [
        ['Hai ô trống: một phụ kiện,', 'một laptop'],
        ['Điền bằng trung bình cả bảng:', T(DO, 'phụ kiện giá 14.200'), 'vô lý (ốp lưng đắt như tablet)'],
        ['Tách theo nhóm, mỗi nhóm', 'có trung bình riêng:', T(XANH, 'Phụ kiện 400') + ', ' + T(CAM, 'Laptop 28000')],
        ['Mỗi ô trống điền bằng', T(LUC, 'trung bình của chính nhóm nó'), M('group_keys=False') + ': kết quả giữ', 'đúng thứ tự dòng cũ'],
      ], 30);
      return st => {
        C.sang(st >= 2 ? 2 : -1); C.phu(st >= 3 ? 1 : -1);
        gt(st, 300);
        dd(hC, { o: st === 1 ? 1 : st >= 2 ? .25 : 0 });
        cC.forEach((n, r) => dd(n, { x: XC, y: B.cy(r), o: st === 1 ? 1 : st >= 2 ? .25 : 0, tre: st === 1 ? 300 : 0 }));
        [hopPK, hopLT].forEach(n => dat(n, { o: st >= 2 ? 1 : 0 })); mo(tbPK, st >= 2, 300); mo(tbLT, st >= 2, 300);
        dd(hN, { o: st >= 3 ? 1 : 0 });
        cN.forEach((n, r) => dd(n, { x: XN, y: B.cy(r), o: st >= 3 ? 1 : 0, tre: st === 3 ? 300 + r * 80 : 0 }));
      };
    },

    /* ===== pivot_table: bảng dọc → bảng chéo (cell 21–22) ===== */
    'pivot'(svg) {
      const C = maCode(svg, 0, 0, 1740, ['don.pivot_table(index="nhan_vien", columns="kenh", values="doanh_thu", aggfunc="sum", margins=True)'], 24);
      const cap = [['An', 'Cửa hàng', 8], ['An', 'Online', 32], ['Bình', 'Cửa hàng', 30], ['Bình', 'Online', 20], ['Cúc', 'Cửa hàng', 10], ['Cúc', 'Online', 25]];
      const B = bang(svg, { x0: 0, y0: 110, rong: [140, 160, 130], rh: 66, iw: 40, hdr: ['nhan_vien', 'kenh', 'doanh_thu'], rows: cap, fs: 22 });
      const XI = 960, XC = { 'Cửa hàng': 1150, 'Online': 1340 }, XA = 1530, YH = 180, YR = { An: 260, 'Bình': 340, 'Cúc': 420 }, YA = 510;
      const hC = Object.entries(XC).map(([t, x]) => { const n = oBang(svg, 170, 58, t, { fs: 22, vien: XANH, dam: 800, nen: '#2f7fc11a' }); dd(n, { x, y: YH }); return n; });
      const hR = Object.entries(YR).map(([t, y]) => { const n = oBang(svg, 130, 58, t, { fs: 24, vien: VANG, dam: 800, nen: '#eda9001a' }); dd(n, { x: XI, y }); return n; });
      const nhanTren = nhanCot(svg, 1245, YH - 50, 'columns="kenh"', XANH, 22);
      const nhanTrai = chu(svg, XI, YH + 6, 'index=', { 'font-size': 20, style: `fill:${VANG};font-weight:800;font-family:${MONO}` });
      const bay = cap.map(([a, b, v]) => { const n = oBang(svg, 150, 58, v, { fs: 28, vien: LUC, dam: 800 }); n.dich = [XC[b], YR[a]]; return n; });
      const tongC = [['40', XA, 260], ['50', XA, 340], ['35', XA, 420], ['48', 1150, YA], ['77', 1340, YA], ['125', XA, YA]].map(([v, x, y]) => { const n = oBang(svg, 150, 58, v, { fs: 28, vien: CAM, mauChu: CAM, dam: 800 }); dd(n, { x, y }); return n; });
      const hAll = [oBang(svg, 150, 58, 'All', { fs: 22, vien: CAM, dam: 800 }), oBang(svg, 130, 58, 'All', { fs: 22, vien: CAM, dam: 800 })];
      dd(hAll[0], { x: XA, y: YH }); dd(hAll[1], { x: XI, y: YA });
      const gt = loiGiai(svg, 0, 600, [
        ['Kết quả groupby 2 cột: dạng dọc, muốn so An bán Online với Cửa hàng phải dò từng dòng'],
        [M('index="nhan_vien"') + ' → mỗi nhân viên một ' + T(VANG, 'dòng') + ' · ' + M('columns="kenh"') + ' → mỗi kênh một ' + T(XANH, 'cột')],
        [M('values="doanh_thu", aggfunc="sum"') + ': mỗi ô là tổng doanh thu của cặp dòng × cột'],
        [M('margins=True') + ': thêm dòng và cột ' + T(CAM, 'All') + ' = tổng, giống Grand Total trong Excel'],
      ], 30);
      return st => {
        C.sang(st >= 1 ? 0 : -1); gt(st, 300);
        B.C.forEach(row => { mo(row[0].vien, st === 1); mo(row[1].vien, st === 1); mo(row[2].vien, st === 2); });
        hC.forEach(n => dd(n, { o: st >= 1 ? 1 : 0, tre: st === 1 ? 300 : 0 })); hR.forEach(n => dd(n, { o: st >= 1 ? 1 : 0, tre: st === 1 ? 300 : 0 }));
        mo(nhanTren, st === 1, 300); mo(nhanTrai, st === 1, 300);
        bay.forEach((n, r) => dd(n, st >= 2 ? { x: n.dich[0], y: n.dich[1], o: 1, tre: 200 + r * 120 } : { x: B.xs[2], y: B.cy(r), o: 0 }));
        tongC.forEach((n, k) => dd(n, { o: st >= 3 ? 1 : 0, tre: st === 3 ? 300 + k * 100 : 0 }));
        hAll.forEach(n => dd(n, { o: st >= 3 ? 1 : 0 }));
      };
    },

    /* ===== Quên aggfunc → trung bình (cell 23) ===== */
    'pivot-mean'(svg) {
      const C = maCode(svg, 0, 0, 1740, [
        'don.pivot_table(index="nhan_vien", columns="kenh", values="doanh_thu")',
        'don.pivot_table(index="nhan_vien", columns="kenh", values="doanh_thu", aggfunc="sum")',
      ], 26);
      const B = bang(svg, { x0: 0, y0: 160, rong: [100, 140, 160, 140], rh: 70, iw: 40, hdr: ['ma', 'nhan_vien', 'kenh', 'doanh_thu'], rows: [['DH1', 'An', 'Online', 12], ['DH6', 'An', 'Online', 20]], fs: 24 });
      const XO = 1250;
      const hO = oBang(svg, 220, 64, 'An × Online', { fs: 26, vien: XANH, dam: 800, nen: '#2f7fc11a' }); dd(hO, { x: XO, y: 220 });
      const sai = oBang(svg, 220, 90, '16', { fs: 44, vien: DO, mauChu: DO, dam: 800 }), dung = oBang(svg, 220, 90, '32', { fs: 44, vien: LUC, mauChu: LUC, dam: 800 });
      dd(sai, { x: XO, y: 340 }); dd(dung, { x: XO, y: 340 });
      const ctSai = chu(svg, XO, 440, '(12 + 20) / 2 = 16', { 'font-size': 32, style: `fill:${DO};font-weight:800;font-family:${MONO}` });
      const ctDung = chu(svg, XO, 440, '12 + 20 = 32', { 'font-size': 32, style: `fill:${LUC};font-weight:800;font-family:${MONO}` });
      const gt = loiGiai(svg, 0, 470, [
        ['An bán 2 đơn Online: 12 và 20 triệu. Ô "An × Online" phải là 32'],
        ['Không ghi ' + M('aggfunc') + ' → pandas mặc định lấy ' + T(DO, 'trung bình') + ' → 16', 'Không báo lỗi, bảng trông vẫn bình thường: ' + T(DO, 'lỗi im lặng')],
        ['Ghi rõ ' + M('aggfunc="sum"') + ' → ' + T(LUC, '32'), 'Luôn ghi aggfunc, kể cả khi muốn trung bình (aggfunc="mean")'],
      ], 30);
      return st => {
        C.sang(st === 0 ? -1 : st - 1); gt(st, 300);
        B.C.forEach(row => mo(row[3].vien, st >= 1));
        dd(hO, { o: st >= 1 ? 1 : 0 });
        dd(sai, { o: st === 1 ? 1 : 0, tre: st === 1 ? 300 : 0 }); mo(ctSai, st === 1, 300);
        dd(dung, { o: st === 2 ? 1 : 0, tre: st === 2 ? 300 : 0 }); mo(ctDung, st === 2, 300);
      };
    },
  };
});
