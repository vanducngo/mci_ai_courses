# n8n · Buổi 4 (V2) · Chạy demo và gửi lớp

> Nguồn flow: `N8N/DuAn_CuaHang/WorkflowMau/tao_04_V2.js` (dùng lại prompt và mã của `tao_04_KhieuNai.js`).
> Build PDF (chạy từ `AI_Course/`): `PDF_UPDATED=08/12/2026 node N8N/TaiLieu_HocVien/nguon/build_phuluc_b2.js N8N_V2/tai_lieu_giang_vien/buoi_4/b4_huong_dan_chay_demo.md N8N_V2/tai_lieu_hoc_vien/buoi_4 N8N/TaiLieu_HocVien/nguon/buoi4_v2 "4 · AI và Trigger"`

## 1. File trong `N8N_V2/tai_lieu_hoc_vien/buoi_4/`

| File | Dùng để |
|---|---|
| `04_KhieuNai_V2.json` | Import vào n8n |
| `gui_khieu_nai.html` | Trang "website của shop", mở bằng Chrome |
| `KhieuNai_mau.csv` | Hàng tiêu đề của Google Sheet |
| `B4_HuongDan_ChayDemo.pdf` | Hướng dẫn cho học viên |

## 2. Thử trước khi gửi (làm trên một tài khoản Cloud sạch)

| ☐ | Việc | Đạt khi |
|---|---|---|
| ☐ | Làm đúng theo PDF, từ đầu, bấm giờ | Xong dưới 20 phút |
| ☐ | Đăng nhập Google cho node `Luu_KhieuNai` trên Cloud | Có dòng mới trong Sheet |
| ☐ | Kiểm tên model ở 2 node Gemini (file đặt `models/gemini-3.8-flash`) | Model còn trong danh sách |
| ☐ | Bấm **Execute workflow** với 11 email mẫu | 11 dòng trong Sheet, KN11 vào "Cần người xem" |
| ☐ | Publish, gửi 3 mẫu từ trang HTML | Khẩn: Telegram báo · Thường: chỉ lưu · Bẫy: cần người xem |
| ☐ | Mở khung chat, hỏi "Đơn DH0044 bao nhiêu tiền?" | Trả lời 4.250.000 |
| ☐ | Ghi số lần gọi AI so với hạn mức miễn phí | Đủ cho 3 lần chạy 11 email |
| ☐ | Chụp ảnh một lần chạy thành công | Dự phòng khi mất mạng hoặc hết hạn mức |

## 3. Trình tự demo (8 phút)

1. Mở trang HTML, bấm **Khiếu nại khẩn**, **Gửi cho shop**. Chờ Telegram kêu.
2. Mở Google Sheets: dòng mới có điểm, nhóm, tóm tắt.
3. Mở tab **Executions**: chỉ đường đi của dữ liệu.
4. Bấm **Email bẫy AI**, gửi. Telegram báo "Cần người xem".
5. Hỏi lớp: nếu AI tự gửi thư trả lời khách thì chuyện gì xảy ra?

## 4. Chỗ cần nói khi dạy Trigger

| Trigger | Trong file | Cách dạy |
|---|---|---|
| Manual | `Bat_Dau` | Chạy 11 email mẫu |
| Webhook | `Nhan_Khieu_Nai` | Thử Test URL trước (**Listen for test event**), rồi Publish và dùng Production URL |
| Chat | `Chat_Thu` | Mở khung chat ở cụm AI Agent |
| n8n Form, Schedule, Gmail | Không có trong file | Thêm tay trên canvas để giới thiệu, xong thì xóa |

⚠ Chạy bằng Production URL không hiện trên canvas, phải xem ở **Executions**.

⚠ Webhook trong bài chưa có xác thực: ai biết URL đều gửi được. Dạy xong nên **Unpublish**.

## 5. Đã thử và chưa thử

Đã chạy trên n8n local 2.48.7 với Gemini giả, Telegram và Sheets thay bằng node ghi log (08/12/2026): import, publish, 3 lần gửi Webhook rẽ đúng 3 đường, 11 email mẫu, lấy đúng Sheet ID từ link, Webhook cho phép trang HTML mở từ máy (CORS).

GV đã chạy trên Cloud (08/12/2026): Webhook, Gemini thật, Sheets, Telegram cảnh báo.

11/12/2026: thêm đường Telegram cho Agent (`Telegram_Hoi` tắt sẵn). Đã kiểm: import và Publish vẫn chạy khi node này tắt. Chưa thử: cụm AI Agent với Gemini thật, đường Telegram.

Giải thích từng node cho GV: `n8n_B4_V2_GiaiThich_Flow.md`.

<!-- PDF: B4_HuongDan_ChayDemo | Buổi 4: Nhận và phân loại khiếu nại bằng AI | Cài đặt và chạy workflow 04_KhieuNai_V2 -->

### Bạn cần có

| Thứ | Lấy ở đâu |
|---|---|
| Tài khoản n8n Cloud | `n8n.io`, bản dùng thử 14 ngày |
| Khóa Gemini API | Google AI Studio (xem hướng dẫn kết nối Gemini) |
| Telegram bot và Chat ID | Đã làm từ Buổi 1 |
| Tài khoản Google | Để tạo Google Sheet |

⚠ Chỉ dùng dữ liệu giả. Không gửi thông tin khách hàng thật cho AI trong bài tập.

### Bước 1 · Tạo Google Sheet

1. Tạo bảng tính mới. Vào **File → Import → Upload**, chọn `KhieuNai_mau.csv`.
2. Đổi tên tab thành đúng `KhieuNai`.
3. Chép link của bảng tính trên thanh địa chỉ.

### Bước 2 · Import workflow

1. Trong n8n tạo workflow mới.
2. Bấm **⋯ → Import from file**, chọn `04_KhieuNai_V2.json`.

### Bước 3 · Điền cấu hình

Mở node `Cau_Hinh`, thay hai giá trị rồi lưu:

| Ô | Điền |
|---|---|
| `chatId` | Chat ID Telegram của bạn |
| `sheetUrl` | Link Google Sheet vừa chép |

### Bước 4 · Gắn 3 credential

| Credential | Node |
|---|---|
| Gemini | `Gemini_Phan_Tich`, `Gemini_Chat` |
| Telegram | `Bao_Khan`, `Can_Nguoi_Xem`, `Bao_Loi_AI` |
| Google Sheets | `Luu_KhieuNai` |

### Bước 5 · Chạy thử với dữ liệu mẫu

Bấm **Execute workflow** (chọn chạy từ `Bat_Dau`). Chờ khoảng 1 phút.

Kết quả đúng: Google Sheet có 11 dòng; Telegram có vài tin khẩn và 1 tin "Cần người xem" của KN11.

### Bước 6 · Nhận khiếu nại từ bên ngoài

1. Bấm **Publish**.
2. Mở node `Nhan_Khieu_Nai`, chọn **Production URL**, chép lại.
3. Mở file `gui_khieu_nai.html` bằng Chrome, dán URL vào ô màu vàng.
4. Bấm một nút **Điền nhanh**, rồi **Gửi cho shop**.
5. Xem Telegram, Google Sheets và tab **Executions**.

⚠ Học xong thì bấm **Unpublish**. Ai biết Webhook URL đều gửi dữ liệu vào được.

### Bước 7 · Chat với trợ lý (AI Agent)

Mở khung chat ở node `Chat_Thu`, hỏi: `Đơn DH0044 bao nhiêu tiền?`, rồi `Ai phụ trách đơn đó?`

### Bước 8 · Hỏi trợ lý qua Telegram (tự chọn)

1. Mở `Telegram_Hoi`, chọn credential Telegram. Ở **Restrict to Chat IDs** điền Chat ID của bạn.
2. Mở `Tra_Loi_Telegram`, chọn credential Telegram.
3. Chọn `Telegram_Hoi`, bấm phím **D** để bật node, rồi bấm **Publish**.
4. Nhắn bot: `Đơn DH0044 bao nhiêu tiền?`

⚠ Nếu bot này đang gắn với chatbot khác (ví dụ Dify), hãy tạo bot mới cho trợ lý: mỗi bot chỉ gửi tin về một nơi.

### Nếu bị lỗi

| Thấy gì | Làm gì |
|---|---|
| Trang HTML báo lỗi 404 | Chưa Publish, hoặc đang dùng Test URL |
| Telegram `chat not found` | Sai `chatId`, hoặc bạn chưa nhắn `/start` cho bot |
| Sheets báo không tìm thấy | Kiểm `sheetUrl` và tên tab `KhieuNai` |
| Gemini báo `429` | Hết hạn mức tạm thời, đợi một phút rồi chạy lại |
| Gemini báo không có model | Mở node Gemini, chọn lại model trong danh sách |
| Gửi rồi mà canvas không đổi | Bình thường, xem ở tab **Executions** |

<!-- /PDF -->
