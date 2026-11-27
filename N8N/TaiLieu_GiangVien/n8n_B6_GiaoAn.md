# Giáo án n8n · Buổi 6: Tối ưu vận hành và xử lý lỗi (buổi cuối)

> **Slide:** `n8n - Buổi 6.pdf` · **Thời lượng:** 150 phút (giải lao 10')
> **Kiến thức nền:** Cẩm nang D6 · **Lab:** Cron đăng bài + giả lập lỗi + báo Telegram
> 🗣 lời thoại · 🖥 thao tác · ❓ câu hỏi · ⚠ điểm hay vướng

---

## 0. TRƯỚC BUỔI HỌC

| Việc | Xong |
|---|---|
| Sheet `LichBai` (`id,noiDung,linkAnh,ngayDang,status`), 5 bài `Pending` | ☐ |
| Kênh đăng thật: **Telegram channel/Discord** (dễ) hoặc Fanpage (Graph API, cần quyền đăng). Chuẩn bị **cả hai**, dùng cái chạy được | ☐ |
| Workflow `SYS_Error_Handler` mẫu; workflow nghiệp vụ mẫu để **cố ý làm hỏng** | ☐ |
| Webhook + node HTTP tới URL hỏng (bài giả lập lỗi dùng trigger thật) | ☐ |
| Phiếu chấm dự án cuối khóa (D6.8) in sẵn | ☐ |
| Phiếu khảo sát cuối khóa | ☐ |

⚠ **Slide cần chỉnh:** (a) slide 8 **"Exponential Backoff tự động"**: Retry On Fail của n8n chờ **cố định** (≤ 5 lần, ≤ 5 giây); (b) slide 7 "Continue On Fail" nay là **On Error**; (c) slide 18 "99.9%", "95%" là số minh họa.

## 1. BẢNG THỜI GIAN

| Mốc | Phần | Slide |
|---|---|---|
| 00:00 | 1. Chữa bài B5, mở bài | 1–2 |
| 00:10 | 2. Vì sao cần xử lý lỗi; Retry; On Error; idempotent | 3–8 |
| 00:35 | 3. Error Workflow và Error Trigger | 9–11 |
| 00:55 | 4. Schedule/Cron, múi giờ, Active | 12–14 |
| 01:10 | ☕ 10' | |
| 01:20 | 5. **Lab** đăng bài theo lịch + giả lập lỗi | 15–17 |
| 02:05 | 6. Quy tắc bàn giao; checklist | 18–19 |
| 02:20 | 7. Tổng kết khóa, dự án cuối khóa, khảo sát | 20 |
| 02:30 | Kết thúc | |

Trễ giờ: giảm bước đăng Fanpage, đăng vào Telegram channel.

---

## 2. CHỮA BÀI B5 · MỞ BÀI · 00:00–00:10

Mời 2 học viên demo chatbot (✔ nhớ hội thoại, ✔ không echo). Hỏi: *"Bot đã chạy 24/7. **Nếu đêm nay Dify sập, bot làm gì? Ai biết?**"*

🗣 *"Buổi này trả lời đúng câu đó. Luồng tự động nguy hiểm nhất khi **chết âm thầm**: không ai hay, đến khi khách phàn nàn."* (Khóa Dify: *"Agent nói đã làm không có nghĩa là đã làm."*)

## 3. XỬ LÝ LỖI · 00:10–00:35 · slide 3–8

**Slide 4:** thiếu xử lý lỗi → mất đơn, biết muộn, dữ liệu dở dang. **Slide 5 (3 nguồn lỗi):** mạng/timeout · dịch vụ quá tải (5xx/429) · dữ liệu lạ.

🗣 *"Hai nguồn đầu **thử lại thường qua được**. Nguồn thứ ba (dữ liệu lạ) **thử lại vô ích**, phải sửa dữ liệu hoặc logic."*

**Slide 7: cài đặt lỗi từng node.** 🖥 Mở tab **Settings** của một node HTTP:

| Cài đặt | Dùng khi |
|---|---|
| **Retry On Fail** (Max Tries ≤ 5, Wait ≤ 5000ms) | Gọi mạng/AI/gửi tin |
| **On Error → Continue** | Bước phụ hỏng cũng không sao |
| **On Error → Continue (using error output)** | Muốn xử lý riêng item lỗi |
| **On Error → Stop Workflow** (mặc định) | Bước chính; báo lỗi |

⚠ "Continue On Fail" trong slide: 🗣 *"nay tên là **On Error**."*

**Slide 8: Backoff.** 🗣 *"Ý tưởng rất hay: chờ ngày càng lâu 2s → 5s → 15s để bên kia hồi phục. **Nhưng n8n chờ một khoảng cố định.** Mình đặt 3 lần × 3–5 giây là đủ. Muốn tăng dần thật thì tự dựng bằng Wait."*

⚠ **Điểm sâu (3'):** *Retry thao tác **ghi** (tạo đơn, gửi email) có thể **tạo trùng**: lần đầu thật ra đã thành công nhưng phản hồi bị mất.* 🗣 *"Chỉ retry khi làm 2 lần = làm 1 lần (**idempotent**), hoặc có khóa chống trùng."* ❓ *"Retry bước 'gửi email xác nhận', khách nhận mấy email?"*

## 4. ERROR WORKFLOW · 00:35–00:55 · slide 9–11

**Vẽ (slide 10):**

```
[Luồng A] ─lỗi─┐
[Luồng B] ─lỗi─┼─► [SYS_Error_Handler: Error Trigger → Telegram]
[Luồng C] ─lỗi─┘
```

🗣 *"Một 'trạm báo cháy' dùng chung cho cả tòa nhà."*

**🖥 Demo + học viên làm (12'):**

1. Workflow mới **`SYS_Error_Handler`**, node đầu **Error Trigger**.
2. Nối **Telegram**: 

```
🚨 LỖI WORKFLOW
Tên: {{ $json.workflow.name }}
Node lỗi: {{ $json.execution.lastNodeExecuted }}
Lỗi: {{ $json.execution.error.message }}
Chi tiết: {{ $json.execution.url }}
```

⚠ Đường dẫn trường có thể khác slide 11 một chút; **chạy thử rồi đọc OUTPUT**.

3. Mở workflow nghiệp vụ → **⋯ → Settings → Error workflow** → chọn `SYS_Error_Handler` → Save.

⚠ **3 điều phải nói:** (1) Error Workflow chỉ chạy khi luồng **chạy tự động (Active)**; bấm **Execute workflow** tay **không** kích hoạt nó; (2) lỗi ở chính trigger có payload khác; (3) **Error Workflow tự lỗi thì không ai báo**: giữ nó thật đơn giản.

**Nối khóa Dify:** *"Giống nhật ký + cảnh báo chất lượng ở Buổi 5 Dify, nhưng chủ động báo tới tay mình."*

## 5. SCHEDULE VÀ CRON · 00:55–01:10 · slide 12–14

**Slide 13 (bảng Cron):** 🖥 Vẽ 5 ô `phút giờ ngày tháng thứ`. Ví dụ: `0 9 * * *` = 9:00 mỗi ngày · `*/30 * * * *` = mỗi 30 phút · `0 8 * * 1` = 8:00 thứ Hai.

🗣 *"Không thuộc cũng được. Node **Schedule Trigger** có chế độ Days/Weeks chọn giờ bằng chuột; Cron cho trường hợp lạ. Kiểm tra biểu thức ở crontab.guru."*

**Slide 14 (3 thiết lập bắt buộc):**

| Thiết lập | Nhắc |
|---|---|
| **Múi giờ** | Workflow Settings → Timezone = `Asia/Ho_Chi_Minh`. Mặc định có thể UTC, lệch 7 tiếng (khóa Dify cũng dặn) |
| **Active** | Chưa bật là lịch không chạy |
| **Dọn log** | Cloud tự theo gói; self-host cấu hình pruning |

**Quy trình thử (đã dạy ở Dify B4):** chạy tay cho đúng → đặt giờ **hiện tại + 3 phút** → Active → thấy tự chạy → đặt giờ thật.

## ☕ GIẢI LAO · 01:10–01:20

## 6. LAB ĐĂNG BÀI + GIẢ LẬP LỖI · 01:20–02:05 · slide 15–17

**Sơ đồ (slide 16):**

```
Schedule ─► Sheets (Get Row: status=Pending) ─► Limit 1 ─► IF có bài ─► Đăng bài ─► Sheets (Update: status=Posted)
```

### Phần 1. Dựng luồng (25')

| Bước | Việc |
|---|---|
| 1 | **Schedule Trigger**: để Cron/giờ; **timezone** Asia/Ho_Chi_Minh (thử: giờ hiện tại + 3') |
| 2 | **Sheets Get Row(s)**: Filter `status` = `Pending` |
| 3 | **Limit 1** (mỗi lần đăng một bài) |
| 4 | **IF** có bài (`{{ $json.id }}` không rỗng). Không có bài thì **kết thúc êm**, không báo lỗi |
| 5 | **Đăng bài**: Telegram channel/Discord (`{{ $json.noiDung }}`), hoặc Fanpage `POST /<PAGE_ID>/feed` qua HTTP, token ở credential |
| 6 | **Sheets Update**: cột khóa `id`, `status` = `Posted` |
| 7 | Gắn **Error workflow** = `SYS_Error_Handler` |

⚠ **Điểm tinh tế (nêu cho lớp):** nếu bước 6 lỗi *sau khi* bước 5 đã đăng thì **mai bài lại bị đăng lần nữa** (vẫn Pending). Hai cách: đổi sang `Posting` **trước** rồi đăng, hoặc kiểm tra trùng. 🗣 *"Đó là **idempotent** trong đời thật."*

⚠ **Slide 15:** có thể liên hệ khóa Dify: *"Dify soạn bài → người duyệt → bài vào Sheet 'Pending' → n8n đăng."* Fanpage cần quyền đăng + xét duyệt nếu cho người khác; nên học bằng Telegram channel/Discord.

### Phần 2. Cố ý làm hỏng (15')

1. **Cố ý sai:** đổi URL ảnh sang địa chỉ hỏng, hoặc token giả ở node đăng.
2. Bật **Retry On Fail**: 3 lần, 3000ms.
3. ⚠ **Phải để Schedule/Webhook thật chạy** (Active), **không bấm Execute tay**. Mẹo: một workflow phụ `Webhook → HTTP tới URL hỏng`, bật Active, gọi bằng curl (như Buổi 5).
4. Quan sát: node đỏ → **thử 3 lần** → ngắt → **Error Workflow gửi Telegram**.
5. Mở **Executions** xem dữ liệu node lỗi; **Retry execution** từ Executions sau khi sửa.

❓ *"Dòng tin Telegram báo lỗi có đủ để kỹ thuật biết xử lý không? Thiếu gì?"* Gợi ý: tên luồng, node lỗi, nội dung lỗi, **link**, thời gian.

### Phần 3. Bật thật (5')

Sửa lại đúng → chạy tay → đặt lịch (giờ + 3') → **Active** → thấy bài lên kênh → Sheet đổi `Posted`.

## 7. BÀN GIAO · 02:05–02:20 · slide 18–19

**Slide 19 (3 tiêu chí):** tên node rõ · gắn Error Workflow · ẩn thông số nhạy cảm.

🖥 **Thực hành 5':** đổi tên node bằng **F2** (`HTTP Request1` → `Gui_Bai_Len_Kenh`); thêm **Sticky Note**; xóa dữ liệu thật khỏi **Pinned data**.

**Checklist trước khi bật Active:** chạy tay với dữ liệu đủ loại · timezone · Retry · Error Workflow đã **thử** · không lộ khóa · tính chi phí AI/ngày xấu nhất · có người nhận cảnh báo và biết làm gì.

**Bàn giao một trang:** Mục đích · Trigger · Dữ liệu vào/ra · Credential dùng · Ai xử lý khi lỗi.

⚠ Slide 18 (99.9%, 95%): 🗣 *"Đây là mục tiêu tham khảo. Độ tin cậy là thứ **anh chị thiết kế và tự đo**."*

## 8. TỔNG KẾT KHÓA · 02:20–02:30 · slide 20

**Ôn 6 buổi trong 1 phút:**

| Buổi | Một câu |
|---|---|
| 1 | Trigger → Transform → Action; Credentials |
| 2 | Mapping, CRUD, OAuth |
| 3 | Item tự lặp, IF/Switch, Code + số neo |
| 4 | AI vào luồng: làm sạch, ép JSON |
| 5 | Webhook: n8n là cửa ngõ, Dify là bộ não |
| 6 | Retry, Error Workflow, lịch, bàn giao |

🗣 **Câu kết nối hai khóa:** *"Khóa Dify: AI thành **nhân sự ảo biết việc**. Khóa n8n: nhân sự đó được **nối vào mọi phần mềm và kênh, chạy 24/7, có người canh**."*

**Dự án cuối khóa (slide 20):** Cron đăng bài + Retry + Error Trigger → Telegram. **Hạn nộp:** ___ (gợi ý 7 ngày). **Nộp:** file JSON export + ảnh chụp Executions (lần lỗi và lần thành công) + mô tả một trang. **Thang chấm** (10 điểm) ở D6.8.

**Con đường tiếp:** nối toàn bộ với Dify nhiều kênh · tự cài Docker trên VPS · sub-workflow, MCP, RAG trong n8n · quản lý phiên bản bằng Git.

**Khảo sát cuối khóa (5'):** điều học được nhiều nhất, phần khó nhất, muốn học thêm gì.

---

## 9. CỨU NHANH

| Sự cố | Cách xử lý |
|---|---|
| Error Workflow không báo | Có chạy bằng trigger thật không? Đã gắn trong Settings? Đã Active? |
| Lịch lệch giờ | Timezone chưa đặt |
| Lịch không chạy | Chưa Active; hết hạn mức Cloud |
| Không có Fanpage | Đăng Telegram channel/Discord |
| Lỗi giả lập không xảy ra | Dùng URL/token sai chắc chắn (ví dụ `https://invalid.example.com`) |
| Trễ giờ | Rút phần 3 của lab (làm ở nhà), giữ phần giả lập lỗi |
