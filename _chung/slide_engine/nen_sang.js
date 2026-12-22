/* Bật nền sáng. Nạp trong phần đầu file, ngay sau nen_sang.css (để không nháy nền tối lúc mở).
   Mở ra luôn sáng. Phím B đổi sáng/tối tạm thời, KHÔNG nhớ (trước đây trình duyệt nhớ lựa chọn,
   bấm nhầm một lần là mọi deck mở ra đều tối). Muốn nền tối hẳn thì mở với ?toi. */
(() => {
  const g = document.documentElement, q = location.search;
  try { localStorage.removeItem('nen'); } catch (e) {}
  if (!/[?&]toi\b/.test(q)) g.classList.add('sang');
  addEventListener('keydown', e => {
    if (e.key === 'b' || e.key === 'B') g.classList.toggle('sang');
  });
})();
