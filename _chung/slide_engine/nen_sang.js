/* Bật nền sáng. Nạp trong phần đầu file, ngay sau nen_sang.css (để không nháy nền tối lúc mở).
   Phím B đổi sáng/tối (trình duyệt nhớ lựa chọn). ?toi ép nền tối, ?pdf luôn sáng. */
(() => {
  const g = document.documentElement, q = location.search;
  if (!/[?&]toi\b/.test(q) && (/[?&]pdf\b/.test(q) || localStorage.getItem('nen') !== 'toi')) g.classList.add('sang');
  addEventListener('keydown', e => {
    if (e.key === 'b' || e.key === 'B') localStorage.setItem('nen', g.classList.toggle('sang') ? 'sang' : 'toi');
  });
})();
