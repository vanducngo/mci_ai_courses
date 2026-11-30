# Thử gửi tin Zalo từ n8n (giảng viên làm thử trước khi hứa với lớp)

Nguồn của `B2_B3_Zalo_Try.pdf`. Tạo PDF:

```bash
~/AppData/Roaming/fnm/node-versions/v24.22.3/installation/node.exe N8N/TaiLieu_HocVien/nguon/build_phuluc_b2.js N8N/TaiLieu_GiangVien/n8n_B2_B3_Zalo_Try.md N8N/TaiLieu_GiangVien N8N/TaiLieu_HocVien/nguon/giangvien "2–3 · Thử Zalo (giảng viên)"
```

Thông tin API lấy từ tài liệu chính thức `bot.zaloplatforms.com/docs` (đọc ngày 28/11/2026). Những chỗ ghi `[chưa kiểm chứng]` là chưa chạy thật trên n8n 2.48.7: thử xong, ghi kết quả vào bảng cuối tài liệu.

<!-- PDF: B2_B3_Zalo_Try | Thử gửi tin Zalo từ n8n | Tài liệu riêng của giảng viên · làm thử khoảng 30–40 phút trước khi hứa với lớp -->

### Mục tiêu của lần thử

Trả lời được ba câu trước khi hứa với lớp:

| # | Câu hỏi | Trả lời sau khi thử |
| --- | --- | --- |
| 1 | Tạo Zalo Bot có dễ, có miễn phí không? | |
| 2 | n8n (bản cài trên máy) gửi được tin Zalo bằng node HTTP Request không? | |
| 3 | Gắn thành nhánh thứ 4 của `02_DangKy` có chạy cùng Sheets, Telegram, Gmail không? | |

**Kết quả mong muốn:**

```text
                                  ┌──► [Luu_Sheets]     Google Sheets
[Form_DangKy] ──► [Chuan_Hoa] ────┼──► [Bao_Telegram]   Telegram
                                  ├──► [Gui_Email]      Gmail
                                  └──► [Gui_Zalo]       HTTP Request → Zalo Bot   (MỚI)
```

### Cần có

| ☐ | Cần có |
| -- | --- |
| ☐ | Điện thoại có app **Zalo**, đăng nhập tài khoản của bạn (tài khoản 18 tuổi trở lên) |
| ☐ | **Zalo PC** hoặc Zalo Web trên máy tính (để dễ copy token, và để chiếu khi dạy) |
| ☐ | n8n đang chạy ở `http://localhost:5678`, workflow `02_DangKy` đã chạy được |
| ☐ | Notepad để dán tạm token, `chat_id` |

> **Vì sao n8n cài trên máy vẫn gửi được Zalo?** Gửi tin là n8n **gọi ra** máy chủ Zalo, giống gửi Telegram ở Buổi 1. Chỉ có **nhận** tin khách nhắn vào (webhook) mới cần n8n có địa chỉ công khai. Lần thử này chỉ gửi đi, và lấy `chat_id` bằng cách "đi hỏi" (getUpdates), không cần webhook.

### Bước 1 · Tạo Zalo Bot (5 phút, BẮT BUỘC trên điện thoại)

> **Không làm được trên Zalo PC.** Ô tìm kiếm của Zalo PC chỉ tìm trong danh bạ, tin nhắn của bạn, không tìm ra Official Account; báo *"Không tìm thấy kết quả"* (đã gặp 30/11/2026). Zalo Bot Creator là mini app chạy trên app điện thoại. Trang web bot.zaloplatforms.com cũng không có nút tạo bot.

1. Trên **app Zalo điện thoại**, ô tìm kiếm gõ **Zalo Bot Manager**. Nếu kết quả chia tab, chọn tab **Official Account** (OA). Chọn OA có dấu xác thực → **Quan tâm**.
2. Mở khung chat với Zalo Bot Manager → bấm menu **Tạo bot** ở dưới khung chat. App nhỏ **Zalo Bot Creator** mở ra.
3. Tìm không ra: mở ảnh `https://bot.zaloplatforms.com/images/zbot-creator_qrcode.jpg` (mã QR trên trang hướng dẫn chính thức) trên máy tính, dùng **quét mã QR** trong app Zalo điện thoại để mở `[chưa kiểm chứng: QR này mở OA hay mở thẳng Zalo Bot Creator]`.
4. Đặt tên bot. Tên **bắt buộc bắt đầu bằng "Bot"**, ví dụ `Bot LaNho`. Điền các thông tin được hỏi → **Tạo Bot**.
5. Zalo gửi về tài khoản của bạn một tin nhắn có **Bot Token**, dạng `123456789:abc-xyz`. Tin này hiện cả trên **Zalo PC**: copy token từ máy tính vào Notepad cho tiện.

> Token **không hết hạn** cho tới khi bạn tự reset (trong Zalo Bot Creator → cài đặt). Lỡ lộ: reset ngay, Zalo gửi token mới. Không chụp màn hình token, không dán vào nhóm lớp.

**Ghi lại khi thử:** màn hình có hỏi chọn gói (miễn phí / trả phí) không? Có thông tin về hạn mức tin mỗi tháng không? `[chưa kiểm chứng]`

### Bước 2 · Nhắn cho bot một câu (1 phút)

1. Trên Zalo, tìm bot vừa tạo (`Bot LaNho`), mở khung chat.
2. Gửi một tin bất kỳ, ví dụ `xin chào`.

> Bước này bắt buộc. Bot chỉ biết bạn là ai (`chat_id`) sau khi bạn nhắn cho nó trước.

### Bước 3 · Lấy chat_id bằng n8n (5 phút)

1. n8n → **Create workflow** → đặt tên `99_ThuZalo` (workflow nháp, thử xong xóa).
2. **Add first step** → **Trigger manually**.
3. Bấm `+` → gõ `http` → chọn **HTTP Request**. Điền:

| Ô | Giá trị |
| --- | --- |
| Method | `POST` |
| URL | `https://bot-api.zaloplatforms.com/bot<TOKEN>/getUpdates` (thay `<TOKEN>` bằng token, **dán liền sau chữ `bot`**, không có dấu cách, không có dấu `<` `>`) |
| Authentication | None |
| Send Body | Tắt |

4. Đổi tên node: `Lay_ChatID`. Bấm **Execute step**, rồi **ngay trong vòng 30 giây** cầm điện thoại nhắn cho bot một câu (ví dụ `test`). `getUpdates` là kiểu "ngồi chờ": Zalo giữ yêu cầu khoảng 30 giây, có tin mới là trả về ngay.
5. Mở OUTPUT, chọn **JSON**. Tìm đoạn:

```json
{
  "ok": true,
  "result": {
    "event_name": "message.text.received",
    "message": {
      "from": { "id": "...", "display_name": "Tên bạn" },
      "chat": { "id": "abc.xyz...", "chat_type": "PRIVATE" },
      "text": "xin chào"
    }
  }
}
```

6. Copy giá trị **`result.message.chat.id`** vào Notepad. Đó là `chat_id` của bạn.

| Nếu thấy | Làm gì |
| --- | --- |
| `"ok": false`, `description: "Request timeout"`, `error_code: 408` (đã gặp 30/11/2026) | **Không phải lỗi token.** Hết 30 giây chờ mà bot không nhận được tin **mới** (tin nhắn trước khi bấm Execute không tính). Bấm Execute step **trước**, rồi nhắn bot **trong 30 giây** |
| `"ok": true` nhưng không có `message` | Bot chưa nhận tin mới. Làm như dòng trên |
| `"ok": false` với lý do khác 408 | Đọc ô `description`. Thường là token sai: dán thiếu ký tự, thừa dấu cách |
| Lỗi 404 | Sai URL: thiếu chữ `bot` trước token, hoặc sai tên lệnh (`getUpdates` phân biệt hoa thường) |
| Báo không dùng được vì đã đặt Webhook | getUpdates và Webhook loại trừ nhau. Lần đầu tạo bot thì không gặp; nếu gặp, gọi lệnh `deleteWebhook` (URL giống trên, thay chữ `getUpdates` bằng `deleteWebhook`) rồi thử lại |

**Ghi lại khi thử:** `result` là **một** tin (object) hay **danh sách** nhiều tin (array)? Tài liệu chỉ có ví dụ một tin `[chưa kiểm chứng]`. Nếu là danh sách, `chat_id` nằm ở `result[0].message.chat.id`.

### Bước 4 · Gửi tin thử (5 phút)

1. Trong `99_ThuZalo`, bấm `+` sau `Lay_ChatID` (hoặc sau trigger) → **HTTP Request**. Đổi tên: `Gui_Zalo_Thu`.
2. Điền:

| Ô | Giá trị |
| --- | --- |
| Method | `POST` |
| URL | `https://bot-api.zaloplatforms.com/bot<TOKEN>/sendMessage` |
| Send Body | **Bật** |
| Body Content Type | **JSON** |
| Specify Body | **Using Fields Below** |
| Body Parameters → Name `chat_id` | Value: `chat_id` vừa copy (Fixed) |
| Body Parameters → Name `text` | Value: `Xin chào từ n8n của Lá Nhỏ Store` (Fixed) |

3. **Execute step**. Điện thoại / Zalo PC nhận tin từ bot.
4. OUTPUT đúng sẽ có dạng:

```json
{ "ok": true, "result": { "message_id": "82599fa32f56d00e8941", "date": 1749632637199 } }
```

> Cách khác cho ô Specify Body: chọn **Using JSON** rồi dán `{"chat_id": "CHAT_ID_CUA_BAN", "text": "Xin chào từ n8n"}`. Dễ sai dấu ngoặc kép; với lớp học nên dùng Using Fields Below.

**Ghi lại khi thử:** tên các ô trên n8n 2.48.7 có đúng Send Body, Body Content Type, Specify Body, Using Fields Below không `[chưa kiểm chứng]`; tin đến sau bao nhiêu giây.

### Bước 5 · Gắn nhánh Gui_Zalo vào 02_DangKy (5 phút)

1. Mở `02_DangKy`. Mở node `Gui_Zalo_Thu` ở `99_ThuZalo`, chọn node, **Ctrl + C**; sang `02_DangKy`, **Ctrl + V**. Hoặc tạo lại node như Bước 4.
2. Nối từ **`Chuan_Hoa`** (giống ba nhánh kia, không nối sau node khác). Đổi tên: **`Gui_Zalo`**.
3. Sửa Value của `text`: chuyển **Expression**, gõ (xuống dòng bằng Enter):

```text
Lá Nhỏ: khách mới đăng ký ưu đãi
Tên: {{ $json.fullName }}
SĐT: {{ $json.phone }}
Quan tâm: {{ $json.sanPham }}
Nhận ưu đãi ngày: {{ DateTime.fromISO($json.ngayUuDai).toFormat('dd/MM/yyyy') }}
```

4. Ngoài canvas bấm **Execute workflow**, điền form. Kiểm tra cả bốn nơi: Sheet có dòng, Telegram rung, email đến, **Zalo nhận tin**.
5. Mở tab **Executions**: cả 4 nhánh xanh. Ghi lại thời gian chạy.

> Đây chính là câu sẽ nói với lớp: *"Đổi Telegram sang Zalo chỉ là thêm một node cuối. Phần làm sạch dữ liệu giữ nguyên."*

### Bước 6 · Thử lỗi (5 phút, để biết trước khi dạy)

| 💥 Làm | Ghi lại thông báo n8n / Zalo trả về |
| --- | --- |
| Sửa token trong URL sai 1 ký tự → Execute | |
| Sửa `chat_id` thành chuỗi bừa → Execute | |
| Để `text` trống → Execute | |
| Đổi `sendMessage` thành `SendMessage` (sai hoa thường) | |
| Gửi `text` dài hơn 2000 ký tự (tài liệu giới hạn 1–2000) | |

> Mọi phản hồi của Zalo đều có `ok`, `result`, `description`, `error_code`. Khi `ok` là `false`, đọc `description`.

### Bảo mật: token nằm ngay trong URL

Khác Telegram (token cất trong credential), token Zalo Bot nằm **trong đường link** của node HTTP Request. Hệ quả:

| Rủi ro | Cách xử lý khi dạy |
| --- | --- |
| Chiếu màn hình lộ token | Dán token sẵn trước giờ dạy; khi chiếu node `Gui_Zalo` thì **đừng mở ô URL** |
| File `02_DangKy.json` tải về **có chứa token** | Trước khi gửi file cho ai: mở node, xóa token khỏi URL, rồi mới Download. Nhắc học viên y như vậy |
| Lỡ lộ | Zalo Bot Creator → reset token, dán token mới vào URL |

`[chưa kiểm chứng]` Có cách cất token vào credential của n8n (ví dụ dùng biến) để khỏi nằm trong URL không. Thử nếu còn thời gian; không có thì chấp nhận và dặn kỹ như bảng trên.

### Những điều tài liệu Zalo nói (để trả lời học viên)

| Điều | Theo tài liệu chính thức |
| --- | --- |
| Có phí không | Có **bản miễn phí** và **bản trả phí** (theo tháng, quý, năm). Mỗi lần gửi tin **tính vào hạn mức tin hằng tháng** của bot. Con số hạn mức: xem trang "Giá gói" của bot.zaloplatforms.com |
| Ai được tạo bot | Cá nhân từ 18 tuổi (13–18 tuổi cần người giám hộ đồng ý), hoặc tổ chức |
| Nhắn cho người chưa từng nhắn bot | Tài liệu không nói rõ. Cách chắc chắn: người nhận nhắn bot trước |
| Độ dài tin | 1–2000 ký tự |
| Gửi ảnh, file | Có lệnh riêng (`sendPhoto`, `sendFile`, ...), lớp không dùng |
| Khác Zalo OA / ZNS | Zalo Bot: người dùng nhắn bot trước, rồi bot trả lời. Gửi tin tới **số điện thoại** khách (xác nhận đơn) là **ZNS** qua Zalo Official Account doanh nghiệp, có phí từng tin, mẫu tin phải được duyệt |
| Zalo cá nhân | Không có API chính thức; công cụ giả lập vi phạm điều khoản. Không dạy |

### Bảng ghi kết quả thử

| ☐ | Điều cần xác nhận | Kết quả |
| -- | --- | --- |
| ☐ | Tạo bot qua Zalo Bot Manager mất bao lâu; có phải chọn gói, nhập thông tin gì; tìm OA bằng ô tìm kiếm hay phải quét QR | |
| ☐ | Hạn mức tin/tháng của bản miễn phí (trang Giá gói) | |
| ☐ | `getUpdates` trả một tin hay danh sách; đường dẫn đúng tới `chat_id` | |
| ☐ | Tên các ô HTTP Request trên 2.48.7 (Send Body, Body Content Type, Specify Body, Using Fields Below) | |
| ☐ | `sendMessage` gửi thành công; tin đến sau bao nhiêu giây | |
| ☐ | Nhánh `Gui_Zalo` chạy cùng 3 nhánh kia trong `02_DangKy` | |
| ☐ | Thông báo lỗi khi sai token, sai `chat_id`, `text` trống | |
| ☐ | Gửi vào **nhóm** Zalo được không (thêm bot vào nhóm, lấy `chat_id` của nhóm) | |
| ☐ | Bot có nhắn được cho tài khoản Zalo **thứ hai** chưa từng nhắn bot không | |
| ☐ | Có cách giấu token khỏi URL không | |

### Sau khi thử: quyết định

| Kết quả thử | Nên làm |
| --- | --- |
| Chạy trọn Bước 1–5 | Hứa với lớp: **Buổi 3 có demo gửi tin Zalo**. Demo bằng nhánh `Gui_Zalo` trong `02_DangKy` (giáo án B3 mục 6b sửa theo cách này) |
| Tạo được bot nhưng n8n gửi không được | Nói thật với lớp: "Thầy đã thử, đang vướng chỗ ...". Không hứa ngày cụ thể |
| Không tạo được bot / phải trả phí ngay | Chỉ giới thiệu bằng lời ba đường Zalo (Bot, OA + ZNS, cá nhân) như Phụ lục B Buổi 1 |

Thử xong: xóa workflow `99_ThuZalo` (có token trong URL).

<!-- /PDF -->
