/* Phím: → / Space / PageDown = bước tiếp; ← / PageUp = lùi; Home / End; F = toàn màn hình; M = mục lục.
   Nút ở góc dưới phải làm cùng việc. URL deck.html#3.2 = slide 3, bước 2. ?still=1 tắt hiệu ứng (để chụp ảnh).
   Slide: <section class="slide" data-part="Phần 1 · ..." data-title="tên trong mục lục">.
   Khung tô sáng trên ảnh chụp: <div class="hi" data-box="x1,y1,x2,y2" data-crop="a|b|c|d|r">, toạ độ đo trên ảnh gốc
   thu về 1280x720; vùng cắt của từng ảnh khai trong window.CROP (file crop.js của deck, nạp trước engine.js). */
(() => {
  const CROP = window.CROP || {};   // bảng vùng cắt ảnh của từng deck, khai trong bN_slide_files/crop.js
  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const label = document.body.dataset.label || '';
  stage.insertAdjacentHTML('beforeend', '<div id="foot"></div><div id="prog"></div>');
  document.body.insertAdjacentHTML('beforeend',
    '<div id="ctl"><button id="bMenu" title="Mục lục (M)">☰</button><button id="bPrev" title="Lùi (←)">◀</button>' +
    '<span id="cnt"></span><button id="bNext" title="Tiếp (→)">▶</button><button id="bFull" title="Toàn màn hình (F)">⛶</button></div><div id="menu"></div>');
  const foot = document.getElementById('foot'), prog = document.getElementById('prog'), cnt = document.getElementById('cnt'), menu = document.getElementById('menu');

  slides.forEach(s => { if (s.dataset.part) s.insertAdjacentHTML('afterbegin', `<div class="ptag">${s.dataset.part}</div>`); });
  document.querySelectorAll('[data-box]').forEach(e => {
    const [x1, y1, x2, y2] = e.dataset.box.split(',').map(Number), [ox, oy, w, h] = CROP[e.dataset.crop || 'a'] || [0, 0, 1280, 720];
    Object.assign(e.style, { left: (x1 - ox) / w * 100 + '%', top: (y1 - oy) / h * 100 + '%', width: (x2 - x1) / w * 100 + '%', height: (y2 - y1) / h * 100 + '%' });
  });

  const maxStep = s => Math.max(0, ...[...s.querySelectorAll('[data-s]')].map(e => +e.dataset.s));
  let si = 0, st = 0, lastSi = -1;
  if (location.search.includes('still')) stage.classList.add('still');
  function fit() {
    if (stage.classList.contains('still')) { stage.style.cssText = 'left:0;top:0;transform:none'; return; }
    const k = Math.min(innerWidth / 1920, innerHeight / 1080); stage.style.transform = `translate(-50%,-50%) scale(${k})`;
  }
  function render() {
    const cur = slides[si];
    slides.forEach((s, i) => s.classList.toggle('cur', i === si));
    if (lastSi !== si) { cur.classList.remove('enter'); void cur.offsetWidth; if (lastSi >= 0 && !stage.classList.contains('still')) cur.classList.add('enter'); }
    lastSi = si;
    cur.querySelectorAll('[data-s]').forEach(e => {
      const n = +e.dataset.s, u = e.dataset.until ? +e.dataset.until : 1e9, on = st >= n && st < u;
      e.style.transitionDelay = on && e.dataset.d ? e.dataset.d + 'ms' : '';
      e.classList.toggle('on', on); e.classList.toggle('off', st >= u); e.classList.toggle('now', n === st);
    });
    document.dispatchEvent(new CustomEvent('buoc', { detail: { slide: cur, st } }));
    foot.textContent = label;
    cnt.textContent = `${si + 1} / ${slides.length}` + (maxStep(cur) ? ` · ${st}/${maxStep(cur)}` : '');
    prog.style.width = ((si + st / (maxStep(cur) + 1)) / slides.length * 100) + '%';
    history.replaceState(null, '', `#${si + 1}.${st}`);
  }
  const go = (i, s = 0) => { si = Math.max(0, Math.min(i, slides.length - 1)); st = s; render(); };
  function next() { if (st < maxStep(slides[si])) st++; else if (si < slides.length - 1) { si++; st = 0; } render(); }
  function prev() { if (st > 0) st--; else if (si > 0) { si--; st = maxStep(slides[si]); } render(); }
  function full() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
  function toggleMenu() {
    if (menu.classList.toggle('show')) {
      let html = '', part = null;
      slides.forEach((s, i) => {
        const p = s.dataset.part || 'Mở đầu';
        if (p !== part) { html += `<h4>${p}</h4>`; part = p; }
        const t = s.dataset.title || s.querySelector('.h')?.firstChild?.textContent || `Slide ${i + 1}`;
        html += `<a data-i="${i}" class="${i === si ? 'cur' : ''}"><i>${i + 1}</i>${t}</a>`;
      });
      menu.innerHTML = html;
    }
  }
  menu.addEventListener('click', e => { const a = e.target.closest('a'); if (a) { go(+a.dataset.i); menu.classList.remove('show'); } });
  document.getElementById('bNext').onclick = next; document.getElementById('bPrev').onclick = prev;
  document.getElementById('bMenu').onclick = toggleMenu; document.getElementById('bFull').onclick = full;
  addEventListener('keydown', e => {
    const k = e.key;
    if (menu.classList.contains('show') && k === 'Escape') { menu.classList.remove('show'); return; }
    if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(k)) { next(); e.preventDefault(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { prev(); e.preventDefault(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1, maxStep(slides[slides.length - 1]));
    else if (k === 'f' || k === 'F') full();
    else if (k === 'm' || k === 'M') toggleMenu();
  });
  addEventListener('resize', fit);
  const m = location.hash.match(/#(\d+)\.(\d+)/);
  if (m) { si = Math.min(+m[1] - 1, slides.length - 1); st = Math.min(+m[2], maxStep(slides[si])); }
  fit(); render();

  // ?pdf : mọi slide ở bước cuối, mỗi slide một trang (in ra PDF phát cho học viên)
  if (/[?&]pdf\b/.test(location.search)) {
    stage.classList.add('still', 'pdf'); fit();
    document.documentElement.classList.add('in-pdf');
    slides.forEach(s => {
      const m = maxStep(s);
      s.classList.add('cur');
      s.querySelectorAll('[data-s]').forEach(e => {
        const u = e.dataset.until ? +e.dataset.until : 1e9;
        e.classList.toggle('on', m >= +e.dataset.s && m < u); e.classList.toggle('off', m >= u); e.classList.remove('now');
      });
      document.dispatchEvent(new CustomEvent('buoc', { detail: { slide: s, st: m } }));
      s.insertAdjacentHTML('beforeend', `<div class="chan">${label}</div>`);
    });
  }
})();
