/* Vùng cắt của từng ảnh trong anh/ (toạ độ trên ảnh gốc thu về 1280x720: x, y, rộng, cao).
   engine.js dùng bảng này để đặt khung tô sáng <div class="hi" data-box="..." data-crop="tên">.
   Nạp file này TRƯỚC engine.js. Cắt lại ảnh thì sửa bảng cho khớp. */
window.CROP = { a: [365, 183, 550, 407.5], b: [260, 131, 760, 564], c: [267, 135, 756, 560], d: [310, 100, 660, 490], r: [0, 61, 1279, 635], z1: [0, 61, 300, 222.5], z2: [400, 190, 500, 370.5], z3: [979, 61, 300, 222.5], i1: [225, 100, 1050, 596], i3: [0, 0, 650, 350], i4: [380, 220, 520, 330], dr: [0, 0, 1437, 572], vps: [0, 20, 1280, 676.6] };
