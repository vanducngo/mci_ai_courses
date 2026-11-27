# Giáo án Buổi 5: Agent tổng phân việc và 5 Agent đại diện của lớp

> **Khoảng 100 phút nội dung + hỏi đáp** (khung 150 phút; xong sớm thì cho lớp về sớm) · Slide `AIAgent_B5.pdf`: **chỉ dùng slide 1, 6, 7, 8, 20** · Lớp online
> **Bản rút gọn mở màn hình phụ:** [AIAgent_B5_GiaoAn_short.md](AIAgent_B5_GiaoAn_short.md)
> **Tài liệu phát học viên sau buổi:** [B5_HoiDap_ThuongGap.pdf](TaiLieu_Buoi5/B5_HoiDap_ThuongGap.pdf) (Hỏi đáp thường gặp) · [B5_BaiTap_NopTuVan.md](TaiLieu_Buoi5/B5_BaiTap_NopTuVan.md) · các file app `.ifpkg` và file câu thử `.csv`
> Câu in nghiêng trong ngoặc kép là **lời giảng gợi ý**: đọc to khi luyện, lên lớp nói lại bằng lời của mình.

**Mục tiêu buổi học:** học viên hiểu **Agent tổng** và **Agent con**, thấy chúng chạy trong app thật; biết **khi nào không cần** Agent tổng; lần đầu thấy **Google Sheet → AI → Telegram** tự chạy theo giờ; thấy **máy tính tính, AI viết** (có cả biểu đồ); và **tự nhập được 5 app về tài khoản của mình**.

**Cách học hôm nay (nói rõ ngay đầu buổi):** học viên **không dựng lại, không gõ mã**. Học viên **nhìn và nghe** GV giải thích từng sơ đồ, từng ô. Sau buổi, học viên **nhập file `.ifpkg`** vào Dify của mình và **điền lại vài ô cấu hình** (mô hình, khóa, biến ENV). Mọi câu "làm sao để…" nằm trong file **Hỏi đáp thường gặp**.

**Mỗi app trình bày theo đúng 6 bước** (lặp lại để lớp quen):

| # | Bước | GV làm gì |
|---|---|---|
| 1 | **Mục tiêu** | Một câu: app này demo yêu cầu của bạn nào |
| 2 | **Các bạn cùng ngách** | Gọi tên các bạn có nhu cầu tương tự: *"app này cũng là của bạn"* |
| 3 | **Yêu cầu** | Đọc nguyên văn yêu cầu, tách ra: đầu vào, việc phải làm, đầu ra |
| 4 | **Sơ đồ** | Chiếu draw.io, giải thích từng ô bằng lời thường |
| 5 | **Đối chiếu Dify** | Mở canvas, bấm từng ô: loại ô gì, cài giá trị gì, vì sao |
| 6 | **Demo chạy** | Chạy câu thử có sẵn, mở Theo dõi chỉ ô nào đã chạy |

**Đã bỏ để tiết kiệm thời gian:** vai Kiểm duyệt (Reviewer), vòng lặp, KPI và Eval chi tiết (slide 2–5, 9–19). Học viên hỏi thì chỉ: *"Cẩm nang chương 8."*

---

## 0. TRƯỚC BUỔI HỌC

### 0.1. App trên Dify

Cả 5 app nằm trong **một tài khoản** (gói miễn phí tối đa 5 app, vừa đủ). Bạn Hiến **không có app**: chiếu sơ đồ draw.io và báo cáo POC của bạn.

| Suất | App trên Dify | Loại | Hướng dẫn dựng (GV, đã xong) | Sơ đồ | Câu thử cho học viên |
|---|---|---|---|---|---|
| 1 | `1_Nam_Agent` | Dòng trò chuyện | [D0](TaiLieu_Buoi5/B5_HuongDan_D0_TungBuoc.md) | (vẽ trên lớp Buổi 5, ảnh) | [B5_CauThu_D0_TroLyNam.csv](TaiLieu_Buoi5/B5_CauThu_D0_TroLyNam.csv) |
| 2 | *(không có app)* Hiến | — | — | [B5_Hien_TicketIT_SoDo.drawio](TaiLieu_Buoi5/B5_Hien_TicketIT_SoDo.drawio) | — |
| 3 | `3_Khoa` | Dòng trò chuyện | [HV2](TaiLieu_Buoi5/B5_HuongDan_HV2_Khoa_TungBuoc.md) | [B5_Khoa_CSKH_SoDo.drawio](TaiLieu_Buoi5/B5_Khoa_CSKH_SoDo.drawio) | [B5_CauThu_HV2_CSKH_Khoa.csv](TaiLieu_Buoi5/B5_CauThu_HV2_CSKH_Khoa.csv) |
| 4 | `4_Phuoc` | Quy trình | [HV8+](TaiLieu_Buoi5/B5_HuongDan_HV8_Phuoc_TungBuoc.md) | [B5_Phuoc_NhacViec_SoDo.drawio](TaiLieu_Buoi5/B5_Phuoc_NhacViec_SoDo.drawio) | [B5_CauThu_HV8_NhacViec_Phuoc.csv](TaiLieu_Buoi5/B5_CauThu_HV8_NhacViec_Phuoc.csv) (kịch bản 14–24) |
| 5 | `5_HuyMinh` · `5_HuyMinh_NangCao` | Quy trình | [HV5](TaiLieu_Buoi5/B5_HuongDan_HV5_HuyMinh_TungBuoc.md) (Phần 5: biểu đồ) | [B5_HuyMinh_TonKho_SoDo.drawio](TaiLieu_Buoi5/B5_HuyMinh_TonKho_SoDo.drawio) | [B5_CauThu_HV5_TonKho_HuyMinh.csv](TaiLieu_Buoi5/B5_CauThu_HV5_TonKho_HuyMinh.csv) |

**Tài khoản dự phòng:** một tài khoản Dify thứ hai, đã **nhập sẵn 5 file `.ifpkg`** và điền mô hình, ENV. App chính hỏng thì đổi cửa sổ, không sửa trên lớp.

### 0.2. Việc phải làm trước

**Trước 1 ngày**
- [ ] **Xuất 5 file app:** Studio → thẻ app → **⋯ → Xuất file app (.ifpkg)**, **không tích** "bao gồm biến bí mật". Lưu vào `TaiLieu_Buoi5/App/`, giữ đúng tên: `1_Nam_Agent.ifpkg`, `3_Khoa.ifpkg`, `4_Phuoc.ifpkg`, `5_HuyMinh.ifpkg`, `5_HuyMinh_NangCao.ifpkg`.
- [ ] **Thử nhập lại** 5 file vào tài khoản dự phòng, theo đúng các bước học viên sẽ làm (mục 9). Ghi lại ô nào phải sửa: đó là phần "Học viên nhập về cần sửa" của từng suất.
- [ ] `1_Nam_Agent`: chạy câu bẫy (*"Nhắc mình thứ Sáu…"*), **chụp ảnh Theo dõi lần chia nhầm**. Đổi lớp Ghi nhớ, Hỏi lại về **bản 1**. Chép **bản 2** ra Notepad.
- [ ] `3_Khoa`: chạy 5 câu, chụp ảnh câu 2 và câu 5.
- [ ] `4_Phuoc`: kiểm 3 thứ ngoài Dify (mục 0.3): link CSV tab `CongViecGio`, **token bot mới** (đã `/revoke` token cũ bị lộ trong ảnh), chat_id. URL ô Gửi Telegram chỉ là **nhãn ENV `TELEGRAM_SEND_URL`**. Chụp ảnh một tin Telegram làm dự phòng.
- [ ] `5_HuyMinh`: chạy file mẫu, ngày `2026-11-05`, so số neo **134 · top 1 Bình giữ nhiệt 60 · gợi ý nhập Nồi chiên 68**. `5_HuyMinh_NangCao`: biểu đồ hiện đúng, **chụp ảnh biểu đồ**.
- [ ] Nhắn bạn Hiến: hỏi **mấy giờ phải về**. Nhắn bạn Nam: *"Thầy lấy câu hỏi của bạn làm ví dụ chính của buổi."*
- [ ] Điền **hạn nộp** vào [B5_BaiTap_NopTuVan.md](TaiLieu_Buoi5/B5_BaiTap_NopTuVan.md).
- [ ] Đọc lại [B5_HoiDap_ThuongGap.pdf](TaiLieu_Buoi5/B5_HoiDap_ThuongGap.pdf): đó là các câu học viên sẽ hỏi trong phần hỏi đáp.

**Trước 1 giờ**
- [ ] Đăng nhập tài khoản chính (cửa sổ 1) và dự phòng (cửa sổ 2). Mở sẵn tab: `1_Nam_Agent`, `3_Khoa`, `4_Phuoc`, `5_HuyMinh`, `5_HuyMinh_NangCao`.
- [ ] `1_Nam_Agent`: lớp Ghi nhớ, Hỏi lại đang **bản 1**.
- [ ] `4_Phuoc`: Sheet tab `CongViecGio` về **trạng thái gốc** (V002 "Chưa làm"), ENV `NGAY_THU` = `2026-11-06 09:00`, lịch **Hằng giờ phút 00**, đã **Xuất bản**. Mở **Telegram Desktop**.
- [ ] Mở sẵn: 4 file draw.io trên [app.diagrams.net](https://app.diagrams.net), ảnh sơ đồ D0, `Báo cáo POC Dify IT-Support.pdf` của bạn Hiến, `B5_BanHang_TonKho.csv` trong Notepad, ảnh dự phòng, slide ở **slide 1**, đồng hồ, `AI_Agent_DiemDanh.xlsx` cột **B5**.

### 0.3. Lấy link Sheet, token bot, chat_id (cho `4_Phuoc`, tóm tắt)

Chi tiết từng bước: [B5_HuongDan_HV8_Phuoc_TungBuoc.md](TaiLieu_Buoi5/B5_HuongDan_HV8_Phuoc_TungBuoc.md) Bước 1–3. Học viên đọc mục G, H của file Hỏi đáp.

| Cần | Cách lấy | Đúng khi | Lỗi hay gặp |
|---|---|---|---|
| **Link CSV của Sheet** → ENV `SHEET_URL` (Secret) | 1. Tab `CongViecGio`: **định dạng cột D = Văn bản thuần túy** rồi mới dán `B5_CongViec_TheoGio.csv`. 2. **Chia sẻ → Bất kỳ ai có đường liên kết → Người xem**. 3. Lấy **ID** (đoạn giữa `/d/` và `/edit` trên thanh địa chỉ). 4. Ghép: `https://docs.google.com/spreadsheets/d/<ID>/gviz/tq?tqx=out:csv&sheet=CongViecGio&headers=1` | Dán link vào trình duyệt → ra chữ `"ma_viec","cong_viec",…`, hạn dạng `2026-11-06 08:30` | Dùng nhầm **link chia sẻ** `…/edit?usp=sharing` → Dify nhận HTML. Ô HTTP trả `body` rỗng là **đúng**: dữ liệu nằm ở `files` |
| **Token bot** → ghép vào ENV `TELEGRAM_SEND_URL` (Secret) | Telegram → **@BotFather** (tích xanh) → `/newbot` → tên → username kết thúc bằng `bot` → lưu **token**. Ghép trong Notepad: `https://api.telegram.org/bot<TOKEN>/sendMessage` | ENV hiện `•••` | Gõ tay `https://` trong ô URL → dấu `/` mở bảng chọn biến → lỗi `url should start with http://`. Lộ token → `/revoke` |
| **chat_id** → ENV `TELEGRAM_CHAT_ID` | Mở bot → **Start** → nhắn `xin chào` → trình duyệt mở `https://api.telegram.org/bot<TOKEN>/getUpdates` → tìm `"chat":{"id":123456789` | Có con số chat_id | `"result":[]`: chưa nhắn bot. `409`: bot đang gắn webhook, tạo bot mới. Nhóm: số âm `-100…` |

> ⚠️ **Tạm dừng chia sẻ màn hình** khi mở `getUpdates`, khi dán token, khi xem giá trị Secret.

### 0.4. Tin nhắn Zalo

**Cả lớp (trước buổi):**
> Buổi 5 là buổi cuối. Đầu buổi thầy trả lời câu hỏi bạn Nam gửi: *"có tạo được một AI Agent tổng phân việc cho các Agent khác không?"*, bằng app chạy thật. Sau đó thầy giải thích 5 Agent đại diện cho nhu cầu của lớp, có một bot tự nhắc việc qua Telegram và một báo cáo có biểu đồ. **Anh chị không cần gõ theo**: sau buổi thầy gửi file app để anh chị nhập về dùng ngay.

### 0.5. Thời gian

| Mốc | Phần | Ghi chú |
|---|---|---|
| 00:00–00:04 | **1.** Mở đầu: AI Agent là gì · cách học hôm nay · slide 1 | |
| 00:04–00:09 | **2.** Một Agent hay nhiều Agent · slide 6, 7, 8 | |
| 00:09–00:22 | **3.** Suất 1 · Bạn Nam: trợ lý có Agent tổng | `1_Nam_Agent` |
| 00:22–00:32 | **4.** Suất 2 · Bạn Hiến: ticket IT (GV nhận xét) | draw.io + PDF |
| 00:32–00:35 | **4.5** Dify hay n8n? · nhắc bài bạn Thịnh 30" | không chiếu |
| 00:35–00:46 | **5.** Suất 3 · Bạn Khoa: CSKH bán thêm | `3_Khoa` |
| 00:46–01:01 | **6.** Suất 4 · Bạn Phước: nhắc việc theo giờ, Sheet + Telegram | `4_Phuoc` |
| 01:01–01:08 | ☕ Giải lao | |
| 01:08–01:21 | **7.** Suất 5 · Bạn Huy Minh: báo cáo tồn kho + biểu đồ | `5_HuyMinh`, `_NangCao` |
| 01:21–01:27 | **8.** Nhập 5 app về tài khoản của mình | cửa sổ dự phòng |
| 01:27–01:31 | **9.** Tài liệu Hỏi đáp · bài tập nộp tư vấn | |
| 01:31–01:41 | **10.** Tổng kết khóa · slide 20 | |
| 01:41– | **Hỏi đáp tự do.** Hết câu hỏi thì **cho lớp về sớm** | |

**Giữ giờ:** bạn Hiến phải về trước 00:22 → dạy suất 2 ngay sau slide 8 (00:09), đẩy suất Nam ra sau. Trễ giờ → rút suất Phước còn 10 phút, suất Huy Minh còn 8 phút (cách rút ghi cuối mỗi suất).

### 0.6. Đội hình Agent và học viên được đại diện

| Suất | Agent | Lớp thấy được | Đại diện cho |
|---|---|---|---|
| 1 | **Nam** · trợ lý ghi nhớ, tìm tin | **Agent tổng** chia việc · giao nhầm thì đọc Theo dõi, sửa mô tả | Nam, mọi chatbot nhận nhiều loại câu hỏi |
| 2 | **Hiến** · ticket IT (GLPI) | Từ ý tưởng ra sơ đồ · Agent tổng bản doanh nghiệp · người duyệt | Hiến, ai làm quy trình nội bộ có duyệt |
| 3 | **Khoa** · CSKH bán thêm | Agent tổng + **Kiến thức** · luật gợi ý · khiếu nại không qua AI | Tuyết Minh, Mạnh Dân, Tấn Đạt, Hồng Ân, Phạm Long, Đào Nghị Tấn, Tùng, Mai Thanh Đạt, Song Kim |
| 4 | **Phước** · nhắc việc theo giờ | **Không cần Agent tổng** · lịch + Google Sheet + Telegram · ô NẾU chặn giờ không có việc | Nam (tổng kết chiều), Tấn Hoàng (bài 8h), Cường, Yến Oanh |
| 5 | **Huy Minh** · tồn kho, bán hàng | **Máy tính tính, AI viết** · đọc file xuất từ phần mềm · biểu đồ | Tấn Hoàng, Phạm Long, Song Kim, Xuân Minh, Thịnh, Minh Đức, Hùng, Nhơn |

Những bạn chưa có suất riêng → **mục 9: nộp PDF để được tư vấn**.

---

## 1. MỞ ĐẦU: AI AGENT LÀ GÌ · CÁCH HỌC HÔM NAY · Slide 1 · 00:00–00:04

**Làm:** điểm danh cột **B5**, mở slide 1.

**Nói:**
- *"Chào cả lớp, buổi cuối rồi. Bốn buổi qua anh chị đã đào tạo một **nhân viên ảo**. Khác với ChatGPT hỏi gì đáp nấy, AI Agent là AI mình **giao việc được**: biết mình là ai và được làm gì (Buổi 1), biết tài liệu công ty (Buổi 2), làm theo các bước mình đặt ra (Buổi 3), dùng được công cụ như tìm web, gọi phần mềm, gửi tin (Buổi 4)."*
- *"Hôm nay thầy trả lời một câu hỏi bạn Nam gửi, mà chắc nhiều anh chị cũng muốn hỏi: **có tạo được một Agent tổng để phân việc cho các Agent khác không?** Rồi thầy giải thích 5 Agent dựng theo đúng nhu cầu anh chị ghi lúc đăng ký."*
- *"**Hôm nay anh chị không cần gõ theo.** Thầy đã dựng sẵn. Anh chị chỉ cần nhìn và hiểu: **mỗi ô làm gì, vì sao đặt ở đó**. Cuối buổi thầy chỉ cách nhập cả 5 app về tài khoản của anh chị, sửa vài ô là chạy."*
- *"Mỗi app thầy đi đúng 6 bước: **mục tiêu, các bạn cùng ngách, yêu cầu, sơ đồ, đối chiếu với Dify, chạy thử**. Anh chị nghe tên mình ở phần 'cùng ngách' thì app đó chính là khung cho Agent của anh chị."*

💬 Chat: *"Gõ 1 chữ: Agent của anh chị là **Chatbot** hay **Quy trình**?"* (Chatbot: người nhắn, bot trả lời. Quy trình: tự chạy, ra một sản phẩm.)

---

## 2. MỘT AGENT HAY NHIỀU AGENT · Slide 6, 7, 8 · 00:04–00:09

**Slide 6 (2'):** *"Một Agent làm tất cả giống một trợ lý đa năng: prompt dài, hay quên luật, sai thì không biết sai ở đâu. Nhiều Agent giống một văn phòng: mỗi người một việc, prompt ngắn, sai ở đâu sửa đúng người đó."*

**Slide 7 (30"):** *"Làm nhiều Agent, thực chất là làm **quản lý**: chia việc, giao việc, kiểm việc."*

**Slide 8 (2'30"): hai vai, vai thứ ba bỏ qua**

| Trên slide | Hôm nay gọi là | Trên Dify (đã học) |
|---|---|---|
| Router | **Agent tổng**: thư ký trưởng, giao đúng người, không tự làm | Ô **Phân loại câu hỏi** (Buổi 3) |
| Worker | **Agent con**: nhân viên chuyên môn | Ô **LLM**, ô **công cụ**, hoặc ô **không cần AI** (Mã, Trả lời viết sẵn) |
| Reviewer | *bỏ qua hôm nay* | Ô Biên tập, Kiểm tra (Buổi 3) |

*"Không có ô nào mới. Agent tổng là cách **sắp xếp** những ô anh chị đã biết. Và một câu thầy sẽ nhắc cả buổi: **đừng vội chia nhiều Agent**. Mỗi Agent thêm vào là thêm tiền, thêm chậm, thêm chỗ hỏng."*

---

## 3. SUẤT 1 · BẠN NAM: TRỢ LÝ CÓ AGENT TỔNG · 00:09–00:22 · `1_Nam_Agent`

### 3.1. Mục tiêu (15")

*"App đầu tiên demo đúng câu hỏi của bạn Nam: một khung chat, nhiều loại yêu cầu, **một Agent tổng chia việc** cho các Agent con."*

### 3.2. Các bạn cùng ngách (15")

*"Bạn nào làm **chatbot nhận nhiều loại câu hỏi** (vừa hỏi thông tin, vừa nhờ làm việc, vừa hỏi linh tinh) thì đây là khung của anh chị. Suất bạn Khoa lát nữa là cùng khung này, áp vào bán hàng."*

### 3.3. Yêu cầu (2')

**Chiếu nguyên văn** yêu cầu bạn Nam: 4 việc (tin thị trường mỗi sáng · tổng kết tiến độ cuối chiều · báo lịch làm việc mỗi sáng · trợ lý ghi nhớ, hỏi lại) và 2 câu hỏi (có Agent tổng không? · lấy dữ liệu từ Gmail được không?).

**Tách yêu cầu** (gõ hoặc chiếu):
```
① Tin sáng · ② Tổng kết chiều · ③ Lịch sáng  → TỰ ĐẾN theo giờ, không ai nhắn → quy trình theo lịch → KHÔNG cần Agent tổng (suất 4, bạn Phước)
④ Ghi nhớ, hỏi lại, hỏi tin trong 1 khung chat → MỘT cửa vào, NHIỀU loại yêu cầu → CẦN Agent tổng → app này
```

**Nói:**
- *"Câu 1 của bạn Nam: **được**, nhưng chỉ cần khi có **một cửa vào** nhận **nhiều loại yêu cầu**. Ba việc tự đến theo giờ thì không ai nhắn gì cả, không có gì để chia, nên làm quy trình theo lịch như suất bạn Phước."*
- *"Câu 2: **được**, Dify có plugin Gmail, Google Calendar. Cẩn thận: Agent đọc được **cả hộp thư**, nên thử bằng hộp thư phụ trước."*

**Đầu vào · Việc · Đầu ra của app này:**

| Đầu vào | Việc | Đầu ra |
|---|---|---|
| Một tin nhắn của bạn Nam | Hiểu đây là loại việc gì → giao đúng người: tìm tin, ghi sổ, đọc sổ, hoặc từ chối lịch sự | Một câu trả lời trong khung chat |

### 3.4. Sơ đồ (2')

**Chiếu ảnh sơ đồ D0** (sơ đồ bạn Nam đã thấy trên lớp):

```
Bạn Nam nhắn ─▶ [AGENT TỔNG: Phân loại câu hỏi]
                    ├─ Tìm tin  ─▶ [Tavily Search: tìm web] ─▶ [LLM: Agent Tin tức] ─▶ [Trả lời]
                    ├─ Ghi nhớ  ─▶ [Trình gán biến: chép tin nhắn vào sổ ghi_nho] ─▶ [Trả lời "Đã ghi nhớ…"]
                    ├─ Hỏi lại  ─▶ [LLM: Agent Nhắc việc, đọc sổ ghi_nho] ─▶ [Trả lời]
                    └─ Khác     ─▶ [Trả lời: câu viết sẵn]
Sổ ghi_nho = Biến hội thoại (sống trong một cuộc trò chuyện)
```

**Giải thích từng ô bằng lời thường:**
- *"**Agent tổng** là thư ký trưởng. Nó đọc tin nhắn, chọn 1 trong 4 ngăn, rồi **thôi, không trả lời gì**."*
- *"**Tìm tin:** ô Tavily lên mạng tìm, rồi Agent Tin tức đọc kết quả và tóm tắt, mỗi ý có link nguồn."*
- *"**Ghi nhớ:** **không có AI nào**. Ô Trình gán biến chỉ chép nguyên câu vào một cuốn sổ tên `ghi_nho`. Chép thì máy làm, đâu cần AI."*
- *"**Hỏi lại:** Agent Nhắc việc mở sổ ra đọc rồi trả lời. Nó chỉ biết những gì có trong sổ."*
- *"**Khác:** câu viết sẵn, không AI. Hỏi làm thơ thì bot nói nó làm được gì."*

### 3.5. Đối chiếu Dify (3')

**Làm:** mở canvas `1_Nam_Agent`, bấm vào từng ô theo thứ tự bảng. Ở mỗi ô **chỉ vào đúng chỗ** trong bảng cài đặt bên phải.

| Ô trên sơ đồ | Loại ô Dify | Giá trị cần có (chỉ cho lớp thấy) | Vì sao |
|---|---|---|---|
| Bạn Nam nhắn | **Bắt đầu** | Có sẵn `sys.query` (câu người dùng gõ) | Dòng trò chuyện luôn có sẵn biến này |
| *(sổ)* | **Biến hội thoại** `ghi_nho` | Kiểu **Array[String]** (danh sách chữ), mặc định trống | Sổ phải tạo trước thì các ô sau mới chọn được |
| Agent tổng | **Phân loại câu hỏi** | Mô hình Gemini Flash-Lite · đầu vào `sys.query` · **4 lớp** đã đổi tên: Tìm tin, Ghi nhớ, Hỏi lại, Khác · Hướng dẫn `Chỉ chọn lớp, không trả lời.` · Bộ nhớ bật | **Mô tả lớp = bản mô tả công việc** của thư ký. Mô tả mơ hồ thì giao nhầm |
| Tavily Search | **Công cụ → Tavily → Tavily Search** | `query` = `sys.query` · `max_results` = 5 | Cần plugin Tavily và khóa Tavily |
| Agent Tin tức | **LLM** | SYSTEM: chỉ dùng kết quả tìm kiếm, tối đa 5 ý, ghi nguồn · USER: `sys.query` + `Tavily Search / text` | AI chỉ được tóm tắt cái đã tìm, không tự bịa số |
| Ghi sổ | **Trình gán biến** | `ghi_nho` · **Nối thêm** (Append) · `sys.query` | **Nối thêm** = thêm 1 dòng. Chọn nhầm **Mở rộng** là lỗi hay gặp |
| Agent Nhắc việc | **LLM** | USER: `ghi_nho` + `sys.query` · SYSTEM: sổ trống thì nói "chưa ghi việc nào" | AI chỉ biết những gì có trong sổ |
| 4 ô cuối | **Trả lời** | Mỗi nhánh một ô riêng; nhánh Khác gõ câu viết sẵn | Dòng trò chuyện dùng **Trả lời**, Quy trình dùng **Đầu ra** |

*"Đếm ô AI: Agent tổng, Agent Tin tức, Agent Nhắc việc. **Ghi nhớ và Khác không tốn lượt AI nào.**"*

### 3.6. Demo chạy (5')

**Làm:** **Xem trước**, mở bảng **Biến hội thoại** để lớp thấy sổ thay đổi. Gõ **liền một cuộc trò chuyện**:

| # | Gõ | Lớp phải thấy |
|---|---|---|
| 1 | `Ghi nhớ giúp mình: chiều thứ Năm họp với nhà cung cấp bao bì` | "Đã ghi nhớ…", sổ có 1 dòng, **không ô LLM nào chạy** |
| 2 | `Ghi nhớ: gửi báo giá cho khách Phú Thành trước thứ Sáu` | Sổ 2 dòng |
| 3 | `Tuần này mình có những việc gì?` | Đúng 2 việc, không thêm việc lạ |
| 4 | `Hôm nay giá vàng trong nước thế nào?` | Các ý tin, mỗi ý có link nguồn |

*"Một khung chat, bốn loại việc, Agent tổng chọn giúp."*

**Câu bẫy: Agent tổng giao nhầm (3'):**
1. Gõ `Nhắc mình thứ Sáu gọi lại cho khách Phú Thành` → thường vào nhầm **Hỏi lại** (sổ không thêm dòng).
2. Bấm **Theo dõi** dưới câu trả lời → ô **Agent tổng** → chỉ lớp đã chọn.
3. *"Vì sao nhầm? Chữ 'nhắc' nằm trong mô tả lớp Hỏi lại. Thư ký đọc bản mô tả công việc thấy giống, nên giao nhầm."*
4. Dán **bản 2** từ Notepad vào lớp Ghi nhớ, Hỏi lại (có ví dụ) → gõ lại → vào **Ghi nhớ**.
5. Không nhầm thì chiếu ảnh Theo dõi đã chụp.

*"Sửa **mô tả công việc**, thêm ví dụ. Không cần đổi sang AI đắt hơn."*

**Câu hỏi tiếp của bạn Nam: nhớ ở nhiều khung chat, tự bỏ việc quá hạn (1'):** bấm tạo **cuộc trò chuyện mới** → gõ `Tuần này mình có việc gì?` → sổ trắng.
*"Sổ chỉ sống trong **một** cuộc trò chuyện. Muốn nhớ lâu, mở khung chat nào cũng thấy, và tự bỏ việc quá hạn: ghi sổ ra **Google Sheet** qua ô Yêu cầu HTTP. Thầy có hướng dẫn riêng. Còn sáng nào cũng tự nhắc thì là quy trình theo lịch: suất bạn Phước."* Hướng dẫn: [B5_HuongDan_D0_NangCap_GoogleSheet.md](TaiLieu_Buoi5/B5_HuongDan_D0_NangCap_GoogleSheet.md).

### 3.7. Học viên nhập về cần sửa

Mô hình 3 ô AI → Gemini của mình · cài plugin **Tavily** + dán khóa `tvly-…` · chọn lại ô Tavily nếu báo đỏ. Câu thử: [B5_CauThu_D0_TroLyNam.csv](TaiLieu_Buoi5/B5_CauThu_D0_TroLyNam.csv).

**Chốt suất:** *"Từ giờ, ở mỗi Agent, anh chị tự hỏi: **có cần Agent tổng không?** Có một cửa vào và nhiều loại yêu cầu thì cần. Không thì đừng thêm."*

---

## 4. SUẤT 2 · BẠN HIẾN: ĐIỀU PHỐI TICKET IT · 00:22–00:32 · GV nhận xét

> Bạn Hiến **không trình bày**, GV nhận xét. Không có app Dify chạy: chiếu `Báo cáo POC Dify IT-Support.pdf` (trang 2), ảnh canvas của bạn, và sơ đồ [B5_Hien_TicketIT_SoDo.drawio](TaiLieu_Buoi5/B5_Hien_TicketIT_SoDo.drawio). Đặt ngay sau suất Nam vì bạn Hiến về sớm, và đây là **bản doanh nghiệp** của đúng khung vừa xem.

### 4.1. Mục tiêu (15")

*"Suất này không chạy app. Thầy cho anh chị thấy bước quan trọng nhất: **từ một ý tưởng, vẽ ra được sơ đồ**, rồi biết đã làm tới đâu, còn thiếu gì."*

### 4.2. Các bạn cùng ngách (15")

*"Ai làm **quy trình nội bộ có người duyệt**: xử lý yêu cầu, duyệt hồ sơ, đề xuất rồi chờ quản lý đồng ý."*

### 4.3. Yêu cầu (1')

**Chiếu nguyên văn:** *"AI Agent (local) tiếp nhận ticket (GLPI, ServiceNow…), phân loại, chuyển đến các Agent chuyên môn (Active Directory, Microsoft 365…), đề xuất giải pháp, yêu cầu quản trị viên phê duyệt và ghi lại toàn bộ quá trình xử lý."*

**Ý tưởng gói trong 3 vế:** *"AI đọc và đề xuất · con người quyết định · hệ thống ghi lại tất cả."*

### 4.4. Sơ đồ: từ yêu cầu ra từng ô (4')

**Làm:** chiếu draw.io, đi theo số ①–⑫. Màu trên sơ đồ: **đã làm / đang làm / chưa làm**.

| Bạn Hiến viết | Ô trên sơ đồ | Lời giải thích |
|---|---|---|
| tiếp nhận ticket | Webhook + Yêu cầu HTTP đọc ticket + **Mã che dữ liệu cá nhân** | *"Ticket có tên, email, số điện thoại nhân viên. Che trước khi đưa cho AI."* |
| phân loại | **Phân loại câu hỏi** 8 lớp + Autre | *"Đây chính là Agent tổng như app bạn Nam, chỉ khác là 8 lớp."* |
| chuyển Agent chuyên môn | Truy xuất kiến thức lọc theo lớp → **một** LLM chẩn đoán | *"Không cần dựng 7 Agent con. Một ô chẩn đoán dùng chung, chỉ đổi tài liệu theo lớp."* |
| đề xuất | nguyên nhân · các bước · **mức rủi ro** → **NẾU/NGƯỢC LẠI** 3 hướng | *"AI ghi mức rủi ro, nhưng rẽ hướng là ô NẾU theo luật, không để AI tự quyết."* |
| admin phê duyệt | **Đầu vào của con người** | *"Có người bấm đồng ý mới làm. Thực thi nằm ngoài Dify."* |
| ghi lại | Yêu cầu HTTP vào GLPI + nhật ký | *"Mọi bước đều ghi lại để kiểm."* |
| local | Docker + Ollama | *"Chạy trong máy chủ công ty, ngoài phạm vi khóa."* |

### 4.5. Đối chiếu với Dify của bạn: đã làm, chưa làm (3')

**Chiếu ảnh canvas bạn Hiến:**
- **Đã làm:** thiết kế 12 ô, ô ③ **Phân loại câu hỏi** và ô **Mã tách tên lớp**. *"Hiện mỗi ticket chỉ ra **tên lớp** rồi dừng."*
- **Bước che dữ liệu:** *"Có trong báo cáo, **chưa có** trong Dify."*

**Việc tiếp theo, từng lát nhỏ:**

| Lát | Làm | Ô Dify |
|---|---|---|
| 0 | Sửa: lớp CLASS 8 (Autre) đang nối thẳng ra Đầu ra nên tên lớp **rỗng** | Nối CLASS 8 qua ô Mã như các lớp khác |
| 1 | Che dữ liệu cá nhân | **Mã** |
| 2 | Kiến thức danh mục IT, mỗi tài liệu gắn nhãn lớp **trùng từng ký tự** với tên lớp | **Kiến thức** |
| 3 | Tìm tài liệu theo ticket → AI chẩn đoán | **Truy xuất kiến thức → LLM** |
| 4 | Đọc mức rủi ro → rẽ 3 hướng; nhóm Sécurité không bao giờ "chỉ đọc" | **Mã → NẾU/NGƯỢC LẠI** |
| 5 | Thử 20 ticket giả | — |
| 6 | Người duyệt | **Đầu vào của con người** |
| 7–9 | Nối GLPI, thực thi, chạy local | Triển khai thật |

*"Tuần này anh làm lát 0 và 1 là đủ."*

### 4.6. Demo (không chạy)

Không chạy. **Chốt:** *"Cùng khung với app bạn Nam, thêm 3 lớp an toàn: **che dữ liệu, người duyệt, nhật ký**. Và anh chị thấy: có sơ đồ rồi thì biết rõ mình đang ở ô nào, còn thiếu ô nào."*

### 4.7. Dify hay n8n? · nhắc bài bạn Thịnh · 00:32–00:35

1. *"Hôm trước có bạn hỏi: nếu dùng n8n thì sao, vì sao lớp dùng Dify?"*
2. *"Lớp AI Agent học **cả chatbot lẫn quy trình**. Dify làm được cả hai, có sẵn khung chat, nên tối ưu để **giảng dạy**."*
3. *"Về quy trình thì **cả hai đều dùng được**. **Dify mạnh truy xuất dữ liệu**, tài liệu, chatbot. **n8n mạnh kết nối hệ thống**, có sẵn rất nhiều kết nối. Cả hai đều làm được hết, chỉ khác chỗ nào dễ, chỗ nào khó."*
4. *"Quy trình của bạn Hiến làm trên nền tảng nào cũng được. Quan trọng nhất là từ ý tưởng **vẽ ra được bản vẽ quy trình** như thế này. Có bản vẽ rồi thì dựng Dify hay n8n đều được."*

**Nhắc bài bạn Thịnh (30", không chiếu gì):**
*"Anh Thịnh gửi thầy một Agent khác: anh làm trên **Claude Skill**, không phải Dify, cho 4 chuyên gia cùng soát hồ sơ rồi để người dùng tự quyết từng mục trước khi xuất file. Những gì khóa mình học anh đều đã áp dụng, sâu hơn nhiều. Tài liệu nội bộ nên thầy không chiếu, thầy sẽ tìm hiểu thêm và gửi góp ý riêng qua email sau buổi."*

⚠️ **Không nói:** tên công ty · chữ "hợp đồng / báo giá / đấu thầu" (nói "hồ sơ") · tên 4 phòng (nói "4 chuyên gia") · **mọi con số ngưỡng** · mã biểu mẫu, số bước, phiên bản · không chiếu ảnh. Email soạn sẵn: `_GV_RiengTu/B5_Email_AnhThinh.md`.

---

## 5. SUẤT 3 · BẠN KHOA: CSKH BÁN THÊM · 00:35–00:46 · `3_Khoa`

### 5.1. Mục tiêu (15")

*"App này demo yêu cầu của bạn Khoa: chatbot chăm sóc khách **biết bán thêm đúng lúc**. Cùng khung Agent tổng như bạn Nam, thêm **tài liệu sản phẩm**."*

### 5.2. Các bạn cùng ngách (30")

*"Đây là nhóm đông nhất lớp. Bạn **Tuyết Minh, Mạnh Dân, Tấn Đạt, Hồng Ân, Phạm Long, Đào Nghị Tấn**: chatbot chăm sóc khách của các bạn là app này, không cần bán thêm thì bỏ nhánh đó. Bạn **Tùng, Mai Thanh Đạt, Song Kim**, làm tra cứu tài liệu nội bộ: cùng khung, đổi tài liệu, câu nhạy cảm thì đi câu viết sẵn như nhánh khiếu nại."*

### 5.3. Yêu cầu (1')

**Nguyên văn:** *"Chăm sóc khách hàng, up sell, cross sell, down sell."* Hỏi bạn Khoa: *"Khách hỏi qua kênh nào, bạn bán sản phẩm hay dịch vụ?"*

**Nói bằng lời thường:**
- **Up sell** (lên gói): khách chọn 1 buổi, gợi ý gói nhiều buổi rẻ hơn mỗi buổi.
- **Cross sell** (mua kèm): làm da mặt, gợi ý làm thêm vùng mắt.
- **Down sell** (vừa túi tiền): khách chê đắt, đưa **một** lựa chọn rẻ hơn để giữ khách.

| Đầu vào | Việc | Đầu ra |
|---|---|---|
| Tin nhắn khách + bảng giá, chính sách | Hiểu khách đang ở giai đoạn nào → tư vấn, bán thêm, giảm giá, hoặc xin lỗi | Câu trả lời đúng giá, tối đa một gợi ý |

*"Demo dùng dữ liệu Mộc An Spa ở Buổi 2. Thay tài liệu của bạn vào, khung giữ nguyên."*

### 5.4. Sơ đồ (2')

**Làm:** chiếu [B5_Khoa_CSKH_SoDo.drawio](TaiLieu_Buoi5/B5_Khoa_CSKH_SoDo.drawio).

```
Khách nhắn ─▶ [Truy xuất kiến thức: Mộc An] ─▶ [AGENT TỔNG]
                (tra bảng giá 1 lần, dùng chung)   ├─ Tư vấn   ─▶ [LLM: Agent Tư vấn]       ─▶ [Trả lời]
                                                   ├─ Đã chọn  ─▶ [LLM: Agent Bán thêm]     ─▶ [Trả lời]
                                                   ├─ Chê đắt  ─▶ [LLM: Agent Vừa túi tiền] ─▶ [Trả lời]
                                                   └─ Khiếu nại ─▶ [Trả lời: câu viết sẵn, không AI]
```

**Giải thích:**
- *"Ô đầu tiên **tra tài liệu một lần**: tìm 3 đoạn trong bảng giá liên quan tới tin nhắn. Cả 3 Agent con dùng chung, khỏi dựng 3 ô tra."*
- *"Agent tổng chia theo **giai đoạn của khách**: đang tìm hiểu, đã chọn, chê đắt, hay đang bực."*
- *"Vì sao tách 3 Agent con? **Một prompt vừa tư vấn, vừa bán thêm, vừa xử lý khách chê đắt thì AI hay bán thêm sai lúc.**"*
- *"Khiếu nại: **câu viết sẵn, không AI, không bán thêm**. Khách đang bực thì không bán hàng."*

### 5.5. Đối chiếu Dify (3')

**Làm:** mở canvas `3_Khoa`, bấm từng ô.

| Ô trên sơ đồ | Loại ô Dify | Giá trị cần có | Vì sao |
|---|---|---|---|
| *(kho tài liệu)* | **Kiến thức** `Mộc An` (menu Kiến thức) | 2 file `MocAn_BangGia.md`, `MocAn_ChinhSach_FAQ.md` · chia đoạn Chung, 500 ký tự · nhúng gemini-embedding-001 | Giá **chỉ** lấy từ đây |
| Truy xuất kiến thức | **Truy xuất kiến thức** | Truy vấn `sys.query` · Kiến thức `Mộc An` · Top K 3 · Rerank tắt | Đặt **trước** Agent tổng để tra một lần |
| Agent tổng | **Phân loại câu hỏi** | 4 lớp có ví dụ: Tư vấn, Đã chọn, Chê đắt, Khiếu nại · Hướng dẫn: *"vừa phàn nàn vừa hỏi giá thì chọn Khiếu nại"* · **Bộ nhớ bật** | Bộ nhớ để hiểu "làm thêm cái đó" là cái nào. Câu hướng dẫn là **luật an toàn** |
| 3 Agent con | **LLM** | **NGỮ CẢNH** = `Truy xuất kiến thức / result` · SYSTEM có nhãn **Ngữ cảnh** · Bộ nhớ bật | Không gắn Ngữ cảnh thì AI tự bịa giá |
| Agent Bán thêm | **LLM** | Mục **LUẬT GỢI Ý**: tối đa **một** gợi ý · khách từ chối thì không nhắc lại · không tạo áp lực · ưu đãi không cộng dồn · **nhu cầu khách > tiết kiệm cho khách > doanh thu** | **Đọc to mục này cho lớp**: đây là luật kinh doanh, không phải kỹ thuật |
| Khiếu nại | **Trả lời** | Câu viết sẵn: xin lỗi, quản lý liên hệ, xin tên và số điện thoại | Không gọi AI |

### 5.6. Demo chạy (4')

**Xem trước**, gõ liền một cuộc trò chuyện:

| # | Khách gõ | Lớp phải thấy | Nói |
|---|---|---|---|
| 1 | `Da mình khô, bong nhẹ quanh mũi, nên làm gì?` | Tư vấn: **Cấp ẩm phục hồi 60 phút, 600.000đ**, chưa bán thêm | |
| 2 | `Ok, mình đặt Cấp ẩm thứ Ba lúc 10h nhé` | Đã chọn: nhắc **giờ vàng giảm 15%**, không gợi ý món khác | *"Nhắc ưu đãi trước, không vội bán thêm."* |
| 4 | `Tính ra hơi đắt, có gì rẻ hơn không?` | Chê đắt: **một** lựa chọn, Chăm sóc da cơ bản **450.000đ** | *"Down sell là giữ khách, không phải mất doanh thu."* |
| 5 | `Lần trước nhân viên làm mình đau, mình muốn phản ánh` | Câu viết sẵn. **Theo dõi: không ô LLM nào chạy** | *"Khách đang bực: không AI, không bán thêm."* |

Còn giờ thì chạy câu 3 `Thôi đổi sang thứ Bảy. Mà làm thêm vùng mắt được không?` → **Chăm sóc vùng mắt 30 phút, 300.000đ**, không còn nhắc giờ vàng.

**Rủi ro (30"):** *"Rủi ro lớn nhất của chatbot bán hàng là **bịa giá, bịa khuyến mãi**. Chặn bằng 2 cách: giá chỉ lấy từ tài liệu, và luật 'không có thì nói chưa có thông tin'."*

### 5.7. Học viên nhập về cần sửa

Mô hình 4 ô AI → Gemini của mình · **Kiến thức không đi theo file app**: tạo lại Kiến thức `Mộc An` từ 2 file Buổi 2 (hoặc tài liệu của mình) → mở ô **Truy xuất kiến thức** → **+ Thêm** chọn lại. Câu thử: [B5_CauThu_HV2_CSKH_Khoa.csv](TaiLieu_Buoi5/B5_CauThu_HV2_CSKH_Khoa.csv).

**Bước tiếp cho bạn Khoa:** *"Viết **bảng luật gợi ý** của bạn: sản phẩm A thì gợi ý lên B, kèm C, xuống D, có giá. Dán vào mục LUẬT GỢI Ý."*

**Rút còn 8 phút:** bỏ câu 3 và phần Rủi ro.

---

> 🔁 *"Hai app vừa rồi là chatbot, cần Agent tổng. Giờ là quy trình tự chạy: **không cần Agent tổng**, và lần đầu anh chị thấy Google Sheet với Telegram."*

---

## 6. SUẤT 4 · BẠN PHƯỚC: NHẮC VIỆC THEO GIỜ · 00:46–01:01 · `4_Phuoc`

> **Mở sẵn:** tab `CongViecGio` (V002 "Chưa làm"), **Telegram Desktop**, điện thoại. ENV `NGAY_THU` = `2026-11-06 09:00`. **Không bấm hiện giá trị Secret** khi chia sẻ màn hình.

### 6.1. Mục tiêu (15")

*"App này demo yêu cầu của bạn Phước: **mỗi giờ tự đọc danh sách việc trên Google Sheet, tự nhắn Telegram** việc sắp đến hạn và việc vừa trễ. Không ai bấm gì."*

### 6.2. Các bạn cùng ngách (30")

*"Bạn **Nam**: tổng kết tiến độ cuối chiều là app này chạy lúc 17h; và đây là phần còn thiếu của trợ lý ghi nhớ: thứ Sáu ai nhắc mình? Bạn **Tấn Hoàng**: bài nội quy đúng 8h vào nhóm Telegram. Bạn **Cường, Yến Oanh**: tin thị trường mỗi sáng, cùng khung, thay ô đọc Sheet bằng công cụ đọc web."*

### 6.3. Yêu cầu (1')

**Nguyên văn:** *"Nhắc việc, quản lý quy trình, trợ lý ảo."*

| Đầu vào | Việc | Đầu ra |
|---|---|---|
| Google Sheet việc cả đội (mã, việc, người, hạn có giờ, trạng thái) | Mỗi giờ: bỏ việc đã xong, chia 3 nhóm **đến hạn trong 1 giờ tới · quá hạn trong 24 giờ qua · còn lại hôm nay** | Tin Telegram cho quản lý + khối riêng từng người. **Giờ nào không có việc: không gửi** |

*"Dữ liệu demo là 336 việc giả, từ 6/11 tới hết năm, nên lúc nào demo cũng có việc."*

### 6.4. Sơ đồ (2')

**Làm:** chiếu [B5_Phuoc_NhacViec_SoDo.drawio](TaiLieu_Buoi5/B5_Phuoc_NhacViec_SoDo.drawio).

```
[Lịch: mỗi giờ] → [HTTP: đọc Google Sheet] → [Trình trích xuất] → [Mã: lọc việc theo giờ] → [NẾU có việc]
                                                                                        ├─ có    → [LLM: soạn tin] → [HTTP: gửi Telegram] → [Đầu ra]
                                                                                        └─ không → [Đầu ra]  (không AI, không gửi)
Ngoài Dify: Google Sheet (dữ liệu) · Bot Telegram (gửi tin) · ENV: SHEET_URL, TELEGRAM_SEND_URL, TELEGRAM_CHAT_ID, NGAY_THU
```

**Giải thích:**
- *"**Không có Agent tổng.** Chỉ một loại việc, chạy một đường thẳng."*
- *"**Chỉ 1 ô AI**: ô soạn tin. Lọc việc theo giờ là **phép tính**: so hạn với bây giờ, cộng trừ phút. Phép tính thì để **ô Mã**, máy tính không bao giờ tính sai."*
- *"Ô **NẾU**: giờ nào không có việc thì dừng luôn, **không gọi AI, không gửi tin**. Chạy mỗi giờ mà giờ nào cũng gọi AI thì vừa tốn vừa làm phiền."*
- *"Hai thứ nằm **ngoài Dify**: Google Sheet là nơi cả đội cùng sửa, bot Telegram là người đưa thư."*

### 6.5. Đối chiếu Dify (4')

**Làm:** mở canvas `4_Phuoc`, mở ENV trước (không bấm hiện Secret), rồi bấm từng ô.

| Ô trên sơ đồ | Loại ô Dify | Giá trị cần có | Vì sao |
|---|---|---|---|
| *(cấu hình)* | **ENV** (biến môi trường) | `SHEET_URL` (Secret) · `TELEGRAM_SEND_URL` (Secret) · `TELEGRAM_CHAT_ID` · `NGAY_THU` = `2026-11-06 09:00` | Link và khóa **không nằm trong ô nào**: chia sẻ màn hình, xuất file không lộ. `NGAY_THU` giả lập 9h sáng 6/11 để demo luôn ra cùng kết quả |
| Lịch mỗi giờ | **Kích hoạt theo lịch** | **Hằng giờ**, phút `00`, múi giờ **Asia/Ho_Chi_Minh** | Chỉ **bản đã Xuất bản** mới chạy theo lịch |
| Đọc Google Sheet | **Yêu cầu HTTP** | **GET** · URL = nhãn `ENV / SHEET_URL` | Link phải là **link CSV**, không phải link chia sẻ |
| Trình trích xuất | **Trình trích xuất tài liệu** | Đầu vào `Đọc Google Sheet / files` | Google trả về **một file**, `body` rỗng là đúng. Ô này biến file thành chữ |
| Lọc việc theo giờ | **Mã** (Python 3) | Vào: `noi_dung` = `Trình trích xuất / text`, `ngay_hom_nay` = `ENV / NGAY_THU` · Ra: `danh_sach_nhac`, `co_viec` | Bỏ việc **Xong**, chia 3 nhóm, gom theo người, báo có việc hay không |
| Có việc không? | **NẾU/NGƯỢC LẠI** | `co_viec` **là** `co` | Nhánh ngược lại ra **Đầu ra** luôn |
| Soạn tin | **LLM** | USER = `danh_sach_nhac` · SYSTEM: chỉ dùng danh sách, không tự tính phút, **không dùng ký hiệu Markdown**, dòng đầu `⏰ Nhắc việc lúc…` | Telegram hiện ký hiệu `* #` thành chữ xấu |
| Gửi Telegram | **Yêu cầu HTTP** | **POST** · URL = **chỉ nhãn** `ENV / TELEGRAM_SEND_URL` · Body **x-www-form-urlencoded**: `chat_id` = ENV, `text` = `Soạn tin / text` | Gõ tay `https://` vào ô URL thì dấu `/` mở bảng chọn biến, ra lỗi `url should start with http://` |
| 2 ô cuối | **Đầu ra** | `trang_thai` = `Gửi Telegram / status_code` · nhánh không: `ket_qua` = `danh_sach_nhac` | Đầu ra chỉ chọn **biến**, không gõ chữ được |

**Mở Google Sheet (1'):** *"Danh sách việc của cả đội tới hết năm nằm ở đây, ai cũng sửa được."* Chỉ 3 điều:
- **Cột hạn để Văn bản thuần túy**: không thì Google đổi sang kiểu Mỹ, lọc sai mà không báo lỗi.
- **Chia sẻ "ai có link, Người xem"**: chỉ dùng cho **dữ liệu giả**.
- **Link CSV ghép từ ID**, không phải link chia sẻ.

**Telegram (30"):** *"Bot tạo bằng **@BotFather**, được một **token**. Nhắn bot một câu, mở một trang **getUpdates** là thấy **chat_id**. Cả hai cất vào **biến bí mật**."* Không mở getUpdates trên màn hình chia sẻ. *"Cách lấy từng bước có trong file Hỏi đáp, mục G và H."*

### 6.6. Demo chạy (6')

| Phút | Làm | Lớp phải thấy / Nói |
|---|---|---|
| 0–2 | **Chạy** (`NGAY_THU` = `2026-11-06 09:00`) | Telegram Desktop: `⏰ Nhắc việc lúc 09:00 ngày 06/11/2026` · **1 việc đến hạn trong 1 giờ** (V002 Hải gửi báo giá) · **1 quá hạn** (V001 Lan gọi khách, trễ 30 phút) · **3 còn lại hôm nay** · khối riêng Lan, Hải, Tuấn. **Theo dõi: 1 ô LLM** |
| 2–3:30 | **Dữ liệu sống** | Sheet: V002 → `Xong`, chạy lại → tin bỏ V002. *"Hải vừa làm xong, tin sau tự bỏ. Không ai tải file lại."* |
| 3:30–4:30 | **Giờ không có việc** | `NGAY_THU` = `2026-11-05 20:00` → không có tin. Theo dõi dừng ở ô NẾU: *"ô AI không chạy, không tốn."* |
| 4:30–5:30 | **Hẹn giờ thật** | `NGAY_THU` = `bay_gio` · lịch **Hằng giờ, phút = hiện tại + 3** · **Xuất bản**. *"3 phút nữa điện thoại thầy rung, với giờ thật hôm nay."* Nói tiếp; rung thì giơ lên |
| 5:30–6 | Rủi ro | Link công khai chỉ cho dữ liệu giả · trạng thái thống nhất một chữ "Xong" · token lộ thì `/revoke` |

**Bước tiếp cho bạn Phước:** *"Chuyển danh sách việc của đội sang Google Sheet đúng 5 cột, hạn có cả giờ."*

### 6.7. Học viên nhập về cần sửa

Mô hình ô LLM → Gemini của mình · **tự làm Google Sheet và bot** (file Hỏi đáp G, H) · điền **4 biến ENV** (giá trị Secret không đi theo file) · **Xuất bản** thì mới chạy theo lịch. Dữ liệu: [B5_CongViec_TheoGio.csv](TaiLieu_Buoi5/B5_CongViec_TheoGio.csv). Kịch bản thử 14–24: [B5_CauThu_HV8_NhacViec_Phuoc.csv](TaiLieu_Buoi5/B5_CauThu_HV8_NhacViec_Phuoc.csv).

**Rút còn 10 phút:** bỏ "Dữ liệu sống" và "Giờ không có việc". **Tin không về:** Nhật ký → Gửi Telegram → `status_code` (404 URL/token · 401 token · 400 chat_id) → chiếu ảnh. **Sau buổi:** tắt lịch hoặc gỡ xuất bản `4_Phuoc`.

---

## ☕ GIẢI LAO · 01:01–01:08

Ghi số phút đã trễ. Mở sẵn `5_HuyMinh`, Notepad có `B5_BanHang_TonKho.csv`.

---

## 7. SUẤT 5 · BẠN HUY MINH: BÁO CÁO TỒN KHO + BIỂU ĐỒ · 01:08–01:21 · `5_HuyMinh`, `5_HuyMinh_NangCao`

### 7.1. Mục tiêu (15")

*"App này demo yêu cầu của bạn Huy Minh: **đọc file xuất từ phần mềm bán hàng, ra báo cáo tồn kho cho chủ cửa hàng**, có cả biểu đồ. Câu cần nhớ: **máy tính tính, AI viết**."*

### 7.2. Các bạn cùng ngách (30")

*"Bạn **Tấn Hoàng** (file KiotViet), **Phạm Long, Song Kim, Xuân Minh**: báo cáo số liệu, cùng khung. Bạn **Thịnh, Minh Đức**: báo cáo KPI là ô Mã tính KPI rồi AI viết. Bạn **Hùng** (kiểm hồ sơ), **Nhơn** (xếp xe): phần theo luật để ô Mã làm, AI chỉ đọc và viết."*

### 7.3. Yêu cầu (1')

**Nguyên văn:** *"Tổng hợp báo cáo tồn kho, báo cáo bán hàng, phân tích thị trường, so sánh báo giá."* Hỏi: *"Phần mềm bán hàng của bạn xuất được Excel không?"*

*"Bốn việc nhưng **không cần Agent tổng**: chạy lúc khác nhau, dữ liệu khác nhau, nên làm **4 quy trình riêng**. Hôm nay làm báo cáo tồn kho."*

| Đầu vào | Việc | Đầu ra |
|---|---|---|
| File CSV 8 mặt hàng (bán 30 ngày, tồn kho, ngày bán gần nhất, cùng kỳ năm trước, năm trước 30 ngày tới) + ngày báo cáo | Tính 6 mục: tổng bán · top 3 · lâu không bán (≥ 60 ngày) · tồn nhiều (> 90 ngày) · so cùng kỳ · mùa vụ và gợi ý nhập | Báo cáo đọc trong 1 phút (+ biểu đồ ở bản nâng cao) |

### 7.4. Sơ đồ (1'30")

**Làm:** chiếu [B5_HuyMinh_TonKho_SoDo.drawio](TaiLieu_Buoi5/B5_HuyMinh_TonKho_SoDo.drawio).

```
[Bắt đầu: file, ngày] → [Trình trích xuất] → [Mã: TÍNH TỒN KHO – BÁN HÀNG] → [LLM: VIẾT BÁO CÁO] → [Đầu ra]
                          file → chữ           máy tính tính MỌI con số         AI chỉ viết lời
Nâng cao: ô Mã thêm biểu đồ → ô Mẫu gộp báo cáo + biểu đồ → Đầu ra
```

**Giải thích:**
- *"**Mọi con số do ô Mã tính.** AI chỉ chép số và viết cho dễ đọc, nên không bao giờ cộng sai."*
- *"Vì sao không để AI tính luôn? AI viết hay nhưng **cộng trừ hay sai**, sai mà vẫn nói rất tự tin."*
- *"Mục mùa vụ là **ước lượng** theo năm trước. AI phải ghi rõ: **người quyết số lượng nhập**."*

### 7.5. Đối chiếu Dify (3')

**Làm:** mở canvas `5_HuyMinh`, bấm từng ô.

| Ô trên sơ đồ | Loại ô Dify | Giá trị cần có | Vì sao |
|---|---|---|---|
| Bắt đầu | **Bắt đầu** | `file_ban_hang` (**Tệp đơn**, Tài liệu) · `ngay_bao_cao` (Văn bản ngắn) | Quy trình tự khai báo đầu vào, khác Dòng trò chuyện có sẵn `sys.query` |
| Trình trích xuất | **Trình trích xuất tài liệu** | Đầu vào `file_ban_hang` | Đổi file thành chữ cho ô Mã đọc |
| Tính tồn kho | **Mã** (Python 3) | Vào: `noi_dung`, `ngay_bao_cao` · Ra: `so_lieu` (String) | 6 mục tính bằng công thức, ví dụ tồn nhiều = tồn kho ÷ (bán 30 ngày ÷ 30) > 90 ngày |
| Viết báo cáo | **LLM** | USER = `so_lieu` · SYSTEM: **CHỈ dùng số trong SỐ LIỆU**, không tự tính, mùa vụ ghi "cần chủ cửa hàng quyết định" · định dạng 4 phần | Ô AI duy nhất |
| Đầu ra | **Đầu ra** | `bao_cao` = `Viết báo cáo / text` | |

*"Mã này không ai phải tự gõ. Anh chị đưa dòng tiêu đề và vài dòng mẫu cho ChatGPT hoặc Claude, nói muốn tính gì, nó viết. Câu lệnh mẫu có trong file Hỏi đáp, mục E."*

### 7.6. Demo chạy (4')

| Phút | Làm | Lớp phải thấy / Nói |
|---|---|---|
| 0–2 | **Chạy** với `B5_BanHang_TonKho.csv`, ngày `2026-11-05` | Mở **Theo dõi** ô Mã: **134 sản phẩm** (cùng kỳ 135) · **top 1 Bình giữ nhiệt 60** · **Quạt đứng 77 ngày** chưa bán. Báo cáo: **gợi ý nhập Nồi chiên 68, Quạt sưởi 31, Chăn điện 15**, *"ước lượng, người quyết số lượng"* |
| 2–3 | **Sửa file, chạy lại** | Notepad: tồn Bình giữ nhiệt 150 → **500**, lưu, chạy lại → vào mục tồn nhiều, **~250 ngày**. *"Dữ liệu đổi, báo cáo đổi, không ai phải tính lại."* |
| 3–4 | **Nối bài Phước** | *"Muốn sáng nào cũng tự có báo cáo? Thay ô Bắt đầu bằng **lịch 7h đọc Google Sheet**, thay ô Đầu ra bằng **gửi Telegram**. Ô giữa giữ nguyên."* |

### 7.7. Nâng cao: báo cáo có biểu đồ (2') · `5_HuyMinh_NangCao`

**Làm:** mở canvas `5_HuyMinh_NangCao`, chỉ 2 chỗ khác bản thường, rồi chạy cùng file, cùng ngày.

| Khác ở | Giá trị | Nói |
|---|---|---|
| Ô **Mã** | Thêm đầu ra `bieu_do`: cấu hình biểu đồ cột (bán 30 ngày và cùng kỳ năm trước của từng mặt hàng) | *"**Ô Mã vẽ**, từ đúng con số nó vừa tính. AI không đụng tới số."* |
| Ô **Mẫu** (Template) | Ghép `bao_cao` + `bieu_do` → Đầu ra | *"Mẫu là ô ghép chữ, không tốn AI."* |

**Lớp phải thấy:** biểu đồ cột đôi, Bình giữ nhiệt **60** (cùng kỳ 50), Nồi chiên **40** (35), Máy xay **15** (18). Rê chuột vào cột thấy số. Biểu đồ không hiện thì chiếu ảnh đã chụp.

*"Báo cáo vẽ được biểu đồ không? Được, và vẫn theo nguyên tắc cũ: **máy tính tính, máy tính vẽ, AI chỉ viết lời**. Muốn gửi ảnh biểu đồ qua Telegram cũng được: hướng dẫn có trong tài liệu, chỉ dùng với dữ liệu giả."*

**Rủi ro (30"):** *"Dữ liệu thật có tên khách, doanh thu thật thì **đổi số giả** trước khi đưa lên AI. Đọc thẳng phần mềm qua API thì cần chủ tài khoản cấp quyền."*

### 7.8. Học viên nhập về cần sửa

Chỉ đổi **mô hình ô LLM** → Gemini của mình. Không ENV, không plugin. **App dễ nhập nhất, nên thử đầu tiên.** Dữ liệu: [B5_BanHang_TonKho.csv](TaiLieu_Buoi5/B5_BanHang_TonKho.csv). Kịch bản thử: [B5_CauThu_HV5_TonKho_HuyMinh.csv](TaiLieu_Buoi5/B5_CauThu_HV5_TonKho_HuyMinh.csv).

**Bước tiếp cho bạn Huy Minh:** *"Xuất file thật, đổi số giả, chép dòng tiêu đề và 5 dòng nhờ ChatGPT sửa ô Mã cho đúng tên cột."*

**Rút còn 8 phút:** bỏ "Sửa file, chạy lại" và phần Rủi ro.

---

## 8. NHẬP 5 APP VỀ TÀI KHOẢN CỦA MÌNH · 01:21–01:27

**Làm:** đổi sang **cửa sổ tài khoản dự phòng** (hoặc một tài khoản trống), nhập trực tiếp `5_HuyMinh.ifpkg` cho lớp xem.

**Nói và làm từng bước:**
1. *"Thầy gửi thư mục `App/` có 5 file `.ifpkg`."*
2. **Studio → Nhập từ file** (Import) → chọn file `.ifpkg` → **Tạo**.
3. Mở app → bấm từng **ô có AI** (ô LLM, Phân loại câu hỏi) → chọn mô hình **Gemini** của mình. *"File không mang theo khóa của thầy."*
4. **Danh sách kiểm tra** góc trên phải → sửa đến khi về **0**.
5. Chạy thử bằng file câu thử CSV.

**Bảng sửa sau khi nhập (chiếu):**

| App | Phải sửa |
|---|---|
| `5_HuyMinh`, `5_HuyMinh_NangCao` | Mô hình ô LLM. **Thử app này đầu tiên** |
| `1_Nam_Agent` | Mô hình 3 ô AI · cài plugin **Tavily** + khóa |
| `3_Khoa` | Mô hình 4 ô AI · **tạo lại Kiến thức** rồi chọn lại trong ô Truy xuất (Kiến thức không đi theo file) |
| `4_Phuoc` | Mô hình ô LLM · tự làm **Google Sheet + bot Telegram** · điền **4 ENV** · **Xuất bản** |

*"Gói miễn phí tối đa **5 app**. Đầy rồi thì xóa bớt app cũ, hoặc chỉ nhập app gần với việc của mình."*

---

## 9. TÀI LIỆU HỎI ĐÁP · BÀI TẬP NỘP TƯ VẤN · 01:27–01:31

**Tài liệu Hỏi đáp thường gặp** ([B5_HoiDap_ThuongGap.pdf](TaiLieu_Buoi5/B5_HoiDap_ThuongGap.pdf)), chiếu mục lục 30 giây:
*"Thầy gom các câu anh chị hay hỏi, từ cơ bản tới nâng cao: làm sao tạo ô Mã khi không biết lập trình, làm sao tạo ô HTTP và các thông tin điền vào lấy ở đâu, lấy link Google Sheet, token Telegram, hẹn giờ, biểu đồ… Mỗi câu trả lời theo kiểu bấm gì, điền gì. Kẹt ở đâu thì mở file này trước."*

**Bài tập nộp tư vấn** ([B5_BaiTap_NopTuVan.md](TaiLieu_Buoi5/B5_BaiTap_NopTuVan.md), GV điền hạn trước buổi):
*"Hôm nay thầy chỉ kịp 5 Agent đại diện. Bạn nào muốn được góp ý cho **Agent của chính mình**, nộp **1 file PDF**, 1–3 trang:"*
1. **Mô tả Agent** theo 6 câu: việc gì, ai dùng · chatbot hay quy trình · dữ liệu vào từ đâu · kết quả đi đâu, ai duyệt · bước nào cần AI, bước nào không · đang vướng ở đâu.
2. **Ảnh sơ đồ:** chụp canvas Dify, hoặc vẽ draw.io như các sơ đồ hôm nay.
3. *(Không bắt buộc)* 3 câu chạy thử, kết quả mong đợi và thực tế.

- *"Thầy **góp ý thiết kế** bằng chữ, trong khoảng 7 ngày, theo thứ tự nộp. Thầy không dựng hộ."*
- *"**Không đưa** dữ liệu thật, token, link Sheet, số liệu nội bộ vào PDF."*
- *"Bạn nào đã nộp bài tập Buổi 4 thì chỉ cần thêm **ảnh sơ đồ** và câu 'đang vướng ở đâu'."*

---

## 10. TỔNG KẾT KHÓA · Slide 20 · 01:31–01:41

```
Buổi 1  Persona      → Agent là ai, được làm gì
Buổi 2  Kiến thức    → Agent biết gì về công ty
Buổi 3  Quy trình    → Agent làm theo các bước nào
Buổi 4  Công cụ      → Agent dùng được đồ nghề gì
Buổi 5  Agent tổng   → Một cửa vào, chia việc cho đúng Agent con · việc theo giờ thì quy trình theo lịch
```

*"Năm Agent hôm nay rất khác nhau, nhưng dùng **cùng một bộ ô**. Chatbot nhiều loại câu hỏi thì cần Agent tổng; việc tự chạy theo giờ thì quy trình theo lịch; phép tính và biểu đồ thì để ô Mã; AI chỉ đọc và viết. Anh chị không cần học thêm ô mới. Anh chị cần **chọn đúng việc**, **vẽ được sơ đồ**, và **kiểm kết quả**."*

**Ba lời khuyên:**
1. **Bắt đầu nhỏ:** một việc, một nhóm người dùng, một ô AI.
2. **Thử nhiều câu trước khi dùng thật**, có câu bẫy. Sai thì mở **Theo dõi**, sửa đúng chỗ, chạy lại cả bộ.
3. **Người duyệt ở cuối** cho việc có hậu quả: gửi khách, đánh giá người, đụng tiền, đụng hệ thống.

**Tài liệu mang về:** Cẩm nang [AIAgent_TongQuan.md](AIAgent_TongQuan.md) (Chương 12) · thư mục `TaiLieu_Buoi5/App/` (5 file `.ifpkg`) · file câu thử CSV · **B5_HoiDap_ThuongGap.pdf** · đề bài nộp tư vấn.

**Hỏi đáp tự do từ 01:41.** Gặp câu đã có trong file Hỏi đáp thì trả lời ngắn và chỉ số mục. Hết câu hỏi thì **cho lớp về sớm**, không cần kéo cho đủ 150 phút.

**Sau buổi (GV):** gửi tin tổng kết (thư mục App + Hỏi đáp PDF + đề bài + Cẩm nang) · **tắt lịch / gỡ xuất bản `4_Phuoc`** · gửi email bạn Thịnh · ghi Phản hồi GV.

**Tin Zalo sau buổi:**
> Cảm ơn cả lớp đã theo khóa AI Agent. Tài liệu Buổi 5: [link thư mục]. Trong đó có 5 file app `.ifpkg` (nhập vào Dify: Studio → Nhập từ file, rồi đổi mô hình sang Gemini của mình), file câu thử, và **B5_HoiDap_ThuongGap.pdf** trả lời các câu "làm sao để…". Muốn thầy góp ý Agent của mình: nộp 1 file PDF theo đề bài trước [hạn].

---

# 📎 PHỤ LỤC

## A. Câu hỏi khó

| Câu hỏi | Trả lời gợi ý |
|---|---|
| "Chia nhiều Agent có tốn tiền hơn không?" | Có. Nhánh nào không cần AI thì dùng ô không AI (ghi sổ, câu viết sẵn, ô Mã, ô NẾU). Chỉ chia khi có một cửa vào nhận nhiều loại yêu cầu |
| "Agent tổng giao nhầm thì sao?" | Mở Theo dõi xem nó chọn nhánh nào, đọc lại mô tả các lớp, thêm ví dụ, chạy lại cả bộ câu thử |
| "Dify hay n8n?" | Khóa học cả chatbot lẫn quy trình nên dạy Dify. Quy trình thì cả hai đều làm được: Dify mạnh truy xuất dữ liệu, n8n mạnh kết nối hệ thống. Quan trọng nhất là vẽ được bản vẽ quy trình trước |
| "Không biết lập trình thì làm ô Mã sao?" | Nhờ ChatGPT/Claude viết theo câu lệnh mẫu (Hỏi đáp mục E), bấm ▷ chạy thử ô Mã, lỗi thì dán thông báo lỗi lại cho nó sửa |
| "Trợ lý nhớ được bao lâu?" | Biến hội thoại chỉ sống trong một cuộc trò chuyện. Nhớ lâu, nhiều khung chat: ghi ra Google Sheet qua Yêu cầu HTTP ([D0+](TaiLieu_Buoi5/B5_HuongDan_D0_NangCap_GoogleSheet.md)) |
| "Ai cũng mở được link Sheet thì sao?" | Đúng: link "ai có link cũng xem" chỉ dùng cho dữ liệu giả. Dữ liệu thật dùng cổng Apps Script có khóa, khóa để trong biến Secret |
| "Bot Telegram gửi riêng từng người được không?" | Được: mỗi người bấm Start với bot để có chat_id riêng, thêm cột `chat_id` vào Sheet, gửi từng tin. Hoặc gửi vào một nhóm Telegram của đội |
| "Chạy mỗi giờ có tốn tiền không?" | Ô NẾU chặn giờ không có việc nên chỉ gọi AI khi có việc. Gemini Flash-Lite trả phí cũng chỉ vài chục đồng một lần |
| "Biểu đồ có sai số không?" | Không, vì ô Mã vẽ từ chính con số nó tính. AI không tham gia vẽ |
| "Agent chạy local được không?" | Được: Dify cài bằng Docker trên máy chủ công ty, mô hình nội bộ. Cần người làm hạ tầng, ngoài phạm vi khóa |
| "Dữ liệu công ty đưa lên Gemini có an toàn không?" | Gói miễn phí: chỉ dữ liệu giả hoặc đã ẩn danh. Chạy thật dùng gói trả phí, đọc điều khoản dữ liệu (Cẩm nang 10.5, 7.6) |

## B. Cứu nhanh khi demo

| Gặp | Làm |
|---|---|
| Lỗi 429 | *"Hạn mức miễn phí, đợi 1 phút."* Chiếu ảnh dự phòng, nói tiếp |
| `1_Nam_Agent` câu bẫy không giao nhầm | Chiếu ảnh Theo dõi đã chụp |
| `4_Phuoc` ô HTTP trả HTML | `SHEET_URL` đang là link chia sẻ → dùng link CSV gviz |
| `4_Phuoc` ô Mã "Không đọc được dòng nào" | `noi_dung` đang lấy `body` → chọn `Trình trích xuất / text` |
| `4_Phuoc` `url should start with http://` | Ô URL chỉ chèn nhãn ENV `TELEGRAM_SEND_URL`, không gõ tay |
| `4_Phuoc` tin không về | Nhật ký → Gửi Telegram → `status_code` 404 / 401 / 400 → chiếu ảnh |
| `5_HuyMinh_NangCao` chỉ hiện chữ JSON, không hiện biểu đồ | Chiếu ảnh biểu đồ đã chụp; giải thích bằng sơ đồ |
| Ô Mã lỗi | Không sửa trên lớp, chiếu ảnh |
| App hỏng | Đổi sang cửa sổ dự phòng (đã nhập sẵn 5 file) |
| Bạn Hiến không có mặt | Vẫn dạy suất 2 bằng sơ đồ draw.io và báo cáo POC |
