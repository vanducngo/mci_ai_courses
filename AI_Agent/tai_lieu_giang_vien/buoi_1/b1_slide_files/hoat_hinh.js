/* Hoạt hình Buổi 1 khóa AI Agent (Dify). Khung dùng chung: _chung/slide_engine/hoat_hinh.js
   Mỗi hoạt hình: 'tên'(svg, w, h) dựng hình một lần, trả về hàm st => đặt trạng thái ở bước st.
   Case xuyên buổi: cửa hàng hạt dinh dưỡng Hạt Mầm (dữ liệu giả). */
HOAT_HINH(({ tao, g, chu, hop, dat, VANG, XANH, DO, LUC }) => {
  const MONO = 'Consolas,ui-monospace,monospace';
  const TIM = '#8b5cf6';
  const mo = (e, hien, tre = 0) => dat(e, { o: hien ? 1 : 0, tre });
  const an = e => { e.style.opacity = 0; return e; };
  let soMui = 0;

  // chữ nhiều dòng, cho phép <tspan> tô màu trong chuỗi
  function khoi(cha, x, y, dong, a = {}) {
    const t = chu(cha, x, y, '', a);
    dong.forEach((d, i) => {
      const sp = tao('tspan', { x, dy: i ? '1.35em' : 0 }, t);
      sp.innerHTML = d;
    });
    return t;
  }
  // nhiều chữ cùng chỗ, hiện một cái theo trạng thái
  function nhieu(cha, x, y, ds, a = {}) {
    const ts = ds.map(s => an(Array.isArray(s) ? khoi(cha, x, y, s, a) : chu(cha, x, y, s, a)));
    return (k, tre = 0) => ts.forEach((t, i) => dat(t, { o: i === k ? 1 : 0, tre }));
  }
  const TRAI = (fs, them = '') => ({ 'text-anchor': 'start', 'font-size': fs, style: `fill:var(--chu);${them}` });
  const MOT = (fs, them = '') => ({ 'text-anchor': 'start', 'font-size': fs, style: `fill:var(--mo);${them}` });

  // hộp chữ nhật đặt sẵn vị trí; .vien = lớp tô sáng vàng
  function nut(cha, x, y, w, h, { mau = 'var(--mo)', nen = 'var(--the)', day = 3, r = 16 } = {}) {
    const n = g(cha);
    hop(n, x, y, w, h, { rx: r, style: `fill:${nen};stroke:${mau};stroke-width:${day}` });
    n.vien = an(hop(n, x - 6, y - 6, w + 12, h + 12, { rx: r + 4, style: `fill:#ffd43b24;stroke:${VANG};stroke-width:6` }));
    return n;
  }
  function dauMui(svg) {
    const id = 'mt-ag' + (++soMui);
    const defs = tao('defs', {}, svg);
    const m = tao('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
    tao('path', { d: 'M0 0 L10 5 L0 10 z', style: 'fill:var(--mo)' }, m);
    return (cha, d, a = {}) => tao('path', { d, style: 'fill:none;stroke:var(--mo);stroke-width:4;stroke-linecap:round;stroke-linejoin:round', 'marker-end': `url(#${id})`, ...a }, cha);
  }
  // nét tô sáng chồng lên một đường
  const net = (cha, d, mau = VANG) => an(tao('path', { d, style: `fill:none;stroke:${mau};stroke-width:10;stroke-linecap:round;opacity:0` }, cha));
  // bong bóng chat nhiều dòng
  function bongBong(cha, x, y, w, dong, { fs = 22, mau = 'var(--mo)', nen = 'var(--the)', dam = 400 } = {}) {
    const lh = Math.round(fs * 1.38), h = dong.length * lh + 30;
    const b = g(cha);
    hop(b, x, y, w, h, { rx: 18, style: `fill:${nen};stroke:${mau};stroke-width:2.5` });
    khoi(b, x + 20, y + 15 + lh * .78, dong, TRAI(fs, `font-weight:${dam}`));
    b.h = h;
    return b;
  }
  // thanh ngang co giãn theo chiều ngang từ mép trái
  function thanh(cha, x, y, w, h, mau) {
    const r = tao('rect', { x, y, width: w, height: h, rx: 8, style: `fill:${mau}` }, cha);
    r.style.transformBox = 'fill-box';
    r.style.transformOrigin = '0 50%';
    r.style.transform = 'scaleX(0)';
    return k => { r.style.transform = `scaleX(${k})`; };
  }

  return {
    /* ===== 1. Một tin nhắn, bốn thế hệ ===== */
    'thehe'(svg) {
      // tin nhắn của khách
      hop(svg, 0, 0, 1740, 92, { rx: 22, style: 'fill:var(--the);stroke:var(--mo);stroke-width:2.5' });
      tao('circle', { cx: 50, cy: 46, r: 28, style: `fill:${XANH}` }, svg);
      chu(svg, 50, 56, 'K', { 'font-size': 28, style: 'fill:#fff;font-weight:800' });
      khoi(svg, 96, 56, ['<tspan style="fill:var(--mo)">23:07 · Khách nhắn fanpage:</tspan>  “Shop ơi đơn A123 của em 3 hôm rồi chưa tới, mai em cần mang đi đám cưới rồi 😢”'], TRAI(27, 'font-weight:600'));

      const W = 412, GAP = 30, Y0 = 130;
      const cot = [
        { ten: 'Chatbot kịch bản', phu: 'khớp từ khóa, câu soạn sẵn', buoc: ['Thấy chữ “đơn”', 'Gửi câu soạn sẵn'],
          tl: ['Để tra cứu đơn hàng,', 'vui lòng bấm vào đây 👉'], kl: 'Cứng nhắc', km: DO },
        { ten: 'Chatbot LLM', phu: 'gắn ChatGPT vào fanpage', buoc: ['Gọi AI 1 lần'],
          tl: ['Dạ đơn của chị chắc đang', 'trên đường giao rồi ạ,', 'chị yên tâm nha 🥰'], kl: 'Nói hay, không có thật', km: DO },
        { ten: 'Quy trình', phu: 'AI + công cụ, bước vẽ sẵn', buoc: ['Tra đơn A123', 'Trả lời theo mẫu'],
          tl: ['Đơn A123 đang ở kho', 'Bình Dương, dự kiến', 'giao sau 2 ngày ạ.'], kl: 'Đúng, nhưng chưa gỡ việc', km: VANG },
        { ten: 'Agent', phu: 'AI tự chọn bước tiếp theo', buoc: ['Tra đơn A123', 'Thấy: kẹt kho 2 ngày', 'Đọc chính sách giao gấp', 'Tạo phiếu hỏa tốc', 'Chờ quản lý duyệt'],
          tl: ['Đơn kẹt ở kho, em đã tạo', 'phiếu giao hỏa tốc. Quản lý', 'duyệt xong sẽ giao sáng mai ạ.'], kl: 'Làm được việc', km: LUC },
      ];
      const ds = cot.map((c, i) => {
        const x = i * (W + GAP), n = g(svg), phan = [];
        hop(n, x, Y0, W, 96, { rx: 16, style: `fill:var(--the);stroke:${c.km};stroke-width:3` });
        chu(n, x + W / 2, Y0 + 44, c.ten, { 'font-size': 32, style: 'fill:var(--chu);font-weight:800' });
        chu(n, x + W / 2, Y0 + 78, c.phu, { 'font-size': 21, style: 'fill:var(--mo)' });
        c.buoc.forEach((b, k) => {
          const p = g(n);
          hop(p, x + 30, Y0 + 120 + k * 56, W - 60, 44, { rx: 22, style: 'fill:none;stroke:var(--mo);stroke-width:2;stroke-dasharray:6 5' });
          chu(p, x + W / 2, Y0 + 150 + k * 56, b, { 'font-size': 22, style: 'fill:var(--chu);font-weight:600' });
          if (k) tao('path', { d: `M${x + W / 2} ${Y0 + 112 + k * 56} v-4`, style: 'stroke:var(--mo);stroke-width:3' }, p);
          phan.push(p);
        });
        const tl = bongBong(n, x, Y0 + 420, W, c.tl, { fs: 22, mau: c.km });
        const kl = g(n);
        hop(kl, x + 40, Y0 + 570, W - 80, 54, { rx: 27, style: `fill:${c.km}22;stroke:${c.km};stroke-width:3` });
        chu(kl, x + W / 2, Y0 + 606, c.kl, { 'font-size': 25, style: `fill:var(--chu);font-weight:800` });
        phan.push(tl, kl);
        return { n, phan };
      });
      return st => {
        st = Math.min(st, 4);
        ds.forEach(({ n, phan }, i) => {
          const hien = st >= i + 1;
          mo(n, hien);
          phan.forEach((p, k) => dat(p, { o: hien ? 1 : 0, y: hien ? 0 : 14, tre: hien ? 250 + k * 330 : 0 }));
        });
      };
    },

    /* ===== 2. Vòng lặp Nhận thức → Suy luận → Hành động ===== */
    'vonglap'(svg) {
      const mt = dauMui(svg);
      const CX = 330, CY = 400, R = 250;
      const GOC = [-90, 30, 150], TEN = ['Nhận thức', 'Suy luận', 'Hành động'], PHU = ['nhìn, đọc, nghe', 'LLM nghĩ, lên kế hoạch', 'gọi công cụ, trả lời'];
      const MAU = [XANH, VANG, LUC];
      const toa = a => [CX + R * Math.cos(a * Math.PI / 180), CY + R * Math.sin(a * Math.PI / 180)];
      for (let i = 0; i < 3; i++) {
        const [x1, y1] = toa(GOC[i] + 34), [x2, y2] = toa(GOC[i] + 120 - 34);
        mt(svg, `M${x1} ${y1} A${R} ${R} 0 0 1 ${x2} ${y2}`);
      }
      const nuts = GOC.map((a, i) => {
        const [x, y] = toa(a), n = nut(svg, x - 140, y - 52, 280, 104, { mau: MAU[i] });
        chu(n, x, y - 4, TEN[i], { 'font-size': 32, style: 'fill:var(--chu);font-weight:800' });
        chu(n, x, y + 30, PHU[i], { 'font-size': 20, style: 'fill:var(--mo)' });
        return n;
      });
      const vong = nhieu(svg, CX, CY + 20, ['', 'Vòng 1', 'Vòng 2', 'Vòng 3'], { 'font-size': 46, style: 'fill:var(--chu);font-weight:800' });
      const cham = tao('circle', { cx: 0, cy: 0, r: 15, style: `fill:${DO};stroke:#fff;stroke-width:4` }, svg);
      dat(cham, { x: toa(-90)[0] - 150, y: toa(-90)[1], o: 0 });
      const ket = an(khoi(svg, 0, 712, ['ChatGPT thường: <tspan style="font-weight:800">1 vòng</tspan>.', 'Agent: <tspan style="font-weight:800">lặp đến khi xong việc</tspan>.'], TRAI(30, 'font-weight:600')));

      // nhật ký
      const LX = 720, LW = 1020;
      hop(svg, LX, 0, LW, 780, { rx: 18, style: 'fill:var(--the);stroke:var(--mo);stroke-width:2;opacity:.9' });
      chu(svg, LX + 30, 46, 'NHẬT KÝ CỦA AGENT · đơn A123', { 'text-anchor': 'start', 'font-size': 20, 'letter-spacing': 3, style: 'fill:var(--mo);font-weight:600' });
      const NK = [
        'Khách: “Đơn A123 chưa tới, mai em cần gấp”',
        'Cần biết đơn đang ở đâu → dùng công cụ tra đơn',
        '<tspan style="font-family:' + MONO + '">tra_don("A123")</tspan>',
        'Kết quả: kẹt ở kho Bình Dương, trễ 2 ngày',
        'Khách cần gấp → xem chính sách giao gấp',
        'Đọc tài liệu “Chính sách giao hàng”',
        'Lỗi do kho → được giao hỏa tốc miễn phí',
        'Đủ thông tin. Tạo đơn hỏa tốc là việc GHI → cần duyệt',
        'Tạo phiếu chờ duyệt + nhắn khách',
      ];
      const dong = NK.map((t, k) => {
        const y = 80 + k * 72 + Math.floor(k / 3) * 12, n = g(svg), i = k % 3;
        n.nen = an(hop(n, LX + 14, y - 4, LW - 28, 64, { rx: 12, style: `fill:#ffd43b2a;stroke:${VANG};stroke-width:3` }));
        hop(n, LX + 30, y + 8, 168, 42, { rx: 21, style: `fill:${MAU[i]}26;stroke:${MAU[i]};stroke-width:2.5` });
        chu(n, LX + 114, y + 37, TEN[i], { 'font-size': 21, style: 'fill:var(--chu);font-weight:700' });
        khoi(n, LX + 220, y + 38, [t], TRAI(24, 'font-weight:500'));
        an(n);
        return n;
      });
      return st => {
        const k = Math.min(st, 9), i = (k - 1) % 3;
        nuts.forEach((n, j) => mo(n.vien, k > 0 && k < 10 && j === i && st < 10, 300));
        const [x, y] = k ? toa(GOC[i]) : toa(-90);
        dat(cham, { x: k ? x : x - 150, y: k ? y - 60 : y, o: k ? 1 : 0 });
        vong(k ? Math.ceil(k / 3) : 0, 200);
        dong.forEach((n, j) => { dat(n, { o: j < k ? 1 : 0, x: j < k ? 0 : 30, tre: j === k - 1 ? 300 : 0 }); mo(n.nen, j === k - 1 && st < 10, 300); });
        mo(ket, st >= 10);
      };
    },

    /* ===== 3. LLM đoán chữ tiếp theo ===== */
    'doanchu'(svg) {
      const CAU = [
        'Cửa hàng mở cửa từ 8 giờ sáng đến',
        '1.250.000 + 3.480.000 + 925.000 =',
        'Theo chính sách của shop, khách được đổi trả trong',
      ];
      const UNG = [
        [['10 giờ tối', .62], ['9 giờ tối', .21], ['22h', .09], ['nửa đêm', .03]],
        [['5.605.000', .41], ['5.655.000', .33], ['5.665.000', .14], ['5.555.000', .07]],
        [['7 ngày', .38], ['30 ngày', .27], ['15 ngày', .22], ['3 ngày', .08]],
      ];
      // st → [kịch bản, thanh mọc chưa, chọn ô nào, màu chữ điền]
      const TT = [[0, 0, -1], [0, 1, -1], [0, 1, 0, LUC], [0, 1, 1, LUC], [1, 1, -1], [1, 1, 0, DO], [2, 1, -1], [2, 1, 1, DO]];
      chu(svg, 0, 28, 'ĐẦU VÀO', { 'text-anchor': 'start', 'font-size': 19, 'letter-spacing': 3, style: 'fill:var(--mo);font-weight:600' });
      const cau = nhieu(svg, 0, 90, TT.map(([c, , k, m]) => [CAU[c] + ' <tspan style="fill:' + (k < 0 ? 'var(--mo)' : m) + ';font-weight:800">' + (k < 0 ? '_____ ?' : UNG[c][k][0]) + '</tspan>']), TRAI(40, 'font-weight:600'));
      const lan = nhieu(svg, 1740, 28, ['', '', '', 'LẦN CHẠY THỨ 2, CÙNG CÂU', '', '', '', ''], { 'text-anchor': 'end', 'font-size': 19, 'letter-spacing': 3, style: `fill:${DO};font-weight:700` });

      // LLM bên phải
      const LX = 1330;
      const llm = nut(svg, LX, 170, 410, 300, { mau: TIM });
      chu(llm, LX + 205, 270, 'LLM', { 'font-size': 64, style: `fill:${TIM};font-weight:800` });
      khoi(llm, LX + 205, 330, ['Không tra cứu, không tính.', 'Chỉ đoán chữ tiếp theo', 'có xác suất cao.'], { 'font-size': 24, style: 'fill:var(--chu)' });

      const bo = UNG.map(ds => {
        const n = an(g(svg));
        const hang = ds.map(([t, p], i) => {
          const y = 180 + i * 78;
          chu(n, 270, y + 38, t, { 'text-anchor': 'end', 'font-size': 32, style: 'fill:var(--chu);font-weight:700' });
          hop(n, 295, y + 6, 820, 46, { rx: 8, style: 'fill:var(--mo);opacity:.12;stroke:none' });
          const len = thanh(n, 295, y + 6, 820 * p / .7, 46, i ? XANH : TIM);
          const pt = an(chu(n, 310 + 820 * p / .7, y + 40, Math.round(p * 100) + '%', { 'text-anchor': 'start', 'font-size': 28, style: 'fill:var(--chu);font-weight:800' }));
          const v = an(hop(n, -10, y - 2, 1140, 62, { rx: 12, style: `fill:#ffd43b22;stroke:${VANG};stroke-width:4` }));
          return { len, pt, v };
        });
        return { n, hang };
      });
      const loi = nhieu(svg, 0, 560, [
        ['LLM đọc câu, rồi đoán chữ tiếp theo.'],
        ['Mỗi khả năng có một xác suất.'],
        ['Thường chọn khả năng cao nhất...'],
        ['...nhưng hỏi lại có thể ra khác.', '<tspan style="fill:var(--mo);font-weight:400">Cùng câu, 2 lần chạy, 2 kết quả → phải thử trên nhiều câu, nhiều lần.</tspan>'],
        ['Phép cộng cũng chỉ là đoán chữ.'],
        ['<tspan style="fill:' + DO + '">Sai 50.000đ</tspan>, mà nói rất tự tin. Đúng là 5.655.000.', '<tspan style="fill:var(--mo);font-weight:400">→ Việc tính toán quan trọng: để máy tính làm (ô Mã, Buổi 4).</tspan>'],
        ['Shop chưa từng đưa chính sách cho nó.'],
        ['Nó vẫn điền một con số <tspan style="fill:' + DO + '">nghe rất hợp lý</tspan>.', '<tspan style="fill:var(--mo);font-weight:400">→ Đưa tài liệu cho nó (Buổi 2) + dặn: “không có thông tin thì nói không biết”.</tspan>'],
      ], TRAI(36, 'font-weight:700'));
      return st => {
        st = Math.min(st, 7);
        const [c, moc, k] = TT[st];
        cau(st, 150); lan(st); loi(st, 250);
        bo.forEach((b, j) => {
          mo(b.n, j === c);
          b.hang.forEach((h, i) => {
            h.len(j === c && moc ? 1 : 0);
            mo(h.pt, j === c && moc, 600);
            mo(h.v, j === c && i === k, 300);
          });
        });
        mo(llm.vien, st > 0, 0);
      };
    },

    /* ===== 4. Bàn làm việc của LLM (cửa sổ ngữ cảnh) ===== */
    'banlam'(svg) {
      const DX = 400, DY = 60, DW = 960, DH = 520;
      hop(svg, DX, DY, DW, DH, { rx: 22, style: `fill:${VANG}12;stroke:${VANG};stroke-width:4` });
      chu(svg, DX + 24, DY + 40, 'BÀN LÀM VIỆC CỦA LLM  ·  cửa sổ ngữ cảnh', { 'text-anchor': 'start', 'font-size': 20, 'letter-spacing': 3, style: `fill:var(--mo);font-weight:700` });
      // LLM
      const llm = nut(svg, 1460, 200, 280, 220, { mau: TIM });
      chu(llm, 1600, 290, 'LLM', { 'font-size': 56, style: `fill:${TIM};font-weight:800` });
      khoi(llm, 1600, 340, ['đọc TOÀN BỘ bàn', 'ở mỗi lượt'], { 'font-size': 22, style: 'fill:var(--chu)' });
      tao('path', { d: `M${DX + DW + 10} 310 H1450`, style: `stroke:${TIM};stroke-width:4;stroke-dasharray:10 8` }, svg);

      const giay = (x, y, w, h, nhan, dong, mau) => {
        const n = g(svg);
        hop(n, x, y, w, h, { rx: 12, style: `fill:var(--the);stroke:${mau};stroke-width:3` });
        chu(n, x + 18, y + 32, nhan, { 'text-anchor': 'start', 'font-size': 18, 'letter-spacing': 2, style: `fill:${mau};font-weight:800` });
        khoi(n, x + 18, y + 66, dong, TRAI(22));
        return n;
      };
      const P = [
        giay(DX + 30, DY + 70, 420, 170, 'PERSONA · 600 token', ['Bạn là trợ lý bán hàng của', 'Hạt Mầm. Xưng “em”, gọi', '“anh/chị”. Bảng giá: ...'], TIM),
        giay(DX + 480, DY + 70, 450, 80, 'LƯỢT 1 · KHÁCH', ['Hạt điều giá bao nhiêu?'], XANH),
        giay(DX + 480, DY + 160, 450, 80, 'LƯỢT 1 · TRẢ LỜI', ['Dạ 189.000đ hộp 500g ạ.'], LUC),
        giay(DX + 480, DY + 250, 450, 80, 'LƯỢT 2 · KHÁCH', ['Mua 2 hộp có free ship không?'], XANH),
        giay(DX + 30, DY + 250, 420, 140, 'TÀI LIỆU · 900 token', ['Chính sách giao hàng (trích):', 'miễn phí giao từ 300.000đ'], VANG),
      ];
      const ngoai = g(svg);
      [['Bảng giá mới', 'cập nhật hôm qua'], ['Tin nhắn tuần trước', 'của khách này'], ['File trong Drive', 'chưa ai đưa vào']].forEach(([a, b], i) => {
        hop(ngoai, 0, 90 + i * 150, 340, 120, { rx: 12, style: 'fill:none;stroke:var(--mo);stroke-width:2.5;stroke-dasharray:8 7' });
        chu(ngoai, 170, 140 + i * 150, a, { 'font-size': 26, style: 'fill:var(--mo);font-weight:700' });
        chu(ngoai, 170, 176 + i * 150, b, { 'font-size': 21, style: 'fill:var(--mo)' });
      });
      chu(ngoai, 170, 60, 'NGOÀI BÀN', { 'font-size': 20, 'letter-spacing': 3, style: `fill:${DO};font-weight:800` });
      tao('path', { d: 'M20 80 L320 540 M320 80 L20 540', style: `stroke:${DO};stroke-width:4;opacity:.3` }, ngoai);
      an(ngoai);

      // đồng hồ token
      chu(svg, DX, DY + DH + 52, 'Lượt này gửi cho LLM:', { 'text-anchor': 'start', 'font-size': 26, style: 'fill:var(--mo);font-weight:600' });
      const so = nhieu(svg, DX + 290, DY + DH + 52, ['0 token', '600 token', '640 token', '1.645 token'], TRAI(28, `font-weight:800;font-family:${MONO}`));
      hop(svg, DX, DY + DH + 74, DW, 26, { rx: 13, style: 'fill:var(--mo);opacity:.15;stroke:none' });
      const vach = thanh(svg, DX, DY + DH + 74, DW, 26, VANG);
      const loi = nhieu(svg, 0, 740, [
        'Mỗi lần trả lời, LLM chỉ nhìn thấy những gì đang nằm trên bàn.',
        'Persona được đặt lên bàn ở mọi lượt.',
        'Lượt 1: Persona + câu hỏi → trả lời.',
        'Lượt 2: gửi lại cả lượt 1 + câu mới + tài liệu liên quan.',
        'Không nằm trên bàn thì với LLM là không tồn tại, dù nó ở ngay trong công ty.',
        '“Bộ nhớ” = hệ thống gửi lại lịch sử. Mỗi chữ trên bàn đều tính tiền, ở mọi lượt.',
      ], TRAI(32, 'font-weight:700'));
      const LUC_HIEN = [1, 2, 2, 3, 3];   // giấy i hiện từ bước nào
      return st => {
        st = Math.min(st, 5);
        P.forEach((p, i) => dat(p, { o: st >= LUC_HIEN[i] ? 1 : 0, y: st >= LUC_HIEN[i] ? 0 : -60, tre: (i === 2 || i === 4) ? 700 : 0 }));
        mo(ngoai, st >= 4);
        const k = [0, 1, 2, 3, 3, 3][st];
        so(k, 300); vach([0, 600, 640, 1645][k] / 2000);
        mo(llm.vien, st === 2 || st === 3, 400);
        loi(st, 200);
      };
    },

    /* ===== 5. Chọn kiểu: Chatbot, Quy trình hay Agent ===== */
    'chonloai'(svg) {
      const mt = dauMui(svg);
      const sang = {};
      const hopChu = (ten, x, y, w, h, dong, mau, fs = 28) => {
        const n = nut(svg, x - w / 2, y - h / 2, w, h, { mau, nen: mau === 'var(--mo)' ? 'var(--the)' : mau + '1f' });
        khoi(n, x, y - (dong.length - 1) * fs * .67 + fs * .35, dong, { 'font-size': fs, style: 'fill:var(--chu);font-weight:800' });
        sang[ten] = n.vien;
      };
      const canh = (ten, d, nhan, lx, ly) => {
        mt(svg, d);
        khoi(svg, lx, ly, nhan, { 'font-size': 23, style: 'fill:var(--mo);font-weight:700' });
        sang[ten] = net(svg, d);
      };
      const Q1 = [1010, 70], Q2 = [1290, 330], L = [[560, 610], [1010, 610], [1570, 610]];
      canh('a', `M${Q1[0] - 120} ${Q1[1] + 55} L${L[0][0] + 60} ${L[0][1] - 60}`, ['Trả lời', 'người hỏi'], 690, 300);
      canh('b', `M${Q1[0] + 90} ${Q1[1] + 55} L${Q2[0] - 40} ${Q2[1] - 60}`, ['Làm ra', 'sản phẩm'], 1330, 185);
      canh('c', `M${Q2[0] - 90} ${Q2[1] + 55} L${L[1][0] + 40} ${L[1][1] - 60}`, ['Có'], 1100, 470);
      canh('d', `M${Q2[0] + 90} ${Q2[1] + 55} L${L[2][0] - 40} ${L[2][1] - 60}`, ['Không, mỗi', 'lần một kiểu'], 1640, 440);
      hopChu('Q1', Q1[0], Q1[1], 720, 110, ['Việc chính là trả lời người hỏi,', 'hay làm ra một sản phẩm?'], 'var(--mo)', 28);
      hopChu('Q2', Q2[0], Q2[1], 620, 110, ['Các bước có biết trước,', 'lần nào cũng vậy?'], 'var(--mo)', 28);
      hopChu('L0', L[0][0], L[0][1], 360, 110, ['Chatbot', '(Dòng trò chuyện)'], XANH, 28);
      hopChu('L1', L[1][0], L[1][1], 360, 110, ['Quy trình', '(Workflow)'], LUC, 28);
      hopChu('L2', L[2][0], L[2][1], 360, 110, ['Agent', '(ô Agent)'], TIM, 28);
      [['nhiều lượt, nhớ hội thoại'], ['chạy một lèo, ổn định, rẻ'], ['linh hoạt, khó đoán, tốn hơn']].forEach((t, i) =>
        khoi(svg, L[i][0], L[i][1] + 100, t, { 'font-size': 24, style: 'fill:var(--mo);font-weight:600' }));

      // thẻ việc
      hop(svg, 0, 0, 440, 230, { rx: 18, style: 'fill:var(--the);stroke:var(--nhan);stroke-width:3' });
      chu(svg, 26, 40, 'VIỆC CẦN GIAO', { 'text-anchor': 'start', 'font-size': 19, 'letter-spacing': 3, style: 'fill:var(--mo);font-weight:700' });
      const viec = nhieu(svg, 26, 96, [
        ['Bấm để thử 4 việc'],
        ['Trả lời khách hỏi giá,', 'chính sách trên fanpage'],
        ['Sáng thứ Hai tổng hợp', 'doanh thu tuần, gửi sếp'],
        ['Tìm hiểu đối thủ mới:', 'tự tìm web, đọc, tổng hợp', 'mỗi lần khác nhau'],
        ['<tspan style="fill:var(--nhan)">LAB HÔM NAY</tspan>: đọc tin nhắn', 'khách, phân loại, soạn', 'trả lời nháp'],
      ], TRAI(28, 'font-weight:700'));
      const DUONG = [[], ['Q1', 'a', 'L0'], ['Q1', 'b', 'Q2', 'c', 'L1'], ['Q1', 'b', 'Q2', 'd', 'L2'], ['Q1', 'b', 'Q2', 'c', 'L1']];
      return st => {
        st = Math.min(st, 4);
        const d = DUONG[st];
        viec(st);
        Object.keys(sang).forEach(k => { const i = d.indexOf(k); dat(sang[k], { o: i < 0 ? 0 : 1, tre: i < 0 ? 0 : 200 + i * 260 }); });
      };
    },

    /* ===== 6. Biến chạy qua các ô ===== */
    'bien'(svg) {
      const mt = dauMui(svg);
      const Y = 110;
      // ô Bắt đầu
      const bd = nut(svg, 0, Y, 380, 330, { mau: XANH });
      chu(bd, 30, Y + 52, '▶  Bắt đầu', TRAI(30, 'font-weight:800'));
      chu(bd, 30, Y + 112, 'Biến đầu vào', MOT(20, 'letter-spacing:2px;font-weight:600'));
      chu(bd, 30, Y + 156, 'tin_nhan', TRAI(28, `font-family:${MONO};fill:${XANH};font-weight:700`));
      hop(bd, 30, Y + 182, 320, 110, { rx: 12, style: 'fill:none;stroke:var(--mo);stroke-width:2;stroke-dasharray:7 6' });
      // ô LLM
      const LX = 520, LW = 700;
      const llm = nut(svg, LX, Y - 70, LW, 520, { mau: TIM });
      chu(llm, LX + 30, Y - 16, '✦  Soạn trả lời  (LLM)', TRAI(30, 'font-weight:800'));
      chu(llm, LX + 30, Y + 36, 'SYSTEM', MOT(20, 'letter-spacing:2px;font-weight:700'));
      hop(llm, LX + 30, Y + 50, LW - 60, 70, { rx: 10, style: 'fill:var(--mo);opacity:.10;stroke:none' });
      chu(llm, LX + 50, Y + 95, 'Bạn là trợ lý bán hàng của Hạt Mầm...', MOT(24));
      chu(llm, LX + 30, Y + 162, 'USER', MOT(20, 'letter-spacing:2px;font-weight:700'));
      hop(llm, LX + 30, Y + 176, LW - 60, 110, { rx: 10, style: 'fill:var(--mo);opacity:.10;stroke:none' });
      const giu = g(llm);
      hop(giu, LX + 50, Y + 200, 360, 48, { rx: 10, style: `fill:${XANH}22;stroke:${XANH};stroke-width:2.5` });
      chu(giu, LX + 70, Y + 233, '{x}  Bắt đầu / tin_nhan', TRAI(24, `font-weight:700;font-family:${MONO}`));
      chu(llm, LX + 30, Y + 340, 'Biến đầu ra', MOT(20, 'letter-spacing:2px;font-weight:600'));
      chu(llm, LX + 30, Y + 380, 'text', TRAI(28, `font-family:${MONO};fill:${TIM};font-weight:700`));
      // ô Đầu ra
      const OX = 1360;
      const dr = nut(svg, OX, Y, 380, 330, { mau: LUC });
      chu(dr, OX + 30, Y + 52, '■  Đầu ra', TRAI(30, 'font-weight:800'));
      chu(dr, OX + 30, Y + 112, 'Biến kết quả', MOT(20, 'letter-spacing:2px;font-weight:600'));
      khoi(dr, OX + 30, Y + 150, ['<tspan style="fill:' + LUC + '">tra_loi_tu_van</tspan>'], TRAI(26, `font-family:${MONO};font-weight:700`));
      chu(dr, OX + 30, Y + 360, '← lấy từ Soạn trả lời / text', MOT(21, `font-family:${MONO}`));
      hop(dr, OX + 30, Y + 178, 330, 130, { rx: 12, style: 'fill:none;stroke:var(--mo);stroke-width:2;stroke-dasharray:7 6' });
      mt(svg, `M384 ${Y + 165} H${LX - 8}`);
      mt(svg, `M${LX + LW + 4} ${Y + 165} H${OX - 8}`);

      // các mẩu dữ liệu di chuyển
      const goc = an(g(svg));
      bongBong(goc, 40, Y + 190, 300, ['Shop còn hạt điều', 'không ạ?'], { fs: 24, mau: XANH, nen: XANH + '22', dam: 600 });
      const vao = g(svg);
      bongBong(vao, 0, 0, 300, ['Shop còn hạt điều', 'không ạ?'], { fs: 24, mau: XANH, nen: XANH + '22', dam: 600 });
      const ra = g(svg);
      bongBong(ra, 0, 0, 300, ['Dạ còn ạ! Hạt điều', 'rang muối 500g giá', '189.000đ ạ.'], { fs: 22, mau: TIM, nen: TIM + '22', dam: 600 });
      const P = { bd: [40, Y + 190], llm: [LX + 50, Y + 183], ra: [LX + 370, Y + 316], dr: [OX + 40, Y + 186] };
      const loi = nhieu(svg, 0, 700, [
        'Ba ô, hai dây nối. Dữ liệu chạy từ trái sang phải.',
        'Người dùng gõ tin nhắn → ô Bắt đầu cất vào biến tin_nhan.',
        'Ô LLM lấy biến của ô trước: trong ô USER gõ / rồi chọn Bắt đầu → tin_nhan.',
        'LLM đọc SYSTEM + USER, viết câu trả lời vào biến text.',
        'Ô Đầu ra lấy text của ô LLM, đặt tên tra_loi_tu_van, trả cho người dùng.',
        'Biến = cái hộp có tên. Ô sau chỉ dùng được biến của ô đứng trước nó.',
      ], TRAI(32, 'font-weight:700'));
      return st => {
        st = Math.min(st, 5);
        const v = st <= 1 ? P.bd : P.llm;
        dat(vao, { x: v[0], y: v[1] + (st === 0 ? -40 : 0), o: st >= 1 ? 1 : 0, s: st >= 2 ? .92 : 1 });
        mo(giu, st < 2, 500); mo(goc, st >= 2, 600);
        const r = st >= 4 ? P.dr : P.ra;
        dat(ra, { x: r[0], y: r[1] + (st < 3 ? 30 : 0), o: st >= 3 ? 1 : 0, tre: st === 3 ? 700 : 0 });
        mo(bd.vien, st === 1); mo(llm.vien, st === 2 || st === 3, 300); mo(dr.vien, st === 4, 300);
        loi(st, 200);
      };
    },

    /* ===== 7. Chạy quy trình v2 với 3 tin nhắn ===== */
    'quytrinh'(svg) {
      const mt = dauMui(svg);
      const sang = {};
      const H = 96, ROW = [90, 300, 510];
      const o = (ten, x, y, w, dong, mau) => {
        const n = nut(svg, x, y - H / 2, w, H, { mau, nen: mau + '14' });
        khoi(n, x + 24, y - (dong.length - 1) * 16 + 10, dong, TRAI(dong.length > 1 ? 24 : 27, 'font-weight:800'));
        sang[ten] = n.vien;
      };
      const day = (ten, d, nhan, lx, ly) => {
        mt(svg, d);
        if (nhan) chu(svg, lx, ly, nhan, { 'font-size': 21, style: 'fill:var(--mo);font-weight:700' });
        sang[ten] = net(svg, d);
      };
      o('S', 0, ROW[1], 230, ['▶ Bắt đầu', '<tspan style="font-size:20px;font-weight:600;fill:var(--mo)">tin_nhan</tspan>'], XANH);
      o('C', 330, ROW[1], 300, ['◆ Phân loại', 'câu hỏi'], VANG);
      day('e0', `M234 ${ROW[1]} H322`);
      const LLM = [['Tư vấn bán hàng'], ['Báo quản lý'], ['Trả lời lịch sự']], LOP = ['Hỏi sản phẩm, giá', 'Khiếu nại', 'Khác'];
      const BIEN = ['tra_loi_tu_van', 'bao_cao_khieu_nai', 'tra_loi_khac'];
      ROW.forEach((y, i) => {
        day('c' + i, `M634 ${ROW[1]} C 700 ${ROW[1]}, 700 ${y}, 790 ${y}`, LOP[i], 905, y - 58);
        o('L' + i, 800, y, 330, ['✦ ' + LLM[i][0]], TIM);
        day('d' + i, `M1134 ${y} H1222`);
        o('O' + i, 1230, y, 510, ['■ Đầu ra', `<tspan style="font-size:20px;font-weight:600;fill:var(--mo);font-family:${MONO}">${BIEN[i]}</tspan>`], LUC);
      });
      // khung kết quả
      hop(svg, 0, 600, 1740, 180, { rx: 16, style: 'fill:var(--the);stroke:var(--mo);stroke-width:2' });
      chu(svg, 24, 636, 'TIN NHẮN', { 'text-anchor': 'start', 'font-size': 18, 'letter-spacing': 3, style: 'fill:var(--mo);font-weight:700' });
      chu(svg, 24, 712, 'KẾT QUẢ', { 'text-anchor': 'start', 'font-size': 18, 'letter-spacing': 3, style: 'fill:var(--mo);font-weight:700' });
      const tin = nhieu(svg, 180, 640, ['Bấm để chạy 3 tin nhắn mẫu',
        '“Hạt điều rang muối 500g giá bao nhiêu shop?”',
        '“Hôm qua nhận hộp hạnh nhân bị ẩm mốc, quá thất vọng!”',
        '“Shop có tuyển cộng tác viên không ạ?”'], TRAI(28, 'font-weight:700'));
      const kq = nhieu(svg, 180, 716, ['',
        ['Dạ hạt điều rang muối 500g giá 189.000đ ạ. Đơn từ 300.000đ được miễn phí giao,', 'chị muốn lấy mấy hộp để em lên đơn ạ?'],
        ['<tspan style="fill:' + DO + ';font-weight:800">KHIẾU NẠI</tspan> · Hạnh nhân · bị ẩm mốc · mức độ: CAO · đề xuất: gọi lại khách trong 2 giờ.', '<tspan style="fill:var(--mo)">Không tự trả lời khách: quản lý xử lý.</tspan>'],
        ['Dạ câu này em xin phép chuyển cho quản lý, shop sẽ phản hồi chị sớm ạ.'],
      ], TRAI(24, 'font-weight:500'));
      return st => {
        st = Math.min(st, 3);
        const i = st - 1;
        const d = st ? ['S', 'e0', 'C', 'c' + i, 'L' + i, 'd' + i, 'O' + i] : [];
        Object.keys(sang).forEach(k => { const j = d.indexOf(k); dat(sang[k], { o: j < 0 ? 0 : 1, tre: j < 0 ? 0 : j * 260 }); });
        tin(st); kq(st, d.length * 260);
      };
    },
  };
});
