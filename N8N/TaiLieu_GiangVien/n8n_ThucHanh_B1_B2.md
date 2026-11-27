# Thực hành n8n trong 4 giờ: làm chủ để dạy Buổi 1 và 2

> **Mục tiêu:** sau 240 phút, tự tay làm được mọi lab của Buổi 1 và 2, biết lỗi nào sẽ gặp, biết sửa.
> **Nguyên tắc:** làm trước, hiểu sau. Mỗi bước có **kết quả phải thấy** (✔) và **thí nghiệm phá** (💥). Chưa thấy ✔ thì chưa sang bước tiếp.
> **Tài liệu tra khi kẹt:** `n8n_CamNang_GiangVien.md` (D1, D2, mục F lỗi) · kịch bản dạy tính sau, ở `n8n_B1_GiaoAn.md`, `n8n_B2_GiaoAn.md`.
> **Ghi chú trong lúc làm:** mở một file `nhat_ky.txt`, ghi mỗi khi **màn hình khác slide/giáo án** (tên nút, vị trí). Đó là thứ giá trị nhất để chỉnh bài.

## Tình trạng máy (đã kiểm tra)

| Thứ | Trạng thái |
|---|---|
| n8n | Chưa cài |
| Node.js / npm | **Chưa cài** → việc đầu tiên: cài Node.js LTS |
| Docker | Đã cài nhưng **không dùng** trong lộ trình này |

**Chọn môi trường: Node.js + `npx n8n` cho 4 giờ này** (đúng như slide Buổi 1, **không cần Docker**). Lý do: không hết hạn dùng thử, không phải học thêm Docker, và tôi chạy lệnh kiểm hộ bạn được. **Cloud** dùng sau: đăng ký **một ngày trước Buổi 1** và diễn tập 30 phút (giao diện gần như giống, khác ở Google OAuth).

---

## Bảng giờ

| Giờ | Khối | Kết quả |
|---|---|---|
| 0:00–0:15 | **0.** Dựng môi trường | `localhost:5678` mở được |
| 0:15–0:55 | **1.** Giao diện + Hello World (B1 Lab 01) | Hiểu item, JSON, expression |
| 0:55–1:35 | **2.** Telegram + Discord (B1 Lab 02) + Credentials | Tin về điện thoại |
| 1:35–1:50 | **3.** Công cụ sống còn: Executions, Pin, Export/Import | Cứu được workflow hỏng |
| 1:50–2:00 | ☕ Nghỉ | |
| 2:00–2:40 | **4.** Data mapping + Form Trigger (B2) | Dữ liệu form đã làm sạch |
| 2:40–3:10 | **5.** CRUD: Airtable rồi Google Sheets | Ghi/đọc/sửa/xóa được |
| 3:10–3:45 | **6.** Google OAuth + Gmail (phần khó nhất B2) | Email xác nhận tự gửi |
| 3:45–4:00 | **7.** Tự kiểm tra "đủ sức dạy chưa" | Bảng tick |

Trễ giờ: ưu tiên khối 1, 2, 4, 6. Khối 5 làm Sheets, bỏ Airtable nếu thiếu thời gian.

---

# KHỐI 0 · Dựng môi trường (15')

1. **Cài Node.js:** vào nodejs.org, tải bản **LTS** (bản khuyến nghị), cài mặc định (Next, Next). **Đóng hết cửa sổ PowerShell cũ, mở cửa sổ mới.** Kiểm tra: `node -v` ra số phiên bản, `npm -v` ra số.
   ⚠ n8n chỉ chạy với một số phiên bản Node nhất định. Nếu `npx n8n` báo lỗi về phiên bản Node, xem yêu cầu ở docs.n8n.io và cài đúng bản LTS được hỗ trợ.
2. Mở PowerShell, đặt múi giờ rồi chạy n8n (giữ cửa sổ này **mở**, đóng là n8n dừng):

```powershell
$env:GENERIC_TIMEZONE = "Asia/Ho_Chi_Minh"
npx n8n
```

3. Lần đầu `npx` hỏi *"Ok to proceed? (y)"* → gõ `y`. Đợi 1–3 phút tải. Thấy dòng `Editor is now accessible via: http://localhost:5678` là xong.
4. Chrome → `http://localhost:5678` → **tạo tài khoản owner** (email, mật khẩu, tên). Bỏ qua phần khảo sát/"license key" nếu hỏi (không bắt buộc).

✔ Thấy màn hình **Workflows** trống.

**Lệnh cần nhớ:** `Ctrl+C` trong cửa sổ PowerShell (tắt n8n) · chạy lại `npx n8n` (bật lại, dữ liệu còn) · dữ liệu nằm ở thư mục `C:\Users\<tên bạn>\.n8n` (**sao lưu thư mục này** nếu muốn giữ workflow).

💥 **Thí nghiệm:** `Ctrl+C` → tải lại trang → mất kết nối → chạy lại `npx n8n` → workflow còn nguyên. *(Dạy học viên: đóng cửa sổ là luồng dừng; không có lịch/webhook chạy 24/7.)*

> Không dùng Docker trong lộ trình này. Máy đã có Docker Desktop thì cứ để đó, không ảnh hưởng.

📝 Ghi nhật ký: phiên bản n8n (Settings → About, hoặc góc dưới trái).

---

# KHỐI 1 · Giao diện và Hello World (40') · B1 Lab 01

## 1.1. Đi một vòng giao diện (10')

Bấm lần lượt, mỗi chỗ nhìn 30 giây, **không cần hiểu hết**:

| Chỗ | Là gì |
|---|---|
| Thanh trái: **Overview / Workflows**, **Credentials**, **Executions**, **Settings** | 4 khu chính |
| **Create workflow** (nút +) | Mở Canvas trống |
| Trên Canvas: nút **+** ở giữa; thanh dưới **Execute workflow**; **Save**; công tắc **Active**; menu **⋯** | Công cụ chính |
| Bấm một node: cửa sổ ba cột **INPUT | Parameters | OUTPUT** | Nơi làm việc 80% thời gian |

📝 Ghi: tên đúng các nút trên **phiên bản của bạn**.

## 1.2. Workflow `B1_HelloWorld` (15')

1. **Create workflow** → đổi tên (bấm tên phía trên) thành `B1_HelloWorld` → **Save** (Ctrl+S).
2. **+** → gõ `manual` → chọn **Trigger manually** (Manual Trigger). Node xuất hiện.
3. Bấm **+** ở đầu ra của trigger → gõ `edit fields` → chọn **Edit Fields (Set)**.
4. Trong cửa sổ node: **Mode: Manual Mapping** → **Add Field**:
   - Name `loi_chao`, Type **String**, Value `Xin chào Mộc An Spa!`
   - Add Field: Name `gio`, Type String, Value: bấm tab **Expression** rồi gõ `{{ $now.toFormat('HH:mm dd/MM/yyyy') }}`
5. Bấm **Execute step** (hoặc Test step).

✔ OUTPUT bên phải hiện 1 dòng có `loi_chao` và `gio` đúng giờ hiện tại.

6. Đổi **Table / JSON / Schema** ở OUTPUT, xem cả ba.
7. Ra Canvas → **Execute workflow** → hai node viền **xanh**, có số **1 item**.

## 1.3. Thí nghiệm phá (15') ← phần quan trọng nhất của khối 1

| 💥 Làm | Quan sát | Bài học để dạy |
|---|---|---|
| Đổi `gio` sang **Fixed** (bỏ Expression), giữ `{{ ... }}` | Kết quả in nguyên chuỗi `{{ ... }}` | Lỗi số 1 của học viên |
| Bật/tắt **Include Other Input Fields** | Trường cũ còn/mất | Giữ hay bỏ dữ liệu cũ |
| Thêm trường `gia` kiểu **Number** = `600000`, rồi trường `gia_x2` = `{{ $json.gia * 2 }}` | 1200000 | Biểu thức tính được |
| Thêm `gia_chuoi` = `"600000"` kiểu String, rồi `{{ $json.gia_chuoi * 2 }}` | Thử xem ra gì | Chuỗi vs số |
| **Kéo thả** `loi_chao` từ INPUT (của node sau) vào một ô | n8n tự viết `{{ $json.loi_chao }}` | Mẹo kéo thả |
| Thêm **node Edit Fields thứ hai** nối sau, mở INPUT | INPUT = OUTPUT của node trước | Dòng chảy dữ liệu |
| Thêm node **Code** (JavaScript) giữa hai node: `return [{json:{a:1},},{json:{a:2}},{json:{a:3}}]` rồi chạy | OUTPUT 3 item; node Edit Fields sau **chạy 3 lần** | **Khái niệm item** (cốt lõi cả khóa) |

✔ Tự giải thích được bằng lời: *"Item là một dòng. Node nhận 3 item thì chạy 3 lần."*

---

# KHỐI 2 · Telegram và Discord (40') · B1 Lab 02

## 2.1. Tạo bot Telegram (10')

1. Telegram → tìm **@BotFather** (có tích xanh) → gửi `/newbot`.
2. Đặt tên hiển thị (ví dụ `MocAn Test`) → đặt username kết thúc bằng `bot` (ví dụ `mocan_test_xyz_bot`).
3. BotFather trả **token** dạng `1234567890:AAH...`. **Đây là mật khẩu.** Không dán lên chat, không chụp màn hình.
4. **Mở bot vừa tạo và nhắn `hello`** (bắt buộc, bot không nhắn trước được).
5. Lấy **Chat ID**: Telegram nhắn **@userinfobot** → nó trả `Id: 123456789`. (Cách khác: dùng node **Telegram Trigger** ở bước 2.3.)

## 2.2. Credential và gửi tin (15')

1. Thanh trái **Credentials → Create credential** → tìm **Telegram API** → dán token vào **Access Token** → **Save** → thấy "Connection tested successfully" (hoặc tương tự).
   📝 Ghi: tên ô, thông báo.
2. Mở `B1_HelloWorld` → sau Edit Fields thêm node **Telegram → Send a text message**.
3. **Credential** chọn credential vừa tạo · **Chat ID** dán Id · **Text**: `{{ $json.loi_chao }} ({{ $json.gio }})` (Expression).
4. **Execute step**.

✔ Điện thoại nhận tin.

## 2.3. Lấy Chat ID bằng Telegram Trigger (5'), nên thử

Thêm workflow mới → **Telegram Trigger** (Updates: message) → **Listen for test event** → nhắn bot → OUTPUT có `message.chat.id`.
⚠ **Trải nghiệm quan trọng:** trigger này **chiếm webhook của bot**. Xong thì **xóa/tắt**. *(Khớp cảnh báo "một bot một webhook" của khóa Dify.)*

## 2.4. Discord (10')

1. Discord → server của bạn (tạo mới nếu chưa có) → **Server Settings → Integrations → Webhooks → New Webhook** → chọn kênh → **Copy Webhook URL**.
2. n8n: node **Discord** → **Connection Type: Webhook** → dán URL (tạo credential) → Resource **Message** → Operation **Send** → Message `Thông báo từ n8n: {{ $json.loi_chao }}`.
3. Execute.

✔ Tin hiện trong kênh Discord.

## 2.5. Thí nghiệm phá

| 💥 Làm | Quan sát |
|---|---|
| Sửa token credential Telegram thành sai 1 ký tự → Execute | Lỗi `401 Unauthorized`; đọc **nguyên văn** thông báo |
| Đổi Chat ID thành số bậy | `chat not found` |
| Chưa nhắn bot mà gửi (dùng bot mới) | Lỗi tương tự |
| **Export** workflow (⋯ → Download) → mở file JSON bằng Notepad, **tìm token** | **Không thấy token**, chỉ thấy tên/ID credential → lợi ích Credentials |

✔ Giải thích được: *"Credential là tủ khóa. Workflow chỉ ghi 'lấy chìa số 3'."*

---

# KHỐI 3 · Ba công cụ sống còn (15')

| Công cụ | Làm | Dạy để làm gì |
|---|---|---|
| **Executions** | Thanh trái → Executions → mở một lần chạy → click node xem dữ liệu | "Xem lại lần chạy lúc 9h sáng" |
| **Pin data** | Mở node Edit Fields → OUTPUT → biểu tượng **ghim** | Thử node sau mà không chạy lại nguồn; ghi chú: xóa pin khi có dữ liệu thật |
| **Export / Import** | ⋯ → **Download**; tạo workflow mới → ⋯ → **Import from file**; thử cả **Ctrl+C / Ctrl+V** các node | Chia sẻ/sao lưu; ánh xạ `.ifpkg` của Dify |

💥 Xóa workflow → thử khôi phục bằng Import từ file đã tải. ✔ Làm được.

📝 Ghi: workflow chạy thủ công có xuất hiện trong Executions không? (có, đánh dấu "manual").

☕ **Nghỉ 10 phút.**

---

# KHỐI 4 · Data mapping với Form Trigger (40') · B2

## 4.1. Dựng form (15')

1. Workflow mới `B2_Form_KhachHang`.
2. **+** → **On form submission** (Form Trigger).
3. Form Title `Đặt lịch Mộc An Spa`. **Form Elements** (đặt nhãn **không dấu**):

| Field Name | Kiểu | Required |
|---|---|---|
| ho | Text | ✔ |
| ten | Text | ✔ |
| email | Email | ✔ |
| sdt | Text | |
| dichvu | Dropdown (Chăm sóc da cơ bản; Gội đầu dưỡng sinh; Massage thư giãn) | ✔ |
| ngayhen | Date | |

4. Hai URL: **Test URL** và **Production URL**. Bấm **Execute step** (hoặc Listen) → mở **Test URL** trong tab mới → điền: Ho `Nguyễn`, Ten `Lan`, SĐT `090 123 4567`, ngày chọn bất kỳ → Submit.

✔ OUTPUT của trigger có đủ trường. **Chụp lại để dạy:** tên trường, định dạng ngày.

📝 Ghi: định dạng của `ngayhen` (có phải `2026-11-20`?); form có gắn `submittedAt` không?

## 4.2. Edit Fields: làm sạch và đổi chuẩn (15')

Sau trigger thêm **Edit Fields**, **tắt Include Other Input Fields**, thêm:

| Name | Type | Value (Expression) |
|---|---|---|
| fullName | String | `{{ $json.ho + ' ' + $json.ten }}` |
| email | String | `{{ $json.email }}` |
| phone | String | `{{ String($json.sdt).replace(/\s/g,'') }}` |
| service | String | `{{ $json.dichvu }}` |
| appointmentDate | String | `{{ $json.ngayhen }}` |
| createdAt | String | `{{ $now.toISO() }}` |

✔ `phone` = `0901234567`, `fullName` = `Nguyễn Lan`.

## 4.3. Thí nghiệm phá (10')

| 💥 | Quan sát |
|---|---|
| Submit form lần 2 **bỏ trống SĐT** | `String(undefined)` ra `"undefined"` (!). Sửa: `{{ String($json.sdt \|\| '').replace(/\s/g,'') }}` |
| Đổi nhãn field sang có dấu (`Họ`) | Truy cập bằng `$json['Họ']`. Hiểu vì sao khuyên nhãn không dấu |
| Đổi `appointmentDate` bằng `{{ DateTime.fromISO($json.ngayhen).toFormat('dd/MM/yyyy') }}` | Đổi định dạng ngày |
| Trường Required để trống ở form | Form không cho gửi |

✔ Giải thích được vì sao đích hay đòi "chuẩn ISO".

---

# KHỐI 5 · CRUD: Airtable rồi Google Sheets (30')

**Thứ tự: Airtable trước** (chỉ cần một token, không OAuth), Sheets sau. Sheets cần OAuth, làm cùng Gmail ở khối 6; ở đây làm phần **cấu hình bảng** trước.

## 5.1. Airtable (15')

1. airtable.com → tạo base **`MocAn_CRM`**, bảng **`KhachHang`** với cột: `fullName` (Single line text), `email` (Email), `phone` (Single line text), `service` (Single line text), `appointmentDate` (Single line text hoặc Date), `createdAt` (Single line text). *(Để dễ, mọi cột là text.)*
2. **Developer hub → Personal access tokens → Create token**: scopes `data.records:read`, `data.records:write`, `schema.bases:read`; **Access** chỉ chọn base `MocAn_CRM` → copy token (⚠ xem một lần).
3. n8n: Credentials → **Airtable Personal Access Token** → dán → Save.
4. Sau Edit Fields (khối 4) thêm node **Airtable**: Resource **Record** → Operation **Create** → Base/Table chọn từ danh sách → **Map Each Column Manually** → kéo biến vào cột.
5. Submit form, Execute.

✔ Có bản ghi mới trong Airtable.

**CRUD đủ 4 thao tác trên Airtable (10'):**

| Việc | Node/Operation | Gợi ý |
|---|---|---|
| Read | Record → **Search** | Filter formula: `{email} = 'a@b.com'` |
| Update | Record → **Update** (cần **Record ID** từ Create/Search) | Nối sau Search |
| Delete | Record → **Delete** | Dùng Record ID |

✔ Tạo → tìm → sửa → xóa một bản ghi.

💥 Sửa token chỉ còn scope `read` → thử Create → lỗi quyền (`INVALID_PERMISSIONS` hoặc 403). Hiểu vì sao "chỉ cấp scope cần".

## 5.2. Chuẩn bị Google Sheet (5')

Tạo Google Sheet **`KhachHang`**, hàng 1: `fullName | email | phone | service | appointmentDate | createdAt`. Tiếp tục ở khối 6.

---

# KHỐI 6 · Google OAuth, Sheets và Gmail (35')

> **Đây là chỗ dễ hỏng nhất của Buổi 2.** Bạn phải làm được ít nhất một lần để biết lỗi trông thế nào. Nếu bí quá 15 phút ở một bước, ghi lại thông báo lỗi và chuyển sang khối 7.

## 6.1. Tạo OAuth client trên Google Cloud (cho n8n chạy local) (15')

1. Mở **n8n → Credentials → Create → Google Sheets OAuth2 API**. **Copy ra giấy dòng "OAuth Redirect URL"** (dạng `http://localhost:5678/rest/oauth2-credential/callback`).
2. Google Cloud Console (`console.cloud.google.com`) → **tạo Project mới** (ví dụ `n8n-training`).
3. **APIs & Services → Library**: bật **Google Sheets API** và **Gmail API** (và **Google Drive API** nếu n8n yêu cầu liệt kê file).
4. **OAuth consent screen** (hoặc *Google Auth platform*): User Type **External** → điền tên app, email → **Audience / Test users: thêm email Gmail của bạn**. Để ở chế độ **Testing**.
5. **Credentials → Create credentials → OAuth client ID** → Application type **Web application** → **Authorized redirect URIs**: dán URL ở bước 1 → Create → copy **Client ID** và **Client Secret**.
6. Quay lại n8n: dán Client ID/Secret → **Sign in with Google** → chọn tài khoản → có thể thấy cảnh báo "Google hasn't verified this app" → **Continue** → tick quyền → **Allow**.

✔ Credential hiện đã kết nối (tên email hoặc "Account connected").

📝 Ghi: **mỗi màn hình bạn thấy khác hướng dẫn**, vì giao diện Google đổi thường xuyên. Chụp ảnh để chuẩn bị tài liệu cho học viên (che email).

💥 **Phá có chủ đích:** (a) sai Redirect URI một ký tự → `redirect_uri_mismatch`; (b) xóa email khỏi Test users → `access_blocked`. Thấy thông báo thật để nhận ra khi học viên gặp.

> Cloud: thường có nút **Sign in with Google** dùng ngay, bỏ qua bước 2–5 (kiểm tra khi diễn tập Cloud).

## 6.2. Sheets Append (8')

Credential Gmail/Sheets dùng chung cũng được, tạo thêm nếu cần. Sau Airtable thêm **Google Sheets → Append Row**: **Document: From list** chọn `KhachHang`; **Sheet** `Sheet1`; Mapping **Map Each Column Manually**; kéo 6 trường. Execute.

✔ Có dòng mới. 💥 Đổi tên cột Sheet thành `fullname ` (thừa dấu cách) → thử lại → xem lỗi/cột trống.

## 6.3. Gmail Send (7')

Thêm node **Gmail → Send a message**: credential **Gmail OAuth2** (cùng cách tạo, Gmail API đã bật). **To**: `{{ $json.email }}` (khi thử **dùng email của chính bạn**); **Subject** `Xác nhận lịch hẹn tại Mộc An Spa`; **Email Type: HTML**; **Message**:

```html
<p>Chào chị <b>{{ $json.fullName }}</b>,</p>
<p>Mộc An Spa đã nhận lịch <b>{{ $json.service }}</b> ngày <b>{{ $json.appointmentDate }}</b>.</p>
<p>Nhân viên sẽ gọi xác nhận qua số {{ $json.phone }}.</p>
<p>Trân trọng,<br>Mộc An Spa</p>
```

✔ Submit form → email về hộp thư. Kiểm tra cả 3 nơi: Airtable, Sheets, Gmail.

⚠ **Hạn chế:** nối tiếp Form → Edit Fields → Airtable → Sheets → Gmail. **Sau Airtable, dữ liệu của node sau là OUTPUT của Airtable, không phải Edit Fields**, nên các biểu thức `{{ $json.fullName }}` có thể **không còn**. Nếu gặp: dùng `{{ $('Edit Fields').item.json.fullName }}`. *Đây là lỗi dạy học thật sự, chắc chắn học viên sẽ gặp.* Ghi lại và cân nhắc: nối **song song từ Edit Fields**, hoặc dùng cú pháp `$('Tên node')`.

---

# KHỐI 7 · Tự kiểm tra "đủ sức dạy chưa" (15')

Tick khi **tự làm không nhìn tài liệu**:

**Buổi 1**
- [ ] Giải thích bằng lời: workflow, node, trigger, execution, item, JSON (30 giây mỗi thứ)
- [ ] Tạo Hello World từ trắng trong ≤ 5 phút
- [ ] Biết ngay vì sao biểu thức in nguyên chuỗi
- [ ] Tạo bot Telegram + credential + gửi tin trong ≤ 8 phút
- [ ] Lấy Chat ID bằng hai cách
- [ ] Tạo Discord webhook và gửi tin
- [ ] Chứng minh được credential không nằm trong file export
- [ ] Biết mở Executions, ghim dữ liệu, export/import
- [ ] Trả lời được: n8n khác Zapier/Make/Dify thế nào (3 câu)

**Buổi 2**
- [ ] Giải thích data mapping bằng ví dụ phiếu đăng ký
- [ ] Làm Form Trigger → Edit Fields (ghép tên, bỏ dấu cách SĐT) trong ≤ 10 phút
- [ ] Xử lý trường rỗng không ra `"undefined"`
- [ ] Làm đủ CRUD trên Airtable
- [ ] Làm xong OAuth Google ít nhất một lần; nhận ra `redirect_uri_mismatch`, `access_blocked`
- [ ] Append vào Sheets, gửi Gmail
- [ ] Giải thích được lỗi "node sau không thấy trường của node trước" và cách sửa (`$('Tên node')`)

**Còn thiếu** (ghi ra, đọc lại mục D1/D2/F của cẩm nang hoặc bảo tôi kiểm giúp): ___

---

# KHỐI 8 · Diễn tập trên n8n Cloud (45'), làm ở ngày thứ Hai

> **Mục đích:** đây mới là môi trường học viên dùng. Bạn đã quen n8n ở local, giờ **chỉ tìm khác biệt** và trả lời được câu "làm local thì sao?".
> **Đăng ký Cloud đúng ngày này, không sớm hơn** (bản dùng thử có thời hạn, trang giá không ghi rõ bao lâu). Ghi lại **ngày đăng ký** và **thời hạn thực tế** hiện trên màn hình.

| Bước | Việc | Thời gian |
|---|---|---|
| 1 | Đăng ký n8n.io (không cần thẻ). Chọn tên instance. Ghi lại: bước nào, mất mấy phút, có hỏi thẻ không, thời hạn dùng thử hiện ở đâu | 8' |
| 2 | **Nhập workflow từ local:** trên local ⋯ → Download JSON (cho `B1_HelloWorld` và `B2_Form_KhachHang`) → Cloud ⋯ → Import from file | 5' |
| 3 | **Tạo lại credential** (credential không đi theo file). Ghi: có báo node nào "thiếu credential" không? | 10' |
| 4 | **Chạy lại Hello World và Telegram** trên Cloud | 5' |
| 5 | **Google OAuth trên Cloud:** thử **Sign in with Google** có dùng ngay không, hay vẫn đòi Client ID/Secret? **Đây là điểm khác lớn nhất so với local** | 10' |
| 6 | **Form Trigger:** so URL form trên Cloud với local (`https://<tên>.app.n8n.cloud/form/...` có truy cập từ điện thoại được không?) | 4' |
| 7 | Xem **giới hạn dùng thử** hiện trên giao diện (số lần chạy còn lại, hết hạn) | 3' |

📝 **Bảng khác biệt cần tự điền sau khi làm** (đây là tài liệu trả lời học viên):

| Mục | Local | Cloud | Học viên cần biết |
|---|---|---|---|
| Tên nút / vị trí menu khác nhau? | | | |
| Phiên bản n8n | | | |
| Google OAuth | Tự tạo project | ? | |
| URL form/webhook từ bên ngoài | Chỉ máy mình | ? | |
| Giới hạn số lần chạy / thời gian chạy | Không | ? | |
| Cách bật Active và xem Executions | | | |
| Có Projects / chia sẻ không | Không | ? | |

**Câu trả lời mẫu sẵn khi học viên hỏi "mình làm local được không?"**

> *"Được. Giao diện và cách làm giống hệt Cloud. Khác ở ba chỗ: Google OAuth phải tự tạo project, webhook từ bên ngoài như Messenger không vào được máy mình, và đóng cửa sổ thì luồng dừng. Anh chị làm local để luyện thì rất tốt. Còn buổi trên lớp thầy dùng Cloud cho đỡ vướng cài đặt."*

---

## Sau 4 giờ

1. **Gửi tôi `nhat_ky.txt`** (những chỗ màn hình khác tài liệu). Tôi cập nhật mục H của cẩm nang và hai giáo án.
2. Mang lại 2–3 lỗi bạn gặp thật, tôi thêm vào bảng "cứu nhanh".
3. Sau đó mới tính **kịch bản giảng**: thời gian, lời thoại, cách chia lớp.
4. Diễn tập 30 phút trên **n8n Cloud** vào ngày trước buổi dạy.

## Cách tôi có thể giúp trong 4 giờ này

| Việc | Tôi làm được |
|---|---|
| Chạy `npx n8n`, kiểm tra log, khởi động lại | Có (sau khi bạn cài Node.js) |
| Kiểm tra bằng CLI mã Code node, biểu thức, định dạng ngày | Có |
| Giải thích thông báo lỗi bạn dán (**che token**) | Có |
| Tạo sẵn file JSON workflow để bạn **Import** và so với bản bạn tự làm | Có |
| Bấm giúp trên giao diện | Chỉ khi phiên này bật được công cụ trình duyệt |
| Tạo bot, OAuth, token (cần tài khoản/khóa của bạn) | Không, bạn tự làm; **không dán token vào chat** |
