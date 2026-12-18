/* Hoạt hình riêng của Buổi 3 Python LV1 (list, set, dict, for, while). Khung dùng chung: _chung/slide_engine/hoat_hinh.js
   Mỗi hoạt hình vẽ luôn ô code bên trái, vạch vàng chỉ dòng đang chạy. Code trong đây phải trùng ô tương ứng của notebook. */
HOAT_HINH(({ tao, g, chu, hop, dat, VANG, XANH, DO, LUC }) => {
  const MONO = 'Consolas,ui-monospace,monospace';
  const CAM = '#e8890c';
  const MAU = { k: '#c586c0', f: '#dcdcaa', s: '#ce9178', n: '#b5cea8', c: '#6a9955', v: '#9cdcfe', o: '#d4d4d4' };
  const KW = new Set(['for', 'in', 'if', 'elif', 'else', 'while', 'break', 'continue', 'not', 'and', 'or', 'True', 'False', 'None', 'del', 'pass']);
  const FN = new Set(['print', 'len', 'sum', 'max', 'min', 'sorted', 'range', 'set', 'list', 'dict', 'int', 'float', 'str']);

  // tô màu một dòng Python thành các tspan
  function toMau(t, dong) {
    const re = /(#.*$)|(f?"[^"]*"|'[^']*')|(\d[\d_.]*)|([A-Za-z_\u00C0-\u1EF9][\w\u00C0-\u1EF9]*)|(\s+)|(.)/gu;
    let m;
    while ((m = re.exec(dong))) {
      const [x, c, s, n, w] = m;
      const loai = c ? 'c' : s ? 's' : n ? 'n' : w ? (KW.has(w) ? 'k' : FN.has(w) ? 'f' : 'v') : 'o';
      tao('tspan', { text: x, style: `fill:${MAU[loai]}` }, t);
    }
  }

  /* Ô code tối. Một dòng có thể là mảng các biến thể (chọn bằng chon). sang(i): vạch vàng; phu(i): vạch mờ thứ hai */
  function maCode(cha, x, y, w, dong, fs = 26) {
    const lh = Math.round(fs * 1.5), pad = 18, h = dong.length * lh + pad * 2;
    tao('rect', { x, y, width: w, height: h, rx: 14, style: 'fill:#1e1f26;stroke:none' }, cha);
    const vach2 = tao('rect', { x: x + 6, y: y + pad, width: w - 12, height: lh, rx: 6, style: 'fill:#ffffff12;stroke:#ffd43b77;stroke-width:2;stroke-dasharray:6 6;opacity:0' }, cha);
    const vach = tao('rect', { x: x + 6, y: y + pad, width: w - 12, height: lh, rx: 6, style: 'fill:#ffd43b30;stroke:#ffd43b;stroke-width:2;opacity:0' }, cha);
    const bt = dong.map((d, i) => (Array.isArray(d) ? d : [d]).map((s, k) => {
      const t = tao('text', { x: x + 22, y: y + pad + lh * i + lh * .72, 'font-size': fs, style: `font-family:${MONO};white-space:pre` }, cha);
      toMau(t, s);
      if (k) t.style.opacity = 0;
      return t;
    }));
    return {
      h, lh,
      sang(i, tre = 0) { dat(vach, { y: Math.max(i, 0) * lh, o: i < 0 ? 0 : 1, tre }); },
      phu(i, tre = 0) { dat(vach2, { y: Math.max(i, 0) * lh, o: i < 0 ? 0 : 1, tre }); },
      chon(i, k, tre = 0) { bt[i].forEach((t, j) => dat(t, { o: j === k ? 1 : 0, tre })); },
    };
  }

  /* Khung kết quả (như ô output). hien(n): hiện n dòng đầu */
  function ketQua(cha, x, y, w, dong, fs = 24, nhan = 'Kết quả') {
    const lh = Math.round(fs * 1.45);
    tao('rect', { x, y, width: w, height: dong.length * lh + 64, rx: 14, style: 'fill:#15161c;stroke:#ffffff22;stroke-width:2' }, cha);
    chu(cha, x + 20, y + 30, nhan.toUpperCase(), { 'text-anchor': 'start', 'font-size': 17, 'letter-spacing': 3, style: 'fill:#9aa1b5;font-weight:600' });
    const ts = dong.map((s, i) => {
      const t = chu(cha, x + 20, y + 52 + lh * i + lh * .7, s, { 'text-anchor': 'start', 'font-size': fs, style: `fill:#e6e6e6;font-family:${MONO};white-space:pre` });
      t.style.opacity = 0;
      return t;
    });
    return (n, tre = 0) => ts.forEach((t, i) => dat(t, { o: i < n ? 1 : 0, tre: i === n - 1 ? tre : 0 }));
  }

  // nhiều chữ cùng chỗ, hiện một cái theo trạng thái
  function nhieu(cha, x, y, ds, a = {}) {
    const ts = ds.map(s => {
      const t = Array.isArray(s) ? khoi(cha, x, y, s, a) : chu(cha, x, y, s, a);
      t.style.opacity = 0;
      return t;
    });
    return (k, tre = 0) => ts.forEach((t, i) => dat(t, { o: i === k ? 1 : 0, tre }));
  }
  // chữ nhiều dòng
  function khoi(cha, x, y, dong, a = {}) {
    const t = chu(cha, x, y, '', a);
    dong.forEach((d, i) => {
      const sp = tao('tspan', { x, dy: i ? '1.35em' : 0 }, t);
      sp.innerHTML = d;      // cho phép <tspan> tô màu trong chuỗi
    });
    return t;
  }

  /* Hộp có chữ, tâm ở (0,0), di chuyển bằng dat. vien: lớp tô sáng (bật bằng dat(n.vien,{o:1})) */
  function o(cha, w, h, t, { mau = 'var(--mo)', fs = 30, mono = false, nen = 'var(--the)', dam = 700 } = {}) {
    const n = g(cha);
    tao('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, style: `fill:${nen};stroke:${mau};stroke-width:3` }, n);
    n.vien = tao('rect', { x: -w / 2 - 4, y: -h / 2 - 4, width: w + 8, height: h + 8, rx: 14, style: `fill:#ffd43b38;stroke:${VANG};stroke-width:5;opacity:0` }, n);
    n.chu = chu(n, 0, fs * .36, t, { 'font-size': fs, style: `fill:var(--chu);font-weight:${dam};${mono ? 'font-family:' + MONO : ''}` });
    return n;
  }
  // tô hộp bằng màu (lớp phủ có thể bật tắt)
  function phu(n, w, h, mau) {
    return tao('rect', { x: -w / 2 - 4, y: -h / 2 - 4, width: w + 8, height: h + 8, rx: 14, style: `fill:${mau}30;stroke:${mau};stroke-width:5;opacity:0` }, n);
  }
  // mũi tên chỉ (tên biến + tam giác), tâm đáy ở (0,0)
  function chiTo(cha, ten, mau = '#d6338a') {
    const n = g(cha);
    chu(n, 0, -40, ten, { 'font-size': 30, style: `fill:${mau};font-weight:800;font-family:${MONO}` });
    tao('path', { d: 'M-14 -28 L14 -28 L0 -6 Z', style: `fill:${mau}` }, n);
    return n;
  }
  // bay tới (x,y) rồi mờ dần (mờ sau khi tới nơi)
  function bay(e, { x = 0, y = 0, s = 1, o = 1 }, tre = 0, treO = tre) {
    e.style.transition = `transform .8s cubic-bezier(.4,0,.2,1) ${tre}ms, opacity .35s ${treO}ms`;
    e.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    e.style.opacity = o;
  }
  const muiTen = (cha, d, a = {}) => tao('path', { d, style: 'fill:none;stroke:var(--mo);stroke-width:4;stroke-linecap:round;stroke-linejoin:round', 'marker-end': 'url(#mt-b3)', ...a }, cha);
  function dauMui(svg) {
    if (document.getElementById('mt-b3')) return;
    const defs = tao('defs', {}, svg);
    const m = tao('marker', { id: 'mt-b3', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
    tao('path', { d: 'M0 0 L10 5 L0 10 z', style: 'fill:var(--mo)' }, m);
  }
  const mo = (e, hien, tre = 0) => dat(e, { o: hien ? 1 : 0, tre });
  const CHU = (fs, them = '') => ({ 'font-size': fs, style: `fill:var(--chu);${them}` });
  const MOC = (fs, them = '') => ({ 'font-size': fs, style: `fill:var(--mo);${them}` });

  return {
    /* ===== Khởi động: xét duyệt vay, cây quyết định ===== */
    'vay'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 780, [
        ['tuoi = 25', 'tuoi = 16', 'tuoi = 40'],
        ['thu_nhap = 35      # triệu đồng/tháng', 'thu_nhap = 60      # triệu đồng/tháng', 'thu_nhap = 15      # triệu đồng/tháng'],
        'if tuoi >= 18:',
        '    if thu_nhap >= 50:',
        '        print("Duyệt vay 1 tỷ")',
        '    elif thu_nhap >= 30:',
        '        print("Duyệt vay 500 triệu")',
        '    elif thu_nhap >= 20:',
        '        print("Duyệt vay 200 triệu")',
        '    else:',
        '        print("Không duyệt vay")',
        'else:',
        '    print("Dưới 18 tuổi: không được vay")',
      ], 25);
      const kq = nhieu(svg, 20, C.h + 70, ['', 'In ra: Duyệt vay 500 triệu', 'In ra: Dưới 18 tuổi: không được vay', 'In ra: Không duyệt vay'],
        { 'text-anchor': 'start', 'font-size': 32, style: `fill:var(--chu);font-weight:800` });
      const hs = nhieu(svg, 20, C.h + 125, ['Bấm để thử 3 hồ sơ', 'Hồ sơ A: 25 tuổi, thu nhập 35 triệu', 'Hồ sơ B: 16 tuổi, thu nhập 60 triệu', 'Hồ sơ C: 40 tuổi, thu nhập 15 triệu'],
        { 'text-anchor': 'start', 'font-size': 27, style: 'fill:var(--mo)' });

      const AX = 1110, BX = 1560, W = 360, H = 84, YS = [50, 190, 330, 470, 620];
      const dk = ['tuoi >= 18 ?', 'thu_nhap >= 50 ?', 'thu_nhap >= 30 ?', 'thu_nhap >= 20 ?'];
      const kqN = [['Dưới 18: không vay', DO], ['Vay 1 tỷ', LUC], ['Vay 500 triệu', LUC], ['Vay 200 triệu', LUC]];
      const sang = {};   // tên → lớp tô sáng
      const nut = (ten, cx, cy, w, t, mau, nen) => {
        hop(svg, cx - w / 2, cy - H / 2, w, H, { style: `fill:${nen || 'var(--the)'};stroke:${mau};stroke-width:3` });
        chu(svg, cx, cy + 10, t, { 'font-size': 28, style: `fill:var(--chu);font-weight:700;${nen ? '' : 'font-family:' + MONO}` });
        sang[ten] = tao('rect', { x: cx - w / 2 - 6, y: cy - H / 2 - 6, width: w + 12, height: H + 12, rx: 18, style: `fill:#ffd43b30;stroke:${VANG};stroke-width:6;opacity:0` }, svg);
      };
      const canh = (ten, d, nhan, lx, ly, mau) => {
        muiTen(svg, d);
        chu(svg, lx, ly, nhan, { 'font-size': 22, style: `fill:${mau};font-weight:700` });
        sang[ten] = tao('path', { d, style: `fill:none;stroke:${VANG};stroke-width:10;stroke-linecap:round;opacity:0` }, svg);
      };
      dk.forEach((t, i) => nut('N' + i, AX, YS[i], W, t, 'var(--mo)'));
      kqN.forEach(([t, m], i) => nut('R' + i, BX, YS[i], 330, t, m, m + '22'));
      nut('R4', AX, YS[4], W, 'Không duyệt vay', DO, DO + '22');
      for (let i = 0; i < 4; i++) {
        canh('v' + i, `M${AX} ${YS[i] + H / 2} V${YS[i + 1] - H / 2 - 4}`, i ? 'Sai' : 'Đúng', AX + 40, (YS[i] + YS[i + 1]) / 2 + 8, i ? DO : LUC);
        canh('h' + i, `M${AX + W / 2} ${YS[i]} H${BX - 165 - 4}`, i ? 'Đúng' : 'Sai', (AX + W / 2 + BX - 165) / 2, YS[i] - 14, i ? LUC : DO);
      }
      const duong = [[], ['N0', 'v0', 'N1', 'v1', 'N2', 'h2', 'R2'], ['N0', 'h0', 'R0'], ['N0', 'v0', 'N1', 'v1', 'N2', 'v2', 'N3', 'v3', 'R4']];
      const dongIn = [-1, 6, 12, 10];
      return st => {
        const d = duong[st] || [];
        Object.keys(sang).forEach(k => { const i = d.indexOf(k); dat(sang[k], { o: i < 0 ? 0 : 1, tre: i < 0 ? 0 : i * 280 }); });
        C.chon(0, Math.max(st - 1, 0)); C.chon(1, Math.max(st - 1, 0));
        C.sang(dongIn[st], d.length * 280);
        kq(st, d.length * 280); hs(st);
      };
    },

    /* ===== list: vị trí và cắt ===== */
    'list-vitri'(svg) {
      const C = maCode(svg, 0, 0, 800, [
        'doanh_thu = [150, 200, 180, 250, 220]',
        'print(len(doanh_thu))',
        'print(doanh_thu[0])',
        'print(doanh_thu[-1])',
        'print(doanh_thu[1:3])',
        'print(doanh_thu[:3])',
      ], 27);
      const kq = nhieu(svg, 400, C.h + 120, ['', '5', '150', '220', '[200, 180]', '[150, 200, 180]'], { 'font-size': 56, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
      chu(svg, 20, C.h + 50, 'KẾT QUẢ', { 'text-anchor': 'start', 'font-size': 20, 'letter-spacing': 3, style: 'fill:var(--mo);font-weight:600' });
      const gt = nhieu(svg, 400, C.h + 230, [
        ['Mỗi ngăn có một số thứ tự (vị trí)'],
        ['len(): đếm số phần tử'],
        ['Vị trí đếm từ <tspan style="fill:' + DO + '">0</tspan>, không phải từ 1'],
        ['Số âm đếm từ cuối: -1 là phần tử cuối'],
        ['[1:3]: cắt ở vạch 1 và vạch 3', 'lấy vị trí 1, 2, <tspan style="fill:' + DO + '">không lấy 3</tspan>'],
        ['[:3]: bỏ trống đầu = cắt từ vạch 0'],
      ], CHU(32, 'font-weight:600'));

      const X0 = 975, B = 150, GAP = 22, Y = 300, v = [150, 200, 180, 250, 220];
      const cx = i => X0 + i * (B + GAP);
      chu(svg, X0 - B / 2, 150, 'doanh_thu', { 'text-anchor': 'start', 'font-size': 30, style: `fill:var(--mo);font-weight:700;font-family:${MONO}` });
      const hops = v.map((x, i) => { const n = o(svg, B, 110, x, { mau: VANG, fs: 40, mono: true }); dat(n, { x: cx(i), y: Y }); n.do = phu(n, B, 110, DO); return n; });
      v.forEach((x, i) => chu(svg, cx(i), Y + 105, i, { 'font-size': 36, style: `fill:${VANG};font-weight:800;font-family:${MONO}` }));
      const am = g(svg);
      v.forEach((x, i) => chu(am, cx(i), Y + 150, i - 5, { 'font-size': 30, style: `fill:var(--mo);font-weight:700;font-family:${MONO}` }));
      const ngoac = g(svg);
      tao('path', { d: `M${cx(0) - B / 2} ${Y + 180} v16 H${cx(4) + B / 2} v-16`, style: `fill:none;stroke:${XANH};stroke-width:4` }, ngoac);
      chu(ngoac, cx(2), Y + 240, 'len = 5', { 'font-size': 32, style: `fill:${XANH};font-weight:800;font-family:${MONO}` });
      // vạch cắt nằm giữa các ngăn
      const vach = [0, 1, 2, 3, 4, 5].map(j => {
        const n = g(svg), x = cx(j) - B / 2 - GAP / 2;
        tao('path', { d: `M${x} ${Y - 90} V${Y + 70}`, style: `stroke:${DO};stroke-width:5;stroke-dasharray:10 8` }, n);
        chu(n, x, Y - 100, j, { 'font-size': 34, style: `fill:${DO};font-weight:800;font-family:${MONO}` });
        return n;
      });
      const chon = [[], [], [0], [4], [1, 2], [0, 1, 2]], bo = [[], [], [], [], [3], [3]], cat = [[], [], [], [], [1, 3], [0, 3]];
      return st => {
        C.sang(st); kq(st, 200); gt(st);
        hops.forEach((n, i) => { mo(n.vien, chon[st].includes(i), 200); mo(n.do, bo[st].includes(i), 200); dat(n, { x: cx(i), y: Y - (chon[st].includes(i) ? 18 : 0) }); });
        mo(am, st >= 3); mo(ngoac, st === 1);
        vach.forEach((n, j) => mo(n, cat[st].includes(j)));
      };
    },

    /* ===== list: thêm, chèn, sửa, xóa, lấy ra ===== */
    'list-sua'(svg) {
      const C = maCode(svg, 0, 0, 1000, [
        'gio_hang = ["Laptop", "Chuột", "Tai nghe"]',
        'gio_hang.append("Balo")           # thêm vào cuối',
        'gio_hang.insert(1, "Bàn phím")    # chèn vào vị trí 1',
        'gio_hang[0] = "Macbook"           # sửa',
        'gio_hang.remove("Chuột")          # xóa theo giá trị',
        'mon_cuoi = gio_hang.pop()         # lấy ra phần tử cuối',
        'print(gio_hang, "| vừa lấy:", mon_cuoi)',
      ], 26);
      const gt = nhieu(svg, 1050, 50, [
        ['Giỏ hàng có 3 món,', 'vị trí 0, 1, 2'],
        ['append: thêm vào <tspan style="font-weight:800">CUỐI</tspan>'],
        ['insert(1, ...): chèn vào vị trí 1,', 'các món phía sau lùi sang phải'],
        ['gio_hang[0] = ...: thay món', 'ở vị trí 0'],
        ['remove("Chuột"): tìm theo', '<tspan style="font-weight:800">GIÁ TRỊ</tspan> rồi xóa, các món sau dồn lên'],
        ['pop(): lấy món cuối ra khỏi list,', 'đưa vào biến mon_cuoi'],
        ['Còn 3 món, mon_cuoi = "Balo"'],
      ], { 'text-anchor': 'start', 'font-size': 30, style: 'fill:var(--chu);font-weight:600' });

      const B = 210, GAP = 22, Y = 470, cx = j => 120 + j * (B + GAP);
      const soVT = [0, 1, 2, 3, 4].map(j => chu(svg, cx(j), Y + 95, j, { 'font-size': 32, style: `fill:${VANG};font-weight:800;font-family:${MONO}` }));
      chu(svg, cx(0) - B / 2, Y - 80, 'gio_hang', { 'text-anchor': 'start', 'font-size': 28, style: `fill:var(--mo);font-weight:700;font-family:${MONO}` });
      // biến mon_cuoi
      const MX = 1500;
      chu(svg, MX, Y - 80, 'mon_cuoi', { 'font-size': 28, style: `fill:var(--mo);font-weight:700;font-family:${MONO}` });
      hop(svg, MX - 125, Y - 55, 250, 110, { style: 'fill:none;stroke:var(--mo);stroke-width:3;stroke-dasharray:10 8' });
      const ten = ['Laptop', 'Chuột', 'Tai nghe', 'Balo', 'Bàn phím'];
      const H = {};
      ten.forEach(t => { H[t] = o(svg, B, 100, t, { mau: t === 'Laptop' ? VANG : 'var(--mo)', fs: 30 }); H[t].do = phu(H[t], B, 100, DO); H[t].xanh = phu(H[t], B, 100, LUC); });
      const mac = chu(H.Laptop, 0, 11, 'Macbook', { 'font-size': 30, style: 'fill:var(--chu);font-weight:700' });
      const S = [
        ['Laptop', 'Chuột', 'Tai nghe'],
        ['Laptop', 'Chuột', 'Tai nghe', 'Balo'],
        ['Laptop', 'Bàn phím', 'Chuột', 'Tai nghe', 'Balo'],
        ['Laptop', 'Bàn phím', 'Chuột', 'Tai nghe', 'Balo'],
        ['Laptop', 'Bàn phím', 'Tai nghe', 'Balo'],
        ['Laptop', 'Bàn phím', 'Tai nghe'],
        ['Laptop', 'Bàn phím', 'Tai nghe'],
      ];
      const kq = ketQua(svg, 0, 640, 1000, ["['Macbook', 'Bàn phím', 'Tai nghe'] | vừa lấy: Balo"], 26);
      return st => {
        C.sang(st); gt(st); kq(st >= 6 ? 1 : 0, 200);
        const ds = S[st];
        soVT.forEach((t, j) => mo(t, j < ds.length, 400));
        ten.forEach(t => {
          const n = H[t], j = ds.indexOf(t);
          let p;
          if (j >= 0) p = { x: cx(j), y: Y, o: 1 };
          else if (t === 'Balo') p = st >= 5 ? { x: MX, y: Y, o: 1 } : { x: cx(4) + 260, y: Y - 160, o: 0 };
          else if (t === 'Bàn phím') p = { x: cx(1), y: Y - 190, o: 0 };
          else p = { x: cx(1), y: Y + 150, o: 0 };          // Chuột rơi xuống
          dat(n, { ...p, tre: t === 'Chuột' && st === 4 ? 0 : (st === 4 ? 500 : 0) });
          mo(n.xanh, (t === 'Balo' && st === 1) || (t === 'Bàn phím' && st === 2) || (t === 'Balo' && st >= 5), 300);
          mo(n.do, t === 'Chuột' && st >= 4);
          mo(n.vien, t === 'Laptop' && st === 3);
        });
        mo(H.Laptop.chu, st < 3, 300); mo(mac, st >= 3, 300);
      };
    },

    /* ===== set: bỏ trùng, phép giao, hiệu, hợp ===== */
    'set'(svg) {
      const C = maCode(svg, 0, 0, 840, [
        'khach_t11 = {"An", "Bình", "Cúc", "An", "Bình"}',
        'khach_t12 = {"Bình", "Dũng", "Cúc", "Hà"}',
        'print(len(khach_t11))',
        'khach_t11.add("Giang")',
        'print("Giang" in khach_t11)',
        'print(sorted(khach_t11 & khach_t12))   # mua cả 2 tháng',
        'print(sorted(khach_t12 - khach_t11))   # khách mới tháng 12',
        'print(len(khach_t11 | khach_t12))      # tổng khách khác nhau',
      ], 24);
      chu(svg, 20, C.h + 50, 'KẾT QUẢ', { 'text-anchor': 'start', 'font-size': 20, 'letter-spacing': 3, style: 'fill:var(--mo);font-weight:600' });
      const kq = nhieu(svg, 20, C.h + 110, ['', '', '', '', '', '', '', '3', 'True', "['Bình', 'Cúc']", "['Dũng', 'Hà']", '6'],
        { 'text-anchor': 'start', 'font-size': 48, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
      const D = s => `<tspan style="fill:${DO};font-weight:800">${s}</tspan>`, X = s => `<tspan style="fill:${LUC};font-weight:800">${s}</tspan>`;
      const gt = nhieu(svg, 20, C.h + 200, [
        ['Tháng 11 có 5 lượt mua, có tên lặp lại.', 'Bấm: cho từng tên vào set'],
        [`"An" chưa có trong set → ${X('thêm vào')}`],
        [`"Bình" chưa có → ${X('thêm vào')}`],
        [`"Cúc" chưa có → ${X('thêm vào')}`],
        [`"An" ${D('đã có')} → ${D('bỏ qua')}`, 'set chỉ giữ 1 bản mỗi người'],
        [`"Bình" ${D('đã có')} → ${D('bỏ qua')}`, 'Vào 5 tên, set còn 3'],
        ['Tháng 12: Bình, Cúc mua cả hai tháng', '→ nằm ở phần chung hai vòng'],
        ['len() = 3 người khác nhau, không phải 5'],
        ['add() thêm Giang; in: hỏi "có trong set không?"'],
        ['&amp; : phần <tspan style="font-weight:800">CHUNG</tspan> của hai tập'],
        ['- : có ở tháng 12 mà <tspan style="font-weight:800">KHÔNG</tspan> có ở tháng 11'],
        ['| : gộp cả hai, mỗi người tính 1 lần'],
      ], { 'text-anchor': 'start', 'font-size': 28, style: 'fill:var(--chu);font-weight:600' });

      const L = [1180, 450], R = [1450, 450], r = 235;
      const defs = tao('defs', {}, svg);
      const cp = tao('clipPath', { id: 'cp-set-l' }, defs); tao('circle', { cx: L[0], cy: L[1], r }, cp);
      const mk = tao('mask', { id: 'mk-set' }, defs);
      tao('rect', { x: 0, y: 0, width: 1740, height: 780, fill: '#000' }, mk);
      tao('circle', { cx: R[0], cy: R[1], r, fill: '#fff' }, mk);
      tao('circle', { cx: L[0], cy: L[1], r, fill: '#000' }, mk);
      const vGiao = tao('circle', { cx: R[0], cy: R[1], r, 'clip-path': 'url(#cp-set-l)', style: `fill:${VANG};opacity:0`, 'fill-opacity': .45 }, svg);
      const vHieu = tao('circle', { cx: R[0], cy: R[1], r, mask: 'url(#mk-set)', style: `fill:${VANG};opacity:0`, 'fill-opacity': .45 }, svg);
      const vHop = g(svg);
      tao('circle', { cx: L[0], cy: L[1], r, style: `fill:${VANG}`, 'fill-opacity': .3 }, vHop);
      tao('circle', { cx: R[0], cy: R[1], r, style: `fill:${VANG}`, 'fill-opacity': .3 }, vHop);
      tao('circle', { cx: L[0], cy: L[1], r, style: `fill:none;stroke:${XANH};stroke-width:5` }, svg);
      chu(svg, L[0] - 90, L[1] - r - 18, 'khach_t11', { 'font-size': 28, style: `fill:${XANH};font-weight:800;font-family:${MONO}` });
      const vongR = g(svg);
      tao('circle', { cx: R[0], cy: R[1], r, style: `fill:none;stroke:${CAM};stroke-width:5` }, vongR);
      chu(vongR, R[0] + 90, R[1] - r - 18, 'khach_t12', { 'font-size': 28, style: `fill:${CAM};font-weight:800;font-family:${MONO}` });

      const W = 130, HH = 58, hang = i => 960 + i * 150;
      const mk2 = t => { const n = o(svg, W, HH, t, { fs: 27 }); return n; };
      const A = { An: mk2('An'), Binh: mk2('Bình'), Cuc: mk2('Cúc'), An2: mk2('An'), Binh2: mk2('Bình'), Dung: mk2('Dũng'), Ha: mk2('Hà'), Giang: mk2('Giang') };
      A.An2.do = phu(A.An2, W, HH, DO); A.Binh2.do = phu(A.Binh2, W, HH, DO);
      const hangDoi = { An: 0, Binh: 1, Cuc: 2, An2: 3, Binh2: 4 };
      const vao = { An: 1, Binh: 2, Cuc: 3, An2: 4, Binh2: 5, Dung: 6, Ha: 6, Giang: 8 };   // bước phần tử vào
      const mot = { An: [1080, 370], Binh: [1080, 445], Cuc: [1080, 520] };
      const hai = { An: [1060, 380], Binh: [1315, 400], Cuc: [1315, 500], Dung: [1570, 400], Ha: [1570, 500], Giang: [1060, 510] };
      const trung = { An2: 'An', Binh2: 'Binh' };
      const chon = { 9: ['Binh', 'Cuc'], 10: ['Dung', 'Ha'], 11: ['An', 'Binh', 'Cuc', 'Dung', 'Ha', 'Giang'] };
      return st => {
        C.sang([0, 0, 0, 0, 0, 0, 1, 2, 4, 5, 6, 7][st]); kq(st, 300); gt(st);
        mo(vongR, st >= 6);
        Object.keys(A).forEach(k => {
          const n = A[k], buoc = vao[k];
          let p, op = 1;
          if (st < buoc) {                                   // chưa tới lượt
            if (k in hangDoi) p = [hang(hangDoi[k]), 60];
            else { p = k === 'Giang' ? [1060, -60] : [1700, 450]; op = 0; }
          } else if (trung[k]) {                             // tên trùng: tới sát set, bị bỏ
            const goc = (st >= 6 ? hai : mot)[trung[k]];
            p = [goc[0] - 200, goc[1]]; op = st === buoc ? 1 : 0;
          } else p = (st >= 6 ? hai : mot)[k];
          if (chon[st] && !chon[st].includes(k) && op) op = .3;
          dat(n, { x: p[0], y: p[1], o: op });
          if (n.do) mo(n.do, st === buoc, 500);
        });
        // chữ "đã có" sáng lên ở phần tử đang bị trùng
        mo(A.An.vien, st === 4 || st === 7, 500); mo(A.Binh.vien, st === 5 || st === 7, 500); mo(A.Cuc.vien, st === 7);
        [1, 2, 3].forEach(b => { const k = ['An', 'Binh', 'Cuc'][b - 1]; if (st === b) mo(A[k].vien, true, 500); });
        mo(vGiao, st === 9); mo(vHieu, st === 10); mo(vHop, st === 11);
      };
    },

    /* ===== dict: khóa → giá trị ===== */
    'dict'(svg) {
      const C = maCode(svg, 0, 0, 820, [
        'nhan_vien = {',
        '    "ma": "NV01",',
        '    "ten": "Lê Văn Bảo",',
        '    "phong": "Marketing",',
        '    "luong": 10_000_000,',
        '}',
        'print(nhan_vien["phong"])',
        'nhan_vien["luong"] = 12_000_000     # sửa',
        'nhan_vien["email"] = "bao@mci.vn"   # thêm',
        'del nhan_vien["ma"]                 # xóa',
        'print(nhan_vien.get("sdt", "chưa có"))',
        '# print(nhan_vien["sdt"])           # ❌ KeyError',
      ], 24);
      chu(svg, 20, C.h + 48, 'KẾT QUẢ', { 'text-anchor': 'start', 'font-size': 20, 'letter-spacing': 3, style: 'fill:var(--mo);font-weight:600' });
      const kq = nhieu(svg, 20, C.h + 104, ['', 'Marketing', '', '', '', 'chưa có', "KeyError: 'sdt'"],
        { 'text-anchor': 'start', 'font-size': 44, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
      const kqDo = nhieu(svg, 20, C.h + 104, ['', '', '', '', '', '', "KeyError: 'sdt'"], { 'text-anchor': 'start', 'font-size': 44, style: `fill:${DO};font-weight:800;font-family:${MONO}` });
      const gt = nhieu(svg, 900, 700, [
        'Mỗi dòng: khóa → giá trị',
        'Lấy theo KHÓA, không theo vị trí',
        'Gán vào khóa đã có = SỬA',
        'Gán vào khóa chưa có = THÊM',
        'del: xóa cả khóa lẫn giá trị',
        '.get(khóa, mặc định): không có thì trả mặc định',
        'Dùng [ ] với khóa không có → lỗi KeyError',
      ], { 'text-anchor': 'start', 'font-size': 32, style: 'fill:var(--chu);font-weight:700' });

      const KX = 1040, VX = 1440, Y0 = 110, DY = 100;
      chu(svg, KX, 40, 'KHÓA', MOC(22, 'letter-spacing:4px;font-weight:600'));
      chu(svg, VX, 40, 'GIÁ TRỊ', MOC(22, 'letter-spacing:4px;font-weight:600'));
      const dong = (k, v) => {
        const n = g(svg);
        const kk = o(n, 250, 78, `"${k}"`, { mau: VANG, fs: 30, mono: true }); dat(kk, { x: KX, y: 0 });
        tao('path', { d: `M${KX + 135} 0 H${VX - 225}`, style: `stroke:${VANG};stroke-width:5` }, n);
        tao('path', { d: `M${VX - 235} -10 L${VX - 220} 0 L${VX - 235} 10`, style: `fill:none;stroke:${VANG};stroke-width:5` }, n);
        const vv = o(n, 420, 78, v, { fs: 30, mono: true }); dat(vv, { x: VX, y: 0 });
        n.k = kk; n.v = vv; n.do = phu(kk, 250, 78, DO); n.xanh = phu(vv, 420, 78, LUC);
        return n;
      };
      const D = { ma: dong('ma', '"NV01"'), ten: dong('ten', '"Lê Văn Bảo"'), phong: dong('phong', '"Marketing"'), luong: dong('luong', '10_000_000'), email: dong('email', '"bao@mci.vn"') };
      const l2 = chu(D.luong.v, 0, 11, '12_000_000', { 'font-size': 30, style: `fill:var(--chu);font-weight:700;font-family:${MONO}` });
      const sdt = o(svg, 250, 78, '"sdt"', { mau: DO, fs: 30, mono: true });
      const sdtX = chu(svg, VX, Y0 + 5 * DY + 10, 'không có khóa này', { 'font-size': 28, style: `fill:${DO};font-weight:700` });
      return st => {
        C.sang([0, 6, 7, 8, 9, 10, 11][st]); kq(st, 300); kqDo(st, 300); gt(st);
        const thuTu = st >= 4 ? ['ten', 'phong', 'luong', 'email'] : ['ma', 'ten', 'phong', 'luong', 'email'];
        Object.keys(D).forEach(k => {
          const j = thuTu.indexOf(k);
          let p = { x: 0, y: Y0 + j * DY, o: 1 };
          if (k === 'email' && st < 3) p = { x: 300, y: Y0 + 4 * DY, o: 0 };
          if (k === 'ma' && st >= 4) p = { x: -200, y: Y0, o: 0 };
          dat(D[k], { ...p, tre: st === 4 && k !== 'ma' ? 400 : 0 });
          mo(D[k].k.vien, (k === 'phong' && st === 1) || (k === 'luong' && st === 2) || (k === 'email' && st === 3));
          mo(D[k].xanh, (k === 'phong' && st === 1) || (k === 'luong' && st === 2) || (k === 'email' && st === 3), 300);
          mo(D[k].do, k === 'ma' && st === 4);
        });
        mo(D.luong.v.chu, st < 2, 300); mo(l2, st >= 2, 300);
        dat(sdt, { x: KX, y: Y0 + 5 * DY - (st >= 5 ? 100 : 0), o: st >= 5 ? 1 : 0 });
        mo(sdtX, st >= 5, 400);
      };
    },

    /* ===== for: từng vòng lấy một phần tử ===== */
    'for'(svg) {
      const C = maCode(svg, 0, 0, 800, [
        'gio_hang = ["Laptop", "Chuột", "Tai nghe", "Balo"]',
        'for mon in gio_hang:',
        '    print(mon)',
        'print("Hết giỏ hàng")',
      ], 27);
      const kq = ketQua(svg, 0, C.h + 30, 800, ['Laptop', 'Chuột', 'Tai nghe', 'Balo', 'Hết giỏ hàng'], 28);
      const vong = nhieu(svg, 0, 720, ['Bấm để chạy từng vòng', 'Vòng 1: mon = "Laptop"', 'Vòng 2: mon = "Chuột"', 'Vòng 3: mon = "Tai nghe"', 'Vòng 4: mon = "Balo"', 'Hết phần tử → thoát vòng lặp, chạy dòng sau'],
        { 'text-anchor': 'start', 'font-size': 34, style: 'fill:var(--chu);font-weight:800' });

      const ds = ['Laptop', 'Chuột', 'Tai nghe', 'Balo'], B = 200, Y = 250, cx = i => 965 + i * 218;
      chu(svg, cx(0) - B / 2, Y + 95, 'gio_hang', { 'text-anchor': 'start', 'font-size': 26, style: `fill:var(--mo);font-weight:700;font-family:${MONO}` });
      const hops = ds.map((t, i) => { const n = o(svg, B, 100, t, { mau: XANH, fs: 34 }); dat(n, { x: cx(i), y: Y }); return n; });
      const tro = chiTo(svg, 'mon');
      const PX = 1290, PY = 520;
      const inBox = g(svg);
      tao('rect', { x: PX - 260, y: PY - 65, width: 520, height: 130, rx: 26, style: 'fill:#d6338a2a;stroke:#d6338a;stroke-width:4' }, inBox);
      chu(inBox, PX, PY + 16, 'print( mon )', { 'font-size': 46, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
      const bans = ds.map((t, i) => { const n = o(svg, B, 100, t, { mau: XANH, fs: 34 }); n.style.opacity = 0; return n; });
      const het = chu(svg, cx(3) + 150, Y - 70, 'hết', { 'font-size': 30, style: `fill:${DO};font-weight:800` });
      return st => {
        C.sang(st === 0 ? 0 : st <= 4 ? 2 : 3);
        C.phu(st >= 1 && st <= 4 ? 1 : -1);
        kq(st, 900); vong(st);
        dat(tro, { x: cx(Math.min(Math.max(st - 1, 0), 3)) + (st >= 5 ? 150 : 0), y: Y - 50, o: st >= 1 && st <= 4 ? 1 : 0 });
        mo(het, st >= 5);
        hops.forEach((n, i) => mo(n.vien, st - 1 === i));
        bans.forEach((n, i) => {
          if (st - 1 === i) { n.style.transition = 'none'; n.style.transform = `translate(${cx(i)}px,${Y}px)`; n.style.opacity = 1; void n.getBoundingClientRect(); bay(n, { x: PX, y: PY, s: .7, o: 0 }, 150, 800); }
          else bay(n, { x: cx(i), y: Y, o: 0 }, 0, 0);
        });
      };
    },

    /* ===== Mẫu cộng dồn ===== */
    'cong-don'(svg) {
      const C = maCode(svg, 0, 0, 840, [
        'don = [120, 450, 80, 250, 600]',
        'tong = 0',
        'for gia_tri in don:',
        '    tong += gia_tri',
        '    print("cộng", gia_tri, "-> tổng", tong)',
        'print("Tổng cuối:", tong)',
      ], 26);
      const v = [120, 450, 80, 250, 600], cum = [0, 120, 570, 650, 900, 1500];
      const kq = ketQua(svg, 0, C.h + 30, 840, [...v.map((x, i) => `cộng ${x} -> tổng ${cum[i + 1]}`), 'Tổng cuối: 1500'], 26);

      const B = 150, Y = 110, cx = i => 975 + i * 166;
      const hops = v.map((x, i) => { const n = o(svg, B, 96, x, { mau: XANH, fs: 38, mono: true }); dat(n, { x: cx(i), y: Y }); return n; });
      const tro = chiTo(svg, 'gia_tri');
      const TX = 1307, TY = 390;
      chu(svg, TX, TY - 95, 'tong', { 'font-size': 32, style: `fill:var(--mo);font-weight:800;font-family:${MONO}` });
      const tbox = o(svg, 380, 140, '', { mau: '#d6338a', nen: '#d6338a1c' }); dat(tbox, { x: TX, y: TY });
      const tx = nhieu(svg, TX, TY + 24, cum.map(String), { 'font-size': 68, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
      const bans = v.map(x => { const n = o(svg, B, 96, x, { mau: XANH, fs: 38, mono: true }); n.style.opacity = 0; return n; });
      const vet = v.map((x, i) => khoi(svg, 920, 545 + i * 46, [`vòng ${i + 1}:  tong = ${cum[i]} + ${x} = <tspan style="font-weight:800">${cum[i + 1]}</tspan>`], { 'text-anchor': 'start', 'font-size': 30, style: `fill:var(--chu);font-family:${MONO}` }));
      return st => {
        C.sang(st === 0 ? 1 : st <= 5 ? 3 : 5); C.phu(st >= 1 && st <= 5 ? 2 : -1);
        kq(st, 1000);
        tx(Math.min(st, 5), st >= 1 && st <= 5 ? 800 : 0);
        mo(tbox.vien, st === 6);
        dat(tro, { x: cx(Math.min(Math.max(st - 1, 0), 4)), y: Y - 50, o: st >= 1 && st <= 5 ? 1 : 0 });
        hops.forEach((n, i) => mo(n.vien, st - 1 === i));
        vet.forEach((t, i) => mo(t, st > i, st - 1 === i ? 800 : 0));
        bans.forEach((n, i) => {
          if (st - 1 === i) { n.style.transition = 'none'; n.style.transform = `translate(${cx(i)}px,${Y}px)`; n.style.opacity = 1; void n.getBoundingClientRect(); bay(n, { x: TX, y: TY, s: .6, o: 0 }, 100, 750); }
          else bay(n, { x: cx(i), y: Y, o: 0 }, 0, 0);
        });
      };
    },

    /* ===== Mẫu lọc: for + if + append ===== */
    'loc'(svg) {
      const C = maCode(svg, 0, 0, 780, [
        'don = [120, 450, 80, 250, 600]',
        'don_lon = []',
        'for gia_tri in don:',
        '    if gia_tri >= 300:',
        '        don_lon.append(gia_tri)',
        'print(don_lon)',
        'print("Số đơn lớn:", len(don_lon))',
      ], 26);
      const kq = ketQua(svg, 0, C.h + 30, 780, ['[450, 600]', 'Số đơn lớn: 2'], 28);
      const v = [120, 450, 80, 250, 600], dat_ = v.map(x => x >= 300);
      const B = 150, Y = 110, cx = i => 935 + i * 170;
      const hops = v.map((x, i) => { const n = o(svg, B, 96, x, { mau: XANH, fs: 38, mono: true }); dat(n, { x: cx(i), y: Y }); return n; });
      const tro = chiTo(svg, 'gia_tri');
      const GX = 1275, GY = 330;
      const cong = o(svg, 470, 100, 'gia_tri >= 300 ?', { mau: VANG, fs: 34, mono: true }); dat(cong, { x: GX, y: GY });
      const ketLuan = nhieu(svg, GX, GY + 95, ['', ...v.map(x => x >= 300 ? `${x} >= 300 → True: thêm vào` : `${x} >= 300 → False: bỏ qua`), ''],
        { 'font-size': 30, style: 'font-weight:800' });
      // tô màu chữ kết luận
      svg.querySelectorAll('text').forEach(t => { if (/→ True/.test(t.textContent)) t.style.fill = LUC; if (/→ False/.test(t.textContent)) t.style.fill = DO; });
      const LY = 610;
      chu(svg, 880, LY - 75, 'don_lon', { 'text-anchor': 'start', 'font-size': 30, style: `fill:var(--mo);font-weight:800;font-family:${MONO}` });
      hop(svg, 880, LY - 60, 820, 120, { style: 'fill:none;stroke:var(--mo);stroke-width:3;stroke-dasharray:10 8' });
      const slot = [990, 1160];
      const bans = v.map(x => { const n = o(svg, B, 96, x, { mau: XANH, fs: 38, mono: true }); n.do = phu(n, B, 96, DO); n.xanh = phu(n, B, 96, LUC); n.style.opacity = 0; return n; });
      return st => {
        const i = st - 1, dangLap = st >= 1 && st <= 5;
        C.sang(st === 0 ? 1 : dangLap ? (dat_[i] ? 4 : 3) : 5); C.phu(dangLap ? 2 : -1);
        kq(st >= 6 ? 2 : 0, 200); ketLuan(st, 300);
        dat(tro, { x: cx(Math.min(Math.max(i, 0), 4)), y: Y - 50, o: dangLap ? 1 : 0 });
        hops.forEach((n, j) => { mo(n.vien, i === j); dat(n, { x: cx(j), y: Y, o: j < i ? .35 : 1 }); });
        mo(cong.vien, dangLap);
        bans.forEach((n, j) => {
          const xong = st > j, viTri = dat_.slice(0, j).filter(Boolean).length;
          mo(n.xanh, xong && dat_[j]); mo(n.do, xong && !dat_[j], 300);
          if (!xong) return bay(n, { x: cx(j), y: Y, o: 0 }, 0, 0);
          if (dat_[j]) bay(n, { x: slot[viTri], y: LY, o: 1 }, st - 1 === j ? 100 : 0, 0);
          else bay(n, { x: GX, y: GY, s: .8, o: 0 }, st - 1 === j ? 100 : 0, st - 1 === j ? 800 : 0);
          if (st - 1 === j && n.style.opacity !== '0') { /* đang bay */ }
        });
      };
    },

    /* ===== Đếm theo nhóm bằng dict ===== */
    'dem-nhom'(svg) {
      const C = maCode(svg, 0, 0, 800, [
        'kenh_don = ["Online", "Cửa hàng", "Online", "Online"]',
        'dem = {}',
        'for kenh in kenh_don:',
        '    if kenh in dem:',
        '        dem[kenh] += 1',
        '    else:',
        '        dem[kenh] = 1',
        'print(dem)',
      ], 25);
      const kq = ketQua(svg, 0, C.h + 30, 800, ["{'Online': 3, 'Cửa hàng': 1}"], 28);
      const gt = nhieu(svg, 0, C.h + 210, [
        ['dem = {} : dict rỗng, chưa đếm gì'],
        ['"Online" chưa có trong dem', '→ tạo khóa mới, đặt = 1'],
        ['"Cửa hàng" chưa có trong dem', '→ tạo khóa mới, đặt = 1'],
        ['"Online" đã có trong dem', '→ cộng thêm 1'],
        ['"Online" đã có trong dem', '→ cộng thêm 1'],
        ['Viết gọn (dùng trong Lab):', '<tspan style="font-family:' + MONO + '">dem[kenh] = dem.get(kenh, 0) + 1</tspan>'],
      ], { 'text-anchor': 'start', 'font-size': 30, style: 'fill:var(--chu);font-weight:700' });

      const ds = ['Online', 'Cửa hàng', 'Online', 'Online'], B = 190, Y = 110, cx = i => 990 + i * 210;
      const hops = ds.map((t, i) => { const n = o(svg, B, 90, t, { mau: XANH, fs: 30 }); dat(n, { x: cx(i), y: Y }); return n; });
      const tro = chiTo(svg, 'kenh');
      chu(svg, 900, 280, 'dem', { 'text-anchor': 'start', 'font-size': 32, style: `fill:var(--mo);font-weight:800;font-family:${MONO}` });
      const rong = chu(svg, 1300, 400, '{ }', { 'font-size': 56, style: `fill:var(--mo);font-family:${MONO}` });
      const KX = 1130, VX = 1500, RY = [360, 470];
      const dong = (k, ri) => {
        const n = g(svg);
        const kk = o(n, 300, 84, `"${k}"`, { mau: VANG, fs: 30, mono: true }); dat(kk, { x: KX, y: RY[ri] });
        tao('path', { d: `M${KX + 160} ${RY[ri]} H${VX - 100}`, style: `stroke:${VANG};stroke-width:5` }, n);
        const vv = o(n, 160, 84, '', { fs: 44, mono: true }); dat(vv, { x: VX, y: RY[ri] });
        n.vv = vv; n.so = [1, 2, 3].map(s => { const t = chu(vv, 0, 16, s, { 'font-size': 46, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` }); t.style.opacity = 0; return t; });
        return n;
      };
      const R = { Online: dong('Online', 0), CH: dong('Cửa hàng', 1) };
      const soOn = [0, 1, 1, 2, 3, 3], soCH = [0, 0, 1, 1, 1, 1];
      return st => {
        const dangLap = st >= 1 && st <= 4;
        C.sang([1, 6, 6, 4, 4, 7][st]); C.phu(dangLap ? 3 : -1);
        kq(st >= 5 ? 1 : 0, 200); gt(st);
        dat(tro, { x: cx(Math.min(Math.max(st - 1, 0), 3)), y: Y - 45, o: dangLap ? 1 : 0 });
        hops.forEach((n, i) => mo(n.vien, st - 1 === i));
        mo(rong, st === 0);
        [[R.Online, soOn], [R.CH, soCH]].forEach(([r, so]) => {
          dat(r, { y: so[st] ? 0 : -60, o: so[st] ? 1 : 0, tre: 300 });
          r.so.forEach((t, k) => mo(t, so[st] === k + 1, 500));
          mo(r.vv.vien, dangLap && so[st] !== so[st - 1], 500);
        });
      };
    },

    /* ===== Duyệt dict bằng .items() ===== */
    'for-dict'(svg) {
      const C = maCode(svg, 0, 0, 800, [
        'ton_kho = {"Laptop": 12, "Tablet": 0, "Đồng hồ": 3}',
        'for san_pham, so_luong in ton_kho.items():',
        '    if so_luong == 0:',
        '        print(san_pham, "-> HẾT HÀNG")',
        '    elif so_luong < 5:',
        '        print(san_pham, "-> sắp hết")',
        '    else:',
        '        print(san_pham, "-> ổn")',
      ], 25);
      const kq = ketQua(svg, 0, C.h + 30, 800, ['Laptop -> ổn', 'Tablet -> HẾT HÀNG', 'Đồng hồ -> sắp hết'], 28);
      const ds = [['Laptop', 12], ['Tablet', 0], ['Đồng hồ', 3]];
      const KX = 1060, VX = 1330, RY = i => 90 + i * 100;
      chu(svg, 900, 30, 'ton_kho', { 'text-anchor': 'start', 'font-size': 28, style: `fill:var(--mo);font-weight:800;font-family:${MONO}` });
      const rows = ds.map(([k, v], i) => {
        const kk = o(svg, 250, 80, `"${k}"`, { mau: VANG, fs: 28, mono: true }); dat(kk, { x: KX, y: RY(i) });
        tao('path', { d: `M${KX + 135} ${RY(i)} H${VX - 75}`, style: `stroke:${VANG};stroke-width:5` }, svg);
        const vv = o(svg, 130, 80, v, { fs: 34, mono: true }); dat(vv, { x: VX, y: RY(i) });
        return [kk, vv];
      });
      const BY = 470;
      chu(svg, 1060, BY - 70, 'san_pham', { 'font-size': 28, style: `fill:#d6338a;font-weight:800;font-family:${MONO}` });
      chu(svg, 1450, BY - 70, 'so_luong', { 'font-size': 28, style: `fill:#d6338a;font-weight:800;font-family:${MONO}` });
      hop(svg, 1060 - 160, BY - 45, 320, 90, { style: 'fill:#d6338a14;stroke:#d6338a;stroke-width:3' });
      hop(svg, 1450 - 110, BY - 45, 220, 90, { style: 'fill:#d6338a14;stroke:#d6338a;stroke-width:3' });
      const spT = nhieu(svg, 1060, BY + 12, ['', ...ds.map(d => `"${d[0]}"`)], { 'font-size': 32, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
      const slT = nhieu(svg, 1450, BY + 12, ['', ...ds.map(d => String(d[1]))], { 'font-size': 36, style: `fill:var(--chu);font-weight:800;font-family:${MONO}` });
      const nhanh = nhieu(svg, 1260, 620, ['Mỗi vòng lấy ra một CẶP (khóa, giá trị)', '12 không bằng 0, không nhỏ hơn 5 → else', '0 == 0 → nhánh if: HẾT HÀNG', '3 < 5 → nhánh elif: sắp hết', ''],
        { 'font-size': 32, style: 'fill:var(--chu);font-weight:700' });
      const dongIn = [-1, 7, 3, 5, -1];
      return st => {
        const dangLap = st >= 1 && st <= 3;
        C.sang(st === 0 ? 0 : dongIn[st]); C.phu(dangLap ? 1 : -1);
        if (st >= 4) C.sang(-1);
        kq(Math.min(st, 3), 900);
        rows.forEach(([k, v], i) => { mo(k.vien, st - 1 === i); mo(v.vien, st - 1 === i); });
        spT(dangLap ? st : 0, 300); slT(dangLap ? st : 0, 300); nhanh(st, 600);
      };
    },

    /* ===== Đoán xem: tong = 0 nằm trong vòng lặp ===== */
    'tong-sai'(svg) {
      const C = maCode(svg, 0, 0, 760, [
        'don = [100, 200, 300]',
        'for gia_tri in don:',
        '    tong = 0',
        '    tong += gia_tri',
        'print("Tổng:", tong)',
      ], 30);
      const kq = ketQua(svg, 0, C.h + 30, 760, ['Tổng: 300'], 32);
      const v = [100, 200, 300];
      const hang = v.map((x, i) => khoi(svg, 860, 70 + i * 110, [
        `<tspan style="fill:var(--mo)">vòng ${i + 1}:</tspan>  <tspan style="fill:${DO};font-weight:800">tong = 0</tspan>  →  tong = 0 + ${x} = <tspan style="font-weight:800">${x}</tspan>`,
      ], { 'text-anchor': 'start', 'font-size': 34, style: `fill:var(--chu);font-family:${MONO}` }));
      const sai = g(svg);
      hop(sai, 860, 350, 860, 110, { style: `fill:${DO}22;stroke:${DO};stroke-width:4` });
      chu(sai, 1290, 418, 'Ra 300, đúng phải là 600', { 'font-size': 38, style: `fill:${DO};font-weight:800` });
      const sua = g(svg);
      chu(sua, 860, 520, 'SỬA: đưa tong = 0 ra TRƯỚC vòng lặp', { 'text-anchor': 'start', 'font-size': 30, style: `fill:${LUC};font-weight:800` });
      const C2 = maCode(sua, 860, 545, 760, ['don = [100, 200, 300]', 'tong = 0', 'for gia_tri in don:', '    tong += gia_tri', 'print("Tổng:", tong)     # Tổng: 600'], 26);
      C2.sang(1);
      return st => {
        C.sang(st === 0 ? 0 : st <= 3 ? 2 : 4); C.phu(st >= 1 && st <= 3 ? 3 : -1);
        hang.forEach((t, i) => mo(t, st > i));
        kq(st >= 4 ? 1 : 0); mo(sai, st >= 4, 300); mo(sua, st >= 5);
      };
    },

    /* ===== while: hỏi, làm, hỏi lại ===== */
    'while'(svg) {
      dauMui(svg);
      const C = maCode(svg, 0, 0, 760, [
        'muc_tieu = 20',
        'moi_thang = 3',
        'da_co = 0',
        'so_thang = 0',
        'while da_co < muc_tieu:',
        '    da_co += moi_thang',
        '    so_thang += 1',
        'print(f"Sau {so_thang} tháng có {da_co} triệu")',
      ], 26);
      const kq = ketQua(svg, 0, C.h + 30, 760, ['Sau 7 tháng có 21 triệu'], 28);
      const CX = 1120;
      const dk = o(svg, 440, 96, 'da_co < 20 ?', { mau: VANG, fs: 38, mono: true }); dat(dk, { x: CX, y: 60 });
      const than = o(svg, 440, 110, '', { mau: XANH }); dat(than, { x: CX, y: 300 });
      khoi(svg, CX, 290, ['da_co += 3', 'so_thang += 1'], { 'font-size': 30, style: `fill:var(--chu);font-weight:700;font-family:${MONO}` });
      muiTen(svg, `M${CX} 112 V238`);
      muiTen(svg, `M${CX - 225} 300 H${CX - 290} V60 H${CX - 232}`);
      chu(svg, CX - 330, 190, 'hỏi lại', { 'font-size': 24, style: 'fill:var(--mo);font-weight:600', transform: `rotate(-90 ${CX - 320} 190)` });
      chu(svg, CX + 40, 180, 'True', { 'font-size': 26, style: `fill:${LUC};font-weight:800` });
      muiTen(svg, `M${CX + 225} 60 H${CX + 300}`);
      chu(svg, CX + 262, 40, 'False', { 'font-size': 26, style: `fill:${DO};font-weight:800` });
      const thoat = o(svg, 150, 80, 'dừng', { mau: DO, fs: 30 }); dat(thoat, { x: CX + 385, y: 60 });
      thoat.do = phu(thoat, 150, 80, DO);
      const hoi = nhieu(svg, CX, 450, ['', ...[0, 1, 2, 3, 4, 5, 6].map(k => `${3 * k} < 20 → True: làm tiếp`), '21 < 20 → False: thoát'], { 'font-size': 34, style: 'font-weight:800' });
      svg.querySelectorAll('text').forEach(t => { if (/→ True/.test(t.textContent)) t.style.fill = LUC; if (/→ False/.test(t.textContent)) t.style.fill = DO; });
      const so = nhieu(svg, CX, 540, [0, 1, 2, 3, 4, 5, 6, 7, 7].map(k => `vòng ${k}:  da_co = ${3 * k},  so_thang = ${k}`), { 'font-size': 32, style: `fill:var(--chu);font-weight:700;font-family:${MONO}` });
      // ống tiết kiệm
      const OX = 1560, DAY = 720, K = 18, OW = 130;
      tao('rect', { x: OX, y: DAY - 24 * K, width: OW, height: 24 * K, rx: 10, style: 'fill:none;stroke:var(--mo);stroke-width:3' }, svg);
      const khoiT = [1, 2, 3, 4, 5, 6, 7].map(k => {
        const r = tao('rect', { x: OX + 6, y: DAY - 3 * k * K + 2, width: OW - 12, height: 3 * K - 4, rx: 6, style: `fill:${k === 7 ? LUC : XANH}` }, svg);
        const t = chu(svg, OX + OW + 14, DAY - 3 * k * K + 33, 3 * k, { 'text-anchor': 'start', 'font-size': 22, style: `fill:var(--mo);font-family:${MONO}` });
        return [r, t];
      });
      tao('path', { d: `M${OX - 30} ${DAY - 20 * K} H${OX + OW + 70}`, style: `stroke:${DO};stroke-width:4;stroke-dasharray:10 7` }, svg);
      chu(svg, OX - 40, DAY - 20 * K + 8, 'mục tiêu 20', { 'text-anchor': 'end', 'font-size': 24, style: `fill:${DO};font-weight:800` });
      chu(svg, OX + OW / 2, DAY + 40, 'da_co', { 'font-size': 26, style: `fill:var(--mo);font-weight:800;font-family:${MONO}` });
      return st => {
        const dangLap = st >= 1 && st <= 7;
        C.sang(st === 0 ? 2 : dangLap ? 5 : 7); C.phu(st >= 1 ? 4 : -1);
        kq(st >= 8 ? 1 : 0, 600); hoi(st); so(st, dangLap ? 500 : 0);
        mo(dk.vien, st >= 1); mo(than.vien, dangLap, 300); mo(thoat.do, st >= 8, 300);
        khoiT.forEach(([r, t], k) => { dat(r, { o: st > k ? 1 : 0, tre: st - 1 === k ? 500 : 0 }); dat(t, { o: st > k ? 1 : 0, tre: st - 1 === k ? 500 : 0 }); });
      };
    },

    /* ===== break và continue ===== */
    'break-continue'(svg) {
      const C = maCode(svg, 0, 0, 780, [
        'don = [120, -1, 300, 0, 500]',
        'for gia_tri in don:',
        '    if gia_tri == -1:',
        '        continue          # đơn lỗi: bỏ qua',
        '    if gia_tri == 0:',
        '        print("Gặp 0: kết thúc ca")',
        '        break             # thoát hẳn',
        '    print("Xử lý đơn", gia_tri)',
      ], 25);
      const kq = ketQua(svg, 0, C.h + 30, 780, ['Xử lý đơn 120', 'Xử lý đơn 300', 'Gặp 0: kết thúc ca'], 28);
      const v = [120, -1, 300, 0, 500], B = 150, Y = 120, cx = i => 945 + i * 172;
      const hops = v.map((x, i) => { const n = o(svg, B, 96, x, { mau: XANH, fs: 38, mono: true }); dat(n, { x: cx(i), y: Y }); return n; });
      const tro = chiTo(svg, 'gia_tri');
      const nhan = [['✓ xử lý', LUC], ['↷ continue', CAM], ['✓ xử lý', LUC], ['■ break', DO], ['không xét', 'var(--mo)']];
      const tags = nhan.map(([t, m], i) => chu(svg, cx(i), Y + 100, t, { 'font-size': 28, style: `fill:${m};font-weight:800` }));
      const gt = nhieu(svg, 1290, 400, [
        ['Duyệt lần lượt từng đơn'],
        ['120: không phải -1, không phải 0', '→ chạy tới print: xử lý'],
        ['-1: gặp <tspan style="fill:' + CAM + '">continue</tspan>', '→ bỏ phần còn lại của vòng này,', 'sang đơn tiếp theo'],
        ['300: xử lý bình thường'],
        ['0: gặp <tspan style="fill:' + DO + '">break</tspan>', '→ thoát hẳn vòng lặp,', 'đơn 500 không được xét'],
      ], { 'font-size': 34, style: 'fill:var(--chu);font-weight:700' });
      const dongIn = [-1, 7, 3, 7, 6];
      return st => {
        C.sang(dongIn[st]); C.phu(st >= 1 ? 1 : -1);
        kq([0, 1, 1, 2, 3][st], 500); gt(st);
        dat(tro, { x: cx(Math.max(st - 1, 0)), y: Y - 50, o: st >= 1 ? 1 : 0 });
        hops.forEach((n, i) => { mo(n.vien, st - 1 === i); dat(n, { x: cx(i), y: Y, o: st >= 4 && i === 4 ? .3 : 1 }); });
        tags.forEach((t, i) => mo(t, i === 4 ? st >= 4 : st > i, 400));
      };
    },
  };
});
