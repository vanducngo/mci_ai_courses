# Nguồn PDF: hướng dẫn kết nối Telegram

<!-- PDF: 2_Huong_dan_ket_noi_Telegram_MCI | Kết nối n8n với Telegram | Tạo bot, lấy Chat ID cá nhân và nhóm, gửi tin từ workflow -->

### Bạn sẽ làm được gì

```text
 n8n  ──(Token: "tôi là bot nào")──►  Telegram  ──(Chat ID: "gửi cho ai")──►  Bạn hoặc Nhóm
```

| Khái niệm | Là gì | Ví dụ đời thường | Vì sao cần |
| --- | --- | --- | --- |
| **Bot** | Một tài khoản Telegram do chương trình điều khiển | Nhân viên trực tổng đài tự động | n8n không đăng nhập bằng tài khoản cá nhân của bạn. Nó nói chuyện qua bot |
| **BotFather** | Bot chính thức của Telegram, dùng để tạo bot khác | Quầy cấp thẻ nhân viên | Chỉ nơi này cấp được Token |
| **Token** | Chuỗi bí mật điều khiển bot, dạng `1234567890:AAH...` | Chìa khóa của bot | Ai có Token là gửi tin nhân danh bot được |
| **Chat ID** | Dãy số chỉ một người hoặc một nhóm | Địa chỉ nhà người nhận | Có bot mà không có Chat ID thì không biết gửi đi đâu |
| **Credential** | Chỗ n8n cất Token | Tủ khóa | Token không nằm lộ trong workflow, tạo một lần dùng cho nhiều node |

> **Câu cần nhớ: Token cho biết bot nào gửi. Chat ID cho biết gửi cho ai.**

### Phần 1 · Tạo bot (khoảng 5 phút)

1. Mở Telegram (điện thoại hoặc máy tính). Ở ô tìm kiếm gõ `@BotFather`.
2. Chọn tài khoản **có dấu tích xanh**. Có nhiều bot giả tên gần giống: gửi Token cho bot giả là mất bot.
3. Bấm **Start**, gõ lệnh `/newbot` rồi gửi.
4. BotFather hỏi **tên hiển thị**. Đây là tên người nhận nhìn thấy, đặt tự do, ví dụ `La Nho Thong Bao`.
5. BotFather hỏi **username**. Bắt buộc **kết thúc bằng `bot`** và chưa ai dùng, ví dụ `lanho_tenban_bot`. Bị trùng thì thêm số.
6. BotFather trả về **Token**. Copy và dán tạm vào Notepad.
7. Bấm đường link `t.me/...` trong tin của BotFather để mở bot vừa tạo, bấm **Start** (hoặc nhắn `hi`).

> **Vì sao bắt buộc bước 7?** Telegram không cho bot chủ động nhắn người chưa từng nói chuyện với nó, để chống tin rác. Bỏ bước này, khi gửi sẽ gặp lỗi `chat not found`.

> **Nên tạo bot riêng cho n8n.** Nếu bot đang gắn với hệ thống khác (ví dụ Dify) và bạn dùng thêm n8n để **nhận** tin, hai bên sẽ giành nhau, vì mỗi bot chỉ nhận tin về một nơi.

### Phần 2 · Lấy Chat ID cá nhân

1. Ở ô tìm kiếm Telegram gõ `@userinfobot`, mở và bấm **Start**.
2. Bot trả về dòng `Id: 123456789`. Đó là Chat ID của bạn. Copy lại.

| Loại | Dạng Chat ID |
| --- | --- |
| Cá nhân | Số **dương**, ví dụ `123456789` |
| Nhóm | Số **âm**, ví dụ `-5123456789` |
| Nhóm lớn (supergroup), kênh | Số âm bắt đầu bằng `-100`, ví dụ `-1001234567890` |

> `@userinfobot` là bot của bên thứ ba. Chỉ cần bấm Start, **không gửi Token** hay thông tin gì khác cho nó.

### Phần 3 · Cất Token vào Credential trong n8n

1. Mở n8n (`http://localhost:5678`) → trang **Overview** → tab **Credentials** → **Create credential**.
2. Gõ `telegram`, chọn **Telegram API**.
3. Ô **Access Token**: dán Token. Ô **Base URL** giữ nguyên.
4. Bấm vào tên ở góc trên cửa sổ, đổi thành `Telegram_LaNho`.
5. Bấm **Save**. n8n kiểm tra Token và báo kết nối thành công.

> **Vì sao dùng Credential thay vì dán Token vào node?** (1) Token được mã hóa và không hiện lại trên màn hình. (2) File workflow tải về **không chứa** Token, gửi cho người khác an toàn hơn. (3) Đổi Token chỉ sửa một chỗ.

### Phần 4 · Gửi tin thử

1. Tạo workflow mới → **Add first step** → **Trigger manually**.
2. Bấm `+` → gõ `telegram` → chọn **Telegram** → hành động **Send a text message**.
3. Điền theo bảng:

| Ô | Giá trị | Giải thích |
| --- | --- | --- |
| Credential | `Telegram_LaNho` | Bot nào gửi |
| Resource | Message | Làm việc với tin nhắn |
| Operation | Send Message | Gửi tin |
| Chat ID | Chat ID của bạn | Gửi cho ai |
| Text | `Xin chào từ n8n` | Nội dung |

4. Bấm **Execute step**. Điện thoại nhận tin. OUTPUT của node có `ok: true` và `message_id`.

### Phần 5 · Gửi vào nhóm

**5.1. Tạo nhóm và thêm bot**

1. Telegram → **New Group** (Nhóm mới) → đặt tên, ví dụ `Lá Nhỏ · Đơn hàng`.
2. Thêm thành viên: gõ **username của bot** (đuôi `bot`) → tạo nhóm.
3. Mở thông tin nhóm → **Administrators** (Quản trị viên) → **Add Admin** → chọn bot → lưu.
4. Gửi một tin bất kỳ trong nhóm, ví dụ `chào bot`.

> **Vì sao cho bot làm quản trị viên?** Nhiều nhóm hạn chế quyền gửi của thành viên. Làm quản trị viên thì bot chắc chắn gửi được.

**5.2. Lấy Chat ID của nhóm, cách 1 (dễ nhất)**

1. Trên máy tính mở `web.telegram.org`, đăng nhập, bấm vào nhóm.
2. Nhìn thanh địa chỉ: dãy số sau dấu `#`, **kể cả dấu trừ**, là Chat ID. Ví dụ `#-1001234567890` thì Chat ID là `-1001234567890`.

**5.3. Cách 2: getUpdates (dùng khi cách 1 không ra)**

1. Làm trên máy riêng, **không chia sẻ màn hình**, vì địa chỉ này chứa Token.
2. Trong nhóm gõ `/start@username_cua_bot`.
3. Mở trình duyệt, vào `https://api.telegram.org/bot<TOKEN>/getUpdates`, thay `<TOKEN>` bằng Token (giữ chữ `bot` đứng trước).
4. Tìm đoạn `"chat":{"id":-100...`. Số đó là Chat ID.

> **Vì sao phải gõ `/start@...`?** Mặc định bot trong nhóm chỉ nhìn thấy lệnh và tin nhắc đến nó, nên tin thường có thể không xuất hiện trong getUpdates.

**5.4. Gửi thử:** đổi ô **Chat ID** của node Telegram thành số âm vừa lấy → **Execute step** → tin hiện trong nhóm.

### Phần 6 · Soạn nội dung tin

| Việc | Cách làm | Vì sao |
| --- | --- | --- |
| Chèn dữ liệu vào tin | Chuyển ô Text sang **Expression**, viết `{{ $json.tenKhach }}` hoặc kéo trường từ cột INPUT thả vào | Ô **Fixed** gửi nguyên chữ `{{ ... }}` |
| Xuống dòng | Nhấn Enter trong ô Text | |
| Bỏ dòng *"This message was sent automatically with n8n"* | **Additional Fields → Add Field → Append n8n Attribution**, tắt | Mặc định n8n tự gắn dòng này |
| Tin có dấu `_` hoặc `*` bị lỗi | **Additional Fields → Add Field → Parse Mode → HTML** | Nếu không chọn gì, n8n gửi theo kiểu Markdown, hai ký tự đó bị hiểu là lệnh định dạng |
| In đậm | Chọn Parse Mode HTML rồi viết `<b>chữ đậm</b>` | |

### Phần 7 · Dùng trong workflow đơn hàng (Buổi 3)

| Node | Gửi tới | Chat ID | Số tin mỗi lần chạy |
| --- | --- | --- | --- |
| `Bao_DonLoi` | Cá nhân (người xử lý lỗi) | Số dương | 1 |
| `Bao_HoanTien` | Nhóm | Số âm | 2 |
| `Bao_VIP` | Nhóm | Số âm | 6 |
| `Bao_Cao_Nhom` | Nhóm | Số âm | 1 |

Mở từng node: chọn credential `Telegram_LaNho`, thay `<Your_Chat_ID_Ca_Nhan>` hoặc `<Your_Chat_ID_Nhom>` bằng số thật. Chưa có nhóm thì dán Chat ID cá nhân vào cả bốn node.

### Lỗi thường gặp

| Thông báo hoặc hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| `Bad Request: chat not found` | Chưa nhắn cho bot; Chat ID sai; thiếu dấu trừ; bot chưa ở trong nhóm | Kiểm lần lượt bốn điều đó |
| `Unauthorized` (401) | Token sai, thiếu ký tự, thừa dấu cách | Mở credential, dán lại Token |
| *"group chat was upgraded to a supergroup chat"* | Nhóm được nâng cấp, Chat ID đổi sang dạng `-100...` | Lấy lại Chat ID |
| `can't parse entities` | Tin có ký tự định dạng bị lẻ | Đặt Parse Mode = HTML |
| `Too Many Requests` (429) | Gửi quá nhiều tin trong thời gian ngắn | Chờ rồi chạy lại; chia đợt bằng **Loop Over Items** và **Wait** |
| Tin có nguyên chữ `{{ $json... }}` | Ô Text đang ở Fixed | Chuyển sang Expression |
| Tin có chữ `undefined` | Sai tên trường (kể cả chữ hoa, chữ thường) | So với cột INPUT |
| Không lỗi nhưng nhóm không thấy tin | Bot bị hạn chế quyền | Cho bot làm quản trị viên |

### Bảo mật

1. Không chụp màn hình có Token hoặc Chat ID. Không dán Token vào nhóm chat.
2. Lỡ lộ Token: mở `@BotFather` → gõ `/revoke` → chọn bot → dán Token mới vào credential `Telegram_LaNho`.
3. Chat ID nằm **trong node**, nên file workflow tải về **có chứa Chat ID**. Xóa trước khi gửi file cho người khác.

### Ngoài đời dùng làm gì

Báo đơn mới cho nhóm bán hàng, báo lỗi hệ thống cho người trực, gửi báo cáo cuối ngày cho quản lý. Đổi người nhận chỉ là đổi Chat ID, phần còn lại của workflow giữ nguyên.

### Tự kiểm tra

| ☐ | Đã làm được |
| --- | --- |
| ☐ | Có bot riêng, Token đã nằm trong credential `Telegram_LaNho` |
| ☐ | Có Chat ID cá nhân và đã nhận được tin thử |
| ☐ | Có nhóm, bot trong nhóm, đã nhận được tin thử |
| ☐ | Đã xóa Token khỏi Notepad |

<!-- /PDF -->
