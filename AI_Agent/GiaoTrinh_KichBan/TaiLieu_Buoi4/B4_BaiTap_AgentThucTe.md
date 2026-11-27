# Bài tập sau Buổi 4: Thiết kế Agent cho công việc thật của bạn

## Mục tiêu

Sau 4 buổi, bạn đã có đủ công cụ để dựng một AI Agent hoàn chỉnh:

| Buổi | Công cụ |
|---|---|
| Buổi 1 | **Persona**: Agent là ai, nói giọng gì, được và không được nói gì |
| Buổi 2 | **Tri thức**: làm sạch và trích xuất tài liệu đưa vào Kiến thức |
| Buổi 3 | **Quy trình**: các node (LLM, Phân loại câu hỏi, Điều kiện, Truy xuất kiến thức…) |
| Buổi 4 | **Công cụ**: ô Mã, Yêu cầu HTTP, Kích hoạt theo lịch, gửi email, ô Agent gọi công cụ |

Bài tập này: **chọn 1 Agent bạn thực sự định dùng trong công việc** và trình bày thiết kế của nó. Giảng viên sẽ đọc và góp ý.

> Nguyên tắc: **1 Agent = 1 việc + 1 nhóm người dùng.** Muốn làm nhiều việc thì chọn một việc làm trước.

---

## Bạn cần nộp gì

### Phần chung (cả hai loại)

1. **Giới thiệu Agent**
   - Tên Agent, loại (☐ Chatbot · ☐ Quy trình)
   - Việc Agent làm (1 câu)
   - Ai dùng, dùng ở kênh nào (Website, Telegram, Zalo, Email…)
   - Hiện nay việc này tốn bao lâu, Agent giúp tiết kiệm được gì

2. **Sơ đồ cấu trúc Agent theo node** (quan trọng nhất)
   - Ảnh chụp canvas Dify, **hoặc** hình vẽ tay / vẽ trên draw.io, Canva… nếu chưa dựng xong
   - Sơ đồ phải thể hiện đủ các node và đường nối giữa chúng

3. **Thuyết minh sơ đồ**: với **mỗi node**, ghi theo bảng:

   | # | Tên node | Loại node | Chức năng | Đầu vào | Đầu ra |
   |---|---|---|---|---|---|
   | 1 | Ví dụ: Phân loại | Phân loại câu hỏi | Chia câu hỏi thành Hỏi giá / Khiếu nại / Khác | Câu hỏi của khách | Nhãn loại câu hỏi |
   | 2 | | | | | |

### Nếu là Chatbot, nộp thêm

- **Persona**: vai trò, giọng văn, điều được nói và không được nói, cách xử lý khi không biết câu trả lời.
- **Từng ô LLM**: System Prompt và các biến dùng trong prompt (biến lấy từ đâu).
- **Tri thức**: danh sách tài liệu đưa vào Kiến thức (tên file, số trang) và **một đoạn mẫu** khoảng nửa trang.
- **Công cụ** (nếu có): Agent được gọi công cụ nào, để làm gì (ví dụ: tra đơn hàng qua API).

### Nếu là Quy trình, nộp thêm

- **Kích hoạt**: khi nào quy trình chạy (người dùng tải file, theo lịch giờ nào, khi có email mới…).
- **Đầu vào và đầu ra** của cả quy trình: nhận gì, trả ra gì, gửi cho ai.
- **Từng ô LLM**: System Prompt và các biến, ghi kèm tên ô. Ví dụ: `Ô "Viết báo cáo": …`
- **Công cụ**: ô Mã (tính toán gì), Yêu cầu HTTP (gọi phần mềm nào), gửi email / Telegram…
- **Kiểm tra và người duyệt**: chỗ nào dễ sai, ai duyệt trước khi gửi đi.

### Giới hạn an toàn (cả hai loại)

Liệt kê ít nhất **3 việc Agent không được tự làm** và cách chặn (không cấp công cụ, cần người duyệt, chỉ cấp quyền đọc…).

---

## Lưu ý bảo mật

- Chỉ dùng **một phần nhỏ tài liệu** (1–3 trang), đã làm sạch: thay tên khách, số điện thoại, doanh thu thật bằng dữ liệu giả.
- **Không** dán khóa API, token, mật khẩu vào bài nộp hay ảnh chụp màn hình.

---

## Cách nộp và phản hồi

| Mục | Quy định |
|---|---|
| Hình thức | 1 file Google Docs hoặc Word, kèm ảnh sơ đồ. Có file app (.ifpkg) thì nộp kèm |
| Tên file | `AgentThucTe_HoTen` |
| Hạn nộp | **Trước Buổi 5 ít nhất 24 giờ** |
| Phản hồi | Giảng viên chọn **một vài Agent tiêu biểu để sửa trực tiếp tại lớp trong Buổi 5**. Các bài còn lại được góp ý qua kênh bài tập của trung tâm |

Agent chưa dựng xong trên Dify vẫn nộp được: điều giảng viên cần nhất là **sơ đồ node và thuyết minh**, để góp ý thiết kế trước khi bạn mất công dựng.
