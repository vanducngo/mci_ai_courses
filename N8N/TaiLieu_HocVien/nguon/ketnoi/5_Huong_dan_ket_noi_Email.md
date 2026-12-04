# Nguồn PDF: hướng dẫn gửi email

<!-- PDF: 5_Huong_dan_ket_noi_Email_MCI | Kết nối n8n để gửi Email | Gmail bằng OAuth, soạn email HTML, và cách dùng SMTP với mật khẩu ứng dụng -->

### Chọn cách nào

| | Cách 1 · Node **Gmail** (lớp dùng) | Cách 2 · Node **Send Email** (SMTP) |
| --- | --- | --- |
| Đăng nhập | OAuth: Sign in with Google | Địa chỉ email và **mật khẩu ứng dụng** |
| Cần Google Cloud | Có (hồ sơ ứng dụng) | Không |
| Dùng cho | Gmail, Google Workspace | Gmail và nhiều dịch vụ email khác |
| Điều cần lưu ý | Hồ sơ ở chế độ Testing: đăng nhập lại sau khoảng 7 ngày | Cần bật xác minh 2 bước |

Chọn **một** trong hai là đủ.

### Cách 1 · Gmail bằng OAuth

**1. Chuẩn bị hồ sơ ứng dụng Google.** Dùng **cùng Client ID và Client Secret** như phần Google Sheets. Nếu tự tạo hồ sơ riêng, nhớ bật **Gmail API**. Cách tạo từng bước: tài liệu *Kết nối n8n với Google Sheets*, Phần B.

**2. Tạo credential**

1. n8n → **Overview** → tab **Credentials** → **Create credential** → tìm `gmail` → **Gmail OAuth2 API**.
2. Dán **Client ID**, **Client Secret**.
3. **Sign in with Google** → chọn tài khoản sẽ **đứng tên người gửi** → gặp *"Google hasn't verified this app"* bấm **Continue** → tick quyền → **Continue**.
4. Đổi tên: `Gmail_LaNho` → **Save**.

> **Vì sao Gmail cần credential riêng dù đã có credential Sheets?** Mỗi credential là một thẻ với quyền riêng: thẻ Sheets không gửi được email, thẻ Gmail không ghi được Sheet. Đây là nguyên tắc **quyền tối thiểu**.

> Quyền này cho phép n8n **gửi email thay bạn**. Chỉ cấp cho ứng dụng bạn tin.

**3. Gửi thử**

1. `+` → **Gmail** → **Send a message**.
2. Điền:

| Ô | Giá trị | Giải thích |
| --- | --- | --- |
| Credential | `Gmail_LaNho` | Gửi từ tài khoản nào |
| Resource / Operation | Message / Send | Gửi một email |
| To | **Email của chính bạn** | Khi thử, luôn gửi cho mình. Nhiều người: cách nhau bằng dấu phẩy |
| Subject | `Thử gửi từ n8n` | Tiêu đề |
| Email Type | HTML | Cho phép in đậm, danh sách |
| Message | `<p>Xin chào <b>Lá Nhỏ</b></p>` | Nội dung |

3. **Options → Add option → Append n8n Attribution**: tắt, để bỏ dòng chữ ký tự động của n8n.
4. **Execute step**. Kiểm hộp thư, cả mục **Thư rác**.

| Tùy chọn khác trong Options | Dùng khi |
| --- | --- |
| Sender Name | Hiện tên "Lá Nhỏ Store" thay vì tên tài khoản |
| CC, BCC | Gửi bản sao. BCC thì người nhận khác không thấy |
| Attachments | Đính kèm file |
| Send Replies To | Thư trả lời đi về địa chỉ khác |

### HTML đủ dùng

| Viết | Ra |
| --- | --- |
| `<p>...</p>` | Một đoạn văn |
| `<b>...</b>` | In đậm |
| `<br>` | Xuống dòng |
| `<ul><li>A</li><li>B</li></ul>` | Danh sách gạch đầu dòng |

> Trong email HTML, nhấn Enter **không** tạo dòng mới. Phải dùng `<p>` hoặc `<br>`.

### Gửi một email gom nhiều đơn (node `Email_KeToan`)

Nếu nối thẳng 8 đơn vào node Gmail, kế toán nhận **8 email**. Muốn **1 email** thì đặt node **Aggregate** phía trước:

```text
 (8 đơn) ──► Gom_ChoCK (Aggregate: All Item Data) ──► 1 item có danh sách "data" ──► Email_KeToan
```

Subject:

```text
Lá Nhỏ: có {{ $json.data.length }} đơn chờ chuyển khoản
```

Message:

```html
<p>Chào kế toán,</p>
<p>Có <b>{{ $json.data.length }}</b> đơn đang chờ chuyển khoản:</p>
<ul>
{{ $json.data.map(d => '<li>' + d.maDon + ' · ' + d.tenKhach + ' · ' + d.tongTienSo.toLocaleString('vi-VN') + 'đ · NV ' + d.nhanVien + '</li>').join('') }}
</ul>
<p>Tổng tiền chờ về: <b>{{ $json.data.reduce((s, d) => s + d.tongTienSo, 0).toLocaleString('vi-VN') }}đ</b></p>
```

| Đoạn | Nghĩa |
| --- | --- |
| `$json.data` | Danh sách đơn do Aggregate gom lại |
| `.length` | Số đơn |
| `.map(d => ...)` | Biến mỗi đơn `d` thành một dòng `<li>` |
| `.join('')` | Nối các dòng lại thành một đoạn chữ |
| `.reduce((s, d) => s + d.tongTienSo, 0)` | Cộng dồn tiền, bắt đầu từ 0 |
| `.toLocaleString('vi-VN')` | Viết số kiểu Việt Nam: `34.490.000` |

Với dữ liệu 50 đơn của lớp: 8 đơn, tổng chờ về **34.490.000đ**.

### Cách 2 · SMTP với mật khẩu ứng dụng

> **Mật khẩu ứng dụng** là mật khẩu 16 ký tự Google tạo riêng cho một phần mềm. Nó **không phải** mật khẩu đăng nhập của bạn, và xóa được bất cứ lúc nào.

**1. Tạo mật khẩu ứng dụng (Gmail)**

1. Vào `myaccount.google.com` → **Security** (Bảo mật) → bật **2-Step Verification** (Xác minh 2 bước).
2. Vào `myaccount.google.com/apppasswords` → đặt tên `n8n` → **Create**.
3. Copy 16 ký tự (chỉ hiện một lần).

> Không thấy mục mật khẩu ứng dụng: chưa bật xác minh 2 bước, hoặc tài khoản công ty bị quản trị khóa tính năng này.

**2. Tạo credential SMTP trong n8n**

| Ô | Giá trị |
| --- | --- |
| User | Địa chỉ Gmail đầy đủ |
| Password | Mật khẩu ứng dụng vừa tạo |
| Host | `smtp.gmail.com` |
| Port | `465` |
| SSL/TLS | Bật |

**3. Node Send Email** (thao tác **Send**)

| Ô | Giá trị |
| --- | --- |
| From Email | Địa chỉ Gmail của bạn |
| To Email | Người nhận |
| Subject | Tiêu đề |
| Email Format | HTML |
| HTML | Nội dung như phần trên |

> Dịch vụ khác (Outlook, email tên miền công ty): hỏi người quản trị Host, Port, kiểu mã hóa.

### Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| `access_blocked` | Email chưa có trong Test users | Xem hướng dẫn Google Sheets |
| *Forbidden* kèm *"Gmail API has not been used"* | Chưa bật Gmail API | Bật API, chờ 1–2 phút |
| `invalid_grant` sau khoảng 7 ngày | Thẻ OAuth hết hạn | Mở credential, Sign in with Google lại |
| SMTP: `Invalid login`, mã 535 | Dùng mật khẩu đăng nhập thay vì mật khẩu ứng dụng | Tạo mật khẩu ứng dụng |
| Không thấy email | Vào Thư rác, hoặc sai địa chỉ To | Kiểm hộp thư Đã gửi của tài khoản gửi |
| Email hiện cả thẻ `<p>` | Email Type đang là Text | Đổi sang HTML |
| Nội dung dính liền một dòng | HTML bỏ qua dấu Enter | Dùng `<p>`, `<br>` |
| Nhận rất nhiều email giống nhau | Node chạy một lần cho mỗi item | Đặt Aggregate phía trước |

### Quy tắc an toàn và lịch sự

1. Khi thử, **chỉ gửi cho chính mình**. Gửi nhầm email thì không thu hồi được.
2. Gmail có giới hạn số email mỗi ngày. Không dùng để gửi thư quảng cáo hàng loạt.
3. Chỉ gửi cho người đã đồng ý nhận.
4. Lỡ lộ mật khẩu ứng dụng: xóa nó trong tài khoản Google, tạo cái mới.

### Tự kiểm tra

| ☐ | Đã làm được |
| --- | --- |
| ☐ | Gửi được email thử cho chính mình |
| ☐ | Email hiển thị đúng định dạng, không có dòng chữ ký n8n |
| ☐ | Giải thích được vì sao cần Aggregate trước khi gửi email tổng hợp |

<!-- /PDF -->
