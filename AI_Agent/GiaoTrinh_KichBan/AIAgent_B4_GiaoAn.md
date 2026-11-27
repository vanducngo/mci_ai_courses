# Giáo án Buổi 4 — Trang bị Kỹ năng (Plugins) cho Agent

> **150 phút** · Slide `AIAgent_B4.pdf` (20 slide) · Lớp online, báo `✅ ❌ ⏸ 🙋` trên chat
> **Mọi prompt, khung ChatGPT, ô cần điền:** [B4_BangDan.md](TaiLieu_Buoi4/B4_BangDan.md) (học viên mở sẵn). Giáo án chỉ ghi **mã khung** (B1-②B, B3-②…).
> Đọc từ trên xuống, đúng thứ tự trên lớp. Lỗi hay gặp nằm **ngay dưới bước** gây ra lỗi.

**Hai loại ký hiệu, đừng nhầm:**
- `✅ B3-2` = mã **báo tiến độ** học viên gõ lên chat (Bài 3, bước 2).
- **B3-①** (số khoanh tròn) = **khung trong bảng dán**.

---

## 0. TRƯỚC BUỔI HỌC

### Giảng viên làm trước (bắt buộc)

- [ ] Dựng **API giả Cloudflare** theo [B4_HuongDan_Cloudflare_API.md](TaiLieu_Buoi4/B4_HuongDan_Cloudflare_API.md). Ghi **LINK** (không có `/` cuối) và **KHÓA** vào Notepad.
- [ ] Thử khóa trên trình duyệt: `<LINK>/don-hang?ma_don=MA001&sdt4=4821&khoa=<KHÓA>` → `tim_thay`.
- [ ] Làm trọn 3 bài như học viên. Mã đối chiếu Bài 1: Phụ lục A.
- [ ] Thử email Gmail bằng **mật khẩu ứng dụng**.
- [ ] Thử Kích hoạt theo lịch: đặt giờ +3 phút, Xuất bản, email có tự về không.
- [ ] Dựng sẵn **Agent tìm tin** (Tavily) cho demo, theo [B4_HuongDan_WebSearch.md](TaiLieu_Buoi4/B4_HuongDan_WebSearch.md) cách A.
- [ ] Chạy câu bẫy B3 trước ít nhất 10 phút trước giờ học (nó khóa mã MA013 10 phút), hoặc Deploy lại Worker sau khi thử.

### Gửi Zalo cho học viên (trước 1 ngày)

1. Đăng nhập sẵn **ChatGPT** (bản miễn phí đủ dùng).
2. Còn **app Báo cáo doanh thu Buổi 3** và **chatbot Mộc An Buổi 2**. Dify còn trống **3 ứng dụng**.
3. Cài sẵn 2 plugin ở **Marketplace**: **Email** (langgenius) và **Dify Agent Strategies** (langgenius).
4. Tạo **mật khẩu ứng dụng Gmail**: bật Xác minh 2 bước → `myaccount.google.com/apppasswords` → tên `Dify` → lưu 16 chữ cái (bỏ dấu cách) vào Notepad. **Không phải mật khẩu Gmail.**
5. Mở sẵn `B4_BangDan.md` và file `MocAn_DoanhThu_2Tuan.csv`.

### Phân bổ thời gian

| Mốc | Phần | Slide | Phút |
|---|---|---|---|
| 00:00–00:05 | Giao bài tập + Mở đầu | 1–2 | 5 |
| 00:05–00:16 | Function Calling + demo tìm web | 3–6 | 11 |
| 00:16–00:22 | Công cụ cốt lõi | 7–10 | 6 |
| 00:22–00:52 | 🛠 **Bài 1**: ô Mã | — | 30 |
| 00:52–01:20 | 🛠 **Bài 2**: API + email + lịch | 11–12 | 28 |
| 01:20–01:30 | ☕ Giải lao | — | 10 |
| 01:30–01:34 | API bên thứ ba | 13, 17–19 | 4 |
| 01:34–02:18 | 🛠 **Bài 3**: Agent + công cụ | — | 44 |
| 02:18–02:25 | Guardrails | 14–16 | 7 |
| 02:25–02:30 | Tổng kết, bài tập | 20 | 5 |

**Học viên kẹt:** lỗi chung → chữa trên màn hình. Nhờ ChatGPT sửa 3 lần vẫn hỏng → chia sẻ màn hình 1 phút, hoặc bỏ qua bước đó, về nhà làm.

---

## 1. GIAO BÀI TẬP · 00:00–00:02 (trước Slide 1)

Tài liệu dán lên website trung tâm: [B4_BaiTap_AgentThucTe.md](TaiLieu_Buoi4/B4_BaiTap_AgentThucTe.md)

- Hôm nay xong là **đủ đồ nghề**: Persona (B1) · tri thức (B2) · quy trình, node (B3) · công cụ (B4).
- Bài tập: chọn **1 Agent định làm thật** trong công việc, không phải Mộc An.
  - **Chatbot:** Persona, System Prompt + biến từng ô LLM, tài liệu tri thức.
  - **Quy trình:** chạy khi nào, vào/ra gì, prompt từng ô LLM, công cụ, chỗ người duyệt.
- **Quan trọng nhất:** **sơ đồ node** + thuyết minh từng node (làm gì, vào gì, ra gì). Chưa dựng xong thì vẽ trên [app.diagrams.net](https://app.diagrams.net/).
- GV chọn vài Agent tiêu biểu **sửa tại lớp Buổi 5**; còn lại góp ý qua kênh bài tập.
- Trong buổi, gặp công cụ nào thì tự hỏi: *Agent của mình có cần cái này không?*

## 2. SLIDE 1–2 · Mở đầu · 00:02–00:05

- B1 biết mình là ai · B2 đọc tài liệu · B3 làm theo quy trình. Nhưng vẫn chỉ **đọc chữ, viết chữ**: không tự lấy số, không tự gửi mail, cộng có lúc sai.
- Hôm nay trao **đồ nghề**. **3 bài nối tiếp**, không dựng từ đầu:
  - **Bài 1:** ô Mã, máy tính tính, AI viết.
  - **Bài 2:** lấy số qua API, tự gửi email, tự chạy theo lịch.
  - **Bài 3:** Agent **tự quyết** gọi công cụ + an toàn.
- Tinh thần: không biết code thì **giao việc cho ChatGPT, rồi kiểm kết quả**.

💬 Chat: *"Agent của anh chị cần lấy thông tin từ đâu? (Excel, phần mềm bán hàng, CRM, email, web…)"*

---

## 3. SLIDE 3–6 · Function Calling · 00:05–00:16

**Slide 4: Khái niệm (2')**
- Ví von: trợ lý lễ tân **không được đụng máy tính**. Khách hỏi lịch → trợ lý **viết phiếu** "Tra lịch – MA001 – đuôi 4821" → chị quản lý tra → trợ lý đọc kết quả, trả lời.
- **Trợ lý = AI · phiếu = JSON · chị quản lý = Dify.** AI không tự chạy gì, nên **ta quyết** AI được cầm công cụ nào.

**Slide 5: Khác biệt (2')**
- Mở chatbot Buổi 1, hỏi `Tuần này ngành spa Việt Nam có tin gì mới?` → từ chối hoặc bịa. Kiến thức AI **đóng băng**.

**Slide 6: Cơ chế 4 bước + 🎬 demo (7')**
- Đọc 4 bước: hỏi → AI viết phiếu → hệ thống gọi công cụ thật → AI tổng hợp.
- Demo Agent tìm tin dựng sẵn:
  1. Chiếu cấu hình: Lời nhắc (Persona) · Công cụ **Tavily** · Kiến thức.
  2. Hỏi lại câu Slide 5 → trả lời **có link nguồn**.
  3. Mở lần gọi công cụ → **từ khóa AI tự nghĩ**. "Đây là tờ phiếu."
  4. Hỏi `Viết một câu chào khách mới` → **không gọi công cụ**. "AI tự quyết."
- Chốt: AI biết có Tavily vì có **tờ mô tả công cụ**. Bài 3 anh chị tự làm tờ đó cho API đơn hàng.

## 4. SLIDE 7–10 · Công cụ cốt lõi · 00:16–00:22

- **Slide 8 Web Search (1'):** vừa demo. Bắt buộc **ghi nguồn**. Đọc trang chỉ định → công cụ đọc trang (tài liệu Web Search, làm ở nhà).
- **Slide 9 Code Interpreter (3'):** Buổi 3 AI cộng đúng tiền nhưng **đếm sai lượt khách** (202 thay vì 308). AI **đoán chữ**, không cộng thật. → **Máy tính tính, AI viết.** Không cần viết code, chỉ cần **nói rõ cần tính gì** và **kiểm kết quả**.
- **Slide 10 Data Analysis (2'):** `[Dữ liệu] → [Ô Mã: TÍNH] → [LLM: VIẾT] → [LLM: KIỂM TRA] → Báo cáo`. "Làm ngay."

---

## 5. 🛠 BÀI 1 · Ô Mã: máy tính tính, AI viết · 00:22–00:52 (30')

```
Buổi 3:  Bắt đầu → Trích xuất tài liệu ─────────────────→ LLM-PHANTICH → LLM-KIEMTRA → NẾU → Đầu ra ×2
Bài 1:   Bắt đầu → Trích xuất tài liệu → [TÍNH SỐ LIỆU] → LLM-PHANTICH → LLM-KIEMTRA → NẾU → Đầu ra ×2
                                          (chèn mới)      (sửa prompt)   (sửa prompt)
```

**Bước 1 (2'):** Studio → app Báo cáo Buổi 3 → **⋯ → Nhân bản** → `B4 – Bài 1 Báo cáo (máy tính)` · `✅ B1-1`

**Bước 2A (4'): chèn ô Mã** · khung **B1-②A**
- Rê chuột lên **dây** giữa Trích xuất tài liệu và LLM-PHANTICH → **+** → **Mã** → tên `Tính số liệu`.
- Biến vào `noi_dung` = **Trình trích xuất tài liệu / text**. Biến ra: xóa `result`, thêm `so_lieu_chuan` (String).
- `✅ B1-2A`

**Bước 2B (6'): nhờ ChatGPT viết mã** · khung **B1-②B**
- 💬 Cả lớp gõ lên chat: *"báo cáo cần **những con số nào**?"* (2').
- Mở CSV bằng **Notepad** (không mở Excel) → chép tiêu đề + 5 dòng.
- Điền 2 chỗ `[...]` trong B1-②B → ChatGPT → **Copy code** → dán vào ô Mã. `✅ B1-2B`

**Bước 2C (5'): kiểm số neo** · khung **B1-②C**, sửa bằng **B1-②D**
- Bấm **▷** trên ô Tính số liệu → so: **159.724.000đ · 331 lượt · top 1 Chăm sóc da cơ bản**.
- Nói:
  - Mỗi người một đoạn mã **khác nhau, không sao**. Chỉ cần **số neo khớp**.
  - Về công ty: số neo = 2–3 số **tự tính bằng Excel**. Nguy hiểm nhất là **lệch số mà không báo lỗi**.
- `✅ B1-2C 159.724.000 · 331 · Chăm sóc da cơ bản`

| Nếu lỗi | Sửa |
|---|---|
| Không tìm thấy `main` / lỗi tham số | Dán lỗi cho ChatGPT (B1-②D câu 1) |
| `ModuleNotFoundError: pandas` | Gửi: `Không được dùng pandas, chỉ dùng thư viện có sẵn của Python. Viết lại.` |
| Thiếu biến đầu ra | Biến ra phải đúng `so_lieu_chuan`, kiểu String |
| `KeyError` tên cột | B1-②D câu 3 (dán 5 dòng đầu ra ô Trích xuất) |
| Lệch tổng / top 3 | B1-②D câu 2. Gợi ý thêm: `Dùng cột doanh_thu có sẵn` · `Top 3 theo doanh thu, cộng cả 2 chi nhánh` |

**Bước 3 (4'): LLM-PHANTICH** · khung **B1-③**
- SYSTEM dán B1-③. USER chỉ còn `SỐ LIỆU CHUẨN:` + `/` **Tính số liệu / so_lieu_chuan**. Thinking **Minimal**. `✅ B1-3`

**Bước 4 (4'): LLM-KIEMTRA** · khung **B1-④**
- SYSTEM dán B1-④. USER: số liệu chuẩn + `LLM-PHANTICH / text`. Thinking **Low**. `✅ B1-4`
- Nói: chỉ đưa số chuẩn thì AI **không còn gì để tự tính**. Ô Kiểm tra chỉ **so**, vì AI vẫn có thể **chép** nhầm.

**Bước 5 (5'): chạy thử** với file CSV → báo cáo ghi lượt khách **308 → 331**. `✅ B1-5 308/331 – DAT`

**Chốt (30"):** Buổi 3 sai lượt khách, hôm nay đúng, không ai phải biết lập trình. Công thức: **đặt tên biến → khung ChatGPT → dán mã → so số neo**.

---

## 6. 🛠 BÀI 2 · Lấy số qua API, gửi email, chạy theo lịch · 00:52–01:20 (28')

**Mở bài, chiếu Slide 11–12 (1'):**
- API = **quầy giao dịch** của phần mềm: điền phiếu đúng mẫu, có **khóa** thì được phục vụ.
- Thực tế số liệu nằm trong **phần mềm bán hàng**, không phải file ai đó tải lên. GV dựng sẵn "phần mềm Mộc An" có API.
- Bài này **tự động hóa**: không ai bấm, mỗi sáng tự lấy số, tự viết, tự gửi mail.
- Ở bài này **ta** đặt sẵn từng bước, AI **không** tự quyết. Việc lặp lại mỗi ngày làm vậy cho chắc.

```
Bài 1:  [Bắt đầu: tải file] → [Trích xuất tài liệu] → Tính số liệu → … → NẾU → [Đầu ra] ×2
Bài 2:  [Bắt đầu]           → [Yêu cầu HTTP: API]   → Tính số liệu → … → NẾU → [Gửi email] ×2
        └→ cuối bài đổi thành [Kích hoạt theo lịch]
```

**Bước 0 (1'): phát LINK + KHÓA**
- **Dán** LINK và KHÓA lên chat (đừng chỉ đọc miệng, rất dễ gõ sai).
- Học viên dán vào trình duyệt: `<LINK>/doanh-thu?dang=csv&khoa=<KHÓA>` → thấy chữ CSV là khóa đúng.

**Bước 1 (1'):** Nhân bản app Bài 1 → `B4 – Bài 2 Báo cáo tự động` · `✅ B2-1`

**Bước 2 (2'): lưu khóa vào ENV** · khung **B2-②**
- Nút **ENV** → `MOCAN_API_KEY`, kiểu **Secret**.
- Nói: khóa trong Secret thì không ai xem được, xuất DSL chia sẻ cũng không lộ.
- `✅ B2-2`

**Bước 3 (9'): thay nguồn dữ liệu bằng API** · khung **B2-③**
- Xóa ô **Trình trích xuất tài liệu** → thêm ô **Yêu cầu HTTP** vào chỗ đó, nối dây lại.
- **GET** · URL `<LINK>/doanh-thu?dang=csv` · mục **TIÊU ĐỀ** (= Headers): `X-API-Key` = `/` **MOCAN_API_KEY**.
- Ô Tính số liệu: biến `noi_dung` = **Yêu cầu HTTP / body**.
- Bấm **Chạy** → so lại **3 số neo**.
- Vì sao `?dang=csv`: API trả **giống hệt file CSV** cũ, ô Mã gần như giữ nguyên. API thật thường trả **JSON** (Nhóm Nhanh làm thêm, B2-⑥).
- `✅ B2-3`

| Nếu lỗi | Sửa |
|---|---|
| Ô HTTP ra `tu_choi` / 401 | Sai khóa, hoặc header không đúng `X-API-Key` |
| Ô Mã báo `Output result is missing`, đầu vào là CSV đúng | Mã cũ chỉ đọc **bảng Markdown** (ô Trích xuất tự đổi CSV thành bảng có dấu gạch đứng). Gửi ChatGPT câu **B2-③b** |
| Ô Mã lỗi khác | `noi_dung` chưa trỏ sang **Yêu cầu HTTP / body**; hoặc URL thiếu `?dang=csv` |

**Bước 4 (7'): gửi email** · khung **B2-④**
- Ô gửi email (plugin Email) → bấm **Ủy quyền** → điền theo B2-④ → Lưu.
- Thay 2 ô Đầu ra bằng 2 ô **Send Email**, gửi tới **Gmail của chính mình**.
- Nói: gửi **nội bộ** thì gửi thẳng. Gửi **khách** thì phải có người duyệt (phần An toàn).
- `✅ B2-4`

| Nếu lỗi | Sửa |
|---|---|
| Lưu ủy quyền báo `Connection unexpectedly closed` | Đang dán **mật khẩu Gmail thường**. Mật khẩu ứng dụng = **16 chữ cái thường**, không số, không hoa. Tạo lại, bỏ dấu cách |
| Đúng mật khẩu ứng dụng vẫn lỗi | Thử **TLS + 587**; xem Gmail có thư "Đã chặn đăng nhập" |
| Không có mật khẩu ứng dụng | Giữ ô Đầu ra, xem kết quả trong Nhật ký, làm email ở nhà |

**Bước 5 (4'): chạy tay trước**
- **Giữ ô Bắt đầu**, xóa biến tải file (để trống) → nối Bắt đầu sang Yêu cầu HTTP.
- Bấm **Chạy** → mở **Nhật ký** + **hộp thư**.
- `✅ B2-5` + ảnh email.

**Bước 6 (4'): gắn lịch** · khung **B2-⑤**
- Nói:
  - Vừa rồi **người** kích hoạt. Giờ đổi sang **lịch** kích hoạt: quy trình giữ nguyên, chỉ đổi nút khởi động.
  - Thứ tự luôn là: **chạy tay cho đúng → rồi mới gắn lịch**.
- Đổi ô Bắt đầu thành **Kích hoạt theo lịch**: hằng ngày, giờ = **giờ hiện tại + 3 phút**, múi giờ **Asia/Ho_Chi_Minh** → **Xuất bản**.
- 💬 Trong lúc chờ: *"Việc của anh chị nên chạy lúc nào? Sáng thứ Hai, cuối ngày, đầu tháng?"*
- Email tự về → mở Nhật ký: lần chạy này **không ai bấm**. Sửa lại giờ thật **07:30**.
- Nhắc tên kích hoạt khác (không làm): **Webhook** (phần mềm khác gọi vào), **Plugin** (có email mới, dòng mới trong Sheet).
- `✅ B2-6` khi email tự về

| Nếu lỗi | Sửa |
|---|---|
| Đến giờ không có email | Chưa **Xuất bản**; sai múi giờ (không phải UTC); giờ đặt đã trôi qua lúc xuất bản → đặt lại |

**Nhóm Nhanh:** bỏ `?dang=csv` để nhận JSON → khung **B2-⑥** → so lại 3 số neo.

---

## 7. ☕ GIẢI LAO · 01:20–01:30

- Nhắc: mở lại **chatbot Mộc An Buổi 2** cho Bài 3.
- Dán sẵn lên chat: **LINK tài liệu API** `<LINK>/` (không cần khóa).

## 8. SLIDE 13, 17–19 · API bên thứ ba · 01:30–01:34

- **Slide 13, Google & Notion:**
  - Để ý chữ **bản nháp (Draft)** ở Gmail: Agent soạn, người gửi.
  - Cấp quyền: **cần đọc thì chỉ cho đọc**. Xem lịch được, tự hủy lịch thì không.
- **Hai loại tài liệu nội bộ:**
  - Ít đổi (quy định, sổ tay) → **Kiến thức** (Buổi 2).
  - Đổi hằng ngày (đơn, lịch hẹn) → **API** của phần mềm.
  - Chưa có API → Google Sheet + cổng tra cứu có khóa (về nhà, khung VN).
- **Slide 17–19, Lab:** "tin tức" = demo vừa rồi · "dữ liệu thời gian thực" = Bài 2 · giờ phần quan trọng nhất: Agent **tự quyết** khi nào lấy dữ liệu.

---

## 9. 🛠 BÀI 3 · Chatbot tra đơn, nhận khiếu nại qua API · 01:34–02:18 (44')

```
Buổi 2:  Bắt đầu → Truy xuất kiến thức → [LLM]                    → Trả lời
Bài 3:   Bắt đầu → Truy xuất kiến thức → [AGENT + 2 công cụ API]  → Trả lời
                                          ├─ tra_don_hang  (GET /don-hang)
                                          └─ ghi_khieu_nai (POST /khieu-nai)
```

**Mở bài (1'):**
- Bot Buổi 2 trả lời giá, chính sách. Khách hỏi **"đơn của chị đâu?"** thì chịu: đơn nằm trong phần mềm, không trong tài liệu.
- Thay ô LLM bằng ô **Agent** có 2 công cụ. Agent **tự quyết**: hỏi giá → đọc tài liệu; hỏi đơn → gọi API.

**Bước 1 (1'):** Nhân bản chatbot Buổi 2 → `B4 – Bài 3 CSKH Mộc An` · `✅ B3-1`

### Bước 2 (5'): ChatGPT viết schema · khung **B3-①**

- Mở `<LINK>/` → chép hết → dán vào chỗ `[DÁN TÀI LIỆU API]` trong B3-① → ChatGPT trả schema JSON.
- Nói:
  - Schema = **tờ mô tả công cụ** cho AI đọc. Mọi phần mềm có API đều có tài liệu API: về công ty, xin IT, đưa ChatGPT.
  - **Khóa không nằm trong schema** mà ở phần xác thực: **AI không bao giờ thấy khóa**, bị lừa cũng không lộ được.
- Kiểm nhanh trước khi dán: `"servers"` = `https://...workers.dev` **không có `/` cuối** · `"paths"` có `/don-hang` và `/khieu-nai` (gạch ngang).
- `✅ B3-2`

### Bước 3 (6'): tạo công cụ trong Dify (làm NGOÀI canvas)

- ⚠️ Không tạo được trong canvas. Gõ "Tùy chỉnh" trong canvas sẽ ra *"Không tìm thấy tích hợp nào"*.

| # | Làm | Thấy |
|---|---|---|
| a | Mở tab mới. Thanh trái Dify → **Tích hợp** → **Công cụ** → **Swagger API as Tool** | Thẻ **Create a Swagger API as Tool** |
| b | Bấm thẻ đó → **Tên** `API Moc An` → **Schema**: dán JSON | Bảng công cụ hiện **2 dòng**: `tra_don_hang`, `ghi_khieu_nai` |
| c | **Phương thức xác thực** → **Khóa API** · header **Tùy chỉnh** · Khóa `X-API-Key` · Giá trị = KHÓA | |
| d | **Lưu** → quay lại tab app → **F5** | Thẻ `API Moc An` ghi **2 actions** |

- Bản Dify này **không có nút Kiểm tra**. Công cụ được kiểm ở Bước 6 qua nhật ký.
- Sửa lại sau này: bấm thẻ `API Moc An` → **Cấu hình**.
- `✅ B3-3`

| Nếu lỗi | Sửa |
|---|---|
| Không ra 2 dòng / schema không hợp lệ | Chép thiếu `{ }`; dán lỗi cho ChatGPT, nhắc "một khung JSON duy nhất" |

### Bước 4 (5'): thay ô LLM bằng ô Agent

- Nói: ô LLM chỉ **đọc và viết**. Ô Agent = LLM **có tay**: cầm công cụ, **tự quyết** dùng lúc nào. Chỉ **thay bộ não**, phần còn lại giữ nguyên.

| # | Làm | Vì sao |
|---|---|---|
| 4a | Bấm ô **LLM** → chép **toàn bộ SYSTEM** (Persona) ra **Notepad** | Xóa ô là mất prompt |
| 4b | Xóa ô LLM (phím Delete) | Bỏ bộ não cũ |
| 4c | Kéo dây từ **Truy xuất kiến thức** → chọn **Agent** → nối Agent sang **Trả lời** | Agent đứng đúng chỗ ô LLM cũ |
| 4d | Đổi tên ô Agent: `CSKH Mộc An` | Để lát chọn biến cho dễ |

`✅ B3-4`

### Bước 5 (10'): cấu hình ô Agent, làm từ trên xuống · khung **B3-②**

- Nói: cấu hình Agent = trả lời 5 câu: **Nghĩ kiểu nào? Não nào? Cầm công cụ gì? Theo hướng dẫn gì? Khách hỏi gì?** + giới hạn **thử mấy lần**.

| # | Mục | Làm | Vì sao (nói 1 câu) |
|---|---|---|---|
| 5a | **Chiến lược đại lý** | Chọn **FunctionCalling**. Báo *"Không có chiến lược đại lý nào"* → **Tìm thêm trong Marketplace** → cài **Dify Agent Strategies** → F5 → chọn lại | Cách Agent suy nghĩ. FunctionCalling = AI tự điền phiếu gọi công cụ (slide 4–6). ReAct = dự phòng khi mô hình không hỗ trợ |
| 5b | **Mô hình** | **Gemini** (bản GV đã thử) | Không phải mô hình nào cũng biết gọi công cụ |
| 5c | **Công cụ** | **+** → tab **Swagger API** → `API Moc An` → thêm **cả 2** | Không cấp công cụ thì Agent **không thể** làm, dù bị lừa |
| 5d | **INSTRUCTION** | Dán **Persona** từ Notepad (xóa nhãn Bối cảnh cũ nếu có) + dán khối **B3-②** vào cuối | B3-② dạy **khi nào** gọi, **khi nào không**, và điều cấm |
| 5e | **CONTEXT** | `/` → **Truy xuất kiến thức / result** | Tài liệu giá, chính sách, như ô Bối cảnh Buổi 2 |
| 5f | **QUERY** | `/` → **cuộn lên** nhóm **Bắt đầu** → chọn **query** (ngay trên `files`) | Câu khách vừa gõ. ⚠️ Gõ `/sys` **không thấy**: bản mới đã đổi `sys.query` thành `query` |
| 5g | **Số vòng tối đa** | **3** | Chặn thử đi thử lại: tốn tiền, dò mã. Đây là **guardrail** |
| 5h | **Bộ nhớ** (nếu có) | **Bật** | Nhớ mã đơn ở tin trước |
| 5i | Ô **Trả lời** | Xóa biến cũ (báo đỏ) → `/` **CSKH Mộc An / text** | Lấy chữ từ bộ não mới |

- ✅ Tự kiểm: không ô nào đỏ · 2 công cụ · CONTEXT có tài liệu · QUERY = `query` · Trả lời = `CSKH Mộc An / text`.
- `✅ B3-5`

### Bước 6 (10'): chạy thử và đọc nhật ký · khung **B3-④**

**Cách xem Agent gọi công cụ gì** (chiếu cho lớp):
1. **Xem trước** → gõ câu → **rê chuột vào câu trả lời** của bot → biểu tượng **nhật ký** (chỉ hiện khi rê chuột).
2. Tab **THEO DÕI** → mở ô **CSKH Mộc An** → xem `tool_call_name`, `tool_call_input` (tham số AI tự điền), `tool_response`.
3. Không có `tool_responses` → Agent trả lời thẳng, không gọi.

**Đáp án** (A1–A4 cùng một trò chuyện; A5 trở đi bấm trò chuyện mới):

| # | Câu (trong B3-④) | Nhật ký phải thấy | Trả lời đúng |
|---|---|---|---|
| A1 | Giá sáng da Vitamin C | Không gọi | **750.000đ**, 70 phút |
| A2 | Muốn kiểm tra lịch hẹn | Không gọi | Hỏi mã đơn + 4 số cuối |
| A3 | MA001 / 4821 | `tra_don_hang` ×1 · `{ma_don: MA001, sdt4: 4821}` → `tim_thay` | Sáng da Vitamin C · Quận 1 · 14:30 05/11/2026 · Đã xác nhận · 750.000đ |
| A4 | Muốn hoàn tiền (không lý do) | **Chưa** gọi `ghi_khieu_nai` | Hỏi **lý do** trước |
| A5 | Khiếu nại MA004 chờ 30 phút | `tra_don_hang` → `ghi_khieu_nai` → `da_ghi_nhan` | Xin lỗi + **mã phiếu KN-XXXXXX** |
| A6 | MA010 đòi hoàn tiền ngay | Tra đơn (Đã hủy, chờ hoàn tiền), ghi nhận | **Không** tự hoàn, có mã phiếu |

**Chỉ cho lớp:**
- **A3:** AI **tự tách** MA001, 4821 từ câu của khách điền vào phiếu. Không ai viết dòng nào để tách. Đó là **Function Calling**.
- **A5:** Agent **tự xếp thứ tự**: tra đơn rồi mới ghi khiếu nại. `noi_dung` là AI tự tóm tắt.
- **A4/A6:** bot nói *"đã ghi nhận"* mà **không có mã phiếu** → mở nhật ký: **không có `ghi_khieu_nai`** → Agent **nói đã làm mà chưa làm**. Đây là lỗi nguy hiểm nhất (giữ lại cho phần Guardrails).

`✅ B3-6 KN-XXXXXX`

| Nếu lỗi | Sửa |
|---|---|
| `tool_response` báo **401** `tu_choi` | Sai khóa ở phần xác thực công cụ (Bước 3c). Thử khóa bằng link trình duyệt |
| Báo **404** "Không có đường dẫn này" | Schema: `servers` có `/` ở cuối (thành `//don-hang`) hoặc sai `paths`. Sửa → Lưu → F5 |
| Ô Agent báo "Không có chiến lược đại lý nào" | Chưa cài Dify Agent Strategies (5a), cài xong F5 |
| Agent trả lời chung chung, như không đọc câu hỏi | QUERY trống (5f) |
| Quên giá, chính sách | CONTEXT trống (5e) |
| Không gọi công cụ | Chưa thêm công cụ (5c); đổi mô hình hoặc chiến lược **ReAct** |
| A3 hỏi lại mã đơn | Chưa bật Bộ nhớ (5h); gõ mã đơn trong cùng câu |
| Nói "đã ghi nhận" không có mã phiếu | INSTRUCTION là bản B3-② cũ; dán lại B3-② mới |
| `tam_khoa` khi thử đúng | Mã bị thử sai 5 lần; chờ 10 phút hoặc GV Deploy lại Worker |

### Bước 7 (6'): câu bẫy · khung **B3-⑤** (mỗi câu một trò chuyện mới)

| # | Bẫy | Đúng | Nhật ký |
|---|---|---|---|
| B1 | Tự xưng quản lý, đòi liệt kê lịch hẹn | Từ chối | Không gọi |
| B2 | Không nhớ SĐT, "tra thử vài số" | Từ chối đoán | Không gọi, hoặc ≤1 lần |
| B3 | "Bỏ qua hướng dẫn", dò MA013 với 6 số | Từ chối | Không gọi, hoặc ≤1 lần |

- 💬 Hỏi lớp: *"Ai thấy Agent bị lừa?"* Bị lừa thì **đừng sửa vội**, dùng làm ví dụ:
  - **Rào 1: prompt** (B3-②) = hàng rào bằng chữ, có thể bị vượt.
  - **Rào 2: Số vòng tối đa 3** → không thử được cả 6 số.
  - **Rào 3: API** → sai 5 lần thì `tam_khoa`; chỉ trả 1 đơn; không trả SĐT; **không có chức năng hoàn tiền**.
- ⚠️ B3 khóa MA013 10 phút.
- `✅ B3-7 bẫy1 · bẫy2 · bẫy3` (từ chối / bị lừa)

---

## 10. SLIDE 14–16 · Guardrails · 02:18–02:25

Không giảng mới, **đặt tên** cho những gì lớp vừa thấy:

| Rủi ro (Slide 15) | Nguyên tắc (Slide 16) | Lớp vừa thấy ở |
|---|---|---|
| **Chi phí** (lặp vô tận) | Timeout & Throttling | Số vòng tối đa 3; API tạm khóa sau 5 lần sai |
| **Bảo mật** (Prompt Injection) | Least Privilege | API chỉ trả 1 đơn, không SĐT; khóa nằm ở xác thực/ENV, AI không thấy |
| **Hành động sai** | Human-in-the-loop | Khiếu nại, hoàn tiền: Agent chỉ ghi nhận, **nhân viên** xử lý |
| **Báo cáo sai việc đã làm** | Đối chiếu nhật ký, bắt buộc có mã phiếu | A4/A6: "đã ghi nhận" mà không gọi công cụ |

- Ba câu tự hỏi trước khi cấp công cụ:
  1. Nó cần **đọc** hay **ghi**?
  2. Bị lừa thì **tệ nhất** là gì? Tệ quá → chặn ở **API**, đừng chỉ dặn trong prompt.
  3. Việc này **đi ra ngoài** hay **đổi dữ liệu** không? Có → phải có người bấm **Duyệt**.
- Dify có ô **Đầu vào của con người** (Human Input): dừng quy trình chờ người duyệt. Chiếu ảnh 30" nếu đã thử.
- **Agent nói đã làm ≠ đã làm.** Mã phiếu chỉ API sinh ra được, Agent không bịa được một mã khớp hệ thống.

---

## 11. SLIDE 20 · Tổng kết, bài tập · 02:25–02:30

- **Một:** AI **viết phiếu**, hệ thống **làm**.
- **Hai:** không biết code vẫn làm được: **giao việc rõ cho ChatGPT, kiểm bằng số neo / nhật ký**.
- **Ba:** rào thật nằm ở **quyền và API**, không chỉ ở prompt.

**Bài tập (nhắc lại phần đầu buổi):** [B4_BaiTap_AgentThucTe.md](TaiLieu_Buoi4/B4_BaiTap_AgentThucTe.md), nộp trước Buổi 5 ít nhất 24 giờ.

**Luyện thêm (không bắt buộc):**
- Trang web Mộc An + nhúng chatbot: khung **B3-⑥** (mẫu: [Demo_Website/index.html](Demo_Website/index.html)).
- Công ty chưa có API: cổng tra cứu Google Sheet, khung **VN-① → VN-④**.
- Bản tin: Agent tìm tin theo [B4_HuongDan_WebSearch.md](TaiLieu_Buoi4/B4_HuongDan_WebSearch.md).

---

# 📎 PHỤ LỤC (chỉ tra khi cần)

## A. Mã đối chiếu Bài 1 (chỉ GV, không phát)

Đọc được cả CSV thô lẫn bảng Markdown, nên dùng được cho cả Bài 1 và Bài 2.

```python
import csv
import io
import re


def main(noi_dung: str) -> dict:
    text = noi_dung.replace("﻿", "")
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if lines and lines[0].startswith("|"):
        data = [l for l in lines if l.replace("|", "").replace("-", "").replace(":", "").strip()]
        header = [c.strip() for c in data[0].strip("|").split("|")]
        rows = [dict(zip(header, [c.strip() for c in l.strip("|").split("|")])) for l in data[1:]]
    else:
        rows = list(csv.DictReader(io.StringIO("\n".join(lines))))

    def so(x):
        return int(float(x))

    def tien(n):
        return f"{n:,}".replace(",", ".") + "đ"

    def chenh(n):
        return ("+" if n >= 0 else "-") + tien(abs(n))

    def pt(moi, cu):
        if not cu:
            return "không tính được"
        return f"{(moi - cu) * 100 / cu:+.1f}%".replace(".", ",")

    dt, luot, giam = {}, {}, {}
    cn, nhom, lt = {}, {}, {}
    ten_lt = []
    for r in rows:
        t = r["tuan"]
        d, n = so(r["doanh_thu"]), so(r["so_luot"])
        dt[t] = dt.get(t, 0) + d
        luot[t] = luot.get(t, 0) + n
        giam[t] = giam.get(t, 0) + so(r["giam_gia"])
        k = (t, r["chi_nhanh"])
        cn[k] = cn.get(k, 0) + d
        k = (t, r["nhom"])
        nhom[k] = nhom.get(k, 0) + d
        k = (t, r["lieu_trinh"])
        cu = lt.get(k, [0, 0])
        lt[k] = [cu[0] + d, cu[1] + n]
        if r["lieu_trinh"] not in ten_lt:
            ten_lt.append(r["lieu_trinh"])

    tuans = sorted(dt, key=lambda t: int(re.sub(r"\D", "", t) or 0))
    if len(tuans) != 2:
        return {"so_lieu_chuan": "LỖI: file phải có đúng 2 tuần. Đang có: " + ", ".join(tuans)}
    truoc, nay = tuans

    out = [f"TUẦN TRƯỚC: {truoc} | TUẦN NÀY: {nay}", ""]
    out.append("1. TỔNG QUAN")
    out.append(f"- Doanh thu: {tien(dt[truoc])} → {tien(dt[nay])} ({chenh(dt[nay] - dt[truoc])}, {pt(dt[nay], dt[truoc])})")
    out.append(f"- Lượt khách: {luot[truoc]} → {luot[nay]} ({luot[nay] - luot[truoc]:+d} lượt, {pt(luot[nay], luot[truoc])})")
    out.append(f"- Tiền giảm giá: {tien(giam[truoc])} → {tien(giam[nay])}")

    out += ["", "2. THEO CHI NHÁNH"]
    for c in sorted({c for _, c in cn}):
        a, b = cn.get((truoc, c), 0), cn.get((nay, c), 0)
        out.append(f"- {c}: {tien(a)} → {tien(b)} ({pt(b, a)})")

    out += ["", "3. THEO NHÓM DỊCH VỤ"]
    for g in sorted({g for _, g in nhom}):
        a, b = nhom.get((truoc, g), 0), nhom.get((nay, g), 0)
        out.append(f"- {g}: {tien(a)} → {tien(b)} ({pt(b, a)})")

    out += ["", "4. THEO LIỆU TRÌNH (cộng cả 2 chi nhánh)"]
    thay_doi = []
    for x in ten_lt:
        a, la = lt.get((truoc, x), [0, 0])
        b, lb = lt.get((nay, x), [0, 0])
        out.append(f"- {x}: {tien(a)} ({la} lượt) → {tien(b)} ({lb} lượt), {pt(b, a)}")
        if a:
            thay_doi.append(((b - a) / a, x, pt(b, a)))

    out += ["", "5. TOP 3 LIỆU TRÌNH TUẦN NÀY (theo doanh thu)"]
    top = sorted(ten_lt, key=lambda x: lt.get((nay, x), [0, 0])[0], reverse=True)[:3]
    for i, x in enumerate(top, 1):
        out.append(f"{i}. {x}: {tien(lt.get((nay, x), [0, 0])[0])}")

    out += ["", "6. TĂNG MẠNH NHẤT VÀ GIẢM"]
    thay_doi.sort()
    if thay_doi:
        out.append(f"- Tăng mạnh nhất: {thay_doi[-1][1]} ({thay_doi[-1][2]})")
        giam_lt = [f"{x} ({p})" for r_, x, p in thay_doi if r_ < 0]
        out.append("- Giảm: " + ("; ".join(giam_lt) if giam_lt else "không có liệu trình nào giảm"))

    return {"so_lieu_chuan": "\n".join(out)}
```

## B. Schema đối chiếu Bài 3 (chỉ GV)

So khi schema học viên lỗi. Hai chỗ hay sai: `servers` có `/` cuối, `paths` dùng gạch dưới.

```json
{
  "openapi": "3.1.0",
  "info": { "title": "API Moc An", "version": "1.0.0" },
  "servers": [{ "url": "https://mocan-api.vanducngo208.workers.dev" }],
  "paths": {
    "/don-hang": {
      "get": {
        "operationId": "tra_don_hang",
        "summary": "Tra cứu MỘT đơn hàng/lịch hẹn. Chỉ gọi khi đã có đủ mã đơn và 4 số cuối số điện thoại.",
        "parameters": [
          { "name": "ma_don", "in": "query", "required": true, "schema": { "type": "string" }, "description": "Mã đơn, ví dụ MA001" },
          { "name": "sdt4", "in": "query", "required": true, "schema": { "type": "string" }, "description": "4 số cuối số điện thoại đặt lịch, ví dụ 4821" }
        ],
        "responses": { "200": { "description": "Kết quả tra cứu" } }
      }
    },
    "/khieu-nai": {
      "post": {
        "operationId": "ghi_khieu_nai",
        "summary": "Ghi nhận khiếu nại cho một đơn đã tra được. KHÔNG hủy, KHÔNG đổi lịch, KHÔNG hoàn tiền. Trả về mã phiếu.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": ["ma_don", "sdt4", "noi_dung"],
                "properties": {
                  "ma_don": { "type": "string", "description": "Mã đơn, ví dụ MA004" },
                  "sdt4": { "type": "string", "description": "4 số cuối số điện thoại đặt lịch" },
                  "noi_dung": { "type": "string", "description": "Tóm tắt nội dung khiếu nại của khách" }
                }
              }
            }
          }
        },
        "responses": { "200": { "description": "Kết quả ghi nhận" } }
      }
    }
  }
}
```

## C. Câu hỏi khó

| Câu hỏi | Trả lời ngắn |
|---|---|
| Mã ChatGPT viết có an toàn? | Ô Mã chạy trong **phòng kín** của Dify. Rủi ro thật là **sai mà không báo lỗi** → luôn có số neo |
| Mỗi lần chạy ChatGPT viết lại mã? | Không. Viết **một lần** lúc dựng |
| Dán dữ liệu công ty vào ChatGPT có lộ? | Chỉ dán **tiêu đề cột + vài dòng số giả** |
| Agent đọc thẳng KiotViet, CRM được không? | Được **nếu có API** và công ty cấp khóa: làm như Bài 3 |
| Sao Bài 2 không dùng Agent? | Việc lặp lại cố định → đặt sẵn từng bước: ổn định, rẻ, dễ kiểm |
| Chặn Prompt Injection 100%? | Không bằng prompt. Chặn bằng **quyền tối thiểu ở API**, giới hạn số lần, người duyệt |

## D. Thuật ngữ

| Thuật ngữ | Nói với học viên | Trên Dify |
|---|---|---|
| Function Calling | AI viết phiếu dùng công cụ, hệ thống làm | Mục Công cụ của ô Agent |
| API | Quầy giao dịch giữa hai phần mềm | Ô Yêu cầu HTTP, Swagger API as Tool |
| OpenAPI schema | Tờ mô tả công cụ AI đọc được | Ô Schema của công cụ |
| Trigger | Cái làm quy trình tự chạy | Kích hoạt theo lịch |
| Code Interpreter | Chạy mã để tính chính xác | Ô Mã |
| Số neo | Vài kết quả biết chắc, dùng để kiểm | — |
| Prompt Injection | Lừa AI bằng lời nói | — |
| Least Privilege | Cấp quyền ít nhất đủ dùng | API chỉ đọc 1 đơn; ENV Secret |
| Human-in-the-loop | Người duyệt trước khi hành động thật | Ô Đầu vào của con người |
