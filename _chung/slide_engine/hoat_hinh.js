/* Khung hoạt hình giải thích khái niệm. Nạp TRƯỚC file hoạt hình của deck và trước engine.js; kèm hoat_hinh.css.
   Trong slide: <div class="hh" data-hh="tên" style="left;top;width;height"></div>
   Trong file của deck:
     HOAT_HINH(({ tao, g, chu, hop, dat }) => ({
       'tên'(svg, w, h, el) { ...dựng hình một lần...; return st => { ...đặt trạng thái ở bước st... }; }
     }));
   Số lần bấm của slide lấy từ data-s trong HTML (chú thích, hoặc <i data-s="n"></i> nếu không có chữ).
   Chuyển động do CSS transition lo: chỉ cần đặt trạng thái, bấm lùi tự chạy ngược, ?still và ?pdf hiện thẳng kết quả. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const VANG = '#eda900', XANH = '#2f7fc1', DO = '#e5533d', LUC = '#1f9d6b';
  const tinh = () => /[?&](still|pdf)\b/.test(location.search);

  function tao(tag, a = {}, cha) {
    const e = document.createElementNS(NS, tag);
    for (const k in a) k === 'text' ? e.textContent = a[k] : e.setAttribute(k, a[k]);
    cha && cha.appendChild(e);
    return e;
  }
  const g = (cha, a) => tao('g', a, cha);
  const chu = (cha, x, y, t, a = {}) => tao('text', { x, y, text: t, 'text-anchor': 'middle', 'font-size': 26, style: 'fill:var(--chu)', ...a }, cha);
  const hop = (cha, x, y, w, h, a = {}) => tao('rect', { x, y, width: w, height: h, rx: 16, style: 'fill:var(--the);stroke:var(--mo);stroke-width:2', ...a }, cha);
  // đặt vị trí / độ mờ, có thể trễ (ms)
  function dat(e, { x = 0, y = 0, s = 1, r = 0, o = 1, tre = 0 }) {
    e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
    e.style.opacity = o;
    e.style.transitionDelay = tre + 'ms';
  }
  // số ngẫu nhiên lặp lại được, để lần nào mở cũng giống nhau
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const cu = { tao, g, chu, hop, dat, rng, tinh, VANG, XANH, DO, LUC };
  window.HOAT_HINH = dung => {
    const ds = dung(cu);
    document.querySelectorAll('.hh').forEach(el => {
      if (!ds[el.dataset.hh]) return;
      const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
      const svg = tao('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h }, el);
      el._ve = ds[el.dataset.hh](svg, w, h, el);
      el._ve(0);
    });
  };
  document.addEventListener('buoc', e => e.detail.slide.querySelectorAll('.hh').forEach(el => el._ve && el._ve(e.detail.st)));
})();
