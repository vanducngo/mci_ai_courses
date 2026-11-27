# Giáo án n8n · Buổi 5: Webhook và AI Agent đa kênh vận hành 24/7

> **Slide:** `n8n - Buổi 5.pdf` · **Thời lượng:** 150 phút (giải lao 10')
> **Kiến thức nền:** Cẩm nang B.4, D5 · **Lab:** Webhook bằng curl → lọc → gọi **Dify API** → trả lời; kênh nhắn tin
> 🗣 lời thoại · 🖥 thao tác · ❓ câu hỏi · ⚠ điểm hay vướng

> **Đây là buổi khó và dễ hỏng nhất.** Facebook/Zalo cần duyệt ứng dụng, xác minh, token hết hạn. **Phần lõi (Webhook → lọc → Dify → trả lời) làm cho mọi học viên bằng Telegram hoặc curl.** Messenger/Zalo: giảng viên demo, học viên làm nếu đủ điều kiện.

---

## 0. TRƯỚC BUỔI HỌC (làm trước ≥ 3 ngày)

| Việc | Xong |
|---|---|
| **Chatbot Dify Mộc An Spa đã xuất bản**, bật Bộ nhớ, lấy **khóa API ứng dụng** `app-...` | ☐ |
| Thử gọi Dify từ n8n (HTTP Request, mục B.4 cẩm nang) **thành công** | ☐ |
| **Messenger demo:** Meta for Developers → tạo App (loại Business) → thêm Messenger → liên kết Fanpage thử → lấy **Page Access Token**; **App ở chế độ Development**, thêm tài khoản thử làm tester | ☐ |
| Nếu Fanpage bị chặn: chuẩn bị **video ghi sẵn** demo | ☐ |
| Zalo OA (tùy chọn): chỉ chiếu tài liệu/ảnh chụp, **không làm trực tiếp** | ☐ |
| Mở **docs Facebook/Zalo hiện hành**, kiểm tên quyền, thời hạn token, endpoint | ☐ |
| Workflow mẫu `B5_Mau` | ☐ |
| Máy giảng viên có `curl` hoặc Postman/Hoppscotch | ☐ |

⚠ **Slide cần chỉnh:** (a) slide 13: Zalo và Messenger **không dùng chung** một payload; (b) "1.8 giây/dưới 3 giây" là số minh họa; (c) "chậm quá 5 giây" đúng tinh thần: **trả 200 sớm**.

## 1. BẢNG THỜI GIAN

| Mốc | Phần | Slide |
|---|---|---|
| 00:00 | 1. Chữa bài B4; "một bộ não, nhiều cửa" | 1–2 |
| 00:10 | 2. Polling vs Webhook; Test vs Production; 3 lớp phòng vệ | 3–8 |
| 00:30 | 3. **Lab A** Webhook bằng curl, lọc dữ liệu | — |
| 00:50 | 4. Kết nối AI Agent: n8n Agent vs gọi **Dify API** | 9–11 |
| 01:15 | ☕ 10' | |
| 01:25 | 5. Đặc điểm Zalo OA / Messenger / Slack | 12–14 |
| 01:40 | 6. **Lab B** Chatbot kênh nhắn tin | 15–18 |
| 02:20 | 7. Ba lỗi nghiêm trọng, tổng kết | 19–20 |
| 02:30 | Kết thúc | |

Trễ giờ: bỏ Slack; Lab B chỉ demo.

---

## 2. CHỮA BÀI B4 · MỞ BÀI · 00:00–00:10

Chữa 2 bài (JSON đúng/sai). ❓ *"Có ai thử email 'bỏ qua hướng dẫn' chưa? AI làm gì?"*

**Vẽ sơ đồ "một bộ não, nhiều cửa" của khóa Dify (mục 6.8):**

```
Telegram ─┐
Zalo OA  ─┼─► [ n8n: cửa ngõ ] ─► [ Dify: bộ não ] ─► trả lời
Fanpage  ─┘
```

🗣 *"Khóa trước thầy nói: Zalo OA, Fanpage cần công cụ trung gian. Hôm nay mình **làm** công cụ đó. Bộ não là chatbot Dify mình đã làm, n8n lo nhận tin, xác minh, gửi trả."*

## 3. WEBHOOK · 00:10–00:30 · slide 3–8

**Slide 4 (Polling vs Webhook):** 🗣 *"Polling: cứ 5 phút ra hòm thư xem có thư không. Webhook: có thư thì **bưu tá bấm chuông**."* Gmail Trigger ở Buổi 4 là polling. Webhook không tốn lượt hỏi vô ích.

**Slide 5 (3 bước):** khách gửi → nền tảng POST tới URL → n8n **trả 200 ngay**. 🗣 *"Không thấy 200 thì nền tảng gửi lại: khách nhận tin trùng."*

**Slide 7 (Test URL vs Production URL) ← trọng tâm:**

| | Test URL | Production URL |
|---|---|---|
| Nghe khi nào | Sau khi bấm *Listen for test event*, tạm thời | **Liên tục**, khi **Active** |
| Dùng | Bắt dữ liệu mẫu | Khai báo cho Facebook/Zalo |
| Đường dẫn | `/webhook-test/...` | `/webhook/...` |

🗣 **Câu thần chú:** *"Thử bằng Test. Chạy thật bằng Production **và bật Active**."* ⚠ Lỗi số 1: khai Test URL cho Facebook → vài phút sau bot im lặng.

**Slide 8 (3 lớp phòng vệ):** Header Auth · chữ ký HMAC · IP whitelist. 🗣 *"URL webhook công khai: ai biết URL cũng gửi tin giả được. Header Auth là mức tối thiểu."* Chỉ nêu khái niệm, không cài HMAC trên lớp.

## 4. LAB A · WEBHOOK BẰNG CURL · 00:30–00:50

**Mọi học viên làm, không cần Meta/Zalo (20').**

1. Workflow `B5_Webhook`: node **Webhook** · POST · Path `moc-an` · Respond **Immediately**. Copy **Test URL**.
2. Bấm **Listen for test event**. Gửi (máy giảng viên chiếu):

```bash
curl -X POST "<TEST URL>" -H "Content-Type: application/json" \
  -d '{"sender_id":"u123","message_text":"Giá gói 10 buổi bao nhiêu?"}'
```

PowerShell: `Invoke-RestMethod -Method Post -Uri "<TEST URL>" -ContentType 'application/json' -Body '{"sender_id":"u123","message_text":"Xin chào"}'` (hoặc Hoppscotch/Postman).

3. Xem OUTPUT: ⚠ dữ liệu nằm trong **`body`** → `{{ $json.body.message_text }}`.
4. **Edit Fields**: `sender_id`, `message_text` lấy từ `body`.
5. **IF** lọc: `message_text` không rỗng. (Chuẩn bị bước "bỏ qua tin của bot".)
6. Lưu → **bật Active** → đổi URL sang **Production** → gọi lại bằng curl → xem ở **Executions** (⚠ Production không hiện trên canvas, xem ở Executions).

❓ *"Tắt Active rồi gọi Production URL thì sao?"* → 404. Cho học viên tự thấy.

## 5. KẾT NỐI AI AGENT · 00:50–01:15 · slide 9–11

**Slide 10 (so với bot luật cũ):** hiểu tự nhiên · tự gọi công cụ · nhớ hội thoại. (Là nội dung khóa Dify.)

**Hai cách có "bộ não":**

| | A. AI Agent node của n8n | **B. Gọi chatbot Dify (làm trên lớp)** |
|---|---|---|
| Khi nào | Mọi thứ nằm trong n8n | Đã có Dify với Persona + RAG |
| Nhớ khách | Simple Memory, Session ID = `sender_id` | `conversation_id` + `user` |

🗣 *"Mình chọn **B**: tái dùng chatbot khóa trước, có kho tri thức và Persona kỹ. A giới thiệu và cho ai thích thử bằng Chat Trigger."*

**🖥 Cả lớp làm (15'):** thêm **HTTP Request** sau IF:

| Mục | Giá trị |
|---|---|
| Method / URL | POST `https://api.dify.ai/v1/chat-messages` |
| Authentication | **Header Auth** credential: `Authorization` = `Bearer app-xxxx` |
| Body (JSON) | xem dưới |
| Options → Timeout | 60000 |

```json
{
  "inputs": {},
  "query": "{{ $json.message_text }}",
  "response_mode": "blocking",
  "conversation_id": "",
  "user": "kenh-{{ $json.sender_id }}"
}
```

Chạy → OUTPUT có `answer` và `conversation_id`. 🗣 *"Giống hệt bài Telegram khóa Dify: `POST /chat-messages`."*

**Trí nhớ ← điểm hay nhất:** gọi lần 2 **với `conversation_id` lần 1** → bot nhớ. Không có thì mất trí nhớ. ❓ *"Lưu `conversation_id` ở đâu để khách quay lại vẫn nhớ?"* → Sheet `PhienKhach` (cột `sender_id, conversation_id`); hoặc n8n Data table. 🗣 *"Slide gọi là 'sessionId'. Ở Dify là `user` + `conversation_id`."*

**Ánh xạ slide 11 ↔ Dify:** sessionId → `user` + `conversation_id` · câu hỏi → `query` · ngữ cảnh → `inputs` · câu trả lời → `answer` · cờ chuyển người → quy tắc trong Persona Dify rồi IF trong n8n.

⚠ **Timeout 60s** vì Dify có thể trả chậm.

## ☕ GIẢI LAO · 01:15–01:25

## 7. ĐẶC ĐIỂM TỪNG KÊNH · 01:25–01:40 · slide 12–14

**Slide 13 (bảng đối chiếu), đọc cùng bảng cẩm nang D5.4:**

| | Zalo OA | Messenger | Slack |
|---|---|---|---|
| Định danh | `user_id` | **PSID** | Channel/User ID |
| Cửa sổ trả lời | có giới hạn | **24 giờ** | không |
| Xác thực webhook | secret/chữ ký | **Verify Token (GET `hub.challenge`)** | challenge |
| Độ khó | cao | rất cao (duyệt) | thấp |

⚠ 🗣 *"Con số và tên quyền của Zalo, Meta **thay đổi thường xuyên**; thầy đã mở tài liệu mới nhất trước buổi học."*

**Slide 14 (payload gửi):** ⚠ 🗣 *"Slide ghi chung Zalo/Messenger. Thật ra **hai cấu trúc khác nhau**."* Chiếu 2 mẫu ở cẩm nang D5.4. Nhấn **JSON.stringify**: *"Câu trả lời AI có xuống dòng hoặc dấu nháy sẽ làm hỏng body JSON. Dùng `{{ JSON.stringify($json.answer) }}`."*

**Điều kiện thực tế (3'):** Messenger muốn phục vụ **mọi** khách phải qua **App Review** + xác minh doanh nghiệp; Development mode chỉ admin/tester nhắn thử được. Zalo OA cần **OA đã xác thực**, token phải làm mới. (Khóa Dify: đã ghi.)

## 8. LAB B · CHATBOT KÊNH NHẮN TIN · 01:40–02:20 · slide 15–18

**Sơ đồ slide 16 + hiệu chỉnh:**

```
Webhook (POST) ─► IF (không echo, có text) ─► HTTP: Dify ─► Lưu conversation_id ─► HTTP: Send API
Webhook (GET)  ─► Respond to Webhook (trả hub.challenge)     ← chỉ Messenger
```

### Phần chung cho mọi học viên (làm theo Telegram, 25')

Dùng **Telegram Trigger** thay cho Messenger (cùng khái niệm webhook, không cần duyệt):

1. **Bot mới** (⚠ không dùng bot đang gắn Dify) → credential Telegram.
2. **Telegram Trigger** (Updates: message). Bật Active.
3. **IF**: bỏ tin không có text (`{{ $json.message.text }}` không rỗng) và bỏ tin do bot gửi (`message.from.is_bot` = false).
4. **HTTP Dify** (như phần 5), `user` = `telegram-{{ $json.message.chat.id }}`.
5. **Telegram: Send message** `chatId = {{ $('Telegram Trigger').item.json.message.chat.id }}`, text = `{{ $json.answer }}`.
6. Nhắn bot: hỏi *"Gói 10 buổi giá bao nhiêu?"* → bot trả theo tài liệu RAG. Hỏi tiếp *"Thế bảo lưu được không?"* → kiểm tra bot nhớ (cần lưu `conversation_id`).

⚠ **Ba lỗi nghiêm trọng (slide 19), cho học viên tự gây ra rồi sửa:** *Echo loop:* bỏ IF lọc `is_bot`, nhắn bot, xem ra sao (dừng nhanh, đừng để chạy lâu). *Chậm:* webhook trả 200 sớm. *Lộ token:* tìm token trong chỗ nào nhìn thấy được.

### Messenger (giảng viên demo, 15')

🖥 Trình tự trên màn hình: Webhook **GET** (Production URL) → IF `verify_token` khớp → **Respond to Webhook** text `{{ $json.query['hub.challenge'] }}` → dán URL + Verify Token vào Meta → **Verify and Save** → subscribe `messages`. Webhook **POST**: lọc `is_echo`, lấy `body.entry[0].messaging[0].sender.id` và `...message.text` → Dify → **Send API** `POST https://graph.facebook.com/<phiên bản>/me/messages` (Header Auth Bearer Page token, body `recipient.id`, `message.text`).

Nhắn Fanpage bằng tài khoản tester → bot trả lời. ⚠ Nếu mạng/Meta hỏng: **chiếu video ghi sẵn**.

🗣 Chốt: *"Lắp cửa Messenger khác Telegram ở: xác minh GET, chữ ký, quy tắc 24 giờ, duyệt ứng dụng. Phần bộ não gọi Dify **giống hệt**."*

## 9. TỔNG KẾT · 02:20–02:30 · slide 20

**Ba lỗi (slide 19):**

| Lỗi | Hậu quả | Phòng |
|---|---|---|
| Echo loop | Bot tự trả lời chính nó, tốn tiền | Lọc `is_echo`/`is_bot` |
| Phản hồi chậm >vài giây | Nền tảng gửi lại → tin trùng | Respond **Immediately** |
| Lộ token | Ai cũng điều khiển Fanpage | Credentials, không để token trong URL/ô thường |

**Điểm cần nhớ:** (1) Webhook = được báo; (2) **Test ≠ Production, phải Active**; (3) **lọc echo, trả 200 sớm**; (4) n8n làm cửa ngõ, **Dify làm bộ não**; (5) mỗi kênh một quy tắc, thử trên từng kênh; (6) bot công khai ai cũng nhắn được, mỗi tin tốn lượt AI.

**Bài về nhà (slide 20):** Webhook → AI Agent → trả lời, trên **Zalo OA hoặc Messenger; chấp nhận Telegram/curl nếu không có OA/Fanpage**, miễn đủ: Webhook → lọc → Dify → trả lời + có nhớ hội thoại. **Chấm:** lọc echo, Production + Active, không lộ token, lưu `conversation_id`.

**Xem trước Buổi 6:** có Google Sheet `LichBai` (`id,noiDung,linkAnh,ngayDang,status`) với 3–5 bài `Pending`.

---

## 10. CỨU NHANH

| Sự cố | Cách xử lý |
|---|---|
| Production URL 404 | Chưa **Active**; sai `/webhook/` vs `/webhook-test/` |
| Dify trả 401 | Khóa `app-...` sai; Header phải là `Bearer <khóa>` |
| Dify trả 404/`conversation not exists` | `conversation_id` sai/đã xóa → để trống |
| Telegram Trigger không nhận | Webhook bot bị chiếm bởi nơi khác (Dify) → tạo bot mới |
| Body JSON lỗi | Dùng `JSON.stringify` cho `answer` |
| Meta không cho Verify | Kiểm tra `verify_token` khớp, URL Production, workflow đã Active |
| Bot trả tin lặp | Thiếu lọc echo / không trả 200 sớm |
| Trễ giờ | Lab B chỉ để giảng viên demo |
