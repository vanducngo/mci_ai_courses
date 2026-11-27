# Giáo án n8n · Buổi 2: Tự động hóa luồng dữ liệu đồng bộ

> **Slide:** `n8n - Buổi 2.pdf` · **Thời lượng:** 150 phút (giải lao 10')
> **Kiến thức nền:** Cẩm nang D2 · **Lab:** Form → Edit Fields → Sheets → Airtable → Gmail
> 🗣 lời thoại · 🖥 thao tác · ❓ câu hỏi · ⚠ điểm hay vướng

---

## 0. TRƯỚC BUỔI HỌC

| Việc | Xong |
|---|---|
| **Làm trước OAuth Google** trên máy giảng viên; tài khoản Google thử có **Test users** | ☐ |
| Sheet `KhachHang` (hàng 1: `fullName,email,phone,service,appointmentDate,createdAt`) | ☐ |
| Airtable base `MocAn_CRM`, bảng `KhachHang` cùng cột; token PAT đã tạo | ☐ |
| Workflow mẫu `B2_Mau` chạy được (cứu cháy) | ☐ |
| Gửi học viên trước: tạo Sheet + Airtable (từ bài về nhà B1) | ☐ |
| Xem lại bài B1 của học viên (3 bài tiêu biểu để chữa) | ☐ |

**⚠ Quyết định về trigger.** Slide ghi "Google Form", nhưng n8n **không có trigger riêng cho Google Forms**. Kịch bản này dạy **n8n Form Trigger** (chắc chắn chạy). Đường dùng Google Form: Form → Sheets → *Google Sheets Trigger* (nói miệng, làm bài về nhà).

## 1. BẢNG THỜI GIAN

| Mốc | Phần | Slide |
|---|---|---|
| 00:00 | 1. Chữa bài B1, mở bài | 1–2 |
| 00:10 | 2. Data mapping + Edit Fields | 3–6 |
| 00:35 | 3. CRUD; Sheets vs Airtable | 7–10 |
| 00:55 | 4. Kết nối Google (OAuth), Airtable PAT | 11–13 |
| 01:15 | ☕ 10' | |
| 01:25 | 5. **Lab** thực chiến | 14–18 |
| 02:15 | 6. Ba lỗi, tổng kết | 19–20 |
| 02:30 | Kết thúc | |

Trễ giờ: bỏ Airtable khỏi lab trên lớp (làm ở nhà), giữ Sheets + Gmail.

---

## 2. CHỮA BÀI B1 · 00:00–00:10

- Mời 2 học viên chiếu bot chào hằng ngày. ❓ *"Lịch có chạy lúc 8:00 không? Nếu thấy lệch, nghĩ nguyên nhân là gì?"* (gợi ý trước: múi giờ; sẽ học kỹ Buổi 6).
- Nhắc: *"Chưa bật **Active** thì lịch không chạy."*
- Mở bài: *"Hôm nay dạy cách **chuyển dữ liệu từ A sang B** cho đúng."*

Đọc slide 2 (4 kỹ năng).

## 3. DATA MAPPING + EDIT FIELDS · 00:10–00:35 · slide 3–6

**Ví dụ để mở (3'):** phiếu đăng ký của khách ghi "Họ: Nguyễn", "Tên: Lan", "SĐT: 090 123 4567". Sổ của spa cần **một** cột "Họ tên" và SĐT **không dấu cách**.

🗣 *"Việc đổi từ cách ghi của nguồn sang cách ghi của đích gọi là **data mapping**. Giống điền phiếu từ mẫu này sang mẫu kia."*

**Slide 4–5:** đọc nguồn ↔ đích; 3 bước: bóc payload → kéo thả biến → đồng bộ.

**Bảng trên bảng trắng:**

| Nguồn | Đích | Cần |
|---|---|---|
| Họ + Tên | fullName | ghép chuỗi |
| `090 123 4567` | `0901234567` | bỏ khoảng trắng |
| `20/11/2026` | `2026-11-20` | đổi chuẩn ISO |
| (không có) | createdAt | thêm `{{ $now }}` |

**Slide 6 (Edit Fields):** giải thích 3 vai trò: làm sạch trường thừa, đổi tên, tính giá trị. 🖥 **Demo 5'** trên workflow B1 của giảng viên: Add Field `fullName` = `{{ $json.ho + ' ' + $json.ten }}`; bật/tắt Include Other Input Fields; ép kiểu Number.

⚠ **Mẹo:** *kéo thả* trường từ INPUT vào ô, n8n tự viết biểu thức. Tên trường có dấu hoặc khoảng trắng: `$json['Họ']`.

❓ *"Vì sao đích hay đòi 'chuẩn ISO' cho ngày?"* → Để máy hiểu thống nhất, không nhầm 03/04 là tháng 3 hay tháng 4.

## 4. CRUD · 00:35–00:55 · slide 7–10

**Slide 8:** Create / Read / Update / Delete. Bảng đối chiếu:

| | Sheets | Airtable |
|---|---|---|
| Create | Append Row | Create |
| Read | Get Row(s) | Search |
| Update | Update Row | Update |
| Delete | Delete Rows | Delete |

⚠ **Update cần "cột khóa"** (ví dụ mã đơn) để tìm đúng dòng. 🗣 *"Không có khóa duy nhất thì sửa nhầm dòng. Có thao tác Append or Update: có rồi thì sửa, chưa có thì thêm. Chống trùng."*

**Slide 9 (so sánh):** Airtable = cơ sở dữ liệu, kiểu cột chặt, liên kết bảng. Sheets = bảng tính tự do, ai cũng quen. 🗣 *"Quen Sheets thì cứ dùng Sheets. Airtable là để thấy thế nào là có cấu trúc."*

**Slide 10 ("< 1 giây"):** đây là số minh họa. 🗣 *"Quan trọng là bỏ được việc gõ tay."*

## 5. KẾT NỐI GOOGLE VÀ AIRTABLE · 00:55–01:15 · slide 11–13

🗣 **OAuth2 trong một câu:** *"Thay vì đưa mật khẩu Google cho n8n, anh chị bấm 'Cho phép', Google đưa n8n một **thẻ ra vào có giới hạn quyền và có hạn**."*

**Slide 12 (3 bước):** tạo GCP project → OAuth client → cấp quyền. ⚠ **Không bắt cả lớp làm thủ công** (tốn 20–30'). Trên n8n Cloud thường có nút **Sign in with Google** (kiểm tra màn hình thực tế). 🖥 Giảng viên làm một lần, chiếu. Học viên thử bấm Sign in with Google; ai vướng thì **làm bước tạo OAuth client ở nhà theo hướng dẫn** (cẩm nang D2.5).

⚠ **Hai lỗi cần nhắc ngay:** `redirect_uri_mismatch` (copy đúng Redirect URI từ n8n) và `access_blocked` (thêm email vào **Test users**).

**Slide 13 (Airtable PAT):** 🖥 Developer hub → Personal access tokens → scopes `data.records:read`, `data.records:write` → **chỉ chọn base thực hành** → copy **một lần**. 🗣 *"Giống nguyên tắc quyền tối thiểu của khóa Dify."* ⚠ Token không xem lại được.

**Học viên tạo 3 credential** trong 8': Google Sheets, Gmail, Airtable. Kiểm tra mỗi người bấm **Test** ra "Connection tested successfully".

## ☕ GIẢI LAO · 01:15–01:25

## 6. LAB THỰC CHIẾN · 01:25–02:15 · slide 14–18

**Sơ đồ (vẽ lên bảng):**

```
Form Trigger ─► Edit Fields ─► Google Sheets (Append) ─► Airtable (Create) ─► Gmail (Send)
```

🗣 *"Slide vẽ 'song song'. Mình làm **nối tiếp** cho dễ đọc lỗi. Song song không đảm bảo thứ tự."*

### Bước 1: Form Trigger (8')

🖥 **+ → On form submission**. Form Title `Đặt lịch Mộc An Spa`. Fields (đặt nhãn **không dấu** cho đỡ lỗi): `ho` (Text, Required), `ten` (Text, Required), `email` (Email, Required), `sdt` (Text), `dichvu` (Dropdown: Chăm sóc da cơ bản / Gội đầu dưỡng sinh / Massage thư giãn), `ngayhen` (Date).

Bấm **Test URL** → mở form → điền → n8n bắt dữ liệu mẫu. ❓ *"Test URL khác Production URL thế nào?"* → hẹn Buổi 5.

### Bước 2: Edit Fields (8')

| Trường | Giá trị |
|---|---|
| `fullName` | `{{ $json.ho + ' ' + $json.ten }}` |
| `email` | `{{ $json.email }}` |
| `phone` | `{{ String($json.sdt).replace(/\s/g,'') }}` |
| `service` | `{{ $json.dichvu }}` |
| `appointmentDate` | `{{ $json.ngayhen }}` |
| `createdAt` | `{{ $now.toISO() }}` |

Tắt **Include Other Input Fields**. 🖥 Execute step, kiểm OUTPUT.

### Bước 3: Google Sheets Append (8')

Operation **Append Row** · Document: chọn Sheet `KhachHang` · Mapping **Map Each Column Manually** · kéo biến vào từng cột. ⚠ Tên cột Sheet phải khớp (thừa dấu cách là hỏng).

### Bước 4: Airtable Create (8')

Base `MocAn_CRM`, Table `KhachHang`, map các trường tương tự. ⚠ Airtable chặt kiểu: ngày phải đúng chuẩn.

### Bước 5: Gmail Send (8')

To `{{ $json.email }}` · Subject `Xác nhận lịch hẹn tại Mộc An Spa` · Email Type HTML · Message (xem cẩm nang D2.7). ⚠ Dùng **email của chính mình** khi thử.

### Bước 6: Chạy toàn luồng (10')

Execute workflow → điền form lần 2 với dữ liệu khác → kiểm 3 chỗ: dòng Sheets, bản ghi Airtable, email.

**Bài kiểm "phá":** điền form **bỏ trống SĐT**, hoặc nhập SĐT là chữ. ❓ *"Luồng có chạy tiếp không? Dòng nào bị lỗi?"* Hẹn xử lý ở Buổi 6.

⚠ **Chỉ khi chạy thật mới bật Active.** Buổi này không cần Active.

**Nối khóa Dify:** 🗣 *"Ở khóa Dify, dữ liệu vào Dify bằng ô Bắt đầu. Ở n8n nguồn là Form. Sổ khách ở đây thay cho 'bộ nhớ dài hạn' mà khóa Dify nói tới."*

## 7. BA LỖI + TỔNG KẾT · 02:15–02:30 · slide 19–20

**Slide 19 (3 lỗi):**

| Lỗi | Cách xử lý |
|---|---|
| Sai kiểu (chữ vào cột số) | Ép kiểu trong Edit Fields |
| Giá trị rỗng | Đặt trường bắt buộc; `{{ $json.x \|\| 'chưa có' }}` |
| Hết hạn token | Đăng nhập lại credential; kiểm tra định kỳ |

**Điểm cần nhớ:** (1) mapping = đổi nguồn → đích; (2) Edit Fields để làm sạch; (3) CRUD, Update cần cột khóa; (4) OAuth không đưa mật khẩu; (5) tên cột phải khớp.

**Bài về nhà (slide 20):** nhận phản hồi **Google Form**, ghi đồng thời vào Sheets và Airtable, gửi thư cảm ơn qua Gmail.

🗣 *"Đường làm: Google Form ghi vào một Sheet 'Phản hồi'. Dùng **Google Sheets Trigger** (Row Added) làm trigger."* ⚠ **Cạm bẫy:** *ghi vào chính Sheet đang theo dõi sẽ tự kích hoạt lại trigger. Ghi sang Sheet khác.*

**Xem trước Buổi 3:** chuẩn bị bảng 50 đơn hàng giả (giảng viên gửi file CSV).

---

## 8. CỨU NHANH

| Sự cố | Cách xử lý |
|---|---|
| OAuth Google không qua | Giảng viên chiếu máy mình; học viên thay bằng chỉ Form → Edit Fields → Airtable (Airtable PAT dễ hơn) |
| Gmail bị chặn gửi | Gửi tới chính mình; dùng Telegram thay Gmail |
| Cột không khớp | Xóa node, tạo lại Mapping |
| Trễ giờ | Bỏ Airtable; làm ở nhà |
