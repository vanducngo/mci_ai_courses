# Python LV1 (Python1), theo khuôn chung của repo

Đọc file này trước khi làm việc trong `Python1/`. Bối cảnh khóa đầy đủ (học viên, lớp online qua Zoom, VS Code 100%; từ 12/12/2026 cài Python từ python.org thay cho Anaconda + `mci_env` của dự án gốc, cấu trúc giáo án, dataset) vẫn ở dự án gốc `D:\GiangDay\MCI\Python1\Python1_GiaoTrinhGiangDay\CLAUDE.md`. Dự án gốc giữ toàn bộ notebook cũ, bài làm học viên, dữ liệu lớn (`online_retail_ii.csv`, `uk_retail_clean.csv` ~90MB): **không chép những thứ đó vào đây**.

## Quy ước thư mục (chốt 11/12/2026, giống `../N8N_V2/`)

```
Python1/
  mci_slide/                   slide PDF gốc của MCI (python1_buoi_N.pdf, buổi 2–3 gộp: python1_buoi_2_3.pdf), chỉ đọc
  tai_lieu_hoc_vien/buoi_N/    file phát cho học viên của buổi N
  tai_lieu_giang_vien/buoi_N/  bản giảng viên (notebook có lời giải, slide HTML, thuyết minh...), tên file bắt đầu bằng bN_
```

- Tên file, thư mục mới: snake_case, không dấu.
- Dữ liệu notebook cần thì đặt cạnh notebook và đọc bằng đường dẫn tương đối cùng thư mục.

## Đã chuyển sang

| File | Nguồn |
|---|---|
| `mci_slide/*.pdf` | `slides/` của dự án gốc |
| `tai_lieu_hoc_vien/buoi_1/b1_thuchanhtren_lop.ipynb` | `giaotrinh_v2/` (bản học viên) |
| `tai_lieu_giang_vien/buoi_1/b1_thuchanhtren_lop_giangvien.ipynb` | `giaotrinh_v2/` (bản giảng viên). Đã sửa `read_csv("../smarttech_sales.csv")` thành `read_csv("smarttech_sales.csv")` |
| `tai_lieu_giang_vien/buoi_1/smarttech_sales.csv` | dữ liệu notebook giảng viên buổi 1 dùng |

Buổi 5–7 soạn mới 22/12/2026 (xem mục bên dưới); Buổi 8–10 chưa có bản v2.

## Buổi 2–4 (soạn mới 13/12/2026)

- **Chốt của GV:** buổi 2, 3, 4 cùng dạy theo một slide MCI `python1_buoi_2_3.pdf`, **bỏ slide buổi 4 (NumPy)**, ưu tiên thực hành nhiều.
- Notebook thực hành trên lớp theo khuôn `b7_thuchanh_trenlop.ipynb` của dự án gốc: ô `# TODO Học viên đánh theo` (làm theo) và `# TODO học viên làm bài` (có dữ liệu cho sẵn + kết quả dự kiến). Nội dung đánh dấu 🔎 là mở rộng ngoài slide MCI.

| Buổi | Nội dung | Slide HTML | Bài tập |
|---|---|---|---|
| 2 | Chuỗi, đổi kiểu, toán tử, if; lab tin nhắn đặt hàng → phiếu giao | 70 | 20 |
| 3 | list/tuple/set/dict, for, range/enumerate/zip/sorted, while; lab 12 đơn SmartTech | 72 | 21 |
| 4 | Comprehension, hàm, phạm vi biến, lambda; dự án hoa hồng lũy tiến + xử lý đơn hàng | 64 | 17 |

Mỗi buổi N gồm:
- `tai_lieu_hoc_vien/buoi_N/`: `bN_thuchanh_trenlop.ipynb`, `bN_slide.pdf` (có cả slide lời giải).
- `tai_lieu_giang_vien/buoi_N/`: `bN_thuchanh_trenlop_giangvien.ipynb` (lời giải + output), `bN_slide.html`. Chưa có thuyết minh.

## Slide HTML

| File | Nội dung |
|---|---|
| `tai_lieu_giang_vien/buoi_1/b1_slide.html` | 50 slide (12/12/2026), dựng từ notebook giảng viên v2, đã gọt theo góp ý GV: bỏ slide MCI, Zoom Poll, hai chế độ + phím tắt, các so sánh với Excel; biến dạy bằng 3 slide hình hộp có hoạt hình. Gồm: mở đầu, phân tích dữ liệu, cài Python bằng Python install manager từ python.org (không dùng Anaconda, chốt 12/12/2026; thư viện cài bằng `python -m pip`, không dùng `pip3`), notebook trong VS Code + Markdown, Python đầu tiên (lấy trước trang 3–6 slide MCI Buổi 2), lab phiếu đơn hàng, BTVN. Đã sửa so với slide MCI: Python từ python.org (Python install manager + `py install 3.14`, cài thư viện bằng `python -m pip`) thay Anaconda, VS Code thay Jupyter trình duyệt, “Chẩn đoán”, câu báo lỗi theo Python 3.11 |
| `tai_lieu_giang_vien/buoi_1/b1_thuyet_minh_slide.md` | Lời giảng theo từng slide, mỗi gạch đầu dòng là một lần bấm |

- **Nền sáng (15/12/2026):** slide Buổi 1–4 đã chuyển sang nền sáng như Python LV2 (nạp `nen_sang.css` + `nen_sang.js`, phím **B** đổi sáng/tối, `?pdf` luôn sáng; ô code vẫn tối). Màu chữ code ngoài ô tối đã đậm hơn bằng quy tắc `html.sang .slide .tk-*` trong `<style>` của từng deck. PDF học viên Buổi 1–4 xuất lại theo nền sáng. Slide vẫn là kiểu hiện từng bước, **chưa** dùng khung hoạt hình `hoat_hinh.js` của Python LV2. Buổi 2–4 bản đầy đủ `bN_slide.html` dài 70/72/64 slide (PDF học viên vẫn là bản này). **Bản rút gọn `bN_slide_v2.html` (15/12/2026, để tham khảo): 43/43/42 slide**, cạnh file đầy đủ trong `tai_lieu_giang_vien/buoi_N/`. Cách rút: mỗi nhóm bài tập gộp thành 1 slide "Thực hành: bài X–Y" (đề trong notebook), bỏ toàn bộ slide lời giải (lời giải ở notebook giảng viên), gộp lời giải lab, bỏ vài slide minh họa phụ. Hai file sinh cùng một lần từ script (slide gắn thẻ v1/v2), không sửa tay; PDF học viên Buổi 2 (`tai_lieu_hoc_vien/buoi_2/b2_slide.pdf`) xuất từ bản v2 (43 trang); Buổi 3, 4 vẫn PDF bản đầy đủ. **Dẫn đường slide ↔ notebook (Buổi 2):** slide thực hành có nhãn vàng "Thực hành cell N" (cell đếm từ 1 theo ô code của notebook); mỗi ô code trong `b2_thuchanh_trenlop*.ipynb` có dòng đầu `# ▶ cell N · slide M` (M theo bản v2), tiêu đề từng phần ghi số slide mở phần. Ô không có slide v2 ghi "không có trên slide". Notebook sinh từ `src/b2.txt` rồi gắn nhãn bằng `gan_nhan.py`; các script này còn ở thư mục tạm của phiên, chưa đưa vào repo. Chưa làm cho Buổi 3, 4.
- **Buổi 3 bản hoạt hình `b3_slide_v3.html` (18/12/2026, bản dạy chính):** 36 slide. GV chốt: dạy kỹ cơ chế list/set/dict, for, while bằng hoạt hình; rút gọn range/enumerate/zip/pass (range + sorted gộp 1 slide, enumerate/zip/pass chỉ còn ô "đọc thêm" cell 20); khởi động bằng bài if lồng nhau "xét duyệt vay ngân hàng". 12 hoạt hình ở `b3_slide_files/hoat_hinh.js` (khung `hoat_hinh.js` chung), mỗi hoạt hình tự vẽ ô code và vạch vàng chỉ dòng đang chạy. Có thêm mẫu for thứ 3 "đếm theo nhóm bằng dict"; lab L6 bỏ enumerate. Notebook GV + HV sinh bằng `tai_lieu_giang_vien/buoi_3/src/b3_tao_notebook.py`, deck bằng `src/b3_tao_slide_v3.py` (lấy slide tĩnh từ `b3_slide_v2.html`, nên giữ file v2): sửa script rồi chạy lại, không sửa tay. Mỗi ô code có `# ▶ cell N · slide M`, slide có nhãn vàng "cell N". PDF học viên Buổi 3 xuất từ v3. `b3_slide.html`, `b3_slide_v2.html` cũ không còn khớp số cell của notebook.
- **BTVN Buổi 3 (20/12/2026):** HV `tai_lieu_hoc_vien/buoi_3/B3_BTVN_TenHocVien.ipynb` (học viên đổi tên file + ghi `ten_hoc_vien` ở ô đầu), GV `tai_lieu_giang_vien/buoi_3/b3_btvn_giangvien.ipynb`. GV chốt (20/12): chỉ dùng kiến thức tới `for` (chưa học `while`), bỏ bài khó, không ghi điểm, không nhắc pandas. Phần A 3 bài nhỏ (điểm, đếm từ, tồn kho); Phần B bài tổng hợp list of dictionary 15 đơn SmartTech: B1 xem bảng, B2 lấy cột + set, B3 ô trống `None` → 0, B4 thêm cột `thanh_tien`, B5 lọc (làm nền cho pandas nhưng không nói ra). Sinh bằng `src/b3_tao_btvn.py`, không sửa tay. Slide 35 và ô tổng kết notebook vẫn ghi tên cũ `b3_btvn_ho_ten.ipynb`.
- **Buổi 4 soạn lại (20/12/2026):** 2h30, khép lại Python cơ bản. GV chốt: phần `while` Buổi 3 chưa giảng xong chuyển sang đầu Buổi 4; nội dung = while/break/continue → hàm → phạm vi biến + luồng xử lý + hàm gọi hàm → 2 bài tổng hợp (hoa hồng bậc thang có `while` gọi hàm; dây chuyền xử lý đơn hàng từ chuỗi). **Bỏ comprehension và lambda**, xếp hạng dùng list tuple + `sorted(reverse=True)`. Notebook GV + HV (30 ô code) sinh bằng `tai_lieu_giang_vien/buoi_4/src/b4_tao_notebook.py`, không sửa tay. **Deck hoạt hình `b4_slide_v3.html` (20/12/2026, bản dạy chính):** 49 slide, 14 hoạt hình ở `b4_slide_files/hoat_hinh.js` (GV chốt: phần hàm phải có hoạt hình vì lớp trước học viên rất băn khoăn khi chỉ có slide tĩnh). Hàm: cái máy (tham số = khe, return = cửa ra), def = lắp máy chao/gọi = bỏ tên vào khe, đối số → tham số + lời gọi thay bằng kết quả, print khác return, return dừng hàm, thiếu return → None. Phạm vi: mỗi lần gọi mở một "phòng" (biến cục bộ), gán trong hàm tạo biến mới trùng tên, vào qua tham số/ra qua return, luồng nhảy vào/quay về, cây hàm gọi hàm. **GV chốt 21/12/2026: slide bài tập không để lộ đáp án, học viên làm trước, GV bấm next mới hiện.** Hoạt hình có bài toán (while, while True) mở bằng đề + gợi ý (`de()` trong script, `sauDe` trong JS); slide thực hành có slide "Đáp án" ngay sau (`dap_an()`). Sinh bằng `src/b4_tao_slide.py` (đầu file lấy từ `b3_slide_v3.html`, bìa/hoa hồng/dây chuyền/kết thúc lấy từ `b4_slide_v2.html`, nên giữ file v2); script ghi `src/b4_cell_slide.json` để notebook gắn `# ▶ cell N · slide M`. Thứ tự chạy: `b4_tao_notebook.py` → `b4_tao_slide.py` → `b4_tao_notebook.py`. PDF học viên `tai_lieu_hoc_vien/buoi_4/b4_slide.pdf` xuất từ v3. `b4_slide.html` cũ không còn khớp notebook.
- **BTVN Buổi 4 (21/12/2026):** GV chốt: chỉ 1 bài thực tế khoảng 1 tiếng (bản 30 phút bị chê đơn giản, ít dữ liệu), GV chữa 15 phút trên lớp ở buổi sau, học viên phải comment từng khối và từng dòng code, có hàm `return`, `for`, list of dict. Bài: theo dõi công nợ 15 khách, 4 bước (hàm `tinh_phi` + `xep_muc`; báo cáo có `continue`; gom theo nhân viên + danh sách gọi; trả góp bằng `while`). Bản GV có thêm ô gợi ý chữa bài 15 phút (`ChiGV`). HV `B4_BTVN_TenHocVien.ipynb`, GV `b4_btvn_giangvien.ipynb`, sinh bằng `tai_lieu_giang_vien/buoi_4/src/b4_tao_btvn.py`.
- **BTVN gộp Buổi 3 + 4 (24/12/2026):** BTVN Buổi 3 giao nhầm lớp nên GV gộp thành một bài dưới 1 tiếng, phủ Python cơ bản, dùng lại 15 đơn SmartTech (list of dict) của BTVN Buổi 3. Phần 1 (Buổi 3): xem bảng + `set`, `None` → 0, đếm theo nhóm bằng dict. Phần 2 (Buổi 4): hàm `thanh_tien`/`xep_loai` thêm cột, hàm `tong_theo(ds, cot)` + xếp hạng tuple `sorted(reverse=True)`, lọc bằng `continue`, `while` trong hàm `so_tuan` có tham số mặc định. Phần 3: đoán kết quả (phạm vi biến, hàm thiếu `return`). Không dùng comprehension, enumerate. Comment từng khối + từng dòng trong hàm. HV `tai_lieu_hoc_vien/buoi_4/B34_BTVN_TenHocVien.ipynb`, GV `tai_lieu_giang_vien/buoi_4/b34_btvn_giangvien.ipynb` (có ô chữa bài 15 phút), sinh bằng `buoi_4/src/b34_tao_btvn.py`.
- Bộ máy chung `../_chung/slide_engine/` (engine + `code.css/js` cho ô notebook, terminal, tô màu Python + `theme_python.css` màu vàng Python). Xem README ở đó.
- Code trên slide phải trùng code trong notebook giảng viên (cùng tên biến, cùng dữ liệu).
- Kiểm bố cục: Edge headless, mở `b1_slide.html?still=1#slide.bước`.
- Xuất PDF: Edge `--headless=new --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf=...` mở `bN_slide.html?pdf`. Edge ghi file sau khi lệnh trả về: kiểm giờ sửa và số trang của PDF.

## Buổi 5–7 (soạn mới 22/12/2026)

- **Chốt của GV:** theo slide MCI nhưng gọn lại, mỗi buổi 2h30 và xong trong buổi; soạn lại cả notebook như Buổi 4; deck HTML ưu tiên hoạt hình giải thích kỹ (như Buổi 4); hàm trong `apply` dạy bằng `def` trước, `lambda` sau.
- Mỗi buổi N: `tai_lieu_giang_vien/buoi_N/src/bN_tao_notebook.py` (cần pandas) sinh notebook GV + HV; `src/bN_tao_slide.py` sinh `bN_slide.html` (đầu file lấy từ `../buoi_4/b4_slide_v3.html`, code và kết quả lấy từ notebook GV) và ghi `src/bN_cell_slide.json`. Thứ tự chạy: notebook → slide → notebook. Hoạt hình ở `bN_slide_files/hoat_hinh.js` (viết tay, bộ hàm vẽ chép từ buổi trước: khi chép, cắt đúng dòng `  return {` thụt 2 khoảng trắng). Không sửa tay notebook hay deck.
- Chạy bằng **pandas 3** (dtype chữ là `str`; `groupby().apply()` bỏ cột nhóm; `resample` dùng `"ME"`, `"QE"`, `"YE"`). Output trong notebook GV và slide là của pandas 3.

| Buổi | Nội dung | Dữ liệu | Ô code | Slide | Hoạt hình |
|---|---|---|---|---|---|
| 5 | Series, DataFrame, đọc file, lấy cột/dòng, lọc, drop, ô trống, apply, to_csv | `sales_data_raw.csv` + `.xlsx` (100 đơn có lỗi cố ý) | 36 | 50 | 14 |
| 6 | groupby → agg → apply theo nhóm → pivot_table | bảng `don` 8 đơn gõ trong notebook + `smarttech_sales.csv` | 31 | 40 | 7 |
| 7 | datetime/timedelta, strptime/strftime → to_datetime + .dt → lọc theo thời gian (bẫy `<= ngày cuối`) → resample/shift/date_range → lab "Khi nào khách mua?" | `hoa_don_uk.csv` | 29 | 40 | 8 |

- `hoa_don_uk.csv` (Buổi 7, 2,3MB): 40.077 hóa đơn, mỗi hóa đơn một dòng, gom từ `online_retails_II_clean.csv` của dự án gốc bằng `buoi_7/src/b7_tao_du_lieu.py`. Không dùng `smarttech_sales.csv` cho Buổi 7 vì giờ đặt hàng trong đó rải đều (khoảng 208 đơn mỗi giờ), không có giờ vàng.
- Buổi 5 (GV góp ý 22/12/2026): bỏ phần khởi động bằng vòng for, mở đầu bằng 2 slide "Pandas là gì" và "Pandas sinh ra để làm gì" (so Excel / list of dict + for / pandas); slide hoạt hình "Hai cấu trúc chính" (Series → DataFrame dùng chung cột nhãn → mỗi cột là một Series); slide `loc` có thêm nấc so `loc[0:2]` (theo nhãn, lấy cả nhãn 2) với `iloc[0:2]` (theo vị trí, như cắt list).
- PDF học viên `tai_lieu_hoc_vien/buoi_N/bN_slide.pdf` xuất từ `bN_slide.html`. Chưa có BTVN và thuyết minh cho Buổi 5–7.
