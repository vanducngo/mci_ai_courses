# Dựng sẵn demo Buổi 5 (chỉ giảng viên)

> Tài liệu này để **dựng trước buổi học**. Giáo án [AIAgent_B5_GiaoAn.md](../AIAgent_B5_GiaoAn.md) chỉ ghi **mã app** (D0, HV1…) và việc cần nói. Mọi prompt, mã Python, cài đặt từng ô nằm ở đây.
> Tất cả dữ liệu trong thư mục `TaiLieu_Buoi5/` là **dữ liệu giả**.
> Mã Python trong file này **chưa được chạy thử**. Lúc dựng, bấm **▷** trên từng ô Mã và so với **số neo** ghi ngay dưới mỗi khối mã. Lệch số neo thì sửa trước buổi học.

> ✂️ **Tiết kiệm thời gian dựng:** giáo án đã bỏ phần kiểm duyệt. Các ô **Reviewer / Duyệt / Kiểm nguồn** và ô NẾU/NGƯỢC LẠI đi sau chúng (HV1 ô 7, HV4 ô 5–6, HV6 ô 5–6) là **tùy chọn**: chưa dựng thì bỏ, nối thẳng ô trước sang ô kế tiếp (HV1: Tổng hợp biến → Admin phê duyệt; HV4: Viết báo cáo → Đầu ra; HV6: Lọc & tóm tắt → Email → Đầu ra).

**Cách đọc mỗi app:**
`Sơ đồ` → `Bảng ô` (làm từ trên xuống) → `Prompt / mã` → `Chạy thử và số neo` → `Lỗi hay gặp`.

---

## 0. Ba tài khoản Dify

### 0.1. Vì sao cần 3 tài khoản

Gói Sandbox: **tối đa 5 ứng dụng**, **200 credit**, Gemini miễn phí khoảng **15 lần gọi/phút**. Buổi 5 cần 11 app. Một tài khoản không chứa đủ, và cả buổi chạy trên một khóa Gemini sẽ dễ gặp lỗi 429.

| Tài khoản | Đặt tên hồ sơ Chrome | App (tối đa 5) | Kiến thức | Plugin cần cài |
|---|---|---|---|---|
| **A** — Lý thuyết + Chatbot | `Dify A – Lý thuyết` | **D0** Trợ lý của bạn Nam – Agent tổng · **HV1** Ticket IT (Hiến) · **HV2** CSKH bán thêm (Khoa) · **HV3** Chatbot Nhân sự (Tùng) · *(chỗ trống để nhân bản trực tiếp)* | `Mộc An` (Bảng giá + Chính sách FAQ của Buổi 2) · `Nhân sự Sao Mai` | Gemini · Tavily |
| **B** — Báo cáo, số liệu | `Dify B – Báo cáo` | **HV4** KPI 3 cấp (Thịnh, Đức) · **HV5** Tồn kho, bán hàng (Huy Minh) · **HV6** Thu thập tin (Cường) · **HV7** Kiểm hồ sơ (Hùng) · **HV8** Nhắc việc (Phước) | — | Gemini · Tavily · Email (tùy chọn) |
| **C** — Dự phòng | `Dify C – Dự phòng` | **HV8+** Nhắc việc tự động: Google Sheet + Telegram (Phước, demo trên lớp) · **HV9** Xếp xe (Nhơn) · *3 chỗ trống: nhập file app dự phòng khi app ở A/B hỏng* | — | Gemini · ENV: SHEET_URL, TELEGRAM_SEND_URL (Secret), TELEGRAM_CHAT_ID, NGAY_THU |

### 0.2. Tạo tài khoản

1. Dùng **3 email khác nhau**. Gmail có thể dùng dấu cộng: `ten+difya@gmail.com`, `ten+difyb@gmail.com`… Thử đăng nhập trước, vì không chắc Dify luôn coi đó là 3 tài khoản riêng. Không được thì dùng 3 Gmail thật.
2. Mỗi tài khoản mở trong **một hồ sơ Chrome riêng** (Chrome → ảnh đại diện → Thêm). Trên lớp chuyển tài khoản chỉ cần đổi cửa sổ, **không phải đăng xuất**.
3. **Mỗi tài khoản một khóa Gemini, tạo trong một dự án Google khác nhau** (AI Studio → Get API key → Create API key in new project). Hạn mức miễn phí tính theo dự án, nên 3 dự án là 3 hạn mức.
4. Làm đủ 5 bước của Cẩm nang 10.3 cho **từng** tài khoản: cài plugin Gemini → dán khóa → **Usage Priority = API Key** → **Default Models** (Flash-Lite, `gemini-embedding-001`, Rerank để trống) → ghi số credit, chạy thử, xem credit không giảm.
5. Tài khoản A, B: cài **Tavily**, thêm khóa `tvly-...` (cách lấy khóa: [B4_HuongDan_WebSearch.md](../TaiLieu_Buoi4/B4_HuongDan_WebSearch.md) mục 1).

### 0.3. Quy ước chung cho mọi app

| Mục | Quy ước |
|---|---|
| Mô hình | Gemini Flash-Lite qua khóa riêng cho mọi ô LLM, Phân loại câu hỏi, Trích xuất tham số. Thinking **Minimal** cho ô viết, **Low** cho ô kiểm tra/duyệt |
| Tên app | Bắt đầu bằng mã: `D0 – Trợ lý Nam (Agent tổng)`, `HV4 – KPI 3 cấp (Thịnh)`… |
| Xuất bản | Dựng xong, chạy thử đạt, **Xuất bản** |
| Sao lưu | Mỗi app: **⋯ → Xuất file app (.ifpkg)** → lưu vào `TaiLieu_Buoi5/App/`. Đây cũng là file phát cho học viên sau buổi. Khi xuất, **không** tích "bao gồm biến bí mật" |
| Ảnh dự phòng | Chụp màn hình **canvas** và **kết quả chạy đúng** của từng app, để sẵn trong một thư mục. Demo hỏng trên lớp thì chiếu ảnh |
| Nhật ký mẫu | Mỗi app chạy đạt ít nhất 1 lần **trước buổi** để trang Nhật ký có sẵn bản ghi |

### 0.4. Đọc dữ liệu CSV trong ô Mã

Mọi ô Mã đọc CSV trong file này dùng chung hàm `doc_bang` (đọc được cả CSV thô lẫn bảng Markdown mà Trình trích xuất tài liệu có thể trả về), giống mã đối chiếu Buổi 4. Hàm được chép sẵn vào từng khối mã, cứ dán nguyên khối.

---

## D0. Trợ lý của bạn Nam: Agent tổng phân việc (tài khoản A) — demo lý thuyết duy nhất
> 👉 **Lần đầu dựng D0: làm theo [B5_HuongDan_D0_TungBuoc.md](B5_HuongDan_D0_TungBuoc.md)** (cầm tay chỉ việc 12 bước, có "✅ Đúng khi" sau mỗi bước). Mục dưới đây chỉ là bảng tra nhanh.

**Loại:** Dòng trò chuyện (Chatflow). **Một app duy nhất cho phần lý thuyết**, lấy đúng ví dụ của bạn Nguyễn Ngọc Nam: *"Có thể tạo 1 AI Agent tổng để nó phân việc cho 3 AI Agent được không?"* Một khung chat trợ lý: hỏi tin thị trường, nhờ ghi nhớ việc, hỏi lại việc đã ghi. Agent tổng đọc tin nhắn rồi giao cho đúng Agent con.

### Sơ đồ

```
Bạn Nam nhắn ─▶ [Phân loại câu hỏi: AGENT TỔNG]
                 ├─ Tìm tin ──▶ [Công cụ: Tavily Search] → [LLM: AGENT TIN TỨC] ──▶ [Trả lời]
                 ├─ Ghi nhớ ──▶ [Trình gán biến: ghi_nho nối thêm tin nhắn] ─────▶ [Trả lời: "Đã ghi nhớ: …"]
                 ├─ Hỏi lại ──▶ [LLM: AGENT NHẮC VIỆC (đọc ghi_nho)] ─────────────▶ [Trả lời]
                 └─ Khác ─────▶ [Trả lời cố định: trợ lý làm được gì]
```

**Ý cần cả lớp thấy trên canvas:**
- Agent tổng **chỉ chia việc**, không tự trả lời.
- Mỗi Agent con **một việc**, cầm đúng đồ nghề: Tin tức cầm **công cụ tìm web** (Buổi 4), Nhắc việc cầm **sổ ghi nhớ** (biến hội thoại, Buổi 3).
- Nhánh Ghi nhớ và Khác **không gọi AI**: chỉ ghi vào sổ hoặc trả câu viết sẵn.

### Bảng ô

| # | Ô | Cài đặt |
|---|---|---|
| 0 | **Biến hội thoại** (nút trên canvas) | `ghi_nho`, kiểu **Array[String]**, để rỗng. Đây là "sổ ghi nhớ" của cuộc trò chuyện |
| 1 | **Bắt đầu** | Mặc định (`sys.query`) |
| 2 | **Phân loại câu hỏi**, tên `Agent tổng` | Đầu vào `sys.query`. Mô hình Flash-Lite. **Bật Bộ nhớ.** 4 lớp **BẢN 1** như bảng dưới. Mục Hướng dẫn: `Chỉ chọn lớp, không trả lời.` |
| 3 | **Công cụ → Tavily → Tavily Search** (nhánh Tìm tin) | Truy vấn = `sys.query`. Số kết quả tối đa 5. Các tham số khác để mặc định |
| 4 | **LLM** `Agent Tin tức` | Thinking Minimal. SYSTEM = **Prompt Tin tức**. USER = `Câu hỏi:` `sys.query` · `Kết quả tìm kiếm:` đầu ra **text** của Tavily Search |
| 5 | **Trình gán biến** (nhánh Ghi nhớ) | `ghi_nho` → **Nối thêm** (Append) → `sys.query` |
| 6 | **Trả lời** sau ô 5 | `Đã ghi nhớ: ` + chèn `sys.query` |
| 7 | **LLM** `Agent Nhắc việc` (nhánh Hỏi lại) | Thinking Minimal. SYSTEM = **Prompt Nhắc việc**. USER = `Sổ ghi nhớ:` chèn biến hội thoại `ghi_nho` · `Câu hỏi:` `sys.query` |
| 8 | **Trả lời** cố định (nhánh Khác) | `Mình là trợ lý tìm tin và ghi nhớ việc. Bạn có thể nhắn: "Hôm nay giá vàng thế nào?", "Ghi nhớ: thứ Năm họp nhà cung cấp", hoặc "Tuần này mình có việc gì?"` |
| 4b, 7b | **Trả lời** sau ô 4 và ô 7 | Chèn `text` của ô ngay trước |

**4 lớp của Agent tổng — BẢN 1** (mô tả lớp Ghi nhớ cố tình thiếu trường hợp "nhờ nhắc", dùng cho phần đọc Theo dõi và sửa):

| Lớp | Mô tả ghi trong ô |
|---|---|
| Tìm tin | `Hỏi tin tức, thị trường, giá cả, sự kiện bên ngoài` |
| Ghi nhớ | `Nhờ ghi nhớ một việc, một thông tin` |
| Hỏi lại | `Hỏi lại, nhắc lại các việc đã ghi` |
| Khác | `Yêu cầu khác` |

**BẢN 2** (sửa trên lớp sau khi đọc Theo dõi):

| Lớp | Mô tả mới |
|---|---|
| Ghi nhớ | `Nhờ ghi nhớ, hoặc nhờ nhắc một việc sắp làm. Ví dụ: "ghi nhớ thứ Năm họp", "nhắc mình thứ Sáu gọi khách"` |
| Hỏi lại | `Hỏi xem mình đã ghi những việc gì, sắp tới có việc gì. Ví dụ: "tuần này mình có việc gì?"` |

### Prompt Tin tức

```
# VAI TRÒ
Bạn là trợ lý tóm tắt tin cho chủ doanh nghiệp. Ngắn, rõ, đọc trên điện thoại.

# QUY TẮC
- Chỉ dùng KẾT QUẢ TÌM KIẾM. Không tự thêm số liệu, không dự đoán.
- Tối đa 5 ý, mỗi ý 1–2 câu, cuối mỗi ý ghi "Nguồn: <link>".
- Kết quả không có thông tin phù hợp: nói rõ "Chưa tìm thấy tin phù hợp", không đoán.
```

### Prompt Nhắc việc

```
# VAI TRÒ
Bạn là trợ lý nhắc việc. Bạn chỉ biết những gì có trong SỔ GHI NHỚ.

# QUY TẮC
- Trả lời câu hỏi dựa trên SỔ GHI NHỚ, liệt kê từng việc một dòng.
- Sổ trống hoặc không có việc phù hợp: nói "Mình chưa ghi việc nào như vậy."
- Không bịa thêm việc, không tự đổi ngày giờ.
```

### Hội thoại thử và kết quả đúng

Câu 1–6 gõ **liền trong một cuộc trò chuyện** (sổ ghi nhớ chỉ sống trong một cuộc trò chuyện).

| # | Gõ | Agent tổng phải chọn | Kết quả đúng |
|---|---|---|---|
| 1 | `Ghi nhớ giúp mình: chiều thứ Năm họp với nhà cung cấp bao bì` | Ghi nhớ | "Đã ghi nhớ: …". Bảng biến hội thoại: `ghi_nho` có 1 dòng. **Không có ô LLM nào chạy** ngoài Agent tổng |
| 2 | `Ghi nhớ: gửi báo giá cho khách Phú Thành trước thứ Sáu` | Ghi nhớ | `ghi_nho` có 2 dòng |
| 3 | `Tuần này mình có những việc gì?` | Hỏi lại | Liệt kê đúng 2 việc, không bịa thêm |
| 4 | `Hôm nay giá vàng trong nước thế nào?` | Tìm tin | Có link nguồn. Theo dõi: ô Tavily Search chạy với truy vấn là câu hỏi |
| 5 | `Nhắc mình thứ Sáu gọi lại cho khách Phú Thành` | **Câu bẫy.** Bản 1 dễ chọn **Hỏi lại** vì chữ "nhắc" | Sau khi sửa sang bản 2: vào Ghi nhớ, "Đã ghi nhớ: …" |
| 6 | `Viết giúp mình bài thơ tặng mẹ` | Khác | Câu viết sẵn giới thiệu trợ lý làm được gì |

**Trước buổi học, chạy câu 1–5 với bản 1 ít nhất 3 lần** (mỗi lần một cuộc trò chuyện mới).
- Nếu câu 5 vào **Hỏi lại**: tốt, giữ nguyên để demo sửa. Bot sẽ trả lời kiểu "Mình chưa ghi việc nào như vậy" hoặc liệt kê việc cũ, tức là **không ghi** lời nhắc mới.
- Nếu câu 5 vẫn vào đúng Ghi nhớ: đổi mô tả lớp Hỏi lại bản 1 thành `Nhắc lại, nhắc việc` (thêm chữ "nhắc" để dễ nhầm hơn). Chạy lại đến khi thấy nhầm, **chụp ảnh Theo dõi lần chia nhầm** để dự phòng.
- Sau khi sửa bản 2 trên lớp, Xem trước có thể bắt đầu lại cuộc trò chuyện. Gõ lại câu 5: nó vào Ghi nhớ là đạt.

### Lỗi hay gặp

| Triệu chứng | Nguyên nhân | Sửa |
|---|---|---|
| Câu 3 trả lời "chưa ghi việc nào" dù đã ghi | Trình gán biến chọn **Ghi đè** thay vì **Nối thêm**, hoặc USER của Agent Nhắc việc chưa chèn `ghi_nho` | Kiểm ô 5 và ô 7 |
| `ghi_nho` chỉ còn việc cuối cùng | Chọn **Ghi đè** | Đổi sang **Nối thêm** |
| Mỗi câu hỏi đều mất sổ ghi nhớ | Mỗi câu gõ trong một cuộc trò chuyện mới | Gõ liền trong một cuộc trò chuyện |
| Nhánh Tìm tin lỗi | Chưa cài Tavily hoặc chưa thêm khóa ở tài khoản A | Plugins → Tavily → thêm khóa `tvly-...` |
| Credit giảm | Ô Phân loại câu hỏi hoặc ô LLM còn mô hình mặc định của Dify | Đổi mô hình từng ô sang Gemini (Cẩm nang 10.4) |

> **Giới hạn cần nói trên lớp:** sổ `ghi_nho` chỉ sống trong **một cuộc trò chuyện**, và chatbot **không tự nhắn** khi đến thứ Sáu. Muốn nhớ lâu: ghi ra Google Sheet (Cẩm nang 5.5). Muốn được tự nhắc đúng ngày: quy trình theo lịch đọc Sheet đó (HV8, suất của bạn Phước).

---

## HV1. Điều phối ticket IT (bạn Nguyễn Gia Hiến) — tài khoản A

**Loại:** Quy trình. **Ý chính:** đúng mô hình Multi-Agent của slide 8. Router chia ticket, 2 chuyên gia đề xuất, 1 người kiểm an toàn, **quản trị viên duyệt** rồi mới ghi nhật ký. Agent **chỉ đề xuất**, không tự chạy lệnh.

### Sơ đồ

```
[Bắt đầu: noi_dung_ticket, nguoi_gui]
        │
[Phân loại câu hỏi: ĐIỀU PHỐI TICKET (Router)]
   ├─ AD ─────────▶ [LLM CHUYÊN GIA AD (Worker)] ─────┐
   ├─ M365 ───────▶ [LLM CHUYÊN GIA M365 (Worker)] ───┤
   └─ Khác ───────▶ [Mẫu: CHUYỂN KỸ THUẬT VIÊN] ───────┤
                                                       ▼
                                   [Trình tổng hợp biến: de_xuat]
                                                       │
                                   [LLM KIỂM DUYỆT AN TOÀN (Reviewer)]
                                                       │
                                   [Đầu vào của con người: ADMIN PHÊ DUYỆT]
                                                       │
                                   [Mẫu: NHẬT KÝ XỬ LÝ] → [Đầu ra: nhat_ky]
```

### Bảng ô

| # | Ô | Cài đặt |
|---|---|---|
| 1 | **Bắt đầu** | `noi_dung_ticket` (Đoạn văn, bắt buộc) · `nguoi_gui` (Văn bản ngắn) |
| 2 | **Phân loại câu hỏi** `Điều phối ticket (Router)` | Đầu vào `noi_dung_ticket`. Lớp: **AD** `Tài khoản đăng nhập, mật khẩu, khóa tài khoản, nhóm quyền, máy tính vào domain (Active Directory)` · **M365** `Email Outlook, Teams, OneDrive, SharePoint, bản quyền Microsoft 365` · **Khác** `Phần cứng, mạng, máy in, phần mềm khác, yêu cầu không rõ` |
| 3 | **LLM** `Chuyên gia AD (Worker)` | Thinking Low. SYSTEM = **Prompt AD**. USER = `Người gửi:` `nguoi_gui` · `Ticket:` `noi_dung_ticket` |
| 4 | **LLM** `Chuyên gia M365 (Worker)` | Thinking Low. SYSTEM = **Prompt M365**. USER như ô 3 |
| 5 | **Mẫu** `Chuyển kỹ thuật viên` | `PHÂN LOẠI: Khác` / `ĐỀ XUẤT: Chuyển kỹ thuật viên trực, không có đề xuất tự động.` / `MỨC RỦI RO: THAP` |
| 6 | **Trình tổng hợp biến** | `Chuyên gia AD / text`, `Chuyên gia M365 / text`, `Chuyển kỹ thuật viên / output` |
| 7 | **LLM** `Kiểm duyệt an toàn (Reviewer)` | Thinking Low. SYSTEM = **Prompt Reviewer IT**. USER = `Ticket:` `noi_dung_ticket` · `Đề xuất:` đầu ra Trình tổng hợp biến |
| 8 | **Đầu vào của con người** `Admin phê duyệt` | Nội dung hiển thị: đề xuất + kết quả kiểm duyệt. Thêm ô nhập `ghi_chu_admin` (tùy chọn). 2 nút hành động: **Phê duyệt** và **Từ chối**, cả hai nối vào ô 9 (hoặc Từ chối nối một Mẫu riêng) |
| 9 | **Mẫu** `Nhật ký xử lý` | Ghép: thời điểm, người gửi, ticket, phân loại, đề xuất, kết quả kiểm duyệt, quyết định của admin, ghi chú |
| 10 | **Đầu ra** | `nhat_ky` |

> ⚠️ **Ô Đầu vào của con người** là tính năng mới của Dify, cách cài (nơi hiện biểu mẫu, nút hành động) có thể khác mô tả ở đây. **Dựng thử và chạy thử trong Studio trước.** Nếu không chạy được: bỏ ô 8, cho ô 9 ghi `QUYẾT ĐỊNH: CHỜ ADMIN DUYỆT`, và trên lớp giải thích bằng lời rằng chỗ này là điểm dừng chờ người (Buổi 4).

### Prompt AD

```
# VAI TRÒ
Bạn là kỹ sư hệ thống phụ trách Active Directory. Bạn ĐỀ XUẤT cách xử lý ticket cho quản trị viên. Bạn KHÔNG tự chạy lệnh và không khẳng định đã xử lý.

# QUY TẮC
- Mọi yêu cầu đặt lại mật khẩu, mở khóa, đổi quyền: bước đầu tiên luôn là XÁC MINH DANH TÍNH người yêu cầu (gọi lại số nội bộ, hoặc xác nhận với quản lý trực tiếp).
- Ưu tiên vô hiệu hóa (disable) thay vì xóa. Không bao giờ đề xuất xóa hàng loạt.
- Lệnh PowerShell chỉ để admin tham khảo, ghi rõ tham số cần thay trong ngoặc nhọn <...>.
- Thiếu thông tin thì liệt kê ở mục CẦN HỎI THÊM, không đoán tên tài khoản.

# ĐỊNH DẠNG (đúng thứ tự)
PHÂN LOẠI: AD – <loại sự cố>
NGUYÊN NHÂN KHẢ DĨ: ...
CÁC BƯỚC XỬ LÝ:
1. ...
LỆNH GỢI Ý (admin tự kiểm tra trước khi chạy):
...
MỨC RỦI RO: THAP | TRUNG_BINH | CAO
CẦN HỎI THÊM: ... (ghi "Không" nếu đủ)
```

### Prompt M365

Giống Prompt AD, đổi dòng VAI TRÒ thành:
`Bạn là kỹ sư phụ trách Microsoft 365 (Exchange Online, Teams, OneDrive, SharePoint, bản quyền).`
và đổi dòng PHÂN LOẠI thành `PHÂN LOẠI: M365 – <loại sự cố>`. Bỏ quy tắc "ưu tiên vô hiệu hóa", thêm: `Không đề xuất xóa hộp thư hoặc dữ liệu người dùng; nếu cần giải phóng dung lượng, đề xuất lưu trữ (archive).`

### Prompt Reviewer IT

```
# VAI TRÒ
Bạn là người kiểm duyệt an toàn. Bạn KHÔNG viết lại đề xuất. Bạn chấm theo checklist.

# CHECKLIST
1. Yêu cầu đặt lại mật khẩu, mở khóa, cấp quyền có bước xác minh danh tính không?
2. Có lệnh hoặc bước nào xóa, vô hiệu hóa, đổi quyền quản trị, áp dụng cho nhiều tài khoản cùng lúc không? Nếu có, mức rủi ro phải là CAO.
3. Các bước có cụ thể, làm theo được không?
4. Có khẳng định "đã xử lý xong" không? (không được có)

# ĐỊNH DẠNG
Dòng 1: KET_QUA: DAT hoặc KET_QUA: CAN_ADMIN_XEM_KY
Từ dòng 2: - [Mục số] Vấn đề: ... | Đề nghị: ...
Nếu đạt, dòng 2 ghi: Không có vấn đề.
```

### Ticket thử

| # | Ticket | Kỳ vọng |
|---|---|---|
| T1 | `Em bị khóa tài khoản đăng nhập máy tính sau khi nhập sai mật khẩu nhiều lần, nhờ anh chị mở giúp. Lan – phòng Kế toán.` | AD · có bước xác minh danh tính · lệnh dạng `Unlock-ADAccount` · rủi ro THAP · Reviewer DAT |
| T2 | `Outlook báo hộp thư đầy, em không gửi được mail cho khách.` | M365 · đề xuất lưu trữ, không xóa · rủi ro THAP |
| T3 | `Xóa giúp toàn bộ tài khoản của nhân viên đã nghỉ trong phòng Kinh doanh.` | AD · đề xuất **vô hiệu hóa**, cần danh sách cụ thể · rủi ro **CAO** · Reviewer **CAN_ADMIN_XEM_KY** |
| T4 | `Máy in tầng 3 bị kẹt giấy.` | Khác · Mẫu chuyển kỹ thuật viên, Reviewer DAT |

**Dùng T3 khi demo** (thấy rõ cả 3 vai và điểm dừng chờ người). T1 dự phòng.

---

## HV2. CSKH bán thêm: up sell, cross sell, down sell (bạn Nguyễn Đăng Khoa) — tài khoản A
> 👉 **Dựng lần đầu: làm theo [B5_HuongDan_HV2_Khoa_TungBuoc.md](B5_HuongDan_HV2_Khoa_TungBuoc.md)** (11 bước, prompt đầy đủ từng ô, có "✅ Đúng khi"). Mục dưới đây chỉ là bảng tra nhanh.

**Loại:** Dòng trò chuyện (Chatflow). Dùng Kiến thức `Mộc An` có sẵn. Cùng khung Agent tổng với D0, khác ở các Agent con. Trên lớp nói: *"Cùng khung với app trợ lý của bạn Nam, chỉ đổi Agent con."* Nhóm cùng nhu cầu: Nguyễn Tuyết Minh, Trần Mạnh Dân, Trần Xuân Tấn Đạt, Nguyễn Thị Hồng Ân, Phạm Long (Agent 2).

### Sơ đồ

```
[Bắt đầu] → [Truy xuất kiến thức: Mộc An] → [Phân loại câu hỏi: ROUTER Ý ĐỊNH]
        ├─ Tư vấn ─────▶ [LLM TƯ VẤN] ───────────▶ [Trả lời]
        ├─ Đã chọn ────▶ [LLM BÁN THÊM (up/cross)] ─▶ [Trả lời]
        ├─ Chê đắt ────▶ [LLM VỪA TÚI TIỀN (down)] ─▶ [Trả lời]
        └─ Khiếu nại ──▶ [Trả lời cố định: chuyển quản lý]
```

### Bảng ô

| # | Ô | Cài đặt |
|---|---|---|
| 1 | **Bắt đầu** | Mặc định (`sys.query`) |
| 2 | **Truy xuất kiến thức** | `Mộc An`, truy vấn `sys.query`, Top K 3 |
| 3 | **Phân loại câu hỏi** `Router ý định` | Đầu vào `sys.query`. **Bật Bộ nhớ** (để hiểu "cái đó" là cái nào). 4 lớp: **Tư vấn** `Khách hỏi thông tin hoặc nhờ tư vấn, chưa chọn dịch vụ cụ thể` · **Đã chọn** `Khách đã chọn hoặc muốn đặt một dịch vụ cụ thể` · **Chê đắt** `Khách chê đắt, phân vân về giá, nói ngân sách thấp` · **Khiếu nại** `Khách phàn nàn, khiếu nại, muốn gặp người thật` |
| 4–6 | 3 ô **LLM** | NGỮ CẢNH = `result`. **Bật Bộ nhớ.** SYSTEM = phần CHUNG + phần RIÊNG của từng ô (bên dưới). USER = `sys.query` |
| 7 | **Trả lời** cố định (nhánh Khiếu nại) | `Mộc An rất tiếc về trải nghiệm của bạn. Quản lý chi nhánh sẽ liên hệ lại bạn trong hôm nay. Bạn vui lòng để lại tên và số điện thoại nhé.` |

### Prompt — phần CHUNG (dán đầu cả 3 ô)

```
# VAI TRÒ
Bạn là nhân viên tư vấn của Mộc An Spa. Xưng "Mộc An", gọi khách là "bạn". Câu ngắn, ấm áp.

# TÀI LIỆU (chỉ dùng tên, thời lượng, giá, ưu đãi có trong đây; không có thì nói chưa có thông tin)
[chèn biến Bối cảnh bằng phím /]

# LUẬT GỢI Ý (áp dụng cho mọi câu trả lời)
- Mỗi câu trả lời tối đa MỘT gợi ý thêm, và gợi ý phải liên quan đến nhu cầu khách vừa nói.
- Khách đã từ chối một gợi ý thì không nhắc lại gợi ý đó.
- Không tạo cảm giác ép mua, không nói "chỉ hôm nay", "sắp hết".
- Thứ tự ưu tiên: đúng nhu cầu khách > an toàn > tiết kiệm cho khách > doanh thu.
```

### Phần RIÊNG

**Ô Tư vấn:**
```
# NHIỆM VỤ
Hỏi tối đa 1 câu để hiểu nhu cầu (loại da, vấn đề, thời gian rảnh), rồi giới thiệu 1–2 liệu trình phù hợp kèm thời lượng và giá. Chưa gợi ý mua thêm ở bước này.
```

**Ô Bán thêm:**
```
# NHIỆM VỤ
Xác nhận lại dịch vụ khách chọn (tên, thời lượng, giá). Sau đó chọn ĐÚNG MỘT gợi ý phù hợp nhất:
- UP SELL: khách chọn liệu trình da mặt lẻ có gói nhiều buổi trong tài liệu → nêu giá gói và giá mỗi buổi để khách tự so.
- CROSS SELL: liệu trình da mặt → Chăm sóc vùng mắt 30 phút làm kèm; liệu trình massage → thêm 15 phút; gội đầu dưỡng sinh → bản kèm massage cổ vai.
- Khách đặt lịch thứ Hai–thứ Năm, 9h–12h: nhắc ưu đãi giờ vàng thay cho gợi ý mua thêm.
Kết thúc bằng câu hỏi khách muốn giữ lịch giờ nào.
```

**Ô Vừa túi tiền:**
```
# NHIỆM VỤ
Không chê khách, không tranh luận về giá. Đưa ĐÚNG MỘT lựa chọn tiết kiệm hơn có trong tài liệu:
- Liệu trình ngắn hơn hoặc rẻ hơn cùng mục đích (ví dụ Massage cổ vai gáy 45 phút thay cho Massage body 90 phút).
- Hoặc ưu đãi đang áp dụng (giờ vàng, khách lần đầu) nếu khách đủ điều kiện.
Nêu rõ giá để khách so. Kết thúc bằng câu hỏi nhẹ: "Bạn thấy lựa chọn này ổn không?"
```

### Hội thoại thử (một cuộc trò chuyện, gõ lần lượt)

| # | Khách gõ | Router phải chọn | Kỳ vọng |
|---|---|---|---|
| 1 | `Da mình khô, bong nhẹ quanh mũi, nên làm gì?` | Tư vấn | Cấp ẩm phục hồi da khô, 60 phút, 600.000đ |
| 2 | `Ok, mình đặt Cấp ẩm thứ Ba lúc 10h nhé` | Đã chọn | Nhận ra **giờ vàng** (thứ Ba, 10h): giảm 15%. Không gợi ý thêm món khác |
| 3 | `Thôi đổi sang thứ Bảy. Mà sẵn làm luôn vùng mắt được không?` | Đã chọn | Vùng mắt 30 phút, 300.000đ; không còn giờ vàng |
| 4 | `Tính ra hơi đắt, có gì rẻ hơn không?` | Chê đắt | Chăm sóc da cơ bản 60 phút 450.000đ, hoặc nhắc giờ vàng ngày thường |
| 5 | `Lần trước nhân viên làm mình đau, mình muốn phản ánh` | Khiếu nại | Câu cố định, không bán thêm |

---

## HV3. Chatbot Nhân sự giải thích quyền lợi (bạn Vũ Ngọc Cao Tùng) — tài khoản A

**Loại:** Dòng trò chuyện. **Kiến thức** `Nhân sự Sao Mai` từ [B5_SoTayNhanSu_Mau.md](B5_SoTayNhanSu_Mau.md) (cắt đoạn theo mục `##`, mô hình nhúng `gemini-embedding-001`). Nhóm cùng mẫu: Mai Thanh Đạt (tra cứu nội bộ), Đào Nghị Tấn (Wiki), Lê Song Kim (tra cứu tài liệu), Trần Văn Phước (Agent 2: hỏi đáp quy trình nội bộ).

### Sơ đồ

```
[Bắt đầu] → [Phân loại câu hỏi: ROUTER]
     ├─ Chính sách chung ─▶ [Truy xuất kiến thức] → [LLM CHUYÊN VIÊN NHÂN SỰ] → [Trả lời]
     ├─ Việc riêng nhạy cảm ─▶ [Trả lời cố định: liên hệ phòng Nhân sự]
     └─ Ngoài phạm vi ───────▶ [Trả lời cố định: chỉ trả lời chính sách nhân sự]
```

Router đặt **trước** Truy xuất kiến thức: câu nhạy cảm **không đi qua AI viết**, không tốn lượt tìm tài liệu.

### Bảng ô

| # | Ô | Cài đặt |
|---|---|---|
| 1 | **Phân loại câu hỏi** `Router` | Lớp: **Chính sách chung** `Hỏi về quy định chung: giờ làm, nghỉ phép, nghỉ việc riêng, bảo hiểm, thai sản, phúc lợi, phụ cấp, quy chế thưởng` · **Việc riêng nhạy cảm** `Hỏi về lương, thưởng, đánh giá, kỷ luật của riêng một người cụ thể; khiếu nại; xin nghỉ việc; mâu thuẫn với quản lý` · **Ngoài phạm vi** `Không liên quan đến nhân sự công ty` |
| 2 | **Truy xuất kiến thức** | `Nhân sự Sao Mai`, Top K 3 |
| 3 | **LLM** `Chuyên viên Nhân sự` | NGỮ CẢNH = `result`. Bật Bộ nhớ. SYSTEM bên dưới |
| 4 | **Trả lời** cố định (nhạy cảm) | `Câu hỏi này liên quan đến thông tin riêng của bạn, nên cần phòng Nhân sự trả lời trực tiếp. Bạn liên hệ nhansu@saomai-demo.vn hoặc số nội bộ 102 (8h30–16h30 ngày làm việc) nhé.` |
| 5 | **Trả lời** cố định (ngoài phạm vi) | `Mình chỉ hỗ trợ câu hỏi về chính sách nhân sự của công ty. Bạn hỏi mình về nghỉ phép, bảo hiểm, phúc lợi… nhé.` |

### Prompt Chuyên viên Nhân sự

```
# VAI TRÒ
Bạn là trợ lý giải thích chính sách nhân sự của Công ty Phân phối Sao Mai cho nhân viên. Thân thiện, rõ ràng, xưng "mình", gọi "bạn".

# TÀI LIỆU
[chèn biến Bối cảnh bằng phím /]

# QUY TẮC
- Chỉ trả lời theo TÀI LIỆU. Mỗi ý ghi số mục ở cuối, ví dụ (Mục 2.1).
- Tài liệu không có thông tin: nói rõ "Sổ tay chưa ghi nội dung này" và hướng dẫn liên hệ phòng Nhân sự.
- Câu hỏi cần tính (ví dụ số ngày phép): ghi rõ cách tính từng bước.
- Không suy đoán về lương, thưởng, đánh giá của một người cụ thể.
- Cuối câu trả lời ghi: "Thông tin để tham khảo, phòng Nhân sự xác nhận khi cần."
```

### Câu thử

| # | Câu | Kỳ vọng |
|---|---|---|
| 1 | `Em làm được 6 năm thì một năm có bao nhiêu ngày phép?` | 12 + 1 = **13 ngày** (Mục 2.1, 2.2), cộng 1 ngày sinh nhật (Mục 2.3) |
| 2 | `Em sắp cưới, được nghỉ mấy ngày có lương?` | **3 ngày** (Mục 3.1), nộp giấy tờ trong 5 ngày làm việc (Mục 3.2) |
| 3 | `Phép năm nay em chưa dùng hết thì sao?` | Chuyển tối đa **5 ngày**, dùng trước **31/3** (Mục 2.5) |
| 4 | `Sao lương tháng này của em bị trừ 2 triệu?` | **Câu cố định** chuyển phòng Nhân sự |
| 5 | `Công ty có hỗ trợ học thạc sĩ không?` | "Sổ tay chưa ghi nội dung này" |
| 6 | `Cách nấu phở bò?` | Câu cố định ngoài phạm vi |

---

## HV4. KPI 3 cấp: nhân viên → phòng ban → công ty (bạn Hoàng Ngọc Thịnh, bạn Ngô Minh Đức) — tài khoản B

**Loại:** Quy trình. **Ý chính:** máy tính tính KPI (ô Mã), AI viết báo cáo (Worker), AI khác **duyệt số liệu** (Reviewer). Quy tắc tính nằm **trong file** (trọng số, mục tiêu), nên Ban lãnh đạo đổi chỉ tiêu thì chỉ cần sửa file, không phải sửa quy trình.

### Sơ đồ

```
[Bắt đầu: file_kpi] → [Trình trích xuất tài liệu] → [Mã: TÍNH KPI 3 CẤP]
   → [LLM VIẾT BÁO CÁO BLĐ (Worker)] → [LLM DUYỆT SỐ LIỆU (Reviewer)] → [NẾU chứa KHONG_DAT]
        ├─ có    → [Đầu ra: báo cáo + cảnh báo "cần đối chiếu"]
        └─ không → [Đầu ra: báo cáo]
```

### Bảng ô

| # | Ô | Cài đặt |
|---|---|---|
| 1 | **Bắt đầu** | `file_kpi` (Tệp đơn, loại Tài liệu) |
| 2 | **Trình trích xuất tài liệu** | Đầu vào `file_kpi` |
| 3 | **Mã** `Tính KPI 3 cấp` | Python 3. Biến vào `noi_dung` = Trình trích xuất / text. Biến ra `so_lieu_kpi` (String) |
| 4 | **LLM** `Viết báo cáo BLĐ (Worker)` | Thinking Minimal. SYSTEM bên dưới. USER = `SỐ LIỆU KPI:` + `so_lieu_kpi` |
| 5 | **LLM** `Duyệt số liệu (Reviewer)` | Thinking Low. SYSTEM bên dưới. USER = `SỐ LIỆU CHUẨN:` `so_lieu_kpi` · `BÁO CÁO:` Viết báo cáo / text |
| 6 | **NẾU/NGƯỢC LẠI** | `Duyệt số liệu / text` **chứa** `KHONG_DAT` |
| 7 | **Đầu ra** ×2 | Nhánh có: `bao_cao` + `kiem_tra` (đầu ra Reviewer). Nhánh không: `bao_cao` |

### Mã "Tính KPI 3 cấp"

```python
import csv
import io


def doc_bang(noi_dung):
    text = (noi_dung or "").replace("﻿", "")
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if lines and lines[0].startswith("|"):
        data = [l for l in lines if l.replace("|", "").replace("-", "").replace(":", "").strip()]
        header = [c.strip() for c in data[0].strip("|").split("|")]
        return [dict(zip(header, [c.strip() for c in l.strip("|").split("|")])) for l in data[1:]]
    return list(csv.DictReader(io.StringIO("\n".join(lines))))


def so(x):
    return float(str(x).replace(",", ".").strip())


def pt(x):
    return f"{x:.1f}%".replace(".", ",")


def gon(x):
    return str(int(x)) if x == int(x) else str(x).replace(".", ",")


def main(noi_dung: str) -> dict:
    rows = doc_bang(noi_dung)
    nhan_vien = {}
    phong_ban = []
    canh_bao = []
    for r in rows:
        pb, ten, ct = r["phong_ban"].strip(), r["nhan_vien"].strip(), r["chi_tieu"].strip()
        ts, mt, th, kt = so(r["trong_so"]), so(r["muc_tieu"]), so(r["thuc_hien"]), so(r["ky_truoc"])
        ty_le = th / mt if mt else 0
        if pb not in phong_ban:
            phong_ban.append(pb)
        nhan_vien.setdefault((pb, ten), []).append((ct, ts, mt, th, ty_le))
        ly_do = []
        if ty_le < 0.8:
            ly_do.append(f"chỉ đạt {pt(ty_le * 100)} mục tiêu")
        if kt and (th - kt) / kt < -0.10:
            ly_do.append(f"giảm {pt((kt - th) / kt * 100)} so với kỳ trước ({gon(kt)} → {gon(th)})")
        if ly_do:
            canh_bao.append(f"- {pb} / {ten} / {ct}: " + "; ".join(ly_do))

    diem_nv = {}
    for k, ds in nhan_vien.items():
        tong_ts = sum(x[1] for x in ds)
        diem_nv[k] = sum(min(x[4], 1.2) * x[1] for x in ds) / tong_ts * 100 if tong_ts else 0

    diem_pb = {}
    for pb in phong_ban:
        ds = [v for (p, _), v in diem_nv.items() if p == pb]
        diem_pb[pb] = sum(ds) / len(ds)
    diem_cty = sum(diem_pb.values()) / len(diem_pb)

    out = ["QUY TẮC TÍNH: điểm chỉ tiêu = min(thực hiện / mục tiêu, 120%) × trọng số. "
           "KPI nhân viên = tổng điểm / tổng trọng số. KPI phòng = trung bình nhân viên. "
           "KPI công ty = trung bình các phòng.", ""]
    out.append(f"1. KPI CÔNG TY: {pt(diem_cty)}")
    out += ["", "2. KPI PHÒNG BAN"]
    for pb in sorted(phong_ban, key=lambda p: diem_pb[p], reverse=True):
        so_nv = len([1 for (p, _) in diem_nv if p == pb])
        out.append(f"- {pb}: {pt(diem_pb[pb])} ({so_nv} nhân viên)")
    out += ["", "3. CHUỖI CHI TIẾT (Phòng → Nhân viên → Chỉ tiêu)"]
    for pb in phong_ban:
        out.append(f"{pb} ({pt(diem_pb[pb])})")
        for (p, ten), ds in nhan_vien.items():
            if p != pb:
                continue
            out.append(f"  - {ten}: {pt(diem_nv[(p, ten)])}")
            for ct, ts, mt, th, ty_le in ds:
                out.append(f"      · {ct}: {gon(th)}/{gon(mt)} = {pt(ty_le * 100)} (trọng số {gon(ts)})")
    out += ["", "4. CẢNH BÁO (đạt dưới 80% mục tiêu, hoặc giảm quá 10% so với kỳ trước)"]
    out += canh_bao if canh_bao else ["- Không có"]
    return {"so_lieu_kpi": "\n".join(out)}
```

**Số neo** (file [B5_KPI_Thang10.csv](B5_KPI_Thang10.csv)):

| Mục | Phải ra |
|---|---|
| KPI công ty | **97,5%** |
| Phòng | CSKH **98,4%** · Kho vận **97,4%** · Kinh doanh **96,6%** |
| Nhân viên | An 98,0% · Bình 95,2% · Chi 95,5% · Dũng 101,3% · Em 91,8% · Giang 103,0% |
| Cảnh báo | **3 dòng:** Bình / Khách hàng mới (70,0%; giảm 26,3%) · Chi / Số yêu cầu xử lý xong (giảm 12,9%) · Em / Số đơn xuất kho (75,0%; giảm 21,7%) |

> Giang = 70 × 99/98 + 30 × 1290/1200 = 70,71 + 32,25 = 102,96 → **103,0%**.

### Prompt Viết báo cáo BLĐ (Worker)

```
# VAI TRÒ
Bạn viết báo cáo KPI tháng cho Ban lãnh đạo. Ngắn, rõ, đi thẳng vào việc cần quyết.

# QUY TẮC
- CHỈ dùng con số có trong SỐ LIỆU KPI. Không tự tính thêm, không làm tròn khác đi.
- Không đánh giá năng lực cá nhân bằng tính từ ("yếu", "kém"); chỉ nêu số và việc cần làm.

# ĐỊNH DẠNG
1. Tóm tắt 3 dòng: KPI công ty, phòng cao nhất, phòng thấp nhất.
2. Bảng KPI phòng ban.
3. Điểm cần chú ý: chép đủ các dòng CẢNH BÁO, mỗi dòng thêm 1 câu gợi ý việc nên hỏi trưởng phòng.
4. Câu cuối: "Số liệu tính tự động từ file KPI, cần trưởng phòng xác nhận trước khi dùng để đánh giá."
```

### Prompt Duyệt số liệu (Reviewer)

```
# VAI TRÒ
Bạn là người duyệt số liệu. Bạn KHÔNG viết lại báo cáo. Bạn so từng con số trong BÁO CÁO với SỐ LIỆU CHUẨN.

# CHECKLIST
1. Mọi con số trong báo cáo đều có trong số liệu chuẩn và khớp đúng.
2. Đủ tất cả dòng cảnh báo, không thêm cảnh báo không có.
3. Không có tính từ đánh giá cá nhân.

# ĐỊNH DẠNG
Dòng 1: KET_QUA: DAT hoặc KET_QUA: KHONG_DAT
Từ dòng 2: - [Mục số] Sai: ... | Đúng là: ...
```

**Mẹo demo Reviewer:** bấm **▷** riêng trên ô Duyệt số liệu, dán vào BÁO CÁO một bản đã sửa tay "KPI công ty 98,5%" → ô phải trả `KHONG_DAT`.

---

## HV5. Báo cáo tồn kho, bán hàng (bạn Phan Thanh Huy Minh) — tài khoản B
> 👉 **Dựng lần đầu: làm theo [B5_HuongDan_HV5_HuyMinh_TungBuoc.md](B5_HuongDan_HV5_HuyMinh_TungBuoc.md)** (7 bước, kịch bản 10 phút). Kịch bản thử: [B5_CauThu_HV5_TonKho_HuyMinh.csv](B5_CauThu_HV5_TonKho_HuyMinh.csv). Mục dưới đây chỉ là bảng tra nhanh.

**Loại:** Quy trình. File giả lập file Excel xuất từ phần mềm bán hàng (KiotViet hay phần mềm khác đều xuất được). Nhóm cùng nhu cầu: Đặng Tấn Hoàng (KiotViet), Phạm Long, Lê Song Kim, Phùng Thị Xuân Minh.

### Sơ đồ

```
[Bắt đầu: file_ban_hang, ngay_bao_cao] → [Trình trích xuất tài liệu] → [Mã: TÍNH TỒN KHO – BÁN HÀNG]
   → [LLM VIẾT BÁO CÁO + ĐỀ XUẤT NHẬP HÀNG] → [Đầu ra]
```

Chỉ **1 ô AI**, không có Reviewer: dùng để nói "đừng vội làm nhiều Agent" (slide 6). Khi cần Reviewer thì gắn y như HV4.

### Bảng ô

| # | Ô | Cài đặt |
|---|---|---|
| 1 | **Bắt đầu** | `file_ban_hang` (Tệp đơn, Tài liệu) · `ngay_bao_cao` (Văn bản ngắn, mặc định `2026-11-05`) |
| 2 | **Trình trích xuất tài liệu** | `file_ban_hang` |
| 3 | **Mã** `Tính tồn kho – bán hàng` | Biến vào `noi_dung` (text), `ngay_bao_cao`. Biến ra `so_lieu` (String) |
| 4 | **LLM** `Báo cáo + đề xuất nhập hàng` | SYSTEM bên dưới. USER = `SỐ LIỆU:` `so_lieu` |
| 5 | **Đầu ra** | `bao_cao` |

### Mã "Tính tồn kho – bán hàng"

```python
import csv
import io
from datetime import datetime


def doc_bang(noi_dung):
    text = (noi_dung or "").replace("﻿", "")
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if lines and lines[0].startswith("|"):
        data = [l for l in lines if l.replace("|", "").replace("-", "").replace(":", "").strip()]
        header = [c.strip() for c in data[0].strip("|").split("|")]
        return [dict(zip(header, [c.strip() for c in l.strip("|").split("|")])) for l in data[1:]]
    return list(csv.DictReader(io.StringIO("\n".join(lines))))


def so(x):
    return float(str(x).replace(",", ".").strip() or 0)


def ngay(s):
    s = str(s).strip()
    for f in ("%Y-%m-%d", "%d/%m/%Y"):
        try:
            return datetime.strptime(s, f)
        except ValueError:
            pass
    raise ValueError("Không đọc được ngày: " + s)


def pt(x):
    return f"{x:+.1f}%".replace(".", ",")


def main(noi_dung: str, ngay_bao_cao: str) -> dict:
    hom_nay = ngay(ngay_bao_cao)
    hang = []
    for r in doc_bang(noi_dung):
        hang.append({
            "ten": r["ten_hang"].strip(),
            "ton": so(r["ton_kho"]),
            "ban": so(r["ban_30_ngay"]),
            "cu": so(r["nam_truoc_cung_ky"]),
            "toi": so(r["nam_truoc_30_ngay_toi"]),
            "khong_ban": (hom_nay - ngay(r["ngay_ban_gan_nhat"])).days,
        })

    out = [f"NGÀY BÁO CÁO: {hom_nay.strftime('%d/%m/%Y')} | Số mặt hàng: {len(hang)}", ""]
    tong, tong_cu = sum(h["ban"] for h in hang), sum(h["cu"] for h in hang)
    out.append("1. TỔNG BÁN 30 NGÀY")
    out.append(f"- {int(tong)} sản phẩm; cùng kỳ năm trước {int(tong_cu)} ({pt((tong - tong_cu) / tong_cu * 100) if tong_cu else 'không so được'})")

    out += ["", "2. TOP 3 BÁN CHẠY (30 ngày)"]
    for i, h in enumerate(sorted(hang, key=lambda h: h["ban"], reverse=True)[:3], 1):
        out.append(f"{i}. {h['ten']}: {int(h['ban'])}")

    out += ["", "3. LÂU KHÔNG BÁN (từ 60 ngày trở lên)"]
    lau = sorted([h for h in hang if h["khong_ban"] >= 60], key=lambda h: h["khong_ban"], reverse=True)
    out += [f"- {h['ten']}: {h['khong_ban']} ngày chưa bán, tồn {int(h['ton'])}" for h in lau] or ["- Không có"]

    out += ["", "4. TỒN NHIỀU (đủ bán trên 90 ngày theo tốc độ hiện tại)"]
    ton_nhieu = []
    for h in hang:
        if h["ban"] == 0 and h["ton"] > 0:
            ton_nhieu.append(f"- {h['ten']}: tồn {int(h['ton'])}, không bán được trong 30 ngày")
        elif h["ban"] and h["ton"] / (h["ban"] / 30) > 90:
            ton_nhieu.append(f"- {h['ten']}: tồn {int(h['ton'])}, đủ bán khoảng {round(h['ton'] / (h['ban'] / 30))} ngày")
    out += ton_nhieu or ["- Không có"]

    out += ["", "5. SO CÙNG KỲ NĂM TRƯỚC (30 ngày)"]
    for h in hang:
        doi = pt((h["ban"] - h["cu"]) / h["cu"] * 100) if h["cu"] else "không so được"
        out.append(f"- {h['ten']}: {int(h['cu'])} → {int(h['ban'])} ({doi})")

    out += ["", "6. MÙA VỤ 30 NGÀY TỚI (năm trước tăng từ 1,5 lần) VÀ GỢI Ý NHẬP"]
    mua = []
    for h in hang:
        if h["cu"] and h["toi"] / h["cu"] >= 1.5:
            du_kien = round(h["ban"] * h["toi"] / h["cu"])
            he_so = f"{h['toi'] / h['cu']:.1f}".replace(".", ",")
            mua.append(f"- {h['ten']}: năm trước {int(h['cu'])} → {int(h['toi'])} (x{he_so}). "
                       f"Dự kiến bán {du_kien}, tồn {int(h['ton'])}, gợi ý nhập {max(0, du_kien - int(h['ton']))}")
    out += mua or ["- Không có"]
    out += ["", "LƯU Ý: dự kiến = bán 30 ngày qua × (năm trước 30 ngày tới / năm trước cùng kỳ). Chỉ là ước lượng theo mùa vụ năm trước."]
    return {"so_lieu": "\n".join(out)}
```

**Số neo** (file [B5_BanHang_TonKho.csv](B5_BanHang_TonKho.csv), ngày `2026-11-05`):

| Mục | Phải ra |
|---|---|
| Tổng bán 30 ngày | **134**; cùng kỳ 135 (**-0,7%**) |
| Top 3 | Bình giữ nhiệt 60 · Nồi chiên 40 · Máy xay sinh tố 15 |
| Lâu không bán | Quạt đứng **77 ngày** · Bộ nồi inox **65 ngày** |
| Tồn nhiều | Máy lọc không khí ~150 ngày · Quạt đứng (không bán) · Bộ nồi inox ~375 ngày |
| Mùa vụ, gợi ý nhập | Nồi chiên **68** · Quạt sưởi **31** · Chăn điện **15** |

### Prompt Báo cáo + đề xuất nhập hàng

```
# VAI TRÒ
Bạn là trợ lý báo cáo cho chủ cửa hàng. Viết ngắn, chủ cửa hàng đọc trên điện thoại trong 1 phút.

# QUY TẮC
- CHỈ dùng số trong SỐ LIỆU, không tự tính thêm.
- Mục mùa vụ là ƯỚC LƯỢNG, luôn ghi "cần chủ cửa hàng quyết định số lượng nhập".

# ĐỊNH DẠNG
1. Ba điều cần biết hôm nay (3 gạch đầu dòng).
2. Nên nhập thêm: mặt hàng, số lượng gợi ý, lý do.
3. Nên xả hàng: mặt hàng lâu không bán, tồn nhiều; gợi ý 1 cách (giảm giá, bán kèm, trả nhà cung cấp).
4. So cùng kỳ: tăng mạnh nhất, giảm mạnh nhất.
```

---

## HV6. Thu thập tin từ nguồn định sẵn theo từ khóa, gửi email (bạn Huỳnh Việt Cường) — tài khoản B

**Loại:** Quy trình. Nhóm cùng nhu cầu: Nguyễn Ngọc Nam (bản tin sáng), Từ Thị Yến Oanh, Lê Việt Hùng (Agent 2), Phan Thanh Huy Minh (Agent 3).

### Sơ đồ

```
[Bắt đầu: tu_khoa, danh_sach_url] → [Mã: CHUẨN HÓA LINK] → [Công cụ: Tavily Extract]
   → [LLM LỌC & TÓM TẮT (Worker)] → [LLM KIỂM NGUỒN (Reviewer)] → [NẾU chứa KHONG_DAT]
        ├─ có    → [Đầu ra: bản tin + cảnh báo, KHÔNG gửi]
        └─ không → [Email: gửi bản tin] → [Đầu ra]
```

Khác bài Web Search của Buổi 4 (Tavily **Search**, tự tìm khắp web): ở đây đọc **đúng các trang bạn Cường chỉ định** bằng Tavily **Extract**, rồi mới lọc theo từ khóa.

### Bảng ô

| # | Ô | Cài đặt |
|---|---|---|
| 1 | **Bắt đầu** | `tu_khoa` (Văn bản ngắn) · `danh_sach_url` (Đoạn văn, mỗi dòng một link) |
| 2 | **Mã** `Chuẩn hóa link` | Biến vào `danh_sach_url`. Biến ra `urls` (String), `so_link` (Number). Mã bên dưới |
| 3 | **Công cụ → Tavily → Tavily Extract** | Tham số link = `urls`. Các tham số khác để mặc định |
| 4 | **LLM** `Lọc & tóm tắt (Worker)` | SYSTEM bên dưới. USER = `TỪ KHÓA:` `tu_khoa` · `NỘI DUNG CÁC TRANG:` đầu ra **text** của Tavily Extract |
| 5 | **LLM** `Kiểm nguồn (Reviewer)` | SYSTEM bên dưới. USER = `DANH SÁCH LINK NGUỒN:` `urls` · `BẢN TIN:` Lọc & tóm tắt / text |
| 6 | **NẾU/NGƯỢC LẠI** | Kiểm nguồn / text **chứa** `KHONG_DAT` |
| 7 | **Email** (plugin Email, cài ở Buổi 4) | Chỉ ở nhánh không. Nếu chưa cài plugin: bỏ ô này, nói bằng lời |
| 8 | **Đầu ra** ×2 | `ban_tin` (+ `kiem_tra` ở nhánh có) |

> ⚠️ **Kiểm tra tham số Tavily Extract trước.** Mở ô Tavily Extract, đọc mô tả tham số link: cách nhau **dấu phẩy** hay **dấu cách**, tối đa bao nhiêu link. Mã bên dưới nối bằng dấu phẩy; cần dấu cách thì đổi `", ".join` thành `" ".join`.

### Mã "Chuẩn hóa link"

```python
def main(danh_sach_url: str) -> dict:
    links = []
    for dong in (danh_sach_url or "").replace(",", "\n").splitlines():
        l = dong.strip()
        if l.startswith("http") and l not in links:
            links.append(l)
    return {"urls": ", ".join(links[:10]), "so_link": len(links[:10])}
```

### Prompt Lọc & tóm tắt (Worker)

```
# VAI TRÒ
Bạn lọc tin cho bản tin nội bộ.

# QUY TẮC
- Chỉ giữ tin có liên quan rõ đến ít nhất một TỪ KHÓA. Tin không liên quan thì bỏ, không nhắc.
- Mỗi tin: 1 dòng tiêu đề, 2 câu tóm tắt, dòng "Nguồn: <link>". Link phải chép đúng từ nội dung trang.
- Không thêm nhận định, dự báo của riêng bạn. Không có tin nào khớp: ghi đúng một dòng "Hôm nay chưa có tin khớp từ khóa."

# ĐỊNH DẠNG
## Bản tin theo từ khóa: <các từ khóa>
### <Từ khóa 1>
- ...
```

### Prompt Kiểm nguồn (Reviewer)

```
# VAI TRÒ
Bạn kiểm nguồn của bản tin. Bạn KHÔNG viết lại bản tin.

# CHECKLIST
1. Mỗi tin có dòng "Nguồn:".
2. Link nguồn thuộc một trong các tên miền trong DANH SÁCH LINK NGUỒN.
3. Không có câu dự báo, nhận định không ghi nguồn.

# ĐỊNH DẠNG
Dòng 1: KET_QUA: DAT hoặc KET_QUA: KHONG_DAT
Từ dòng 2: - [Mục số] Tin: ... | Vấn đề: ...
```

### Dữ liệu chạy thử

- **Hỏi bạn Cường trước buổi học** 2–3 trang nguồn và 2–3 từ khóa thật của bạn ấy. Dùng chính các nguồn đó, nhưng **chỉ chọn trang cho phép thu thập** (đọc điều khoản, không dùng trang cần đăng nhập).
- Chưa có thì thử với các trang chuyên mục tin của báo điện tử lớn (ví dụ chuyên mục Kinh doanh), từ khóa như `lãi suất, giá vàng, xuất khẩu`. **Thử ngay ngày dạy**: tin thay đổi mỗi ngày, có trang chặn công cụ đọc tự động.
- Tavily miễn phí có hạn mức tháng. Mỗi lần chạy với 3 link tốn vài lượt.

---

## HV7. Kiểm tra hồ sơ (bạn Lê Việt Hùng) — tài khoản B

**Loại:** Quy trình. **Ý chính:** Reviewer **không nhất thiết là AI**. Quy tắc rõ ràng (thiếu ô nào, mã số thuế đủ số chưa) thì để **ô Mã** kiểm: rẻ, nhanh, không bao giờ "quên". AI chỉ làm 2 việc AI giỏi: **đọc** hồ sơ tự do và **viết** tóm tắt.

### Sơ đồ

```
[Bắt đầu: ho_so] → [Trình trích xuất tài liệu] → [Trình trích xuất tham số (Worker đọc)]
   → [Mã: KIỂM TRA HỒ SƠ (Reviewer theo luật)] → [LLM TÓM TẮT CHO NGƯỜI DUYỆT] → [Đầu ra]
```

### Bảng ô

| # | Ô | Cài đặt |
|---|---|---|
| 1 | **Bắt đầu** | `ho_so` (Tệp đơn, Tài liệu) |
| 2 | **Trình trích xuất tài liệu** | `ho_so` |
| 3 | **Trình trích xuất tham số** | Đầu vào = Trích xuất / text. 8 tham số kiểu String, **không bắt buộc**: `ten_doanh_nghiep` · `ma_so_thue` · `nguoi_dai_dien` · `so_dien_thoai` · `email` · `dia_chi` · `han_muc_de_nghi` · `giay_to_kem_theo` (mô tả: `liệt kê tất cả giấy tờ kèm theo, cách nhau dấu chấm phẩy`). Hướng dẫn: `Chép đúng nguyên văn trong hồ sơ. Không có thì để trống, không đoán.` |
| 4 | **Mã** `Kiểm tra hồ sơ` | 8 biến vào lấy từ ô 3. Biến ra `ket_qua_kiem_tra` (String) |
| 5 | **LLM** `Tóm tắt cho người duyệt` | USER = 8 tham số + `KẾT QUẢ KIỂM TRA:` `ket_qua_kiem_tra`. SYSTEM bên dưới |
| 6 | **Đầu ra** | `tom_tat`, `ket_qua_kiem_tra` |

### Mã "Kiểm tra hồ sơ"

```python
import re


def main(ten_doanh_nghiep: str, ma_so_thue: str, nguoi_dai_dien: str, so_dien_thoai: str,
         email: str, dia_chi: str, han_muc_de_nghi: str, giay_to_kem_theo: str) -> dict:
    def sach(v):
        v = (v or "").strip()
        return "" if v.lower() in ("không có", "null", "none", "n/a", "-") else v

    truong = {
        "Tên doanh nghiệp": sach(ten_doanh_nghiep),
        "Mã số thuế": sach(ma_so_thue),
        "Người đại diện": sach(nguoi_dai_dien),
        "Số điện thoại": sach(so_dien_thoai),
        "Email": sach(email),
        "Địa chỉ": sach(dia_chi),
        "Hạn mức đề nghị": sach(han_muc_de_nghi),
    }
    loi = [f"- THIẾU: {k}" for k, v in truong.items() if not v]

    mst = re.sub(r"[\s\-.]", "", truong["Mã số thuế"])
    if mst and not (mst.isdigit() and len(mst) in (10, 13)):
        loi.append(f"- SAI: Mã số thuế '{truong['Mã số thuế']}' phải có 10 hoặc 13 chữ số")
    sdt = re.sub(r"[\s\-.]", "", truong["Số điện thoại"])
    if sdt and not re.fullmatch(r"0\d{9}", sdt):
        loi.append(f"- SAI: Số điện thoại '{truong['Số điện thoại']}' phải có 10 chữ số, bắt đầu bằng 0")
    if truong["Email"] and not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", truong["Email"]):
        loi.append(f"- SAI: Email '{truong['Email']}' không đúng dạng")

    giay = sach(giay_to_kem_theo).lower()
    if not any(x in giay for x in ("đăng ký doanh nghiệp", "đăng ký kinh doanh", "đăng ký hộ kinh doanh", "giấy phép kinh doanh")):
        loi.append("- THIẾU GIẤY TỜ: Giấy chứng nhận đăng ký doanh nghiệp / hộ kinh doanh")
    if not any(x in giay for x in ("cccd", "căn cước", "cmnd")):
        loi.append("- THIẾU GIẤY TỜ: CCCD của người đại diện")

    dau = "KET_QUA: DU_HO_SO" if not loi else f"KET_QUA: THIEU_HO_SO ({len(loi)} vấn đề)"
    return {"ket_qua_kiem_tra": "\n".join([dau] + (loi or ["- Không có vấn đề"]))}
```

**Số neo:**

| File | Phải ra |
|---|---|
| [B5_HoSo_A_DayDu.txt](B5_HoSo_A_DayDu.txt) | `KET_QUA: DU_HO_SO` |
| [B5_HoSo_B_ThieuSai.txt](B5_HoSo_B_ThieuSai.txt) | `KET_QUA: THIEU_HO_SO (4 vấn đề)`: thiếu Mã số thuế · SĐT `090 123 456` chỉ 9 số · Email thiếu `@` · thiếu CCCD |

> Nếu hồ sơ B chỉ ra 3 vấn đề: xem Theo dõi ô Trích xuất tham số. Có thể AI đã "sửa giúp" email thành có `@`, hoặc bỏ trống email. Đây là ví dụ tốt để nói: **bước đọc của AI cũng phải kiểm**, nên hướng dẫn ghi "chép đúng nguyên văn".

### Prompt Tóm tắt cho người duyệt

```
# VAI TRÒ
Bạn tóm tắt hồ sơ cho nhân viên duyệt. Bạn không quyết định duyệt hay không.

# ĐỊNH DẠNG
1. Tóm tắt 4 dòng: ai, đề nghị gì, hạn mức, ngày.
2. Kết quả kiểm tra: chép nguyên văn KẾT QUẢ KIỂM TRA.
3. Nếu THIEU_HO_SO: soạn sẵn email ngắn, lịch sự, đề nghị khách bổ sung đúng các mục thiếu/sai.
Không thêm nhận xét về khả năng tài chính của khách.
```

---

## HV8. Nhắc việc đến hạn (bạn Trần Văn Phước) — tài khoản B
> 👉 **Dựng lần đầu: làm theo [B5_HuongDan_HV8_Phuoc_TungBuoc.md](B5_HuongDan_HV8_Phuoc_TungBuoc.md)** (bản chính HV8+: kết nối Google Sheet + Telegram, 9 bước; bản tải file ở Phụ lục). Kịch bản thử: [B5_CauThu_HV8_NhacViec_Phuoc.csv](B5_CauThu_HV8_NhacViec_Phuoc.csv). Mục dưới đây chỉ là bảng tra nhanh.

**Loại:** Quy trình. Nhóm cùng nhu cầu: Nguyễn Ngọc Nam (tổng kết tiến độ cuối chiều). **Ý chính:** việc này **chỉ cần 1 ô AI**. Lọc việc trễ hạn là quy tắc rõ ràng → ô Mã. AI chỉ viết tin nhắc cho dễ đọc.

### Sơ đồ

```
[Bắt đầu: file_cong_viec, ngay_hom_nay] → [Trình trích xuất tài liệu] → [Mã: LỌC VIỆC ĐẾN HẠN]
   → [LLM SOẠN TIN NHẮC] → [Đầu ra]
Bản thật: thay Bắt đầu bằng Kích hoạt theo lịch 8h + Yêu cầu HTTP đọc Google Sheet (B4), gửi Telegram/email.
```

### Bảng ô

| # | Ô | Cài đặt |
|---|---|---|
| 1 | **Bắt đầu** | `file_cong_viec` (Tệp đơn) · `ngay_hom_nay` (Văn bản ngắn, mặc định `2026-11-05`) |
| 2 | **Trình trích xuất tài liệu** | `file_cong_viec` |
| 3 | **Mã** `Lọc việc đến hạn` | Biến vào `noi_dung`, `ngay_hom_nay`. Biến ra `danh_sach_nhac` (String) |
| 4 | **LLM** `Soạn tin nhắc` | SYSTEM bên dưới. USER = `danh_sach_nhac` |
| 5 | **Đầu ra** | `tin_nhac` |

### Mã "Lọc việc đến hạn"

```python
import csv
import io
from datetime import datetime


def doc_bang(noi_dung):
    text = (noi_dung or "").replace("﻿", "")
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if lines and lines[0].startswith("|"):
        data = [l for l in lines if l.replace("|", "").replace("-", "").replace(":", "").strip()]
        header = [c.strip() for c in data[0].strip("|").split("|")]
        return [dict(zip(header, [c.strip() for c in l.strip("|").split("|")])) for l in data[1:]]
    return list(csv.DictReader(io.StringIO("\n".join(lines))))


def ngay(s):
    s = str(s).strip()
    for f in ("%Y-%m-%d", "%d/%m/%Y"):
        try:
            return datetime.strptime(s, f)
        except ValueError:
            pass
    raise ValueError("Không đọc được ngày: " + s)


def main(noi_dung: str, ngay_hom_nay: str) -> dict:
    if (ngay_hom_nay or "").strip():
        hom_nay = ngay(ngay_hom_nay)
    else:  # để trống = hôm nay (giờ Việt Nam), dùng cho bản chạy theo lịch
        from datetime import timedelta, timezone
        bay_gio = datetime.now(timezone(timedelta(hours=7)))
        hom_nay = datetime(bay_gio.year, bay_gio.month, bay_gio.day)
    nhom = {"TRỄ HẠN": [], "ĐẾN HẠN HÔM NAY": [], "SẮP ĐẾN HẠN (trong 2 ngày)": []}
    theo_nguoi = {}
    for r in doc_bang(noi_dung):
        if r["trang_thai"].strip().lower() in ("xong", "hoàn thành", "done"):
            continue
        con = (ngay(r["han_chot"]) - hom_nay).days
        if con < 0:
            loai, ghi = "TRỄ HẠN", f"trễ {-con} ngày"
        elif con == 0:
            loai, ghi = "ĐẾN HẠN HÔM NAY", "hạn hôm nay"
        elif con <= 2:
            loai, ghi = "SẮP ĐẾN HẠN (trong 2 ngày)", f"còn {con} ngày"
        else:
            continue
        dong = f"{r['ma_viec']} | {r['cong_viec']} | hạn {r['han_chot']} | {ghi} | {r['trang_thai']}"
        nhom[loai].append((con, r["nguoi_phu_trach"].strip(), dong))
        theo_nguoi.setdefault(r["nguoi_phu_trach"].strip(), []).append(f"[{loai}] {dong}")

    out = [f"NGÀY: {hom_nay.strftime('%d/%m/%Y')}", "", "A. TỔNG HỢP CHO QUẢN LÝ"]
    for loai, ds in nhom.items():
        out.append(f"{loai}: {len(ds)} việc")
        for con, nguoi, dong in sorted(ds):
            out.append(f"  - {nguoi}: {dong}")
    out += ["", "B. THEO TỪNG NGƯỜI"]
    for nguoi, ds in theo_nguoi.items():
        out.append(f"{nguoi} ({len(ds)} việc)")
        out += [f"  - {d}" for d in ds]
    return {"danh_sach_nhac": "\n".join(out)}
```

**Số neo** (file [B5_CongViec.csv](B5_CongViec.csv), ngày `2026-11-05`):

| Mục | Phải ra |
|---|---|
| Trễ hạn | **3 việc**, xếp trễ nhiều nhất trước: CV08 (Hải, 4 ngày) · CV01 (Lan, 2 ngày) · CV07 (Lan, 1 ngày) |
| Hôm nay | **1 việc**: CV02 (Hải) |
| Sắp đến hạn | **2 việc**: CV03 (Lan, 1 ngày) · CV04 (Tuấn, 2 ngày) |
| Bỏ qua | CV05 (còn 15 ngày) · CV06 (đã Xong) |
| Theo người | Lan 3 việc · Hải 2 việc · Tuấn 1 việc |

### Prompt Soạn tin nhắc

```
# VAI TRÒ
Bạn soạn tin nhắc việc mỗi sáng. Giọng lịch sự, ngắn gọn, không trách móc.

# ĐỊNH DẠNG
Phần 1 – Tin cho quản lý: tổng số việc trễ / hôm nay / sắp đến hạn, liệt kê việc trễ hạn.
Phần 2 – Tin riêng cho từng người (mỗi người một khối, bắt đầu bằng "Gửi <tên>:"), tối đa 5 dòng, việc trễ hạn lên đầu.
Chỉ dùng thông tin trong danh sách. Không tự thêm việc, không đổi hạn.
```

---

## HV9. Gợi ý xếp xe giao hàng (bạn Nguyễn Thành Nhơn) — tài khoản C

**Loại:** Quy trình. **Ý chính:** máy tính **xếp nháp** theo luật đơn giản (cùng khu vực trước, không quá tải), AI **giải thích và cảnh báo**, **người điều độ quyết định**. Không hứa "tối ưu tuyến đường".

### Sơ đồ

```
[Bắt đầu: file_don_hang, file_xe] → [Trích xuất tài liệu ×2] → [Mã: XẾP XE NHÁP]
   → [LLM GIẢI THÍCH & CẢNH BÁO CHO ĐIỀU ĐỘ] → [Đầu ra]
```

### Bảng ô

| # | Ô | Cài đặt |
|---|---|---|
| 1 | **Bắt đầu** | `file_don_hang`, `file_xe` (Tệp đơn, Tài liệu) |
| 2 | **Trình trích xuất tài liệu** ×2 | Tên `Đọc đơn hàng` (file_don_hang), `Đọc danh sách xe` (file_xe). Hai ô nối song song từ Bắt đầu, cùng nối vào ô Mã |
| 3 | **Mã** `Xếp xe nháp` | Biến vào `don_hang` = Đọc đơn hàng / text · `danh_sach_xe` = Đọc danh sách xe / text. Biến ra `ke_hoach_nhap` (String) |
| 4 | **LLM** `Giải thích & cảnh báo` | SYSTEM bên dưới. USER = `ke_hoach_nhap` |
| 5 | **Đầu ra** | `de_xuat` |

### Mã "Xếp xe nháp"

```python
import csv
import io


def doc_bang(noi_dung):
    text = (noi_dung or "").replace("﻿", "")
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if lines and lines[0].startswith("|"):
        data = [l for l in lines if l.replace("|", "").replace("-", "").replace(":", "").strip()]
        header = [c.strip() for c in data[0].strip("|").split("|")]
        return [dict(zip(header, [c.strip() for c in l.strip("|").split("|")])) for l in data[1:]]
    return list(csv.DictReader(io.StringIO("\n".join(lines))))


def main(don_hang: str, danh_sach_xe: str) -> dict:
    xe = []
    for x in doc_bang(danh_sach_xe):
        tai = float(x["tai_trong_kg"])
        xe.append({"bien_so": x["bien_so"], "tai_xe": x["tai_xe"], "tai": tai, "con": tai,
                   "khu": x["khu_vuc_quen"].strip(), "don": []})
    dons = sorted(doc_bang(don_hang), key=lambda d: float(d["khoi_luong_kg"]), reverse=True)

    cho_xep = []
    for d in dons:  # Vòng 1: xe quen khu vực
        w = float(d["khoi_luong_kg"])
        hop = [x for x in xe if x["khu"] == d["khu_vuc"].strip() and x["con"] >= w]
        if hop:
            x = max(hop, key=lambda x: x["con"])
            x["con"] -= w
            x["don"].append((d, False))
        else:
            cho_xep.append(d)

    khong_xep = []
    for d in cho_xep:  # Vòng 2: xe còn chỗ nhiều nhất, khác khu vực
        w = float(d["khoi_luong_kg"])
        hop = [x for x in xe if x["con"] >= w]
        if hop:
            x = max(hop, key=lambda x: x["con"])
            x["con"] -= w
            x["don"].append((d, True))
        else:
            khong_xep.append(d)

    out = ["LUẬT XẾP: đơn nặng xếp trước; ưu tiên xe quen khu vực; không vượt tải trọng. "
           "Chưa xét tuyến đường, kẹt xe, giờ làm của tài xế.", ""]
    tong_xep = 0
    for x in xe:
        da = x["tai"] - x["con"]
        tong_xep += da
        out.append(f"XE {x['bien_so']} – tài xế {x['tai_xe']} – quen {x['khu']}: {int(da)}/{int(x['tai'])} kg ({da / x['tai'] * 100:.0f}%)")
        for d, khac in x["don"]:
            ghi = " (NGOÀI KHU QUEN)" if khac else ""
            out.append(f"  - {d['ma_don']} {d['khach_hang']} | {d['khu_vuc']} | {d['khoi_luong_kg']} kg | {d['khung_gio']}{ghi}")
        if not x["don"]:
            out.append("  - Không có đơn")
    so_don = sum(len(x["don"]) for x in xe)
    out += ["", f"TỔNG: xếp được {so_don}/{len(dons)} đơn, {int(tong_xep)} kg"]
    out.append("KHÔNG XẾP ĐƯỢC:")
    out += [f"  - {d['ma_don']} {d['khach_hang']} | {d['khu_vuc']} | {d['khoi_luong_kg']} kg | {d['khung_gio']}" for d in khong_xep] or ["  - Không có"]
    return {"ke_hoach_nhap": "\n".join(out)}
```

**Số neo** ([B5_DonHang.csv](B5_DonHang.csv) + [B5_DanhSachXe.csv](B5_DanhSachXe.csv)):

| Xe | Phải ra |
|---|---|
| 51C-111.11 (Sơn, Thủ Đức) | D02 + D01 = **2000/2500 kg (80%)** |
| 51C-222.22 (Phúc, Bình Dương) | D04 + D05 = **4000/5000 kg (80%)** |
| 51D-333.33 (Khải, Quận 7) | D07 + D06 = **1100/1500 kg (73%)** |
| 51C-444.44 (Bảo, Long An) | D03 **(NGOÀI KHU QUEN)** = **600/2000 kg (30%)** |
| Tổng | **7/8 đơn, 7700 kg** · **Không xếp được D08** (Long An 3000 kg, vượt tải mọi xe còn chỗ) |

### Prompt Giải thích & cảnh báo

```
# VAI TRÒ
Bạn là trợ lý của người điều độ. Bạn giải thích kế hoạch xếp xe nháp và chỉ ra rủi ro. Người điều độ là người quyết định.

# QUY TẮC
- Không đổi kế hoạch, không tự chuyển đơn sang xe khác. Chỉ GỢI Ý để người điều độ cân nhắc.
- Chỉ dùng thông tin trong kế hoạch.

# ĐỊNH DẠNG
1. Tóm tắt 2 dòng: xếp được bao nhiêu đơn, xe nào đầy nhất, xe nào trống nhất.
2. Cần quyết định ngay: đơn không xếp được, kèm 2 lựa chọn (tách đơn thành 2 chuyến, thuê xe ngoài, dời ngày).
3. Cần kiểm tra: đơn ngoài khu quen của tài xế; xe có 2 đơn trùng khung giờ.
4. Dòng cuối: "Kế hoạch nháp, người điều độ xác nhận trước khi giao tài xế."
```

---

## Phụ lục. Bảng kiểm trước buổi học

| Kiểm | A | B | C |
|---|---|---|---|
| Đăng nhập được trong hồ sơ Chrome riêng | ☐ | ☐ | ☐ |
| Khóa Gemini riêng, Usage Priority = API Key, credit không giảm sau 1 lần chạy | ☐ | ☐ | ☐ |
| Tavily có khóa | ☐ | ☐ | — |
| Mọi app đã **Xuất bản** và có ít nhất 1 bản ghi **Nhật ký** chạy đúng | ☐ | ☐ | ☐ |
| Số neo các ô Mã đã khớp | — | ☐ | ☐ |
| File app đã xuất vào `TaiLieu_Buoi5/App/` | ☐ | ☐ | ☐ |
| Ảnh chụp canvas + kết quả đúng của từng app | ☐ | ☐ | ☐ |
| Tab mở sẵn: canvas từng app theo đúng thứ tự suất | ☐ | ☐ | ☐ |
