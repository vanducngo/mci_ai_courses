# Bộ máy slide HTML dùng chung

Mọi môn trong repo dùng chung thư mục này. Slide của một buổi (`<Môn>/tai_lieu_giang_vien/buoi_N/bN_slide.html`) trỏ tới đây bằng đường dẫn tương đối `../../../_chung/slide_engine/`. Mở slide trực tiếp từ repo (bấm đúp, Edge/Chrome, không cần mạng). Chép slide sang máy khác thì phải chép cả repo, hoặc giữ đúng cấu trúc thư mục.

| File | Việc | Môn dùng |
|---|---|---|
| `engine.css` | Sân khấu 1920x1080, chữ, thẻ, bảng, bước hiện dần, mục lục, nút điều khiển | Tất cả |
| `engine.js` | Điều khiển bước, phím, mục lục, URL `#slide.bước` | Tất cả |
| `notes.js` | Tùy chọn: phím **N** mở cửa sổ thuyết minh cho giảng viên, tự theo slide. Nạp `bN_slide_files/thuyetminh.js` rồi `notes.js`, TRƯỚC `engine.js`; không nạp thì deck không đổi | n8n Buổi 5 |
| `fonts/` | Be Vietnam Pro (engine.css tự nạp) | Tất cả |
| `nen_sang.css` + `nen_sang.js` | **Mặc định cho mọi deck mới** (GV chốt 22/12/2026; chỉ bỏ khi GV nói rõ cần nền tối). Mở ra luôn sáng; phím **B** đổi sáng/tối tạm thời, không nhớ (`?toi` mở nền tối). Ô code vẫn tối. Màu nhấn đang chỉnh theo vàng Python | Python LV1, LV2, AI Agent |
| `hoat_hinh.css` + `hoat_hinh.js` | Tùy chọn: khung hoạt hình giải thích khái niệm, từng nấc bấm (xem dưới) | Python LV2, AI Agent Buổi 1, Python LV1 Buổi 3 (mẫu hoạt hình có ô code tô dòng đang chạy: `Python1/tai_lieu_giang_vien/buoi_3/b3_slide_files/hoat_hinh.js`; Buổi 4 thêm phòng biến cục bộ, chip giá trị bay vào tham số / ra return: `Python1/tai_lieu_giang_vien/buoi_4/b4_slide_files/hoat_hinh.js`) |
| `bieu_do.js` | Tùy chọn, nạp sau `hoat_hinh.js`: `BD.khung` (trục, lưới, nhãn), `BD.bang` (bảng gồm các ô di chuyển được), `BD.nhiet` (màu bản đồ nhiệt), `BD.cung` (cung tròn) để vẽ biểu đồ trong hoạt hình | Python LV2 |
| `chay_code.py` | Chạy lại mọi ô code của deck theo thứ tự để lấy kết quả thật: `python chay_code.py <deck.html> [ô_bắt_đầu]` (cwd = thư mục deck; `<pre data-khongchay>` thì bỏ qua) | Python LV2 |
| `chup_slide.py` | Chụp mọi slide ở bước cuối, báo tràn khung, ô code bị cắt và lỗi JS; ra `bang_N.png` 12 slide/tấm | mọi môn |
| `chup_slide.py` | Chụp mọi slide, báo chỗ tràn khung và lỗi JavaScript: `python chup_slide.py <deck.html> <thư mục ảnh>` | Tất cả |
| `theme_python.css` | Đổi màu nhấn sang vàng Python, thêm màu phụ `--py` | Python |
| `theme_n8n.css` | Nền sáng cho khóa n8n, giữ màu nhấn cam; nạp **sau** `nen_sang.css`. Khung workflow `.wf`, hoạt hình node `.nd`, khung prompt `.pr` giữ nền tối như màn hình n8n | n8n (N8N_V2 Buổi 1–6, từ 22/12/2026) |
| `theme_ai_agent.css` | Màu nhấn xanh lam, có đè màu cho nền sáng: nạp **sau** `nen_sang.css` | AI Agent |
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

## Nền sáng và hoạt hình

Deck mới của mọi môn **luôn nạp nền sáng** (trừ khi GV dặn nền tối). Khuôn đầu file (Python LV2 dùng cả nền sáng lẫn hoạt hình):

```html
<link rel="stylesheet" href="../../../_chung/slide_engine/engine.css">
<link rel="stylesheet" href="../../../_chung/slide_engine/code.css">
<link rel="stylesheet" href="../../../_chung/slide_engine/theme_python.css">
<link rel="stylesheet" href="../../../_chung/slide_engine/hoat_hinh.css">
<link rel="stylesheet" href="../../../_chung/slide_engine/nen_sang.css">   <!-- sau theme -->
<script src="../../../_chung/slide_engine/nen_sang.js"></script>
...
<div class="hh" data-hh="kmeans" style="left:90px;top:290px;width:1000px;height:690px"></div>
...
<script src="../../../_chung/slide_engine/hoat_hinh.js"></script>
<script src="bN_slide_files/hoat_hinh.js"></script>                        <!-- hoạt hình của buổi -->
<script src="../../../_chung/slide_engine/code.js"></script>
<script src="../../../_chung/slide_engine/engine.js"></script>
```

- File của buổi gọi `HOAT_HINH(({ tao, g, chu, hop, dat, rng, tinh, VANG, XANH, DO, LUC }) => ({ 'tên'(svg, w, h, el) {...; return st => {...};} }))`. Mẫu: `Python2/tai_lieu_giang_vien/buoi_1/b1_slide_files/hoat_hinh.js` (thư rác, vặn núm có thanh trượt, train/test, K-Means, KNN, chụp bóng, làm phẳng ảnh). Hoạt hình nào dùng lại ở buổi khác thì chép sang file của buổi đó.
- `dat(phần tử, {x, y, s, r, o, tre})` đặt vị trí, cỡ, góc, độ mờ, độ trễ. Muốn nội suy bằng JavaScript thì khi `tinh()` đúng phải nhảy thẳng tới trạng thái cuối.
- SVG trong deck viết cứng màu nền tối (`#eceef4`, `#14151c`...) thì thêm dòng đè `html.sang ...` cho nền sáng.
- Kiểm cả từng nấc bấm, không chỉ bước cuối: `chup_slide.py` chỉ chụp bước cuối, các nấc giữa xem bằng `deck.html?still=1#slide.bước`.

## Sửa file trong thư mục này

Sửa ở đây là sửa cho mọi deck. Trước khi sửa, chụp vài slide của các deck đang dùng (Edge headless, `bN_slide.html?still=1#slide.bước`), sửa xong chụp lại và so. Deck đang dùng: `N8N_V2/tai_lieu_giang_vien/buoi_4/b4_slide.html`, `Python1/tai_lieu_giang_vien/buoi_1/b1_slide.html`, `Python2/tai_lieu_giang_vien/buoi_1/b1_slide.html` (mọi deck đều nền sáng từ 22/12/2026).
