# n8n Mastery, cách sắp xếp mới (N8N_V2)

Đọc file này trước khi làm việc trong `N8N_V2/`. Thông tin chung của khóa (học viên, dự án Lá Nhỏ Store, sự thật đã chốt, cách tạo PDF, cách làm việc với người dùng) vẫn ở `../N8N/CLAUDE.md`.

## Quy ước thư mục (chốt 11/12/2026)

```
N8N_V2/
  mci_slide/                 6 slide PDF gốc của MCI (bản chép từ ../N8N/Slide/, chỉ đọc)
  tai_lieu_hoc_vien/buoi_N/  file phát cho học viên của buổi N
  tai_lieu_giang_vien/buoi_N/
    bN_slide.html            slide HTML (bấm nút / phím)
    bN_slide_files/          phần riêng của slide (ảnh đã cắt, crop.js, wf.js); bộ máy + font ở ../_chung/slide_engine/
    bN_thuyet_minh_slide.md  lời giảng theo từng slide, gạch đầu dòng theo từng lần bấm
    bN_...                   file khác của buổi, tên bắt đầu bằng bN_
```

- Slide HTML và file thuyết minh luôn ở **cùng một thư mục buổi**.
- File phát lớp giữ nguyên tên đã gửi học viên (ví dụ `04_KhieuNai_V2.json`), vì slide và thư mục Drive của lớp dùng đúng tên đó.
- Buổi 1–3 **chưa chuyển**, vẫn ở `../N8N/`. Khi có lớp mới, giảng viên sẽ làm lại theo khuôn này.
- Bản Buổi 4 cũ (V1, phương án Assistant) vẫn ở `../N8N/` làm lưu trữ.

## Buổi 4 (V2): Trigger và AI, chạy trên n8n Cloud

| File | Nội dung |
|---|---|
| `tai_lieu_giang_vien/buoi_4/b4_slide.html` | 42 slide, 5 phần: ba buổi cuối; vì sao lên Cloud (slide 10 = ảnh n8n tự cài trên VPS `flow.topnet.com.vn` của GV, chỉ là demo phụ, VPS chưa nối Google Sheets nên ảnh thiếu `Luu_KhieuNai`; lớp chạy trên Cloud với JSON đầy đủ); đăng ký Cloud; import + gỡ 7 ô đỏ + 5 cụm; Phần 5 = hai node AI Chain/Agent. Chạy từng node là demo trực tiếp, không có slide |
| `tai_lieu_giang_vien/buoi_4/b4_thuyet_minh_slide.md` | Thuyết minh từng slide, kèm các khối demo trực tiếp ở Phần 5 |
| `tai_lieu_giang_vien/buoi_4/b4_giai_thich_flow.md` | Giải thích từng node cho GV (trọng tâm Trigger, `Phan_Tich_AI`, `Tro_Ly_Shop`) |
| `tai_lieu_giang_vien/buoi_4/b4_hieu_workflow.md` | Nguồn của PDF học viên **đọc lại sau buổi** `B4_HieuWorkflow_KhieuNai.pdf` (17 trang, 11/12/2026, có 10 ảnh từ `b4_anh_pdf/`): bài toán, ý tưởng 5 trạm, sơ đồ, cách truyền dữ liệu (item, `$json`/`.item`/`.first()`, hành trình KN11), từng cụm và từng node (vì sao có, làm gì, vào → ra), chi tiết Chain và Agent, so sánh, quyết định thiết kế, tự kiểm tra. **Không** có phần đăng ký/cài đặt (người dùng chốt: không phải giáo trình). Lệnh build ở đầu file (biến `PDF_N8N="n8n Cloud"`) |
| `tai_lieu_giang_vien/buoi_4/b4_huong_dan_chay_demo.md` | Nguồn của PDF học viên `B4_HuongDan_ChayDemo.pdf`, lệnh build ở đầu file (chạy từ `AI_Course/`) |
| `tai_lieu_giang_vien/buoi_4/b4_slide_files/` | Phần riêng của slide Buổi 4: ảnh, `crop.js` (vùng cắt ảnh), `wfsvg.js` vẽ workflow từ `wf.js`. Bộ máy `engine.js/css` và font đã chuyển sang `_chung/slide_engine/` (12/12/2026). README có lệnh sinh lại `wf.js` |
| `tai_lieu_giang_vien/buoi_4/b4_anh_pdf/` | 10 ảnh slide dùng trong PDF học viên (toàn cảnh + 5 cụm + Chain, Agent, vòng Agent, so sánh). Chụp bằng Edge headless từ một bản sao tạm của `b4_slide.html` đã bỏ `data-steps`, bỏ lớp `dan`, để trống `data-label` (mọi node sáng, không chân trang), ở bước cuối `#N.99`. Ảnh toàn cảnh: cho khung `.wf` của slide 31 phủ cả sân khấu 1920x1080 rồi cắt. Sửa slide thì chụp lại. Script PDF nhận ảnh bằng dòng `![chú thích](đường dẫn tương đối so với file md)` |
| `tai_lieu_giang_vien/buoi_4/b4_anh_chup/` | Ảnh chụp gốc (đăng ký Cloud, import, VPS, P5-xx) |
| `tai_lieu_giang_vien/buoi_4/b4_video/` | Nguồn video giới thiệu workflow (ElevenLabs + canvas). Ra `b4_video_gioi_thieu_workflow.mp4` cạnh thư mục, không lên git |
| `tai_lieu_hoc_vien/buoi_4/` | `04_KhieuNai_V2.json`, `KhieuNai_mau.csv`, `gui_khieu_nai.html`, `B4_HieuWorkflow_KhieuNai.pdf`, `B4_HuongDan_ChayDemo.pdf` (bản ngắn cũ, còn ghi "Import from file" và thiếu `Tra_Loi_Telegram` ở bảng credential) |

- JSON và CSV sinh bởi `../N8N/DuAn_CuaHang/WorkflowMau/tao_04_V2.js` (dùng lại `tao_04_KhieuNai.js`), ghi thẳng vào `tai_lieu_hoc_vien/buoi_4/`. Sửa workflow thì sửa script, chạy lại, rồi sinh lại `wf.js` của slide.
- Kiểm bố cục slide: Edge headless, mở `b4_slide.html?still=1#slide.bước`.
- Ảnh trong slide có email, tên instance Cloud và tên miền VPS thật của GV.
- Còn mở: câu "Trước Buổi 5: cài AI Assistant" ở slide 5 (Cloud có sẵn Assistant), chưa kiểm "Sign in with Google" cho Sheets trên Cloud, chưa kiểm cách import kéo thả hoặc dán trên Cloud.
