/* Cửa sổ thuyết minh cho giảng viên (tùy chọn). Phím N mở/đưa lên trước; cửa sổ tự theo slide đang chiếu.
   Deck nạp: bN_slide_files/thuyetminh.js (window.TM = {notes: {số slide: '<li>…'}, moc: [[từ, đến, tên, mốc, thời lượng]]}),
   rồi file này, TRƯỚC engine.js. Không bấm N thì deck không đổi gì. */
(() => {
  const TM = window.TM; if (!TM) return;
  let win = null, last = null, t0 = 0, timer = 0;
  const KEYS = ['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter', 'ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace', 'Home', 'End'];
  const CSS = 'body{margin:0;background:#14151c;color:#eceef4;font:var(--co,22px)/1.55 "Segoe UI",sans-serif}' +
    'header{position:sticky;top:0;background:#20222d;padding:10px 24px;display:flex;gap:18px;justify-content:space-between;font-size:.8em;color:#a9adbd}' +
    'header b{color:#ff9f43}main{padding:6px 24px 90px}h1{font-size:1.25em;margin:14px 0 6px}' +
    'ul{padding-left:1.1em;margin:0}li{margin:0 0 .55em}li.con{margin-left:1.2em}code{background:#ffffff18;border-radius:5px;padding:0 5px;font-size:.9em}' +
    'footer{position:fixed;bottom:0;left:0;right:0;background:#20222d;padding:10px 24px;font-size:.75em;color:#a9adbd}';
  const hai = n => String(n).padStart(2, '0');
  const tenSlide = s => s ? (s.dataset.title || s.querySelector('.h')?.firstChild?.textContent || s.querySelector('.ten')?.textContent || '') : '';
  function clock() {
    if (!win || win.closed) return clearInterval(timer);
    const s = Math.floor((Date.now() - t0) / 1000), d = new Date();
    win.document.getElementById('gio').textContent = `${hai(d.getHours())}:${hai(d.getMinutes())} · đã mở ${hai(Math.floor(s / 3600))}:${hai(Math.floor(s / 60) % 60)}`;
  }
  function draw() {
    if (!win || win.closed || !last) return;
    const slides = [...document.querySelectorAll('.slide')], i = slides.indexOf(last.slide), n = i + 1, $ = id => win.document.getElementById(id);
    const max = Math.max(0, ...[...last.slide.querySelectorAll('[data-s]')].map(e => +e.dataset.s));
    const p = TM.moc.find(m => n >= m[0] && n <= (m[1] || m[0]));
    $('so').innerHTML = `Slide <b>${n}</b>/${slides.length}` + (max ? ` · đã bấm <b>${last.st}</b>/${max}` : '');
    $('ten').textContent = tenSlide(last.slide);
    const ul = $('noidung'), html = TM.notes[n] || '<li>Slide này không có lời giảng.</li>';
    if (ul.dataset.n !== String(n)) { ul.innerHTML = html; ul.dataset.n = n; win.scrollTo(0, 0); }
    $('sau').textContent = (slides[i + 1] ? `Tiếp theo: ${n + 1}. ${tenSlide(slides[i + 1])}` : 'Slide cuối') +
      (p ? ` · ${p[2]}: từ ${p[3]}, khoảng ${p[4]}` : '');
  }
  function open() {
    if (win && !win.closed) { win.focus(); return; }
    win = window.open('', 'thuyetminh', 'width=760,height=900');
    if (!win) { alert('Trình duyệt đang chặn cửa sổ mới. Cho phép popup rồi bấm N lại.'); return; }
    win.document.open();
    win.document.write(`<!DOCTYPE html><meta charset="utf-8"><title>Thuyết minh</title><style>${CSS}</style>` +
      '<header><span id="so"></span><span id="gio"></span></header><main><h1 id="ten"></h1><ul id="noidung"></ul></main><footer id="sau"></footer>');
    win.document.close();
    let co = 22;
    win.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey) return;
      if (e.key === '+' || e.key === '=' || e.key === '-') { co += e.key === '-' ? -2 : 2; win.document.body.style.setProperty('--co', co + 'px'); }
      else if (KEYS.includes(e.key)) { e.preventDefault(); window.dispatchEvent(new KeyboardEvent('keydown', { key: e.key })); }
    });
    t0 = Date.now(); clearInterval(timer); timer = setInterval(clock, 1000); clock(); draw();
  }
  document.addEventListener('buoc', e => { last = e.detail; draw(); });
  addEventListener('keydown', e => { if ((e.key === 'n' || e.key === 'N') && !e.ctrlKey && !e.metaKey) open(); });
  addEventListener('beforeunload', () => { if (win && !win.closed) win.close(); });
})();
