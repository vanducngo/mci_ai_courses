/* Hoạt hình từng node cho slide Buổi 6. Mỗi cảnh: <div class="nd" data-nd="tên"></div> → vẽ SVG, lặp vòng.
   Phần tử: N node, T ô dữ liệu (token), X chữ, L đường, R khung, B thanh tiến độ, A kim đồng hồ.
   keys = [[t, x, y, độ_mờ, cỡ, sáng, sáng2], ...]; ô để trống/undefined = giữ giá trị trước. Nội suy tuyến tính, lặp theo T.
   ?still=1 hoặc ?pdf: vẽ một khung duy nhất ở thời điểm ts (khung có đủ nội dung). */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const C = { cam: '#ff9f43', xanh: '#3fb68b', lam: '#4a8cff', tim: '#a07cff', do: '#ef5350', vang: '#f5c542', xam: '#9aa1b5', hong: '#ff6d5a', tg: '#2aa1da' };
  const mk = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const W = s => Math.max(46, s.length * 10.2 + 24);

  const N = (x, y, t, c, o = {}) => ({ k: 'n', x, y, t, c, w: o.w || 130, h: o.h || 58, fs: o.fs || 19, keys: o.keys || [], gc: o.gc || C.cam, gc2: o.gc2 || C.do, sub: o.sub, dim: o.dim });
  const T = (c, t, keys, o = {}) => ({ k: 't', c, t, w: o.w || W(t), h: o.h || 34, keys, fs: o.fs || 17 });
  const X = (x, y, t, c, keys, o = {}) => ({ k: 'x', x, y, t, c: c || '#c9ccd6', fs: o.fs || 18, keys: keys || [], a: o.a || 'middle', b: o.b });
  const L = (x1, y1, x2, y2, o = {}) => ({ k: 'l', x1, y1, x2, y2, c: o.c || '#ffffff45', d: o.d, arrow: o.arrow !== false });
  const R = (x, y, w, h, c, o = {}) => ({ k: 'r', x, y, w, h, c, dash: o.dash, fill: o.fill, rx: o.rx });
  const B = (x, y, w, h, c, keys) => ({ k: 'b', x, y, w, h, c, keys });
  const A = (x, y, len, c, keys) => ({ k: 'a', x, y, len, c, keys });

  // đường đi của một ô: nối các điểm [thời gian tương đối, x, y, độ mờ]
  const path = (t0, pts) => pts.map(p => [t0 + p[0], p[1], p[2], p[3]]);

  /* ---------- khuôn: vào → node → ra ---------- */
  function flow({ a, ac = 'xam', n, nc, b, bc, aw, bw, extra = [], gc, nw = 130 }) {
    return {
      vb: [400, 240], T: 6, ts: 4.6, els: [
        L(15, 120, 198 - nw / 2, 120), L(202 + nw / 2, 120, 385, 120),
        N(200, 120, n, nc, { w: nw, gc: gc || nc, keys: [[0, , , , , 0], [1.5, , , , , 0], [2.0, , , , , 1], [2.9, , , , , 0]] }),
        T(ac, a, [[0, 55, 120, 0], [0.3, 55, 120, 1], [1.7, 108, 120, 1], [2.0, 135, 120, 0], [6, 135, 120, 0]], { w: aw }),
        T(bc, b, [[0, 285, 120, 0], [2.0, 285, 120, 0], [2.3, 290, 120, 1], [3.6, 335, 120, 1], [5.4, 335, 120, 1], [5.8, 335, 120, 0]], { w: bw }),
        ...extra]
    };
  }

  /* ---------- nhiều vào → một ra, một vào → nhiều ra ---------- */
  function nhieuMot(n, nc, ins, out, oc) {
    const ys = [50, 120, 190], els = [L(15, 120, 133, 120), L(267, 120, 385, 120),
      N(200, 120, n, nc, { keys: [[0, , , , , 0], [2.0, , , , , 0], [2.5, , , , , 1], [3.4, , , , , 0]] })];
    ins.forEach((s, i) => els.push(T('xam', s, [[0, 40, ys[i], 0], [0.2 + i * 0.3, 40, ys[i], 1], [1.8 + i * 0.1, 130, 120, 1], [2.2, 150, 120, 0], [6, 150, 120, 0]], { w: 58 })));
    els.push(T(oc, out, [[0, 285, 120, 0], [2.4, 285, 120, 0], [2.7, 295, 120, 1], [3.8, 330, 120, 1], [5.4, 330, 120, 1], [5.8, 330, 120, 0]]));
    return { vb: [400, 240], T: 6, ts: 4.8, els };
  }
  function motNhieu(n, nc, inT, outs, oc) {
    const ys = [50, 120, 190], els = [L(15, 120, 133, 120), L(267, 120, 385, 120),
      N(200, 120, n, nc, { keys: [[0, , , , , 0], [1.5, , , , , 0], [2.0, , , , , 1], [2.9, , , , , 0]] }),
      T('xam', inT, [[0, 55, 120, 0], [0.3, 55, 120, 1], [1.7, 115, 120, 1], [2.0, 135, 120, 0], [6, 135, 120, 0]])];
    outs.forEach((s, i) => els.push(T(oc, s, [[0, 285, 120, 0], [2.0, 285, 120, 0], [2.3 + i * 0.25, 295, 120, 1], [3.6 + i * 0.25, 335, ys[i], 1], [5.4, 335, ys[i], 1], [5.8, 335, ys[i], 0]], { w: 78 })));
    return { vb: [400, 240], T: 6, ts: 4.8, els };
  }

  /* ---------- ba lựa chọn khi lỗi (On Error) ---------- */
  function onError(kieu) {
    const els = [L(105, 100, 135, 100), L(265, 100, 295, 100),
      N(65, 100, 'Lấy', C.xam, { w: 80, h: 50 }), N(330, 100, 'Lưu', C.xam, { w: 80, h: 50, gc: C.xanh, keys: [[0, , , , , 0], [3.0, , , , , 0], [3.6, , , , , kieu === 'tiep' ? 1 : 0], [5.5, , , , , 0]] }),
      N(200, 100, 'Gửi tin', C.lam, { w: 130, gc: C.do, keys: [[0, , , , , 0], [1.8, , , , , 0], [2.2, , , , , 1], [5.6, , , , , 1], [5.9, , , , , 0]] })];
    if (kieu === 'rieng') {
      els.push(L(240, 130, 300, 175, { c: C.hong }), N(330, 185, 'Báo lỗi', C.hong, { w: 100, h: 46, gc: C.hong, keys: [[0, , , , , 0], [3.0, , , , , 0], [3.6, , , , , 1], [5.5, , , , , 0]] }));
    }
    const ok = kieu === 'dung' ? [[0, 65, 100, 0], [0.2, 65, 100, 1], [1.5, 190, 100, 1], [2.1, 200, 100, 1], [5.6, 200, 100, 1], [5.9, 200, 100, 0]]
      : kieu === 'tiep' ? [[0, 65, 100, 0], [0.2, 65, 100, 1], [1.5, 190, 100, 1], [2.3, 200, 100, 1], [3.6, 330, 100, 1], [5.6, 330, 100, 1], [5.9, 330, 100, 0]]
        : [[0, 65, 100, 0], [0.2, 65, 100, 1], [1.5, 190, 100, 1], [2.3, 200, 100, 1], [3.6, 246, 185, 1], [5.6, 246, 185, 1], [5.9, 246, 185, 0]];
    els.push(T(kieu === 'tiep' ? C.vang : C.do, kieu === 'rieng' ? 'lỗi' : kieu === 'tiep' ? 'item' : 'lỗi', ok, { w: 62 }));
    const kq = { dung: ['Cả flow dừng, ô Lưu không chạy', C.do], tiep: ['Bỏ qua lỗi, đi tiếp (dữ liệu có thể thiếu)', C.vang], rieng: ['Lỗi rẽ sang nhánh riêng, bạn tự xử lý', C.hong] }[kieu];
    els.push(X(200, 222, kq[0], kq[1], [[0, , , 0], [2.6, , , 0], [3.0, , , 1], [5.6, , , 1], [5.9, , , 0]], { fs: 16 }));
    return { vb: [400, 240], T: 6.5, ts: 4.8, els };
  }

  /* ---------- các cảnh ---------- */
  const SC = {
    form: () => flow({ a: 'Gửi form', n: 'Form Trigger', nc: C.cam, b: 'tên · sđt', bc: C.cam, aw: 92, nw: 156 }),
    telegram_tr: () => flow({ a: 'tin nhắn', ac: C.tg, n: 'Telegram Trigger', nc: C.tg, b: '{ text }', bc: C.tg, aw: 96, nw: 190 }),
    sua: () => flow({ a: 'tên · sđt · rác', n: 'Edit Fields', nc: C.cam, b: 'ten · sdt', bc: C.xanh, aw: 130, bw: 96 }),
    code: () => flow({ a: 'email dài', n: 'Code', nc: C.tim, b: 'đã sạch', bc: C.xanh, aw: 98, bw: 90 }),
    webhook: () => ({
      vb: [400, 240], T: 7, ts: 5.9, els: [
        L(116, 60, 150, 60), L(250, 60, 298, 60),
        L(345, 92, 345, 150, { d: '5 5', arrow: false }), L(345, 150, 66, 150, { d: '5 5', arrow: false }), L(66, 150, 66, 95, { d: '5 5' }),
        N(66, 60, 'Người gọi', C.xam, { w: 104, h: 52, fs: 16, gc: C.xanh, keys: [[0, , , , , 0], [5.5, , , , , 0], [5.8, , , , , 1], [6.6, , , , , 0]] }),
        N(200, 60, 'Webhook', C.cam, { w: 100, h: 52, fs: 17, keys: [[0, , , , , 0], [1.3, , , , , 0], [1.7, , , , , 1], [2.5, , , , , 0]] }),
        N(345, 60, 'Respond', C.xanh, { w: 90, h: 52, fs: 16, gc: C.xanh, keys: [[0, , , , , 0], [3.0, , , , , 0], [3.3, , , , , 1], [4.0, , , , , 0]] }),
        T(C.lam, 'POST', [[0, 112, 60, 0], [0.2, 112, 60, 1], [1.2, 150, 60, 1], [1.5, 158, 60, 0], [7, 158, 60, 0]], { w: 56 }),
        T(C.cam, 'item', [[0, 250, 60, 0], [1.8, 250, 60, 0], [2.0, 252, 60, 1], [2.8, 290, 60, 1], [3.0, 295, 60, 0], [7, 295, 60, 0]], { w: 56 }),
        T(C.xanh, '200 + JSON', [[0, 345, 110, 0], [3.5, 345, 110, 0], [3.7, 345, 112, 1], [4.0, 345, 150, 1], [5.3, 140, 150, 1], [5.7, 110, 150, 1], [6.5, 110, 150, 1], [6.9, 110, 150, 0]], { w: 126 }),
        X(200, 200, 'gửi yêu cầu → nhận kết quả về', '#c9ccd6', [], { fs: 16 })]
    }),
    wait: () => ({
      vb: [400, 240], T: 6.5, ts: 5.0, els: [
        L(15, 105, 133, 105), L(267, 105, 385, 105), R(140, 160, 120, 10, '#ffffff22', { fill: '#ffffff12' }),
        N(200, 105, 'Wait', C.vang, { gc: C.vang, keys: [[0, , , , , 0], [1.6, , , , , 1], [4.0, , , , , 1], [4.3, , , , , 0]] }),
        B(140, 160, 120, 10, C.vang, [[0, , , 1, 0], [1.7, , , 1, 0], [4.0, , , 1, 1], [6.1, , , 1, 1], [6.4, , , 0, 1]]),
        T('xam', 'item', [[0, 55, 105, 0], [0.3, 55, 105, 1], [1.5, 120, 105, 1], [1.8, 140, 105, 0], [4.0, 140, 105, 0], [4.2, 270, 105, 0], [4.4, 275, 105, 1], [5.4, 335, 105, 1], [6.1, 335, 105, 1], [6.4, 335, 105, 0]], { w: 66 }),
        X(200, 195, 'đợi 5 giây rồi mới đi tiếp', '#c9ccd6', [], { fs: 17 })]
    }),
    if: () => ({
      vb: [400, 240], T: 6.5, ts: 5.6, els: [
        L(15, 120, 133, 120), L(240, 105, 305, 62, { c: C.xanh }), L(240, 135, 305, 180, { c: C.do }),
        N(185, 120, 'IF', C.cam, { w: 100, keys: [[0, , , , , 0], [1.3, , , , , 0], [1.7, , , , , 1], [2.3, , , , , 0], [3.9, , , , , 0], [4.2, , , , , 1], [4.8, , , , , 0]] }),
        X(262, 62, 'true', C.xanh, [], { fs: 16 }), X(262, 190, 'false', C.do, [], { fs: 16 }),
        T(C.xanh, 'đơn 2tr', path(0, [[0, 40, 120, 0], [0.2, 40, 120, 1], [1.3, 110, 120, 1], [1.7, 185, 120, 1], [2.9, 345, 55, 1], [5.9, 345, 55, 1], [6.3, 345, 55, 0]]), { w: 86 }),
        T(C.xam, 'đơn 90k', path(0, [[0, 40, 120, 0], [3.0, 40, 120, 0], [3.2, 40, 120, 1], [3.9, 110, 120, 1], [4.2, 185, 120, 1], [5.2, 345, 185, 1], [5.9, 345, 185, 1], [6.3, 345, 185, 0]]), { w: 86 })]
    }),
    switch: () => ({
      vb: [400, 240], T: 7, ts: 6.0, els: [
        L(15, 120, 90, 120), L(215, 112, 295, 48), L(215, 120, 295, 120), L(215, 128, 295, 192),
        N(150, 120, 'Switch', C.cam, { w: 120, keys: [[0, , , , , 0], [0.9, , , , , 0], [1.2, , , , , 1], [1.6, , , , , 0], [2.5, , , , , 0], [2.8, , , , , 1], [3.2, , , , , 0], [4.1, , , , , 0], [4.4, , , , , 1], [4.8, , , , , 0]] }),
        T(C.vang, 'chờ CK', path(0, [[0, 30, 120, 0], [0.1, 30, 120, 1], [0.9, 60, 120, 1], [1.2, 150, 120, 1], [2.1, 335, 48, 1], [6.3, 335, 48, 1], [6.7, 335, 48, 0]]), { w: 82 }),
        T(C.xanh, 'đã giao', path(0, [[0, 30, 120, 0], [1.9, 30, 120, 0], [2.0, 30, 120, 1], [2.5, 60, 120, 1], [2.8, 150, 120, 1], [3.7, 335, 120, 1], [6.3, 335, 120, 1], [6.7, 335, 120, 0]]), { w: 82 }),
        T(C.do, 'hủy', path(0, [[0, 30, 120, 0], [3.5, 30, 120, 0], [3.6, 30, 120, 1], [4.1, 60, 120, 1], [4.4, 150, 120, 1], [5.3, 335, 192, 1], [6.3, 335, 192, 1], [6.7, 335, 192, 0]]), { w: 82 })]
    }),
    loop: () => {
      const els = [N(110, 70, 'Loop Over Items', C.cam, { w: 170, h: 52, fs: 16, keys: [[0, , , , , 0]] }), N(300, 70, 'Gửi tin', C.lam, { w: 110, h: 52, gc: C.lam, keys: [] }),
        L(195, 70, 243, 70), L(300, 98, 300, 150, { d: '5 5' }), L(300, 152, 125, 152, { d: '5 5' }), L(110, 152, 110, 100, { d: '5 5' }),
        X(200, 205, 'mỗi lần 1 item, xong hết mới ra nhánh Done', '#c9ccd6', [], { fs: 16 })];
      const sends = [], loops = [];
      ['A', 'B', 'C'].forEach((l, i) => {
        const t0 = i * 2.1, col = [C.xanh, C.vang, C.lam][i];
        els.push(T(col, l, [[0, 30, 70, 0], [t0, 30, 70, 0], [t0 + 0.2, 30, 70, 1], [t0 + 0.7, 110, 70, 1], [t0 + 1.2, 300, 70, 1], [t0 + 1.5, 300, 152, 1], [t0 + 1.9, 110, 152, 1], [t0 + 2.0, 110, 152, 0], [8, 110, 152, 0]], { w: 40 }));
        sends.push([t0 + 1.1, , , , , 0], [t0 + 1.3, , , , , 1], [t0 + 1.7, , , , , 0]);
      });
      els[1].keys = [[0, , , , , 0], ...sends];
      els.push(T(C.xanh, 'Done', [[0, 330, 190, 0], [6.5, 330, 190, 0], [6.8, 330, 190, 1], [7.7, 330, 190, 1], [8, 330, 190, 0]], { w: 70 }));
      return { vb: [400, 240], T: 8, ts: 7.2, els };
    },
    tach: () => motNhieu('Split Out', C.cam, '3 món', ['món 1', 'món 2', 'món 3'], C.xanh),
    gom: () => nhieuMot('Aggregate', C.cam, ['A', 'B', 'C'], '[A, B, C]', C.xanh),
    tong: () => nhieuMot('Summarize', C.cam, ['500k', '300k', '200k'], 'tổng 1tr', C.tim),
    sheets: () => {
      const els = [L(15, 100, 63, 100), L(195, 100, 255, 100), R(262, 40, 122, 150, C.xanh), X(323, 62, 'Sheet', C.xanh, [], { fs: 15 }),
        N(130, 100, 'Google Sheets', C.xanh, { w: 132, h: 56, fs: 16, gc: C.xanh, keys: [] })];
      const g = [];
      [0, 1, 2].forEach(i => {
        const t0 = i * 1.8, y = 92 + i * 34;
        els.push(T(C.cam, 'item', [[0, 30, 100, 0], [t0, 30, 100, 0], [t0 + 0.2, 30, 100, 1], [t0 + 0.9, 78, 100, 1], [t0 + 1.1, 130, 100, 0.2], [t0 + 1.3, 205, 100, 1], [t0 + 2.0, 323, y, 1], [7, 323, y, 1], [7.4, 323, y, 0]], { w: 90, h: 28 }));
        g.push([t0 + 0.8, , , , , 0], [t0 + 1.1, , , , , 1], [t0 + 1.6, , , , , 0]);
      });
      els[4].keys = [[0, , , , , 0], ...g];
      els.push(X(130, 168, 'thêm / cập nhật dòng', '#c9ccd6', [], { fs: 16 }));
      return { vb: [400, 240], T: 7.6, ts: 6.8, els };
    },
    gui_tin: () => {
      const els = [R(262, 22, 120, 196, '#ffffff55'), X(322, 40, 'Người nhận', '#9aa1b5', [], { fs: 14 })];
      const rows = [['Telegram', C.tg, 'tin nhắn', 78], ['Gmail', '#ea4335', 'thư', 130], ['Discord', '#5865f2', 'kênh chat', 182]];
      rows.forEach(([n, c, r, y], i) => {
        const t0 = i * 1.9;
        els.push(L(12, y, 62, y), L(188, y, 258, y));
        els.push(N(125, y, n, c, { w: 118, h: 44, fs: 17, gc: c, keys: [[0, , , , , 0], [t0 + 0.8, , , , , 0], [t0 + 1.1, , , , , 1], [t0 + 1.6, , , , , 0]] }));
        els.push(T('xam', 'item', [[0, 30, y, 0], [t0, 30, y, 0], [t0 + 0.2, 30, y, 1], [t0 + 0.8, 55, y, 1], [t0 + 1.0, 62, y, 0], [8, 62, y, 0]], { w: 52, h: 28 }));
        els.push(T(c, r, [[0, 322, y, 0], [t0 + 1.5, 322, y, 0], [t0 + 1.8, 322, y, 1], [7.2, 322, y, 1], [7.6, 322, y, 0]], { w: 100, h: 32, fs: 16 }));
      });
      return { vb: [400, 240], T: 8, ts: 6.8, els };
    },
    http: () => ({
      vb: [400, 240], T: 7, ts: 5.6, els: [
        L(15, 105, 53, 105), L(197, 105, 275, 105, { d: '4 5' }), R(280, 66, 100, 80, C.tim), X(330, 105, 'API', C.tim, [], { fs: 22, b: true }),
        N(125, 105, 'HTTP Request', C.tim, { w: 140, fs: 17, gc: C.tim, keys: [[0, , , , , 0], [0.9, , , , , 0], [1.2, , , , , 1], [1.7, , , , , 0], [4.0, , , , , 0], [4.3, , , , , 1], [4.8, , , , , 0]] }),
        T('xam', 'item', [[0, 28, 105, 0], [0.2, 28, 105, 1], [0.9, 62, 105, 1], [1.2, 75, 105, 0], [7, 75, 105, 0]], { w: 62 }),
        T(C.cam, 'GET', [[0, 200, 85, 0], [1.6, 200, 85, 0], [1.8, 210, 85, 1], [2.6, 300, 85, 1], [2.9, 320, 85, 0], [7, 320, 85, 0]], { w: 54 }),
        T(C.xanh, '{ json }', [[0, 300, 128, 0], [3.0, 300, 128, 0], [3.2, 300, 128, 1], [4.1, 215, 128, 1], [4.3, 200, 128, 0], [7, 200, 128, 0]], { w: 90 }),
        T(C.xanh, 'dữ liệu', [[0, 125, 135, 0], [4.4, 125, 135, 0], [4.7, 125, 140, 1], [5.4, 125, 190, 1], [6.5, 125, 190, 1], [6.9, 125, 190, 0]], { w: 84 })]
    }),
    chain: () => ({
      vb: [400, 240], T: 7, ts: 5.8, els: [
        L(15, 80, 53, 80), L(215, 80, 255, 80), L(150, 110, 150, 150, { d: '5 5' }),
        N(135, 80, 'Basic LLM Chain', C.tim, { w: 160, fs: 16, gc: C.tim, keys: [[0, , , , , 0], [1.0, , , , , 1], [4.2, , , , , 1], [4.6, , , , , 0]] }),
        N(150, 180, 'Gemini', C.lam, { w: 100, h: 50, gc: C.lam, keys: [[0, , , , , 0], [1.7, , , , , 0], [2.0, , , , , 1], [3.2, , , , , 0]] }),
        T('xam', 'prompt', [[0, 30, 80, 0], [0.2, 30, 80, 1], [1.0, 65, 80, 1], [1.2, 80, 80, 0], [7, 80, 80, 0]], { w: 76 }),
        T(C.cam, 'hỏi', [[0, 150, 105, 0], [1.4, 150, 105, 0], [1.6, 150, 112, 1], [2.1, 150, 155, 1], [2.3, 150, 155, 0], [7, 150, 155, 0]], { w: 48 }),
        T(C.xanh, 'đáp', [[0, 150, 155, 0], [2.9, 150, 155, 0], [3.1, 150, 155, 1], [3.7, 150, 112, 1], [3.9, 150, 105, 0], [7, 150, 105, 0]], { w: 48 }),
        T(C.xanh, '{ JSON }', [[0, 240, 80, 0], [4.4, 240, 80, 0], [4.7, 245, 80, 1], [5.6, 335, 80, 1], [6.5, 335, 80, 1], [6.9, 335, 80, 0]], { w: 92 }),
        X(200, 22, 'một lượt hỏi, một lượt đáp', '#c9ccd6', [], { fs: 15 })]
    }),
    agent: () => {
      const els = [L(15, 120, 50, 120), L(170, 105, 262, 55, { d: '5 5' }), L(170, 135, 262, 185, { d: '5 5' }),
        N(115, 120, 'AI Agent', C.tim, { w: 110, gc: C.tim, keys: [[0, , , , , 0], [0.8, , , , , 1], [6.2, , , , , 1], [6.6, , , , , 0]] }),
        N(325, 50, 'Tra đơn', C.xanh, { w: 100, h: 46, fs: 16, gc: C.xanh, keys: [[0, , , , , 0], [1.8, , , , , 0], [2.0, , , , , 1], [2.8, , , , , 0]] }),
        N(325, 190, 'Nhớ chat', C.xanh, { w: 100, h: 46, fs: 16, gc: C.xanh, keys: [[0, , , , , 0], [3.8, , , , , 0], [4.0, , , , , 1], [4.8, , , , , 0]] }),
        T('xam', 'câu hỏi', [[0, 25, 120, 0], [0.2, 25, 120, 1], [0.8, 50, 120, 1], [1.0, 60, 120, 0], [8, 60, 120, 0]], { w: 76 }),
        T(C.cam, 'gọi', [[0, 175, 100, 0], [1.4, 175, 100, 0], [1.5, 185, 95, 1], [2.1, 270, 55, 1], [2.3, 270, 55, 0], [8, 270, 55, 0]], { w: 46 }),
        T(C.xanh, 'kết quả', [[0, 270, 62, 0], [2.7, 270, 62, 0], [2.8, 265, 62, 1], [3.4, 185, 100, 1], [3.5, 185, 100, 0], [8, 185, 100, 0]], { w: 76 }),
        T(C.cam, 'gọi', [[0, 175, 140, 0], [3.4, 175, 140, 0], [3.5, 185, 145, 1], [4.1, 270, 185, 1], [4.3, 270, 185, 0], [8, 270, 185, 0]], { w: 46 }),
        T(C.xanh, 'kết quả', [[0, 270, 182, 0], [4.7, 270, 182, 0], [4.8, 265, 182, 1], [5.4, 185, 140, 1], [5.5, 185, 140, 0], [8, 185, 140, 0]], { w: 76 }),
        T(C.xanh, 'trả lời', [[0, 115, 160, 0], [6.0, 115, 160, 0], [6.3, 115, 165, 1], [7.2, 115, 205, 1], [7.5, 115, 205, 1], [7.9, 115, 205, 0]], { w: 76 }),
        X(200, 22, 'tự chọn công cụ, lặp đến khi xong', '#c9ccd6', [], { fs: 15 })];
      return { vb: [400, 240], T: 8, ts: 7.2, els };
    },
    phukien: () => {
      const els = [], sat = [['Model', 70, 50, C.lam, 0.6], ['Memory', 330, 50, C.xanh, 2.2], ['Tool', 70, 190, C.cam, 3.8], ['Parser', 330, 190, C.tim, 5.4]];
      sat.forEach(([n, x, y, c, t0]) => {
        els.push(L(200, 120, x, y, { d: '5 5' }));
      });
      els.push(N(200, 120, 'AI Agent', C.tim, { w: 120, gc: C.tim, keys: [[0, , , , , 1]] }));
      sat.forEach(([n, x, y, c, t0]) => {
        els.push(N(x, y, n, c, { w: 104, h: 46, fs: 17, gc: c, keys: [[0, , , , , 0], [t0 + 0.5, , , , , 0], [t0 + 0.8, , , , , 1], [t0 + 1.4, , , , , 0]] }));
        els.push(T(c, '•', [[0, 200, 120, 0], [t0, 200, 120, 0], [t0 + 0.1, 200, 120, 1], [t0 + 0.7, x, y, 1], [t0 + 0.8, x, y, 0], [8, x, y, 0]], { w: 26 }));
      });
      return { vb: [400, 240], T: 7.2, ts: 6.8, els: els.map(e => e) };
    },

    /* ----- phần nâng cao ----- */
    webhook_auth: () => ({
      vb: [880, 300], T: 8, ts: 6.9, els: [
        L(135, 70, 330, 140, { c: '#ffffff25' }), L(135, 230, 330, 160, { c: '#ffffff25' }), L(560, 150, 700, 150),
        N(75, 70, 'Người lạ', C.do, { w: 130, h: 52, fs: 18, gc: C.do }), N(75, 230, 'App của bạn', C.xanh, { w: 140, h: 52, fs: 18, gc: C.xanh }),
        N(450, 150, 'Webhook', C.cam, { w: 220, h: 84, fs: 22, gc: C.do, gc2: C.xanh, sub: 'Header Auth', keys: [[0, , , , , 0, 0], [2.0, , , , , 0, 0], [2.3, , , , , 1, 0], [3.4, , , , , 0, 0], [4.8, , , , , 0, 0], [5.1, , , , , 0, 1], [6.2, , , , , 0, 0]] }),
        N(780, 150, 'Chạy flow', C.xam, { w: 150, h: 60, fs: 18, gc: C.xanh, keys: [[0, , , , , 0], [5.6, , , , , 0], [5.9, , , , , 1], [7.4, , , , , 0]] }),
        T(C.do, 'POST (không khóa)', [[0, 75, 120, 0], [0.2, 75, 120, 1], [0.3, 75, 120, 1], [2.1, 300, 125, 1], [2.5, 330, 130, 1], [3.3, 300, 130, 1], [3.7, 200, 110, 0], [8, 200, 110, 0]], { w: 200 }),
        T(C.xanh, 'POST + khóa bí mật', [[0, 75, 180, 0], [4.0, 75, 180, 0], [4.2, 75, 235, 1], [5.2, 300, 165, 1], [5.6, 440, 150, 1], [6.1, 640, 150, 1], [6.3, 640, 150, 0], [8, 640, 150, 0]], { w: 215 }),
        T(C.do, '401/403 · từ chối', [[0, 330, 235, 0], [3.0, 330, 235, 0], [3.2, 330, 235, 1], [4.6, 330, 235, 1], [4.9, 330, 235, 0], [8, 330, 235, 0]], { w: 190 }),
        T(C.xanh, 'xác thực đúng', [[0, 450, 235, 0], [5.4, 450, 235, 0], [5.7, 450, 235, 1], [7.4, 450, 235, 1], [7.8, 450, 235, 0]], { w: 150 })]
    }),
    phantrang: () => {
      const els = [N(110, 150, 'HTTP Request', C.tim, { w: 170, h: 60, fs: 18, gc: C.tim, keys: [] }), R(520, 40, 320, 220, '#ffffff30'), X(680, 66, 'API (nhiều trang)', '#9aa1b5', [], { fs: 17 })];
      const g = [];
      [0, 1, 2].forEach(i => {
        const t0 = i * 2.0, y = 105 + i * 55;
        els.push(L(200, 150, 520, y, { d: '5 5', c: '#ffffff25' }));
        els.push(T(C.cam, 'trang ' + (i + 1), [[0, 650, y, 0.25], [8, 650, y, 0.25]], { w: 110, h: 34 }));
        els.push(T(C.xanh, '100 dòng', [[0, 650, y, 0], [t0 + 0.5, 650, y, 0], [t0 + 0.6, 650, y, 1], [t0 + 1.5, 270, 150, 1], [t0 + 1.7, 210, 150, 0], [8, 210, 150, 0]], { w: 112 }));
        g.push([t0 + 1.5, , , , , 0], [t0 + 1.7, , , , , 1], [t0 + 2.0, , , , , 0]);
      });
      els[0].keys = [[0, , , , , 0], ...g];
      [['100', 2.0], ['200', 4.0], ['300 dòng', 6.0]].forEach(([s, t0], i, a) => els.push(X(110, 235, s, C.xanh, [[0, , , 0], [t0, , , 0], [t0 + 0.2, , , 1], [(a[i + 1] ? a[i + 1][1] : 8) - 0.1, , , 1], [(a[i + 1] ? a[i + 1][1] : 8), , , i === 2 ? 1 : 0]], { fs: 24, b: true })));
      return { vb: [880, 300], T: 8.5, ts: 7.8, els };
    },

    /* ----- Buổi 6: lỗi, lịch ----- */
    chet_am_tham: () => {
      const els = [], ng = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
      ng.forEach((d, i) => {
        const x = 70 + i * 120, hong = i >= 2, t0 = 0.3 + i * 0.5;
        els.push(T(hong ? C.do : C.xanh, d, [[0, x, 100, 0], [t0, x, 100, 0], [t0 + 0.2, x, 100, 1], [8, x, 100, 1]], { w: 84, h: 56, fs: 22 }));
        if (hong) els.push(T(C.do, d, [[0, x, 100, 0], [t0 + 0.2, x, 100, 0], [t0 + 0.6, x, 100, 1], [8, x, 100, 1]], { w: 84, h: 56, fs: 22 }));
        els.push(X(x, 162, hong ? 'lỗi' : 'ổn', hong ? C.do : C.xanh, [[0, , , 0], [t0 + 0.5, , , 0], [t0 + 0.8, , , 1], [8, , , 1]], { fs: 18 }));
      });
      els.push(X(440, 232, 'Từ thứ Tư flow đã lỗi mà không ai báo.', '#ffc9c7', [[0, , , 0], [4.6, , , 0], [5.0, , , 1], [8, , , 1]], { fs: 24 }));
      els.push(X(440, 266, 'Đến thứ Bảy khách mới hỏi: "bài đăng đâu rồi?"', '#ffc9c7', [[0, , , 0], [5.6, , , 0], [6.0, , , 1], [8, , , 1]], { fs: 24 }));
      return { vb: [880, 290], T: 9, ts: 8, els };
    },
    retry: () => ({
      vb: [400, 240], T: 8, ts: 6.8, els: [
        L(15, 100, 133, 100), L(267, 100, 385, 100),
        N(200, 100, 'Gửi Telegram', C.tg, { w: 140, fs: 17, gc: C.do, gc2: C.xanh, keys: [[0, , , , , 0, 0], [1.2, , , , , 1, 0], [1.9, , , , , 0, 0], [3.1, , , , , 1, 0], [3.8, , , , , 0, 0], [5.0, , , , , 0, 1], [6.5, , , , , 0, 0]] }),
        T('xam', 'item', [[0, 55, 100, 0], [0.3, 55, 100, 1], [1.1, 125, 100, 1], [1.4, 135, 100, 0], [5.0, 135, 100, 0], [5.2, 275, 100, 0], [5.3, 280, 100, 1], [6.0, 335, 100, 1], [7.5, 335, 100, 1], [7.8, 335, 100, 0]], { w: 66 }),
        T(C.do, 'lần 1 ✗', [[0, 80, 175, 0], [1.9, 80, 175, 0], [2.2, 80, 175, 1], [7.5, 80, 175, 1], [7.8, 80, 175, 0]], { w: 100 }),
        T(C.do, 'lần 2 ✗', [[0, 200, 175, 0], [3.8, 200, 175, 0], [4.1, 200, 175, 1], [7.5, 200, 175, 1], [7.8, 200, 175, 0]], { w: 100 }),
        T(C.xanh, 'lần 3 ✓', [[0, 320, 175, 0], [5.3, 320, 175, 0], [5.6, 320, 175, 1], [7.5, 320, 175, 1], [7.8, 320, 175, 0]], { w: 100 }),
        X(200, 220, 'chờ vài giây giữa các lần thử', '#9aa1b5', [], { fs: 15 })]
    }),
    on_dung: () => onError('dung'),
    on_tiep: () => onError('tiep'),
    on_rieng: () => onError('rieng'),
    error_wf: () => ({
      vb: [880, 300], T: 9, ts: 8.0, els: [
        R(20, 14, 380, 110, '#ffffff35', { dash: '8 6' }), X(60, 36, '06_DangBai', '#9aa1b5', [], { a: 'start', fs: 17 }),
        R(20, 160, 840, 128, '#ffffff35', { dash: '8 6' }), X(60, 182, '99_BaoLoi', '#9aa1b5', [], { a: 'start', fs: 17 }),
        L(165, 80, 215, 80), L(150, 225, 235, 225), L(395, 225, 495, 225),
        N(100, 80, 'Soạn bài', C.xam, { w: 120, h: 50 }),
        N(290, 80, 'Đăng bài', C.lam, { w: 130, h: 50, gc: C.do, keys: [[0, , , , , 0], [1.4, , , , , 0], [1.7, , , , , 1], [8.2, , , , , 1], [8.6, , , , , 0]] }),
        N(100, 230, 'Error Trigger', C.do, { w: 150, h: 54, fs: 17, gc: C.do, keys: [[0, , , , , 0], [2.6, , , , , 0], [2.9, , , , , 1], [3.6, , , , , 0]] }),
        N(315, 230, 'Telegram', C.tg, { w: 130, h: 54, gc: C.tg, keys: [[0, , , , , 0], [4.1, , , , , 0], [4.4, , , , , 1], [5.0, , , , , 0]] }),
        T(C.xam, 'bài', [[0, 40, 80, 0], [0.1, 40, 80, 1], [1.2, 150, 80, 1], [1.5, 205, 80, 0], [9, 205, 80, 0]], { w: 52 }),
        T(C.do, 'lỗi!', [[0, 290, 80, 0], [1.9, 290, 80, 0], [2.0, 290, 85, 1], [2.9, 150, 215, 1], [3.1, 105, 230, 0], [9, 105, 230, 0]], { w: 60 }),
        T(C.do, 'tên workflow + node lỗi', [[0, 190, 215, 0], [3.5, 190, 215, 0], [3.7, 190, 215, 1], [4.3, 260, 225, 1], [4.4, 315, 225, 0], [9, 315, 225, 0]], { w: 230 }),
        R(560, 190, 270, 80, C.tg), X(695, 208, 'Telegram của bạn', '#9aa1b5', [], { fs: 15 }),
        T(C.tg, 'Lỗi 06_DangBai · Đăng bài', [[0, 695, 245, 0], [4.9, 695, 245, 0], [5.2, 695, 245, 1], [8.4, 695, 245, 1], [8.8, 695, 245, 0]], { w: 255, fs: 15 })]
    }),
    lich: () => ({
      vb: [400, 240], T: 7, ts: 6.0, els: [
        L(200, 110, 268, 110),
        R(55, 35, 130, 130, '#ffffff40', { rx: 65 }), X(120, 68, '12', '#9aa1b5', [], { fs: 15 }), X(120, 150, '6', '#9aa1b5', [], { fs: 15 }), X(76, 105, '9', '#9aa1b5', [], { fs: 15 }), X(164, 105, '3', '#9aa1b5', [], { fs: 15 }),
        A(120, 100, 40, C.cam, [[0, , , 1, 0], [4.0, , , 1, 270], [7, , , 1, 270]]),
        N(330, 110, 'Schedule', C.cam, { w: 110, h: 54, fs: 17, gc: C.cam, keys: [[0, , , , , 0], [4.0, , , , , 0], [4.2, , , , , 1], [5.2, , , , , 0]] }),
        T(C.cam, 'item', [[0, 330, 160, 0], [4.4, 330, 160, 0], [4.6, 330, 165, 1], [5.4, 330, 205, 1], [6.6, 330, 205, 1], [6.9, 330, 205, 0]], { w: 62 }),
        X(120, 205, '9 giờ sáng mỗi ngày', C.cam, [], { fs: 17 }), X(120, 228, '0 0 9 * * *', '#9aa1b5', [], { fs: 16 })]
    }),
    mot_lan: () => ({
      vb: [880, 300], T: 8, ts: 7.0, els: [
        X(20, 28, 'Không kiểm tra', C.do, [], { a: 'start', fs: 19, b: true }), X(20, 168, 'Có kiểm tra "đã đăng chưa?"', C.xanh, [], { a: 'start', fs: 19, b: true }),
        L(125, 80, 295, 80), L(445, 80, 560, 80), L(125, 225, 235, 225), L(365, 225, 560, 225),
        N(370, 80, 'Đăng bài', C.lam, { w: 150, h: 54, gc: C.lam, keys: [[0, , , , , 0], [1.0, , , , , 1], [1.4, , , , , 0], [2.2, , , , , 1], [2.6, , , , , 0]] }),
        N(300, 225, 'Đã đăng chưa?', C.cam, { w: 170, h: 54, fs: 17, gc: C.cam, keys: [[0, , , , , 0], [4.0, , , , , 1], [4.4, , , , , 0], [5.4, , , , , 1], [5.8, , , , , 0]] }),
        T(C.xam, 'bài 1', [[0, 60, 80, 0], [0.1, 60, 80, 1], [0.9, 110, 80, 1], [1.2, 150, 80, 0], [8, 150, 80, 0]], { w: 70 }),
        T(C.xam, 'bài 1', [[0, 60, 80, 0], [1.6, 60, 80, 0], [1.7, 60, 80, 1], [2.1, 110, 80, 1], [2.4, 150, 80, 0], [8, 150, 80, 0]], { w: 70 }),
        T(C.do, 'đăng lần 1', [[0, 620, 62, 0], [1.4, 620, 62, 0], [1.7, 620, 62, 1], [7.5, 620, 62, 1], [7.8, 620, 62, 0]], { w: 130 }),
        T(C.do, 'đăng LẦN 2 ✗', [[0, 620, 104, 0], [2.6, 620, 104, 0], [2.9, 620, 104, 1], [7.5, 620, 104, 1], [7.8, 620, 104, 0]], { w: 150 }),
        T(C.xam, 'bài 1', [[0, 60, 225, 0], [3.0, 60, 225, 0], [3.1, 60, 225, 1], [3.8, 110, 225, 1], [4.0, 150, 225, 0], [8, 150, 225, 0]], { w: 70 }),
        T(C.xanh, 'đăng 1 lần', [[0, 620, 225, 0], [4.8, 620, 225, 0], [5.1, 620, 225, 1], [7.5, 620, 225, 1], [7.8, 620, 225, 0]], { w: 130 }),
        T(C.xam, 'bài 1', [[0, 60, 225, 0], [4.8, 60, 225, 0], [4.9, 60, 225, 1], [5.4, 110, 225, 1], [5.6, 150, 225, 0], [8, 150, 225, 0]], { w: 70 }),
        T(C.do, 'chặn: đã đăng', [[0, 300, 268, 0], [5.8, 300, 268, 0], [6.1, 300, 268, 1], [7.5, 300, 268, 1], [7.8, 300, 268, 0]], { w: 150 })]
    })
  };

  /* ---------- chạy ---------- */
  const val = (keys, i, t, def) => {
    let p = null, q = null;
    for (const k of keys) { if (k[i] === undefined) continue; if (k[0] <= t) p = k; else { q = k; break; } }
    if (!p) return q ? q[i] : def;
    if (!q) return p[i];
    return p[i] + (q[i] - p[i]) * ((t - p[0]) / (q[0] - p[0]));
  };
  const demos = [];
  function build(host) {
    const sc = SC[host.dataset.nd]; if (!sc) return;
    const d = sc(), [vw, vh] = d.vb;
    host.style.aspectRatio = vw + '/' + vh;
    const svg = mk('svg', { viewBox: `0 0 ${vw} ${vh}`, width: '100%', height: '100%' }, host);
    const defs = mk('defs', {}, svg);
    const mkr = mk('marker', { id: 'ar' + demos.length, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs);
    mk('path', { d: 'M0 0L10 5L0 10z', fill: '#ffffff66' }, mkr);
    const items = d.els.map(e => {
      const g = mk('g', {}, svg); e.g = g;
      if (e.k === 'l') { mk('line', { x1: e.x1, y1: e.y1, x2: e.x2, y2: e.y2, stroke: e.c, 'stroke-width': 3, 'stroke-dasharray': e.d || '', 'marker-end': e.arrow ? `url(#ar${demos.length})` : '' }, g); }
      else if (e.k === 'r') { mk('rect', { x: e.x, y: e.y, width: e.w, height: e.h, rx: e.rx ?? 14, fill: e.fill || 'none', stroke: e.c, 'stroke-width': 2.5, 'stroke-dasharray': e.dash || '' }, g); }
      else if (e.k === 'x') { const t = mk('text', { x: 0, y: 0, fill: e.c, 'font-size': e.fs, 'text-anchor': e.a, 'font-weight': e.b ? 800 : 600, 'dominant-baseline': 'middle', 'font-family': 'BVP,system-ui,sans-serif' }, g); t.textContent = e.t; }
      else if (e.k === 'n') {
        e.gb = mk('rect', { x: -e.w / 2 - 5, y: -e.h / 2 - 5, width: e.w + 10, height: e.h + 10, rx: 16, fill: 'none', stroke: e.gc2, 'stroke-width': 6, opacity: 0 }, g);
        e.ga = mk('rect', { x: -e.w / 2 - 5, y: -e.h / 2 - 5, width: e.w + 10, height: e.h + 10, rx: 16, fill: 'none', stroke: e.gc, 'stroke-width': 6, opacity: 0 }, g);
        mk('rect', { x: -e.w / 2, y: -e.h / 2, width: e.w, height: e.h, rx: 12, fill: '#2a2c37', stroke: e.c, 'stroke-width': 3.5 }, g);
        const t = mk('text', { x: 0, y: e.sub ? -6 : 0, fill: '#eceef4', 'font-size': e.fs, 'font-weight': 800, 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-family': 'BVP,system-ui,sans-serif' }, g); t.textContent = e.t;
        if (e.sub) { const s = mk('text', { x: 0, y: 19, fill: '#c9ccd6', 'font-size': 16, 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-family': 'BVP,system-ui,sans-serif' }, g); s.textContent = e.sub; }
      }
      else if (e.k === 't') {
        mk('rect', { x: -e.w / 2, y: -e.h / 2, width: e.w, height: e.h, rx: 9, fill: '#232530', stroke: e.c, 'stroke-width': 2.5 }, g);
        mk('rect', { x: -e.w / 2, y: -e.h / 2, width: e.w, height: e.h, rx: 9, fill: e.c, opacity: .22 }, g);
        const t = mk('text', { x: 0, y: 1, fill: '#fff', 'font-size': e.fs, 'font-weight': 700, 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-family': 'BVP,system-ui,sans-serif' }, g); t.textContent = e.t;
      }
      else if (e.k === 'b') { mk('rect', { x: 0, y: 0, width: e.w, height: e.h, rx: 5, fill: e.c }, g); }
      else if (e.k === 'a') { mk('line', { x1: 0, y1: 0, x2: 0, y2: -e.len, stroke: e.c, 'stroke-width': 5, 'stroke-linecap': 'round' }, g); mk('circle', { r: 6, fill: e.c }, g); }
      return e;
    });
    const demo = { host, d, items, t0: 0, act: false };
    demos.push(demo);
    return demo;
  }
  function draw(demo, t) {
    for (const e of demo.items) {
      const kk = e.keys || [];
      if (e.k === 'l' || e.k === 'r') continue;
      const x = val(kk, 1, t, e.x ?? 0), y = val(kk, 2, t, e.y ?? 0), o = val(kk, 3, t, 1);
      const s = val(kk, 4, t, e.k === 'a' ? 0 : 1);
      if (e.k === 'n') {
        e.ga.setAttribute('opacity', val(kk, 5, t, 0)); e.gb.setAttribute('opacity', val(kk, 6, t, 0));
        e.g.setAttribute('transform', `translate(${e.x} ${e.y})`);
      } else if (e.k === 'b') { e.g.setAttribute('transform', `translate(${e.x} ${e.y}) scale(${s} 1)`); e.g.setAttribute('opacity', o); }
      else if (e.k === 'a') { e.g.setAttribute('transform', `translate(${e.x} ${e.y}) rotate(${s})`); }
      else { e.g.setAttribute('transform', `translate(${x} ${y}) scale(${e.k === 't' ? s : 1})`); e.g.setAttribute('opacity', o); }
    }
  }
  const still = () => /[?&](still|pdf)\b/.test(location.search);
  function init() {
    document.querySelectorAll('.nd').forEach(build);
    if (still()) { demos.forEach(d => draw(d, d.d.ts)); return; }
    const tick = now => {
      for (const d of demos) {
        const slide = d.host.closest('.slide');
        const card = d.host.closest('[data-s]');
        const act = slide && slide.classList.contains('cur') && (!card || card.classList.contains('on'));
        if (act && !d.act) d.t0 = now;
        d.act = act;
        if (act) draw(d, ((now - d.t0) / 1000) % d.d.T);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
