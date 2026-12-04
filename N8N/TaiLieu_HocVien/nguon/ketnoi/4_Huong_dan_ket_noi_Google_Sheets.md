# Nguồn PDF: hướng dẫn kết nối Google Sheets

<!-- PDF: 4_Huong_dan_ket_noi_Google_Sheets_MCI | Kết nối n8n với Google Sheets | Đăng nhập Google (OAuth), chuẩn bị bảng đơn hàng, đọc và ghi dữ liệu -->

### Bạn sẽ làm được gì

```text
 Google Sheets (đơn hàng)  ──đọc──►  n8n xử lý  ──ghi──►  Google Sheets (đơn lỗi)
```

| Trong Google Sheets | n8n gọi là | Ví dụ |
| --- | --- | --- |
| Một file bảng tính | **Document** | `LaNho_DonHang` |
| Một tab ở đáy màn hình | **Sheet** | `DonHang`, `DonLoi` |
| Hàng 1 (tiêu đề) | Tên các trường | `maDon`, `tongTien` |
| Một hàng dữ liệu | **Một item** | Một đơn hàng |

### Hiểu trước: OAuth là gì

Bạn **không đưa mật khẩu Google** cho n8n. Bạn đăng nhập ở trang của Google, Google hỏi bạn có cho phép không, rồi đưa n8n một **thẻ ra vào**: chỉ đúng quyền bạn đồng ý, có hạn dùng, và bạn thu hồi được.

| Thành phần | Ví như | Ai tạo |
| --- | --- | --- |
| **OAuth client** (Client ID, Client Secret) | Hồ sơ đăng ký của ứng dụng | Giảng viên (hồ sơ của lớp) hoặc bạn tự tạo |
| **Redirect URL** | Địa chỉ Google gửi thẻ về | n8n hiện sẵn trong cửa sổ credential |
| **Sign in with Google** | Bạn ký đồng ý | Bạn |

### Phần A · Kết nối bằng hồ sơ ứng dụng của lớp (khoảng 5 phút)

**Cần có:** Client ID và Client Secret giảng viên gửi; email Google của bạn đã nằm trong danh sách của lớp.

1. n8n → **Overview** → tab **Credentials** → **Create credential**.
2. Tìm `google sheets` → chọn **Google Sheets OAuth2 API**.
3. Kiểm tra dòng **OAuth Redirect URL**: `http://localhost:5678/rest/oauth2-credential/callback`.
4. Dán **Client ID** và **Client Secret**.
5. Bấm **Sign in with Google** → chọn **đúng tài khoản** đã gửi giảng viên.
6. Màn hình *"Google hasn't verified this app"* → **Continue**. Ứng dụng này là của lớp, đang ở chế độ thử nghiệm.
7. Tick các quyền được hỏi → **Continue**.
8. Đổi tên credential thành `GoogleSheets_LaNho` → **Save**.

> Hồ sơ của lớp có thể bị đóng sau khóa học. Khi đó làm Phần B để có hồ sơ riêng. Gặp màn hình "chưa xác minh" ở một ứng dụng **bạn không rõ của ai** thì dừng lại, đừng bấm Continue.

### Phần B · Tự tạo hồ sơ ứng dụng (tùy chọn, khoảng 30 phút, làm một lần)

```text
 ① Tạo project ─► ② Bật 3 API ─► ③ Màn hình đồng ý + Test users
                                              │
 ⑥ n8n: Sign in with Google ◄─ ⑤ Copy ID, Secret ◄─ ④ Tạo OAuth client + Redirect URI
```

> Giao diện Google Cloud thay đổi thường xuyên. Tên nút có thể khác một chút, hãy tìm chữ gần giống.

**① Tạo project** (chỗ gom mọi cài đặt của ứng dụng)

1. Mở `console.cloud.google.com`, đồng ý điều khoản nếu được hỏi.
2. Ô chọn project ở thanh trên → **New project** → tên `n8n-LaNho` → **Create** → chọn project vừa tạo.

**② Bật 3 API** (khai báo ứng dụng được dùng dịch vụ nào)

1. Menu → **APIs & Services** → **Library**.
2. Bấm **Enable** cho từng cái: **Google Sheets API** (đọc ghi ô), **Google Drive API** (hiện danh sách file), **Gmail API** (gửi email).

**③ Màn hình đồng ý và Test users**

1. **APIs & Services → OAuth consent screen** (giao diện mới: **Google Auth Platform**) → **Get started**.
2. App name `n8n LaNho`, User support email: email của bạn → Next.
3. Audience: **External** → Next. Điền email liên hệ → đồng ý → **Create**.
4. Mục **Audience → Test users → Add users** → thêm **email của chính bạn** → Save.

> Bước 4 hay bị quên. Thiếu nó, lúc đăng nhập bị chặn với lỗi `access_blocked`.

**④ Tạo OAuth client**

1. Mở cửa sổ credential Google Sheets trong n8n, copy dòng **OAuth Redirect URL**.
2. Google Cloud → **Clients** (hoặc **Credentials → Create credentials → OAuth client ID**).
3. Application type: **Web application**. Name: `n8n local`.
4. **Authorized redirect URIs → Add URI** → dán địa chỉ vừa copy (đừng gõ tay) → **Create**.

**⑤ Copy Client ID và Client Secret.** Secret có thể chỉ hiện một lần: tải file JSON về, cất chỗ riêng.

**⑥ Quay lại n8n**, làm Phần A từ bước 4 bằng Client ID và Secret của bạn.

### Phần C · Chuẩn bị bảng đơn hàng

**C1. Tạo file và nhập 50 đơn**

1. Mở `sheets.google.com` (**cùng tài khoản** đã đăng nhập ở Phần A) → tạo bảng tính trống → đặt tên `LaNho_DonHang`.
2. **File (Tệp) → Import (Nhập) → Upload (Tải lên)** → chọn `don_hang_50.csv` giảng viên gửi.
3. Import location: **Replace current sheet** (Thay thế trang tính hiện tại).
4. **Bỏ tick** *Convert text to numbers, dates, and formulas* (Chuyển đổi văn bản thành số, ngày và công thức).
5. Bấm **Import data**. Đổi tên tab thành `DonHang`.

> **Vì sao bỏ tick?** Nếu để Google tự chuyển: số điện thoại `0900100137` mất số 0 đầu, ngày `2026-11-01` đổi dạng làm node làm sạch ra `Invalid DateTime`, và vài dòng lỗi cố ý để học bị "sửa" mất.

**C2. Tạo tab ghi đơn lỗi**

1. Bấm dấu `+` ở đáy → đổi tên tab thành `DonLoi`.
2. Gõ hàng 1, mỗi tên một ô từ A1 đến G1, **đúng từng chữ, kể cả chữ hoa**:

| A | B | C | D | E | F | G |
| --- | --- | --- | --- | --- | --- | --- |
| `maDon` | `tenKhach` | `sdt` | `tongTien` | `lyDoLoi` | `nhanVien` | `ngayGhi` |

> Chọn cột C → **Format → Number → Plain text** (Định dạng → Số → Văn bản thuần túy) để số điện thoại giữ số 0 đầu.

**Kiểm tra:** tab `DonHang` có 9 cột `maDon`, `ngayDat`, `tenKhach`, `sdt`, `email`, `tongTien`, `trangThai`, `kenhBan`, `nhanVien` và 50 dòng dữ liệu.

### Phần D · Đọc dữ liệu (node `Doc_DonHang`)

1. `+` → **Google Sheets** → **Get row(s) in sheet**.
2. Điền:

| Ô | Giá trị | Giải thích |
| --- | --- | --- |
| Credential | `GoogleSheets_LaNho` | Thẻ ra vào |
| Resource | Sheet Within Document | Làm việc với một tab |
| Operation | Get Row(s) | Đọc các hàng |
| Document | From list → `LaNho_DonHang` | File nào |
| Sheet | `DonHang` | Tab nào |
| Filters | Để trống | Đọc hết |

3. **Execute step**. OUTPUT có **50 item**.

Mỗi item có thêm `row_number` là số hàng trên Sheet. Số tiền đọc về có thể là **chữ** (`"2120000"`), nên workflow cần ép sang số bằng `Number()` trước khi tính.

### Phần E · Ghi dữ liệu không bị trùng (node `Ghi_DonLoi`)

| Thao tác | Làm gì | Chạy hai lần |
| --- | --- | --- |
| Append Row | Luôn thêm hàng mới | Bị trùng |
| Update Row | Chỉ sửa hàng đã có | Không thêm được đơn mới |
| **Append or Update Row** | Có rồi thì sửa, chưa có thì thêm | **Không trùng** |

1. `+` → **Google Sheets** → **Append or update row in sheet**.
2. Credential `GoogleSheets_LaNho`; Document `LaNho_DonHang`; Sheet `DonLoi`.
3. **Mapping Column Mode:** Map Each Column Manually.
4. **Column to match on:** `maDon`. Đây là **cột khóa**: giá trị mỗi đơn một khác, n8n dựa vào nó để biết đơn đã có chưa.
5. Điền các cột (chế độ Expression):

| Cột | Giá trị |
| --- | --- |
| `maDon` | `{{ $json.maDon }}` |
| `tenKhach` | `{{ $json.tenKhach }}` |
| `sdt` | `{{ $json.sdt }}` |
| `tongTien` | `{{ $json.tongTien }}` |
| `lyDoLoi` | `{{ $json.lyDoLoi }}` |
| `nhanVien` | `{{ $json.nhanVien }}` |
| `ngayGhi` | `{{ $now.toISO() }}` |

6. Chạy workflow hai lần. Tab `DonLoi` vẫn chỉ có 3 dòng.

### Dùng n8n Cloud thì khác gì

Địa chỉ Redirect URL là `https://<tên-của-bạn>.app.n8n.cloud/rest/oauth2-credential/callback`. Nhiều workspace Cloud chỉ cần bấm **Sign in with Google**. Nếu bị đòi Client ID: hồ sơ của lớp chỉ khai địa chỉ `localhost`, bạn gửi giảng viên địa chỉ Cloud để thêm, hoặc tự tạo hồ sơ theo Phần B với địa chỉ đó.

### Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| `access_blocked` | Email chưa có trong Test users, hoặc đăng nhập nhầm tài khoản | Thêm email vào Test users (hoặc nhắn giảng viên) |
| `redirect_uri_mismatch` | Redirect URL ở Google khác n8n (khác cổng, hoặc mở bằng `127.0.0.1`) | Mở n8n bằng `localhost`; copy lại URL vào client |
| `invalid_client` | Client ID hoặc Secret dán thiếu | Dán lại, không thừa dấu cách |
| `invalid_grant`, hoặc đang chạy được thì báo lỗi sau khoảng 7 ngày | Hồ sơ ở chế độ Testing nên thẻ hết hạn | Mở credential, **Sign in with Google** lại |
| **403 Forbidden**, *"... API has not been used"* | Chưa bật API có tên trong thông báo | Bấm link trong thông báo → Enable, chờ 1–2 phút |
| Không thấy file trong danh sách Document | Đăng nhập credential bằng tài khoản khác tài khoản tạo file | Dùng một tài khoản cho cả hai |
| Số điện thoại mất số 0 | Quên bỏ tick khi nhập, hoặc cột chưa để Plain text | Nhập lại CSV |
| Không đọc được dòng nào, hoặc tên trường lạ | Hàng 1 không phải tiêu đề, hoặc chọn nhầm tab | Kiểm tab và hàng 1 |
| Ghi vào bị trùng | Đang dùng Append Row, hoặc chọn sai cột khóa | Đổi sang Append or Update Row, khóa `maDon` |

### Bảo mật

1. Không chia sẻ Client Secret, không chụp màn hình nó.
2. Muốn thu hồi quyền của n8n: vào trang tài khoản Google → mục quản lý ứng dụng bên thứ ba → xóa quyền.
3. File workflow tải về có chứa **mã file Sheet**. Mã đó không tự mở được file riêng tư, nhưng nên xóa trước khi chia sẻ.

### Tự kiểm tra

| ☐ | Đã làm được |
| --- | --- |
| ☐ | Credential `GoogleSheets_LaNho` kết nối thành công |
| ☐ | Sheet có tab `DonHang` (50 dòng, giữ số 0 đầu) và `DonLoi` (7 tiêu đề) |
| ☐ | Node đọc ra 50 item |
| ☐ | Ghi đơn lỗi hai lần không bị trùng |

<!-- /PDF -->
