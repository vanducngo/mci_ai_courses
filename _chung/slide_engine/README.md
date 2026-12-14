# Bộ máy slide HTML dùng chung

Mọi môn trong repo dùng chung thư mục này. Slide của một buổi (`<Môn>/tai_lieu_giang_vien/buoi_N/bN_slide.html`) trỏ tới đây bằng đường dẫn tương đối `../../../_chung/slide_engine/`. Mở slide trực tiếp từ repo (bấm đúp, Edge/Chrome, không cần mạng). Chép slide sang máy khác thì phải chép cả repo, hoặc giữ đúng cấu trúc thư mục.

| File | Việc | Môn dùng |
|---|---|---|
| `engine.css` | Sân khấu 1920x1080, chữ, thẻ, bảng, bước hiện dần, mục lục, nút điều khiển | Tất cả |
| `engine.js` | Điều khiển bước, phím, mục lục, URL `#slide.bước` | Tất cả |
| `notes.js` | Tùy chọn: phím **N** mở cửa sổ thuyết minh cho giảng viên, tự theo slide. Nạp `bN_slide_files/thuyetminh.js` rồi `notes.js`, TRƯỚC `engine.js`; không nạp thì deck không đổi | n8n Buổi 5 |
| `fonts/` | Be Vietnam Pro (engine.css tự nạp) | Tất cả |
| `theme_python.css` | Đổi màu nhấn sang vàng Python, thêm màu phụ `--py` | Python |
| `code.css` + `code.js` | Khối code, ô notebook VS Code, terminal, phím `<kbd>`, tô màu Python | Môn lập trình |

Khuôn đầu file slide:

```html
<link rel="stylesheet" href="../../../_chung/slide_engine/engine.css">
<link rel="stylesheet" href="../../../_chung/slide_engine/code.css">          <!-- nếu cần -->
<link rel="stylesheet" href="../../../_chung/slide_engine/theme_python.css">  <!-- theme của môn, nạp sau cùng -->
...
<script src="bN_slide_files/crop.js"></script>                 <!-- nếu có ảnh chụp với khung tô sáng -->
<script src="../../../_chung/slide_engine/code.js"></script>   <!-- nếu có code, nạp TRƯỚC engine.js -->
<script src="../../../_chung/slide_engine/engine.js"></script>
```

## Quy ước

- Mỗi `<section class="slide" data-part="Phần 1 · ..." data-title="tên trong mục lục">` là một slide. Phần tử `data-s="n"` hiện ở bước n, `data-until="m"` ẩn từ bước m, `data-d` = trễ (ms), `data-a` = kiểu hiện (`up`, `pop`, `left`, `right`, `fade`, `grow`, `stamp`, `draw`, `hl`).
- Phím: → / Space bước tiếp, ← lùi, M mục lục, F toàn màn hình. `?still=1` tắt hiệu ứng để chụp ảnh.
- Xuất PDF phát cho học viên: mở `bN_slide.html?pdf` (mỗi slide một trang, ở bước cuối) rồi in ra PDF, hoặc chạy Edge `--headless=new --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf=<đường dẫn>.pdf <URL>?pdf`. Nội dung chỉ hiện ở bước giữa (`data-until`) và phần lời giải đều theo bước cuối.
- **Màu nhấn của theme** là biến `--nhan` (class `.nhan`). Mặc định bằng `--cam` (cam n8n). Theme mới: tạo `theme_<môn>.css` đặt `--nhan`, `--tren-nhan` (chữ trên nền nhấn), `--glow1`, `--glow2`. Class `.cam` luôn là màu cam.
- **Ảnh chụp có khung tô sáng** (`<div class="hi" data-box="x1,y1,x2,y2" data-crop="tên">`): bảng vùng cắt ảnh khai trong `window.CROP` ở `bN_slide_files/crop.js` của từng buổi.
- **Code**: `<pre class="code py">` (khối đứng riêng) hoặc ô notebook `<div class="cell"><div class="in"><i>[3]</i><pre class="py">…</pre></div><div class="out">…</div></div>`. Kết quả lỗi: `.out.loi`. Nhiều kết quả thay nhau theo bước: bọc trong `<div class="outs">`. Trên `pre.py`: `data-sl="0 0 1 2"` (bước hiện từng dòng), `data-sang="2,3"` (tô nền dòng), `data-mo="4"` (làm mờ dòng), `data-thay="1@3"` (từ bước 3, dòng 2 thay chỗ dòng 1: viết cả dòng cũ lẫn dòng mới liền nhau; các chỉ số dòng khác đếm cả dòng mới). Ký tự `< > &` viết thành `&lt; &gt; &amp;`.
- Phần riêng của một buổi (ảnh, `crop.js`, `wf.js` + `wfsvg.js` vẽ workflow n8n) để trong `bN_slide_files/` cạnh slide.

## Sửa file trong thư mục này

Sửa ở đây là sửa cho mọi deck. Trước khi sửa, chụp vài slide của các deck đang dùng (Edge headless, `bN_slide.html?still=1#slide.bước`), sửa xong chụp lại và so. Deck đang dùng: `N8N_V2/tai_lieu_giang_vien/buoi_4/b4_slide.html`, `Python1/tai_lieu_giang_vien/buoi_1/b1_slide.html`.
