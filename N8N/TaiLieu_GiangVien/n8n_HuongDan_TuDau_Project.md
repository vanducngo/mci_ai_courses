# n8n: Hướng dẫn từ đầu, làm project "Lá Nhỏ Store" (gắn theo từng buổi)

> **Dành cho:** giảng viên tự làm trước khi đứng lớp. Đi cùng `n8n_DuAn_LaNhoStore.md` (thiết kế) và bộ dữ liệu trong `N8N/DuAn_CuaHang/DuLieu/`.
> **Cách đọc nhãn:** mỗi mục có nhãn **[BUỔI x · Slide y]**: nội dung này dạy ở buổi nào và ứng với trang slide nào (trang in ở góc slide).
> **Độ tin cậy:** phần Buổi 1 **đã làm thật trên bản local 2.48.7** (21–23/11/2026). Phần đăng ký Cloud và Buổi 2–6 là **hướng dẫn dự kiến, chưa thử**, có ghi rõ ở từng chỗ. Giao diện n8n đổi liên tục: **tin màn hình của bạn**.
> **Giá, gói:** lấy từ trang chính thức n8n.io/pricing ngày 23/11/2026, **luôn kiểm tra lại trước khi nói với học viên**.

---

# PHẦN 0. Giới thiệu n8n

## 0.1. n8n là gì **[BUỔI 1 · Slide 4–7]**

n8n (đọc "n-eight-n", từ *nodemation* = node + automation) là nền tảng tự động hóa: **kéo thả các khối (node) nối thành một luồng (workflow)**, dữ liệu chảy từ khối này sang khối kia.

Hình ảnh để giảng: **dây chuyền nhà máy**. Nguyên liệu (dữ liệu) vào từ cổng (trigger), đi qua các máy (node), ra thành phẩm (gửi tin, ghi sổ). n8n là người **dựng dây chuyền**.

| Khái niệm | Nghĩa | Ví dụ ở Lá Nhỏ Store |
|---|---|---|
| **Workflow** | Một luồng hoàn chỉnh | "Khách điền form → lưu → báo Telegram" |
| **Node** | Một khối làm một việc | Telegram, Edit Fields, IF, Code |
| **Trigger** | Node đầu, quyết định **khi nào chạy** | Bấm tay, theo lịch, form, webhook |
| **Execution** | Một lần chạy, có lưu dữ liệu từng node | Lần chạy 9:00 sáng nay |
| **Item / JSON** | Dữ liệu chảy theo danh sách item; mỗi item là một JSON | 1 đơn hàng = 1 item |

## 0.2. Khác Zapier, Make, Dify **[BUỔI 1 · Slide 5, 6]**

| | n8n | Zapier | Make |
|---|---|---|---|
| Mô hình | Fair-code, tự cài được | SaaS đóng | SaaS đóng |
| Tính tiền (Cloud) | Theo **lần chạy cả workflow** | Theo từng task | Theo từng operation |
| Viết code | JavaScript, Python trong node | Hạn chế | Hạn chế |

**Dify** làm "bộ não" (chatbot, RAG). **n8n** làm "đường ống" (kết nối, webhook, lịch). Câu chốt: *"Dify mạnh truy xuất dữ liệu, n8n mạnh kết nối hệ thống."*

**Nói thật khi giảng (hiệu chỉnh slide 5–6):** "Fair-code" **không phải** mã nguồn mở theo OSI. "0 đồng khi self-host" chỉ đúng với **phí phần mềm**; vẫn tốn máy chủ và công quản trị.

---

# PHẦN 1. Chi phí và gói dịch vụ (subscription)

## 1.1. Các lựa chọn **[BUỔI 1 · Slide 9]**

| Cách dùng | Chi phí | Ghi chú |
|---|---|---|
| **n8n Cloud (dùng thử)** | Miễn phí, không cần thẻ | Giới hạn bên dưới; **thời hạn xem mục 1.3** |
| **n8n Cloud (trả phí)** | Từ 20€/tháng (trả theo năm) | Bảng 1.2 |
| **Self-host bản Community** | Phần mềm miễn phí | Tốn VPS, quản trị, bảo mật, sao lưu. Trang giá không ghi giá cho Community |
| **Local `npx n8n`** | Miễn phí | Chỉ để thử (xem Phần 5, mục 5.4) |

## 1.2. Gói n8n Cloud (trang n8n.io/pricing, 23/11/2026)

Giá hiển thị là **tính theo năm** (có nút chuyển "Monthly / Annually, tiết kiệm 17%"; trang không hiện giá khi trả theo tháng). Tiền tệ: euro.

| Gói | Giá (trả theo năm) | Lần chạy/tháng | Lưu lịch sử chạy | Thời gian tối đa mỗi lần chạy | Dự án chia sẻ |
|---|---|---|---|---|---|
| **Starter** | 20€/tháng | 2.500 | 7 ngày | 5 phút | 1 |
| **Pro** | 50€/tháng | 10.000 | 30 ngày | 40 phút | 3 |
| **Business** | 667€/tháng | 40.000 | (không nêu) | (không nêu) | 6 |
| **Enterprise** | Liên hệ | Tùy chọn | Không giới hạn | 40 phút | Không giới hạn |

Điểm cần nhớ:
- Trang ghi **"Business: chỉ dành cho self-host"** (Cloud do n8n lưu trữ đang ở danh sách chờ).
- Mọi gói đều ghi: **không giới hạn người dùng, không giới hạn workflow, đủ mọi tích hợp**.
- Hết hạn mức lần chạy trong tháng, các lần chạy sau **báo lỗi ngay** (không xếp hàng); hạn mức làm mới vào đầu tháng dương lịch (theo trang hỗ trợ của n8n).
- Một workflow xử lý 50 đơn qua 10 node vẫn tính **1 lần chạy**. Đó là chỗ n8n rẻ hơn Zapier/Make.

## 1.3. Bản dùng thử Cloud: giới hạn và rủi ro cho lớp **[BUỔI 1 · Slide 11]**

Theo trang giá, bản dùng thử Cloud:

| Giới hạn | Giá trị |
|---|---|
| Thẻ tín dụng | **Không cần** |
| Số lần chạy | **1.000** |
| Chạy đồng thời | 5 |
| Thời gian tối đa mỗi lần chạy | **180 giây** |
| Dự án nhóm | 1 |
| Tín dụng Assistant / AI | 800 / 100 (hết khi hết dùng thử) |
| Lịch sử workflow | 5 ngày |

**Thời hạn dùng thử: 14 ngày, không cần thẻ.** Nguồn: dòng "Free 14-day trial, no credit card required" trên trang đăng ký Cloud, giảng viên đọc được ngày 23/11/2026 (trang bảng giá không ghi số ngày). Số ngày còn lại hiện sau khi đăng ký, vẫn nên xác nhận ở đó.

**Hệ quả cho khóa 6 buổi, mỗi tuần 1 buổi (6 tuần = 35 ngày từ Buổi 1 đến Buổi 6):** một tài khoản dùng thử chỉ bao được khoảng 2 buổi liên tiếp. Dùng Cloud xuyên suốt thì **hết hạn giữa khóa**. Cách xử lý:

| Cách | Làm gì |
|---|---|
| **Đăng ký sát ngày** | Học viên đăng ký ngay trước Buổi 1; nếu dùng thử ngắn, đăng ký lại khi gần hết (hỏi chính sách trước, đừng tạo hàng loạt tài khoản) |
| **Chuyển sang local** | Dùng `npx n8n` cho các buổi không cần webhook ngoài (B1–B4, B6) |
| **Export / Import JSON** | Luôn export workflow cuối mỗi buổi để chuyển giữa các môi trường (credential không đi theo, phải tạo lại) |
| **Trả phí** | Starter 20€/tháng nhưng **trả theo năm** (khoảng 240€ tính từ giá hiển thị). Không hợp cho khóa ngắn |

**Bạn nên làm trước:** đăng ký thử một tài khoản Cloud của bạn, **ghi lại số ngày dùng thử hiển thị** rồi quyết định.

## 1.4. Cloud hay local cho lớp này **[BUỔI 1 · Slide 9–10]**

| Tiêu chí | Cloud | Local (`npx n8n`) |
|---|---|---|
| Bắt đầu | Đăng ký là dùng | Cài Node.js, chạy lệnh, **chờ khởi động 3–5 phút** sau khi bật máy |
| URL webhook công khai | **Có sẵn** | Không; cần tunnel |
| Chạy 24/7 | Có | Tắt máy là ngừng (đã kiểm chứng: lịch ngừng khi n8n tắt) |
| OAuth Google | Thường có nút đăng nhập (chưa kiểm chứng) | Phải tự tạo OAuth client trên Google Cloud |
| Đồng nhất cho 30 học viên | Chỉ cần trình duyệt | Mỗi máy một phiên bản Node, tường lửa |
| Chia sẻ workflow/vai trò | Có (gói trả phí) | Không (bản Community) |
| Chi phí | Dùng thử miễn phí, có hạn | Miễn phí |

**Kết luận dùng trên lớp (cập nhật 23/11/2026):** vì dùng thử chỉ 14 ngày và học viên chưa chắc trả tiền, dùng **mô hình lai**:

| Buổi | Nền tảng | Lý do |
|---|---|---|
| B1–B4 | **Local** (`npx n8n`) | Không cần webhook từ ngoài vào. Telegram/Discord gửi ra và gọi AI đều chạy từ local |
| B5–B6 | **Cloud dùng thử**, học viên đăng ký **ngay trước Buổi 5** | Cần URL công khai; 14 ngày bao được B5 (ngày 0) và B6 (ngày 7) |
| B5 (phần chưa cần URL công khai) | Local, `curl` tới `localhost` | Dạy khái niệm webhook không cần tunnel |

Chi phí của local: mỗi máy phải có **Node.js 24 trở lên**, và n8n **khởi động chậm** (bản của giảng viên mất khoảng 4 phút). Hai điều này cần thử và chuẩn bị trước khi hứa với học viên.

---

# PHẦN 2. Đăng ký n8n Cloud **[BUỔI 1 · Slide 11]** (chưa thử, làm lần đầu hãy chụp ảnh từng bước)

Các bước dự kiến (theo slide 11: Đăng ký tài khoản → chọn tên miền → vào workspace):

1. Vào **n8n.io**, chọn **Start free trial** (hoặc nút tương tự).
2. Nhập email, tên, mật khẩu. **Dùng email riêng cho khóa học**, không dùng email công ty.
3. Xác nhận email nếu được yêu cầu.
4. Chọn **tên instance** (URL riêng, dạng `tên-của-bạn.app.n8n.cloud`).
5. Trả lời vài câu khảo sát (có thể bỏ qua).
6. Vào workspace (màn hình **Overview**).
7. **Ghi lại:** số ngày dùng thử còn lại, số lần chạy còn lại (thường hiện ở một vùng thông báo). Đây là câu trả lời cho mục 1.3.

Việc cần làm ngay sau đăng ký: mở **Settings**, xem vai trò **Owner**, và xem có tính năng nào khác bản local không.

---

# PHẦN 3. Tour giao diện **[BUỔI 1 · Slide 13]**

Đã thấy trên bản local 2.48.7. Bản Cloud nhiều khả năng giống; kiểm tra khi đăng ký.

| Vùng | Nội dung |
|---|---|
| **Thanh bên trái** | New chat (trợ lý AI), **Overview** (danh sách workflow), Templates, Insights, Help, Settings |
| **Overview** | Trang chủ. Khi chưa có gì: "Build an agent" hoặc "**Build a workflow**" |
| **Canvas** | Vùng kéo thả node. Trên cùng: tên workflow, tab **Editor / Executions / Evaluations**, nút **Publish** |
| **Cửa sổ node** (bấm đúp) | **INPUT** (trái) · **Parameters** (giữa) · **OUTPUT** (phải) |
| **Menu `...`** của workflow | Rename, Duplicate, **Export JSON**, Import, Version history, **Settings** (múi giờ, Error Workflow), Archive |

**Hiệu chỉnh slide:** slide 13 nói thanh điều hướng có Workflows, Executions. Trên 2.48.7, **Executions là tab trong từng workflow**.

**"Build an agent" (nút mới, đang Preview):** agent độc lập, **ngoài phạm vi khóa**. Khóa dạy workflow và node AI Agent trong workflow (Buổi 4–5).

## 3.1. Ba chế độ xem dữ liệu (Schema / Table / JSON) **[BUỔI 1 · Slide 17–18]**

Cùng một dữ liệu, ba cách nhìn. Dạy theo thứ tự quen → lạ: **Schema → Table (giống Excel) → JSON** (cách máy lưu thật). Kéo thả trường làm tiện nhất ở Schema.

---

# PHẦN 4. Credentials (kho khóa) **[BUỔI 1 · Slide 15]**

- Credential là **kho khóa chung**; khóa **không nằm trong workflow**.
- Tạo một lần, nhiều workflow dùng; đổi khóa một chỗ.
- Export JSON **không chứa giá trị khóa**.
- Quy tắc: không dán token vào ô thường, không chụp ảnh có token/URL webhook; lỡ lộ thì **đổi ngay** (Telegram: `/revoke` với BotFather; Discord: xóa webhook rồi tạo lại).
- **Đặt tên rõ:** `Telegram_LaNho`, `Discord_LaNho`.

**Phân quyền Owner/Admin/Member (slide 14):** chia sẻ dự án và vai trò đầy đủ ở bản trả phí. Nói bằng sơ đồ, không thao tác.

---

# PHẦN 5. BUỔI 1: workflow `01_ThongBao` (đã làm thật)

## 5.0. Chuẩn bị máy học viên (làm TRƯỚC Buổi 1, khoảng 2–3 ngày) **[BUỔI 1 · Slide 10]**

**Mục tiêu:** mỗi học viên chạy được n8n local (Buổi 1–4) với **cùng một phiên bản Node**, không đụng Node cũ trên máy. Gửi hướng dẫn này trước buổi học vì cài đặt và khởi động mất nhiều phút.

**Vì sao dùng fnm:** máy học viên có thể đã có Node phiên bản khác. fnm cài nhiều phiên bản song song và ghim bản chung cho cả lớp. (Trên máy giảng viên đã thấy v24.22.3 và v26.13.1 cùng tồn tại: "cài bản mới nhất" dễ ra bản khác nhau giữa các máy.)

**Theo tài liệu chính thức của n8n** (docs.n8n.io/hosting/installation/npm, đọc ngày 24/11/2026):
- Node.js phải **từ 20.19 đến 24.x**. **Node 26 không nằm trong khoảng này.** Máy giảng viên có cả v24.22.3 và v26.13.1, nên phải ghim Node 24, không cài "bản mới nhất".
- Cài và chạy chính thức: `npm install n8n -g`, rồi `n8n` hoặc `n8n start`. `npx n8n` chỉ để "thử mà không cần cài".
- Ghim phiên bản: `npm install -g n8n@<số phiên bản>`.
- **Cài bằng npm bị đánh dấu deprecated từ n8n 3.0.** Khóa này dùng npm cho bản local; khi n8n 3.0 ra, cần kiểm tra lại (hướng thay thế là Docker).
- **n8n Assistant không dùng được khi cài bằng npm.** Nút "Ask n8n Assistant" và trang `/assistant` trên bản local sẽ không hoạt động; đừng đưa vào bài giảng.
- Tunnel: trang chính thức chỉ nhắc tunnel cho môi trường phát triển và cần Docker. **Đừng dựa vào `npx n8n --tunnel`** cho lớp học.

**Yêu cầu:** Windows 10/11, trình duyệt Chrome, mạng ổn định, còn **ít nhất 3 GB trống** (n8n tải về khoảng **2 GB** ở lần chạy đầu; đo trên máy giảng viên: thư mục cache 2.012 MB). Lần chạy đầu có thể mất **vài chục phút** tùy mạng, nên học viên phải làm **trước buổi học**. n8n chiếm khoảng 270 MB RAM (đo trên máy giảng viên). Hướng dẫn dưới đây chỉ soạn cho **Windows PowerShell**; macOS/Linux chưa soạn.

| Bước | Làm | Kiểm tra |
|---|---|---|
| 1 | Mở **PowerShell** (Start, gõ "PowerShell") | Cửa sổ xanh/đen hiện ra |
| 2 | Gõ `winget --version` | Hiện số phiên bản. Nếu báo không nhận ra: xem bảng lỗi |
| 3 | `winget install Schniz.fnm` | Cài xong, không báo lỗi |
| 4 | **Đóng hẳn PowerShell, mở lại** (để nhận fnm) | |
| 5 | `fnm install 24.22.3` | Tải và cài, mất vài phút |
| 6 | `fnm exec --using=24 cmd /c "node -v"` | In `v24.22.3` |
| 7 | `fnm exec --using=24 cmd /c "npx -y n8n@2.48.7"` | **Lần đầu:** npm tải khoảng 2 GB và in rất nhiều dòng `npm warn ERESOLVE` (bình thường, không phải lỗi). Sau đó chờ **3–5 phút** đến khi thấy "Editor is now accessible via: http://localhost:5678" |
| 8 | Mở Chrome vào `http://localhost:5678`, tạo **owner account** (email, tên, mật khẩu 8+ ký tự có số và chữ hoa) | Thấy màn hình Overview |
| 9 | Dừng n8n: **Ctrl + C** trong PowerShell. Lần sau chạy lại bước 7 | |

Ghi chú:
- **Luôn ghi số phiên bản** (`n8n@2.48.7`): chạy `npx n8n` không ghi số thì npx tự lấy bản mới nhất, mỗi lần n8n ra bản mới là hỏi tải lại (đã gặp: 2.48.7 → 2.48.8), và máy học viên sẽ lệch phiên bản nhau. **npx lưu cache theo đúng chuỗi gõ**: `npx n8n` và `npx n8n@2.48.7` là hai bản cache riêng (mỗi bản khoảng 2 GB), nên chọn một cách và gõ giống nhau mọi lần.
- Cờ `-y` trả lời sẵn câu "Ok to proceed? (y)". Thiếu nó, lệnh chạy lồng trong `fnm exec ... cmd /c` bị `npm error canceled`.
- Bắt buộc có `cmd /c` trong lệnh ở bước 6, 7. Gọi thẳng `npm` hoặc `npx` qua `fnm exec` báo "program not found" (đã kiểm chứng với npm; `npx n8n` chạy tới khi lên chưa thử trên máy sạch).
- **Không cần gỡ Node cũ** nếu máy đã có.
- Dữ liệu n8n (tài khoản, workflow) lưu ở `C:\Users\<tên>\.n8n`. Xóa thư mục là mất.
- Khi n8n đang chạy, **đừng đóng cửa sổ PowerShell** và đừng nhấn Ctrl + C lúc đang khởi động.
- Tùy chọn nâng cao (bỏ gõ dài mỗi lần): đưa dòng `fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression` vào file profile (`$PROFILE`), rồi chạy `fnm default 24`. Máy bị chặn chạy script cần thêm `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

**Bảng lỗi hay gặp**

| Hiện tượng | Nguyên nhân | Cách xử lý |
|---|---|---|
| `winget` không nhận ra | Máy cũ chưa có App Installer | Cài "App Installer" từ Microsoft Store, hoặc cài fnm theo trang chính thức của fnm |
| `fnm` không nhận ra sau khi cài | Chưa mở PowerShell mới | Đóng hẳn PowerShell, mở lại |
| `program not found` khi chạy npm/npx | Thiếu `cmd /c` | Dùng đúng cú pháp ở bước 6, 7 |
| `ERR_CONNECTION_REFUSED` trên trình duyệt | n8n **chưa khởi động xong** (đã gặp trên máy giảng viên: mất khoảng 4 phút) | Chờ, nhìn PowerShell xem đã hiện dòng "Editor is now accessible" chưa. Đừng Ctrl + C giữa chừng |
| "port 5679 is already in use" hoặc cổng 5678 bận | Đã có một n8n khác đang chạy | Tắt bản đang chạy (Ctrl + C ở cửa sổ đó) hoặc khởi động lại máy |
| Cài fnm hoặc Node rất chậm | Mạng | Chờ; chạy lại lệnh nếu bị ngắt |

**Học viên cần gửi trước buổi học:** ảnh chụp trình duyệt tại `http://localhost:5678` đã thấy màn hình Overview. Ai chưa làm được thì tạo danh sách để xử lý riêng đầu buổi, hoặc dùng phương án dự phòng (Cloud dùng thử) cho riêng người đó.

**Chưa kiểm chứng:** chạy trọn vẹn quy trình trên một máy Windows sạch; máy học viên có `winget` không; hộp thoại tường lửa Windows khi n8n mở cổng lần đầu.

---

## 5.1. Chuẩn bị tài khoản

| Tài khoản | Việc |
|---|---|
| Telegram | Tìm **@BotFather** → `/newbot` → đặt tên, username kết thúc bằng `bot` → nhận token. **Nhắn một tin bất kỳ cho bot** (bắt buộc) |
| Chat ID | Nhắn **@userinfobot** `/start` → lấy dãy số `Id` |
| Discord | Có server riêng → Server Settings → **Integrations → Webhooks → New Webhook** → chọn kênh → Copy Webhook URL |

Lưu ý: tạo **bot mới** cho n8n (một bot chỉ có một webhook; đừng dùng bot đang gắn Dify).

## 5.2. Lab 01: Hello World **[BUỔI 1 · Slide 18]**

1. **Overview → Build a workflow**. Menu `...` → Rename → `01_ThongBao`.
2. **Add first step** → **Trigger manually**. (Node tên "When clicking 'Execute workflow'".)
3. Bấm `+` → **Edit Fields (Set)** (nằm trong nhóm Data transformation). Mode: **Manual Mapping**.
4. **Add Field** `loi_chao` (String) = `Xin chào Lá Nhỏ Store!` (chế độ Fixed).
5. **Add Field** `gio` (String), giá trị Expression: `{{ $now.toFormat('HH:mm dd/MM/yyyy') }}`. Ô chuyển chữ xanh và hiện xem trước.
6. **Execute step**. Xem OUTPUT ở Schema, Table, JSON.
7. Đóng node, bấm **Execute workflow**: hai node có viền xanh, `1 item` trên đường nối.

Điểm dạy: (a) trigger tạo 1 item; (b) INPUT/OUTPUT; (c) JSON là ngôn ngữ chung; (d) **Include Other Input Fields** (bật thì giữ trường cũ, tắt thì chỉ còn trường mới; mục Input Fields to Include có All/Selected).

Lỗi đã gặp và cách xử lý:

| Lỗi | Nguyên nhân | Sửa |
|---|---|---|
| In nguyên chuỗi `{{ ... }}` | Ô ở chế độ **Fixed** | Chuyển sang **Expression** |
| "The include option '...' is not known" | Kéo trường vào **nhầm ô** (ô Input Fields to Include thành `fx`) | Rê chuột lên ô, bấm **Fixed**, chọn lại All |
| Tin chứa giờ cũ | **Execute step** chỉ chạy một node, dùng dữ liệu đã có | Dùng **Execute workflow** |

## 5.3. Lab 02: Telegram và Discord **[BUỔI 1 · Slide 19]**

**Telegram**
1. Sau Edit Fields, `+` → **Telegram → Send a text message**.
2. Credential: **Create new** → dán token vào **Access Token** → Save.
3. **Chat ID**: dãy số lấy ở mục 5.1.
4. **Text** (Expression): `{{ $json.loi_chao }} ({{ $json.gio }})`.
5. Execute step. Tin về điện thoại, có dòng "sent automatically with n8n" (có thể tắt trong Options; tên tùy chọn chưa kiểm chứng).

**Discord**
1. `+` → **Discord → Send a Message**.
2. **Connection Type: Webhook** (mặc định có thể là *Bot Token*, đổi lại).
3. Credential: dán Webhook URL.
4. **Message**: `Thông báo từ n8n: {{ $json.loi_chao }}`.

**Cạm bẫy `$json`:** `$json` là dữ liệu của node **ngay trước**. Nối Discord sau Telegram thì `$json.loi_chao` rỗng. Hai cách sửa: (1) nối song song từ Edit Fields; (2) dùng `{{ $('Edit Fields').item.json.loi_chao }}`.

So sánh hai kênh: Telegram cần bot + token + Chat ID, nhận được trả lời; Discord Webhook chỉ cần một URL, một chiều.

## 5.4. Bài về nhà: lời chào hằng ngày bằng lịch **[BUỔI 1 · Slide 20]**

1. Thay Manual bằng **On a schedule** (đặt mỗi phút để thử; khi dạy thật: mỗi ngày 8:00).
2. Menu `...` → **Settings** → múi giờ **Asia/Ho_Chi_Minh** (chưa kiểm chứng lịch có dùng múi giờ này).
3. **Publish**. Tin đến mỗi phút (đã kiểm chứng).
4. **Tắt Publish ngay** để khỏi spam.

Bằng chứng giới hạn local: khi n8n tắt, lịch **không chạy** (khoảng trống 00:55 → 02:58 trong Telegram).

## 5.5. Chạy n8n local **[BUỔI 1 · Slide 10]**

```powershell
fnm env --use-on-cd | Out-String | Invoke-Expression   # kích hoạt fnm trong terminal
fnm use 24                                              # n8n 2.x yêu cầu Node >= 24
npx n8n                                                 # chờ 3-5 phút, thấy "Editor is now accessible"
```

Mở `http://localhost:5678`. Dữ liệu lưu ở `C:\Users\<tên>\.n8n`. **Đừng nhấn Ctrl + C trong lúc chờ khởi động.** Bật n8n trước giờ học khoảng 10 phút.

---

# PHẦN 6. BUỔI 2: workflow `02_DangKy` (chưa thử)

## 6.1. Lý thuyết **[BUỔI 2 · Slide 4–9]**
Data mapping (nguồn → đích, đổi tên/định dạng), Edit Fields, CRUD, so sánh Sheets và Airtable.

## 6.2. Mức Lõi (không cần Google): Form → Edit Fields → Telegram **[BUỔI 2 · Slide 14–18]**

1. Workflow mới `02_DangKy`. Trigger: **On form submission**.
2. Form title `Đăng ký nhận ưu đãi Lá Nhỏ Store`. Trường (nhãn **không dấu**): `ho`, `ten` (Text, bắt buộc), `email` (Email), `sdt` (Text), `san_pham` (Dropdown), `ngay_uu_dai` (Date).
3. Bấm **Test URL**, mở form, điền thử; n8n bắt dữ liệu mẫu.
4. **Edit Fields**: `fullName` = `{{ $json.ho + ' ' + $json.ten }}`; `phone` = `{{ String($json.sdt).replace(/\s/g,'') }}`; `createdAt` = `{{ $now.toISO() }}`.
5. **Telegram** báo "Có khách mới: {{ $json.fullName }}".
6. Thử cố ý: nhãn có dấu (`$json['Họ']`) để thấy lỗi.

**Mức Đầy đủ (OAuth Google, Airtable):** nối thêm Google Sheets (Append Row), Airtable (Create), Gmail (Send) theo cẩm nang D2.5–D2.7. Chuẩn bị OAuth **trước buổi học** (Test users). **Slide 15 ghi "Google Form" nhưng n8n không có trigger riêng cho Google Forms**; dùng Form Trigger.

Lỗi cần cho gặp: trường trống, sai kiểu, token hết hạn **[Slide 19]**.

---

# PHẦN 7. BUỔI 3: workflow `03_DonHang` (chưa thử, buổi chặt nhất)

## 7.1. Lý thuyết **[BUỔI 3 · Slide 4–15]**
Item vs mảng, Split Out/Aggregate/Summarize (slide gọi "Item Lists", **node này đã tách**), IF vs Switch, Code node (2 chế độ), Loop Over Items.

## 7.2. Lab: 50 đơn hàng **[BUỔI 3 · Slide 16–18]**

1. Workflow mới `03_DonHang`. Trigger: **Trigger manually**.
2. Đưa dữ liệu vào: dán nội dung `don_hang_50.json` vào **Edit Fields (chế độ JSON)** hoặc node **Code**. (Cloud không đọc được file trên máy bạn.)
3. Node **Code**, chế độ **Run Once for Each Item**:
   ```javascript
   const o = $input.item.json;
   const total = Number(o.tongTien);
   if (!Number.isFinite(total)) {
     return { json: { ...o, loi: 'tongTien khong hop le' } };
   }
   return { json: { ...o, shippingFee: total > 5000000 ? 0 : 30000, commission: total * 0.05, isVip: total >= 10000000 } };
   ```
   (Chú ý `return { json: ... }`; xem mục H cẩm nang. Dòng `"3.450.000"` thành `NaN`, đi nhánh lỗi: học viên nên tự nhận ra.)
4. **Switch** (Phan_Loai): VIP (`isVip` đúng) → Telegram quản lý; Thường → Discord; Chờ chuyển khoản (`trangThai` = "Chờ chuyển khoản") → Telegram kế toán; **Fallback** → dòng lỗi.
5. **Số neo:** tổng hoa hồng phải bằng số trong `so_neo_don_hang_CHI_GIANG_VIEN.txt` (13.949.000 trên dòng hợp lệ).
6. Thêm **Summarize** (tổng theo `nhanVien`) và **Loop Over Items + Wait** khi gửi nhiều tin **[Slide 15]**.

Lỗi cần cho gặp: so sánh chuỗi và số, thiếu giá trị (undefined/NaN), vòng lặp quên điều kiện thoát **[Slide 19]**.

---

# PHẦN 8. BUỔI 4: workflow `04_KhieuNai` (chưa thử)

## 8.1. Lý thuyết **[BUỔI 4 · Slide 4–15]**
HTTP Request vs node AI (3 mắt xích: Model, Memory, Tools), khóa API, prompt, ép JSON, tiền xử lý, timeout/retry/rate limit. **Slide 8 (GPT-4o, Claude 3.5, con số token) đã cũ; không đọc con số.**

## 8.2. Lab **[BUỔI 4 · Slide 17–19]**

1. Lấy khóa **Gemini** ở Google AI Studio (miễn phí có hạn mức). Tạo credential `Gemini_LaNho`.
2. Dữ liệu: dán `khieu_nai_10.json`; node **Code** làm sạch: bỏ thẻ HTML, bỏ chữ ký và phần trích dẫn, **che số thẻ** (regex), cắt độ dài.
3. Node AI (tên node trên bản này chưa kiểm chứng: Basic LLM Chain hoặc AI Agent), model Gemini, system message: "Bạn là trợ lý CSKH, chỉ trả về JSON `{sentiment, urgencyScore (1-10), issueCategory, summary}`".
4. **IF** `urgencyScore >= 8` → Telegram báo khẩn; còn lại → lưu.
5. So kết quả với bảng đáp án trong `n8n_DuAn_LaNhoStore.md` mục 3.

Cho gặp: không làm sạch (tốn token), AI trả JSON kèm chữ thừa, rate limit 429 khi chạy 10 email liên tiếp (dùng Retry On Fail, Wait).

**Lưu ý giới hạn:** bản dùng thử Cloud có thời gian tối đa 180 giây mỗi lần chạy **[Slide 15 nói 60–120s]**.

---

# PHẦN 9. BUỔI 5: workflow `05_Chatbot` (chưa thử)

## 9.1. Lý thuyết **[BUỔI 5 · Slide 4–14]**
Polling vs Webhook, Test vs Production URL, 3 lớp phòng vệ (Header Auth, HMAC, IP), sessionId, đối chiếu Zalo/Messenger/Slack. **Slide 14 dùng một payload cho Zalo và Messenger; thực tế hai cấu trúc khác nhau.**

## 9.2. Lab **[BUỔI 5 · Slide 16–17]**

1. Workflow mới `05_Chatbot`. Trigger: **On webhook call**, method POST, đường dẫn `chat`.
2. **Test URL:** bấm Listen, gửi thử bằng `curl` tới URL test (trên local dùng `localhost`; Cloud dùng URL instance).
3. **Filter** (hoặc IF): bỏ tin do bot gửi (tránh vòng lặp tự nghe).
4. **AI Agent** (hoặc Basic LLM Chain): system message của Lá Nhỏ Store; Chat Model Gemini; Memory theo `sessionId`.
5. Trả lời bằng **Respond to Webhook** hoặc gửi Telegram.
6. **Publish**, dùng **Production URL**, thử lại. (Nhắc: đã Publish thì dùng URL production, không dùng URL test.)
7. Demo cầu nối Dify: HTTP Request gọi chatbot Dify Mộc An (xem B.4 cẩm nang), "bot từ khóa trước".

**Giới hạn local:** Telegram/Messenger gọi vào n8n cần **URL HTTPS công khai**; local không có (cần `npx n8n --tunnel` hoặc Cloud). `curl` tới `localhost` thì chạy được.

Cho gặp: dùng Test URL khi đã Publish, echo loop, lộ token trong URL **[Slide 19]**.

---

# PHẦN 10. BUỔI 6: `06_DangBai` và `99_BaoLoi` (chưa thử)

## 10.1. Lý thuyết **[BUỔI 6 · Slide 4–14]**
Vì sao cần xử lý lỗi, Retry On Fail, On Error, Error Trigger, Cron. **Hiệu chỉnh:** slide 8 ghi "Exponential Backoff" tự động, nhưng Retry On Fail chờ **cố định**; slide 7 "Continue On Fail" nay là **On Error**; slide 14 "Activate" nay là **Publish**.

## 10.2. Lab **[BUỔI 6 · Slide 16–17]**

1. **`99_BaoLoi`:** trigger **Error Trigger** (nằm ở "Other ways…" khi chọn trigger) → **Telegram**: "Lỗi workflow {{ $json.workflow.name }}, node {{ $json.lastNodeExecuted }}, xem {{ $json.execution.url }}". (Cấu trúc payload chạy thử để xác nhận, slide 11 có thể lệch.)
2. **`06_DangBai`:** **On a schedule** (hằng ngày 9:00, múi giờ Asia/Ho_Chi_Minh; hoặc cron `0 9 * * *`) → đọc `bai_viet.csv` (dán JSON) lọc `status = Pending` → đăng qua Telegram/Discord (thay Fanpage) → đổi `status = Posted`.
3. Menu `...` của `06_DangBai` → **Settings** → **Error Workflow** = `99_BaoLoi`.
4. Bật **Retry On Fail** trên node gửi tin (số lần, chờ cố định).
5. **Gây lỗi:** đổi token Telegram sai, chạy; quan sát thử lại rồi báo lỗi về `99_BaoLoi`. Sửa lại thì chạy bình thường.
6. **Publish** `06_DangBai`; đặt lịch gần để thử rồi tắt.

Quy tắc bàn giao **[Slide 19]**: đặt tên node rõ, gắn Error Workflow, khóa nằm trong Credentials.

---

# PHẦN 11. Việc làm ngay và những điều chưa kiểm chứng

## Làm ngay (theo thứ tự)

1. Đăng ký Cloud của bạn, **ghi số ngày dùng thử và số lần chạy còn lại** (mục 1.3).
2. Làm lại Buổi 1 trên Cloud (mục 5.2–5.4), **export JSON**.
3. Làm Buổi 2 Mức Lõi (mục 6.2).

## Chưa kiểm chứng

| Điều | Cần làm |
|---|---|
| Thời hạn dùng thử Cloud (số ngày) | Xem trên màn hình sau khi đăng ký |
| Các bước đăng ký Cloud, giao diện Cloud so với local | Chụp lại khi làm |
| Lịch có dùng múi giờ đặt trong Settings của workflow | Thử với giờ cụ thể |
| Tên tùy chọn tắt chữ ký "sent automatically with n8n" của Telegram | Xem Options |
| Data table, Telegram Trigger, Error Workflow, tên node AI trên 2.48.7 | Thử khi làm Buổi 2, 4, 5, 6 |
| Toàn bộ Buổi 2 đến 6 và mọi con số thời gian | Làm thử, bấm giờ |
