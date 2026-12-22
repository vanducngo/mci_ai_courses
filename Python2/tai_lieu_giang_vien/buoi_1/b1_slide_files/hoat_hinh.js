/* Hoạt hình riêng của Buổi 1. Khung dùng chung: _chung/slide_engine/hoat_hinh.js */
HOAT_HINH(({ tao, g, chu, hop, dat, rng, tinh, VANG, XANH, DO, LUC }) => {
  function thu(cha, chuThu, w = 420) {
    const n = g(cha);
    hop(n, -w / 2, -36, w, 72, { rx: 12 });
    tao('path', { d: `M${-w / 2 + 18} -14 h40 v28 h-40 z M${-w / 2 + 18} -14 l20 16 l20 -16`, style: 'fill:none;stroke:var(--mo);stroke-width:3' }, n);
    chu(n, 30, 8, chuThu, { 'font-size': 23 });
    return n;
  }

  return {
    /* 1. Luật viết tay: thư lách luật vẫn lọt */
    'thu-rac'(svg, w, h) {
      hop(svg, w / 2 - 210, 270, 420, 110, { style: 'fill:#ffd43b2e;stroke:#e0a000;stroke-width:4' });
      chu(svg, w / 2, 318, 'Bộ luật if / elif', { 'font-weight': 800, 'font-size': 32 });
      chu(svg, w / 2, 356, 'tìm đúng từng cụm chữ', { 'font-size': 22, style: 'fill:var(--mo)' });
      const thungX = [w * .25, w * .75];
      [['Hộp thư đến', LUC], ['Thùng rác', DO]].forEach(([t, c], i) => {
        hop(svg, thungX[i] - 190, 470, 380, 190, { style: `fill:${c}1f;stroke:${c};stroke-width:4;stroke-dasharray:14 10` });
        chu(svg, thungX[i], 645, t, { 'font-weight': 800 });
      });
      const ds = [['Bạn đã trúng thưởng 1 tỷ!', 1, true], ['Họp lúc 9h sáng mai nhé', 0, true], ['Bạn đã tr.úng th.ưởng 1 tỷ!', 0, false]];
      const M = ds.map(([t, ], i) => ({ n: thu(svg, t), dau: null, i }));
      M.forEach((m, i) => {
        const dung = ds[i][2];
        m.dau = g(m.n);
        tao('circle', { cx: 210, cy: -36, r: 28, fill: dung ? LUC : DO }, m.dau);
        chu(m.dau, 210, -25, dung ? '✓' : '✗', { 'font-size': 32, 'font-weight': 800, style: 'fill:#fff' });
      });
      const keu = chu(svg, w / 2, 710, 'Thư rác lọt vào hộp thư: luật không lường trước được!', { 'font-weight': 800, style: `fill:${DO}` });
      return st => {
        M.forEach((m, i) => {
          const da = st > i, thung = ds[i][1];
          dat(m.n, da ? { x: thungX[thung], y: [525, 515, 590][i], s: .8 } : { x: w / 2, y: 50 + i * 82 });
          dat(m.dau, { o: da ? 1 : 0, tre: da ? 700 : 0 });
        });
        dat(keu, { o: st >= 3 ? 1 : 0, tre: 900 });
      };
    },

    /* 2. "Học" = vặn núm a, b cho tới khi sai ít nhất (kéo thanh trượt được) */
    'van-num'(svg, w, h, el) {
      const X = [1, 2, 3, 4, 5, 6, 7, 8], Y = [9, 8, 14, 17, 17, 23, 24, 29];
      const px = x => 90 + x / 9 * (w - 120), py = y => h - 70 - y / 34 * (h - 90);
      tao('path', { d: `M${px(0)} 20 V${py(0)} H${w - 20}`, style: 'fill:none;stroke:var(--mo);stroke-width:3' }, svg);
      chu(svg, w / 2, h - 16, 'Chi quảng cáo (triệu đồng)', { style: 'fill:var(--mo)' });
      chu(svg, 0, 0, 'Doanh thu (triệu đồng)', { style: 'fill:var(--mo)', transform: `translate(30 ${h / 2 - 30}) rotate(-90)` });
      X.forEach(x => chu(svg, px(x), py(0) + 30, x, { 'font-size': 20, style: 'fill:var(--mo)' }));
      const cat = tao('clipPath', { id: 'cat-num' }, svg);
      tao('rect', { x: px(0), y: 20, width: w - 20 - px(0), height: py(0) - 20 }, cat);
      const trong = g(svg, { 'clip-path': 'url(#cat-num)' });
      const sai = X.map(() => tao('line', { stroke: DO, 'stroke-width': 5, 'stroke-dasharray': '8 6' }, trong));
      const duong = tao('line', { stroke: VANG, 'stroke-width': 8, 'stroke-linecap': 'round' }, trong);
      X.forEach((x, i) => tao('circle', { cx: px(x), cy: py(Y[i]), r: 13, fill: XANH }, svg));
      const n = X.length, mx = X.reduce((s, v) => s + v) / n, my = Y.reduce((s, v) => s + v) / n;
      const A = X.reduce((s, x, i) => s + (x - mx) * (Y[i] - my), 0) / X.reduce((s, x) => s + (x - mx) ** 2, 0), B = my - A * mx;
      const rmse = (a, b) => Math.sqrt(X.reduce((s, x, i) => s + (a * x + b - Y[i]) ** 2, 0) / n);

      const ban = document.createElement('div');
      ban.className = 'card num-van';
      ban.innerHTML = `<div class="lbl">Hai cái núm: y = a·x + b</div>
        <label>Núm <b>a</b> (độ dốc) <output></output><input type="range" min="-1" max="6" step="0.1"></label>
        <label>Núm <b>b</b> (cao, thấp) <output></output><input type="range" min="-4" max="18" step="0.1"></label>
        <div class="lbl" style="margin-top:26px">Mức sai (càng thấp càng tốt)</div>
        <div class="thanh"><i></i></div><div class="so-sai"></div>`;
      el.parentNode.insertBefore(ban, el.nextSibling);
      const [ia, ib] = ban.querySelectorAll('input'), [oa, ob] = ban.querySelectorAll('output');
      const thanh = ban.querySelector('.thanh i'), so = ban.querySelector('.so-sai');
      let a = .5, b = 14, khung = 0;
      function ap(na, nb) {
        a = na; b = nb; ia.value = a; ib.value = b;
        oa.textContent = a.toFixed(1); ob.textContent = b.toFixed(1);
        duong.setAttribute('x1', px(0)); duong.setAttribute('y1', py(b)); duong.setAttribute('x2', px(9)); duong.setAttribute('y2', py(a * 9 + b));
        X.forEach((x, i) => { const l = sai[i]; l.setAttribute('x1', px(x)); l.setAttribute('x2', px(x)); l.setAttribute('y1', py(Y[i])); l.setAttribute('y2', py(a * x + b)); });
        const e = rmse(a, b), tot = e < rmse(A, B) + .15;
        thanh.style.width = Math.min(100, e / 10 * 100) + '%';
        thanh.style.background = tot ? LUC : e < 4 ? VANG : DO;
        so.textContent = e.toFixed(1) + (tot ? '  ·  khớp nhất rồi!' : '');
      }
      function toi(na, nb) {
        cancelAnimationFrame(khung);
        if (tinh()) return ap(na, nb);
        const a0 = a, b0 = b, t0 = performance.now();
        const buoc = t => {
          const k = Math.min(1, (t - t0) / 1400), m = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
          ap(a0 + (na - a0) * m, b0 + (nb - b0) * m);
          if (k < 1) khung = requestAnimationFrame(buoc);
        };
        khung = requestAnimationFrame(buoc);
      }
      [ia, ib].forEach(i => {
        i.addEventListener('input', () => { cancelAnimationFrame(khung); ap(+ia.value, +ib.value); });
        i.addEventListener('change', () => i.blur());          // để phím mũi tên lại dùng chuyển slide
      });
      ap(a, b);
      let cu = -1;
      return st => {
        if (st === cu) return;
        cu = st;
        const [na, nb] = [[.5, 14], [4.6, 1], [A, B]][Math.min(st, 2)];
        toi(na, nb);
      };
    },

    /* 3. Học có giám sát: đoán, so đáp án, sửa */
    'hoc-thu'(svg, w) {
      const may = g(svg);
      hop(may, w / 2 - 170, 190, 340, 170, { style: 'fill:#4b8bbe33;stroke:#2f7fc1;stroke-width:4' });
      chu(may, w / 2, 232, 'MÔ HÌNH', { 'font-weight': 800, 'font-size': 30 });
      const num = [-80, 0, 80].map(dx => {
        const o = g(may, { transform: `translate(${w / 2 + dx} 300)` }), q = g(o);
        tao('circle', { r: 30, style: 'fill:var(--the);stroke:var(--chu);stroke-width:4' }, q);
        tao('line', { x1: 0, y1: 0, x2: 0, y2: -24, stroke: VANG, 'stroke-width': 7, 'stroke-linecap': 'round' }, q);
        return q;
      });
      const chong = [['Rác', DO], ['Không rác', LUC], ['Rác', DO]].map(([t, c], i) => {
        const n = thu(svg, 'Thư mẫu ' + (i + 1), 300);
        hop(n, 160, -26, 150, 52, { style: `fill:${c};stroke:none` });
        chu(n, 235, 9, t, { style: 'fill:#fff', 'font-weight': 800, 'font-size': 22 });
        return n;
      });
      const moi = thu(svg, 'Thư mới, chưa có đáp án', 380);
      const the = (t, c) => { const n = g(svg); hop(n, -200, -34, 400, 68, { style: `fill:${c};stroke:none` }); chu(n, 0, 10, t, { style: 'fill:#fff', 'font-weight': 800 }); return n; };
      const saiT = the('Đoán: Không rác  ✗ sai', DO), dungT = the('Đoán: Rác  ✓ đúng', LUC), moiT = the('Dự đoán: Rác', XANH);
      return st => {
        const xa = w / 2 - 80;
        dat(chong[0], st >= 2 ? { x: w / 2, y: 275, s: .3, o: st >= 5 ? 0 : 0 } : { x: xa, y: 40, o: st >= 1 ? 1 : 0 });
        chong.slice(1).forEach((n, i) => dat(n, { x: xa, y: 40 + (i + 1) * 55 - (st >= 2 ? 55 : 0), o: st >= 1 && st < 5 ? 1 : 0, tre: st === 1 ? (i + 1) * 150 : 0 }));
        dat(saiT, { x: w / 2, y: 430, o: st === 3 ? 1 : 0, s: st === 3 ? 1 : .6, tre: st === 3 ? 300 : 0 });
        num.forEach((q, i) => dat(q, { r: st >= 4 ? [130, -75, 45][i] : st >= 3 ? 0 : [-40, 20, -15][i] }));
        dat(dungT, { x: w / 2, y: 430, o: st === 4 ? 1 : 0, s: st === 4 ? 1 : .6, tre: st === 4 ? 900 : 0 });
        dat(moi, st >= 5 ? { x: w / 2, y: 120 } : { x: w + 240, y: 120, o: 0 });
        dat(moiT, { x: w / 2, y: 430, o: st >= 5 ? 1 : 0, tre: st >= 5 ? 900 : 0 });
      };
    },

    /* 4. Chia train / test rồi cho thi */
    'chia-tap'(svg, w) {
      const r = rng(7), N = 48, mau = [VANG, XANH, DO];
      const thuTu = [...Array(N).keys()].sort(() => r() - .5);
      const vung = (x, y, bw, bh, t, c) => { const n = g(svg); hop(n, x, y, bw, bh, { style: `fill:${c}14;stroke:${c};stroke-width:4` }); chu(n, x + bw / 2, y + 42, t, { 'font-weight': 800, 'font-size': 30 }); return n; };
      const tron = chu(svg, w / 2, 40, '48 bông hoa đã biết loài', { 'font-weight': 800, 'font-size': 30 });
      const train = vung(40, 20, 620, 420, 'Tập học (train): 36 bông', '#e0a000');
      const thi = vung(1220, 20, 480, 420, 'Tập thi (test): 12 bông', XANH);
      const may = vung(700, 500, 420, 150, 'Mô hình', LUC);
      const diem = chu(may, 910, 615, 'học xong', { style: 'fill:var(--mo)' });
      const day = (d) => tao('path', { d, pathLength: 1, style: 'fill:none;stroke:#e0a000;stroke-width:6;stroke-dasharray:1;transition:stroke-dashoffset 1s' }, svg);
      const d1 = day('M360 450 Q420 580 690 575'), d2 = day('M1130 575 Q1660 590 1660 450');
      const bong = [...Array(N).keys()].map(i => {
        const o = g(svg), c = tao('circle', { r: 20, fill: mau[i % 3] }, o);
        const dau = chu(o, 0, 11, i === 5 ? '✗' : '✓', { 'font-size': 32, 'font-weight': 800, style: 'fill:#fff' });
        if (i === 5) c.dataset.sai = 1;
        return { o, c, dau, i };
      });
      const kq = chu(svg, 1390, 505, 'Đúng 11 / 12 bông', { 'font-size': 44, 'font-weight': 800, style: `fill:${LUC}` });
      chu(svg, 1700, 655, 'số liệu minh họa', { 'font-size': 20, 'text-anchor': 'end', style: 'fill:var(--mo)' });
      return st => {
        const luoi = k => ({ x: w / 2 - 330 + (k % 12) * 60, y: 110 + Math.floor(k / 12) * 75 });
        bong.forEach(({ o, c, dau, i }) => {
          let p = luoi(i), tre = 0;
          const k = thuTu.indexOf(i);
          if (st === 1) { p = luoi(k); tre = k * 8; }
          if (st >= 2) {
            p = k < 36 ? { x: 100 + (k % 9) * 63, y: 120 + Math.floor(k / 9) * 75 } : { x: 1300 + ((k - 36) % 4) * 105, y: 130 + Math.floor((k - 36) / 4) * 110 };
            tre = st === 2 ? k * 14 : 0;
          }
          dat(o, { ...p, tre });
          const thi_ = st >= 4 && k >= 36, truot = thi_ && k === 41;
          dau.textContent = truot ? '✗' : '✓';
          c.style.stroke = thi_ ? (truot ? DO : LUC) : 'transparent';
          c.style.strokeWidth = 8;
          dat(dau, { o: thi_ ? 1 : 0, tre: thi_ ? (k - 36) * 120 : 0 });
        });
        dat(tron, { o: st < 2 ? 1 : 0 });
        dat(train, { o: st >= 2 ? 1 : 0 }); dat(thi, { o: st >= 2 ? 1 : 0 });
        dat(may, { o: st >= 3 ? 1 : 0 });
        d1.style.strokeDashoffset = st >= 3 ? 0 : 1; d2.style.strokeDashoffset = st >= 4 ? 0 : 1;
        d1.style.opacity = st >= 3 ? 1 : 0; d2.style.opacity = st >= 4 ? 1 : 0;
        diem.textContent = st >= 4 ? 'đang làm bài thi' : 'học từ 36 bông';
        dat(kq, { o: st >= 4 ? 1 : 0, tre: st >= 4 ? 1500 : 0 });
      };
    },

    /* 5. K-Means chạy từng vòng */
    'kmeans'(svg, w, h) {
      const r = rng(11), mau = [VANG, XANH, DO];
      const P = [];
      [[260, 220], [700, 190], [520, 540]].forEach(([cx, cy]) => { for (let i = 0; i < 18; i++) P.push([cx + (r() - .5) * 270, cy + (r() - .5) * 220]); });
      let T = [[130, 560], [260, 620], [900, 520]];     // tâm đặt cố ý sai
      const gan = () => P.map(p => T.map(t => Math.hypot(p[0] - t[0], p[1] - t[1])).reduce((m, d, i, a) => d < a[m] ? i : m, 0));
      const doi = nhom => T.map((t, k) => { const q = P.filter((_, i) => nhom[i] === k); return q.length ? [0, 1].map(j => q.reduce((s, p) => s + p[j], 0) / q.length) : t; });
      // các trạng thái: 0 chỉ có điểm, 1 đặt tâm, 2 gán màu, 3 dời tâm, 4 gán lại, 5 lặp tới khi đứng yên
      const TT = [{ T, n: null, o: 0 }, { T, n: null, o: 1 }];
      let n = gan(); TT.push({ T, n, o: 1 });
      T = doi(n); TT.push({ T, n, o: 1 });
      n = gan(); TT.push({ T, n, o: 1 });
      for (let i = 0; i < 20; i++) { T = doi(n); n = gan(); }
      TT.push({ T, n, o: 1 });
      hop(svg, 0, 0, w, h);
      const day = P.map(() => tao('line', { 'stroke-width': 2, style: 'transition:all .8s' }, svg));
      const D = P.map(p => tao('circle', { cx: p[0], cy: p[1], r: 13, style: 'fill:#9aa1b5' }, svg));
      const C = mau.map(c => {
        const o = g(svg);
        tao('circle', { r: 34, fill: c, stroke: '#fff', 'stroke-width': 6, style: 'filter:drop-shadow(0 4px 8px #0006)' }, o);
        chu(o, 0, 11, '★', { 'font-size': 36, style: 'fill:#fff' });
        return o;
      });
      return st => {
        const s = TT[Math.min(st, TT.length - 1)];
        D.forEach((d, i) => { d.style.fill = s.n ? mau[s.n[i]] : '#9aa1b5'; d.style.transitionDelay = s.n ? i * 12 + 'ms' : '0ms'; });
        C.forEach((o, k) => dat(o, { x: s.T[k][0], y: s.T[k][1], o: s.o, s: s.o ? 1 : 2.5 }));
        day.forEach((l, i) => {
          if (s.n) { const t = s.T[s.n[i]]; l.setAttribute('x1', P[i][0]); l.setAttribute('y1', P[i][1]); l.setAttribute('x2', t[0]); l.setAttribute('y2', t[1]); l.setAttribute('stroke', mau[s.n[i]]); }
          l.style.opacity = s.n && (st === 2 || st === 4) ? .5 : 0;
        });
      };
    },

    /* 6. KNN: hỏi 5 hàng xóm gần nhất */
    'knn'(svg, w, h) {
      const r = rng(5), P = [];
      for (let i = 0; i < 16; i++) P.push([150 + r() * 400, 90 + r() * 380, 0]);
      for (let i = 0; i < 16; i++) P.push([500 + r() * 420, 250 + r() * 370, 1]);
      const Q = [520, 330], mau = [VANG, XANH];
      const gan = P.map((p, i) => [Math.hypot(p[0] - Q[0], p[1] - Q[1]), i]).sort((a, b) => a[0] - b[0]);
      const nam = gan.slice(0, 5).map(x => x[1]), R = (gan[4][0] + gan[5][0]) / 2;
      const phieu = [0, 1].map(k => nam.filter(i => P[i][2] === k).length), thang = phieu[0] > phieu[1] ? 0 : 1;
      hop(svg, 0, 0, w, h);
      const vong = tao('circle', { r: R, style: 'fill:#4b8bbe1f;stroke:var(--chu);stroke-width:3;stroke-dasharray:12 8' }, g(svg, { transform: `translate(${Q[0]} ${Q[1]})` }));
      const day = nam.map(i => tao('line', { x1: Q[0], y1: Q[1], x2: P[i][0], y2: P[i][1], style: 'stroke:var(--chu);stroke-width:4;transition:opacity .4s' }, svg));
      const D = P.map(p => tao('circle', { cx: p[0], cy: p[1], r: 15, fill: mau[p[2]] }, svg));
      const q = g(svg), qc = tao('circle', { r: 30, stroke: '#fff', 'stroke-width': 6, style: 'fill:#6b7280;filter:drop-shadow(0 4px 10px #0007)' }, q);
      const qt = chu(q, 0, 14, '?', { 'font-size': 40, 'font-weight': 800, style: 'fill:#fff' });
      const the = [0, 1].map(k => {
        const o = g(svg);
        hop(o, -130, -46, 260, 92, { style: `fill:${mau[k]};stroke:none` });
        chu(o, 0, 14, `${phieu[k]} phiếu`, { 'font-size': 40, 'font-weight': 800, style: 'fill:#111' });
        return o;
      });
      return st => {
        dat(q, st >= 1 ? { x: Q[0], y: Q[1], s: st >= 4 ? 1.3 : 1 } : { x: Q[0], y: -80, o: 0 });
        dat(vong, { s: st >= 2 ? 1 : .05, o: st >= 2 ? 1 : 0 });
        day.forEach((l, k) => { l.style.opacity = st >= 2 ? .8 : 0; l.style.transitionDelay = st === 2 ? 300 + k * 150 + 'ms' : '0ms'; });
        D.forEach((d, i) => { d.style.opacity = st >= 2 && !nam.includes(i) ? .25 : 1; });
        the.forEach((o, k) => dat(o, { x: k ? w - 160 : 160, y: h - 70, o: st >= 3 ? 1 : 0, s: st >= 4 && k === thang ? 1.15 : 1, tre: k * 200 }));
        qc.style.fill = st >= 4 ? mau[thang] : '#6b7280';
        qt.textContent = st >= 4 ? '✓' : '?';
      };
    },

    /* 7. PCA: chiếu bóng lên một trục */
    'chieu-bong'(svg, w, h) {
      const r = rng(3), cx = w / 2, cy = 330, goc = -30 * Math.PI / 180;
      const P = [...Array(26)].map((_, i) => {
        const t = (i / 25 - .5) * 620, u = (r() - .5) * 110;
        return [cx + t * Math.cos(goc) - u * Math.sin(goc), cy + t * Math.sin(goc) + u * Math.cos(goc)];
      });
      hop(svg, 0, 0, w, h);
      const truc = g(svg, { transform: `translate(${cx} ${cy})` }), thanh = g(truc);
      tao('line', { x1: -360, x2: 360, style: `stroke:${DO};stroke-width:7;stroke-linecap:round` }, thanh);
      const tia = P.map(() => tao('line', { style: 'stroke:var(--mo);stroke-width:2;stroke-dasharray:6 6;transition:opacity .5s' }, svg));
      const goc0 = P.map(p => tao('circle', { cx: p[0], cy: p[1], r: 11, style: 'fill:#9aa1b5;transition:opacity .5s' }, svg));
      const bong = P.map((p, i) => tao('circle', { r: 13, fill: `hsl(${200 - i * 6.4} 75% 50%)` }, svg));
      const nhan = chu(svg, cx, h - 30, '', { 'font-size': 32, 'font-weight': 800 });
      return st => {
        // 0: chỉ có điểm; 1: trục xấu; 2: trục tốt; 3: chỉ còn bóng, nằm ngang một hàng
        const a = st === 1 ? goc + Math.PI / 2 : st >= 3 ? 0 : goc;
        dat(thanh, { r: a * 180 / Math.PI, o: st >= 1 ? 1 : 0 });
        P.forEach((p, i) => {
          const dx = p[0] - cx, dy = p[1] - cy, t = dx * Math.cos(a) + dy * Math.sin(a);
          let x = cx + t * Math.cos(a), y = cy + t * Math.sin(a);
          if (st >= 3) { x = cx + (dx * Math.cos(goc) + dy * Math.sin(goc)); y = cy; }
          dat(bong[i], st >= 1 ? { x, y, tre: i * 18 } : { x: p[0], y: p[1], o: 1 });
          tia[i].setAttribute('x1', p[0]); tia[i].setAttribute('y1', p[1]); tia[i].setAttribute('x2', x); tia[i].setAttribute('y2', y);
          tia[i].style.opacity = st === 1 || st === 2 ? .8 : 0;
          tia[i].style.transitionDelay = (st === 1 || st === 2) ? 700 + 'ms' : '0ms';
          goc0[i].style.opacity = st >= 3 ? 0 : st >= 1 ? .5 : 0;
        });
        nhan.textContent = ['2 cột số = một đám điểm trên mặt phẳng', 'Trục này: bóng dồn cục, mất thông tin', 'Trục này: bóng trải rộng, giữ được khác biệt', '2 cột đã nén thành 1 cột'][Math.min(st, 3)];
      };
    },

    /* 8. Làm phẳng ảnh 8×8 thành 1 hàng 64 số, rồi xếp chồng thành X */
    'lam-phang'(svg, w) {
      const anh = window.DU_LIEU.so.mau, nhan = window.DU_LIEU.so.nhan, o = 26, x0 = (w - 64 * o) / 2;
      const xam = v => { const c = Math.round(245 - v / 16 * 230); return `rgb(${c},${c},${c})`; };
      const oVuong = (cha, v, size) => tao('rect', { width: size, height: size, fill: xam(v), stroke: '#8888', 'stroke-width': 1 }, cha);
      const goc = chu(svg, w / 2, 30, 'Ảnh chữ số 0: 8 hàng × 8 cột', { 'font-weight': 800, 'font-size': 30 });
      const cac = anh[0].flatMap((hang, r) => hang.map((v, c) => { const n = g(svg); const q = oVuong(n, v, 1); return { n, q, r, c, v }; }));
      const khac = [1, 2, 3, 4].map(k => {
        const n = g(svg);
        anh[k].flat().forEach((v, i) => { const q = oVuong(n, v, o); q.setAttribute('x', x0 + i * o); });
        chu(n, x0 + 64 * o + 40, o - 2, nhan[k], { 'font-weight': 800, style: `fill:${XANH}` });
        return n;
      });
      const bong = g(svg);
      anh[0].forEach((hang, r) => {
        hang.forEach((v, c) => { const q = oVuong(bong, v, 30); q.setAttribute('x', w / 2 - 120 + c * 30); q.setAttribute('y', 70 + r * 30); });
        chu(bong, w / 2 - 150, 93 + r * 30, `hàng ${r + 1}`, { 'font-size': 20, 'text-anchor': 'end', style: 'fill:var(--mo)' });
      });
      chu(bong, w / 2, 45, 'ảnh gốc 8 × 8', { style: 'fill:var(--mo)' });
      const moc = g(svg);
      for (let r = 0; r < 8; r++) {
        const x = x0 + r * 8 * o;
        tao('path', { d: `M${x + 3} 484 v12 h${8 * o - 6} v-12`, style: `fill:none;stroke:${r % 2 ? XANH : VANG};stroke-width:4` }, moc);
        chu(moc, x + 4 * o, 524, `hàng ${r + 1}`, { 'font-size': 22 });
      }
      const y0 = chu(svg, x0 + 64 * o + 40, 468, nhan[0], { 'font-weight': 800, style: `fill:${XANH}` });
      const ten = g(svg);
      chu(ten, w / 2, 415, '← 64 cột = 64 pixel (đặc trưng) →', { style: 'fill:var(--mo)' });
      chu(ten, x0 + 64 * o + 40, 415, 'y', { 'font-weight': 800, 'font-size': 34, style: `fill:${XANH}` });
      const tong = chu(svg, w / 2, 690, 'Mỗi ảnh thành 1 hàng. 1.797 ảnh xếp chồng = bảng X (1797 × 64)', { 'font-weight': 800, 'font-size': 32 });
      return st => {
        cac.forEach(({ n, q, r, c }) => {
          let x, y, s;
          if (st >= 2) { s = o; x = x0 + (r * 8 + c) * o; y = 448; }
          else { s = 52; x = w / 2 - 208 + c * s; y = 60 + r * (st >= 1 ? 62 : 52); }
          q.setAttribute('width', 1); q.setAttribute('height', 1);
          dat(n, { x, y, s, tre: st === 2 ? r * 220 + c * 12 : 0 });
          q.setAttribute('vector-effect', 'non-scaling-stroke');
        });
        dat(goc, { o: st < 2 ? 1 : 0 });
        dat(bong, { o: st === 2 || st === 3 ? 1 : 0 });
        dat(moc, { o: st === 2 || st === 3 ? 1 : 0, tre: st === 2 ? 2000 : 0 });
        dat(ten, { o: st >= 3 ? 1 : 0 });
        dat(y0, { o: st >= 3 ? 1 : 0 });
        khac.forEach((n, i) => dat(n, st >= 4 ? { y: 486 + i * 36, tre: i * 180 } : { y: 520 + i * 36, o: 0 }));
        dat(tong, { o: st >= 4 ? 1 : 0, tre: st >= 4 ? 700 : 0 });
      };
    },

    /* 9. Một bông hoa thành một hàng số; 150 bông thành bảng X và cột y (số thật của iris) */
    'hoa-thanh-so'(svg, w, h) {
      const C = [200, 300], TIM = '#9b87d9', TIM2 = '#6a4fc0';
      const canh = (goc, kc, rx, ry, mau, cha) => {
        const n = g(cha, { transform: `translate(${C[0]} ${C[1]}) rotate(${goc}) translate(0 ${-kc})` });
        tao('ellipse', { rx, ry, fill: mau, stroke: '#fff', 'stroke-width': 3 }, n);
        return n;
      };
      const khungHoa = g(svg, { transform: 'translate(240 290) scale(1.22) translate(-200 -300)' }), hoa = g(khungHoa);
      [0, 120, 240].forEach(a => canh(a, 112, 46, 112, TIM, hoa));       // đài hoa (sepal): to, nhạt
      [60, 180, 300].forEach(a => canh(a, 50, 15, 48, TIM2, hoa));        // cánh hoa (petal): nhỏ, đậm
      tao('circle', { cx: C[0], cy: C[1], r: 16, fill: VANG }, hoa);
      const tenHoa = chu(svg, 240, 610, 'Một bông hoa iris', { 'font-weight': 800 });
      // thước đo: [x1,y1,x2,y2,màu]
      const THUOC = [[128, 302, 128, 74, VANG], [154, 186, 246, 186, VANG], [242, 330, 242, 426, DO], [185, 392, 215, 392, DO]];
      const thuoc = THUOC.map(([x1, y1, x2, y2, c]) => {
        const n = g(khungHoa);
        tao('line', { x1, y1, x2, y2, stroke: c, 'stroke-width': 6, 'stroke-linecap': 'round' }, n);
        [[x1, y1], [x2, y2]].forEach(([x, y]) => tao('circle', { cx: x, cy: y, r: 6, fill: c }, n));
        return n;
      });
      // bảng bên phải
      const T0 = 770, CW = 195, YC = 1665, hy = r => 150 + r * 56;
      const DONG = [[5.1, 3.5, 1.4, 0.2, 0], [4.9, 3.0, 1.4, 0.2, 0], [4.7, 3.2, 1.3, 0.2, 0], [7.0, 3.2, 4.7, 1.4, 1], [6.4, 3.2, 4.5, 1.5, 1], [6.3, 3.3, 6.0, 2.5, 2], [5.8, 2.7, 5.1, 1.9, 2]];
      const bang = g(svg);
      [['sepal length', 'đài: dài'], ['sepal width', 'đài: rộng'], ['petal length', 'cánh: dài'], ['petal width', 'cánh: rộng']].forEach(([en, vi], k) => {
        chu(bang, T0 + CW * k + CW / 2, 62, en, { 'font-size': 21, style: 'fill:var(--mo);font-family:var(--mono)' });
        chu(bang, T0 + CW * k + CW / 2, 96, vi, { 'font-size': 25, 'font-weight': 700 });
      });
      chu(bang, YC, 62, 'target', { 'font-size': 21, style: 'fill:var(--mo);font-family:var(--mono)' });
      chu(bang, YC, 96, 'loài', { 'font-size': 25, 'font-weight': 700 });
      tao('line', { x1: T0, x2: YC + 70, y1: 114, y2: 114, style: 'stroke:var(--mo);stroke-width:2' }, bang);
      const hang = DONG.map((d, r) => {
        const n = g(svg);
        if (r) d.forEach((v, k) => chu(n, k < 4 ? T0 + CW * k + CW / 2 : YC, hy(r) + 9, k < 4 ? v.toFixed(1) : v, { 'font-size': 28, style: 'font-family:var(--mono);fill:var(--chu)' }));
        return n;
      });
      const conLai = chu(svg, (T0 + YC + 70) / 2, hy(7) + 6, '…  còn 143 hàng nữa, tổng 150 hàng (150 bông)  …', { 'font-size': 24, style: 'fill:var(--mo)' });
      // 5 con chip: 4 số đo + loài, ban đầu nằm cạnh bông hoa rồi bay vào hàng đầu của bảng
      const CHIP = [['đài dài', 5.1, VANG], ['đài rộng', 3.5, VANG], ['cánh dài', 1.4, DO], ['cánh rộng', 0.2, DO], ['loài setosa', 0, XANH]];
      const chip = CHIP.map(([ten, v, c], k) => {
        const n = g(svg), r = hop(n, -118, -26, 236, 52, { rx: 26, style: `fill:var(--the);stroke:${c};stroke-width:3` });
        const t = chu(n, 0, 9, '', { 'font-size': 24, 'font-weight': 700 });
        return { n, r, t, ten, v, k };
      });
      // khối X, y và nhãn hàng / cột
      const dayY = hy(0) - 28, cao = hy(6) + 28 - dayY;
      const khoiX = g(svg), khoiY = g(svg);
      hop(khoiX, T0 - 6, dayY, CW * 4 + 12, cao, { rx: 10, style: `fill:${VANG}22;stroke:${VANG};stroke-width:4` });
      chu(khoiX, T0 + CW * 2, hy(7) + 60, 'X = df.drop(columns="target")  ·  150 hàng × 4 cột', { 'font-size': 25, 'font-weight': 700, style: 'font-family:var(--mono);fill:var(--chu)' });
      hop(khoiY, YC - 55, dayY, 110, cao, { rx: 10, style: `fill:${XANH}22;stroke:${XANH};stroke-width:4` });
      chu(khoiY, YC, hy(7) + 60, 'y = df["target"]', { 'font-size': 25, 'font-weight': 700, style: 'font-family:var(--mono);fill:var(--chu)' });
      const motHang = g(svg), motCot = g(svg);
      hop(motHang, T0 - 4, hy(3) - 26, YC + 68 - T0, 52, { rx: 8, style: `fill:none;stroke:${LUC};stroke-width:4` });
      chu(motHang, T0 - 16, hy(3) - 4, '1 hàng', { 'font-size': 23, 'font-weight': 700, 'text-anchor': 'end', style: `fill:${LUC}` });
      chu(motHang, T0 - 16, hy(3) + 24, '= 1 mẫu (sample)', { 'font-size': 23, 'font-weight': 700, 'text-anchor': 'end', style: `fill:${LUC}` });
      hop(motCot, T0 + CW * 2 + 10, 40, CW - 20, hy(6) + 32 - 40, { rx: 8, style: `fill:none;stroke:${TIM2};stroke-width:4` });
      chu(motCot, T0 + CW * 2.5, 26, '1 cột = 1 đặc trưng (feature)', { 'font-size': 23, 'font-weight': 700, style: `fill:${TIM2}` });
      return st => {
        thuoc.forEach((n, k) => dat(n, { o: st >= 1 ? 1 : 0, tre: st === 1 ? k * 250 : 0 }));
        chip.forEach(({ n, r, t, ten, v, k }) => {
          const vao = st >= 2;
          t.textContent = vao ? (k < 4 ? v.toFixed(1) : v) : `${ten}: ${k < 4 ? v.toFixed(1) : '→ 0'}`;
          r.style.opacity = vao ? 0 : 1;
          dat(n, vao ? { x: k < 4 ? T0 + CW * k + CW / 2 : YC, y: hy(0), s: 1.15, tre: k * 120 }
                     : { x: 610, y: 110 + k * 82, o: st >= 1 ? 1 : 0, tre: st === 1 ? 300 + k * 200 : 0 });
        });
        dat(bang, { o: st >= 2 ? 1 : 0 });
        hang.forEach((n, r) => dat(n, { o: st >= 3 ? 1 : 0, y: st >= 3 ? 0 : 20, tre: st === 3 ? r * 150 : 0 }));
        dat(conLai, { o: st >= 3 ? 1 : 0, tre: st === 3 ? 1100 : 0 });
        tenHoa.textContent = ['Một bông hoa iris', 'Lấy thước đo 4 chỗ', '1 bông hoa = 1 hàng số', '150 bông = 150 hàng', '150 bông = 150 hàng', 'Tách bảng làm hai: X và y'][Math.min(st, 5)];
        dat(motHang, { o: st === 4 ? 1 : 0 }); dat(motCot, { o: st === 4 ? 1 : 0, tre: st === 4 ? 500 : 0 });
        dat(khoiX, { o: st >= 5 ? 1 : 0 }); dat(khoiY, { o: st >= 5 ? 1 : 0, tre: st >= 5 ? 400 : 0 });
      };
    },

    /* 10. Bốn hàm, bốn biến: train_test_split → fit → predict → accuracy_score (sơ đồ 16 hàng thay cho 150) */
    'bon-ham'(svg, w, h) {
      const N = 16, CH = 30, CW = 42, GAP = 60, HC = (CW - 3) / 2, L = 40, MAU = [VANG, XANH, DO];
      const Y = [0, 0, 1, 2, 1, 0, 2, 1, 2, 0, 1, 2, 0, 1, 2, 0];
      const TEST = [2, 7, 11, 13], DOAN = [1, 1, 2, 2];               // đoán sai 1 ô: hàng 13 thật là 1, máy đoán 2
      const TRAIN = [...Array(N).keys()].filter(i => !TEST.includes(i));
      const veHang = (cha, i, coX = true, coY = true) => {
        if (coX) for (let k = 0; k < 4; k++) tao('rect', { x: k * CW, y: 0, width: CW - 3, height: CH - 3, rx: 4, fill: VANG, 'fill-opacity': .55 }, cha);
        if (coY) { tao('rect', { x: 4 * CW + GAP, y: 0, width: CW - 3, height: CH - 3, rx: 4, fill: MAU[Y[i]] }, cha); chu(cha, 4 * CW + GAP + HC, 22, Y[i], { 'font-size': 21, 'font-weight': 800, style: 'fill:#fff' }); }
      };
      const hang = [...Array(N).keys()].map(i => { const n = g(svg); veHang(n, i); return n; });
      const nhan = (t, x, y, c = 'var(--chu)') => chu(svg, x, y, t, { 'font-size': 24, 'font-weight': 800, style: `fill:${c};font-family:var(--mono)` });
      const xX = L + 2 * CW, xY = L + 4 * CW + GAP + HC, TR = 100, TE = 520;
      const nX = nhan('X', xX, 86), nY = nhan('y', xY, 86, XANH);
      const nXtr = nhan('X_train', xX, 86), nYtr = nhan('y_train', xY + 20, 86, XANH);
      const nXte = nhan('X_test', xX, TE - 14), nYte = nhan('y_test', xY + 20, TE - 14, XANH);
      const khoaTest = hop(svg, L - 12, TE - 46, 4 * CW + GAP + CW + 70, 4 * CH + 58, { rx: 12, style: `fill:none;stroke:${DO};stroke-width:3;stroke-dasharray:10 8` });
      // dòng code ở trên cùng
      const banner = g(svg);
      hop(banner, 560, 0, 1150, 70, { rx: 12, style: 'fill:#1e2030;stroke:none' });
      const code = chu(banner, 1135, 46, '', { 'font-size': 32, style: `fill:${'#ffd43b'};font-family:var(--mono)` });
      const doi = chu(svg, 1135, 118, '', { 'font-size': 30, 'font-weight': 700 });
      // mô hình
      const MX = 820, MY = 170, may = g(svg);
      hop(may, MX - 190, MY, 380, 200, { style: 'fill:#4b8bbe22;stroke:#2f7fc1;stroke-width:4' });
      chu(may, MX, MY + 44, 'model', { 'font-weight': 800, 'font-size': 30, style: 'fill:var(--chu);font-family:var(--mono)' });
      const num = [-80, 0, 80].map(dx => {
        const q = g(g(may, { transform: `translate(${MX + dx} ${MY + 112})` }));
        tao('circle', { r: 30, style: 'fill:var(--the);stroke:var(--chu);stroke-width:4' }, q);
        tao('line', { x1: 0, y1: 0, x2: 0, y2: -24, stroke: VANG, 'stroke-width': 7, 'stroke-linecap': 'round' }, q);
        return q;
      });
      const tt = chu(may, MX, MY + 178, '', { 'font-size': 22, style: 'fill:var(--mo)' });
      // bóng dữ liệu bay vào mô hình
      const bongTrain = g(svg), bongTest = g(svg), bongYtest = g(svg);
      TRAIN.forEach((i, k) => veHang(g(bongTrain, { transform: `translate(0 ${k * CH})` }), i));
      TEST.forEach((i, k) => veHang(g(bongTest, { transform: `translate(0 ${k * CH})` }), i, true, false));
      TEST.forEach((i, k) => veHang(g(bongYtest, { transform: `translate(${-(4 * CW + GAP)} ${k * CH})` }), i, false, true));
      // y_du_doan và chấm điểm
      const PX = 1180, PY = 250, du = g(svg);
      chu(du, PX + HC, PY - 18, 'y_du_doan', { 'font-size': 24, 'font-weight': 800, style: `fill:${LUC};font-family:var(--mono)` });
      DOAN.forEach((v, k) => { tao('rect', { x: PX, y: PY + k * CH, width: CW - 3, height: CH - 3, rx: 4, fill: MAU[v] }, du); chu(du, PX + HC, PY + k * CH + 22, v, { 'font-size': 21, 'font-weight': 800, style: 'fill:#fff' }); });
      const day1 = tao('path', { d: `M${MX + 195} ${MY + 100} L${PX - 14} ${PY + 50}`, style: `fill:none;stroke:${LUC};stroke-width:5;stroke-dasharray:10 8` }, svg);
      const QX = 1350, cham = g(svg);
      chu(cham, QX + HC, PY - 18, 'y_test', { 'font-size': 24, 'font-weight': 800, style: `fill:${XANH};font-family:var(--mono)` });
      TEST.forEach((i, k) => { const dung = Y[i] === DOAN[k]; chu(cham, QX + 80, PY + k * CH + 25, dung ? '✓' : '✗', { 'font-size': 30, 'font-weight': 800, style: `fill:${dung ? LUC : DO}` }); });
      const kq = g(svg);
      chu(kq, 1630, PY + 40, '3 / 4 đúng', { 'font-size': 52, 'font-weight': 800, style: `fill:${LUC}` });
      chu(kq, 1630, PY + 90, '= 0.75', { 'font-size': 34, 'font-weight': 700, style: 'fill:var(--chu);font-family:var(--mono)' });
      chu(svg, w - 10, h - 8, 'sơ đồ: 16 hàng thay cho 150 bông', { 'font-size': 20, 'text-anchor': 'end', style: 'fill:var(--mo)' });
      const CODE = ['X, y', 'train_test_split(X, y)', 'model = GaussianNB()', 'model.fit(X_train, y_train)', 'y_du_doan = model.predict(X_test)', 'accuracy_score(y_test, y_du_doan)'];
      const DOI = ['Dữ liệu: X là đề, y là đáp án', 'Để dành 1/4 làm đề thi, cất đi', 'Tạo một mô hình trống, chưa biết gì', 'Ôn bài: đưa đề KÈM đáp án', 'Làm bài thi: chỉ đưa đề, máy tự điền đáp án', 'Chấm điểm: so đáp án thật với bài làm'];
      const bay = (e, tre) => { e.style.transitionDelay = `0ms, ${tre}ms`; };
      return st => {
        hang.forEach((n, i) => {
          const kTr = TRAIN.indexOf(i), kTe = TEST.indexOf(i);
          const p = st === 0 ? { x: L, y: TR + i * CH } : kTr >= 0 ? { x: L, y: TR + kTr * CH } : { x: L, y: TE + kTe * CH };
          dat(n, { ...p, tre: st === 1 ? i * 40 : 0 });
        });
        dat(nX, { o: st === 0 ? 1 : 0 }); dat(nY, { o: st === 0 ? 1 : 0 });
        [nXtr, nYtr, nXte, nYte].forEach(n => dat(n, { o: st >= 1 ? 1 : 0, tre: st === 1 ? 900 : 0 }));
        dat(khoaTest, { o: st >= 1 && st < 4 ? 1 : 0, tre: st === 1 ? 900 : 0 });
        code.textContent = CODE[Math.min(st, 5)]; doi.textContent = DOI[Math.min(st, 5)];
        dat(may, { o: st >= 2 ? 1 : 0, s: st >= 2 ? 1 : .8 });
        num.forEach((q, i) => dat(q, { r: st >= 3 ? [130, -75, 45][i] : [-40, 20, -15][i], tre: st === 3 ? 700 : 0 }));
        tt.textContent = st >= 3 ? 'đã học xong' : 'mô hình trống';
        // fit: bóng X_train + y_train bay vào; predict: bóng X_test bay vào
        dat(bongTrain, st >= 3 ? { x: MX - 60, y: MY + 60, s: .25, o: 0 } : { x: L, y: TR, o: st === 2 ? 1 : 0 });
        if (st === 3) bay(bongTrain, 600);
        dat(bongTest, st >= 4 ? { x: MX - 40, y: MY + 80, s: .25, o: 0 } : { x: L, y: TE, o: st >= 2 ? 1 : 0 });
        if (st === 4) bay(bongTest, 600);
        dat(du, { o: st >= 4 ? 1 : 0, tre: st === 4 ? 1000 : 0 });
        day1.style.opacity = st >= 4 ? 1 : 0;
        dat(bongYtest, st >= 5 ? { x: QX, y: PY } : { x: L + 4 * CW + GAP, y: TE, o: st >= 2 ? 1 : 0 });
        dat(cham, { o: st >= 5 ? 1 : 0, tre: st >= 5 ? 900 : 0 });
        dat(kq, { o: st >= 5 ? 1 : 0, tre: st >= 5 ? 1500 : 0 });
      };
    }
  };
});
