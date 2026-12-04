# Nguồn PDF: hướng dẫn kết nối Discord

<!-- PDF: 3_Huong_dan_ket_noi_Discord_MCI | Kết nối n8n với Discord | Tạo server, tạo Webhook, gửi tin và gửi nhiều tin theo đợt -->

### Bạn sẽ làm được gì

```text
 n8n  ──►  Webhook URL (một địa chỉ bí mật)  ──►  Đúng một kênh trong server Discord
```

| Khái niệm | Là gì | Vì sao cần biết |
| --- | --- | --- |
| **Server** | "Công ty" của bạn trên Discord, chứa nhiều kênh | Webhook thuộc về một server |
| **Channel** (kênh) | Phòng chat trong server, ví dụ `#don-hang` | Mỗi Webhook gửi vào một kênh |
| **Webhook URL** | Địa chỉ bí mật; ai gọi vào là đăng được tin lên kênh | Đây là thứ duy nhất n8n cần |

| | Telegram Bot | Discord Webhook (tài liệu này) |
| --- | --- | --- |
| Cần gì | Bot, Token, Chat ID | Chỉ một URL |
| Địa chỉ nhận | Nằm ở ô Chat ID | Nằm sẵn trong URL |
| Đổi nơi nhận | Đổi Chat ID | Tạo Webhook khác, đổi credential |
| Nhận tin người khác gửi | Được | Không, chỉ gửi đi |

> **Vì sao dùng Webhook mà không dùng Bot Token?** Gửi thông báo một chiều thì Webhook đơn giản nhất: không phải tạo ứng dụng, không phải cấp quyền cho bot.

### Phần 1 · Tạo server và kênh (bỏ qua nếu đã có)

1. Mở Discord (ứng dụng hoặc `discord.com`), đăng nhập.
2. Cột trái, bấm dấu `+` (**Add a Server**) → **Create My Own** → **For me and my friends**.
3. Đặt tên, ví dụ `La Nho Store` → **Create**.
4. Tạo kênh riêng cho thông báo: dấu `+` cạnh **Text Channels** → đặt tên `don-hang` → **Create Channel**.

> Dùng server **của bạn**. Ở server người khác, thường bạn không có quyền tạo Webhook.

### Phần 2 · Tạo Webhook

1. Bấm vào tên server ở góc trên trái → **Server Settings**.
2. Chọn **Integrations** → **Webhooks** → **New Webhook**.
3. Bấm vào webhook vừa tạo. Đổi tên, ví dụ `n8n-LaNho`. Ô **Channel** chọn `#don-hang`.
4. Bấm **Save Changes** nếu có, rồi **Copy Webhook URL**.

URL có dạng `https://discord.com/api/webhooks/<mã số>/<chuỗi bí mật>`.

> Bấm **New Webhook** hai lần là có hai webhook. Chỉ giữ một, xóa cái thừa.

### Phần 3 · Tạo node và Credential trong n8n

1. Trong workflow, bấm `+` → gõ `discord` → chọn **Discord** → hành động gửi tin của **Webhook** (**Send a message**).
2. **Quan trọng:** ô **Connection Type** chọn **Webhook**. Mặc định là *Bot Token*, để nguyên sẽ không dán được URL.
3. Ô credential → **Create new credential** → loại **Discord Webhook**.
4. Ô **Webhook URL**: dán URL. Đổi tên credential thành `Discord_LaNho` → **Save**.
5. Ô **Message**: gõ `Xin chào từ n8n` → **Execute step**. Mở kênh `#don-hang`: có tin.

> **Không thấy ô nhập "server" hay "channel" trong node?** Đúng vậy. Server và kênh đã nằm trong Webhook URL, mà URL cất trong credential.

| Ô | Ý nghĩa |
| --- | --- |
| Connection Type | Cách n8n kết nối: chọn Webhook |
| Message | Nội dung tin, tối đa 2.000 ký tự |
| Options → Username | Tên người gửi hiển thị, ghi đè tên webhook |
| Options → Avatar URL | Đường link ảnh đại diện |

### Phần 4 · Chèn dữ liệu vào tin

Chuyển ô **Message** sang **Expression**:

```text
Đơn {{ $json.maDon }} · {{ $json.tenKhach }} · NV {{ $json.nhanVien }}: nhớ xác nhận giao hàng
```

Node chạy **một lần cho mỗi item**: vào 31 đơn thì gửi 31 tin.

Định dạng Discord hiểu được: `**đậm**`, `*nghiêng*`, `> trích dẫn`.

### Phần 5 · Gửi nhiều tin: chia đợt bằng Loop

Gửi hàng chục tin liên tục có thể bị Discord từ chối vì **quá nhanh** (lỗi 429). Cách xử lý là chia đợt và nghỉ giữa các đợt:

```text
 (31 đơn) ──► Loop Over Items ──cổng loop──► Discord ──► Wait (2 giây) ──┐
              Batch Size 5                                                │
                   ▲                                                      │
                   └──────────────────── quay lại ────────────────────────┘
              cổng done ──► (để trống, chạy khi đã hết đơn)
```

| Bước | Làm | Vì sao |
| --- | --- | --- |
| 1 | Thêm **Loop Over Items**, **Batch Size** = 5. Nếu n8n tự thêm node *Replace Me* thì xóa | Mỗi đợt 5 đơn |
| 2 | Nối cổng **loop** (không phải done) vào node Discord | Chỉ cổng loop mới đưa ra từng đợt |
| 3 | Sau Discord thêm **Wait**: After Time Interval, 2, Seconds | Nghỉ giữa các đợt |
| 4 | Kéo dây từ **Wait** quay về **đầu vào Loop Over Items** | Để lấy đợt tiếp theo |

> **Quên bước 4:** chỉ 5 tin đầu được gửi, và **không có thông báo lỗi**.

> **Node Loop hiện khung vàng "You may not need this node"?** Đó là lời nhắc chung: n8n tự chạy cho từng item. Ở đây ta dùng Loop để **điều khiển nhịp gửi**, nên vẫn cần.

> Chỉ thêm Wait mà không có Loop thì n8n chờ 2 giây **một lần** cho cả 31 đơn, rồi vẫn gửi liên tục.

### Lỗi thường gặp

| Thông báo hoặc hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| Không có chỗ dán Webhook URL | Connection Type đang là Bot Token | Đổi sang Webhook |
| `Unknown Webhook` hoặc lỗi 404 | Webhook đã bị xóa, hoặc URL dán thiếu | Copy lại URL, sửa credential |
| Báo tin rỗng (`Cannot send an empty message`) | Ô Message trống, hoặc biểu thức ra rỗng | Xem cột INPUT, kiểm tên trường |
| Tin có chỗ trống | `$json` là dữ liệu của node **ngay trước**; node ngay trước không có trường đó | Nối từ đúng node, hoặc viết `{{ $('Tên_Node').item.json.truong }}` |
| Lỗi 429 | Gửi quá nhanh | Giảm Batch Size hoặc tăng thời gian Wait |
| Chỉ nhận 5 tin | Thiếu dây quay lại Loop | Nối Wait về Loop Over Items |
| Không thấy mục Integrations | Bạn không có quyền quản lý webhook ở server đó | Dùng server của bạn |

### Bảo mật

1. **Webhook URL giống chìa khóa**: ai có là đăng tin vào kênh được. Không chụp, không dán vào chat.
2. Lỡ lộ: Server Settings → Integrations → Webhooks → **Delete Webhook**, tạo cái mới, cập nhật credential `Discord_LaNho`.
3. Cất URL trong credential, đừng dán vào ô ghi chú trên canvas.

### Tự kiểm tra

| ☐ | Đã làm được |
| --- | --- |
| ☐ | Có server, kênh và Webhook riêng |
| ☐ | Credential `Discord_LaNho` gửi được tin thử |
| ☐ | Giải thích được vì sao cần dây từ Wait quay về Loop |

<!-- /PDF -->
