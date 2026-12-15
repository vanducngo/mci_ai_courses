/* Hoạt hình Buổi 3. Khung: _chung/slide_engine/hoat_hinh.js, bieu_do.js. Số liệu giả lập A/B: du_lieu.js (tao_du_lieu.py) */
HOAT_HINH(({ tao, g, chu, hop, dat, rng, tinh, VANG, XANH, DO, LUC }) => {
  const D = window.DU_LIEU, BD = window.BD, mo = 'fill:var(--mo)';
  const so = (v, n = 0) => v.toLocaleString('vi-VN', { maximumFractionDigits: n });
  return {
    /* 1. One-hot: một cột nhóm thành nhiều cột 0/1 */
    'one-hot'(svg) {
      const ten = ['Laptop', 'Phụ kiện', 'Tablet', 'Điện thoại', 'Đồng hồ'], hang = ['Laptop', 'Đồng hồ', 'Phụ kiện', 'Laptop', 'Tablet'];
      const du = [['Category', ...ten.map(t => t)], ...hang.map(h => [h, ...ten.map(t => (t === h ? '1' : '0'))])];
      const b = BD.bang(svg, 0, 40, [230, 170, 170, 170, 190, 170], 92, du, { fs: 26, mau: (r, c) => (r === 0 || c === 0) ? '#8882' : null });
      for (let c = 1; c < 6; c++) b.cells[0][c].lastChild.setAttribute('font-size', 21);
      const mui = chu(svg, 115, 20, 'cột chữ, máy không hiểu', { 'font-size': 22, style: `fill:${DO}` });
      const nhan = chu(svg, 870, 640, 'Mỗi nhóm một cột riêng: 1 = đúng nhóm này, 0 = không', { 'font-size': 30, 'font-weight': 800 });
      return st => {
        for (let r = 0; r < 6; r++) for (let c = 1; c < 6; c++) { const e = b.cells[r][c]; e.style.transition = 'opacity .5s'; e.style.transitionDelay = (st === 1 ? c * 80 : 0) + 'ms'; e.style.opacity = st >= 1 ? 1 : 0; }
        for (let r = 1; r < 6; r++) for (let c = 1; c < 6; c++) b.cells[r][c].firstChild.style.fill = st >= 2 && du[r][c] === '1' ? VANG + 'aa' : 'var(--the)';
        dat(mui, { o: st === 0 ? 1 : 0 }); dat(nhan, { o: st >= 2 ? 1 : 0 });
      };
    },

    /* 2. Chuẩn hóa: thang đo lệch làm một cột "nuốt" cột kia */
    'chuan-hoa'(svg) {
      const Lx = 330, W = 1100, bar = (y, ten, ps, mau) => {
        chu(svg, 0, y + 33, ten, { 'font-size': 28, 'font-weight': 800, 'text-anchor': 'start' });
        const r = hop(svg, Lx, y, W * ps, 46, { rx: 10, style: `fill:${mau};stroke:none` });
        r.style.transformBox = 'fill-box'; r.style.transformOrigin = '0 50%';
        return r;
      };
      chu(svg, 0, 40, 'Hai cột của bộ rượu vang', { 'font-size': 26, style: mo, 'text-anchor': 'start' });
      const a1 = bar(80, 'Alcohol', 3.8 / 1402, XANH), p1 = bar(160, 'Proline', 1, VANG);
      const t1 = chu(svg, Lx + 20, 250, 'Khoảng biến thiên: Alcohol 11 → 15 (rộng 3,8). Proline 278 → 1680 (rộng 1402).', { 'font-size': 26, style: mo, 'text-anchor': 'start' });
      const t2 = chu(svg, Lx + 20, 330, 'Tính khoảng cách giữa hai chai: Proline chênh hàng trăm, Alcohol chênh chưa tới 4.', { 'font-size': 28, 'font-weight': 800, 'text-anchor': 'start' });
      const t3 = chu(svg, Lx + 20, 380, 'KNN so khoảng cách → gần như chỉ nhìn Proline, bỏ quên Alcohol.', { 'font-size': 28, 'font-weight': 800, 'text-anchor': 'start', style: `fill:${DO}` });
      const a2 = bar(470, 'Alcohol (sau chuẩn hóa)', 1, XANH), p2 = bar(550, 'Proline (sau chuẩn hóa)', 1, VANG);
      a2.parentNode.querySelectorAll('text').forEach(t => { if (t.textContent.includes('sau')) t.setAttribute('font-size', 24); });
      const t4 = chu(svg, Lx + 20, 650, 'StandardScaler: mỗi cột về trung bình 0, độ lệch chuẩn 1. Hai cột có tiếng nói ngang nhau.', { 'font-size': 28, 'font-weight': 800, 'text-anchor': 'start', style: `fill:${LUC}` });
      const ke = (e, k) => { e.style.transform = k ? 'scaleX(1)' : 'scaleX(0)'; };
      return st => {
        dat(t1, { o: st >= 1 ? 1 : 0 }); dat(t2, { o: st >= 2 ? 1 : 0 }); dat(t3, { o: st >= 2 ? 1 : 0, tre: 400 });
        [a2, p2].forEach(e => { ke(e, st >= 3); e.style.opacity = st >= 3 ? 1 : 0; });
        a2.parentNode.querySelectorAll('text').forEach(t => { if (t.textContent.includes('sau')) t.style.opacity = st >= 3 ? 1 : 0; });
        dat(t4, { o: st >= 3 ? 1 : 0, tre: 500 });
      };
    },

    /* 3. Kiểm định hoán vị: xáo nhãn A/B, xem chênh lệch "may rủi" lớn cỡ nào */
    'hoan-vi'(svg, w, h) {
      const r = rng(5), buy = i => (i < 100 ? i < 10 : i - 100 < 13);
      const co = [...Array(200)].map((_, i) => i); let pm = co.map(buy);
      for (let i = pm.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pm[i], pm[j]] = [pm[j], pm[i]]; }
      const dem = (f, g0) => f.slice(g0, g0 + 100).filter(Boolean).length;
      const dots = co.map(i => {
        const gr = i < 100 ? 0 : 1, k = i % 100, c = tao('circle', { cx: 60 + gr * 300 + (k % 10) * 24, cy: 110 + Math.floor(k / 10) * 24, r: 9 }, svg);
        c.style.transition = 'fill .5s'; return c;
      });
      const nh = (x, t) => chu(svg, x, 70, t, { 'font-size': 28, 'font-weight': 800 });
      nh(170, 'A · giao diện cũ'); nh(470, 'B · giao diện mới');
      const kq = chu(svg, 320, 420, '', { 'font-size': 26, 'font-weight': 800 }), kq2 = chu(svg, 320, 456, '', { 'font-size': 24, style: mo });
      const t = BD.khung(svg, w, h, { x: [-.05, .05], y: [0, 1], L: 780, R: 40, T: 70, B: 140, xt: [-.04, -.02, 0, .02, .04], xf: v => (v * 100).toFixed(0) + '%', xl: 'Chênh lệch tỷ lệ mua (B − A) khi xáo ngẫu nhiên', fs: 22 });
      const mx = Math.max(...D.bin); t.g.style.transition = 'opacity .4s';
      const cot = D.bin.map((n, i) => {
        const lo = D.bien[i], hi = D.bien[i + 1], e = tao('rect', { x: t.X(lo) + 2, y: t.Y(n / mx * .95), width: t.X(hi) - t.X(lo) - 4, height: t.Y(0) - t.Y(n / mx * .95), rx: 3 }, svg);
        e.style.transformBox = 'fill-box'; e.style.transformOrigin = '50% 100%'; e.style.transition = 'transform .6s, fill .4s'; return { e, lo, hi };
      });
      const dg = tao('line', { x1: t.X(D.obs), x2: t.X(D.obs), y1: 90, y2: t.Y(0), style: `stroke:${DO};stroke-width:5;stroke-dasharray:10 7` }, svg);
      const dgt = chu(svg, t.X(D.obs) + 10, 120, 'quan sát: +2,8%', { 'font-size': 26, 'font-weight': 800, 'text-anchor': 'start', style: `fill:${DO}` });
      const pv = chu(svg, 350, 560, '', { 'font-size': 42, 'font-weight': 800, 'text-anchor': 'middle', style: `fill:${DO}` });
      const pv2 = chu(svg, 350, 604, '', { 'font-size': 21, 'text-anchor': 'middle', style: mo });
      return st => {
        const ph = st >= 2 ? pm : co.map(buy);
        dots.forEach((c, i) => { c.style.fill = ph[i] ? VANG : '#8883'; c.style.stroke = ph[i] ? '#b07d00' : '#8886'; c.style.strokeWidth = 2; });
        const a = dem(ph, 0), b = dem(ph, 100);
        kq.textContent = st === 0 ? 'Dữ liệu thật: A mua 10, B mua 13' : st === 1 ? 'Dữ liệu thật: A mua 10, B mua 13 → B hơn 3 điểm' : `Xáo nhãn: A mua ${a}, B mua ${b} → chênh ${b - a} điểm`;
        kq2.textContent = st === 1 ? 'B hơn A thật, hay chỉ do may rủi?' : st >= 2 ? 'Nhãn A/B đã bị xáo ngẫu nhiên: mọi khác biệt chỉ còn là may rủi' : '';
        cot.forEach(({ e, lo, hi }, i) => {
          e.style.transform = st >= 3 ? 'scaleY(1)' : 'scaleY(0)'; e.style.transitionDelay = st === 3 ? i * 40 + 'ms' : '0ms';
          const duoi1 = hi > D.obs, duoi2 = hi <= -D.obs + .005;
          e.style.fill = (st >= 4 && duoi1) || (st >= 5 && duoi2) ? DO : XANH + '99';
        });
        t.g.style.opacity = st >= 3 ? 1 : 0;
        dat(dg, { o: st >= 3 ? 1 : 0 }); dat(dgt, { o: st >= 3 ? 1 : 0 });
        pv.textContent = st >= 5 ? 'p ≈ 0,061 (hai phía)' : st >= 4 ? 'p ≈ 0,028 (một phía)' : '';
        pv2.textContent = st >= 5 ? 'xáo 5.000 lần: 6,1% lần lệch ≥ 2,8% về cả hai phía' : st >= 4 ? 'xáo 5.000 lần: chỉ 2,8% lần ra chênh ≥ +2,8%' : '';
      };
    },

    /* 4. Bảng lỗi loại 1 và loại 2 */
    'loi-1-2'(svg) {
      const du = [['', 'Thực tế: không khác nhau', 'Thực tế: có khác nhau'], ['Kết luận: có khác', 'Lỗi loại 1\nbáo động giả', 'Đúng\nphát hiện được'], ['Kết luận: không khác', 'Đúng\nkhông báo oan', 'Lỗi loại 2\nbỏ sót']];
      const cw = [400, 420, 420], ch = 190, o = [];
      let x0 = 0;
      du.forEach((hang, r) => { x0 = 0; hang.forEach((t, c) => {
        const n = g(svg), w = cw[c]; dat(n, { x: x0, y: r === 0 ? 0 : 90 + (r - 1) * (ch + 10), o: 1 });
        const mau = r === 1 && c === 1 ? DO : r === 2 && c === 2 ? '#e07b00' : r > 0 && c > 0 ? LUC : '#8882';
        hop(n, 0, 0, w - 8, r === 0 ? 80 : ch, { rx: 12, style: `fill:${r > 0 && c > 0 ? mau + '33' : 'var(--the)'};stroke:${r > 0 && c > 0 ? mau : '#8886'};stroke-width:3` });
        t.split('\n').forEach((ln, k) => chu(n, (w - 8) / 2, (r === 0 ? 50 : 78 + k * 44), ln, { 'font-size': r === 0 ? 24 : k ? 24 : 32, 'font-weight': k || r === 0 ? 500 : 800 }));
        o.push({ n, r, c, x: x0, y: r === 0 ? 0 : 90 + (r - 1) * (ch + 10) }); x0 += w;
      }); });
      const ll = chu(svg, 0, 540, '', { 'font-size': 30, 'font-weight': 800, 'text-anchor': 'start' });
      return st => {
        o.forEach(({ n, r, c, x, y }) => {
          const hien = r === 0 || c === 0 || (st >= 1 && (r === 1 ? c === 1 : c === 2)) || st >= 3;
          const loi = (r === 1 && c === 1 && st >= 1) || (r === 2 && c === 2 && st >= 2);
          dat(n, { x, y, o: (r === 0 || c === 0) ? 1 : (r === 1 && c === 1) ? (st >= 1 ? 1 : 0) : (r === 2 && c === 2) ? (st >= 2 ? 1 : 0) : (st >= 3 ? 1 : 0) });
        });
        ll.textContent = st === 1 ? 'Lỗi loại 1 = báo cháy khi không có cháy. Mức alpha (0,05) chính là tỷ lệ chấp nhận lỗi này.' : st === 2 ? 'Lỗi loại 2 = có cháy mà không báo. Dữ liệu càng ít, càng dễ bỏ sót.' : '';
        ll.style.fill = st === 1 ? DO : '#b06000';
      };
    }
  };
});
