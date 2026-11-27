# n8n · Buổi 1: Note giảng viên (bản gọn, dạy online)

> Mở file này ở **màn hình riêng**. Bản đầy đủ: `n8n_B1_KichBan_ChiTiet.md`.
> **Ký hiệu:** ⏱ giờ · 🖥 thao tác · 💬 câu chốt (nói gần nguyên văn) · ❓ hỏi lớp · ⚠ chú ý · ✅ kiểm tra rồi mới đi tiếp
> **Nhịp:** mình làm một bước → học viên làm một bước → ✅ → bước tiếp. Ai kẹt gõ **KẸT** vào chat.

---

## ⏱ Lịch tổng (150')

| Giờ | Phút | Nội dung | Slide | Loại |
|---|---|---|---|---|
| 00:00 | 12 | Mở đầu, demo wow, **project** | 1–2 | |
| 00:12 | 13 | n8n là gì, so sánh Zapier/Make | 3–7 | Lý thuyết |
| 00:25 | 13 | Cloud vs self-host, kiểm cài đặt, demo đăng ký Cloud | 8–11 | |
| 00:38 | 17 | Tour giao diện, quản trị, Credentials | 12–15 | **Làm** |
| 00:55 | 10 | ☕ Giải lao | | |
| 01:05 | 7 | Trigger → Transform → Action, item/JSON | 16–17 | Lý thuyết |
| 01:12 | 25 | **Lab 01** Hello World | 18 | **Làm** |
| 01:37 | 28 | **Lab 02** Telegram + Discord | 19 | **Làm** |
| 02:05 | 15 | Lịch, Publish, giới hạn local, Export | | **Làm (demo)** |
| 02:20 | 10 | Tổng kết, bài về nhà, hỏi đáp | 20 | |

**Trễ giờ:** (1) demo lịch còn 8' · (2) Discord về nhà · (3) slide 5–7 còn 8'.

## ✔ Trước giờ học (nhớ)

- [ ] n8n local **bật trước 10 phút** (khởi động có thể ~4 phút)
- [ ] Workflow `01_ThongBao` mẫu + **Export JSON** (cứu hộ)
- [ ] Telegram bot riêng + Chat ID · Discord webhook (**URL không chiếu**)
- [ ] Ảnh chụp từng bước đăng ký **n8n Cloud** (hoặc tài khoản dùng thử của mình)
- [ ] Slide "Dify ↔ n8n" (6 dòng) nếu có học viên cũ
- [ ] Danh sách ai đã gửi ảnh `localhost:5678`

---

## SLIDE 1 · Trang bìa
⏱ 00:00–00:03

- Chào, giới thiệu, nói lớp **làm nhiều hơn nghe**
- **3 quy ước:** hỏi ngay · mình làm một bước, bạn làm một bước, kẹt gõ KẸT · **không chụp token/webhook URL**
- 🖥 **Demo wow (2'):** Execute workflow `01_ThongBao` → tin tới Telegram + Discord
- 💬 *"Cuối buổi, mỗi bạn tự làm được đúng cái này."*
- ⚠ Slide ghi "mã nguồn mở" → đúng ra là **fair-code** (nói ở slide 5)

## SLIDE 2 · Mục tiêu + PROJECT
⏱ 00:03–00:12

- Đọc 4 thẻ: hiểu bản chất · làm chủ cài đặt · quản trị workspace · workflow đầu tiên
- 💬 *"Hôm nay: hiểu n8n là gì, chạy nó trên máy mình, làm workflow đầu tiên gửi tin tự động."*
- **Project Lá Nhỏ Store (cửa hàng online giả), 6 workflow:**
  - B1 thông báo Telegram/Discord · B2 form đăng ký → báo khách mới
  - B3 50 đơn: tính ship/hoa hồng, chia nhánh · B4 AI chấm email khiếu nại
  - B5 chatbot trả lời · B6 đăng bài theo lịch + báo lỗi
- n8n **làm được:** nhận việc (form, tin, email, lịch) · xử lý dữ liệu · nối hàng trăm app · đưa AI vào · báo lại
- n8n **không phải:** chatbot, thay Excel/phần mềm bán hàng → là **đường ống**
- Dify ↔ n8n: Dify **bộ não**, n8n **đường ống**. **AI chỉ từ Buổi 4**
- ❓ Ai từng dùng Zapier/Make/macro Excel? (đếm tay, chỉnh tốc độ)

## SLIDE 3 · Phần 01
⏱ 00:12 (30")

- 💬 *"12 phút hiểu n8n là gì, rồi mở máy làm ngay."*

## SLIDE 4 · Bối cảnh: nền tảng đóng vs n8n
⏱ 00:12:30–00:16

- Tự động hóa = máy làm thay việc lặp (ví dụ: form → chép Excel → gõ mail)
- **API = bồi bàn** của phần mềm; **node** = bồi bàn dựng sẵn cho từng app; **trigger** = khi nào chạy
- 💬 *"n8n là **bộ máy chạy luồng**: biết gọi hàng trăm app và xử lý dữ liệu ở giữa."*
- **Dây chuyền nhà máy:** nguyên liệu (dữ liệu) → cổng (trigger) → máy (node) → thành phẩm
- Zapier/Make = **thuê** dây chuyền (tiện, tiền theo mức dùng, dữ liệu qua nhà họ) · n8n = **tự dựng**
- 3 điểm slide: chi phí leo thang · rủi ro dữ liệu · khó mở rộng code
- ⚠ "Không giới hạn" chỉ đúng với **bản tự cài**, và **không** là miễn phí hoàn toàn

## SLIDE 5 · So sánh n8n / Zapier / Make
⏱ 00:16–00:20

- Đọc **cách tính phí** trước: n8n = **mỗi lần chạy cả workflow** · Zapier = task · Make = operation
- 💬 *"50 đơn × 10 bước: tính theo bước ra vài trăm; n8n Cloud tính **1 lần chạy**."*
- Khác biệt khác: **tự cài được** · **viết code** JS/Python · dữ liệu tự chọn nơi lưu
- **Fair-code:** xem được mã nguồn, tự cài dùng nội bộ **miễn phí**, bán lại làm dịch vụ phải đọc giấy phép. **Không** là open source chuẩn OSI
- Công bằng: **Zapier dễ nhất** cho người mới
- ⚠ Cách Zapier/Make gọi đơn vị phí có thể đã đổi → **mở trang giá của họ trước giờ học**
- ❓ 300 đơn/ngày × 8 bước: theo bước hay theo lần chạy rẻ hơn? (→ theo lần chạy)

## SLIDE 6 · "0 đồng"
⏱ 00:20–00:23

- ⚠ **"0 đồng" = chỉ phí PHẦN MỀM.** Máy chủ, quản trị, bảo mật, sao lưu, cập nhật vẫn tốn
- **Bảng chi phí** (trang giá n8n, 23/11/2026, **kiểm tra lại**):
  - Cloud **dùng thử: 14 ngày**, không thẻ, 1.000 lần chạy, 180 giây/lần chạy
  - Starter **20€/tháng, trả theo năm**, 2.500 lần chạy/tháng
  - Pro 50€/tháng (theo năm), 10.000 lần chạy
  - Self-host Community: phần mềm miễn phí
  - Business 667€: trang ghi **chỉ self-host**
- Vượt hạn mức → lần chạy sau **báo lỗi ngay**. ⇒ đừng để lịch chạy mỗi phút quên tắt

## SLIDE 7 · 4 trụ cột
⏱ 00:23–00:25

- Bảo mật nội bộ → dữ liệu ở máy mình (local của lớp)
- Code linh hoạt → **B3** tính ship/hoa hồng
- Hàng trăm tích hợp → Telegram, Discord (hôm nay); Sheets, Gmail (sau)
- AI Agent → **B4–5**
- ⚠ "400+" → nói **"hàng trăm"**. "AI Agent sẵn sàng" = có node, chất lượng do người thiết kế
- 💬 *"Dify mạnh truy xuất dữ liệu; n8n mạnh kết nối hệ thống. Bộ não ở Dify, đường ống ở n8n."*

## SLIDE 8 · Phần 02
⏱ 00:25 (30")

- 💬 *"Hai cách dùng n8n: Cloud hoặc tự chạy. Nói vừa đủ rồi kiểm tra máy."*

## SLIDE 9 · Cloud hay Self-host
⏱ 00:25:30–00:30:30

| | Cloud | Self-host |
|---|---|---|
| Bắt đầu | Đăng ký là dùng | Phải cài |
| Máy chủ | Hãng lo | **Mình lo** |
| Webhook từ ngoài | **Có URL sẵn** | **Không** (cần tunnel/domain) |
| 24/7 | Có | Chỉ khi máy + n8n bật |
| Chi phí | Dùng thử 14 ngày → theo gói | Phần mềm 0; tốn máy chủ + công |

- 💬 Cloud = **thuê nhà có quản lý**; self-host = **tự xây nhà**
- **PHẠM VI LỚP (nói rõ):**
  - **B1–B4: local** (miễn phí, không hết hạn, chưa cần webhook ngoài)
  - **B5–B6: Cloud dùng thử**, đăng ký **sát Buổi 5** (14 ngày, khóa dài 6 tuần)
- Khó khăn của self-host: tắt máy là dừng · không địa chỉ công khai · tự sao lưu/cập nhật · tải ~2 GB, khởi động chậm
- ⚠ Cài bằng npm bị n8n đánh dấu **deprecated từ 3.0** (chạy thật: **Docker trên VPS**). **n8n Assistant không dùng được** trên bản npm
- ❓ Dữ liệu khách nhạy cảm: chọn Cloud hay self-host? Vì sao?

## SLIDE 10 · 3 bước cài local
⏱ 00:30:30–00:35:30

- ⚠ Slide ghi `npx n8n`; lớp dùng **fnm + Node 24 + `npm install -g n8n@2.48.7` + `n8n start`** (ghim phiên bản)
- Node **phải 24** (n8n hỗ trợ 20.19–24.x; **Node 26 không**)
- 💬 *"n8n local **không phải phần mềm có icon**: là chương trình chạy trong PowerShell, giao diện là **trang web**. Đóng PowerShell là tắt."*
- `localhost` = **chính máy này**; `5678` = cổng
- 🖥 **Kiểm tra lớp (3'):** ai mở được `localhost:5678`? gõ XONG → ghi ai chưa
- 🖥 **Demo (2'):** PowerShell + trang web cạnh nhau; Ctrl + C → trang mất. (**Đừng** chờ bật lại)
- ⚠ "Khởi động mất vài phút, **đừng Ctrl + C giữa chừng**"
- ⚠ Chưa cài được → xem chung màn hình với bạn bên cạnh; hỗ trợ sau giờ

## SLIDE 11 · Đăng ký Cloud
⏱ 00:35:30–00:38

- 💬 *"Mình **làm mẫu**, **chưa ai đăng ký hôm nay** vì dùng thử chỉ 14 ngày."*
- 🖥 Mở **ảnh chụp từng bước** (hoặc tài khoản của mình): trang đăng ký (không thẻ) · đặt tên instance `...app.n8n.cloud` · vào **Overview** · chỗ xem số ngày còn lại `[xác nhận trên màn hình thật]`
- Giới hạn dùng thử: **1.000 lần chạy · 5 đồng thời · 180 giây/lần · 1 dự án**
- ⚠ "Dưới 2 phút" của slide: đừng hứa con số
- 💬 *"**Đăng ký Cloud sát Buổi 5**, nhớ tên instance. Đừng chạy vòng lặp vô tận."*

## SLIDE 12 · Phần 03
⏱ 00:38 (30")

- 💬 *"Giờ **thực hành**: mở n8n của các bạn, mình đi một vòng giao diện."*

## SLIDE 13 · 3 vùng giao diện (TOUR TRỰC TIẾP)
⏱ 00:38:30–00:46:30

- ⚠ **Slide ≠ màn hình.** Nói: *"Slide ghi X, màn hình mình ghi Y."*
- 🖥 **Đi tìm kho báu** (học viên tìm, gõ XONG):
  1. **Overview** (thanh trái) · 2. **Build a workflow** · 3. **Templates** · 4. **Insights** · 5. **Settings**
  6. **Canvas** · 7. Tab **Editor / Executions / Evaluations** · 8. **Publish** (= "Activate" của slide) · 9. Menu **`...`** (Rename, Duplicate, **Export JSON**, Import, Settings, Archive)
- ⚠ **Executions** = **tab trong workflow**, không phải mục thanh bên (khác slide)
- 🖥 Bấm **Build a workflow** → đổi tên `01_ThongBao` (đặt tên có nghĩa từ đầu)
- ⚠ **"Build an agent"** = tính năng mới, ngoài khóa. Bấm **Build a workflow**
- ⚠ New chat / trang Assistant: **không dùng được** trên npm → bỏ qua
- ✅ Mọi người ở canvas trống, workflow `01_ThongBao`

## SLIDE 14 · Phân quyền
⏱ 00:46:30–00:49:30

- Owner (cao nhất) · Admin (quản trị) · Member (xây/chạy trong phạm vi được cấp)
- ⚠ **Bản local chỉ 1 người (owner).** Chia sẻ, dự án chung, phân quyền chi tiết = **gói trả phí**. Nói để hiểu doanh nghiệp, không có nút để thao tác ("Push to git" bị mờ cùng lý do)
- 🖥 (tùy chọn, 1') mở Settings xem có mục gì

## SLIDE 15 · Credentials
⏱ 00:49:30–00:55

- 💬 Credential = **tủ khóa**: chìa (token) để trong tủ, workflow chỉ ghi "lấy chìa số 3"
- 3 lợi ích: **tạo một lần, dùng nhiều nơi** · **đổi một chỗ** · **export không lộ khóa** (chỉ có tên credential)
- Giống **biến ENV Secret** của Dify. Đặt tên rõ: `Telegram_LaNho`, `Discord_LaNho`
- Sao lưu cả thư mục **`.n8n`** (credential mã hóa, khóa giải mã nằm trong `config`) `[xác nhận]`
- 💬 **3 quy tắc (viết lên bảng):**
  1. **Không dán token vào ô thường** → dùng Credentials
  2. **Không chụp màn hình có token/webhook URL**
  3. **Lỡ lộ thì đổi ngay** (Telegram `/revoke`; Discord xóa webhook, tạo lại)
- ⚠ Cột INPUT hiện Chat ID, tên, username → **che khi chia sẻ ảnh**

## ☕ GIẢI LAO
⏱ 00:55–01:05

- Kiểm tra ai chưa vào được workflow; hỗ trợ riêng ai kẹt cài đặt
- Mở sẵn Telegram + Discord để chiếu

## SLIDE 16 · Phần 04
⏱ 01:05 (1')

- 💬 *"Giờ làm workflow đầu tiên. Nhớ hình này cả khóa."*

## SLIDE 17 · 3 mắt xích
⏱ 01:06–01:12

- 🖥 **Vẽ bảng:** `[Trigger] → [Transform] → [Action]` = khi nào chạy → biến đổi → làm gì
- 💬 *"Mọi workflow, 6 cái của Lá Nhỏ Store, đều có **dáng này**."*
- **ITEM + JSON (quan trọng nhất cả khóa):**
  - Dữ liệu = **danh sách dòng** (như Excel); mỗi dòng là **item**
  - **Node nhận 10 item → tự chạy 10 lần**, không cần vòng lặp
  - JSON = cặp `"tên": giá trị` → `{ "ten": "Lan", "gia": 250000 }`
- **Expression** `{{ }}`: lấy dữ liệu động; `$json` = **node ngay trước**
- **Fixed vs Expression:** gõ `{{ }}` ở ô Fixed → in nguyên chuỗi (**lỗi số 1**)
- Xem dữ liệu 3 cách: **Schema · Table · JSON** (cùng một dữ liệu)
- Trigger sẽ gặp: bấm tay (hôm nay) · lịch (cuối buổi) · form (B2) · webhook (B5)
- ❓ Khóa Dify: ô nào là Trigger? (→ **Bắt đầu**)

## SLIDE 18 · LAB 01 Hello World
⏱ 01:12–01:37

| Phút | Bước | 🖥 Làm gì | ✅ Kiểm tra |
|---|---|---|---|
| 2 | B | **Add first step** → **Trigger manually** (node "When clicking 'Execute workflow'") | Có node bàn tay |
| 5 | C | `+` → **Edit Fields** (Manual Mapping) → **Add Field** `loi_chao` (String) = `Xin chào Lá Nhỏ Store!` | Trường `loi_chao` |
| 5 | D | Add Field `gio` = `{{ $now.toFormat('HH:mm dd/MM/yyyy') }}` (**Expression**) | Chữ **xanh** + dòng xem trước |
| 4 | E | **Execute step** → xem OUTPUT ở **Schema / Table / JSON** | `1 item`, hai trường |
| 2 | F | Đóng node → **Execute workflow** | Viền xanh, `1 item` trên dây |
| 4 | G | (nếu kịp) Edit Fields thứ hai, `ghi_chu`; bật/tắt **Include Other Input Fields** | Tắt: chỉ `ghi_chu`; bật: đủ 3 trường |
| 1 | | **Ctrl + S** | |

- 💬 Cửa sổ node: **trái INPUT · giữa Parameters · phải OUTPUT** (80% thời gian ở đây)
- Trigger bấm tay **không mang dữ liệu** → INPUT trống = bình thường
- ⚠ **Lỗi 1:** in nguyên `{{ $now... }}` → ô đang **Fixed** → rê chuột, bấm **Expression**
- ⚠ **Lỗi 2:** kéo trường thả **nhầm ô** → lỗi *"The include option '...' is not known"* → ô đó thành `fx` → bấm **Fixed**, chọn lại. Dạy đọc lỗi: **tam giác đỏ ở ô nào, sai ở ô đó**
- ⚠ **Execute step ≠ Execute workflow:** step chạy **1 node, dữ liệu cũ**; workflow chạy **cả luồng, tính lại**
- 💬 Chốt: *"Trigger bắn **1 item**, Edit Fields thêm dữ liệu. Mọi workflow sau chỉ là thêm node."*
- Trước Lab 02: gọn lại (xóa `Edit Fields1` nếu rối)

## SLIDE 19 · LAB 02 Telegram + Discord
⏱ 01:37–02:05

**TELEGRAM**

| Phút | Bước | 🖥 Làm gì | ✅ |
|---|---|---|---|
| 8 | A | **@BotFather** → `/newbot` → tên → username **kết thúc `bot`** → **token**. **Nhắn bot một tin** | Có token, đã nhắn bot |
| 3 | B | **@userinfobot** → `/start` → **Chat ID** (dãy số) | Có Chat ID |
| 7 | C | `+` → **Telegram → Send a text message** → **Create new credential** (dán token) → Chat ID → Text (**Expression**) `{{ $json.loi_chao }} ({{ $json.gio }})` → Execute | **Điện thoại rung** |

- ⚠ Token = chìa khóa bot → **không chụp**. **Dùng bot mới**, không dùng bot gắn Dify
- ⚠ **Bắt buộc nhắn bot trước**, không thì `chat not found`
- ⚠ Tìm `send` có thể ra mỗi **Send a video** → xóa chữ tìm, gõ `text`, hoặc xem nhóm **Actions**
- ⚠ Lỗi: `chat not found` (chưa nhắn bot / ID sai) · `Unauthorized` (token sai) · chữ `{{ }}` nguyên văn (Fixed)
- ⚠ Giờ trong tin bị cũ → bạn chỉ bấm **Execute step**; dùng **Execute workflow**
- Tin có dòng "sent automatically with n8n" (có thể tắt trong Options)
- 💬 *"Token cho biết **bot nào gửi**; Chat ID cho biết **gửi cho ai**."*

**DISCORD**

| Phút | Bước | 🖥 Làm gì | ✅ |
|---|---|---|---|
| 4 | D | Discord → **Server Settings → Integrations → Webhooks → New Webhook** → chọn kênh → **Copy Webhook URL** | URL trong clipboard |
| 4 | E | `+` → **Discord** → gửi tin; **Connection Type: Webhook** (đổi từ Bot Token) → credential dán URL → Message `Thông báo từ n8n: {{ $json.loi_chao }}` → Execute | Tin ở `#general` |

- ⚠ Webhook URL = **bí mật như token**
- ⚠ **BẪY `$json`:** nối Discord **sau Telegram** → `$json.loi_chao` **rỗng** (chỉ ra "Thông báo từ n8n:")
  - Sửa 1: nối **song song từ Edit Fields**
  - Sửa 2: `{{ $('Edit Fields').item.json.loi_chao }}`
  - 💬 *"**`$json` là node ngay trước.** Muốn lấy xa thì gọi tên node."*

**SO SÁNH (2')**

| | Telegram | Discord Webhook |
|---|---|---|
| Cần | Bot + token + Chat ID | Một URL |
| Gửi tới | Người/nhóm cụ thể | Một kênh |
| Nhận trả lời | **Có** | **Không** (một chiều) |
| Độ khó | Trung bình | Dễ nhất |

- 💬 Chốt: *"Dữ liệu đã **ra khỏi n8n** đến app thật. Node cuối luôn là **báo cho ai đó**."*
- Trễ giờ: **cắt Discord**, không cắt Telegram

## DEMO · LỊCH + PUBLISH + GIỚI HẠN LOCAL
⏱ 02:05–02:20

1. **(4')** `+` → trigger **On a schedule** → **Minutes**, mỗi **1** phút → nối vào Edit Fields đầu, xóa trigger tay
   - 💬 *"Đổi trigger, các node sau y nguyên."*
   - Múi giờ: `...` → **Settings** → `Asia/Ho_Chi_Minh` `[xác nhận]`
2. **(4')** **Publish** → chờ 2–3' → chiếu điện thoại: tin tự đến mỗi phút
3. **(2')** Tab **Executions**: danh sách lần chạy tự động, bấm xem dữ liệu từng node
4. **(1')** **TẮT Publish** (Unpublish). ⚠ *"Không tắt = gửi mỗi phút. Dùng thử Cloud chỉ 1.000 lần chạy, ăn hết trong ~17 tiếng."*
5. **(2')** **Giới hạn local:** Publish → xác nhận tin đến → **Ctrl + C** ở PowerShell → chờ 1–2' → **hết tin**
   - 💬 *"n8n tắt thì lịch dừng. Muốn 24/7 cần máy luôn bật: Cloud. Đó là lý do B5–B6 dùng Cloud."*
   - (không đủ giờ: **chỉ nói**)
6. **(2')** `...` → **Export JSON**: 💬 *"Cách nộp bài và sao lưu. File **không chứa token**."*

## SLIDE 20 · Tổng kết
⏱ 02:20–02:30

- **5 điểm nhớ:**
  1. n8n = nối **ứng dụng** bằng luồng (Dify = xây ứng dụng AI)
  2. **Trigger → Transform → Action**; dữ liệu **JSON**, theo **item**
  3. **`$json` = node ngay trước**; muốn xa → gọi tên node
  4. **Credentials** giữ khóa; không chụp token
  5. **Local** học, tắt là dừng · **Cloud** có URL công khai, 24/7 · chạy thật: **Docker/VPS**
- ❓ **Exit ticket (3'):** Trigger là gì? · Vì sao token vào Credentials? · Execute step khác Execute workflow? · Một lý do local không nhận tin từ Messenger?
- **Bài về nhà:**
  1. Làm lại Lab 01 + 02 **một mình**, ghi chỗ kẹt
  2. `01_ThongBao` dùng **On a schedule** 8:00, `Asia/Ho_Chi_Minh`; thử Publish **rồi tắt**
  3. **Export JSON** gửi giảng viên
  4. Tạo **tài khoản Google riêng** cho khóa (B2 mức đầy đủ)
- **Buổi 2:** *"Khách điền **form**, n8n tự chuẩn hóa dữ liệu rồi báo cho các bạn."*
- 💬 **Nhắc lần nữa: đăng ký Cloud sát Buổi 5.**

---

## 🆘 Cứu nhanh

| Sự cố | Xử lý |
|---|---|
| Chưa cài được local | Xem chung màn hình với bạn bên cạnh; hỗ trợ sau giờ; cuối cùng: Cloud dùng thử riêng người đó |
| `ERR_CONNECTION_REFUSED` | n8n **chưa khởi động xong**; chờ "Editor is now accessible"; đừng Ctrl + C |
| `chat not found` | Chưa nhắn bot? Chat ID sai? |
| In nguyên `{{ }}` | Bấm **Expression** |
| "include option is not known" | Kéo nhầm ô → ô đó bấm **Fixed** |
| Tin Discord rỗng | Dùng `$json` sau Telegram → nối từ Edit Fields hoặc gọi tên node |
| Giờ trong tin cũ | Dùng Execute **workflow** |
| Lỡ lộ token | Telegram `/revoke`; Discord xóa webhook, tạo lại |

## ❓ Học viên hay hỏi

- **Miễn phí không?** Tự cài dùng nội bộ: phần mềm 0. Cloud từ 20€/tháng (theo năm), thử 14 ngày. Tự cài vẫn tốn máy chủ + công
- **Vì sao không Cloud ngay?** Dùng thử 14 ngày, khóa 6 tuần → hết hạn giữa chừng
- **Vì sao không local cả khóa?** Không có địa chỉ công khai → Facebook/Telegram không gọi vào được; tắt máy là lịch dừng
- **Mất workflow?** Dữ liệu ở `.n8n`; **Export JSON** mỗi buổi
- **Khác Dify?** Dify bộ não AI; n8n đường ống nối hệ thống
- **Cần biết code?** B1–2 không; B3 có code nhỏ, giảng viên cho mẫu

## ❗ Chưa kiểm chứng (xác nhận trước khi dạy)

- Màn hình đăng ký **Cloud** + chỗ hiện số ngày dùng thử
- Lịch có theo múi giờ ở Settings workflow không
- Tên tùy chọn tắt chữ ký Telegram · tên node Discord "Send a Message"
- Trang giá **Zapier/Make** hiện nay
- Quy trình cài trên máy học viên sạch · **mọi mốc thời gian** (chạy thử bấm giờ)
