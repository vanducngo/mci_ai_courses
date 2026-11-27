# Giáo án n8n · Buổi 1: Nhập môn n8n, cài đặt, workflow đầu tiên

> **Slide:** `n8n - Buổi 1.pdf` (20 slide) · **Thời lượng:** 150 phút (có giải lao 10')
> **Kiến thức nền:** Cẩm nang mục A, B, D1 · **Lab:** Hello World; Telegram + Discord
> **Chú thích:** 🗣 = lời thoại gợi ý · 🖥 = thao tác trên màn hình · ❓ = câu hỏi cho lớp · ⚠ = điểm hay vướng

---

## 0. TRƯỚC BUỔI HỌC

| Việc | Xong |
|---|---|
| Tài khoản n8n Cloud của giảng viên đang chạy; đã tạo sẵn workflow `B1_Mau` để cứu cháy | ☐ |
| Bot Telegram `@..._bot` đã tạo, đã biết Chat ID; một server Discord + webhook URL | ☐ |
| Bảng ánh xạ Dify ↔ n8n (cẩm nang B.2) đã chuyển thành 1 slide/ảnh | ☐ |
| Gửi học viên **trước 1 ngày**: link đăng ký n8n Cloud, yêu cầu cài Telegram, có Discord. **Học viên đăng ký Cloud ngay trước buổi học** | ☐ |
| Màn hình phụ mở sẵn: slide + n8n | ☐ |
| Chuẩn bị 1 phiếu lab (xem mục 7) | ☐ |

## 1. BẢNG THỜI GIAN

| Mốc | Phần | Slide |
|---|---|---|
| 00:00 | 1. Mở đầu, liên hệ khóa Dify | 1–2 |
| 00:15 | 2. Vì sao n8n: so sánh, 4 trụ cột | 3–7 |
| 00:35 | 3. Cài đặt: Cloud vs Self-host, đăng ký | 8–11 |
| 00:55 | 4. Workspace, phân quyền, Credentials | 12–15 |
| 01:15 | ☕ Giải lao 10' | |
| 01:25 | 5. Cấu trúc workflow: Trigger → Transform → Action | 16–17 |
| 01:40 | 6. **Lab 01** Hello World | 18 |
| 02:00 | 7. **Lab 02** Telegram + Discord | 19 |
| 02:20 | 8. Tổng kết, bài về nhà | 20 |
| 02:30 | Kết thúc | |

Trễ giờ: cắt Discord (làm Telegram thôi), Discord giao bài về nhà.

---

## 2. MỞ ĐẦU · 00:00–00:15 · slide 1–2

🗣 *"Khóa trước chúng ta làm **bộ não**: một Agent có Persona, có kho tri thức, có công cụ. Hôm nay làm phần còn thiếu: **nối bộ não đó vào mọi thứ của công ty, và giữ cho nó chạy 24/7**."*

🗣 *"Khóa Dify thầy từng nói: Zalo OA, Fanpage là việc **lắp cửa**, cần công cụ trung gian. Công cụ đó chính là n8n. Hết khóa này mình sẽ lắp được cửa."*

**Chiếu bảng ánh xạ Dify ↔ n8n** (chỉ nói 6 dòng): Bắt đầu ↔ Trigger · Mã ↔ Code · NẾU ↔ IF · Biến ENV ↔ Credentials · Xuất bản ↔ Active · Nhật ký ↔ Executions.

❓ *"Ai từng dùng Zapier, Make, hay Excel macro?"* Đếm tay để biết trình độ.

Đọc slide 2 (4 kết quả): hiểu bản chất, làm chủ cài đặt, quản trị workspace, xây workflow đầu tiên.

🗣 *"Hôm nay không có AI. Buổi 4 mới có AI. Hôm nay làm quen với 'đường ống'."*

## 3. VÌ SAO N8N · 00:15–00:35 · slide 3–7

**Slide 4 (thách thức của nền tảng đóng):** ba điểm: chi phí leo thang, rủi ro dữ liệu, khó mở rộng code.

🗣 *Ví dụ:* **dây chuyền nhà máy**: nguyên liệu (dữ liệu) vào cổng (trigger), đi qua các máy (node), ra thành phẩm. Zapier/Make cho **thuê** dây chuyền tính tiền theo từng thao tác; n8n cho bạn **tự dựng** dây chuyền.

**Slide 5 (so sánh bảng):** đọc cột "Cách tính phí". Ví dụ: *"Một luồng xử lý 50 đơn qua 10 bước. n8n Cloud tính là **1 lần chạy**. Nền tảng tính theo bước sẽ tính cả trăm."*

⚠ **Nói thật:** slide ghi "0 đồng khi self-host". 🗣 *"Phần mềm không tốn tiền, nhưng máy chủ, công quản trị, bảo mật thì tốn."* Và "Fair-code" là **tự cài dùng nội bộ miễn phí, không phải mã nguồn mở hoàn toàn**.

**Slide 6, 7 (3 lỗi phổ biến/4 trụ cột):** đọc nhanh. 4 trụ cột: bảo mật nội bộ, viết code linh hoạt, hàng trăm tích hợp, AI Agent.

⚠ "400+ tích hợp" → 🗣 *"hàng trăm"*.

**Chốt phần 3 (5 phút):** so sánh **n8n vs Dify** bằng 1 câu: *"Dify mạnh truy xuất dữ liệu và chatbot. n8n mạnh kết nối hệ thống. Làm bộ não ở Dify, làm đường ống ở n8n."*

❓ *"Nếu công ty bạn có 300 đơn hàng/ngày cần xử lý qua 8 bước, nền tảng tính theo bước đắt hơn hay rẻ hơn?"*

## 4. CÀI ĐẶT · 00:35–00:55 · slide 8–11

**Slide 9 (Cloud vs Self-host).** Dùng bảng cẩm nang D1.2. Chốt: *"Cả khóa dùng **Cloud**, giống khóa trước dùng cloud.dify.ai."*

**Slide 10 (`npx n8n`): demo 3 phút** 🖥 (máy giảng viên): `node -v` → `npx n8n` → `localhost:5678`.

⚠ **Nói thật 3 điều:** (1) tắt máy là luồng dừng; (2) `localhost` không ai ngoài vào được, nên Webhook từ Facebook không tới; (3) dữ liệu nằm ở thư mục `.n8n`. 🗣 *"Local để hiểu n8n chạy ở đâu. Chạy thật dùng Docker trên VPS."*

**Slide 11 (đăng ký Cloud): học viên làm thật (10')**

🖥 n8n.io → Get started → đăng ký → chọn tên miền (instance) → vào workspace.

⚠ Học viên kẹt: không nhận email xác nhận (kiểm Spam); quên tên miền instance (ghi vào phiếu lab). **Dặn: ghi lại URL instance `xxx.app.n8n.cloud`.**

⚠ Nhắc: bản dùng thử có thời hạn và giới hạn số lần chạy; **đừng chạy vòng lặp vô tận**.

## 5. WORKSPACE · 00:55–01:15 · slide 12–15

**Slide 13 (3 vùng)** 🖥 dẫn tour: thanh trái (Workflows, Credentials, Executions) · Canvas · Cửa sổ node (INPUT | Parameters | OUTPUT).

🗣 *"Cửa sổ node là nơi anh chị ở 80% thời gian. Trái là dữ liệu vào, giữa là cấu hình, phải là dữ liệu ra."*

**Slide 14 (phân quyền):** Owner/Admin/Member. ⚠ 🗣 *"Chia sẻ dự án và phân quyền chi tiết là gói trả phí. Bản học của mình chỉ có một người. Thầy nói để anh chị hiểu doanh nghiệp làm thế nào."*

**Slide 15 (Credentials):** *Ví dụ:* **tủ khóa** của công ty. Chìa khóa (token) để trong tủ, workflow chỉ ghi "lấy chìa số 3". Ai xem workflow cũng không thấy chìa.

Ba lợi ích: tạo một lần dùng nhiều chỗ; đổi một chỗ; xuất workflow không lộ khóa. Nối khóa Dify: *"Giống biến ENV kiểu Secret."*

⚠ **Quy tắc:** *"Không dán token vào ô thường. Không chụp màn hình có token. Lỡ lộ thì **đổi ngay**."*

## ☕ GIẢI LAO · 01:15–01:25

Trong lúc nghỉ: giảng viên kiểm tra học viên nào chưa vào được workspace.

## 6. CẤU TRÚC WORKFLOW · 01:25–01:40 · slide 16–17

**Vẽ lên bảng (không dùng slide):**

```
[Trigger] ─► [Transform] ─► [Action]
 khi nào     biến đổi       làm gì
```

**Khái niệm quan trọng nhất cả khóa (5'):** *item* và *JSON*.

🗣 *"Dữ liệu chạy qua n8n là một **danh sách các dòng** (giống bảng Excel). Mỗi dòng là một **item**. Một node nhận 10 dòng thì **tự chạy 10 lần**, không cần anh chị viết vòng lặp."*

🖥 Gõ trên bảng:

```json
{ "ten": "Lan", "dich_vu": "Chăm sóc da", "gia": 600000 }
```

🗣 *"Đây là JSON: các cặp 'tên: giá trị'. Giống một dòng của bảng Excel: tên cột và giá trị."*

Liệt kê trigger (chỉ nói tên): Manual, Schedule, Form, Webhook, Gmail, Chat. *"Mỗi buổi mình dùng một vài cái."*

❓ *"Trong khóa Dify, ô nào là Trigger?"* → Bắt đầu / Kích hoạt theo lịch / Webhook.

## 7. LAB 01 · Hello World · 01:40–02:00 · slide 18

**🖥 Giảng viên làm trước 5', học viên làm theo 15'.**

1. **Create workflow**, đặt tên `B1_HelloWorld`. 🗣 *"Đặt tên có nghĩa ngay từ đầu, buổi 6 sẽ nói vì sao."*
2. **+** → **Trigger manually** (Manual Trigger).
3. **+** → **Edit Fields (Set)**: Add Field `loi_chao` (String) = `Xin chào Mộc An Spa!`
4. Add Field `gio` = `{{ $now.toFormat('HH:mm dd/MM/yyyy') }}` (**chuyển Expression**).
5. **Execute step**. Xem OUTPUT ở ba chế độ **Table / JSON / Schema**.
6. Ra Canvas, **Execute workflow**: node viền xanh.

⚠ **Lỗi thường gặp:** `{{ $now... }}` hiện nguyên chuỗi → ô đang ở **Fixed**, bấm **Expression**. Quên bấm Save (Ctrl+S).

❓ Hỏi nhanh: *"Có bao nhiêu item ở OUTPUT? Thử bật/tắt 'Include Other Input Fields' xem khác gì."*

**Chốt:** *"Workflow đầu tiên: trigger bắn ra 1 item, node Edit Fields thêm dữ liệu. Đã thấy INPUT → OUTPUT."*

## 8. LAB 02 · Telegram và Discord · 02:00–02:20 · slide 19

**Telegram (12').**

1. Telegram → **@BotFather** → `/newbot` → tên → username kết thúc `bot` → copy **token**.
2. **Nhắn một tin cho bot** (⚠ bắt buộc, nếu không bot không nhắn được).
3. Lấy **Chat ID** (xem cẩm nang D1.9): giảng viên chiếu cách dùng **@userinfobot**. ⚠ Không chụp màn hình có token.
4. n8n → **Credentials → Create → Telegram API** → dán token → Save.
5. Thêm node **Telegram → Send a text message**. Chat ID. Text: `{{ $json.loi_chao }} ({{ $json.gio }})`.
6. **Execute workflow**. Điện thoại rung.

**Discord (8'):** Server Settings → Integrations → Webhooks → New → Copy URL. Node **Discord**, Connection **Webhook**, dán URL. ⚠ URL là bí mật.

**So sánh 1 phút:** Telegram cần bot + token + chat ID, gửi tới người cụ thể, nhận được tin trả lời (Trigger). Discord Webhook chỉ cần URL, gửi một chiều vào kênh.

⚠ **Nếu bot này đã gắn Dify** từ khóa trước: **tạo bot mới** cho n8n (một bot một webhook).

## 9. TỔNG KẾT · 02:20–02:30 · slide 20

**Điểm cần nhớ (viết lên bảng):**

1. n8n = nối **ứng dụng** bằng luồng; Dify = xây **ứng dụng AI**.
2. Trigger → Transform → Action. Dữ liệu là **JSON**, đi theo **item**.
3. **Credentials** giữ khóa. Không lộ token.
4. Cloud để học, self-host để chạy thật.

**Bài về nhà:** hoàn thiện môi trường cá nhân; **bot gửi lời chào hằng ngày**. Gợi ý: `Schedule Trigger` (8:00, timezone Asia/Ho_Chi_Minh) → Edit Fields → Telegram. 🗣 *"Chưa học kỹ lịch, ai làm được thì làm, không thì chạy tay. Buổi 6 sẽ học lịch đàng hoàng."*

**Xem trước Buổi 2:** tạo Google Sheet `KhachHang` (hàng 1: `fullName, email, phone, service, appointmentDate, createdAt`), đăng ký Airtable.

---

## 10. CỨU NHANH (khi lớp gặp sự cố)

| Sự cố | Cách xử lý |
|---|---|
| Học viên không đăng ký được Cloud | Ngồi chung với bạn cạnh bên; giảng viên chiếu; hoặc chạy `npx n8n` nếu có Node.js |
| Telegram không nhận tin | Đã nhắn bot chưa? Chat ID đúng? Token đúng? |
| Biểu thức in nguyên chuỗi | Bấm Expression |
| Trễ giờ | Bỏ Discord, giao bài về nhà |

## 11. CÂU HỎI THƯỜNG GẶP BUỔI 1

| Hỏi | Trả lời |
|---|---|
| "n8n miễn phí không?" | Tự cài dùng nội bộ thì không phí phần mềm; Cloud trả theo gói; có bản thử |
| "Khác gì Zapier?" | Zapier dễ hơn, đắt khi nhiều bước; n8n tự cài được, linh hoạt, cần học nhiều hơn |
| "Khác gì Dify?" | Dify làm bộ não AI; n8n nối hệ thống và tự động hóa |
| "Dữ liệu có an toàn?" | Cloud nằm ở máy chủ hãng; tự cài ở máy mình; che dữ liệu nhạy cảm trước khi gửi AI |
