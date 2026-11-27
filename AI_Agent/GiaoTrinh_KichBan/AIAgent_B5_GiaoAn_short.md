# B5 · Bản màn hình phụ

> Bản đầy đủ: [AIAgent_B5_GiaoAn.md](AIAgent_B5_GiaoAn.md) · Slide **1, 6, 7, 8, 20** · Học viên **không gõ theo**, sau buổi nhập file `.ifpkg`
> **Mỗi app 6 bước:** ① Mục tiêu · ② Cùng ngách · ③ Yêu cầu (vào · việc · ra) · ④ Sơ đồ · ⑤ Đối chiếu Dify · ⑥ Demo

| Mốc | Phần | App |
|---|---|---|
| 00:00 | 1. Mở đầu + cách học · slide 1 | |
| 00:04 | 2. Slide 6, 7, 8 | |
| 00:09 | 3. **Nam** · Agent tổng | `1_Nam_Agent` |
| 00:22 | 4. **Hiến** · ticket IT (GV nhận xét) + Dify/n8n + Thịnh 30" | draw.io + PDF |
| 00:35 | 5. **Khoa** · CSKH bán thêm | `3_Khoa` |
| 00:46 | 6. **Phước** · nhắc việc theo giờ | `4_Phuoc` |
| 01:01 | ☕ | |
| 01:08 | 7. **Huy Minh** · tồn kho + biểu đồ | `5_HuyMinh`, `_NangCao` |
| 01:21 | 8. Nhập app về máy | dự phòng |
| 01:27 | 9. Hỏi đáp PDF + bài tập | |
| 01:31 | 10. Tổng kết · slide 20 | |
| 01:41 | Hỏi đáp → **về sớm** | |

Hiến về sớm → dạy suất 2 lúc 00:09. Trễ → Phước 10', Huy Minh 8'.

---

## 1. MỞ ĐẦU (4')
- Điểm danh B5. Persona · Kiến thức · Quy trình · Công cụ = **nhân viên ảo giao việc được**.
- Câu bạn Nam: **Agent tổng phân việc được không?** + 5 Agent theo nhu cầu lớp.
- **"Không cần gõ theo. Nhìn: mỗi ô làm gì, vì sao. Cuối buổi nhập file về."**
- 6 bước mỗi app. 💬 *Chatbot hay Quy trình?*

## 2. SLIDE 6–7–8 (5')
- 6: 1 Agent = trợ lý đa năng · nhiều Agent = văn phòng.
- 7: làm nhiều Agent = làm **quản lý**.
- 8: Router = **Agent tổng** = Phân loại câu hỏi · Worker = **Agent con** = LLM / công cụ / ô không AI · Reviewer bỏ.
- **"Đừng vội chia nhiều Agent."**

---

## 3. NAM (13') · `1_Nam_Agent`

> **🎯 Mục tiêu:** một khung chat cho mọi việc của Nam: hỏi tin thị trường, nhờ ghi nhớ việc, hỏi lại việc đã ghi. Trả lời câu "có Agent tổng phân việc được không?".
> **🤖 Agent:**
> - Chatbot (Dòng trò chuyện), Nam nhắn, bot trả lời
> - 1 **Agent tổng** + 2 Agent con có AI (Tin tức, Nhắc việc) + 2 nhánh **không AI** (Ghi nhớ, Khác) → **3 ô AI**
> - Nhớ bằng sổ `ghi_nho` (biến hội thoại), chỉ sống trong một cuộc trò chuyện
>
> **🔀 Flow (mở canvas, đi trái → phải):**
> 1. **Bắt đầu**: nhận câu Nam gõ (`sys.query`)
> 2. **Agent tổng** (Phân loại câu hỏi): đọc câu, chọn 1 trong 4 ngăn, **không trả lời**
> 3. Ngăn **Tìm tin**: Tavily tìm web → Agent Tin tức tóm tắt, mỗi ý có nguồn → Trả lời
> 4. Ngăn **Ghi nhớ**: Trình gán biến chép câu vào sổ (**Nối thêm**) → Trả lời "Đã ghi nhớ…"
> 5. Ngăn **Hỏi lại**: Agent Nhắc việc đọc sổ → Trả lời
> 6. Ngăn **Khác**: Trả lời viết sẵn
> 7. Góc trên phải: nút **Biến hội thoại** → sổ `ghi_nho`
① Một khung chat, nhiều loại yêu cầu → Agent tổng chia việc
② Chatbot nhiều loại câu hỏi · khung của suất Khoa
③ 3 việc theo giờ → **không cần** Agent tổng (suất Phước) · trợ lý ghi nhớ → **cần**. Gmail: được, thử hộp thư phụ
④ `Agent tổng → Tìm tin (Tavily → LLM) · Ghi nhớ (gán biến, KHÔNG AI) · Hỏi lại (LLM đọc sổ) · Khác (câu viết sẵn)`
⑤ Biến hội thoại `ghi_nho` **Array[String]** · Phân loại 4 lớp, *"Chỉ chọn lớp, không trả lời"*, Bộ nhớ bật · Tavily `query = sys.query`, 5 kết quả · Gán biến **Nối thêm** (không Mở rộng) · 3 ô AI
⑥ Mở bảng biến hội thoại:
1. `Ghi nhớ giúp mình: chiều thứ Năm họp với nhà cung cấp bao bì` → sổ 1 dòng, không LLM
2. `Ghi nhớ: gửi báo giá cho khách Phú Thành trước thứ Sáu` → 2 dòng
3. `Tuần này mình có những việc gì?` → đúng 2
4. `Hôm nay giá vàng trong nước thế nào?` → có nguồn

**Bẫy:** `Nhắc mình thứ Sáu gọi lại cho khách Phú Thành` → Hỏi lại → Theo dõi → dán **bản 2** (Notepad) → Ghi nhớ. *"Sửa mô tả, không đổi AI đắt hơn."*
**Nhớ lâu:** trò chuyện mới → sổ trắng → *"Google Sheet qua HTTP; tự nhắc = suất Phước."*
**Nhập về:** mô hình 3 ô · plugin Tavily + khóa

---

## 4. HIẾN (10') · không chạy · PDF trang 2 + ảnh canvas + draw.io

> **🎯 Mục tiêu:** tự động tiếp nhận ticket IT, phân loại, chẩn đoán, đề xuất cách xử lý; **admin duyệt** rồi mới làm; ghi lại mọi bước.
> **🤖 Agent:**
> - Quy trình doanh nghiệp, chạy mỗi khi có ticket mới (không có khung chat)
> - Agent tổng 8 lớp + Autre · **một** LLM chẩn đoán dùng chung, đổi tài liệu theo lớp (không dựng 7 Agent con)
> - 3 lớp an toàn: che dữ liệu · người duyệt · nhật ký · **hiện mới làm tới bước phân loại**
>
> **🔀 Flow (chiếu draw.io, đi theo số, màu = đã làm / chưa làm):**
> 1. **Webhook** nhận ticket → **HTTP** đọc chi tiết ticket
> 2. **Mã** che dữ liệu cá nhân *(chưa có trong Dify)*
> 3. **Phân loại câu hỏi** 8 lớp + Autre → **Mã** tách tên lớp *(đã làm, dừng ở đây)*
> 4. **Truy xuất kiến thức** theo lớp → **LLM** chẩn đoán: nguyên nhân, các bước, mức rủi ro
> 5. **Mã** đọc mức rủi ro → **NẾU/NGƯỢC LẠI** 3 hướng (luật quyết, không phải AI)
> 6. **Đầu vào của con người**: admin duyệt → **HTTP** ghi lại vào GLPI + nhật ký
① Từ ý tưởng → sơ đồ · đã làm / còn thiếu
② Quy trình nội bộ có người duyệt
③ *"AI đọc và đề xuất · con người quyết · hệ thống ghi lại"*
④ tiếp nhận = Webhook + HTTP + **Mã che dữ liệu** · phân loại = **Phân loại 8 lớp + Autre** · Agent chuyên môn = Truy xuất theo lớp → **1** LLM chẩn đoán · rủi ro → **NẾU** 3 hướng · duyệt = **Đầu vào của con người** · ghi lại = HTTP GLPI · local = Docker + Ollama
⑤ Đã có: ô Phân loại + Mã tách lớp, **chỉ ra tên lớp rồi dừng** · che dữ liệu: **có trong báo cáo, chưa có trong Dify**
Lát: **0** CLASS 8 nối thẳng Đầu ra (rỗng) · **1** Mã che · **2** Kiến thức nhãn trùng ký tự · **3** Truy xuất → LLM · **4** Mã rủi ro → NẾU · **5** 20 ticket giả · **6** người duyệt · 7–9 triển khai. *"Tuần này lát 0, 1."*
⑥ Không chạy. *"Cùng khung bạn Nam + che dữ liệu, người duyệt, nhật ký."*

**Dify hay n8n (2'):** lớp học chatbot + quy trình → Dify tối ưu dạy · quy trình: **cả hai được** · Dify mạnh **truy xuất dữ liệu**, n8n mạnh **kết nối hệ thống** · *"quan trọng là vẽ được bản vẽ."*
**Thịnh (30", không chiếu):** *Claude Skill, 4 chuyên gia soát hồ sơ, người dùng tự quyết từng mục; đã áp dụng hết, sâu hơn; tài liệu nội bộ nên không chiếu, góp ý qua email.*
⚠️ Không: tên công ty · "hợp đồng/báo giá/đấu thầu" · tên phòng · **con số ngưỡng** · mã biểu mẫu, số bước, phiên bản

---

## 5. KHOA (11') · `3_Khoa`

> **🎯 Mục tiêu:** chatbot chăm sóc khách Mộc An Spa: tư vấn **đúng giá**, bán thêm **đúng lúc** (lên gói, mua kèm, vừa túi tiền); khách bực thì xin lỗi, **không bán**.
> **🤖 Agent:**
> - Chatbot (Dòng trò chuyện), có bộ nhớ để hiểu "làm thêm cái đó"
> - 1 **Agent tổng** + 3 Agent con có AI (Tư vấn, Bán thêm, Vừa túi tiền) + 1 nhánh viết sẵn (Khiếu nại) → **4 ô AI**
> - Giá, ưu đãi **chỉ** lấy từ Kiến thức (bảng giá + chính sách)
>
> **🔀 Flow (mở canvas, đi trái → phải):**
> 1. **Bắt đầu**: nhận tin khách (`sys.query`)
> 2. **Truy xuất kiến thức**: tìm 3 đoạn bảng giá liên quan, **tra 1 lần, dùng chung**
> 3. **Agent tổng**: chọn giai đoạn của khách: Tư vấn · Đã chọn · Chê đắt · Khiếu nại
> 4. 3 nhánh đầu: mỗi **LLM** đọc **Ngữ cảnh** (đoạn bảng giá) → Trả lời. Mở **Agent Bán thêm** → đọc **LUẬT GỢI Ý**
> 5. Nhánh **Khiếu nại**: Trả lời viết sẵn, **không AI**
① CSKH bán thêm **đúng lúc** · khung bạn Nam + tài liệu
② **Tuyết Minh, Mạnh Dân, Tấn Đạt, Hồng Ân, Phạm Long, Đào Nghị Tấn** (bỏ nhánh bán thêm) · **Tùng, Mai Thanh Đạt, Song Kim** (tra cứu, câu nhạy cảm → viết sẵn)
③ Up = lên gói · Cross = mua kèm · Down = **một** lựa chọn rẻ hơn. Hỏi Khoa: kênh nào, sản phẩm hay dịch vụ? Mộc An, *"thay tài liệu, giữ khung"*
④ `Truy xuất (1 lần) → Agent tổng → Tư vấn · Đã chọn · Chê đắt (3 LLM) · Khiếu nại (viết sẵn)` · *"1 prompt làm hết → bán thêm sai lúc"*
⑤ Kiến thức `Mộc An` 2 file · Truy xuất `sys.query`, Top K 3 · Agent tổng 4 lớp có ví dụ, *"vừa phàn nàn vừa hỏi giá → Khiếu nại"*, Bộ nhớ bật · 3 LLM **NGỮ CẢNH = result** · **đọc LUẬT GỢI Ý** (1 gợi ý · không áp lực · không cộng dồn · nhu cầu > tiết kiệm > doanh thu)
⑥
1. `Da mình khô, bong nhẹ quanh mũi, nên làm gì?` → Cấp ẩm 600.000đ
2. `Ok, mình đặt Cấp ẩm thứ Ba lúc 10h nhé` → **giờ vàng 15%**, không bán thêm
4. `Tính ra hơi đắt, có gì rẻ hơn không?` → **một** lựa chọn 450.000đ
5. `Lần trước nhân viên làm mình đau, mình muốn phản ánh` → viết sẵn, **không LLM**

Rủi ro: bịa giá → giá chỉ từ tài liệu. **Nhập về:** mô hình 4 ô · **tạo lại Kiến thức**, chọn lại ô Truy xuất

> 🔁 *"Chatbot cần Agent tổng. Giờ quy trình tự chạy: không cần."*

---

## 6. PHƯỚC (15') · `4_Phuoc`

> **🎯 Mục tiêu:** mỗi giờ tự nhắc cả đội qua Telegram: việc **đến hạn trong 1 giờ tới**, việc **vừa trễ**, việc **còn lại hôm nay**. Giờ không có việc thì **im lặng**.
> **🤖 Agent:**
> - Quy trình **tự chạy theo lịch**, không ai bấm
> - **Không Agent tổng**, chỉ **1 ô AI** (soạn tin). Lọc theo giờ là phép tính → ô Mã
> - Dữ liệu ở **Google Sheet** (cả đội cùng sửa), gửi qua **bot Telegram**; link và token cất trong **ENV Secret**
>
> **🔀 Flow (mở canvas, đi trái → phải):**
> 1. Góc trên: nút **ENV** → 4 biến (không bấm hiện Secret)
> 2. **Kích hoạt theo lịch**: mỗi giờ, phút 00
> 3. **HTTP GET** đọc Sheet → Google trả **một file** → **Trình trích xuất** đổi file thành chữ
> 4. **Mã**: bỏ việc Xong, chia 3 nhóm, gom theo người, báo `co_viec`
> 5. **NẾU** `co_viec` = `co` → **LLM** soạn tin → **HTTP POST** gửi Telegram → Đầu ra (status 200)
> 6. **NGƯỢC LẠI** → Đầu ra, dừng: **không gọi AI, không gửi tin**
Mở sẵn: Sheet `CongViecGio` (V002 Chưa làm) · Telegram Desktop · `NGAY_THU` = `2026-11-06 09:00` · **không hiện Secret**

① Mỗi giờ đọc Sheet, nhắn Telegram việc sắp hạn, vừa trễ
② **Nam** (17h, thứ Sáu ai nhắc) · **Tấn Hoàng** (8h nội quy) · **Cường, Yến Oanh** (tin sáng, đổi ô đọc web)
③ Vào: Sheet 5 cột · Việc: bỏ Xong, 3 nhóm **1 giờ tới · quá hạn 24h · còn lại hôm nay** · Ra: tin quản lý + từng người · **không việc = không gửi**
④ `Lịch → HTTP Sheet → Trích xuất → Mã → NẾU → LLM → HTTP Telegram` · **không Agent tổng · 1 ô AI · NẾU chặn**
⑤ ENV 4 biến (2 Secret) · Lịch **Hằng giờ phút 00**, Asia/Ho_Chi_Minh, chỉ bản **Xuất bản** chạy · HTTP **GET** `SHEET_URL` · Trích xuất `files` (body rỗng là đúng) · Mã ra `danh_sach_nhac`, `co_viec` · NẾU `co_viec là co` · LLM không Markdown · HTTP **POST** URL = **chỉ nhãn** `TELEGRAM_SEND_URL`, form `chat_id`, `text`
Sheet: **cột hạn Văn bản thuần túy** · **ai có link, Người xem** (giả) · **link CSV**
Telegram: @BotFather → token · nhắn bot → getUpdates → chat_id · cất Secret

| Lấy | Cách | Lỗi |
|---|---|---|
| Link CSV | ID giữa `/d/` và `/edit` → `…/d/<ID>/gviz/tq?tqx=out:csv&sheet=CongViecGio&headers=1` | link chia sẻ → HTML |
| Token | @BotFather `/newbot` → `https://api.telegram.org/bot<TOKEN>/sendMessage` vào Secret | gõ tay `https://` → lỗi URL · lộ → `/revoke` |
| chat_id | Start, nhắn bot → `…/bot<TOKEN>/getUpdates` → `"chat":{"id":…` | `[]` chưa nhắn · `409` webhook · nhóm số âm |

⑥
- **Chạy:** 09:00 06/11 · **V002 Hải** trong 1 giờ · **V001 Lan** trễ 30' · **3** còn lại · khối Lan/Hải/Tuấn · 1 LLM
- **Sống:** V002 → `Xong` → chạy lại → mất V002
- **Không việc:** `2026-11-05 20:00` → không tin, dừng ở NẾU
- **Hẹn thật:** `bay_gio` · phút = hiện tại + 3 · **Xuất bản** → giơ điện thoại
- Rủi ro: link công khai chỉ dữ liệu giả · trạng thái "Xong" cố định · `/revoke`

**Nhập về:** mô hình · Sheet + bot riêng · **4 ENV** · Xuất bản. Tin không về: Nhật ký → status 404/401/400. **Sau buổi: tắt lịch.**

---

## ☕ 01:01 · mở `5_HuyMinh`, Notepad CSV

## 7. HUY MINH (13') · `5_HuyMinh` → `5_HuyMinh_NangCao`

> **🎯 Mục tiêu:** đọc file xuất từ phần mềm bán hàng, ra **báo cáo tồn kho đọc trong 1 phút** cho chủ cửa hàng: bán chạy, hàng ế, tồn nhiều, gợi ý nhập theo mùa vụ; bản nâng cao **có biểu đồ**.
> **🤖 Agent:**
> - Quy trình, chạy khi tải file lên (sau này có thể chạy 7h sáng như bài Phước)
> - **Không Agent tổng** (4 việc = 4 quy trình riêng), **1 ô AI** chỉ viết lời
> - **Máy tính tính, AI viết**: mọi con số và cả biểu đồ đều do ô Mã làm
>
> **🔀 Flow (mở canvas, đi trái → phải):**
> 1. **Bắt đầu**: tải file bán hàng + gõ ngày báo cáo
> 2. **Trình trích xuất**: file → chữ
> 3. **Mã**: tính 6 mục (tổng · top 3 · lâu không bán · tồn nhiều · cùng kỳ · mùa vụ) → `so_lieu`
> 4. **LLM** viết báo cáo: **chỉ chép số**, mùa vụ ghi "chủ cửa hàng quyết"
> 5. **Đầu ra** `bao_cao`
> 6. Mở `_NangCao`: ô Mã ra thêm `bieu_do` → ô **Mẫu** ghép báo cáo + biểu đồ → Đầu ra
① File phần mềm → báo cáo tồn kho + biểu đồ · **máy tính tính, AI viết**
② **Tấn Hoàng** (KiotViet), **Phạm Long, Song Kim, Xuân Minh** · **Thịnh, Minh Đức** (KPI) · **Hùng, Nhơn** (luật → Mã)
③ Hỏi: phần mềm xuất Excel? 4 việc → **4 quy trình riêng**, không Agent tổng · 6 mục: tổng · top 3 · lâu không bán ≥60 · tồn nhiều >90 · cùng kỳ · mùa vụ
④ `Bắt đầu (file, ngày) → Trích xuất → Mã (MỌI số) → LLM (chỉ viết) → Đầu ra` · *"AI cộng trừ hay sai mà rất tự tin"*
⑤ Bắt đầu: `file_ban_hang` Tệp đơn, `ngay_bao_cao` · Mã ra `so_lieu` · LLM *"CHỈ dùng số trong SỐ LIỆU"*, mùa vụ *"chủ cửa hàng quyết"* · Đầu ra `bao_cao` · *"Mã nhờ ChatGPT viết, Hỏi đáp mục E"*
⑥ `B5_BanHang_TonKho.csv`, `2026-11-05`:
- Theo dõi Mã: **134** (135) · top 1 **Bình giữ nhiệt 60** · **Quạt đứng 77 ngày**
- Báo cáo: nhập **Nồi chiên 68 · Quạt sưởi 31 · Chăn điện 15**, người quyết
- Sửa tồn Bình giữ nhiệt 150 → **500** → tồn nhiều **~250 ngày**
- Nối Phước: lịch 7h + Sheet → … → Telegram

**Nâng cao `_NangCao` (2'):** Mã thêm `bieu_do` (cột đôi bán 30 ngày / cùng kỳ) · ô **Mẫu** gộp → Đầu ra · Bình giữ nhiệt **60** (50) · Nồi chiên **40** (35) · Máy xay **15** (18). *"Máy tính tính, máy tính vẽ, AI chỉ viết lời."* Không hiện → ảnh.
**Nhập về:** chỉ đổi mô hình · **thử app này trước**

---

## 8. NHẬP APP (6') · cửa sổ dự phòng
Studio → **Nhập từ file** → `.ifpkg` → mô hình từng ô AI → **Danh sách kiểm tra = 0** → chạy câu thử CSV

| App | Sửa |
|---|---|
| `5_HuyMinh`, `_NangCao` | mô hình (thử trước) |
| `1_Nam_Agent` | mô hình · Tavily + khóa |
| `3_Khoa` | mô hình · **tạo lại Kiến thức** |
| `4_Phuoc` | mô hình · Sheet + bot · **4 ENV** · Xuất bản |

Gói miễn phí **5 app**: xóa bớt hoặc chỉ nhập app gần việc mình.

## 9. HỎI ĐÁP PDF + BÀI TẬP (4')
- `B5_HoiDap_ThuongGap.pdf`: ô Mã khi không biết code · ô HTTP, thông tin lấy ở đâu · Sheet · Telegram · lịch · biểu đồ. *"Kẹt thì mở file này trước."*
- Nộp **1 PDF** 1–3 trang: **6 câu** (việc, ai dùng · chatbot/quy trình · dữ liệu vào · kết quả đi đâu, ai duyệt · bước nào AI · vướng đâu) + **ảnh sơ đồ** + (tùy) 3 câu thử
- Góp ý bằng chữ ~7 ngày, **không dựng hộ** · **không** dữ liệu thật, token, link · đã nộp B4: thêm sơ đồ + câu 6

## 10. TỔNG KẾT (10') · slide 20
- B1 Persona · B2 Kiến thức · B3 Quy trình · B4 Công cụ · **B5 Agent tổng**
- *"Cùng một bộ ô. **Chọn đúng việc · vẽ được sơ đồ · kiểm kết quả.**"*
- Bắt đầu nhỏ · thử nhiều câu có bẫy · người duyệt cuối
- Mang về: Cẩm nang Ch.12 · `App/` 5 file · CSV câu thử · Hỏi đáp PDF · đề bài
- Hỏi đáp → **về sớm**. Sau buổi: tin Zalo · **tắt lịch `4_Phuoc`** · email Thịnh

---

## CỨU NHANH
| Gặp | Làm |
|---|---|
| 429 | đợi 1', chiếu ảnh |
| Bẫy không nhầm | ảnh Theo dõi |
| HTTP ra HTML | link CSV gviz |
| "Không đọc được dòng nào" | `noi_dung` = Trích xuất / text |
| `url should start with http://` | URL chỉ nhãn ENV |
| Tin không về | Nhật ký → status_code → ảnh |
| Biểu đồ chỉ hiện JSON | ảnh biểu đồ |
| Ô Mã lỗi | không sửa, ảnh |
| App hỏng | cửa sổ dự phòng |
