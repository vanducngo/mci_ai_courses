/* Hoạt hình riêng của Buổi 7 Python LV1 (datetime, timedelta, to_datetime/.dt, lọc theo thời gian, resample, shift).
   Khung dùng chung: _chung/slide_engine/hoat_hinh.js. Bộ hàm vẽ (maCode, ketQua, oBang, bang...) chép từ Buổi 6.
   Số liệu trong hình lấy đúng output của b7_thuchanh_trenlop_giangvien.ipynb (hoa_don_uk.csv). */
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
    const id = goc.dataset.mt = 'mt-b7-' + document.querySelectorAll('marker').length;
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
  const khung = (cha, x, y, w, h, mau, ten) => {
    const n = g(cha);
    tao('rect', { x, y, width: w, height: h, rx: 16, style: `fill:${mau}12;stroke:${mau};stroke-width:3;stroke-dasharray:10 7` }, n);
    if (ten) chu(n, x + 14, y - 12, ten, { 'text-anchor': 'start', 'font-size': 22, style: `fill:${mau};font-weight:800` });
    n.style.opacity = 0;
    return n;
  };

  const CAM2 = CAM;
  const so = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const nhanMono = (cha, x, y, t, mau = 'var(--mo)', fs = 22, a = 'middle') => chu(cha, x, y, t, { 'text-anchor': a, 'font-size': fs, style: `fill:${mau};font-weight:800;font-family:${MONO};white-space:pre` });
  const cham = (cha, x, y, r, mau) => tao('circle', { cx: x, cy: y, r, style: `fill:${mau};stroke:#fff;stroke-width:2` }, cha);

  return {
    /* ===== datetime: một hộp nhiều ngăn (cell 2–3) ===== */
    'datetime-hop'(svg) {
      const C = maCode(svg, 0, 0, 980, ['d = datetime(2010, 12, 15, 9, 30)', 'print(d)', 'print(d.year, d.month, d.day, d.hour, d.minute)', 'print("Thứ:", d.weekday())'], 26);
      const kq = ketQua(svg, 1040, 0, 700, ['2010-12-15 09:30:00', '2010 12 15 9 30', 'Thứ: 2'], 28);
      const hop = g(svg); hop.style.opacity = 0;
      tao('rect', { x: 0, y: 260, width: 980, height: 150, rx: 18, style: `fill:${XANH}10;stroke:${XANH};stroke-width:3` }, hop);
      chu(hop, 16, 246, 'd  (kiểu datetime)', { 'text-anchor': 'start', 'font-size': 24, style: `fill:${XANH};font-weight:800;font-family:${MONO}` });
      const PH = [['2010', 'năm', '.year'], ['12', 'tháng', '.month'], ['15', 'ngày', '.day'], ['9', 'giờ', '.hour'], ['30', 'phút', '.minute']];
      const ox = i => 110 + i * 190;
      PH.forEach(([, ten], i) => chu(hop, ox(i), 392, ten, { 'font-size': 22, style: 'fill:var(--mo);font-weight:700' }));
      const ngan = PH.map(([v], i) => { const n = oBang(svg, 150, 80, v, { fs: 36, vien: XANH, dam: 800 }); dd(n, { x: ox(i), y: 318, o: 0 }); return n; });
      const the = PH.map(([, , tt], i) => { const t = nhanMono(svg, ox(i), 462, tt, VANG, 26); t.style.opacity = 0; return t; });
      // lịch 7 ngày
      const lich = g(svg); lich.style.opacity = 0;
      const THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
      chu(lich, 0, 548, 'weekday():', { 'text-anchor': 'start', 'font-size': 24, style: `fill:var(--mo);font-weight:800;font-family:${MONO}` });
      const oLich = THU.map((t, i) => {
        chu(lich, 70 + i * 135, 600, t, { 'font-size': 24, style: 'fill:var(--mo);font-weight:800' });
        const n = oBang(lich, 110, 70, String(i), { fs: 32, vien: i === 2 ? VANG : '#c3c8d4', dam: 800 });
        dd(n, { x: 70 + i * 135, y: 660 });
        return n;
      });
      chu(lich, 70 + 2 * 135, 740, '15/12/2010', { 'font-size': 22, style: `fill:${CAM2};font-weight:800` });
      const gt = loiGiai(svg, 1040, 260, [
        ['datetime(...) đóng 5 con số', 'vào ' + T(XANH, 'một hộp') + ': một thời điểm'],
        [M('print(d)') + ' in theo kiểu', M('năm-tháng-ngày giờ:phút:giây')],
        ['Lấy từng ngăn ra bằng', M('.year .month .day .hour'), 'không có ngoặc tròn'],
        [M('.weekday()') + ': thứ trong tuần', '0 = thứ Hai … 6 = Chủ nhật', '15/12/2010 là ' + T(VANG, 'thứ Tư → 2')],
      ], 28);
      return st => {
        C.sang(st);
        kq(st >= 1 ? st : 0, 300);
        gt(st, 200);
        mo(hop, true);
        ngan.forEach((n, i) => { dd(n, { o: 1, tre: st === 0 ? 150 * i : 0 }); mo(n.vien, st === 2, 150 * i); });
        the.forEach((t, i) => mo(t, st >= 2, st === 2 ? 150 * i : 0));
        mo(lich, st >= 3, 200);
        mo(oLich[2].vien, st >= 3, 700);
      };
    },

    /* ===== strptime / strftime: chuỗi ↔ ngày qua mã định dạng (cell 4–5) ===== */
    'ma-dinh-dang'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 1100, ['ngay_hd = datetime.strptime("15/12/2010", "%d/%m/%Y")', 'print(ngay_hd.strftime("%d/%m/%Y"))', 'print(ngay_hd.strftime("%Y-%m"))'], 24);
      const kq = ketQua(svg, 1160, 0, 580, ['15/12/2010', '2010-12'], 30);
      const X = [120, 290, 480], W = [110, 110, 170];
      const lopVao = g(svg); lopVao.style.opacity = 0;
      chu(lopVao, 0, 225, 'chuỗi', { 'text-anchor': 'start', 'font-size': 22, style: `fill:${CAM2};font-weight:800` });
      chu(lopVao, 0, 352, 'định dạng', { 'text-anchor': 'start', 'font-size': 22, style: `fill:${VANG};font-weight:800` });
      ['15', '12', '2010'].forEach((t, i) => { const n = oBang(lopVao, W[i], 66, t, { fs: 32, vien: CAM2, mauChu: CAM2, dam: 800 }); dd(n, { x: X[i], y: 270 }); });
      ['%d', '%m', '%Y'].forEach((t, i) => { const n = oBang(lopVao, W[i], 66, t, { fs: 32, vien: VANG, dam: 800, nen: '#ffd43b22' }); dd(n, { x: X[i], y: 395 }); });
      [205, 375].forEach(x => { chu(lopVao, x, 282, '/', { 'font-size': 34, style: 'fill:var(--mo);font-weight:800' }); chu(lopVao, x, 407, '/', { 'font-size': 34, style: 'fill:var(--mo);font-weight:800' }); });
      // hộp datetime
      const hop = g(svg); hop.style.opacity = 0;
      tao('rect', { x: 760, y: 220, width: 980, height: 160, rx: 18, style: `fill:${XANH}10;stroke:${XANH};stroke-width:3` }, hop);
      chu(hop, 776, 206, 'ngay_hd  (datetime)', { 'text-anchor': 'start', 'font-size': 22, style: `fill:${XANH};font-weight:800;font-family:${MONO}` });
      const ox = i => 860 + i * 190;
      ['năm', 'tháng', 'ngày', 'giờ', 'phút'].forEach((t, i) => chu(hop, ox(i), 362, t, { 'font-size': 21, style: 'fill:var(--mo);font-weight:700' }));
      const ngan = ['2010', '12', '15', '0', '0'].map((v, i) => { const n = oBang(hop, 150, 76, v, { fs: 34, vien: i < 3 ? XANH : '#c3c8d4', dam: 800, mauChu: i < 3 ? 'var(--chu)' : 'var(--mo)' }); dd(n, { x: ox(i), y: 290 }); return n; });
      const den = [2, 1, 0];
      const mui = X.map((x, i) => { const p = muiTen(svg, `M${x} 432 C${x} 520, ${ox(den[i])} 520, ${ox(den[i])} 392`); p.style.opacity = 0; return p; });
      const gt = loiGiai(svg, 0, 600, [
        ['Đặt chuỗi và định dạng chồng lên nhau: mỗi phần khớp một mã', M('%d') + ' ngày · ' + M('%m') + ' tháng · ' + M('%Y') + ' năm 4 số · ' + M('%H') + ' giờ · ' + M('%M') + ' phút'],
        [M('strptime') + ': đọc chuỗi thành ngày (string → time)', 'Chuỗi không ghi giờ → ' + T(VANG, '0 giờ 0 phút')],
        [M('strftime') + ': chiều ngược lại, in ngày ra chuỗi', 'theo mẫu mình chọn: ' + M('"%d/%m/%Y"') + ' → 15/12/2010'],
        [M('"%Y-%m"') + ' → 2010-12: năm trước, tháng sau', 'xếp theo chữ cũng ' + T(LUC, 'đúng thứ tự thời gian')],
      ], 28);
      return st => {
        C.sang(st === 0 ? 0 : st - 1);
        kq(st >= 2 ? st - 1 : 0, 300);
        gt(st, 200);
        mo(lopVao, true);
        mo(hop, st >= 1, 400);
        mui.forEach((p, i) => mo(p, st === 1, 150 * i));
        ngan.forEach((n, i) => mo(n.vien, (st === 2 && i < 3) || (st === 3 && i < 2), 300));
      };
    },

    /* ===== timedelta trên trục thời gian (cell 7–8) ===== */
    'truc-thoi-gian'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 1000, ['han_tt = ngay_hd + timedelta(days=30)', 'ngay_tra = datetime(2011, 2, 3)', 'tre = ngay_tra - han_tt', 'print("Trễ", tre.days, "ngày")'], 24);
      const Y = 470, x = n => 60 + n * 27;                 // n = số ngày kể từ 10/12/2010
      const truc = g(svg);
      tao('path', { d: `M40 ${Y} H1700`, style: 'stroke:var(--mo);stroke-width:4' }, truc);
      for (let n = 0; n <= 60; n++) tao('path', { d: `M${x(n)} ${Y - 6} V${Y + 6}`, style: 'stroke:var(--mo);stroke-width:2;opacity:.5' }, truc);
      [[0, '10/12/2010'], [22, '01/01/2011'], [53, '01/02/2011']].forEach(([n, t]) => {
        tao('path', { d: `M${x(n)} ${Y - 14} V${Y + 14}`, style: 'stroke:var(--chu);stroke-width:3' }, truc);
        chu(truc, x(n), 740, t, { 'font-size': 22, style: 'fill:var(--mo);font-weight:700' });
      });
      tao('path', { d: `M${x(22)} ${Y - 60} V${Y + 230}`, style: `stroke:${VANG};stroke-width:3;stroke-dasharray:8 6` }, truc);
      chu(truc, x(22) + 10, Y - 70, 'sang năm 2011', { 'text-anchor': 'start', 'font-size': 22, style: `fill:${VANG};font-weight:800` });
      const diem = (n, mau, ten, ngay) => {
        const d = g(svg); d.style.opacity = 0;
        cham(d, x(n), Y, 14, mau);
        tao('path', { d: `M${x(n)} ${Y + 16} V${Y + 50}`, style: `stroke:${mau};stroke-width:2` }, d);
        nhanMono(d, x(n), Y + 82, ten, mau, 24);
        chu(d, x(n), Y + 116, ngay, { 'font-size': 24, style: 'fill:var(--chu);font-weight:700' });
        return d;
      };
      const dHd = diem(5, XANH, 'ngay_hd', '15/12/2010 · thứ Tư');
      const dHan = diem(35, CAM2, 'han_tt', '14/01/2011 · thứ Sáu');
      const dTra = diem(55, DO, 'ngay_tra', '03/02/2011');
      const cung = g(svg); cung.style.opacity = 0;
      muiTen(cung, `M${x(5)} ${Y - 20} Q${(x(5) + x(35)) / 2} ${Y - 230} ${x(35)} ${Y - 22}`);
      nhanMono(cung, (x(5) + x(35)) / 2, Y - 140, '+ timedelta(days=30)', CAM2, 26);
      const mo2 = g(svg); mo2.style.opacity = 0;
      tao('path', { d: `M${x(35)} ${Y - 30} V${Y - 60} H${x(55)} V${Y - 30}`, style: `fill:none;stroke:${DO};stroke-width:4` }, mo2);
      nhanMono(mo2, (x(35) + x(55)) / 2, Y - 76, 'tre = 20 days', DO, 26);
      const gt = loiGiai(svg, 1050, 40, [
        ['Hóa đơn ngày 15/12/2010,', 'trả chậm 30 ngày: hạn ngày nào?'],
        [M('timedelta(days=30)') + ': một khoảng', 'Cộng vào ngày: tự qua tháng, qua năm'],
        ['Khách trả ngày 03/02/2011'],
        ['Ngày − ngày = ' + T(VANG, 'một khoảng') + ' (timedelta)', M('tre.days') + ' → ' + T(DO, '20') + ' ngày trễ'],
      ], 28);
      return st => {
        C.sang(st === 0 ? -1 : st === 3 ? 2 : st - 1);
        C.phu(st === 3 ? 3 : -1);
        gt(st, 200);
        mo(dHd, true);
        mo(cung, st >= 1, 200); mo(dHan, st >= 1, 700);
        mo(dTra, st >= 2, 200);
        mo(mo2, st >= 3, 200);
      };
    },

    /* ===== to_datetime và .dt cho cả cột (cell 12–14) ===== */
    'to-datetime'(svg) {
      const C = maCode(svg, 0, 0, 1180, ['hd["invoice_date"] = pd.to_datetime(hd["invoice_date"])', 'hd["nam"] = hd["invoice_date"].dt.year', 'hd["gio"] = hd["invoice_date"].dt.hour', 'hd["thu"] = hd["invoice_date"].dt.day_name()'], 23);
      const NGAY = ['2009-12-01 07:45:00', '2009-12-01 07:46:00', '2009-12-01 09:06:00'];
      const cy = r => 330 + r * 80, X0 = 280;
      const hdr = oBang(svg, 400, 54, 'invoice_date', { fs: 22, vien: XANH, dam: 800, nen: '#2f7fc11a' }); dd(hdr, { x: X0, y: 250 });
      NGAY.forEach((_, r) => { const t = chuIdx(svg, r, 22); dd(t, { x: 40, y: cy(r) }); });
      const chuoi = NGAY.map((t, r) => { const n = oBang(svg, 400, 64, `"${t}"`, { fs: 22, vien: CAM2, mauChu: CAM2 }); dd(n, { x: X0, y: cy(r) }); return n; });
      const ngay = NGAY.map((t, r) => { const n = oBang(svg, 400, 64, t, { fs: 24, vien: XANH, dam: 800, nen: '#2f7fc11a' }); dd(n, { x: X0, y: cy(r), o: 0 }); return n; });
      const kieu1 = nhanMono(svg, X0, 600, 'dtype: str', CAM2, 24);
      const kieu2 = nhanMono(svg, X0, 600, 'dtype: datetime64', XANH, 24); kieu2.style.opacity = 0;
      const cot = (ten, x, w, vals, mau) => {
        const h = oBang(svg, w, 54, ten, { fs: 22, vien: mau, dam: 800, nen: '#2f7fc11a' }); dd(h, { x, y: 250, o: 0 });
        const cs = vals.map((v, r) => { const n = oBang(svg, w, 64, String(v), { fs: 26, vien: mau, dam: 800 }); dd(n, { x: X0, y: cy(r), o: 0 }); return n; });
        return { h, cs, x };
      };
      const cNam = cot('nam', 600, 130, [2009, 2009, 2009], VANG);
      const cGio = cot('gio', 760, 130, [7, 7, 9], VANG);
      const cThu = cot('thu', 970, 220, ['Tuesday', 'Tuesday', 'Tuesday'], LUC);
      const hien = (c, on, tre) => { dd(c.h, { x: c.x, y: 250, o: on ? 1 : 0, tre }); c.cs.forEach((n, r) => dd(n, on ? { x: c.x, y: cy(r), o: 1, tre: tre + 120 * r } : { x: X0, y: cy(r), o: 0 })); };
      const gt = loiGiai(svg, 0, 680, [
        ['Đọc từ CSV: cột ngày chỉ là ' + T(CAM2, 'chữ') + ' (kiểu str), chưa lấy năm, tháng được'],
        [M('pd.to_datetime') + ': đổi ' + T(XANH, 'cả cột') + ' một lần, mỗi ô thành một hộp ngày giờ như Phần 1'],
        [M('.dt.year') + ', ' + M('.dt.hour') + ': lấy phần đó của ' + T(VANG, 'từng ô') + ', ra cột mới cùng số dòng'],
        [M('.dt.day_name()') + ': tên thứ tiếng Anh. 01/12/2009 là thứ Ba → ' + M('Tuesday')],
      ], 28);
      return st => {
        C.sang(st === 0 ? -1 : st === 2 ? 1 : st === 3 ? 3 : 0);
        C.phu(st === 2 ? 2 : -1);
        gt(st, 200);
        chuoi.forEach((n, r) => dd(n, { o: st >= 1 ? 0 : 1, s: st >= 1 ? .9 : 1, tre: st === 1 ? 150 * r : 0 }));
        ngay.forEach((n, r) => dd(n, { o: st >= 1 ? 1 : 0, tre: st === 1 ? 250 + 150 * r : 0 }));
        mo(kieu1, st < 1); mo(kieu2, st >= 1, 600);
        hien(cNam, st >= 2, 200); hien(cGio, st >= 2, 600);
        hien(cThu, st >= 3, 200);
      };
    },

    /* ===== Bẫy "<= ngày cuối" khi lọc theo khoảng ngày (cell 18) ===== */
    'bay-ngay'(svg) {
      const C = maCode(svg, 0, 0, 1320, ['hd[(hd["invoice_date"] >= "2011-01-01") & (hd["invoice_date"] <= "2011-03-31")]', 'hd[(hd["invoice_date"] >= "2011-01-01") & (hd["invoice_date"] < "2011-04-01")]'], 23);
      const sai = chu(svg, 1350, 44, '✗ sai', { 'text-anchor': 'start', 'font-size': 30, style: `fill:${DO};font-weight:800` }); sai.style.opacity = 0;
      const dung = chu(svg, 1350, 80, '✓ đúng', { 'text-anchor': 'start', 'font-size': 30, style: `fill:${LUC};font-weight:800` }); dung.style.opacity = 0;
      const GIO = [
        [9.1, 9.2, 9.25, 9.28, 9.32, 9.45, 9.52, 9.6, 9.77, 10.27, 10.3, 10.53, 10.57, 10.6, 10.77, 10.83, 10.9, 11.07, 11.2, 11.3, 11.53, 11.65, 11.8, 11.85, 12.0, 12.03, 12.07, 12.08, 12.2, 12.25, 12.4, 12.57, 12.58, 12.72, 12.75, 12.8, 12.9, 12.92, 13.0, 13.0, 13.02, 13.02, 13.03, 13.08, 13.23, 13.43, 13.47, 13.65, 13.73, 13.93, 13.95, 14.1, 14.1, 14.13, 14.38, 14.65, 14.85, 15.08, 15.1, 15.48, 15.52, 15.63, 15.8, 15.85, 15.87, 16.23, 16.47, 16.57, 16.57, 16.78, 16.8, 16.87, 17.08, 17.2, 17.55],
        [9.12, 9.6, 9.63, 9.8, 9.95, 10.12, 10.43, 10.45, 10.48, 10.63, 10.88, 11.12, 11.13, 11.33, 11.42, 11.62, 11.82, 11.87, 11.88, 11.95, 12.13, 12.32, 12.47, 12.6, 12.72, 12.85, 13.17, 13.22, 13.23, 13.23, 13.23, 13.55, 13.67, 13.72, 13.77, 13.78, 13.82, 13.83, 14.28, 14.55, 14.57, 14.7, 14.78, 15.0, 15.03, 15.72, 15.9, 16.05, 16.32, 16.47, 16.67, 16.68, 16.72, 16.93, 17.1, 17.2, 17.28, 17.47, 17.98, 18.08, 18.82, 19.2, 19.33, 19.7, 19.9, 19.92],
        [8.37, 8.93, 9.1, 9.32, 9.32, 9.35, 9.42, 9.93, 10.08, 10.13, 10.17, 10.18, 10.3, 10.35, 10.38, 10.45, 10.57, 10.72, 10.97, 11.17, 11.33, 11.47, 11.52, 11.57, 11.77, 11.78, 11.8, 11.83, 11.83, 11.85, 11.9, 12.15, 12.17, 12.2, 12.32, 12.35, 12.37, 12.4, 12.42, 12.42, 12.43, 12.45, 12.48, 12.68, 12.93, 13.0, 13.02, 13.03, 13.07, 13.33, 13.35, 13.37, 13.55, 13.57, 13.77, 13.78, 13.78, 14.08, 14.12, 14.32, 14.32, 14.4, 14.47, 14.73, 14.75, 14.88, 14.97, 15.05, 15.22, 15.62, 16.3, 16.63, 16.82, 16.83, 17.07],
      ];
      const Y = 540, x = h => 60 + h * 22.5;
      const vung = tao('rect', { x: 0, y: 300, width: x(24), height: 250, rx: 0, style: `fill:${LUC}18;stroke:none` }, svg);
      vung.style.opacity = 0;
      tao('path', { d: `M30 ${Y} H1700`, style: 'stroke:var(--mo);stroke-width:4' }, svg);
      [0, 24, 48, 72].forEach(h => { tao('path', { d: `M${x(h)} ${Y - 12} V${Y + 12}`, style: 'stroke:var(--chu);stroke-width:3' }, svg); });
      [['30/03', 12], ['31/03', 36], ['01/04', 60]].forEach(([t, h]) => chu(svg, x(h), Y + 50, t, { 'font-size': 30, style: 'fill:var(--chu);font-weight:800' }));
      chu(svg, 10, Y + 50, '← từ 01/01', { 'text-anchor': 'start', 'font-size': 20, style: 'fill:var(--mo);font-weight:700' });
      const dem = {};
      const chams = GIO.map((ds, d) => ds.map(h => {
        const xx = x(24 * d + h), k = Math.round(xx / 12);
        dem[k] = (dem[k] || 0) + 1;
        const c = cham(svg, xx, Y - 14 - (dem[k] - 1) * 15, 7, XANH);
        c.style.opacity = 0;
        return c;
      }));
      const vach = (h, mau, t) => {
        const v = g(svg); v.style.opacity = 0;
        tao('path', { d: `M${x(h)} 290 V${Y + 20}`, style: `stroke:${mau};stroke-width:4;stroke-dasharray:10 6` }, v);
        nhanMono(v, x(h), 276, t, mau, 24);
        return v;
      };
      const vSai = vach(24, DO, '"2011-03-31" = 31/03 lúc 0:00');
      const vDung = vach(48, LUC, '"2011-04-01" = 01/04 lúc 0:00');
      const dem1 = chu(svg, 1700, 200, '', { 'text-anchor': 'end', 'font-size': 34, style: 'fill:var(--chu);font-weight:800' });
      const gt = loiGiai(svg, 0, 680, [
        ['Mỗi chấm là một hóa đơn. Ngày 31/03 có ' + T(XANH, '66 hóa đơn') + ', từ 9 giờ sáng tới gần 20 giờ'],
        ['Chuỗi chỉ có ngày = ' + T(DO, '0 giờ') + ' ngày đó: ' + M('<= "2011-03-31"') + ' bỏ cả ngày 31/03, ' + T(DO, 'không báo lỗi')],
        [M('< "2011-04-01"') + ': nhỏ hơn ' + T(LUC, 'ngày đầu kỳ sau') + ' → lấy trọn ngày cuối, giờ nào cũng được'],
      ], 28);
      return st => {
        C.sang(st === 0 ? -1 : st - 1);
        mo(sai, st >= 1); mo(dung, st >= 2);
        gt(st, 200);
        chams.forEach((ds, d) => ds.forEach((c, i) => {
          const lay = st === 1 ? d === 0 : st === 2 ? d <= 1 : true;
          c.style.fill = st === 0 ? XANH : lay ? LUC : d === 1 ? DO : '#b9bfcc';
          dat(c, { o: st === 0 ? 1 : lay ? 1 : .35, tre: st === 0 ? 8 * i : 0 });
        }));
        vung.setAttribute('width', st === 2 ? x(48) : x(24));
        mo(vung, st >= 1, 200);
        mo(vSai, st === 1, 200); mo(vDung, st === 2, 200);
        dem1.textContent = st === 1 ? 'Quý 1: 3.574 hóa đơn · mất 66' : st === 2 ? 'Quý 1: 3.640 hóa đơn' : '';
        dem1.style.fill = st === 1 ? DO : LUC;
      };
    },

    /* ===== DatetimeIndex: loc theo chuỗi năm, tháng, khoảng (cell 19) ===== */
    'loc-chuoi'(svg) {
      const C = maCode(svg, 0, 0, 1080, ['hd_ts = hd.set_index("invoice_date").sort_index()', 'print(len(hd_ts.loc["2010"]), "hóa đơn năm 2010")', 'print(len(hd_ts.loc["2010-11"]), "hóa đơn tháng 11/2010")', 'print(len(hd_ts.loc["2011-01":"2011-03"]), "hóa đơn quý 1/2011")'], 23);
      const SO = [1682, 1105, 1201, 1681, 1462, 1500, 1645, 1529, 1425, 1839, 2301, 2747, 1559, 1086, 1100, 1454, 1246, 1681, 1533, 1475, 1361, 1837, 2040, 2769, 819];
      const day = 700, bx = i => 90 + i * 66;
      const cot = SO.map((v, i) => {
        const h = v / 2769 * 360;
        const r = tao('rect', { x: bx(i) - 25, y: day - h, width: 50, height: h, rx: 6, style: `fill:${XANH}55;stroke:${XANH};stroke-width:2` }, svg);
        r.style.opacity = 0;
        const thang = (11 + i) % 12 + 1, nam = 2009 + Math.floor((11 + i) / 12);
        chu(svg, bx(i), day + 24, String(thang).padStart(2, '0'), { 'font-size': 18, style: 'fill:var(--mo);font-weight:700;font-family:' + MONO });
        return r;
      });
      tao('path', { d: `M40 ${day} H1720`, style: 'stroke:var(--mo);stroke-width:3' }, svg);
      [['2009', 0, 0], ['2010', 1, 12], ['2011', 13, 24]].forEach(([t, a, b]) => {
        chu(svg, (bx(a) + bx(b)) / 2, day + 60, t, { 'font-size': 24, style: 'fill:var(--chu);font-weight:800' });
        tao('path', { d: `M${bx(a) - 28} ${day + 36} H${bx(b) + 28}`, style: 'stroke:var(--mo);stroke-width:2' }, svg);
      });
      const dai1 = dai(svg, bx(1) - 33, 300, bx(12) - bx(1) + 66, 410, VANG);
      const dai2 = dai(svg, bx(11) - 33, 300, 66, 410, VANG);
      const dai3 = dai(svg, bx(13) - 33, 300, 3 * 66, 410, LUC);
      const gt = loiGiai(svg, 1130, 40, [
        ['Ngày thành index, ' + M('sort_index()') + ':', 'các dòng xếp như một trục thời gian', '(cột = số hóa đơn mỗi tháng)'],
        [M('.loc["2010"]') + ': cả năm 2010', T(VANG, '19.994') + ' hóa đơn'],
        [M('.loc["2010-11"]') + ': tháng 11/2010', T(VANG, '2.747') + ' hóa đơn, mùa mua quà'],
        [M('.loc["2011-01":"2011-03"]'), 'lấy trọn tới hết 31/03', '→ ' + T(LUC, '3.640') + ', khớp cách 2'],
      ], 28);
      return st => {
        C.sang(st);
        gt(st, 200);
        cot.forEach((r, i) => dat(r, { o: 1, tre: st === 0 ? 40 * i : 0 }));
        mo(dai1, st === 1, 200); mo(dai2, st === 2, 200); mo(dai3, st === 3, 200);
      };
    },

    /* ===== resample: cắt trục thời gian thành từng tháng rồi cộng (cell 21) ===== */
    'resample'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 1100, ['thang = hd_ts["total_amount"].resample("ME").sum().round()'], 26);
      const DT = [54351, 63173, 73972, 40582, 9803, 24423, 44916, 49476, 40266, 44234, 39448, 0, 22176, 73174, 50262, 52546, 30638, 42470, 0, 11383, 16323, 28017, 10849, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13446, 19114, 8737, 73040, 30294, 0, 23598, 37886, 40787, 22470, 31551, 13508, 0, 17393, 21398, 33234, 19018, 27359, 36786, 0, 15931, 22994, 47167, 28668, 19817, 28358, 0, 18600, 19784, 21513, 21415, 22501, 21845, 0, 17027, 17407, 19619, 9542, 15080, 11380, 0, 17786, 42470, 31144, 26513, 35750, 27225, 0, 11395, 26354, 22651, 33065, 46616, 16683, 0, 16741];
      const day = 560, bx = i => 70 + i * 18;
      const cot = DT.map((v, i) => {
        const h = Math.max(v / 73972 * 290, 0);
        const r = tao('rect', { x: bx(i) - 6, y: day - h, width: 13, height: h, rx: 2, style: `fill:${XANH}88;stroke:none` }, svg);
        r.style.opacity = 0;
        if (!v) tao('path', { d: `M${bx(i) - 5} ${day - 6} L${bx(i) + 5} ${day - 16} M${bx(i) - 5} ${day - 16} L${bx(i) + 5} ${day - 6}`, style: `stroke:${DO};stroke-width:2;opacity:.6` }, svg);
        return r;
      });
      tao('path', { d: `M50 ${day} H1700`, style: 'stroke:var(--mo);stroke-width:3' }, svg);
      [[0, '01/12'], [31, '01/01'], [62, '01/02'], [89, '28/02']].forEach(([i, t]) => chu(svg, bx(i), day + 30, t, { 'font-size': 20, style: 'fill:var(--mo);font-weight:700' }));
      chu(svg, (bx(23) + bx(33)) / 2, day - 40, 'nghỉ lễ 24/12 → 03/01', { 'font-size': 22, style: `fill:${DO};font-weight:800` });
      const THANG = [[0, 30, '2009-12-31', '822.484'], [31, 61, '2010-01-31', '651.155'], [62, 89, '2010-02-28', '551.505']];
      const hop = THANG.map(([a, b, t], k) => khung(svg, bx(a) - 10, 240, bx(b) - bx(a) + 20, 360, MAU6[k], t));
      const tong = THANG.map(([a, b, , v], k) => { const n = oBang(svg, 220, 64, v, { fs: 32, vien: MAU6[k], dam: 800 }); dd(n, { x: (bx(a) + bx(b)) / 2, y: 690, o: 0 }); return n; });
      const mui = THANG.map(([a, b]) => { const p = muiTen(svg, `M${(bx(a) + bx(b)) / 2} 605 V648`); p.style.opacity = 0; return p; });
      const gt = loiGiai(svg, 0, 140, [
        ['Doanh thu từng ngày, 90 ngày đầu (12/2009 → 02/2010). Dấu ✗: ngày không có hóa đơn'],
        [M('resample("ME")') + ': cắt trục thời gian thành ' + T(VANG, 'từng tháng') + ' (ME = month end, nhãn là ngày cuối tháng)'],
        [M('.sum()') + ': cộng trong từng khung → mỗi tháng một số. Giống groupby, nhóm là ' + T(VANG, 'khung thời gian')],
        ['Đổi khung: ' + M('"D"') + ' ngày · ' + M('"W"') + ' tuần · ' + M('"ME"') + ' tháng · ' + M('"QE"') + ' quý · ' + M('"YE"') + ' năm'],
      ], 28);
      return st => {
        C.sang(st >= 1 ? 0 : -1);
        gt(st, 200);
        cot.forEach((r, i) => dat(r, { o: st >= 2 ? .35 : 1, tre: st === 0 ? 10 * i : 0 }));
        hop.forEach((n, k) => mo(n, st >= 1, st === 1 ? 250 * k : 0));
        tong.forEach((n, k) => dd(n, { o: st >= 2 ? 1 : 0, tre: st === 2 ? 300 + 250 * k : 0 }));
        mui.forEach((p, k) => mo(p, st >= 2, st === 2 ? 250 * k : 0));
      };
    },

    /* ===== shift(1): tháng trước đứng cạnh tháng này (cell 23) ===== */
    'shift'(svg) {
      const C = maCode(svg, 0, 0, 1500, ['bang = thang.to_frame("doanh_thu")', 'bang["thang_truoc"] = bang["doanh_thu"].shift(1)', 'bang["tang_pct"] = ((bang["doanh_thu"] - bang["thang_truoc"]) / bang["thang_truoc"] * 100).round(1)'], 22);
      const NG = ['2009-12-31', '2010-01-31', '2010-02-28', '2010-03-31'];
      const DT = ['822484', '651155', '551505', '830915'];
      const PCT = ['NaN', '-20.8', '-15.3', '50.7'];
      const cy = r => 300 + r * 76, XD = 420, XT = 680, XP = 930;
      nhanMono(svg, 110, 230, 'invoice_date', 'var(--mo)', 20);
      NG.forEach((t, r) => nhanMono(svg, 110, cy(r) + 8, t, 'var(--mo)', 22));
      const H = (t, x, w, mau) => { const n = oBang(svg, w, 54, t, { fs: 22, vien: mau, dam: 800, nen: '#2f7fc11a' }); dd(n, { x, y: 222 }); return n; };
      H('doanh_thu', XD, 200, XANH);
      const hT = H('thang_truoc', XT, 220, VANG); dd(hT, { o: 0 });
      const hP = H('tang_pct', XP, 180, LUC); dd(hP, { o: 0 });
      DT.forEach((v, r) => { const n = oBang(svg, 200, 62, v, { fs: 26, dam: 800 }); dd(n, { x: XD, y: cy(r) }); });
      const ban = DT.map((v, r) => { const n = oBang(svg, 200, 62, v, { fs: 26, dam: 800, vien: VANG }); dd(n, { x: XD, y: cy(r), o: 0 }); return n; });
      const nan = oBang(svg, 200, 62, 'NaN', { fs: 26, dam: 800, mauChu: DO, vien: VANG }); dd(nan, { x: XT, y: cy(0), o: 0 });
      const pct = PCT.map((v, r) => { const n = oBang(svg, 180, 62, v, { fs: 26, dam: 800, vien: LUC, mauChu: v === 'NaN' ? DO : v.startsWith('-') ? DO : LUC }); dd(n, { x: XP, y: cy(r), o: 0 }); return n; });
      const cong = chu(svg, 0, 650, '', { 'text-anchor': 'start', 'font-size': 28, style: `fill:var(--chu);font-weight:700;font-family:${MONO}` });
      cong.innerHTML = `(651155 − 822484) / 822484 × 100 = ${T(DO, '−20.8')}`;
      cong.style.opacity = 0;
      const vien1 = dai(svg, XD - 110, cy(1) - 38, XP + 100 - (XD - 110), 76, VANG);
      const gt = loiGiai(svg, 1120, 250, [
        ['Doanh thu từng tháng', '(kết quả resample)', 'Muốn so với ' + T(VANG, 'tháng trước')],
        [M('shift(1)') + ': cả cột', T(XANH, 'trượt xuống 1 dòng'), 'Dòng đầu không có', 'tháng trước → NaN'],
        ['Tháng này và tháng trước', T(VANG, 'cùng một dòng') + ':', 'trừ, chia như Excel', 'Tháng 3/2010 tăng ' + T(LUC, '50,7%')],
      ], 28);
      return st => {
        C.sang(st);
        gt(st, 200);
        dd(hT, { o: st >= 1 ? 1 : 0, tre: 200 });
        ban.forEach((n, r) => dd(n, st >= 1 ? { x: XT, y: cy(r + 1), o: r === 3 ? 0 : 1, tre: 300 + 120 * r } : { x: XD, y: cy(r), o: 0 }));
        dd(nan, { o: st >= 1 ? 1 : 0, tre: st >= 1 ? 900 : 0 });
        dd(hP, { o: st >= 2 ? 1 : 0, tre: 200 });
        pct.forEach((n, r) => dd(n, { o: st >= 2 ? 1 : 0, tre: st === 2 ? 600 + 150 * r : 0 }));
        mo(vien1, st === 2, 200); mo(cong, st === 2, 400);
      };
    },
  };
});
