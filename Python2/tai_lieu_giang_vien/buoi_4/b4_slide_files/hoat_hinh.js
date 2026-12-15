/* Hoạt hình Buổi 4. Khung: _chung/slide_engine/hoat_hinh.js, bieu_do.js. Số liệu: du_lieu.js (tao_du_lieu.py).
   Nhà và đường cong đa thức là số liệu GIẢ LẬP; ROC, ma trận nhầm lẫn là kết quả thật trên bộ ung thư vú của sklearn. */
HOAT_HINH(({ tao, g, chu, hop, dat, rng, tinh, VANG, XANH, DO, LUC }) => {
  const D = window.DU_LIEU, BD = window.BD, mo = 'fill:var(--mo)', CAM = '#e07b00';
  const so = (v, n = 0) => v.toLocaleString('vi-VN', { maximumFractionDigits: n, minimumFractionDigits: n });
  const clip = (svg, id, x, y, w, h) => { const d = tao('defs', {}, svg), c = tao('clipPath', { id }, d); tao('rect', { x, y, width: w, height: h }, c); };
  const them = (cha, dd, st) => tao('path', { d: dd, style: st }, cha);

  return {
    /* 1. Hồi quy: tìm đường thẳng làm tổng bình phương sai số nhỏ nhất */
    'hoi-quy'(svg, w, h) {
      const N = D.nha, t = BD.khung(svg, w, h, { x: [20, 130], y: [0, 9], L: 90, B: 100, T: 20, xt: [40, 60, 80, 100, 120], yt: [0, 2, 4, 6, 8], xl: 'Diện tích (m²)', yl: 'Giá (tỷ đồng)', fs: 22 });
      clip(svg, 'cq', t.L, t.T, w - t.L - t.R, h - t.T - t.B);
      const lop = g(svg); lop.setAttribute('clip-path', 'url(#cq)');
      const ds = N.x.map((x, i) => ({ x, y: N.y[i] }));
      const sai = ds.map(() => tao('line', { style: `stroke:${DO};stroke-width:3;opacity:.7` }, lop));
      const duong = g(lop), dl = tao('line', { x1: 0, x2: 3000, y1: 0, y2: 0, style: `stroke:${XANH};stroke-width:7;stroke-linecap:round` }, duong);
      ds.forEach(({ x, y }) => tao('circle', { cx: t.X(x), cy: t.Y(y), r: 9, fill: VANG, stroke: '#b07d00', 'stroke-width': 2 }, svg));
      const lab = chu(svg, 120, 70, '', { 'font-size': 30, 'font-weight': 800, 'text-anchor': 'start' }), lab2 = chu(svg, 120, 108, '', { 'font-size': 24, 'text-anchor': 'start', style: mo });
      const T = [null, [0.02, 2.2, 'Thử đường 1: quá thấp'], [0.12, -2.2, 'Thử đường 2: quá dốc'], [N.a, N.b, 'Đường tốt nhất']];
      let cu = -1;
      return st => {
        const k = Math.min(st, 3);
        if (k >= 1) {
          const [a, b, ten] = T[k], y1 = t.Y(a * 20 + b), y2 = t.Y(a * 130 + b), ang = Math.atan2(y2 - y1, t.X(130) - t.X(20)) * 180 / Math.PI;
          dat(duong, { x: t.X(20), y: y1, r: ang });
          let ss = 0;
          ds.forEach(({ x, y }, i) => { const e = sai[i], yh = a * x + b; ss += (y - yh) ** 2; e.setAttribute('x1', t.X(x)); e.setAttribute('x2', t.X(x)); e.setAttribute('y1', t.Y(y)); e.setAttribute('y2', t.Y(yh)); });
          lab.textContent = ten; lab2.textContent = `Tổng bình phương sai số = ${so(ss, 1)}`;
          lab.style.fill = k === 3 ? LUC : DO;
        } else { lab.textContent = ''; lab2.textContent = ''; }
        duong.style.opacity = k >= 1 ? 1 : 0; sai.forEach(e => { e.style.opacity = k >= 1 ? .7 : 0; });
        cu = k;
      };
    },

    /* 2. Gradient Descent: quả bóng lăn xuống đáy, learning rate */
    'xuong-doi'(svg, w, h) {
      const t = BD.khung(svg, w, h, { x: [-1, 7], y: [0, 17], L: 60, R: 40, T: 30, B: 90, xl: 'Giá trị tham số (ví dụ độ dốc của đường thẳng)', yl: 'Sai số', fs: 22 });
      const L = v => (v - 3) ** 2;
      let d = ''; for (let v = -1; v <= 7.001; v += .05) d += (d ? ' L' : 'M') + t.X(v) + ' ' + t.Y(L(v));
      them(svg, d, `fill:none;stroke:${XANH};stroke-width:8`);
      chu(svg, t.X(3), t.Y(0) + 55, 'đáy: sai số nhỏ nhất', { 'font-size': 24, style: `fill:${LUC}` });
      const ch = [...Array(9)].map(() => tao('circle', { r: 13, fill: DO, stroke: '#fff', 'stroke-width': 3 }, svg));
      const ghi = chu(svg, w / 2, 90, '', { 'font-size': 32, 'font-weight': 800 }), ghi2 = chu(svg, w / 2, 130, '', { 'font-size': 26, style: mo });
      const S = [null, [0.05, 'Learning rate quá nhỏ', 'Bước nhích quá ngắn: về đáy rất chậm', DO], [0.3, 'Learning rate vừa', 'Mỗi bước nhìn độ dốc rồi bước xuống: về đáy sau vài bước', LUC], [1.05, 'Learning rate quá lớn', 'Bước dài quá, nhảy qua đáy, càng lúc càng văng ra xa', DO]];
      return st => {
        const k = Math.min(st, 3), lr = k ? S[k][0] : 0.3; let wv = -0.5;
        ch.forEach((c, i) => {
          const px = Math.max(-1, Math.min(7, wv)), py = Math.min(17, L(wv));
          dat(c, { x: t.X(px), y: t.Y(py) - 14, o: k === 0 ? (i === 0 ? 1 : 0) : (i === 0 ? 1 : .55), tre: k ? i * 260 : 0 });
          wv -= lr * 2 * (wv - 3);
        });
        ghi.textContent = k ? S[k][1] : 'Quả bóng đứng trên dốc: nên đi hướng nào?'; ghi.style.fill = k ? S[k][3] : 'var(--chu)';
        ghi2.textContent = k ? S[k][2] : 'Dốc thế nào thì bước theo hướng ngược lại';
      };
    },

    /* 3. Đa thức: thiếu khớp, vừa, quá khớp */
    'da-thuc'(svg, w, h) {
      const P = D.da, t = BD.khung(svg, w, h, { x: [0, 1], y: [-1.7, 1.7], L: 70, B: 80, T: 20, xt: [0, .25, .5, .75, 1], yt: [-1, 0, 1], fs: 22, xf: v => so(v, 2) });
      clip(svg, 'cd', t.L, t.T, w - t.L - t.R, h - t.T - t.B);
      const lop = g(svg); lop.setAttribute('clip-path', 'url(#cd)');
      const cac = [['1', XANH, 'Bậc 1: quá đơn giản, không bắt được hình dáng', 'điểm train 0,42 · điểm test 0,47 (thiếu khớp)'], ['4', LUC, 'Bậc 4: vừa khớp', 'điểm train 0,86 · điểm test 0,87'], ['15', DO, 'Bậc 15: học thuộc luôn nhiễu của tập train', 'điểm train 0,93 · điểm test −6,39 (quá khớp, tệ hơn đoán trung bình)']];
      const path = cac.map(([b, m]) => { let dd = ''; P.duong[b].forEach((v, i) => { dd += (dd ? ' L' : 'M') + t.X(P.luoi[i]) + ' ' + t.Y(v); }); return them(lop, dd, `fill:none;stroke:${m};stroke-width:7;stroke-linejoin:round`); });
      P.xt.forEach((x, i) => tao('circle', { cx: t.X(x), cy: t.Y(P.yt[i]), r: 9, fill: VANG, stroke: '#b07d00', 'stroke-width': 2 }, svg));
      P.xe.forEach((x, i) => tao('circle', { cx: t.X(x), cy: t.Y(P.ye[i]), r: 9, fill: 'none', stroke: CAM, 'stroke-width': 4 }, svg));
      const l1 = chu(svg, 90, 56, '', { 'font-size': 30, 'font-weight': 800, 'text-anchor': 'start' }), l2 = chu(svg, 90, 96, '', { 'font-size': 24, 'text-anchor': 'start', style: mo });
      chu(svg, w - 40, h - 14, '● điểm train   ○ điểm test', { 'font-size': 22, 'text-anchor': 'end', style: mo });
      return st => {
        path.forEach((p, i) => { p.style.opacity = st === i + 1 ? 1 : 0; });
        const c = cac[Math.min(Math.max(st, 1), 3) - 1];
        l1.textContent = st ? c[2] : ''; l2.textContent = st ? c[3] : ''; l1.style.fill = st ? c[1] : 'var(--chu)';
      };
    },

    /* 4. Cross-validation 5 phần */
    'k-fold'(svg) {
      const diem = [0.982, 0.982, 0.974, 0.974, 0.991], bw = 200, bh = 70, x0 = 260;
      chu(svg, x0 + 2.5 * bw, 30, 'Dữ liệu chia 5 phần bằng nhau', { 'font-size': 28, 'font-weight': 800 });
      const hang = [...Array(5)].map((_, r) => {
        const n = g(svg), y = 70 + r * 100;
        chu(n, 0, y + 46, `Lần ${r + 1}`, { 'font-size': 28, 'font-weight': 800, 'text-anchor': 'start' });
        const cs = [...Array(5)].map((_, c) => hop(n, x0 + c * bw, y, bw - 8, bh, { rx: 8, style: 'fill:#8883;stroke:#8886;stroke-width:2' }));
        const sc = chu(n, x0 + 5 * bw + 40, y + 46, 'điểm ' + so(diem[r], 3), { 'font-size': 28, 'font-weight': 800, 'text-anchor': 'start' });
        return { n, cs, sc };
      });
      const tb = chu(svg, x0 + 5 * bw + 40, 590, `Trung bình = ${so(0.981, 3)}`, { 'font-size': 34, 'font-weight': 800, 'text-anchor': 'start', style: `fill:${LUC}` });
      const lg = g(svg);
      [[XANH, 'học (train)'], [CAM, 'chấm điểm (kiểm tra)']].forEach(([m, t], i) => { hop(lg, 260 + i * 260, 560, 36, 36, { rx: 6, style: `fill:${m}aa;stroke:${m};stroke-width:3` }); chu(lg, 306 + i * 260, 588, t, { 'font-size': 24, 'text-anchor': 'start' }); });
      return st => {
        hang.forEach(({ n, cs, sc }, r) => {
          const hien = r === 0 ? st >= 2 : st >= 3;
          cs.forEach((c, k) => { const m = k === r ? CAM : XANH; c.style.fill = hien ? m + 'aa' : '#8883'; c.style.stroke = hien ? m : '#8886'; });
          sc.style.opacity = (r === 0 ? st >= 2 : st >= 3) ? 1 : 0; sc.style.transition = 'opacity .5s';
        });
        lg.style.opacity = st >= 2 ? 1 : 0; lg.style.transition = 'opacity .5s'; tb.style.opacity = st >= 4 ? 1 : 0; tb.style.transition = 'opacity .5s';
      };
    },

    /* 5. Đường cong kiểm định: sai số train và validation theo độ phức tạp */
    'duong-cong'(svg, w, h) {
      const V = D.vc, t = BD.khung(svg, w, h, { x: [1, 10], y: [0, .4], L: 90, B: 100, T: 30, xt: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], yt: [0, .1, .2, .3, .4], xl: 'Bậc của đa thức (độ phức tạp của mô hình)', yl: 'Sai số', fs: 22, yf: v => so(v, 1) });
      const ve = (arr, m) => { const gg = g(svg); let dd = ''; arr.forEach((v, i) => { dd += (dd ? ' L' : 'M') + t.X(i + 1) + ' ' + t.Y(Math.min(v, .4)); }); them(gg, dd, `fill:none;stroke:${m};stroke-width:7;stroke-linejoin:round;stroke-linecap:round`); arr.forEach((v, i) => tao('circle', { cx: t.X(i + 1), cy: t.Y(Math.min(v, .4)), r: 8, fill: m }, gg)); return gg; };
      const a = ve(V.tr, XANH), b = ve(V.va, DO);
      const ta = chu(svg, t.X(6.5), t.Y(V.tr[5]) + 50, 'train: càng phức tạp càng thấp', { 'font-size': 26, 'font-weight': 800, style: `fill:${XANH}` });
      const tb = chu(svg, t.X(6.5), t.Y(.19), 'kiểm tra chéo: ngừng giảm từ bậc 3', { 'font-size': 26, 'font-weight': 800, style: `fill:${DO}` });
      const z1 = hop(svg, t.X(1), t.T, t.X(2.5) - t.X(1), h - t.T - t.B, { style: `fill:${DO}18;stroke:none` }), z1t = chu(svg, (t.X(1) + t.X(2.5)) / 2, t.Y(.36) - 40, 'thiếu khớp', { 'font-size': 26, 'font-weight': 800, style: `fill:${DO}` });
      const z2 = hop(svg, t.X(3), t.T, t.X(5) - t.X(3), h - t.T - t.B, { style: `fill:${LUC}18;stroke:none` }), z2t = chu(svg, t.X(4), t.Y(.36) - 40, 'đủ tốt', { 'font-size': 26, 'font-weight': 800, style: `fill:${LUC}` });
      const z3 = chu(svg, t.X(8), t.Y(.3), 'thêm phức tạp: không được gì thêm', { 'font-size': 24, style: mo });
      return st => {
        const o = (e, k) => { e.style.transition = 'opacity .6s'; e.style.opacity = k ? 1 : 0; };
        o(a, st >= 1); o(ta, st >= 1); o(b, st >= 2); o(tb, st >= 2);
        [z1, z1t, z2, z2t, z3].forEach(e => o(e, st >= 3));
      };
    },

    /* 6. Sigmoid và ngưỡng */
    'sigmoid'(svg, w, h) {
      const t = BD.khung(svg, w, h, { x: [-6, 6], y: [0, 1], L: 80, B: 100, T: 30, xt: [-6, -3, 0, 3, 6], yt: [0, .5, 1], xl: 'Điểm số z = a·x + b (có thể rất âm hoặc rất dương)', yl: 'Xác suất', fs: 22, yf: v => so(v, 1) });
      let dd = ''; for (let z = -6; z <= 6.001; z += .1) dd += (dd ? ' L' : 'M') + t.X(z) + ' ' + t.Y(1 / (1 + Math.exp(-z)));
      const cong = them(svg, dd, `fill:none;stroke:${XANH};stroke-width:8;stroke-linecap:round`);
      const dg = tao('line', { x1: t.L, x2: w - t.R, y1: 0, y2: 0, style: `stroke:${DO};stroke-width:5;stroke-dasharray:12 8` }, svg), dgt = chu(svg, w - t.R - 10, 0, '', { 'font-size': 26, 'font-weight': 800, 'text-anchor': 'end', style: `fill:${DO}` });
      const dot = tao('circle', { r: 16, fill: VANG, stroke: '#b07d00', 'stroke-width': 4 }, svg), kq = chu(svg, 110, 70, '', { 'font-size': 32, 'font-weight': 800, 'text-anchor': 'start' });
      const z0 = 1.5, p0 = 1 / (1 + Math.exp(-z0));
      return st => {
        cong.style.opacity = st >= 1 ? 1 : 0; cong.style.transition = 'opacity .5s';
        const th = st >= 4 ? .9 : .5;
        dg.setAttribute('y1', t.Y(th)); dg.setAttribute('y2', t.Y(th)); dgt.setAttribute('y', t.Y(th) - 12); dgt.textContent = st >= 2 ? `ngưỡng ${so(th, 1)}` : '';
        dg.style.opacity = st >= 2 ? 1 : 0; dg.style.transition = 'opacity .5s';
        dat(dot, { x: t.X(z0), y: t.Y(p0), o: st >= 3 ? 1 : 0 });
        kq.textContent = st === 0 ? 'Cần biến điểm số bất kỳ thành xác suất từ 0 đến 1' : st === 1 ? 'Hàm sigmoid: uốn mọi điểm số về khoảng 0–1' : st === 2 ? 'Ngưỡng 0,5: trên là nhóm 1, dưới là nhóm 0' : st === 3 ? `Một khách có z = 1,5 → xác suất ${so(p0, 2)} → trên 0,5 → nhóm 1` : `Nâng ngưỡng lên 0,9: cùng khách đó (${so(p0, 2)}) giờ rơi xuống nhóm 0`;
        kq.style.fill = st === 4 ? DO : 'var(--chu)';
      };
    },

    /* 7. Ma trận nhầm lẫn thật của mô hình ung thư vú */
    'nham-lan'(svg) {
      const [tn, fp, fn, tp] = D.tn_fp_fn_tp, du = [['', 'Đoán: ác tính', 'Đoán: lành tính'], ['Thực: ác tính', String(tn), String(fp)], ['Thực: lành tính', String(fn), String(tp)]];
      const b = BD.bang(svg, 0, 40, [300, 330, 330], 130, du, { fs: 44, mau: (r, c) => (r === 0 || c === 0) ? '#8882' : null });
      for (let c = 1; c < 3; c++) b.cells[0][c].lastChild.setAttribute('font-size', 26);
      for (let r = 1; r < 3; r++) b.cells[r][0].lastChild.setAttribute('font-size', 26);
      const cap = chu(svg, 0, 530, '', { 'font-size': 27, 'font-weight': 800, 'text-anchor': 'start' }), cap2 = chu(svg, 0, 565, '', { 'font-size': 26, style: mo });
      const nn = (r, c, t, m) => { const e = chu(b.cells[r][c], 300, 120, t, { 'font-size': 22, style: `fill:${m}`, 'font-weight': 800 }); e.style.transition = 'opacity .5s'; return e; };
      const t1 = nn(1, 2, 'đoán nhầm: báo oan', DO), t2 = nn(2, 1, 'đoán nhầm: bỏ sót', DO);
      t1.setAttribute('x', 165); t2.setAttribute('x', 165);
      return st => {
        for (let r = 1; r < 3; r++) for (let c = 1; c < 3; c++) {
          const dung = r === c, m = st >= 1 && dung ? LUC + '55' : st >= 2 && !dung ? DO + '33' : 'var(--the)';
          b.cells[r][c].firstChild.style.fill = m;
        }
        t1.style.opacity = t2.style.opacity = st >= 2 ? 1 : 0;
        cap.textContent = st === 1 ? `Đoán đúng ${tn + tp}/${tn + fp + fn + tp} ca (${so((tn + tp) / (tn + fp + fn + tp) * 100, 1)}%)` : st === 2 ? `Đoán sai ${fp + fn} ca: mỗi loại sai một ca` : st >= 3 ? `Nhóm "ác tính": precision = ${tn}/(${tn}+${fn}) = ${so(tn / (tn + fn), 2)}, recall = ${tn}/(${tn}+${fp}) = ${so(tn / (tn + fp), 2)}` : '';
        cap2.textContent = '';
      };
    },

    /* 8. ROC: thay ngưỡng thì điểm chạy dọc đường cong */
    'roc'(svg, w, h) {
      const R = D.roc, t = BD.khung(svg, w, h, { x: [0, 1], y: [0, 1], L: 100, B: 100, T: 30, R: 40, xt: [0, .25, .5, .75, 1], yt: [0, .25, .5, .75, 1], xl: 'Tỷ lệ báo nhầm (FPR)', yl: 'Tỷ lệ bắt đúng (TPR)', fs: 22, xf: v => so(v, 2), yf: v => so(v, 2) });
      tao('line', { x1: t.X(0), y1: t.Y(0), x2: t.X(1), y2: t.Y(1), style: 'stroke:#8888;stroke-width:4;stroke-dasharray:10 8' }, svg);
      let dd = ''; R.fpr.forEach((f, i) => { dd += (dd ? ' L' : 'M') + t.X(f) + ' ' + t.Y(R.tpr[i]); });
      const dien = them(svg, dd + ` L${t.X(1)} ${t.Y(0)} Z`, `fill:${XANH}33;stroke:none`), cong = them(svg, dd, `fill:none;stroke:${XANH};stroke-width:8;stroke-linejoin:round`);
      const dot = tao('circle', { r: 15, fill: DO, stroke: '#fff', 'stroke-width': 4 }, svg);
      const kq = chu(svg, t.X(.98), t.Y(.35), '', { 'font-size': 28, 'font-weight': 800, 'text-anchor': 'end' }), kq2 = chu(svg, t.X(.98), t.Y(.35) + 38, '', { 'font-size': 24, 'text-anchor': 'end', style: mo });
      const diem = th => { let k = 0; for (let i = 0; i < R.th.length; i++) if (R.th[i] >= th) k = i; return k; };
      const M = [null, [0.99, 'Ngưỡng cao: ít báo "lành tính"'], [0.5, 'Ngưỡng 0,5 (mặc định)'], [0.02, 'Ngưỡng thấp: báo "lành tính" dễ dãi']];
      return st => {
        cong.style.opacity = st >= 1 ? 1 : 0; dien.style.opacity = st >= 4 ? 1 : 0; dien.style.transition = cong.style.transition = 'opacity .5s';
        const k = Math.min(st, 3);
        if (k >= 1) { const i = diem(M[k][0]); dat(dot, { x: t.X(R.fpr[i]), y: t.Y(R.tpr[i]) }); kq.textContent = M[k][1]; kq2.textContent = `bắt đúng ${so(R.tpr[i] * 100, 0)}%, báo nhầm ${so(R.fpr[i] * 100, 0)}%`; } else { dat(dot, { x: t.X(0), y: t.Y(0), o: 0 }); kq.textContent = ''; kq2.textContent = ''; }
        if (st >= 4) { kq.textContent = `AUC = ${so(R.auc, 3)}`; kq.style.fill = LUC; kq2.textContent = 'diện tích dưới đường cong: 1 là hoàn hảo, 0,5 là đoán mò'; } else kq.style.fill = 'var(--chu)';
      };
    },

    /* 9. Softmax: điểm số thành xác suất cho nhiều nhóm */
    'softmax'(svg) {
      const ten = ['setosa', 'versicolor', 'virginica'], z = [2.0, 1.0, 0.1], e = z.map(Math.exp), s = e.reduce((a, b) => a + b), p = e.map(v => v / s), mau = [VANG, XANH, LUC];
      const cols = [{ t: 'Điểm số z', v: z, sc: 100 }, { t: 'e mũ z (luôn dương)', v: e, sc: 40 }, { t: 'Chia cho tổng = xác suất', v: p, sc: 300 }];
      const nhom = cols.map((c, ci) => {
        const n = g(svg), x0 = 120 + ci * 560;
        chu(n, x0 + 190, 20, c.t, { 'font-size': 28, 'font-weight': 800 });
        const bars = ten.map((tn, i) => {
          const y = 80 + i * 110, r = hop(n, x0, y, c.v[i] * c.sc, 70, { rx: 8, style: `fill:${mau[i]};stroke:none` });
          r.style.transformBox = 'fill-box'; r.style.transformOrigin = '0 50%'; r.style.transition = 'transform .7s';
          chu(n, x0 - 12, y + 46, tn, { 'font-size': 24, 'text-anchor': 'end' });
          chu(n, x0 + c.v[i] * c.sc + 14, y + 46, ci === 2 ? so(c.v[i] * 100, 0) + '%' : so(c.v[i], 2), { 'font-size': 28, 'font-weight': 800, 'text-anchor': 'start' });
          return r;
        });
        return { n, bars };
      });
      const ghi = chu(svg, 960, 450, '', { 'font-size': 30, 'font-weight': 800 });
      return st => {
        nhom.forEach(({ n, bars }, i) => { n.style.transition = 'opacity .5s'; n.style.opacity = st >= i + 1 ? 1 : 0; bars.forEach(b => { b.style.transform = st >= i + 1 ? 'scaleX(1)' : 'scaleX(0)'; }); });
        ghi.textContent = st >= 3 ? 'Ba xác suất cộng lại bằng 100%. Nhóm cao nhất (setosa 66%) là dự đoán.' : st === 2 ? 'Hàm mũ đảm bảo mọi số đều dương, và nhóm điểm cao nổi bật hơn' : '';
      };
    }
  };
});
