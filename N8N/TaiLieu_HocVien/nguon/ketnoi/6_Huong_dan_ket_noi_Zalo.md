# Nguồn PDF: hướng dẫn kết nối Zalo Bot

<!-- PDF: 6_Huong_dan_ket_noi_Zalo_MCI | Gửi tin Zalo từ n8n bằng Zalo Bot | Tạo bot trên điện thoại, lấy chat_id, gửi tin bằng node HTTP Request -->

### Có ba "đường Zalo", đừng nhầm

| Đường | Gửi cho ai | Điều kiện | Tài liệu này |
| --- | --- | --- | --- |
| **Zalo Bot** | Người đã nhắn cho bot | Tạo miễn phí trên app Zalo | **Có** |
| **Zalo OA + ZNS** | Số điện thoại khách hàng | Official Account doanh nghiệp, mẫu tin được duyệt, trả phí từng tin | Không |
| **Zalo cá nhân** | Bạn bè | Không có API chính thức; công cụ giả lập vi phạm điều khoản, dễ bị khóa tài khoản | Không dùng |

### Vì sao dùng HTTP Request

n8n có sẵn node Telegram, Gmail, Google Sheets, nhưng **không có node Zalo**. Khi một ứng dụng không có node sẵn mà có **API**, ta dùng node **HTTP Request** và tự điền, như viết một lá thư:

| Phần của lá thư | Trong node | Với Zalo |
| --- | --- | --- |
| Địa chỉ | URL | `https://bot-api.zaloplatforms.com/bot<TOKEN>/sendMessage` |
| Cách gửi | Method | `POST` (gửi dữ liệu đi) |
| Gửi cho ai | Body `chat_id` | Mã cuộc trò chuyện |
| Nội dung | Body `text` | Tin nhắn |

> Học được node này là bạn nối được với **bất kỳ dịch vụ nào có API**.

### Bước 1 · Tạo bot (BẮT BUỘC trên app Zalo điện thoại)

> Zalo trên máy tính không tìm được Zalo Bot Manager. Hãy dùng điện thoại.

1. App Zalo điện thoại → ô tìm kiếm gõ **Zalo Bot Manager** (chọn tab Official Account nếu có) → chọn tài khoản có dấu xác thực → **Quan tâm**.
2. Mở khung chat, bấm menu **Tạo bot**. Ứng dụng nhỏ **Zalo Bot Creator** mở ra.
3. Đặt tên bot, **bắt buộc bắt đầu bằng "Bot"**, ví dụ `Bot LaNho Lan` → **Tạo Bot**.
4. Zalo nhắn cho bạn **Bot Token** dạng `123456789:abc-xyz`. Tin này hiện cả trên Zalo PC: copy vào Notepad.

### Bước 2 · Nhắn cho bot một câu

Tìm bot vừa tạo trên Zalo, mở khung chat, gửi `xin chào`. Bot chỉ biết `chat_id` của bạn sau khi bạn nhắn cho nó.

### Bước 3 · Lấy chat_id bằng n8n

1. Tạo workflow nháp `99_ThuZalo` → **Trigger manually** → `+` → **HTTP Request**.
2. **Method:** `POST`. **URL:** `https://bot-api.zaloplatforms.com/bot<TOKEN>/getUpdates`. Thay `<TOKEN>` bằng token, **dán liền sau chữ `bot`**, không dấu cách, không giữ dấu `<` `>`. **Send Body:** tắt.
3. Bấm **Execute step**, rồi **trong vòng 30 giây** nhắn cho bot một câu mới (ví dụ `test`).
4. Mở OUTPUT dạng **JSON**, tìm `result` → `message` → `chat` → `id`. Đó là `chat_id`.

```json
{
  "ok": true,
  "result": {
    "message": {
      "chat": { "id": "abc.xyz...", "chat_type": "PRIVATE" },
      "text": "test"
    }
  }
}
```

> Ra `"ok": false`, `"Request timeout"`, `error_code` 408: **không phải lỗi token**. `getUpdates` ngồi chờ khoảng 30 giây; không có tin **mới** thì báo hết giờ. Bấm Execute trước, rồi mới nhắn.

> Nếu `result` là một danh sách, `chat_id` nằm ở `result[0].message.chat.id`.

### Bước 4 · Gửi tin

1. Thêm node **HTTP Request** mới, điền:

| Ô | Giá trị |
| --- | --- |
| Method | `POST` |
| URL | `https://bot-api.zaloplatforms.com/bot<TOKEN>/sendMessage` |
| Authentication | None |
| Send Body | Bật |
| Body Content Type | JSON |
| Specify Body | Using Fields Below |
| Body Parameters → `chat_id` | `chat_id` của bạn (Fixed) |
| Body Parameters → `text` | `Xin chào từ n8n` |

2. **Execute step**. Zalo nhận tin. OUTPUT có `"ok": true` và `message_id`.
3. Xong thì **xóa workflow nháp** `99_ThuZalo`, vì URL chứa token.

### Bước 5 · Dùng trong workflow đơn hàng (Buổi 3)

Node gửi Zalo trong file demo tên **HTTP Request** (nên đổi thành `Gui_Zalo`), nối từ `Soan_Bao_Cao`.

| Việc | Cách làm |
| --- | --- |
| Thay token | URL: thay `<Your_Bot_Token>` |
| Thay người nhận | Body `chat_id`: thay `<Your_Zalo_Chat_ID>` |
| Nội dung | Body `text` đã đặt sẵn `{{ $json.noiDung }}` (bản báo cáo) |
| Chưa có Zalo Bot | Chọn node, bấm phím `D` để tắt, workflow vẫn chạy |

Mỗi tin dài tối đa **2.000 ký tự**.

### Lỗi thường gặp

| Hiện tượng | Cách sửa |
| --- | --- |
| `"ok": false` | Đọc ô `description` trong OUTPUT |
| Lỗi 404 | URL sai: thiếu chữ `bot` trước token, hoặc sai `sendMessage` (phân biệt hoa thường) |
| Báo sai token | Dán lại, không thừa dấu cách, không còn dấu `<` `>` |
| Lỗi 408 khi lấy chat_id | Bấm Execute trước, nhắn bot trong 30 giây |
| Lỗi 410 | `chat_id` không hợp lệ |
| Lỗi 422 | Bot không được phép gửi tới `chat_id` này |
| Lỗi 429 | Hết hạn mức tin của bot |

### Giới hạn và câu hỏi thường gặp

Thông tin theo tài liệu chính thức `bot.zaloplatforms.com`, đọc ngày 30/11/2026. Hạn mức có thể thay đổi, hãy kiểm lại trước khi dùng cho công việc.

| Câu hỏi | Trả lời |
| --- | --- |
| Gói miễn phí được gì? | Tối đa 3 bot; mỗi bot tối đa 50 người dùng; 3.000 tin/tháng |
| Gửi vào nhóm Zalo được không? | Tính năng bot trong nhóm đang thử nghiệm, chưa ổn định |
| Nhắn cho người chưa từng nhắn bot? | Tài liệu không nói rõ. Chắc nhất: người nhận nhắn bot trước |
| Gửi theo số điện thoại khách? | Đó là ZNS qua Official Account, có phí |
| n8n cài trên máy có gửi được không? | Được, vì n8n **gọi ra** máy chủ Zalo. Muốn **nhận** tin tự động mới cần địa chỉ công khai |

### Bảo mật: token nằm ngay trong URL

1. Khác Telegram, token Zalo Bot nằm trong đường link của node, nên **file workflow tải về có chứa token**.
2. Trước khi gửi file cho ai: mở node, xóa token khỏi URL, **rồi mới** Download.
3. Không chiếu hoặc chụp ô URL.
4. Lỡ lộ: vào Zalo Bot Creator → reset token → dán token mới.

### Tự kiểm tra

| ☐ | Đã làm được |
| --- | --- |
| ☐ | Có bot Zalo và token |
| ☐ | Lấy được `chat_id` |
| ☐ | Nhận được tin gửi từ n8n |
| ☐ | Đã xóa workflow nháp chứa token |

<!-- /PDF -->
