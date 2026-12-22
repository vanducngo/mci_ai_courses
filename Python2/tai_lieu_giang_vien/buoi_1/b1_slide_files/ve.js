/* Vẽ biểu đồ SVG từ số liệu thật trong du_lieu.js. Nạp TRƯỚC engine.js (để các nhóm có data-s được đếm bước).
   <div class="ve" data-ve="iris|hoiquy|pca|isomap|so|mt" style="left;top;width;height"></div>
   Tùy chọn: data-buoc="n" (bước hiện đường hồi quy / màu nhóm), data-i (ảnh chữ số thứ i), data-sai (ảnh đoán sai thứ i),
   data-so="1" (ghi giá trị pixel vào ô). */
(() => {
  const D = window.DU_LIEU;
  const MAU = ['#ffd43b', '#6aa7d8', '#ff6d5a', '#3fb68b', '#a07cff', '#ff9f43', '#4a8cff', '#f48fb1', '#c5e1a5', '#eceef4'];
  const svg = (w, h, ruot) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${ruot}</svg>`;
  const chu = (x, y, t, them = '') => `<text x="${x}" y="${y}" fill="#9aa1b5" font-size="22" ${them}>${t}</text>`;
  const buoc = n => (n ? ` data-s="${n}" data-a="fade"` : '');

  // khung trục: trả về hàm đổi toạ độ và phần SVG nền
  function truc(w, h, [x0, x1], [y0, y1], tenX, tenY, chiaX, chiaY) {
    const L = 80, R = 24, T = 20, B = 70;
    const X = v => L + (v - x0) / (x1 - x0) * (w - L - R), Y = v => h - B - (v - y0) / (y1 - y0) * (h - T - B);
    let s = `<rect x="${L}" y="${T}" width="${w - L - R}" height="${h - T - B}" fill="#14151c" stroke="#ffffff1f"/>`;
    chiaX.forEach(v => { s += `<line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${h - B}" stroke="#ffffff12"/>` + chu(X(v), h - B + 30, v, 'text-anchor="middle"'); });
    chiaY.forEach(v => { s += `<line x1="${L}" y1="${Y(v)}" x2="${w - R}" y2="${Y(v)}" stroke="#ffffff12"/>` + chu(L - 12, Y(v) + 7, v, 'text-anchor="end"'); });
    s += chu((L + w - R) / 2, h - 8, tenX, 'text-anchor="middle"');
    if (tenY) s += chu(0, 0, tenY, `text-anchor="middle" transform="translate(22 ${(T + h - B) / 2}) rotate(-90)"`);
    return { X, Y, nen: s };
  }
  const diem = (t, d, nhom, r = 7) => d.x.map((v, i) => `<circle cx="${t.X(v).toFixed(1)}" cy="${t.Y(d.y[i]).toFixed(1)}" r="${r}" fill="${nhom ? MAU[nhom[i]] : '#9aa1b5'}" fill-opacity=".85"/>`).join('');
  const bien = (a, p = .06) => { const lo = Math.min(...a), hi = Math.max(...a), d = (hi - lo) * p; return [lo - d, hi + d]; };

  function pixel(anh, canh, soHien) {
    const o = canh / 8;
    let s = '';
    anh.forEach((hang, r) => hang.forEach((v, c) => {
      const g = Math.round(245 - v / 16 * 230);   // giống cmap="binary": 0 trắng, 16 đen
      s += `<rect x="${c * o}" y="${r * o}" width="${o}" height="${o}" fill="rgb(${g},${g},${g})" stroke="#8886"/>`;
      if (soHien) s += `<text x="${(c + .5) * o}" y="${(r + .5) * o + o * .12}" text-anchor="middle" font-size="${o * .34}" font-family="Consolas,monospace" fill="${v > 8 ? '#eee' : '#111'}">${v}</text>`;
    }));
    return s;
  }

  const VE = {
    iris(w, h) {
      const d = D.iris, t = truc(w, h, [0.5, 7.3], [0, 2.7], 'petal length (cm)', 'petal width (cm)', [1, 2, 3, 4, 5, 6, 7], [0.5, 1, 1.5, 2, 2.5]);
      return svg(w, h, t.nen + diem(t, d, d.nhom));
    },
    hoiquy(w, h, el) {
      const d = D.hoiquy, n = +el.dataset.buoc || 0, t = truc(w, h, [-0.4, 12.4], [-4, 24], 'x', 'y', [0, 2, 4, 6, 8, 10, 12], [0, 5, 10, 15, 20]);
      let s = t.nen + diem(t, d);
      if (n) {
        const y = v => d.a * v + d.b;
        s += `<path d="M${t.X(0)} ${t.Y(y(0))} L${t.X(12)} ${t.Y(y(12))}" stroke="#ffd43b" stroke-width="5" fill="none" data-s="${n}" data-a="draw" pathLength="1"/>`;
        s += `<g${buoc(n + 1)}>` + [0, 5, 12].map(v => `<circle cx="${t.X(v)}" cy="${t.Y(y(v))}" r="12" fill="#ff6d5a" stroke="#fff" stroke-width="3"/>`).join('') + '</g>';
      }
      return svg(w, h, s);
    },
    pca(w, h, el) {
      const d = D.pca, t = truc(w, h, bien(d.x), bien(d.y), 'thành phần 1', 'thành phần 2', [-2, 0, 2, 4], [-1, 0, 1]);
      const n = +el.dataset.buoc || 0, nhom = el.dataset.mau === 'cum' ? d.cum : el.dataset.mau === 'nhom' ? d.nhom : null;
      return svg(w, h, t.nen + (n ? diem(t, d) + `<g${buoc(n)}>${diem(t, d, nhom)}</g>` : diem(t, d, nhom)));
    },
    isomap(w, h) {
      const d = D.isomap, t = truc(w, h, bien(d.x, .03), bien(d.y, .03), 'thành phần 1', 'thành phần 2', [], []);
      let s = t.nen + diem(t, d, d.nhom, 4);
      for (let k = 0; k < 10; k++) s += `<circle cx="${w - 58}" cy="${48 + k * 34}" r="9" fill="${MAU[k]}"/>` + chu(w - 40, 56 + k * 34, k);
      return svg(w, h, s);
    },
    so(w, h, el) {
      const anh = el.dataset.sai !== undefined ? D.sai[+el.dataset.sai].anh : D.so.mau[+el.dataset.i || 0];
      return svg(w, w, pixel(anh, w, el.dataset.so));
    },
    mt(w, h, el) {
      const o = Math.floor((Math.min(w, h) - 70) / 10), L = 70, lon = 51;
      // data-hang="n": ở bước n tô cả hàng số 2 (đọc theo hàng), ô khoanh lùi sang bước n+1
      const nHang = +el.dataset.hang || 0, nKhoanh = nHang ? nHang + 1 : 2;
      const dai = nHang ? `<rect x="${L - 8}" y="${L - 40 + 2 * o - 6}" width="${10 * o + 10}" height="${o + 9}" rx="10" fill="#ffd43b26" stroke="#e0a000" stroke-width="3"${buoc(nHang)}/>` : '';
      let s = chu(L + 5 * o, L + 10 * o + 48, 'mô hình đoán', 'text-anchor="middle"') + chu(0, 0, 'số thật', `text-anchor="middle" transform="translate(16 ${L - 40 + 5 * o}) rotate(-90)"`);
      D.mt.forEach((hang, r) => {
        s += chu(L - 16, L - 40 + r * o + o / 2 + 8, r, 'text-anchor="end"') + chu(L + r * o + o / 2, L - 40 + 10 * o + 24, r, 'text-anchor="middle"');
        hang.forEach((v, c) => {
          const a = v ? .12 + v / lon * .88 : 0, mau = r === c ? `rgba(63,182,139,${a})` : `rgba(214,55,52,${a ? Math.min(1, a + .6) : 0})`;
          s += `<rect x="${L + c * o}" y="${L - 40 + r * o}" width="${o - 3}" height="${o - 3}" rx="6" fill="${v ? mau : '#14151c'}"/>`;
          if (v) s += `<text x="${L + c * o + o / 2 - 1}" y="${L - 40 + r * o + o / 2 + 8}" text-anchor="middle" font-size="22" font-weight="600" fill="#fff">${v}</text>`;
        });
      });
      s += dai;
      // khoanh ô nhầm nhiều nhất: số 2 bị đoán thành 8
      s += `<rect x="${L + 8 * o - 3}" y="${L - 40 + 2 * o - 3}" width="${o + 3}" height="${o + 3}" rx="8" fill="none" stroke="#ffd43b" stroke-width="5" data-s="${nKhoanh}" data-a="pop"/>`;
      return svg(w, h, s);
    }
  };

  document.querySelectorAll('.ve').forEach(el => {
    el.innerHTML = VE[el.dataset.ve](parseFloat(el.style.width), parseFloat(el.style.height || el.style.width), el);
  });
})();
