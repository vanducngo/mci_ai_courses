/* Hoạt hình của Buổi 2 (EDA). Khung dùng chung: _chung/slide_engine/hoat_hinh.js, bieu_do.js. Số liệu thật: du_lieu.js */
HOAT_HINH(({ tao, g, chu, hop, dat, rng, tinh, VANG, XANH, DO, LUC }) => {
  const D = window.DU_LIEU, BD = window.BD;
  const so = (v, n = 0) => v.toLocaleString('vi-VN', { maximumFractionDigits: n });
  const gauss = r => { const u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const chuTrai = { 'text-anchor': 'start' }, chuPhai = { 'text-anchor': 'end' };
  const mo = 'fill:var(--mo)';
  const chip = (cha, t, w, mau, fs = 24) => {
    const n = g(cha);
    hop(n, 0, 0, w, 60, { rx: 30, style: `fill:${mau}33;stroke:${mau};stroke-width:3` });
    chu(n, w / 2, 39, t, { 'font-size': fs, 'font-weight': 800 });
    return n;
  };
  const cot = (cha, x, y, w, hh, mau, st = '') => hop(cha, x, y, w, hh, { rx: 4, style: `fill:${mau};stroke:none;${st}` });
  // thanh nảy lên từ đáy
  const tuDay = e => { e.style.transformBox = 'fill-box'; e.style.transformOrigin = '50% 100%'; return e; };

  return {
    /* 1. Xếp từng cột của SmartTech vào đúng hộp kiểu dữ liệu */
    'loai-du-lieu'(svg) {
      const B = [
        ['Số liên tục', 'nhận mọi giá trị trong khoảng', XANH, ['Price_k', 'Total_Amount_k']],
        ['Số rời rạc', 'chỉ số nguyên, đếm được', XANH, ['Quantity', 'Discount_Pct']],
        ['Phân loại danh nghĩa', 'nhóm, không có thứ tự', VANG, ['Category', 'Customer_Segment']],
        ['Nhị phân', 'chỉ có hai giá trị', VANG, ['Channel']],
        ['Phân loại có thứ tự', 'nhóm xếp hạng được', VANG, ['Đánh giá 1–5 sao']]];
      const bw = 330, gap = 22, chips = [];
      B.forEach(([ten, phu, m, ds], i) => {
        const x = i * (bw + gap);
        hop(svg, x, 0, bw, 440, { style: `fill:${m}14;stroke:${m};stroke-width:3;stroke-dasharray:12 8` });
        chu(svg, x + bw / 2, 52, ten, { 'font-size': 28, 'font-weight': 800 });
        chu(svg, x + bw / 2, 90, phu, { 'font-size': 21, style: mo });
        ds.forEach((t, j) => chips.push({ n: chip(svg, t, 290, m, 24), i, j }));
      });
      const khac = chu(svg, 870, 690, 'Order_ID (mã đơn) và Order_Date (ngày giờ): xử lý riêng, không xếp vào 5 hộp này', { 'font-size': 26, style: mo });
      return st => {
        chips.forEach((c, k) => {
          const vao = st >= c.i + 1;
          dat(c.n, vao ? { x: c.i * (bw + gap) + 20, y: 135 + c.j * 90, tre: c.j * 150 } : { x: (k % 5) * 345 + 20, y: 510 + Math.floor(k / 5) * 80 });
        });
        dat(khac, { o: st >= 6 ? 1 : 0 });
      };
    },

    /* 2. Trung bình, trung vị, yếu vị, khoảng */
    'trung-binh'(svg) {
      const V = [7, 3, 4, 1, 7, 6], x0 = 90, u = 190, X = v => x0 + v * u, yL = 330;
      tao('line', { x1: X(-.3), x2: X(8.3), y1: yL, y2: yL, style: 'stroke:var(--mo);stroke-width:4' }, svg);
      for (let v = 0; v <= 8; v++) chu(svg, X(v), yL + 34, v, { 'font-size': 22, style: mo });
      const dung = {};
      const dots = V.map(v => {
        const k = dung[v] = (dung[v] || 0) + 1, n = g(svg);
        tao('circle', { r: 33, fill: XANH }, n);
        chu(n, 0, 10, v, { 'font-size': 28, 'font-weight': 800, style: 'fill:#fff' });
        dat(n, { x: X(v), y: yL - 34 - (k - 1) * 68 });
        return n;
      });
      const co = (mau, t, x, y, anchor) => {
        const n = g(svg);
        tao('line', { x1: 0, x2: 0, y1: 150, y2: yL, style: `stroke:${mau};stroke-width:6;stroke-dasharray:10 7` }, n);
        chu(n, anchor === 'end' ? -10 : 10, 168, t, { 'font-size': 28, 'font-weight': 800, 'text-anchor': anchor, style: `fill:${mau}` });
        return n;
      };
      const mean = co(DO, 'Trung bình = 28 ÷ 6 = 4,67', 0, 0, 'end'), med = co(LUC, 'Trung vị = 5', 0, 0, 'start');
      // dãy đã sắp xếp
      const xs = [...V].sort((a, b) => a - b), dayS = g(svg);
      chu(dayS, 90 + 180, 55, 'Xếp từ nhỏ đến lớn:', { 'font-size': 24, style: mo, 'text-anchor': 'end' });
      const o = xs.map((v, i) => {
        hop(dayS, 280 + i * 85, 20, 74, 62, { rx: 10, style: `fill:${(i === 2 || i === 3) ? LUC + '55' : 'var(--the)'};stroke:${(i === 2 || i === 3) ? LUC : '#8886'};stroke-width:3` });
        return chu(dayS, 317 + i * 85, 63, v, { 'font-size': 30, 'font-weight': 800 });
      });
      const giua = chu(dayS, 280 + 3 * 85, 112, '(4 + 6) ÷ 2 = 5, hai số ở giữa', { 'font-size': 24, style: `fill:${LUC}` });
      const ring = tao('ellipse', { rx: 56, ry: 108, cx: 0, cy: 0, style: `fill:${VANG}22;stroke:${VANG};stroke-width:5;stroke-dasharray:10 6` }, svg);
      const ringT = chu(svg, 0, 0, 'Yếu vị = 7 (xuất hiện nhiều nhất)', { 'font-size': 26, 'font-weight': 800, style: `fill:#b07d00`, 'text-anchor': 'end' });
      const kh = g(svg);
      tao('path', { d: `M${X(1)} 440 v22 H${X(7)} v-22`, style: 'fill:none;stroke:var(--chu);stroke-width:4' }, kh);
      chu(kh, (X(1) + X(7)) / 2, 510, 'Khoảng = 7 − 1 = 6', { 'font-size': 30, 'font-weight': 800 });
      return st => {
        dat(mean, { x: X(28 / 6), o: st >= 1 ? 1 : 0 });
        dat(med, { x: X(5), o: st >= 2 ? 1 : 0 });
        dat(dayS, { o: st >= 2 ? 1 : 0 });
        dat(ring, { x: X(7), y: yL - 68, o: st >= 3 ? 1 : 0 });
        dat(ringT, { x: X(7) + 40, y: yL - 260, o: st >= 3 ? 1 : 0 });
        dat(kh, { o: st >= 4 ? 1 : 0 });
      };
    },

    /* 3. Một giá trị ngoại lai kéo trung bình, không kéo được trung vị */
    'ngoai-lai'(svg) {
      const V = [7, 3, 4, 1, 7, 6], x0 = 80, u = 14.2, X = v => x0 + v * u, yL = 330;
      tao('line', { x1: X(-1), x2: X(112), y1: yL, y2: yL, style: 'stroke:var(--mo);stroke-width:4' }, svg);
      [0, 20, 40, 60, 80, 100].forEach(v => chu(svg, X(v), yL + 36, v, { 'font-size': 22, style: mo }));
      const dung = {};
      V.forEach(v => { const k = dung[v] = (dung[v] || 0) + 1; tao('circle', { cx: X(v), cy: yL - 20 - (k - 1) * 40, r: 18, fill: XANH }, svg); });
      const ngoai = g(svg);
      tao('circle', { r: 26, fill: DO, stroke: '#fff', 'stroke-width': 4 }, ngoai);
      chu(ngoai, 0, 9, '100', { 'font-size': 22, 'font-weight': 800, style: 'fill:#fff' });
      const nganh = chu(svg, X(100), yL - 80, 'một đơn cực lớn', { 'font-size': 24, style: `fill:${DO}` });
      const co = (mau, y) => {
        const n = g(svg);
        tao('line', { x1: 0, x2: 0, y1: y + 10, y2: yL, style: `stroke:${mau};stroke-width:6;stroke-dasharray:10 7` }, n);
        const t = chu(n, 12, y, '', { 'font-size': 30, 'font-weight': 800, 'text-anchor': 'start', style: `fill:${mau}` });
        return { n, t };
      };
      const mean = co(DO, 100), med = co(LUC, 150);
      const kq = chu(svg, 870, 450, '', { 'font-size': 32, 'font-weight': 800 });
      return st => {
        dat(ngoai, st >= 1 ? { x: X(100), y: yL - 26 } : { x: X(100) + 300, y: yL - 26, o: 0 });
        dat(nganh, { o: st >= 1 ? 1 : 0, tre: 600 });
        const m = st >= 2 ? 128 / 7 : 28 / 6, md = st >= 2 ? 6 : 5;
        dat(mean.n, { x: X(m), tre: st >= 2 ? 400 : 0 }); dat(med.n, { x: X(md) });
        mean.t.textContent = `Trung bình ${so(m, 2)}`; med.t.textContent = `Trung vị ${so(md, 0)}`;
        kq.textContent = st >= 2 ? 'Trung bình nhảy từ 4,67 lên 18,29. Trung vị chỉ nhích từ 5 lên 6.' : st >= 1 ? 'Thêm một đơn hàng 100...' : 'Sáu đơn hàng bình thường';
        kq.style.fill = st >= 2 ? DO : 'var(--chu)';
      };
    },

    /* 4. Độ lệch chuẩn: cùng trung bình, độ chênh khác nhau */
    'do-lech-chuan'(svg) {
      const r = rng(9), X = v => 100 + v * 15.4, Mau = [XANH, VANG];
      const dong = [{ ten: 'Lớp A · điểm đồng đều', y: 170, sd: 5 }, { ten: 'Lớp B · điểm chênh lệch lớn', y: 400, sd: 15 }];
      tao('line', { x1: X(0), x2: X(100), y1: 515, y2: 515, style: 'stroke:var(--mo);stroke-width:3' }, svg);
      [0, 25, 50, 75, 100].forEach(v => chu(svg, X(v), 548, v, { 'font-size': 22, style: mo }));
      chu(svg, X(50), 590, 'Điểm thi', { 'font-size': 22, style: mo });
      const bands = [], dots = [], nhan = [];
      dong.forEach(({ ten, y, sd }, k) => {
        chu(svg, X(0), y - 100, ten, { 'font-size': 28, 'font-weight': 800, 'text-anchor': 'start' });
        hop(svg, X(0), y - 70, X(100) - X(0), 140, { rx: 10, style: 'fill:var(--the);stroke:#8884;stroke-width:2' });
        const b = tao('rect', { x: X(50 - sd), y: y - 70, width: X(50 + sd) - X(50 - sd), height: 140, style: `fill:${Mau[k]}30;stroke:${Mau[k]};stroke-width:3` }, svg);
        bands.push(b);
        let trong = 0;
        for (let i = 0; i < 60; i++) {
          const v = Math.max(1, Math.min(99, 50 + sd * gauss(r))), c = tao('circle', { cx: X(v), cy: y + (r() - .5) * 100, r: 9, fill: Mau[k] }, svg);
          if (Math.abs(v - 50) <= sd) trong++;
          dots.push(c);
        }
        nhan.push(chu(svg, X(50 + sd) + 14, y - 80, `độ lệch chuẩn ≈ ${sd}`, { 'font-size': 26, 'font-weight': 800, 'text-anchor': 'start' }));
        nhan.push(chu(svg, X(50 + sd) + 14, y + 100, `${Math.round(trong / 60 * 100)}% học viên nằm trong dải`, { 'font-size': 22, style: mo, 'text-anchor': 'start' }));
      });
      const tb = tao('line', { x1: X(50), x2: X(50), y1: 50, y2: 515, style: 'stroke:var(--chu);stroke-width:3;stroke-dasharray:10 8' }, svg);
      const tbt = chu(svg, X(50), 28, 'Cả hai lớp: điểm trung bình = 50', { 'font-size': 28, 'font-weight': 800 });
      return st => {
        dots.forEach((d, i) => { d.style.opacity = st >= 0 ? 1 : 0; });
        bands.forEach(b => { b.style.opacity = st >= 1 ? 1 : 0; });
        nhan.forEach(t => { t.style.opacity = st >= 1 ? 1 : 0; });
        tb.style.opacity = tbt.style.opacity = 1;
      };
    },

    /* 5. Histogram: điểm rơi vào ô, ô thành cột */
    'histogram'(svg, w, h) {
      const t = BD.khung(svg, w, h, { x: [0, 210000], y: [0, 1800], L: 100, B: 100, T: 20, xt: [0, 50000, 100000, 150000, 200000], xf: v => so(v), yt: [0, 500, 1000, 1500], xl: 'Doanh thu đơn hàng (nghìn đồng)', yl: 'Số đơn hàng', fs: 20 });
      const bw = t.X(10000) - t.X(0), y0 = t.Y(0), dem = new Array(21).fill(0), diem = [];
      D.mau.forEach(v => {
        const b = Math.min(20, Math.floor(v / 10000)), k = dem[b]++;
        const c = tao('circle', { r: 4.6, fill: XANH }, svg);
        diem.push({ c, x: t.X(b * 10000) + bw / 2 - 15 + (k % 4) * 10, y: y0 - 7 - Math.floor(k / 4) * 10, tre: diem.length * 9 });
      });
      const cotN = D.hist.map((n, i) => {
        const e = tuDay(tao('rect', { x: t.X(i * 10000) + 1.5, y: t.Y(n), width: bw - 3, height: y0 - t.Y(n), rx: 3, fill: i === 20 ? DO : VANG, 'fill-opacity': .85 }, svg));
        return e;
      });
      const tren = chu(svg, t.X(205000), t.Y(188) - 14, '≥ 200.000', { 'font-size': 20, style: `fill:${DO}` });
      const dg = (v, mau, ten, y) => {
        const n = g(svg);
        tao('line', { x1: 0, x2: 0, y1: y + 12, y2: y0, style: `stroke:${mau};stroke-width:5;stroke-dasharray:10 7` }, n);
        chu(n, 12, y, ten, { 'font-size': 26, 'font-weight': 800, 'text-anchor': 'start', style: `fill:${mau}` });
        dat(n, { x: t.X(v) });
        return n;
      };
      const trungVi = dg(D.tong.median, LUC, `Trung vị ${so(D.tong.median)}`, 60), trungBinh = dg(D.tong.mean, DO, `Trung bình ${so(D.tong.mean)}`, 110);
      const duoi = g(svg);
      tao('path', { d: `M${t.X(60000)} ${t.Y(650)} H${t.X(190000)}`, style: 'fill:none;stroke:var(--chu);stroke-width:4' }, duoi);
      tao('path', { d: `M${t.X(190000) - 18} ${t.Y(650) - 14} L${t.X(190000)} ${t.Y(650)} L${t.X(190000) - 18} ${t.Y(650) + 14}`, style: 'fill:none;stroke:var(--chu);stroke-width:4' }, duoi);
      chu(duoi, t.X(125000), t.Y(650) - 20, 'đuôi dài bên phải: ít đơn rất lớn', { 'font-size': 26, 'font-weight': 800 });
      return st => {
        diem.forEach(({ c, x, y, tre }) => { c.setAttribute('cx', x); c.setAttribute('cy', y); dat(c, st >= 1 ? { x: 0, y: 0, o: st >= 2 ? 0 : 1, tre: st >= 2 ? 0 : tre } : { x: 0, y: -380, o: 0 }); });
        cotN.forEach((c, i) => { c.style.transform = st >= 2 ? 'scaleY(1)' : 'scaleY(0)'; c.style.transitionDelay = st === 2 ? i * 40 + 'ms' : '0ms'; });
        dat(tren, { o: st >= 2 ? 1 : 0, tre: 900 });
        dat(trungVi, { x: t.X(D.tong.median), o: st >= 3 ? 1 : 0 }); dat(trungBinh, { x: t.X(D.tong.mean), o: st >= 3 ? 1 : 0, tre: 300 });
        dat(duoi, { o: st >= 4 ? 1 : 0 });
      };
    },

    /* 6. Boxplot dựng từng lớp từ dữ liệu thật */
    'hop-rau'(svg, w, h) {
      const T = D.tong, t = BD.khung(svg, w, h, { x: [0, 262000], y: [0, 1], L: 70, R: 50, T: 50, B: 90, xt: [0, 50000, 100000, 150000, 200000, 250000], xf: v => so(v), xl: 'Doanh thu đơn hàng (nghìn đồng)', fs: 22 });
      const yc = 230, X = t.X;
      D.mau.forEach(v => tao('line', { x1: X(Math.min(v, 255000)), x2: X(Math.min(v, 255000)), y1: yc - 16, y2: yc + 16, style: 'stroke:#8886;stroke-width:2' }, svg));
      const nhanQ = [['Q1', T.q1], ['Trung vị', T.median], ['Q3', T.q3]].map(([ten, v], i) => {
        const n = g(svg), mau = [XANH, LUC, XANH][i];
        tao('line', { x1: 0, x2: 0, y1: 118, y2: 345, style: `stroke:${mau};stroke-width:5` }, n);
        chu(n, 0, i === 1 ? 44 : 74, ten, { 'font-size': 24, 'font-weight': 800, style: `fill:${mau}` });
        chu(n, 0, i === 1 ? 74 : 104, so(v), { 'font-size': 22, style: mo });
        dat(n, { x: X(v), o: 0 });
        return { n, v };
      });
      const box = tao('rect', { x: X(T.q1), y: yc - 58, width: X(T.q3) - X(T.q1), height: 116, rx: 4, style: `fill:${VANG}55;stroke:${VANG};stroke-width:5` }, svg);
      box.style.transformBox = 'fill-box'; box.style.transformOrigin = '0 50%';
      const iqr = g(svg);
      tao('path', { d: `M${X(T.q1)} 375 v14 H${X(T.q3)} v-14`, style: 'fill:none;stroke:var(--chu);stroke-width:4' }, iqr);
      chu(iqr, (X(T.q1) + X(T.q3)) / 2, 425, `IQR = Q3 − Q1 = ${so(T.iqr)}`, { 'font-size': 26, 'font-weight': 800 });
      const rau = g(svg);
      tao('path', { d: `M${X(T.q3)} ${yc} H${X(T.whiskerTren)} M${X(T.whiskerTren)} ${yc - 30} v60 M${X(T.q1)} ${yc} H${X(T.min)} M${X(T.min)} ${yc - 30} v60`, style: 'fill:none;stroke:var(--chu);stroke-width:5' }, rau);
      chu(rau, X(T.raoTren) + 30, 340, `Rào = Q3 + 1,5 × IQR = ${so(T.raoTren)}`, { 'font-size': 24, 'font-weight': 800, 'text-anchor': 'start' });
      const ngoai = g(svg);
      const r = rng(4);
      D.ngoai.forEach(v => tao('circle', { cx: X(v), cy: yc + (r() - .5) * 90, r: 8, fill: DO, 'fill-opacity': .8 }, ngoai));
      chu(ngoai, X(150000), 140, `${T.ngoaiLai} đơn ngoại lai (${so(T.ngoaiLai / T.n * 100, 1)}%)`, { 'font-size': 28, 'font-weight': 800, style: `fill:${DO}` });
      chu(ngoai, X(255000) - 10, 300, `→ lớn nhất ${so(T.max)}`, { 'font-size': 22, style: `fill:${DO}`, 'text-anchor': 'end' });
      return st => {
        nhanQ.forEach(({ n, v }, i) => dat(n, { x: X(v), o: st >= 1 ? 1 : 0, tre: i * 200 }));
        box.style.transform = st >= 2 ? 'scaleX(1)' : 'scaleX(0)'; box.style.opacity = st >= 2 ? 1 : 0;
        dat(iqr, { o: st >= 2 ? 1 : 0, tre: 500 }); dat(rau, { o: st >= 3 ? 1 : 0 }); dat(ngoai, { o: st >= 4 ? 1 : 0 });
      };
    },

    /* 7. Lệch trái, lệch phải, độ nhọn */
    'lech-nhon'(svg, w, h) {
      const X = v => 60 + v * (w - 120) / 10, yb = h - 90, k = 640;
      const pdfs = {
        doiXung: x => Math.exp(-((x - 5) ** 2) / (2 * 1.3 ** 2)) / (1.3 * Math.sqrt(2 * Math.PI)),
        phai: x => (x > 0 ? x / 1.21 * Math.exp(-x / 1.1) : 0),
        trai: x => (10 - x > 0 ? (10 - x) / 1.21 * Math.exp(-(10 - x) / 1.1) : 0),
        nhon: x => Math.exp(-Math.abs(x - 5) / 0.919) / (2 * 0.919),
        tu: x => Math.exp(-((x - 5) ** 2) / (2 * 1.3 ** 2)) / (1.3 * Math.sqrt(2 * Math.PI))
      };
      const ve = (f, mau) => {
        let d = `M${X(0)} ${yb}`;
        for (let x = 0; x <= 10.001; x += .1) d += ` L${X(x)} ${yb - f(x) * k}`;
        d += ` L${X(10)} ${yb} Z`;
        return tao('path', { d, style: `fill:${mau}33;stroke:${mau};stroke-width:5` }, svg);
      };
      const thongKe = f => {
        let tong = 0, tb = 0; const xs = [], ps = [];
        for (let x = 0; x <= 10; x += .01) { xs.push(x); ps.push(f(x)); tong += f(x); tb += x * f(x); }
        let c = 0, md = 0; for (let i = 0; i < xs.length; i++) { c += ps[i]; if (c >= tong / 2) { md = xs[i]; break; } }
        return { tb: tb / tong, md };
      };
      const co = (v, mau, ten, y) => { const n = g(svg); tao('line', { x1: 0, x2: 0, y1: y + 12, y2: yb, style: `stroke:${mau};stroke-width:5;stroke-dasharray:10 7` }, n); chu(n, 10, y, ten, { 'font-size': 24, 'font-weight': 800, 'text-anchor': 'start', style: `fill:${mau}` }); dat(n, { x: X(v) }); return n; };
      const nhom = (kieu, mau, tieuDe) => {
        const f = pdfs[kieu], s = thongKe(f), n = g(svg);
        const hinh = ve(f, mau); n.appendChild(hinh);
        const tb = co(s.tb, DO, 'trung bình', 70), md = co(s.md, LUC, 'trung vị', 120);
        n.appendChild(tb); n.appendChild(md);
        chu(n, w / 2, h - 30, tieuDe, { 'font-size': 30, 'font-weight': 800 });
        tao('line', { x1: X(0), x2: X(10), y1: yb, y2: yb, style: 'stroke:var(--mo);stroke-width:3' }, n);
        return n;
      };
      const G = [nhom('doiXung', XANH, 'Đối xứng: trung bình = trung vị'), nhom('phai', VANG, 'Lệch phải: trung bình > trung vị (như doanh thu SmartTech)'), nhom('trai', LUC, 'Lệch trái: trung bình < trung vị (như điểm thi bài dễ)')];
      const kt = g(svg);
      const a = ve(pdfs.nhon, DO), b2 = ve(pdfs.tu, XANH); kt.appendChild(a); kt.appendChild(b2);
      chu(kt, X(5), h - 30, 'Độ nhọn: đỉnh nhọn + đuôi dày (đỏ) → nhiều giá trị cực đoan hơn', { 'font-size': 28, 'font-weight': 800 });
      tao('line', { x1: X(0), x2: X(10), y1: yb, y2: yb, style: 'stroke:var(--mo);stroke-width:3' }, kt);
      return st => { G.forEach((n, i) => dat(n, { o: st === i + 1 ? 1 : 0 })); dat(kt, { o: st >= 4 ? 1 : 0 }); };
    },

    /* 8. Biểu đồ cột và biểu đồ tròn của cùng một dữ liệu */
    'cot-tron'(svg, w, h) {
      const L = D.loai, t = BD.khung(svg, 1000, h, { x: [0, 5], y: [0, 2000], L: 100, B: 110, T: 20, yt: [0, 500, 1000, 1500, 2000], fs: 22, yl: 'Số đơn hàng' });
      const mau = [VANG, XANH, DO, LUC, '#a07cff'], bw = 130, y0 = t.Y(0);
      const cots = L.so.map((n, i) => {
        const x = t.X(i + .5) - bw / 2, e = tuDay(tao('rect', { x, y: t.Y(n), width: bw, height: y0 - t.Y(n), rx: 6, fill: VANG }, svg));
        chu(svg, x + bw / 2, y0 + 38, L.ten[i], { 'font-size': 22 });
        const v = chu(svg, x + bw / 2, t.Y(n) - 12, so(n), { 'font-size': 24, 'font-weight': 800 });
        return { e, v };
      });
      const tron = g(svg), tong = L.so.reduce((a, b) => a + b, 0);
      let a0 = 0;
      L.so.forEach((n, i) => {
        const a1 = a0 + n / tong * 360, m = (a0 + a1) / 2 - 90;
        tao('path', { d: BD.cung(1390, 300, 210, a0, a1), style: `fill:${mau[i]};stroke:var(--the);stroke-width:4` }, tron);
        chu(tron, 1390 + 135 * Math.cos(m * Math.PI / 180), 300 + 135 * Math.sin(m * Math.PI / 180) + 8, so(n / tong * 100, 1) + '%', { 'font-size': 22, 'font-weight': 800, style: 'fill:#111' });
        a0 = a1;
      });
      L.ten.forEach((t2, i) => { tao('rect', { x: 1210 + (i % 3) * 190, y: 540 + Math.floor(i / 3) * 40, width: 22, height: 22, rx: 5, fill: mau[i] }, tron); chu(tron, 1240 + (i % 3) * 190, 559 + Math.floor(i / 3) * 40, t2, { 'font-size': 20, ...chuTrai }); });
      const note = chu(svg, 1390, 590, '', { 'font-size': 1 });
      return st => {
        cots.forEach(({ e, v }, i) => { e.style.transform = st >= 1 ? 'scaleY(1)' : 'scaleY(0)'; e.style.transitionDelay = st === 1 ? i * 150 + 'ms' : '0ms'; dat(v, { o: st >= 1 ? 1 : 0, tre: st === 1 ? 500 + i * 150 : 0 }); });
        dat(tron, { o: st >= 2 ? 1 : 0 });
      };
    },

    /* 9. Bảng chéo hai biến phân loại */
    'bang-cheo'(svg) {
      const C = D.cheo, tong = C.so.map(r => r.reduce((a, b) => a + b, 0)), tcot = C.cot.map((_, j) => C.so.reduce((a, r) => a + r[j], 0)), N = D.tong.n;
      const du = [['Channel \\ Segment', ...C.cot, 'Tổng'], ...C.hang.map((hn, i) => [hn, ...C.so[i].map(String), String(tong[i])]), ['Tổng', ...tcot.map(String), String(N)]];
      const b = BD.bang(svg, 0, 0, [260, 200, 220, 160, 160], 100, du, { fs: 28, mau: (r, c) => (r === 0 || c === 0) ? '#8882' : null });
      const phanTram = C.so.map((r, i) => r.map((v, j) => so(v / tcot[j] * 100, 1) + '%'));
      const cap = chu(svg, 500, 470, '', { 'font-size': 28, 'font-weight': 800 });
      return st => {
        for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
          const tx = b.cells[i + 1][j + 1].lastChild;
          tx.textContent = st >= 3 ? phanTram[i][j] : du[i + 1][j + 1];
          tx.style.opacity = st >= 1 ? 1 : 0;
          b.cells[i + 1][j + 1].firstChild.style.fill = st >= 3 ? (i === 1 ? VANG + '66' : XANH + '44') : 'var(--the)';
        }
        for (let i = 0; i < 3; i++) { const tx = b.cells[3][i + 1].lastChild; tx.style.opacity = st >= 2 ? 1 : 0; tx.textContent = st >= 3 ? '100%' : du[3][i + 1]; }
        [1, 2].forEach(i => { b.cells[i][4].lastChild.style.opacity = st >= 2 ? 1 : 0; });
        b.cells[3][4].lastChild.style.opacity = st >= 2 ? 1 : 0;
        cap.textContent = st >= 3 ? 'Mỗi cột chia 100%: Online ≈ 55% ở cả 3 nhóm khách' : '';
      };
    },

    /* 10. Hệ số tương quan r */
    'tuong-quan'(svg, w, h) {
      const t = BD.khung(svg, w, h, { x: [-3.2, 3.2], y: [-3.2, 3.2], L: 30, R: 30, T: 20, B: 150, fs: 1 }), r = rng(21), n = 70;
      const z1 = [...Array(n)].map(() => gauss(r)), z2 = [...Array(n)].map(() => gauss(r));
      const pts = z1.map(() => tao('circle', { r: 9, fill: VANG, 'fill-opacity': .85 }, svg));
      const m = g(svg), mx = a => 60 + (a + 1) / 2 * (w - 120), ym = h - 70;
      tao('line', { x1: mx(-1), x2: mx(1), y1: ym, y2: ym, style: 'stroke:var(--mo);stroke-width:6;stroke-linecap:round' }, m);
      [-1, 0, 1].forEach(v => chu(m, mx(v), ym + 40, v === 0 ? '0' : v > 0 ? '+1' : '−1', { 'font-size': 24, style: mo }));
      const con = tao('circle', { r: 16, fill: DO, stroke: '#fff', 'stroke-width': 4 }, svg);
      const lab = chu(svg, w - 50, 80, '', { 'font-size': 52, 'font-weight': 800, 'text-anchor': 'end' });
      const mt = chu(svg, w - 50, 125, '', { 'font-size': 26, 'text-anchor': 'end', style: mo });
      const TT = [[0, 'không liên quan'], [.5, 'vừa, cùng chiều'], [.9, 'mạnh, cùng chiều'], [-.8, 'mạnh, ngược chiều']];
      return st => {
        const [rr, mota] = TT[Math.min(st, 3)];
        pts.forEach((p, i) => dat(p, { x: t.X(z1[i]), y: t.Y(rr * z1[i] + Math.sqrt(1 - rr * rr) * z2[i]), tre: i * 7 }));
        dat(con, { x: mx(rr), y: ym });
        lab.textContent = 'r = ' + so(rr, 1); mt.textContent = mota;
      };
    },

    /* 11. Ma trận tương quan của SmartTech */
    'ma-tran-tq'(svg) {
      const Q = D.tq, ten = Q.ten, du = [['', ...ten], ...ten.map((a, i) => [a, ...Q.v[i].map(v => so(v, 2))])];
      const b = BD.bang(svg, 0, 0, [220, 170, 170, 190, 220], 92, du, { fs: 24, mau: (r, c) => (r === 0 || c === 0) ? '#8882' : null });
      for (let c = 1; c < 5; c++) b.cells[0][c].lastChild.setAttribute('font-size', 20);
      for (let r = 1; r < 5; r++) b.cells[r][0].lastChild.setAttribute('font-size', 20);
      const ring = (r, c) => { const e = tao('rect', { x: 0, y: 0, width: [220, 170, 170, 190, 220][c] - 4, height: 88, rx: 8, style: `fill:none;stroke:${DO};stroke-width:6` }, b.cells[r][c]); return e; };
      const r1 = ring(4, 2), r2 = ring(2, 4), r3 = ring(3, 1), r4 = ring(3, 4);
      const cap = chu(svg, 480, 545, '', { 'font-size': 28, 'font-weight': 800 });
      return st => {
        for (let r = 1; r < 5; r++) for (let c = 1; c < 5; c++) {
          b.cells[r][c].firstChild.style.fill = st >= 1 ? BD.nhiet(Q.v[r - 1][c - 1]) : 'var(--the)';
          b.cells[r][c].lastChild.style.opacity = st >= 1 ? 1 : 0;
        }
        [r1, r2].forEach(e => { e.style.opacity = st === 2 ? 1 : 0; }); [r3, r4].forEach(e => { e.style.opacity = st === 3 ? 1 : 0; });
        cap.textContent = st === 2 ? 'Số lượng ↔ Doanh thu: 0,71, mạnh nhất (mua nhiều thì tiền nhiều)' : st === 3 ? 'Giảm giá ↔ mọi cột khác: gần 0, không liên quan' : st === 1 ? 'Vàng = cùng chiều · Xanh = ngược chiều · càng đậm càng mạnh' : '';
      };
    },

    /* 12. Quá nhiều điểm: scatter thành bản đồ mật độ */
    'mat-do'(svg, w, h) {
      const t = BD.khung(svg, w, h, { x: [0, 35000], y: [0, 200000], L: 160, B: 90, xt: [0, 10000, 20000, 30000], yt: [0, 50000, 100000, 150000, 200000], xf: v => so(v), yf: v => so(v), xl: 'Price_k (nghìn đồng)', yl: 'Total_Amount_k', fs: 20 });
      const p = D.diem.x.map((x, i) => tao('circle', { cx: t.X(x), cy: t.Y(D.diem.y[i]), r: 4, fill: XANH, 'fill-opacity': .4 }, svg));
      const hx = g(svg), mx = Math.max(...D.hex.flat());
      D.hex.forEach((cotH, i) => cotH.forEach((c, j) => {
        if (!c) return;
        hop(hx, t.X(i * 2500) + 1, t.Y((j + 1) * 200000 / 14) + 1, t.X(2500) - t.X(0) - 2, t.Y(0) - t.Y(200000 / 14) - 2, { rx: 4, style: `fill:${VANG};fill-opacity:${(.08 + .92 * Math.pow(c / mx, .4)).toFixed(2)};stroke:none` });
      }));
      return st => { p.forEach(e => { e.style.opacity = st >= 1 ? .12 : 1; }); dat(hx, { o: st >= 1 ? 1 : 0 }); };
    },

    /* 13. Boxplot so sánh nhiều nhóm */
    'hop-nhom'(svg, w, h) {
      const ten = Object.keys(D.hop).sort((a, b) => D.hop[a].med - D.hop[b].med), t = BD.khung(svg, w, h, { x: [0, 36000], y: [0, 1], L: 190, R: 30, T: 20, B: 90, xt: [0, 10000, 20000, 30000], xf: v => so(v), xl: 'Price_k (nghìn đồng)', fs: 22 });
      const G = ten.map((k, i) => {
        const s = D.hop[k], y = 70 + i * 96, n = g(svg);
        chu(svg, 174, y + 9, k, { 'font-size': 26, 'font-weight': 800, 'text-anchor': 'end' });
        tao('path', { d: `M${t.X(s.lo)} ${y} H${t.X(s.hi)} M${t.X(s.lo)} ${y - 16} v32 M${t.X(s.hi)} ${y - 16} v32`, style: 'fill:none;stroke:var(--chu);stroke-width:4' }, n);
        tao('rect', { x: t.X(s.q1), y: y - 28, width: t.X(s.q3) - t.X(s.q1), height: 56, rx: 4, style: `fill:${[VANG, XANH, LUC, DO, '#a07cff'][i]}66;stroke:${[VANG, XANH, LUC, DO, '#a07cff'][i]};stroke-width:4` }, n);
        tao('line', { x1: t.X(s.med), x2: t.X(s.med), y1: y - 28, y2: y + 28, style: 'stroke:var(--chu);stroke-width:6' }, n);
        return n;
      });
      return st => G.forEach((n, i) => dat(n, { x: st >= i + 1 ? 0 : 60, o: st >= i + 1 ? 1 : 0, tre: 100 }));
    },

    /* 14. Figure, Axes, Axis */
    'figure-axes'(svg, w, h) {
      hop(svg, 0, 0, w, h, { rx: 20, style: 'fill:var(--the);stroke:#8886;stroke-width:3' });
      const axes = [[70, 110, 450, 380], [580, 110, 450, 380]];
      axes.forEach(([x, y, aw, ah], i) => {
        tao('rect', { x, y, width: aw, height: ah, style: 'fill:none;stroke:#8887;stroke-width:2' }, svg);
        tao('path', { d: `M${x + 40} ${y + ah - 40} H${x + aw - 30} M${x + 40} ${y + ah - 40} V${y + 30}`, style: 'fill:none;stroke:var(--chu);stroke-width:4' }, svg);
        if (i === 0) [[90, 140], [180, 230], [270, 120], [350, 200]].forEach(([cx, hh]) => tao('rect', { x: x + cx, y: y + ah - 40 - hh, width: 60, height: hh, fill: VANG }, svg));
        else tao('path', { d: `M${x + 60} ${y + 300} L${x + 160} ${y + 220} L${x + 260} ${y + 250} L${x + 350} ${y + 110} L${x + 410} ${y + 140}`, style: `fill:none;stroke:${XANH};stroke-width:6` }, svg);
      });
      const khung = (x, y, aw, ah, mau, st = '') => tao('rect', { x, y, width: aw, height: ah, rx: 10, style: `fill:${mau}1a;stroke:${mau};stroke-width:7;${st}` }, svg);
      const f = khung(6, 6, w - 12, h - 12, DO), a = [khung(...axes[0], XANH), khung(...axes[1], XANH)];
      const ax = [tao('path', { d: `M${70 + 40} ${110 + 340} H${70 + 420}`, style: `fill:none;stroke:${LUC};stroke-width:14;stroke-linecap:round` }, svg), tao('path', { d: `M${70 + 40} ${110 + 340} V${110 + 30}`, style: `fill:none;stroke:${LUC};stroke-width:14;stroke-linecap:round` }, svg)];
      const nhan = (x, y, t, mau) => { const n = g(svg); hop(n, -170, -28, 340, 56, { rx: 28, style: `fill:${mau};stroke:none` }); chu(n, 0, 9, t, { 'font-size': 26, 'font-weight': 800, style: 'fill:#fff' }); dat(n, { x, y, o: 0 }); return n; };
      const nf = nhan(w / 2, 52, 'FIGURE · cả tờ giấy', DO), na = nhan(295, 545, 'AXES · một biểu đồ', XANH), nx = nhan(w - 175, 545, 'AXIS · một trục (x hoặc y)', LUC);
      const code = chu(svg, w / 2, h - 18, '', { 'font-size': 26 });
      code.setAttribute('style', 'fill:var(--chu);font-family:Consolas,monospace');
      return st => {
        f.style.opacity = st === 1 ? 1 : 0; a.forEach(e => { e.style.opacity = st === 2 ? 1 : 0; }); ax.forEach(e => { e.style.opacity = st === 3 ? 1 : 0; });
        dat(nf, { x: w / 2, y: 52, o: st === 1 ? 1 : 0 }); dat(na, { x: 295, y: 545, o: st === 2 ? 1 : 0 }); dat(nx, { x: 845, y: 545, o: st === 3 ? 1 : 0 });
        code.textContent = st >= 4 ? 'fig, axes = plt.subplots(1, 2)     # 1 Figure, 2 Axes' : '';
      };
    }
  };
});
