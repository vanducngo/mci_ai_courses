/* Dụng cụ vẽ biểu đồ và bảng bằng SVG, dùng bên trong hoạt hình (hoat_hinh.js). Nạp sau hoat_hinh.js, trước file của deck.
   BD.khung(svg, w, h, {x:[a,b], y:[a,b], xt:[..], yt:[..], xl, yl, L, R, T, B})  -> {X, Y, g, ...}   khung có trục, lưới, nhãn
   BD.bang(cha, x, y, cotRong[], hangCao, du[][], {fs, mau(r,c)})                    -> {nut, cells[r][c]}  bảng gồm các ô tự do di chuyển
   BD.nhiet(v)   màu bản đồ nhiệt cho v từ -1 đến 1 (vàng dương, xanh âm)
   BD.cung(cx, cy, r, a0, a1)   đường cung tròn (độ) để vẽ biểu đồ tròn */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const tao = (tag, a = {}, cha) => {
    const e = document.createElementNS(NS, tag);
    for (const k in a) k === 'text' ? e.textContent = a[k] : e.setAttribute(k, a[k]);
    cha && cha.appendChild(e);
    return e;
  };
  const chuY = 'fill:var(--mo)';
  window.BD = {
    khung(svg, w, h, o = {}) {
      const L = o.L ?? 90, R = o.R ?? 30, T = o.T ?? 20, B = o.B ?? 80, [x0, x1] = o.x, [y0, y1] = o.y;
      const X = v => L + (v - x0) / (x1 - x0) * (w - L - R), Y = v => h - B - (v - y0) / (y1 - y0) * (h - T - B);
      const g = tao('g', {}, svg);
      tao('rect', { x: L, y: T, width: w - L - R, height: h - T - B, style: 'fill:var(--the);stroke:#8886;stroke-width:2' }, g);
      (o.xt || []).forEach(v => {
        tao('line', { x1: X(v), x2: X(v), y1: T, y2: h - B, style: 'stroke:#8883;stroke-width:1.5' }, g);
        tao('text', { x: X(v), y: h - B + 32, 'text-anchor': 'middle', 'font-size': o.fs ?? 22, style: chuY, text: o.xf ? o.xf(v) : v }, g);
      });
      (o.yt || []).forEach(v => {
        tao('line', { x1: L, x2: w - R, y1: Y(v), y2: Y(v), style: 'stroke:#8883;stroke-width:1.5' }, g);
        tao('text', { x: L - 12, y: Y(v) + 8, 'text-anchor': 'end', 'font-size': o.fs ?? 22, style: chuY, text: o.yf ? o.yf(v) : v }, g);
      });
      if (o.xl) tao('text', { x: (L + w - R) / 2, y: h - 10, 'text-anchor': 'middle', 'font-size': 24, style: chuY, text: o.xl }, g);
      if (o.yl) tao('text', { x: 0, y: 0, 'text-anchor': 'middle', 'font-size': 24, style: chuY, text: o.yl, transform: `translate(26 ${(T + h - B) / 2}) rotate(-90)` }, g);
      return { X, Y, g, L, R, T, B, w, h };
    },

    bang(cha, x, y, cot, hang, du, o = {}) {
      const fs = o.fs ?? 24, nut = tao('g', {}, cha), cells = [];
      nut.style.transform = `translate(${x}px,${y}px)`;
      let cy = 0;
      du.forEach((row, r) => {
        cells[r] = [];
        let cx = 0;
        row.forEach((t, c) => {
          const g = tao('g', {}, nut);
          g.p = [cx, cy];
          const fill = (o.mau && o.mau(r, c)) || (r === 0 && o.tieuDe !== false ? '#8882' : 'var(--the)');
          tao('rect', { width: cot[c] - 4, height: hang - 4, rx: 8, style: `fill:${fill};stroke:#8885;stroke-width:2` }, g);
          tao('text', { x: (cot[c] - 4) / 2, y: hang / 2 + fs * .33, 'text-anchor': 'middle', 'font-size': fs, 'font-weight': r === 0 && o.tieuDe !== false ? 800 : 400, style: 'fill:var(--chu)', text: t }, g);
          g.style.transform = `translate(${cx}px,${cy}px)`;
          cells[r][c] = g;
          cx += cot[c];
        });
        cy += hang;
      });
      return { nut, cells };
    },

    nhiet: v => v >= 0 ? `rgba(224,160,0,${(.12 + Math.abs(v) * .88).toFixed(2)})` : `rgba(47,127,193,${(.12 + Math.abs(v) * .88).toFixed(2)})`,

    cung(cx, cy, r, a0, a1) {
      const p = a => [cx + r * Math.cos((a - 90) * Math.PI / 180), cy + r * Math.sin((a - 90) * Math.PI / 180)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      return `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1} Z`;
    }
  };
})();
