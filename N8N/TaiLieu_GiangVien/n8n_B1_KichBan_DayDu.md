# n8n · Buổi 1 · Kịch bản giảng dạy đầy đủ (bản luyện tập trước khi đứng lớp)

> **Học Viện Đào Tạo Công Nghệ MCI Việt Nam** · Khóa **n8n Mastery** · Giảng viên: **Văn Đức Ngọ**
> **Slide:** `N8N/Slide/n8n - Buổi 1.pdf` (20 slide) · **Thời lượng:** 150 phút, gồm 10 phút giải lao
> **Hình thức:** giảng slide ngắn, thực hành là chính · **Project xuyên suốt:** Lá Nhỏ Store (cửa hàng online giả)
> **Phiên bản tham chiếu:** n8n local **2.48.7**, Node.js **24** · **Cập nhật:** 27/11/2026
> **Gộp và thay cho:** `n8n_B1_KichBan_TheoSlide.md`, `n8n_B1_KichBan_ChiTiet_2.md`, `n8n_B1_KichBan_Note.md` (bản Note vẫn dùng được làm "phao" khi đứng lớp).
> **Phụ lục gửi học viên:** A, B, D, E, F, G đã xuất thành PDF ở `N8N/TaiLieu_HocVien/Buoi1/`. Sửa nội dung phụ lục trong file này rồi chạy lại `node N8N/TaiLieu_HocVien/nguon/build_phuluc_b1.js` để tạo lại PDF.

---

## Cách dùng tài liệu này

Tài liệu viết để **luyện tập trước**, không phải để đọc trên lớp. Mỗi slide có đủ các khối sau:

| Khối                               | Ý nghĩa                                                                              | Khi luyện tập                                                  |
| ----------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| **Trên slide có gì**       | Chép đúng chữ trên slide                                                          | Biết học viên đang nhìn thấy gì                           |
| **Mục tiêu**                | Học viên phải đạt được gì sau slide này                                      | Tự hỏi: mình đã làm học viên đạt chưa?                |
| **Câu chốt phải thuộc**   | Một câu duy nhất tóm cả slide                                                     | **Học thuộc.** Nếu quên hết, chỉ cần nói câu này |
| 🗣 **Lời thoại**            | Lời nói gần như nguyên văn. "Mình" là giảng viên, "các bạn" là học viên | Đọc to, bấm giờ, sửa thành giọng của mình               |
| 🖥 **Thao tác**              | Việc giảng viên làm trên máy                                                     | Làm thật trên máy, đúng thứ tự                           |
| ❓ **Hỏi lớp**              | Câu hỏi, đáp án mong đợi, cách xử lý câu trả lời sai                      | Chuẩn bị sẵn câu trả lời khi lớp im lặng                 |
| ⚠ **Hiệu chỉnh / lưu ý** | Chỗ slide nói chưa chính xác, chỗ dễ sai                                        | Nhớ để không nói sai                                        |
| ✅ **Check**                  | Điều học viên phải làm được, báo XONG mới đi tiếp                         | Biết lúc nào dừng chờ lớp                                  |
| ➡ **Chuyển ý**             | Câu nối sang slide sau                                                               | Giúp bài giảng liền mạch                                    |
| ⏩ **Co giãn**               | Cắt gì nếu thiếu giờ, thêm gì nếu dư giờ                                     | Không hoảng khi lệch giờ                                     |

**Ký hiệu nhanh:** ⏱ mốc giờ · 🗣 lời thoại · 📚 kiến thức nền cho giảng viên (nói khi cần) · 🖥 thao tác · ❓ hỏi lớp · ⚠ chú ý · ✅ kiểm tra · ➡ chuyển ý · ⏩ co giãn · `[chưa kiểm chứng]` cần xem lại trên máy thật trước khi dạy.

**Quy tắc vàng khi đứng lớp:**

1. **Giảng viên làm một bước → học viên làm theo → ✅ kiểm tra → bước tiếp.** Không demo cả lab rồi bảo học viên tự làm.
2. **Lý thuyết nói khi tay đang làm.** Giải thích credential lúc tạo credential, giải thích JSON lúc xem OUTPUT.
3. **Tin màn hình, không tin slide.** Tên nút n8n đổi theo phiên bản. Nói: "Slide ghi X, màn hình mình ghi Y".
4. **Không bao giờ chiếu token, Chat ID thật, Webhook URL.** Che trước khi chia sẻ màn hình.
5. Lý thuyết thuần tối đa khoảng **25 phút**. Phần còn lại là mở máy làm cùng.

---

# PHẦN 0 · MỤC TIÊU VÀ CHUẨN BỊ

## 0.1. Mục tiêu buổi học

Sau Buổi 1, học viên có thể:

| # | Học viên làm được                                                                                                | Đạt ở slide | Cách kiểm tra                                 |
| - | ---------------------------------------------------------------------------------------------------------------------- | -------------- | ----------------------------------------------- |
| 1 | Giải thích n8n bằng lời của mình: "nền tảng nối các ứng dụng và xử lý dữ liệu bằng luồng kéo thả" | 2, 4, 7, 17    | Exit ticket câu 1                              |
| 2 | Nêu 3 khác biệt giữa n8n và Zapier/Make: cách tính phí, tự cài, viết code                                   | 4, 5, 6        | Hỏi miệng ở slide 5                          |
| 3 | Phân biệt n8n với Dify: Dify là bộ não AI, n8n là đường ống                                                 | 2, 7           | Hỏi miệng ở slide 7                          |
| 4 | Chọn Cloud hay self-host theo tình huống; biết vì sao lớp dùng local (B1–B4) rồi Cloud (B5–B6)               | 9, 10, 11      | Câu hỏi tình huống ở slide 9               |
| 5 | Mở được `localhost:5678`, nhận diện Overview, Canvas, tab Executions, nút Publish, Credentials                | 10, 13         | ✅ ở slide 10 và 13                           |
| 6 | Tạo credential và nêu 3 quy tắc bảo mật khóa                                                                    | 15, 19         | ✅ ở Lab 02                                    |
| 7 | Xây và chạy workflow `01_ThongBao`: Trigger → Edit Fields → Telegram + Discord                                  | 18, 19         | Tin nhắn đến điện thoại và kênh Discord |
| 8 | Hiểu item, JSON, `$json`, Fixed và Expression, Execute step và Execute workflow                                   | 17, 18, 19     | Exit ticket câu 2, 3                           |

## 0.2. Chuẩn bị của giảng viên

### Trước buổi học 3–7 ngày

| ☐ | Việc                                                                                                                        | Ghi chú                                                                                                              |
| -- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| ☐ | Gửi học viên PDF `1_Huong_dan_cai_dat_n8n_MCI.pdf`, yêu cầu gửi lại ảnh chụp trang Overview ở `localhost:5678` | Lập danh sách ai đã gửi, ai chưa                                                                                |
| ☐ | Dặn học viên chuẩn bị: Telegram trên điện thoại, tài khoản Discord và **một server riêng**, Chrome       | Có trong cuối PDF cài đặt                                                                                        |
| ☐ | Tự đăng ký **n8n Cloud dùng thử** bằng email riêng, **chụp ảnh từng bước** (để demo ở slide 11)  | Bản dùng thử 14 ngày: đăng ký không quá sớm. Ghi lại số ngày và số lần chạy còn lại hiện ở đâu |
| ☐ | Mở trang giá n8n, Zapier, Make, ghi lại đơn vị tính phí và giá hiện tại                                          | Số liệu trong tài liệu này kiểm tra ngày 23/11/2026                                                            |
| ☐ | Luyện tập theo **Phụ lục H** ít nhất 2 lượt                                                                    | Lượt cuối bấm giờ đủ 150 phút                                                                                 |

### Trước buổi học 1 ngày

| ☐ | Việc                                                                                     | Ghi chú                                                                                                                                       |
| -- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| ☐ | n8n local chạy được, đúng bản 2.48.7                                               | Menu dưới trái hoặc Settings để xem phiên bản                                                                                          |
| ☐ | Workflow mẫu `01_ThongBao` đã chạy thử thành công cả Telegram và Discord       | Dùng cho demo "wow" ở slide 1                                                                                                                |
| ☐ | **Export** workflow mẫu ra file JSON                                               | Bản "cứu hộ" phát cho ai kẹt                                                                                                              |
| ☐ | Bot Telegram riêng cho khóa học (không dùng bot đang gắn Dify), đã biết Chat ID | Một bot chỉ có một webhook                                                                                                                 |
| ☐ | Server Discord có kênh `#thong-bao` và webhook                                       | **Webhook URL không chiếu lên màn hình**                                                                                            |
| ☐ | Tạo sẵn **một bot Telegram dự phòng** chưa dùng                              | Để làm mẫu `/newbot` mà không lộ token bot chính                                                                                     |
| ☐ | Đọc lại Phụ lục C (cứu nhanh) và Phụ lục I (chưa kiểm chứng)                  |                                                                                                                                                |
| ☐ | Nếu lớp có học viên cũ khóa Dify: chuẩn bị bảng đối chiếu Dify ↔ n8n        | Bắt đầu ↔ Trigger · Mã ↔ Code · NẾU/THÌ ↔ IF · Biến ENV Secret ↔ Credentials · Xuất bản ↔ Publish · Nhật ký ↔ Executions |

### Trước giờ học 30 phút

| ☐ | Việc                                                                                                                        |
| -- | ---------------------------------------------------------------------------------------------------------------------------- |
| ☐ | Bật n8n (khởi động có thể mất khoảng 4 phút), mở `localhost:5678`                                                |
| ☐ | Mở workflow `01_ThongBao`, chạy thử một lần, xác nhận tin đến                                                     |
| ☐ | Mở Telegram Desktop (hoặc điện thoại chiếu qua phần mềm) và Discord, **tắt thông báo tin cá nhân** khác |
| ☐ | Mở slide, chế độ trình chiếu ở màn hình 1; n8n ở màn hình 2 hoặc cửa sổ riêng                                |
| ☐ | Zoom trình duyệt n8n lên **125–150%** để học viên online đọc được                                         |
| ☐ | Mở sẵn file note (`n8n_B1_KichBan_Note.md`) ở màn hình riêng                                                         |
| ☐ | Mở sẵn `TaiLieu_HocVien/Buoi1/B1_BangChieu.pdf` ở cửa sổ riêng, để lật trang khi tới slide 5, 6, 9, 17 |
| ☐ | Đóng mọi tab có token, email cá nhân, ngân hàng                                                                      |
| ☐ | Chuẩn bị đồng hồ bấm giờ hoặc đặt mốc giờ trên điện thoại                                                    |

### Bố trí màn hình khi dạy (online)

```text
┌────────── Màn hình chia sẻ ──────────┐   ┌──── Màn hình riêng ────┐
│ Tab 1: Slide (trình chiếu)            │   │ File note Buổi 1       │
│ Tab 2: n8n localhost:5678 (zoom 125%) │   │ Khung chat lớp học     │
│ Cửa sổ: Telegram Desktop / Discord    │   │ Đồng hồ                │
└───────────────────────────────────────┘   └────────────────────────┘
```

## 0.3. Bảng thời gian

| Mốc     | Phút | Nội dung                                                                          | Slide          | Loại                 |
| -------- | ----- | ---------------------------------------------------------------------------------- | -------------- | --------------------- |
| 00:00    | 3     | Chào lớp, quy ước, demo "wow"                                                  | 1              | Mở đầu             |
| 00:03    | 9     | 4 mục tiêu, giới thiệu project Lá Nhỏ Store                                  | 2              | Giới thiệu          |
| 00:12    | 0,5   | Chuyển Phần 01                                                                   | 3              |                       |
| 00:12:30 | 1,5   | Tự động hóa là gì; nền tảng đóng và n8n                                 | 4              | Lý thuyết           |
| 00:14    | 4     | So sánh n8n, Zapier, Make                                                         | 5              | Lý thuyết           |
| 00:18    | 3     | "0 đồng": phí phần mềm khác chi phí vận hành                              | 6              | Lý thuyết           |
| 00:21    | 2     | 4 trụ cột, so sánh với Dify                                                    | 7              | Lý thuyết           |
| 00:23    | 0,5   | Chuyển Phần 02                                                                   | 8              |                       |
| 00:23:30 | 5     | Cloud hay self-host; vì sao lớp dùng local rồi Cloud                           | 9              | Lý thuyết + hỏi    |
| 00:28:30 | 5     | Kiểm tra cài đặt cả lớp; demo tắt n8n                                       | 10             | **Thực hành** |
| 00:33:30 | 2,5   | Demo đăng ký n8n Cloud (chỉ xem)                                               | 11             | Demo                  |
| 00:36    | 6,5   | Tour Overview: thanh bên, thẻ số liệu, 6 tab, danh sách workflow | 12–15 (A) | **Thực hành** |
| 00:42:30 | 5     | Tạo `01_ThongBao`; tour Canvas 7 vùng; workflow, node, trigger, execution; các loại Trigger | 12–15 (B) | **Thực hành** |
| 00:47:30 | 7,5   | Phân quyền (nhãn Personal, Settings); API, Credentials, 3 quy tắc bảo mật | 12–15 (C) | Lý thuyết trên màn hình |
| 00:55    | 10    | ☕ Giải lao                                                                       |                |                       |
| 01:05    | 1     | Chuyển Phần 04                                                                   | 16             |                       |
| 01:06    | 6     | Trigger → Transform → Action; item, JSON                                         | 17             | Lý thuyết           |
| 01:12    | 25    | **Lab 01: Hello World**                                                      | 18             | **Thực hành** |
| 01:37    | 28    | **Lab 02: Telegram và Discord**                                             | 19             | **Thực hành** |
| 02:05    | 15    | Demo lịch chạy, Publish, giới hạn local, Export                                | (không slide) | **Demo**        |
| 02:20    | 10    | Tổng kết, exit ticket, bài về nhà                                             | 20             | Tổng kết            |
| 02:30    |       | Kết thúc                                                                         |                |                       |

**Mốc kiểm tra tiến độ (nhìn đồng hồ ở 4 mốc này):**

| Mốc  | Phải đang ở     | Nếu trễ hơn 5 phút                                      |
| ----- | ------------------ | ----------------------------------------------------------- |
| 00:23 | Bắt đầu slide 8 | Rút slide 9 xuống 3 phút, bỏ câu hỏi tình huống     |
| 00:55 | Giải lao          | Rút phần C1 (phân quyền) còn 1 phút           |
| 01:37 | Bắt đầu Lab 02  | Bỏ bước G (Include Other Input Fields) của Lab 01       |
| 02:05 | Xong Lab 02        | Demo lịch rút còn 8 phút hoặc chỉ nói, giao về nhà |

**Thứ tự cắt khi trễ giờ:** (1) demo lịch 02:05 còn 8 phút; (2) Discord giao về nhà (**không bao giờ cắt Telegram**); (3) slide 5–7 rút còn 8 phút tổng; (4) phần C1 (phân quyền) chỉ nói câu chốt.

**Nếu dư giờ (theo thứ tự ưu tiên):** (1) "thí nghiệm phá" ở cuối Lab 01; (2) Export rồi mở file JSON bằng Notepad để chứng minh không có token; (3) node Code tạo 3 item để thấy node sau chạy 3 lần; (4) hỏi đáp mở rộng.

---

# PHẦN 1 · TỔNG QUAN (SLIDE 1–7)

## SLIDE 1 · Trang bìa

| ⏱ 00:00–00:03 (3 phút) | Màn hình: slide 1, sau đó n8n + Telegram + Discord | Loại: mở đầu |
| ------------------------- | ------------------------------------------------------ | ---------------- |

**Trên slide có gì:** "BUỔI 01 · KHÓA HỌC N8N MASTERY". Tiêu đề: *Nhập Môn n8n: Mở Khóa Tự Động Hóa Mã Nguồn Mở*. Phụ đề: *Thiết lập nền tảng tự động hóa linh hoạt, làm chủ chi phí và bảo mật tuyệt đối luồng dữ liệu doanh nghiệp.* Dòng cuối: *Giới thiệu nền tảng • Cài đặt • Workspace • Workflow đầu tiên.*

**Mục tiêu:** tạo không khí, đặt 3 quy ước lớp, cho học viên thấy ngay kết quả cuối buổi.

**Câu chốt phải thuộc:** *"Cuối buổi hôm nay, mỗi bạn sẽ tự làm được đúng cái mình vừa bấm."*

### 🗣 Lời thoại mở đầu (1 phút)

> Chào các bạn. Mình là Văn Đức Ngọ, mình sẽ đồng hành cùng mọi người trong khóa n8n Mastery của Học viện MCI.
>
> Khóa này có 6 buổi, mỗi buổi khoảng 2 tiếng rưỡi. Và cũng tương tự như các lớp khác: lớp này **làm nhiều hơn nghe**. Phần lý thuyết mình nói vừa đủ, và thường nói ngay lúc tay các bạn đang thực hành. Còn lại, chúng ta mở n8n, kéo node, chạy workflow và sửa lỗi cùng nhau.

## 🖥 Thao tác: demo "wow" (1,5 phút)

1. Chuyển từ slide sang cửa sổ n8n, workflow `01_ThongBao` đã mở sẵn.
2. Đặt Telegram và Discord cạnh n8n (hoặc chia đôi màn hình).
3. Bấm **Execute workflow**.
4. Chờ 1–2 giây, chỉ tay vào tin nhắn mới ở Telegram, rồi ở Discord.

### 🗣 Lời thoại khi demo

> Các bạn nhìn đây. Mình chỉ bấm **một nút**.
>
> *(bấm, chờ tin đến)*
>
> Một tin nhắn vừa đến Telegram, và cùng lúc một tin đến kênh Discord. Tin này không phải Telegram tự tạo, cũng không phải Discord tự tạo. **n8n đứng giữa**: nó tạo dữ liệu, ghép lời chào với giờ hiện tại, rồi gửi sang hai ứng dụng.
>
> Cuối buổi hôm nay, **mỗi bạn sẽ tự làm được đúng cái mình vừa bấm**: tự tạo bot, tự cất khóa an toàn, tự chạy luồng. Và mình sẽ cho các bạn xem cách để nó tự chạy theo giờ mà không cần bấm.
>
> Nhưng trước khi làm, chúng ta cần trả lời ba câu: n8n là gì, nó giải quyết vấn đề gì, và nó khác các công cụ các bạn có thể đã nghe như Zapier, Make hay Dify ở chỗ nào.

### ⚠ Hiệu chỉnh / lưu ý

- Tiêu đề ghi "**Mã Nguồn Mở**". n8n thực ra theo mô hình **fair-code**, không phải mã nguồn mở theo định nghĩa OSI. **Chưa nói ở đây**; giải thích ở slide 5. Nếu học viên hỏi ngay: *"Câu hỏi hay, mình sẽ trả lời chính xác ở slide 5."*
- Phụ đề ghi "bảo mật **tuyệt đối**". Không nhắc lại chữ "tuyệt đối"; không có hệ thống nào bảo mật tuyệt đối.
- Nếu demo hỏng (tin không đến): **không sửa trước lớp quá 30 giây**. Nói: *"Đây chính là lý do chúng ta cần học cách đọc lỗi. Lát nữa các bạn sẽ thấy cách sửa."* Rồi chuyển slide 2. Sửa trong giờ giải lao.

---

## SLIDE 2 · Mục tiêu đào tạo và project xuyên suốt

| ⏱ 00:03–00:12 (9 phút) | Màn hình: slide 2, sau đó sơ đồ project (Phụ lục A) | Loại: giới thiệu |
| ------------------------- | ------------------------------------------------------------ | ------------------- |

**Trên slide có gì:** "MỤC TIÊU ĐÀO TẠO · 4 Kết Quả Đạt Được Sau Buổi 1". Bốn thẻ:

| Thẻ                 | Chữ trên slide                                   |
| -------------------- | -------------------------------------------------- |
| Hiểu Bản Chất n8n | Phân biệt rõ n8n cùng Zapier và Make.         |
| Làm Chủ Cài Đặt | Triển khai n8n Cloud và Self-host cơ bản.      |
| Quản Trị Workspace | Phân quyền bảo mật và thiết lập API Keys.   |
| Xây Dựng Workflow  | Vận hành kịch bản tự động hóa đầu tiên. |

**Mục tiêu:** học viên biết hôm nay làm gì và cả khóa đi đâu; hiểu n8n "làm được gì, không làm gì".

**Câu chốt phải thuộc:** *"n8n không phải chatbot, không thay Excel hay phần mềm bán hàng. n8n là đường ống nối những thứ đó lại với nhau."*

### 🗣 Lời thoại: 4 mục tiêu (1,5 phút)

> Đây là bốn kết quả của buổi hôm nay.
>
> **Thứ nhất, hiểu bản chất n8n**: các bạn sẽ nói được n8n là gì và khác Zapier, Make ở đâu.
>
> **Thứ hai, làm chủ cài đặt**: biết có hai cách dùng n8n, Cloud và tự cài, và khi nào chọn cách nào. Phần lớn các bạn đã cài bản local ở nhà theo file hướng dẫn rồi.
>
> **Thứ ba, quản trị workspace**: biết giao diện, biết phân quyền, và quan trọng nhất là biết cất khóa API cho an toàn.
>
> **Thứ tư, xây workflow đầu tiên**: chạy được luồng gửi thông báo ra Telegram và Discord.
>
> Bốn mục tiêu nghe hơi dài. Mình tóm thành một câu: **hôm nay các bạn sẽ hiểu n8n là gì, chạy được nó trên máy mình, và làm ra workflow đầu tiên gửi tin nhắn tự động.**

### 🗣 Lời thoại: n8n là gì, nói cho người hoàn toàn mới (1,5 phút)

> **n8n** (viết tắt của  *"node to node"* ) là nền tảng tự động hóa quy trình làm việc (workflow automation) theo mô hình fair-code, cho phép kết nối các ứng dụng, dịch vụ và API thông qua giao diện kéo-thả trực quan
>
> Cách dễ hiểu nhất là ba câu:
>
> **Một, n8n nhận việc khi có "điều gì đó" xảy ra.** Có thể là bạn bấm nút, đến đúng giờ, có khách điền form, có tin nhắn mới, có email mới.
>
> **Hai, n8n xử lý dữ liệu ở giữa.** Chuẩn hóa họ tên, bỏ khoảng trắng trong số điện thoại, tính tiền ship, lọc đơn lớn, hay gửi cho AI đọc.
>
> **Ba, n8n làm hành động ở cuối.** Ghi vào bảng tính, gửi Telegram, gửi email, đăng bài, hoặc báo lỗi.
>
> Các bạn cần nhớ: n8n **không thay** chatbot, không thay Excel, không thay phần mềm bán hàng. n8n là **người làm việc ở giữa**, để những hệ thống đó nói chuyện được với nhau.

### 🖥 Thao tác: chiếu sơ đồ project

Chiếu Phụ lục A (bảng A.1 và sơ đồ A.2), hoặc vẽ lên bảng:

```text
   NHẬN                    XỬ LÝ                       BÁO / LƯU
 (Trigger)          (các node ở giữa)                (Action)
  Có việc mới  ──►  Làm sạch, tính, phân loại  ──►  Telegram, Discord, lưu lại
```

### 🗣 Lời thoại: project Lá Nhỏ Store (4 phút, **không được bỏ**)

> Xuyên suốt 6 buổi, chúng ta làm cho **một cửa hàng online giả tên là Lá Nhỏ Store**. Cửa hàng bán đồ gốm thủ công, trà và quà tặng, nhận đơn qua Website, Fanpage và Zalo. Nhân viên ở đây đang làm rất nhiều việc lặp lại bằng tay.
>
> Mỗi buổi, chúng ta dùng n8n thay **một** việc lặp lại của cửa hàng. Hết khóa, các bạn có cả một "văn phòng tự động" với 6 workflow.

Đọc bảng, mỗi dòng 20–30 giây:

| Buổi                  | Việc của shop                         | n8n làm thay                                                                   | Workflow                      |
| ---------------------- | --------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------- |
| **1 (hôm nay)** | Gửi thông báo cho nhóm              | Tự gửi lên Telegram và Discord                                              | `01_ThongBao`               |
| 2                      | Khách điền form đăng ký ưu đãi | Chuẩn hóa tên, số điện thoại, báo "có khách mới"                     | `02_DangKy`                 |
| 3                      | Cuối ngày có 50 đơn hàng          | Tính ship và hoa hồng; đơn lớn báo quản lý, đơn lỗi báo kỹ thuật | `03_DonHang`                |
| 4                      | Email khiếu nại đổ về              | AI đọc, chấm mức khẩn; ca nặng báo ngay                                  | `04_KhieuNai`               |
| 5                      | Khách nhắn hỏi sản phẩm            | Webhook nhận tin, chatbot trả lời                                            | `05_Chatbot`                |
| 6                      | Đăng bài khuyến mãi mỗi sáng     | Tự đăng đúng giờ; có lỗi thì báo về Telegram                         | `06_DangBai`, `99_BaoLoi` |

> Các bạn để ý: **Buổi 1 chỉ gửi một tin nhắn**. Nghe có vẻ đơn giản. Nhưng mục tiêu hôm nay không phải tin nhắn. Mục tiêu là các bạn **nhìn thấy một dòng dữ liệu đi qua một luồng**. Khi nhìn rõ điều đó, năm buổi sau chỉ là thêm node vào giữa.
>
> Buổi 2, thay nút bấm bằng **form**. Buổi 3, thay một dòng dữ liệu bằng **50 đơn hàng**, và các bạn sẽ thấy n8n tự chạy từng đơn mà không cần viết vòng lặp. Buổi 4, đưa **AI** vào giữa luồng. Buổi 5, nhận tin nhắn **thời gian thực**. Buổi 6, cho luồng **tự chạy theo lịch** và **tự báo khi hỏng**.

### 🗣 Lời thoại: liên hệ khóa Dify (30 giây, nói nếu lớp có học viên cũ)

> Bạn nào đã học khóa Dify: ở khóa đó các bạn xây **bộ não**, tức chatbot có vai trò, có kho tri thức, biết dùng công cụ. Khóa n8n xây phần còn lại: **đường ống, cửa ngõ và tay chân**. n8n nhận tin từ bên ngoài, đưa vào bộ não, nhận câu trả lời, gửi về đúng kênh, và giữ cho mọi thứ chạy 24/7. **AI chỉ xuất hiện từ Buổi 4.** Ba buổi đầu hoàn toàn là đường ống.

### ❓ Hỏi lớp

> Ai từng dùng Zapier, Make, Power Automate, hoặc viết macro trong Excel? Giơ tay hoặc gõ "CÓ" vào chat.

- Đếm số người. **Nhiều người có:** đi nhanh slide 4–5, so sánh sâu hơn. **Ít người có:** đi chậm, dùng nhiều ví dụ đời thường.
- Không dùng kết quả để đánh giá ai giỏi ai kém. Nói: *"Chưa dùng bao giờ cũng không sao, khóa này bắt đầu từ số 0."*

### 🗣 Lời thoại chốt

> Một câu trấn an: khóa này **không yêu cầu biết lập trình** từ đầu. Buổi 1 và 2 chủ yếu là kéo node và ghép dữ liệu. Buổi 3 mới có một đoạn code nhỏ, và mình sẽ đưa code mẫu.

### ⚠ Lưu ý

- Thẻ "Quản trị workspace" ghi "phân quyền". Trên bản local, học viên **sẽ không thấy** phân quyền đầy đủ (xem phần C1 của slide 12–15). Đừng hứa "hôm nay các bạn sẽ tự phân quyền".
- Thẻ "Làm chủ cài đặt" ghi "triển khai n8n Cloud". Hôm nay học viên **chỉ xem demo** Cloud, chưa đăng ký (xem slide 11).

### ➡ Chuyển ý

> Rồi, giờ chúng ta vào phần đầu: n8n là gì, và vì sao nhiều doanh nghiệp chọn nó.

---

## SLIDE 3 · Phần 01: Tổng quan và lợi thế

| ⏱ 00:12–00:12:30 (30 giây) | Màn hình: slide 3 | Loại: chuyển phần |
| ----------------------------- | ------------------- | -------------------- |

**Trên slide có gì:** "PHẦN 01 · Tổng Quan & Lợi Thế Tự Động Hóa Mã Nguồn Mở". Phụ đề: *Tại sao n8n trở thành lựa chọn hàng đầu của các kỹ sư dữ liệu và doanh nghiệp hiện đại.*

**Câu chốt phải thuộc:** *"12 phút để hiểu n8n là gì, rồi mở máy làm ngay."*

### 🗣 Lời thoại

> Phần đầu này trả lời ba câu: **n8n là gì? Vì sao doanh nghiệp cần tự động hóa? n8n khác Zapier, Make, Dify ở đâu?**
>
> Mình nói ngắn, khoảng 12 phút, rồi chúng ta mở máy. Mục tiêu không phải thuộc lý thuyết; mục tiêu là các bạn hiểu đủ để biết mình đang bấm cái gì.

### ⚠ Lưu ý

Không giải thích chữ "mã nguồn mở" ở đây. Để dành cho slide 5.

---

## SLIDE 4 · Bối cảnh nền tảng: Thách thức của nền tảng đóng

| ⏱ 00:12:30–00:14 (1,5 phút) | Màn hình: slide 4 | Loại: lý thuyết |
| ------------------------------ | ------------------- | ------------------ |

**Trên slide có gì:** "BỐI CẢNH NỀN TẢNG · Thách Thức Của Nền Tảng Đóng". Hai cột:

| Zapier / Make (SaaS)                                                     | Giải pháp n8n (Fair-code)                                                   |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| **Chi phí leo thang:** Tính tiền theo từng tác vụ.           | **Không giới hạn:** Thực thi tự do khi tự lưu trữ.              |
| **Rủi ro dữ liệu:** Lưu trữ tại máy chủ bên thứ ba.      | **Toàn quyền dữ liệu:** Triển khai Private Cloud / On-premise.     |
| **Khó mở rộng code:** Hạn chế thư viện và tùy biến sâu. | **Lập trình linh hoạt:** Hỗ trợ JavaScript và Python trực tiếp. |

**Mục tiêu:** học viên hiểu "nền tảng tự động hóa" là gì (lời dẫn cho chữ "nền tảng" trên slide) và ba khác biệt giữa SaaS đóng và n8n.

**Câu chốt phải thuộc:** *"Zapier và Make cho bạn thuê dây chuyền. n8n cho bạn tự dựng dây chuyền trong nhà mình."*

> 📌 **Vì sao slide này không giải thích API, node:** slide 4 không có hai chữ đó. API được giải thích ở **phần C2 (tab Credentials, nội dung slide 15)**. Bốn khái niệm workflow, node, trigger, execution được giới thiệu ở **phần B3**, khi học viên nhìn thấy canvas trên màn hình. Ở đây chỉ dùng hình ảnh dây chuyền để làm rõ câu chốt.

### 🗣 Lời thoại: tự động hóa và hình ảnh dây chuyền (30 giây)

> Slide ghi "**nền tảng**". Nền tảng gì? **Nền tảng tự động hóa.**
>
> Ở Lá Nhỏ Store, mỗi khi có khách điền form, nhân viên mở Excel, chép họ tên, chép số điện thoại, mở Gmail, gõ thư xác nhận, rồi bấm gửi. Lặp lại mỗi ngày hàng chục lần. Tự động hóa là để **máy làm những bước đó theo một quy tắc đã biết**.
>
> Hình dung một **dây chuyền**: dữ liệu đi vào, qua từng máy, cuối dây chuyền ra thành phẩm như một tin nhắn hay một dòng trong bảng tính. n8n, Zapier, Make đều là công cụ để **dựng dây chuyền** như vậy.

### 🗣 Lời thoại: đọc hai cột slide (1 phút)

> Zapier và Make cũng làm dây chuyền. Nhưng họ **cho bạn thuê dây chuyền của họ**: tiện, dùng ngay, nhưng có ba điểm cần cân nhắc.
>
> **Chi phí leo thang.** Họ tính tiền theo từng bước, từng thao tác. Luồng càng dài, dữ liệu càng nhiều thì càng tốn.
>
> **Dữ liệu đi qua nhà người khác.** Dữ liệu khách hàng chạy qua máy chủ của nhà cung cấp. Ngân hàng, bệnh viện hay công ty có quy định nội bộ chặt thường phải cân nhắc kỹ.
>
> **Code bị giới hạn.** Các nền tảng này cho viết code ở mức hạn chế.
>
> n8n cho phép bạn **tự dựng dây chuyền trong nhà mình**: tự cài trên máy chủ riêng, dữ liệu nằm ở chỗ bạn chọn, và có node Code chạy JavaScript, Python. Đổi lại, tự dựng thì tốn công hơn.

### ⚠ Hiệu chỉnh / lưu ý

- "**Không giới hạn**" trên slide chỉ đúng với **bản tự cài**: n8n không giới hạn số lần chạy. Nhưng máy chủ vẫn có giới hạn của nó, và vẫn tốn tiền máy chủ (nói kỹ ở slide 6). Nói: *"Không giới hạn ở đây nghĩa là phần mềm không đếm số lần chạy, không phải là miễn phí và vô tận."*
- "Private Cloud / On-premise": nếu học viên hỏi, giải thích *"On-premise là máy chủ đặt tại công ty; Private Cloud là máy chủ thuê riêng cho công ty mình."*
- Không chê Zapier, Make. Nói công bằng: đó là sản phẩm tốt cho nhu cầu khác.

### ➡ Chuyển ý

> Nói "chi phí leo thang" nghe chung chung. Slide tiếp theo mình so sánh cụ thể ba công cụ, kèm một phép tính.

---

## SLIDE 5 · Phân tích đối chiếu: So sánh n8n với Zapier và Make

| ⏱ 00:14–00:18 (4 phút) | Màn hình: slide 5 | Loại: lý thuyết |
| ------------------------- | ------------------- | ------------------ |

**Trên slide có gì:** "PHÂN TÍCH ĐỐI CHIẾU · So Sánh n8n Với Zapier Và Make".

| Tiêu chí            | n8n                     | Zapier              | Make                       |
| --------------------- | ----------------------- | ------------------- | -------------------------- |
| Mô hình mã nguồn  | Fair-code / Mở         | Đóng hoàn toàn  | Đóng hoàn toàn         |
| Khả năng Self-host  | Toàn quyền cài đặt | Không hỗ trợ     | Không hỗ trợ            |
| Định giá thực thi | 0đ khi Self-host       | Đắt theo tác vụ | Tính theo số operation   |
| Tích hợp AI Native  | AI Agent & LangChain    | Cơ bản qua API    | Module hỗ trợ vừa phải |

**Mục tiêu:** học viên nêu được 3 khác biệt (cách tính phí, tự cài, code) và hiểu fair-code.

**Câu chốt phải thuộc:** *"n8n Cloud tính theo một lần chạy cả workflow, không tính từng bước bên trong."*

### 🖥 Thao tác

Chiếu slide 5, mở song song **`B1_BangChieu.pdf` trang 1** (bảng đã sửa các chỗ slide nói chưa chính xác). Đọc hàng **"Định giá thực thi"** trước, vì đó là khác biệt dễ thấy nhất. Sau đó đọc "Self-host", "Mô hình mã nguồn", cuối cùng "AI".

### 🗣 Lời thoại: cách tính phí (1,5 phút)

> Ba công cụ này đều làm workflow. Khác biệt lớn nhất nằm ở **cách tính tiền**.
>
> Zapier tính theo **task**, Make tính theo **operation**. Hiểu nôm na là mỗi bước xử lý trên mỗi dòng dữ liệu đều bị đếm.
>
> Mình lấy ví dụ: một workflow xử lý **50 đơn hàng**, mỗi đơn đi qua **10 bước**. Với cách đếm từng bước, con số có thể lên tới khoảng **500 đơn vị**. Với **n8n Cloud**, nếu cả 50 đơn được xử lý trong một lần chạy, thì đó là **một execution**. Các bước bên trong không bị đếm thêm.
>
> Trên trang giá của n8n, họ ghi rõ: gói tính theo "workflow executions with unlimited steps", tức **số lần chạy, không giới hạn số bước**.
>
> Còn khi **tự cài** n8n, phần mềm không đếm lần chạy nào cả. Đó là ý của "0đ khi Self-host" trên slide.

### 🗣 Lời thoại: tự cài và code (1 phút)

> Hàng thứ hai: **tự cài**. Zapier và Make là dịch vụ trên mạng, bạn không thể cài phần mềm Zapier hay Make lên máy chủ của mình. n8n thì cài được, ngay trên laptop, như các bạn đã làm ở nhà.
>
> Về **code**: n8n có node Code chạy JavaScript và Python ngay trong luồng. Buổi 3 các bạn sẽ dùng nó để tính ship và hoa hồng cho 50 đơn hàng.
>
> Về **AI**: n8n có node AI Agent, xây trên nền thư viện LangChain, kết nối được nhiều mô hình AI. Chúng ta gặp nó từ Buổi 4.

### 🗣 Lời thoại: fair-code là gì (1 phút)

> Giờ mình trả lời câu "n8n có phải mã nguồn mở không?" cho chính xác.
>
> n8n **công khai mã nguồn**, các bạn xem được toàn bộ code trên GitHub, tự cài được, và dùng cho **công việc nội bộ** của doanh nghiệp thì không trả phí phần mềm. Nhưng giấy phép của n8n, gọi là **Sustainable Use License**, **có hạn chế khi đem n8n đi bán lại** như một sản phẩm hay dịch vụ. Vì có hạn chế này, n8n **không được coi là mã nguồn mở theo định nghĩa chuẩn** của tổ chức OSI. Người ta gọi mô hình này là **fair-code**.
>
> Nói gọn: **xem được mã nguồn, tự cài được, dùng nội bộ thì miễn phí; muốn bán lại thì phải đọc kỹ giấy phép.**

### ❓ Hỏi lớp

> Công ty bạn có **300 đơn hàng mỗi ngày**, mỗi đơn đi qua **8 bước**. Nền tảng tính theo từng bước sẽ đếm khoảng bao nhiêu? Còn n8n Cloud, nếu xử lý cả 300 đơn trong một lần chạy, thì tính bao nhiêu?

- **Đáp án mong đợi:** khoảng 300 × 8 = **2.400** đơn vị nếu đếm từng bước; n8n Cloud tính **1 execution** cho lần chạy đó.
- **Nếu học viên trả lời "n8n miễn phí":** sửa nhẹ: *"Bản tự cài thì phần mềm không tính phí, nhưng câu hỏi đang nói n8n Cloud, tức bản thuê. Bản thuê vẫn tính tiền, chỉ là tính theo lần chạy."*
- **Nếu không ai trả lời trong 10 giây:** tự trả lời, không chờ lâu.

### 🗣 Lời thoại chốt (30 giây)

> Không có công cụ nào luôn tốt nhất. Quy trình chỉ hai, ba bước, đội ngũ không rành kỹ thuật, cần chạy ngay trong vài phút: **Zapier** dễ nhất. Cần nhìn trực quan nhiều nhánh mà không muốn quản máy chủ: **Make** là lựa chọn tốt. Cần tự giữ dữ liệu, cần code, khối lượng lớn: **n8n** mạnh hơn.

### ⚠ Hiệu chỉnh / lưu ý

- Ô "**Fair-code / Mở**": chữ "Mở" dễ hiểu nhầm là mã nguồn mở chuẩn. Đã sửa bằng đoạn lời thoại fair-code.
- "**Đóng hoàn toàn**": cách nói gọn. Zapier và Make vẫn có API và tích hợp, chỉ là không tự cài được và không công khai mã nguồn.
- Slide **thiếu hàng "độ dễ cho người mới"**. Nói thêm cho công bằng: Zapier dễ nhất, Make dễ, n8n mức trung bình.
- **Trước khi dạy:** mở trang giá Zapier và Make, kiểm tra họ còn gọi đơn vị tính phí là "task" và "operation" không (Make có thể đã đổi tên). Không đọc con số giá từ trí nhớ.
- Ví dụ "500 đơn vị" là ước lượng minh họa. Cách đếm thật của từng hãng khác nhau (ví dụ Zapier thường không đếm bước trigger). Nói "**khoảng**", "**có thể lên tới**".

### ➡ Chuyển ý

> Slide tiếp theo có một con số rất to: **0 đồng**. Mình cần nói rõ con số này đúng ở đâu và sai ở đâu.

### ⏩ Co giãn

- Thiếu giờ: bỏ câu hỏi 300 đơn, giữ ví dụ 50 đơn và đoạn fair-code.
- Dư giờ: mở trang giá n8n trực tiếp, chỉ dòng "unlimited steps".

---

## SLIDE 6 · Kinh nghiệm thực chiến: "0 ĐỒNG"

| ⏱ 00:18–00:21 (3 phút) | Màn hình: slide 6, có thể vẽ thêm bảng chi phí | Loại: lý thuyết |
| ------------------------- | ------------------------------------------------------ | ------------------ |

**Trên slide có gì:** Nhãn "KINH NGHIỆM THỰC CHIẾN". Tiêu đề: *3 Lỗi Phổ Biến Khi Đồng Bộ Dữ Liệu*. Khung giữa: **0 ĐỒNG** · *Phí thực thi khi triển khai trên máy chủ riêng* · *Không lo giới hạn số lượng bước chạy mỗi tháng.*

**Mục tiêu:** học viên hiểu "0 đồng" là phí **phần mềm**, không phải chi phí **vận hành**; biết bảng giá Cloud cơ bản; biết lịch chạy có thể "ăn" hết hạn mức.

**Câu chốt phải thuộc:** *"0 đồng là phí phần mềm. Máy chủ, sao lưu, bảo mật và người quản trị thì vẫn tốn."*

### ⚠ Hiệu chỉnh bắt buộc (đọc trước khi lên lớp)

- **Tiêu đề slide sai nội dung:** tiêu đề ghi "3 Lỗi Phổ Biến Khi Đồng Bộ Dữ Liệu" nhưng nội dung là "0 ĐỒNG". Đây là lỗi slide. Khi chiếu, nói: *"Tiêu đề slide này bị nhầm, nội dung đúng là chi phí khi tự cài."* Báo bộ phận làm slide sửa.
- Chữ "**không lo giới hạn số lượng bước chạy**": n8n Cloud cũng không đếm bước; khác biệt thật của self-host là **không giới hạn số lần chạy** (executions).

### 🗣 Lời thoại (1,5 phút)

> Các bạn thấy tiêu đề slide này ghi "3 lỗi phổ biến khi đồng bộ dữ liệu", nhưng nội dung lại là "0 đồng". Tiêu đề bị nhầm, mình nói theo nội dung.
>
> Con số **0 đồng** đúng với **một thứ**: phí **phần mềm**. Khi tự cài n8n bản Community, n8n không thu tiền theo số lần chạy.
>
> Nhưng đừng hiểu là "miễn phí hoàn toàn". Tự cài thì các bạn vẫn trả: tiền **máy chủ**, tiền **điện, Internet**, thời gian **cập nhật** phiên bản, **sao lưu** dữ liệu, **giám sát** xem nó còn chạy không, **bảo mật** máy chủ, và quan trọng nhất là **người quản trị**. Nếu mất dữ liệu vì không sao lưu, hay bị tấn công vì không cập nhật bản vá, chi phí có thể lớn hơn nhiều so với tiền thuê n8n Cloud.

### 🖥 Thao tác: vẽ hoặc chiếu bảng chi phí

Chiếu **`B1_BangChieu.pdf` trang 2**.

Số liệu từ trang giá n8n, kiểm tra ngày 23/11/2026. **Kiểm tra lại trước khi dạy.**

| Cách dùng              | Chi phí                     | Ghi chú                                                       |
| ------------------------ | ---------------------------- | -------------------------------------------------------------- |
| n8n Cloud dùng thử     | Miễn phí, không cần thẻ | 14 ngày; 1.000 lần chạy; tối đa 180 giây mỗi lần chạy |
| n8n Cloud Starter        | 20€/tháng, trả theo năm  | 2.500 lần chạy mỗi tháng; lịch sử chạy giữ 7 ngày     |
| n8n Cloud Pro            | 50€/tháng, trả theo năm  | 10.000 lần chạy mỗi tháng                                  |
| Self-host bản Community | Miễn phí phần mềm        | Tốn máy chủ và công quản trị                            |

### 🗣 Lời thoại (1 phút)

> Tóm lại: dùng thử để học thì miễn phí. Chạy cho doanh nghiệp thật thì tính theo nhu cầu. Tự cài thì tiền bỏ ra là máy chủ và thời gian của người quản trị.
>
> Lớp mình chọn thế này: **Buổi 1 đến Buổi 4 dùng bản local** trên máy các bạn, miễn phí, không hết hạn. **Buổi 5 và 6 dùng Cloud dùng thử**, vì lúc đó cần nhận tin từ bên ngoài. Lát nữa ở slide 9 mình giải thích vì sao.
>
> Một cảnh báo: **đừng đặt lịch chạy mỗi phút rồi quên tắt** trên Cloud. Mỗi lần chạy trừ một execution. Bản dùng thử có 1.000 lần; lịch mỗi phút sẽ ăn hết trong khoảng **17 tiếng**. Hết hạn mức, các lần chạy sau **báo lỗi ngay**, không xếp hàng chờ.

### ➡ Chuyển ý

> Giá là một chuyện. Vì sao kỹ sư thích n8n? Slide tiếp theo là bốn trụ cột.

### ⏩ Co giãn

- Thiếu giờ: không vẽ bảng, chỉ nói câu chốt và cảnh báo lịch chạy.

---

## SLIDE 7 · Sức mạnh công nghệ: 4 trụ cột

| ⏱ 00:21–00:23 (2 phút) | Màn hình: slide 7 | Loại: lý thuyết |
| ------------------------- | ------------------- | ------------------ |

**Trên slide có gì:** "SỨC MẠNH CÔNG NGHỆ · 4 Trụ Cột Khiến n8n Khác Biệt". Bốn thẻ: **Bảo Mật Nội Bộ** (Dữ liệu lưu nội bộ 100%) · **Viết Code Linh Hoạt** (Tích hợp JavaScript và Python) · **400+ Tích Hợp** (Kết nối ứng dụng tức thì) · **AI Agent Sẵn Sàng** (Tương tác LLM đa kênh).

**Mục tiêu:** gắn mỗi trụ cột vào một buổi cụ thể của project; phân biệt n8n và Dify.

**Câu chốt phải thuộc:** *"Dify làm bộ não. n8n làm đường ống. Hai cái ghép được với nhau."*

### 🗣 Lời thoại (1,5 phút)

Đọc từng thẻ, mỗi thẻ gắn ngay vào project:

| Trụ cột              | Nói gì                                                           | Gắn vào khóa học                                           |
| ---------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------- |
| Bảo mật nội bộ     | Khi tự cài, dữ liệu nằm trên máy hoặc máy chủ của mình | Bản local của lớp: dữ liệu nằm ngay trên máy mỗi bạn |
| Viết code linh hoạt  | Node Code chạy JavaScript, Python                                 | Buổi 3: tính ship và hoa hồng 50 đơn                     |
| Hàng trăm tích hợp | Node dựng sẵn cho rất nhiều ứng dụng                         | Hôm nay: Telegram, Discord. Buổi 2: Google Sheets, Gmail     |
| AI Agent               | Node AI Agent, bộ nhớ, công cụ                                 | Buổi 4: AI chấm mức khẩn. Buổi 5: chatbot                 |

> Hôm nay mình chỉ dùng hai trụ cột: **dữ liệu ở máy mình**, và **tích hợp**. Code và AI để các buổi sau.
>
> Về AI Agent: có node AI Agent không có nghĩa là agent tự thông minh. Agent tốt hay dở do **người thiết kế** quyết định: prompt, dữ liệu, quy tắc kiểm soát.

### 🗣 Lời thoại: n8n và Dify (30 giây, chốt Phần 01)

> Dify mạnh ở xây ứng dụng AI: chatbot, kho tri thức, hội thoại. n8n mạnh ở kết nối hệ thống, xử lý dữ liệu và tự vận hành. **Dify làm bộ não, n8n làm đường ống**, và Buổi 5 chúng ta sẽ ghép hai cái lại.
>
> Xong phần lý thuyết đầu. Giờ chúng ta nói chuyện cài đặt.

### ⚠ Hiệu chỉnh / lưu ý

- "**400+** tích hợp": con số thay đổi theo thời gian. Nói "**hàng trăm** tích hợp".
- "Dữ liệu lưu nội bộ **100%**": chỉ đúng khi tự cài **và** workflow không gửi dữ liệu ra ngoài. Hôm nay gửi tin qua Telegram thì nội dung tin nằm trên máy chủ Telegram. Nếu học viên hỏi, nói đúng như vậy.

### ➡ Chuyển ý

> Có hai cách dùng n8n. Mình mở Phần 02.

---

# PHẦN 2 · CÀI ĐẶT VÀ TRIỂN KHAI (SLIDE 8–11)

## SLIDE 8 · Phần 02: Cài đặt và triển khai

| ⏱ 00:23–00:23:30 (30 giây) | Màn hình: slide 8 | Loại: chuyển phần |
| ----------------------------- | ------------------- | -------------------- |

**Trên slide có gì:** "PHẦN 02 · Cài Đặt & Triển Khai Môi Trường n8n". Phụ đề: *Chọn lựa giữa nền tảng n8n Cloud nhanh gọn hoặc triển khai Self-host linh hoạt.*

**Câu chốt phải thuộc:** *"Cloud là n8n chạy giúp bạn trên mạng. Self-host là bạn tự chạy."*

### 🗣 Lời thoại

> Có hai cách dùng n8n. **Cloud**: n8n chạy trên máy chủ của hãng, bạn chỉ cần trình duyệt. **Self-host**: bạn tự cài n8n trên máy tính hoặc máy chủ của mình.
>
> Phần này không bắt các bạn chọn một lần cho mãi mãi. Lớp mình sẽ dùng cả hai, mỗi cách đúng lúc của nó.

---

## SLIDE 9 · Kiến trúc triển khai: Cloud hay Self-host

| ⏱ 00:23:30–00:28:30 (5 phút) | Màn hình: slide 9, sau đó bảng chi tiết | Loại: lý thuyết + hỏi |
| ------------------------------- | --------------------------------------------- | ------------------------- |

**Trên slide có gì:** "KIẾN TRÚC TRIỂN KHAI · Lựa Chọn Bản Cloud Hay Self-Host?"

| Bản n8n Cloud                                                    | Bản Self-Hosted                                                 |
| ----------------------------------------------------------------- | ---------------------------------------------------------------- |
| **Khởi tạo tức thì:** Sẵn sàng dùng dưới 2 phút.  | **Kiểm soát toàn diện:** Lưu trữ cục bộ hoặc VPS. |
| **Hạ tầng tự động:** Không cần quản trị máy chủ. | **Tối ưu chi phí:** Chạy số lượng lớn workflows.   |
| **Phù hợp:** Người mới bắt đầu và nhóm nhỏ.      | **Phù hợp:** Doanh nghiệp và kỹ sư tự động hóa.  |

**Mục tiêu:** học viên chọn được Cloud hay self-host theo tình huống; hiểu vì sao lớp dùng local (B1–B4) rồi Cloud (B5–B6); hiểu vì sao local không nhận được webhook từ bên ngoài.

**Câu chốt phải thuộc:** *"Cloud giống thuê nhà có người quản lý. Self-host giống tự xây nhà."*

### 🗣 Lời thoại: so sánh bằng hình ảnh (1 phút)

> **n8n Cloud giống thuê nhà có người quản lý.** Dọn vào ở ngay, điện nước, sửa chữa đã có người lo. Đổi lại, trả tiền thuê hằng tháng, và phải theo nội quy của tòa nhà, ví dụ giới hạn số lần chạy.
>
> **Self-host giống tự xây nhà.** Tốn công: tự lo cài đặt, cập nhật, sao lưu, bảo mật. Đổi lại, không ai thu tiền thuê phần mềm, không ai giới hạn số lần chạy, và dữ liệu nằm hoàn toàn trong tay bạn.

### 🖥 Thao tác: chiếu hoặc vẽ bảng chi tiết

Chiếu **`B1_BangChieu.pdf` trang 3**. Bảng này cũng có trong Phụ lục G gửi học viên.

|                                         | **n8n Cloud**                          | **Self-host (máy mình hoặc VPS)**                              |
| --------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------------- |
| Bắt đầu                              | Đăng ký là dùng                         | Phải cài đặt                                                        |
| Máy chủ                               | Hãng lo                                     | **Bạn lo**: cập nhật, sao lưu, bảo mật                      |
| Nhận webhook từ bên ngoài (Buổi 5) | **Có URL công khai sẵn**            | Máy cá nhân: không. Cần VPS có tên miền và HTTPS, hoặc tunnel |
| Chạy 24/7                              | Có                                          | **Chỉ khi máy bật** và n8n đang chạy                        |
| Chi phí                                | Dùng thử 14 ngày, sau đó trả theo gói | Phần mềm miễn phí; tốn máy chủ và công quản trị              |
| Giới hạn                              | Số lần chạy theo gói                     | Không giới hạn số lần chạy                                        |
| Dữ liệu nằm ở                       | Máy chủ của hãng                         | Máy hoặc VPS bạn chọn                                               |
| Hợp với                               | Người mới, nhóm nhỏ                     | Doanh nghiệp có kỹ thuật, dữ liệu nhạy cảm, khối lượng lớn  |

### 🗣 Lời thoại: phạm vi lớp học (1,5 phút, **nói rõ vì học viên sẽ hỏi**)

> Lớp mình dùng **kết hợp** cả hai.
>
> **Buổi 1 đến Buổi 4**, các bạn dùng n8n **chạy ngay trên máy mình**. Miễn phí, không hết hạn. Bốn buổi này chủ yếu xử lý dữ liệu và **gửi tin ra ngoài**: gửi Telegram, gửi Discord, gọi AI. Chiều "từ máy mình đi ra" thì bản local làm tốt.
>
> **Buổi 5** thì khác. Lúc đó chúng ta cần **nhận tin từ bên ngoài vào**: khách nhắn Telegram, Telegram phải gọi được vào n8n của các bạn. Mà máy các bạn nằm sau modem nhà mạng, không có địa chỉ công khai. Telegram không thể gọi vào `localhost`, vì `localhost` nghĩa là "chính máy này", chỉ máy các bạn hiểu.
>
> Vì vậy Buổi 5 chúng ta dùng **n8n Cloud dùng thử**, có sẵn địa chỉ công khai. Bản dùng thử chỉ có **14 ngày**. Nếu các bạn đăng ký ngay hôm nay thì đến Buổi 5 đã hết hạn. Nên: **đăng ký Cloud sát Buổi 5**, mình sẽ nhắc.

### 📚 Kiến thức nền cho giảng viên (nói khi được hỏi)

- **Khó khăn thật của self-host trên máy cá nhân:** tắt máy là dừng; không có địa chỉ công khai; phải tự sao lưu thư mục dữ liệu `.n8n`; phải tự cập nhật; lần cài đầu tải khoảng 2 GB, khởi động chậm (khoảng 4 phút trên máy giảng viên).
- **Cài bằng npm** được tài liệu chính thức của n8n đánh dấu **deprecated từ n8n 3.0**. Với doanh nghiệp chạy thật, hướng chuẩn là **Docker trên VPS**. Lớp học vẫn dùng npm vì đơn giản.
- **n8n Assistant** (trợ lý AI trong giao diện) **không hoạt động khi cài bằng npm**. Học viên có thể thấy nút "Ask n8n Assistant" hoặc trang Assistant: bỏ qua.
- Tunnel (`--tunnel`): tài liệu chính thức chỉ dành cho môi trường phát triển. Không dùng cho lớp.

### ❓ Hỏi lớp

> Công ty bạn xử lý **dữ liệu khách hàng nhạy cảm**, ví dụ hồ sơ bệnh nhân hay số tài khoản ngân hàng. Bạn chọn Cloud hay self-host? Vì sao?

- **Đáp án mong đợi:** không có đáp án tuyệt đối. Cần xem **quy định bảo mật** của công ty, **mức nhạy cảm** của dữ liệu, **năng lực kỹ thuật** của đội, và **chi phí**. Self-host cho thêm quyền kiểm soát, nhưng cũng thêm trách nhiệm: tự cài mà không biết bảo mật thì còn rủi ro hơn dùng Cloud.
- **Nếu cả lớp trả lời "self-host":** hỏi tiếp *"Nếu công ty không có ai biết quản trị máy chủ thì sao?"* để thấy mặt trái.
- **Nếu không ai trả lời sau 10 giây:** gọi tên một học viên đã giơ tay ở slide 2.

### ⚠ Hiệu chỉnh

- "**Sẵn sàng dùng dưới 2 phút**": thời gian thực tế phụ thuộc xác nhận email và mạng. Đừng hứa con số này.

### ➡ Chuyển ý

> Các bạn đã cài bản local ở nhà rồi. Giờ mình kiểm tra cả lớp xem đã chạy được chưa.

### ⏩ Co giãn

- Thiếu giờ: bỏ bảng chi tiết, chỉ nói hình ảnh thuê nhà/xây nhà và đoạn phạm vi lớp học; bỏ câu hỏi tình huống.

---

## SLIDE 10 · Thực thi cài đặt: 3 bước cài n8n local

| ⏱ 00:28:30–00:33:30 (5 phút) | Màn hình: slide 10, sau đó PowerShell + Chrome | Loại: **thực hành** |
| ------------------------------- | -------------------------------------------------- | ---------------------------- |

**Trên slide có gì:** "THỰC THI CÀI ĐẶT · 3 Bước Cài Đặt n8n Local Siêu Tốc". **01** Chuẩn Bị Node.js (Cài đặt môi trường runtime) · **02** Chạy Lệnh NPX (`npx n8n`) · **03** Mở Trình Duyệt (`localhost:5678`).

**Mục tiêu:** cả lớp mở được `localhost:5678`; hiểu n8n local là một chương trình chạy trong PowerShell, giao diện là trang web; thấy tận mắt "tắt PowerShell là n8n dừng".

**Câu chốt phải thuộc:** *"n8n local không phải phần mềm có biểu tượng để bấm. Nó chạy trong cửa sổ PowerShell, và giao diện là một trang web."*

### 🗣 Lời thoại: lớp mình làm hơi khác slide (30 giây)

> Slide ghi lệnh `npx n8n`. Lớp mình dùng cách **chắc chắn hơn**, như trong file PDF hướng dẫn các bạn đã làm: cài Node.js **24** bằng công cụ **fnm**, rồi cài n8n **ghim đúng phiên bản 2.48.7**. Mục đích là cả lớp dùng **giống hệt nhau**, để khi một bạn gặp lỗi thì cả lớp cùng hiểu.

### 🗣 Lời thoại: giải thích từng thành phần (1,5 phút)

| Thành phần                  | Là gì                                                     | Ví dụ để nói                                                     |
| ----------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| Node.js                       | Phần mềm nền để n8n chạy (n8n viết bằng JavaScript) | Giống "động cơ"; n8n là chiếc xe chạy trên động cơ đó    |
| fnm                           | Công cụ cài nhiều phiên bản Node.js song song         | Một cái kệ chứa nhiều phiên bản, cần bản nào lấy bản đó |
| `npm install -g n8n@2.48.7` | Cài n8n đúng phiên bản 2.48.7                          | Mua đúng mẫu xe cả lớp thống nhất                              |
| `n8n start`                 | Bật "máy chủ" n8n trên máy bạn                        | Nổ máy                                                              |
| `localhost:5678`            | Địa chỉ n8n trên chính máy bạn; 5678 là "cổng"     | `localhost` là "nhà mình", 5678 là "số phòng"                 |

> Vì sao phải đúng Node **24**? Tài liệu chính thức của n8n yêu cầu Node.js **từ 20.19 đến 24.x**. Nếu cài "bản mới nhất" thì có thể ra Node 26, nằm ngoài khoảng này. Đó là lý do lớp mình ghim số.
>
> Điểm quan trọng nhất: **n8n local không phải phần mềm có biểu tượng để bấm**. Nó là một chương trình chạy trong cửa sổ PowerShell. Giao diện các bạn thấy là **một trang web** mở bằng Chrome. **Đóng cửa sổ PowerShell là n8n tắt.**

### 🖥 Thao tác: kiểm tra cả lớp (2 phút)

> Bây giờ mỗi bạn mở Chrome, vào địa chỉ `localhost:5678`. Ai thấy giao diện n8n thì gõ **XONG**. Ai chưa thấy thì gõ **KẸT** kèm dòng thông báo lỗi.

- Đếm XONG/KẸT. Ghi tên người KẸT vào danh sách.
- **Không xử lý từng người trước cả lớp.** Giao trợ giảng hỗ trợ riêng, hoặc cho người đó xem chung màn hình với bạn bên cạnh. Giải lao xử lý tiếp.
- Nếu một học viên báo `ERR_CONNECTION_REFUSED`: *"n8n chưa khởi động xong. Nhìn cửa sổ PowerShell, chờ dòng 'Editor is now accessible via...' rồi tải lại trang."*

### 🖥 Thao tác: demo "tắt là dừng" (1 phút)

1. Đặt cửa sổ PowerShell đang chạy n8n cạnh Chrome.
2. Chỉ dòng `Editor is now accessible via: http://localhost:5678`.
3. Nhấn **Ctrl + C** trong PowerShell.
4. Tải lại trang Chrome: trang báo không kết nối được.
5. **Không chờ bật lại.** Chuyển sang n8n dự phòng (cửa sổ khác đã chạy sẵn) hoặc bật lại và nói tiếp trong lúc chờ.

> Các bạn thấy: mình vừa nhấn Ctrl + C, trang web chết ngay. PowerShell không chỉ là cửa sổ gõ lệnh, nó **đang chạy cả máy chủ n8n**. Đây là khác biệt quan trọng giữa local và Cloud. Cloud thì tắt máy tính của bạn, n8n vẫn chạy.
>
> Mình bật lại nhé. Khởi động lần đầu có thể mất vài phút, đó là bình thường. **Đừng nhấn Ctrl + C giữa lúc đang khởi động.**

### ⚠ Lưu ý

- **Bật n8n dự phòng trước giờ học** nếu muốn demo tắt mà không mất thời gian chờ. Hoặc chỉ nói, không demo.
- Học viên chưa cài được: xem Phụ lục C. Phương án cuối: cho riêng người đó dùng Cloud dùng thử trong buổi này.
- Nếu học viên dùng macOS: hướng dẫn PDF chỉ viết cho Windows. Hỗ trợ riêng sau giờ.

### ✅ Check

- Chrome mở được `localhost:5678`.
- Đã tạo tài khoản owner (ở nhà) và đang ở màn hình **Overview**.
- Học viên hiểu tài khoản này **chỉ nằm trên máy mình**, không phải tài khoản n8n Cloud.

### ➡ Chuyển ý

> Đó là bản local. Còn bản Cloud trông thế nào? Mình cho các bạn xem, nhưng hôm nay **chưa ai đăng ký**.

---

## SLIDE 11 · Khởi tạo đám mây: Thiết lập tài khoản n8n Cloud

| ⏱ 00:33:30–00:36 (2,5 phút) | Màn hình: slide 11, sau đó ảnh chụp hoặc tài khoản Cloud của giảng viên | Loại: demo (chỉ xem) |
| ------------------------------ | ----------------------------------------------------------------------------------- | ---------------------- |

**Trên slide có gì:** "KHỞI TẠO ĐÁM MÂY · Thiết Lập Tài Khoản n8n Cloud". **1** Đăng Ký Tài Khoản (Truy cập cổng n8n.io Cloud) · **2** Chọn Tên Miền (Khởi tạo instance URL riêng) · **3** Vào Workspace (Bắt đầu thiết kế workflow).

**Mục tiêu:** học viên biết các bước đăng ký Cloud và hiểu "instance" là gì; **không đăng ký hôm nay**.

**Câu chốt phải thuộc:** *"Đăng ký Cloud sát Buổi 5, vì bản dùng thử chỉ có 14 ngày."*

### 🗣 Lời thoại (30 giây)

> Đây là cách đăng ký n8n Cloud. Mình **làm mẫu** cho các bạn xem, nhưng **hôm nay chưa ai đăng ký**. Lý do mình đã nói: bản dùng thử chỉ có 14 ngày, khóa mình kéo dài 6 tuần.

### 🖥 Thao tác: demo (1,5 phút)

Mở ảnh chụp từng bước đã chuẩn bị (hoặc đăng nhập tài khoản Cloud dùng thử của giảng viên). Chỉ lần lượt:

1. Trang n8n.io, nút bắt đầu dùng thử. Chỉ dòng **không cần thẻ tín dụng**.
2. Điền email, tên, mật khẩu. Nói: *"Dùng email riêng cho việc học, không dùng email công ty."*
3. Chọn **tên instance**. Địa chỉ có dạng `ten-cua-ban.app.n8n.cloud`.
4. Màn hình sau khi vào: **Overview**, gần giống bản local.
5. Chỗ hiển thị số ngày dùng thử còn lại `[chưa kiểm chứng: xác nhận vị trí trên màn hình thật]`.

### 🗣 Lời thoại khi demo

> **Instance** giống một "căn phòng n8n riêng" của bạn trên mạng. Tên instance tạo ra một địa chỉ công khai, ví dụ `lanho-store.app.n8n.cloud`. Đến Buổi 5, Telegram sẽ gọi vào địa chỉ này. Khi đăng ký, **ghi lại tên instance** của mình.
>
> Các bạn thấy giao diện bên trong gần giống hệt bản local. Những gì học từ Buổi 1 đến Buổi 4 trên local, sang Cloud dùng y như vậy.

### 📚 Giới hạn bản dùng thử (theo trang giá, 23/11/2026)

1.000 lần chạy · 5 lần chạy đồng thời · tối đa 180 giây mỗi lần chạy · 1 dự án. Dòng "Free 14-day trial, no credit card required" hiện ở trang đăng ký Cloud.

### 🗣 Lời thoại chốt

> Nhắc lại: **đăng ký Cloud sát Buổi 5**. Và khi đã có Cloud, **đừng để lịch chạy mỗi phút rồi quên tắt**, vì bản dùng thử chỉ có 1.000 lần chạy.

### ⚠ Hiệu chỉnh

- Slide ghi "Chọn **Tên Miền**". Chính xác hơn là "chọn **tên instance**" (tên con trong `app.n8n.cloud`), không phải mua tên miền riêng.
- Giao diện đăng ký thay đổi theo thời gian. Không hứa vị trí từng nút.

### ➡ Chuyển ý

> Từ giờ các bạn sẽ thực hành nhiều. Mở n8n local của các bạn lên, mình đi một vòng giao diện.

---

# PHẦN 3 · GIAO DIỆN VÀ QUẢN TRỊ (SLIDE 12–15)

## SLIDE 12–15 · Tour Workspace theo màn hình thật (gộp 4 slide)

| ⏱ 00:36–00:55 (19 phút) | Màn hình: slide 12 (30 giây), sau đó **n8n** (zoom 125–150%) | Loại: **thực hành** + lý thuyết gắn vào màn hình |
| ------------------------- | --------------------------------------------------------------- | ------------------------------------------------- |

**Vì sao gộp:** bốn slide này đều nói về giao diện và quản trị, nhưng slide vẽ theo giao diện cũ. Đi theo **màn hình thật** dễ hiểu hơn và học viên làm theo được ngay. Slide chỉ chiếu lướt để giữ mạch, phần giảng nằm trên n8n.

**Trên các slide có gì (để biết mà chiếu lướt):**

| Slide | Nội dung | Được giảng ở |
| --- | --- | --- |
| 12 | "PHẦN 03 · Giao Diện Workspace & Quản Trị Hệ Thống" | Mở đầu (A0) |
| 13 | 3 vùng: Thanh điều hướng · Vùng Canvas · Lịch sử chạy | A2, A5, Phần B |
| 14 | Phân quyền: Owner & Admin · Member | C1 (khi chỉ vào nhãn **Personal** và **Settings**) |
| 15 | Credentials & API Keys: mã hóa, tái sử dụng | C2 (khi mở tab **Credentials**) |

**Mục tiêu:** học viên tự tìm được các vùng chính trên **bản của mình**; biết mỗi tab ở Overview dùng để làm gì; nắm bốn từ workflow, node, trigger, execution; hiểu phân quyền và credential; tạo xong workflow `01_ThongBao`.

**Câu chốt phải thuộc:** *"Overview là sảnh: thấy mọi thứ mình có. Bấm vào một workflow là vào xưởng. Khóa thì cất trong tủ Credentials."*

### ⚠ Hiệu chỉnh: slide khác màn hình 2.48.7

- Slide vẽ Executions ở thanh bên. Bản 2.48.7: Executions là **một tab ở Overview** (lịch sử của mọi workflow) **và** một tab bên trong từng workflow.
- Slide gọi nút bật workflow là "Activate". Bản 2.48.7 gọi là **Publish**.
- Nút tạo workflow: trang Overview **đã có workflow** hiện nút **Create workflow** (góc phải trên). Trang **trống** (học viên mới cài) hiện nút **Build a workflow** ở giữa trang.
- Credentials không nằm ở thanh bên mà là **một tab ở Overview**.

### Sơ đồ màn hình Overview (chiếu hoặc vẽ lên bảng)

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ ① Get ready for n8n 3.0 ... Settings > Migration Report               ✕ │
├───────────────┬──────────────────────────────────────────────────────────┤
│ ② n8n  +  🔍 ▯ │ ③ Overview                          [Create workflow ▾] │
│   New chat    │ ④ Prod. executions │ Failed │ Failure rate │ Time saved │ │
│   Overview    │ ⑤ Workflows  Agents  Credentials  Executions  Variables  │
│               │    Data tables                                           │
│               │ ⑥ [Search]  [Sort by last updated]  [Filter]            │
│               │   01_ThongBao   Last updated · Created   2  Personal ... │
│   Templates   │                                                          │
│   Insights    │                                                          │
│   Help        │                                                          │
│   Settings    │                                                          │
└───────────────┴──────────────────────────────────────────────────────────┘
```

Thứ tự đi: **① → ② → ③ → ④ → ⑤ → ⑥**, từ trên xuống, từ trái sang. Học viên chỉ cần nhớ hai vùng lớn: **thanh bên trái** để đi lại, **khung giữa** để làm việc.

---

### PHẦN A · Trang Overview (6,5 phút · 00:36–00:42:30)

#### A0 · Mở đầu (1 phút) · chiếu slide 12 rồi chuyển sang n8n

> Từ lúc này chúng ta chuyển sang **thực hành**. Mỗi bạn mở n8n của mình ở `localhost:5678`, để cửa sổ n8n cạnh cửa sổ lớp học.
>
> Slide phần này vẽ giao diện cũ, nên mình đi thẳng trên **màn hình thật**. Mình chơi trò **"đi tìm kho báu"**: mình nói tên một thứ, các bạn tìm trên màn hình của mình, thấy rồi gõ **XONG**, không thấy gõ **KẸT**.
>
> Màn hình các bạn có thể **trống trơn** vì chưa có workflow nào; màn hình mình có sẵn `01_ThongBao` là workflow demo lúc đầu buổi. Khác chỗ đó là bình thường.

🖥 Giảng viên chờ khoảng 70% lớp XONG rồi mới chỉ trên màn hình mình, ở mọi điểm bên dưới.

#### A1 · Vùng ① Thanh thông báo trên cùng (15 giây)

> Dòng trên cùng: *"Get ready for n8n 3.0"*. n8n báo trước là sắp có bản 3.0 và mời kiểm tra workflow nào cần sửa. **Không ảnh hưởng gì đến bài học.** Bấm dấu ✕ để tắt.

⚠ Nếu học viên hỏi thêm: *"Mình đã kiểm tra ở Settings → Migration Report, workflow của lớp tương thích với 3.0."*

#### A2 · Vùng ② Thanh bên trái: nơi đi lại (1 phút)

| # | Tìm | 🗣 Nói gì |
| --- | --- | --- |
| 1 | **Overview** | "Trang chủ, giống **sảnh** của tòa nhà: thấy mọi workflow, credential, bảng dữ liệu bạn có. Lạc ở đâu thì bấm Overview để về." |
| 2 | Dấu **+** cạnh logo | "Tạo nhanh: workflow, credential... Cùng việc với nút Create workflow." |
| 3 | Kính lúp 🔍 | "Tìm nhanh workflow theo tên. Khi có hai chục workflow sẽ cần." |
| 4 | Ô vuông ▯ | "Thu gọn hoặc mở rộng thanh bên, khi màn hình nhỏ." |
| 5 | **New chat** | "Trợ lý AI của n8n. Khóa mình **không dùng**." |
| 6 | **Templates** (góc dưới) | "Kho workflow mẫu của cộng đồng, copy về dùng được. Làm xong khóa, đây là chỗ học tiếp." |
| 7 | **Insights** | "Thống kê số lần chạy, lỗi. Bấm vào sẽ thấy **ổ khóa Upgrade**: bản chi tiết là tính năng trả phí. Bản tóm tắt miễn phí chính là các con số ở vùng ④. '0 đồng' ở slide 6 là phí chạy workflow, không phải mọi tính năng đều miễn phí; những gì khóa này cần đều miễn phí." |
| 8 | **Help** | "Tài liệu, diễn đàn, có dấu chấm đỏ khi có tin mới." |
| 9 | **Settings** | "Cài đặt: tài khoản, người dùng, phiên bản n8n. Lát nữa nói về phân quyền mình quay lại đây." |

⚠ **New chat** dùng trợ lý AI của n8n, thường **không dùng được** trên bản cài bằng npm. Học viên tò mò bấm thử thì nói *"bỏ qua, quay lại Overview"*.

#### A3 · Vùng ③ Tiêu đề và nút tạo (30 giây)

> Dòng chữ dưới chữ Overview ghi: *"All the workflows, credentials and data tables you have access to"*, tức **mọi workflow, credential và bảng dữ liệu bạn được phép truy cập**. Ba thứ này là "tài sản" chính trong n8n.
>
> Nút màu hồng **Create workflow** ở góc phải để tạo workflow mới. Mũi tên ▾ bên cạnh mở thêm lựa chọn tạo credential hoặc bảng dữ liệu. Ai màn hình đang trống sẽ thấy nút **Build a workflow** ở giữa trang, cùng tác dụng.

#### A4 · Vùng ④ Năm thẻ số liệu (1 phút)

| Thẻ | 🗣 Nói gì |
| --- | --- |
| **Prod. executions** | "Số lần chạy **thật**, tức workflow đã Publish và tự chạy theo trigger. Lần bấm tay để thử **không tính**. Vì vậy dù mình đã chạy demo, số vẫn là 0." |
| **Failed prod. executions** | "Số lần chạy thật bị lỗi." |
| **Failure rate** | "Tỉ lệ lỗi. Doanh nghiệp nhìn con số này mỗi sáng." |
| **Time saved** | "Thời gian tiết kiệm được. Đang là `--` vì mình chưa khai báo mỗi lần chạy tiết kiệm bao nhiêu phút." |
| **Run time (avg.)** | "Thời gian chạy trung bình mỗi lần." |

> Hôm nay các con số đều là 0, không sao. **Buổi 6** mình quay lại đây để canh workflow chạy 24/7: chạy bao nhiêu lần, lỗi bao nhiêu.

`[chưa kiểm chứng: lần bấm tay không tính vào Prod. executions; cách khai báo Time saved]`

#### A5 · Vùng ⑤ Sáu tab: nơi cất "tài sản" (2 phút)

Bấm vào **từng tab** khi nói.

| Tab | 🗣 Nói gì | Dùng ở buổi |
| --- | --- | --- |
| **Workflows** | "Danh sách workflow. Tab mặc định." | Mọi buổi |
| **Agents** `Preview` | "Tính năng mới đang thử nghiệm. Khóa mình **không dùng**; AI Agent mình học bằng **node** từ Buổi 4." | Không dùng |
| **Credentials** | "**Tủ khóa**: nơi cất token, mật khẩu. Hôm nay trống. Mình nói kỹ ngay sau đây (C2)." | Từ Lab 02 |
| **Executions** | "**Lịch sử chạy** của **mọi** workflow: lần nào chạy, thành công hay lỗi, dữ liệu đi qua ra sao. Bên trong từng workflow cũng có tab Executions riêng." | Mọi buổi, nhất là Buổi 6 |
| **Variables** | "Biến dùng chung cho nhiều workflow, ví dụ tên cửa hàng. Trên bản miễn phí có thể bị khóa." | Không dùng |
| **Data tables** | "**Bảng dữ liệu ngay trong n8n**, giống một bảng Excel nhỏ, không cần Google Sheets." | Buổi 3 trở đi (Mức Lõi) |

> Nhớ ba tab quan trọng nhất: **Workflows** là việc mình làm, **Credentials** là khóa, **Executions** là lịch sử.

`[chưa kiểm chứng: Variables có bị khóa trên bản Community không]`

#### A6 · Vùng ⑥ Danh sách workflow (1 phút)

Chỉ trên màn hình giảng viên (học viên chưa có workflow).

> Phía trên danh sách là ô **Search**, nút **Sort by last updated** (sắp theo lần sửa gần nhất) và **bộ lọc**.
>
> Mỗi dòng là một workflow: **tên**, **lần sửa cuối**, **ngày tạo**. Bên phải có nhãn **Personal**, nghĩa là workflow nằm trong **không gian cá nhân** của mình. Trong doanh nghiệp, workflow có thể nằm trong không gian chung của một nhóm; đó là chuyện phân quyền, nói ngay sau đây.
>
> Dấu **`...`** cuối dòng: mở, đổi tên, nhân bản, chuyển, xóa.

⚠ Nhãn có số (ví dụ `2`) cạnh chữ Personal: rê chuột để xem ý nghĩa trước khi dạy, đừng đoán trên lớp. `[chưa kiểm chứng]`

✅ **Check phần A:** học viên tìm được Overview, Templates, Settings, và ba tab Workflows, Credentials, Executions.

---

### PHẦN B · Tạo workflow và tour Canvas (5 phút · 00:42:30–00:47:30)

#### B1 · Tạo workflow `01_ThongBao` (1 phút)

1. Ở Overview, bấm **Create workflow** (hoặc **Build a workflow** nếu trang trống). Màn hình Canvas trống hiện ra, giữa có ô **Add first step…**.
2. Bấm vào chữ **My workflow** ở góc trái trên (hoặc menu `...` cạnh nó → **Rename**).
3. Gõ `01_ThongBao`, nhấn **Enter**.
4. Nhấn **Ctrl + S** để lưu.

> Đặt tên ngay từ bước đầu. Sáu buổi nữa các bạn có ít nhất sáu workflow. Để tên mặc định "My workflow" thì buổi sau không biết cái nào làm đơn hàng, cái nào làm chatbot.
>
> Quy tắc đặt tên của lớp: **số buổi, gạch dưới, tên việc**, không dấu: `01_ThongBao`, `02_DangKy`, `03_DonHang`. Credential cũng vậy: `Telegram_LaNho`, `Discord_LaNho`.

⚠ Học viên lỡ bấm **Build an agent** hoặc tab **Agents**: quay lại Overview, tạo workflow.

#### B2 · Sơ đồ màn hình Canvas (chiếu hoặc vẽ lên bảng)

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ ① Personal / My workflow  ...     ② [Editor|Executions|Evaluations]     │
│                                                    ③ [Publish ▾]        │
│                                                                   ┌───┐ │
│                                                                   │ + │ │
│                         ┌ ─ ─ ─ ─ ┐                               │ 🔍 │ │
│                         │    +    │  ④                            │ 🗒 │ │
│                         └ ─ ─ ─ ─ ┘                               │ ▯ │ │
│                        Add first step...                          │ ✧ │ │
│                                                                ⑤ └───┘ │
│ ⑥ [⛶] [+🔍] [−🔍] [🧹]                                                   │
├──────────────────────────────────────────────────────────────────────────┤
│ ⑦ Logs                                                            ↗  ^  │
└──────────────────────────────────────────────────────────────────────────┘
```

Câu mở: 🗣 *"Bấm vào một workflow là đi từ **sảnh** (Overview) vào **xưởng**. Xưởng có bàn làm việc ở giữa, đồ nghề ở cạnh phải, nút phóng to thu nhỏ ở góc trái dưới, và sổ nhật ký ở đáy."*

#### B3 · Tour Canvas theo vùng (2 phút)

Vẫn chơi "đi tìm kho báu". Chỉ đi nhanh, chưa bấm thử: Lab 01 sẽ dùng thật.

| Vùng | Tìm | 🗣 Nói gì |
| --- | --- | --- |
| ① | **Personal / My workflow** và `...` (trái trên) | "Đường dẫn: workflow này nằm trong không gian **Personal**. Bấm chữ **Personal** để quay về danh sách workflow của mình. Bấm tên để đổi tên. Menu `...`: nhân bản, tải xuống file JSON, nhập file, cài đặt workflow (múi giờ, ...)." |
| ② | Tab **Editor / Executions / Evaluations** (giữa trên) | "**Editor** là nơi xây, đang mở. **Executions** là lịch sử chạy của **riêng** workflow này. **Evaluations** để chấm chất lượng câu trả lời AI, khóa mình chưa dùng." |
| ③ | Nút **Publish** (phải trên) | "Bật workflow **chạy thật** theo trigger. Đang mờ vì chưa có node nào. Slide và tài liệu cũ gọi là Activate." |
| ④ | Ô **Add first step…** (giữa) | "Bước đầu tiên luôn là **Trigger**, quyết định khi nào workflow chạy. Bấm dấu + này là chọn trigger. Lát nữa Lab 01 bắt đầu từ đây." |
| ⑤ | Cột công cụ (cạnh phải) | "Dấu **+** mở danh sách node để thêm. **Kính lúp** để tìm node. Nút **tờ giấy gấp góc** thêm **ghi chú dán** (sticky note) lên canvas, để ghi chú thích cho người sau đọc. Nút **ô vuông có vạch** mở **bảng bên** (side panel) với ba tab **Setup / Focus / Evaluations**. Nút **ngôi sao** cuối là trợ lý AI của n8n, khóa mình không dùng." |
| ⑥ | Bốn nút (trái dưới) | "Thứ tự: **vừa khung** (thấy toàn bộ workflow), **phóng to**, **thu nhỏ**, **sắp xếp gọn** các node. Workflow dài thì hay dùng nút vừa khung." |
| ⑦ | Thanh **Logs** (đáy) | "Nhật ký của lần chạy thử: node nào chạy, mất bao lâu, ra dữ liệu gì. Mũi tên **^** để mở rộng. Lỗi thì nhìn đây trước." |

> Khi đã có node, ở giữa phía dưới hiện thêm nút **Execute** để chạy thử bằng tay. Lần chạy thử **không** tính vào Prod. executions ở Overview.
>
> Thanh bên trái (Overview, Templates, Settings) có thể đang thu gọn khi vào canvas. Bấm biểu tượng ▯ ở góc trái trên để mở lại nếu cần.

**Bảng bên (side panel), mở bằng nút ô vuông ở cột ⑤:**

| Tab | 🗣 Nói gì |
| --- | --- |
| **Setup** | "Danh sách **việc còn thiếu** để workflow chạy được, ví dụ node chưa chọn credential. Giờ ghi *Nothing to configure* vì canvas trống. Công tắc *Show completed steps* để hiện cả việc đã xong." |
| **Focus** | "Mở to một ô nhập của node (ví dụ ô viết prompt hay code dài) để sửa cho thoải mái." |
| **Evaluations** | "Chấm chất lượng câu trả lời AI. Khóa mình chưa dùng." |

> Bảng bên không bắt buộc. Bấm dấu ✕ để đóng.

⚠ Trên lớp **không đoán** tên nút thứ tư ở ⑥ và nút ngôi sao ở ⑤: rê chuột cho lớp đọc tên hiện ra. `[chưa kiểm chứng: tab Focus, nút ngôi sao, nút thứ tư ở ⑥]`

**Mẹo canvas nói kèm (nếu dư 30 giây):** giữ chuột phải hoặc phím Space rồi kéo để di chuyển canvas; Ctrl + lăn chuột để phóng to. `[chưa kiểm chứng: thao tác kéo canvas]`

#### B4 · Bốn từ sẽ nghe suốt khóa (1 phút)

Nói khi cả lớp đang nhìn canvas. Trỏ chuột vào từng chỗ.

> **Workflow** là toàn bộ luồng, chính là `01_ThongBao` vừa đặt tên. **Node** là một khối làm một việc; lát nữa các bạn đặt node vào ô Add first step này. **Trigger** là node đầu tiên, quyết định **khi nào** luồng chạy. **Execution** là **một lần** luồng thực sự chạy; mỗi lần chạy hiện ở thanh Logs, và lưu thành một dòng trong tab Executions.
>
> Nhớ hình ảnh dây chuyền đầu buổi: cổng vào là Trigger, các máy ở giữa là node, cả dây chuyền là workflow, mỗi mẻ hàng chạy qua là một execution.

**Câu chốt:** *"Workflow là cả dây chuyền, node là từng máy, trigger là cổng vào, execution là một mẻ chạy."*

#### B5 · Bấm "Add first step": các loại Trigger (1 phút)

🖥 Bấm ô **Add first step…** ở giữa canvas. Bảng bên phải hiện câu hỏi kiểu *"What triggers this workflow?"* và danh sách các cách khởi động. **Chỉ xem, chưa chọn**: Lab 01 sẽ chọn.

> Vừa nói Trigger là **cổng vào** của dây chuyền. Bấm vào đây, n8n hỏi: *workflow này bắt đầu khi nào?* Có nhiều kiểu cổng. Mình không học hết hôm nay, chỉ cần biết **khóa này sẽ dùng cổng nào ở buổi nào**.

| Trigger trong danh sách | Nghĩa là workflow chạy khi... | Dùng ở |
| --- | --- | --- |
| **Trigger manually** | **Bạn bấm nút** Execute | **Hôm nay**, Lab 01 và Lab 02 |
| **On a schedule** | **Đến giờ hẹn**: mỗi sáng 8:00, mỗi giờ... | Demo cuối buổi, bài về nhà; Buổi 6 đăng bài |
| **On form submission** | Có người **điền form** do n8n tạo | Buổi 2: khách đăng ký |
| **On app event** | Có **sự kiện ở ứng dụng khác**: Gmail có thư mới, Google Sheets có dòng mới, Telegram có tin nhắn | Buổi 2, 4 (mức nâng cao) |
| **On webhook call** | Một hệ thống khác **gọi vào địa chỉ riêng** của workflow | Buổi 5: chatbot |
| **On chat message** | Có người **chat** với bot ngay trong n8n | Buổi 5 (thử nhanh) |
| **When executed by another workflow** | Một **workflow khác gọi** nó | Sau khóa học |
| **Other ways…** | Các cách khác, trong đó có **Error Trigger**: chạy khi một workflow bị lỗi | Buổi 6: `99_BaoLoi` |

> Một workflow có thể có nhiều node, nhưng **luôn bắt đầu từ một Trigger**. Muốn biết một workflow "chạy lúc nào", nhìn node đầu tiên.

🖥 Nhấn **Esc** (hoặc bấm ra ngoài) để đóng danh sách, canvas vẫn trống.

**Câu chốt:** *"Muốn biết workflow chạy lúc nào, nhìn Trigger: bấm tay, theo giờ, khi có form, khi có sự kiện, khi được gọi."*

⚠ Tên và thứ tự các mục trong danh sách lấy theo các bản n8n gần đây, `[chưa kiểm chứng trên 2.48.7]`. Trên lớp đọc đúng chữ hiện trên màn hình. Nếu học viên hỏi về "Telegram Trigger": nằm trong **On app event**, nhưng cần địa chỉ công khai nên bản local không dùng được; Buổi 5 sẽ nói.

✅ **Check phần B:** mọi học viên có workflow `01_ThongBao` đã lưu, đang ở canvas trống. Quay về **Overview** cho phần C: mở thanh bên bấm Overview, hoặc bấm chữ **Personal** ở góc trái trên.

---

### PHẦN C · Quản trị: ai được làm gì, khóa cất ở đâu (7,5 phút · 00:47:30–00:55)

> Trước khi xây, mình nói hai chuyện quản trị mà doanh nghiệp rất quan tâm: **ai được làm gì**, và **khóa cất ở đâu**.

#### C1 · Phân quyền: chỉ vào nhãn Personal, rồi mở Settings (2 phút) · nội dung slide 14

🖥 Chỉ nhãn **Personal** trên dòng `01_ThongBao`. Có thể chiếu lướt slide 14.

> Nhãn **Personal** nghĩa là workflow này của riêng mình. Trong công ty, một hệ thống n8n có nhiều người dùng với **quyền khác nhau**.
>
> **Owner** là chủ hệ thống, quyền cao nhất. **Admin** quản trị: thêm thành viên, chỉnh cài đặt. **Member** là người làm việc: xây và chạy workflow trong phạm vi được cấp.
>
> Ví dụ ở Lá Nhỏ Store: chị quản lý là Owner. Anh kỹ thuật là Admin, giữ khóa Telegram, khóa Google. Bạn nhân viên marketing là Member, được làm workflow đăng bài, **dùng** credential Telegram nhưng **không xem được** token bên trong. Bạn ấy nghỉ việc thì công ty chỉ cần khóa tài khoản, không phải đổi toàn bộ khóa.

🖥 Mở **Settings** ở góc dưới thanh bên. Chỉ các mục có trên màn hình, **không thay đổi gì**. `[chưa kiểm chứng: các mục trong Settings của bản local]`

> Bản của chúng ta là bản tự cài, chỉ có **một người dùng** là chính các bạn, vai trò Owner. Chia sẻ cho nhiều người, phân quyền chi tiết, không gian chung cho nhóm là **tính năng của gói trả phí**. Mình nói để các bạn hiểu doanh nghiệp vận hành thế nào; trên máy các bạn sẽ **không thấy** đủ các nút này.

**Câu chốt:** *"Người làm workflow không cần biết token. Quyền được chia theo vai trò."*

⚠ Không cam kết Owner/Admin/Member có đầy đủ trên bản Community. Mục "Push to git" bị mờ trong menu `...` cũng vì lý do gói trả phí.

#### C2 · Credentials: mở tab Credentials (5,5 phút) · nội dung slide 15

🖥 Về Overview, bấm tab **Credentials** (đang trống). Có thể chiếu lướt slide 15.

**API và API key bằng ví dụ nhà hàng (1 phút)**

> Tab này là nơi cất **API key**. Vậy **API** là gì?
>
> Làm sao n8n nói chuyện được với Telegram hay Gmail? Mỗi phần mềm có một "cửa giao dịch" dành cho máy móc, gọi là **API**.
>
> Hình dung một nhà hàng. Bạn là khách, bạn không chạy thẳng vào bếp. Bạn nói với **bồi bàn**, bồi bàn mang yêu cầu vào bếp, rồi mang món ra. **API chính là bồi bàn** của một phần mềm.
>
> Node Telegram trong n8n đã biết sẵn cách nói chuyện với "bồi bàn" của Telegram. Các bạn không cần viết lệnh gọi API, chỉ điền: dùng khóa nào, gửi cho ai, nội dung gì.
>
> Nhưng bồi bàn không phục vụ người lạ. Muốn gọi món, bạn phải đưa **thẻ thành viên**. Thẻ đó là **API key**, hay **token**. Ai cầm thẻ là được phục vụ nhân danh bạn. Vì vậy thẻ này phải cất cho kỹ.

**Câu chốt:** *"API là bồi bàn của phần mềm. API key là thẻ để bồi bàn chịu phục vụ mình."*

**Credential là gì (1,5 phút)**

> Cách tệ nhất là dán thẳng token vào một ô chữ trong node. Khi bạn chia sẻ workflow cho đồng nghiệp hay gửi file cho mình chấm bài, token đi theo luôn.
>
> n8n có **Credentials**, chính là tab này, hình dung như **tủ khóa của công ty**. Chìa khóa cất trong tủ. Workflow chỉ ghi "node này dùng chìa số 3". Ai xem workflow cũng **không thấy chìa**.
>
> Bạn nào học Dify rồi: credential giống **biến môi trường kiểu Secret**, giữ khóa API khỏi prompt.

**Câu chốt:** *"Credential là tủ khóa. Workflow chỉ ghi 'lấy chìa số 3', ai xem workflow cũng không thấy chìa."*

**Ba lợi ích, gắn vào Lá Nhỏ Store (1,5 phút)**

| Lợi ích | Ví dụ ở Lá Nhỏ Store |
| --- | --- |
| **Tạo một lần, dùng nhiều nơi** | Cả 6 workflow đều gửi Telegram, cùng dùng một credential `Telegram_LaNho` |
| **Đổi một chỗ, mọi nơi chạy tiếp** | Token bị lộ: vào BotFather đổi token, vào tab Credentials sửa **một chỗ**, cả 6 workflow chạy tiếp |
| **Xuất workflow không lộ khóa** | File JSON tải về chỉ có **tên** credential, không có giá trị token. Nộp bài mà không lộ khóa |

> Về "mã hóa AES-256" trên slide: n8n lưu credential **đã mã hóa**. Chìa giải mã nằm trong thư mục `.n8n` trên máy các bạn. Vì vậy: **sao lưu thì sao lưu cả thư mục `.n8n`**. Mất chìa giải mã là credential cũ vô dụng, phải tạo lại.

**Ba quy tắc bảo mật (1,5 phút, viết lên bảng)**

> **Một: không dán token vào ô thường.** Luôn tạo Credential.
>
> **Hai: không chụp màn hình có token, Chat ID, hay Webhook URL.** Trước khi chụp cửa sổ node gửi người khác, nhìn lại một lượt.
>
> **Ba: lỡ lộ thì đổi ngay.** Telegram: nhắn BotFather lệnh `/revoke`. Discord: xóa webhook cũ, tạo webhook mới. Rồi vào tab Credentials cập nhật.

📚 **Kiến thức nền cho giảng viên**

- Đặt tên credential rõ ràng: `Telegram_LaNho`, `Discord_LaNho`, không để mặc định "Telegram account".
- Sau khi gửi Telegram, INPUT/OUTPUT của node hiện **Chat ID, tên, username** người nhận. Dặn học viên che khi chia sẻ ảnh.
- File khóa giải mã (`config` trong `.n8n`) `[chưa kiểm chứng trên máy]`. Trên lớp chỉ nói "trong thư mục `.n8n`".

⚠ **Hiệu chỉnh slide 15:** "Mã hóa **Đầu - Cuối**" không phải mã hóa đầu-cuối (end-to-end) theo nghĩa kỹ thuật; chính xác là credential **được mã hóa khi lưu**. "Khóa API không nằm trong **mã code**": hiểu là không nằm trong nội dung workflow.

### ⏩ Co giãn cả phần

- **Thiếu giờ:** A2 chỉ nói Overview, Templates, Settings; A4 chỉ nói "các con số này Buổi 6 dùng"; C1 chỉ nói câu chốt và "bản local chỉ một người dùng" (1 phút).
- **Dư giờ:** mở tab **Templates**, tìm một mẫu có Telegram, cho lớp xem workflow người khác làm (không import).

### ➡ Chuyển ý

> Lý thuyết đủ rồi. Giải lao 10 phút. Sau giải lao, chúng ta xây workflow đầu tiên, và các bạn sẽ tạo credential thật trong chính tab Credentials này. Trong giờ nghỉ, các bạn mở sẵn **Telegram trên điện thoại** và **Discord**.

---

## ☕ GIẢI LAO

| ⏱ 00:55–01:05 (10 phút) |
| -------------------------- |

**Giảng viên làm trong giờ nghỉ:**

| ☐ | Việc                                                                                             |
| -- | ------------------------------------------------------------------------------------------------- |
| ☐ | Hỗ trợ riêng những người KẸT cài đặt ở slide 10                                        |
| ☐ | Kiểm tra: ai chưa có workflow `01_ThongBao`                                                  |
| ☐ | Nếu demo slide 1 bị hỏng: sửa ngay                                                            |
| ☐ | Mở sẵn Telegram Desktop (chế độ che token), Discord, BotFather với **bot dự phòng** |
| ☐ | Xóa canvas mẫu trên máy giảng viên, tạo `01_ThongBao` mới trống để làm cùng lớp   |
| ☐ | Uống nước, xem đồng hồ: đang trễ bao nhiêu phút? Quyết định cắt gì (xem Phần 0.3) |

---

# PHẦN 4 · WORKFLOW ĐẦU TIÊN (SLIDE 16–20)

## SLIDE 16 · Phần 04: Cấu trúc cốt lõi của một workflow

| ⏱ 01:05–01:06 (1 phút) | Màn hình: slide 16 | Loại: chuyển phần |
| ------------------------- | -------------------- | -------------------- |

**Trên slide có gì:** "PHẦN 04 · Cấu Trúc Cốt Lõi Của Một Workflow". Phụ đề: *Nắm vững logic Trigger, Action và dòng chảy dữ liệu chuẩn JSON.*

**Câu chốt phải thuộc:** *"Mình vẽ một hình, và các bạn phải nhớ hình này cả khóa."*

### 🗣 Lời thoại

> Chào mừng các bạn quay lại. Ai đã mở Telegram và Discord thì gõ XONG.
>
> Giờ chúng ta làm **workflow đầu tiên**. Trước đó, mình vẽ một hình. Hình này đơn giản, nhưng các bạn phải nhớ nó **suốt 6 buổi**.

---

## SLIDE 17 · Giải phẫu luồng dữ liệu: 3 mắt xích

| ⏱ 01:06–01:12 (6 phút) | Màn hình: slide 17, bảng trắng | Loại: lý thuyết |
| ------------------------- | ---------------------------------- | ------------------ |

**Trên slide có gì:** "GIẢI PHẪU LUỒNG DỮ LIỆU · 3 Mắt Xích Tạo Nên Một Workflow". **Trigger Node** (Kích hoạt tự động hoặc thủ công) → **Transform Node** (Biến đổi và lọc dữ liệu JSON) → **Action Node** (Gửi kết quả đến đích cuối).

**Mục tiêu:** học viên thuộc mô hình Trigger → Transform → Action; hiểu **item** và **JSON**; biết trước khái niệm biểu thức `{{ }}`, Fixed và Expression.

**Câu chốt phải thuộc:** *"Dữ liệu trong n8n là danh sách các dòng. Mỗi dòng là một item. Node nhận 10 item thì tự chạy 10 lần."*

### 🖥 Thao tác: vẽ lên bảng (không đọc slide)

Không có bảng trắng: chiếu **`B1_BangChieu.pdf` trang 4** (có sơ đồ, mẫu JSON, Fixed/Expression).

```text
 [Trigger]  ───►  [Transform]  ───►  [Action]
  khi nào           biến đổi            làm gì
  chạy?             dữ liệu             (gửi, lưu)

 hôm nay:           Edit Fields        Telegram + Discord
 bấm nút
```

### 🗣 Lời thoại: ba mắt xích (1,5 phút)

> **Trigger** quyết định **khi nào** workflow chạy. Hôm nay là bấm nút. Cuối buổi mình cho xem chạy theo giờ. Buổi 2 là khi có người điền form. Buổi 5 là khi có tin nhắn đến.
>
> **Transform** là các node ở giữa, **xử lý** dữ liệu: lọc, chuẩn hóa, tính toán, ghép, hay gọi AI. Hôm nay mình dùng node **Edit Fields** để tạo lời chào và giờ.
>
> **Action** làm **đầu ra**: gửi Telegram, ghi Google Sheets, gửi email, đăng bài.
>
> Không phải workflow nào cũng có Transform; workflow đơn giản có thể chỉ có Trigger rồi Action. Nhưng **mọi workflow** của Lá Nhỏ Store đều theo **dáng này**: một thứ khởi động, một chỗ xử lý, một nơi nhận kết quả.

### 🗣 Lời thoại: item, khái niệm quan trọng nhất cả khóa (2 phút)

> Bây giờ là khái niệm **quan trọng nhất của cả khóa**.
>
> Dữ liệu chạy trong n8n **là một danh sách các dòng**, giống bảng Excel. Mỗi dòng gọi là một **item**. Một item có thể là một khách hàng, một đơn hàng, một email.
>
> Và đây là điều làm nhiều người ngạc nhiên: **khi một node nhận 10 item, nó tự chạy 10 lần**, mỗi lần cho một item. Các bạn **không phải viết vòng lặp**. Buổi 3, 50 đơn hàng đi vào, node tính hoa hồng tự chạy 50 lần.
>
> Hôm nay trigger bấm tay chỉ sinh ra **1 item**, nên mọi thứ chạy 1 lần.

### 🖥 Thao tác: gõ lên bảng

```json
{ "ten": "Lan", "san_pham": "Bình gốm", "gia": 250000 }
```

### 🗣 Lời thoại: JSON (1 phút)

> Đây là **JSON**, cách n8n ghi một item. Nó là các cặp **"tên: giá trị"**. Giống một dòng bảng tính: `ten` là tên cột, `Lan` là giá trị trong ô. `gia` là tên cột, `250000` là giá trị.
>
> Để ý: `"Lan"` có ngoặc kép vì là chữ. `250000` không có ngoặc kép vì là số. Chữ và số khác nhau, Buổi 3 các bạn sẽ gặp lỗi vì chuyện này.

### 🗣 Lời thoại: biểu thức, nói trước để Lab 01 dễ hơn (1 phút)

> Câu hỏi tiếp: node sau lấy dữ liệu của node trước bằng cách nào? Bằng **biểu thức**, viết trong hai cặp ngoặc nhọn `{{ }}`.
>
> Ví dụ `{{ $json.ten }}` nghĩa là: "lấy trường `ten` của item hiện tại, từ **node ngay trước**".
>
> Mỗi ô nhập trong n8n có **hai chế độ**. **Fixed** là chữ cố định, gõ gì gửi nấy. **Expression** là ô có tính toán, đọc được `{{ }}`. Nếu các bạn gõ `{{ $json.ten }}` vào ô đang ở chế độ Fixed, n8n gửi nguyên chuỗi ký tự `{{ $json.ten }}` đi. Đây là **lỗi số 1** của người mới. Lát nữa các bạn sẽ thấy tận mắt.

### ❓ Hỏi lớp (nếu có học viên khóa Dify)

> Trong Dify, ô nào đóng vai **Trigger**?

- **Đáp án:** ô **Bắt đầu** (Start), hoặc kích hoạt theo lịch, hoặc Webhook, tùy loại app.

### ⚠ Lưu ý

- Chưa giải thích `$('Tên node')`. Để dành cho bẫy `$json` ở Lab 02, lúc học viên tự gặp.

### ➡ Chuyển ý

> Đủ lý thuyết. Mở workflow `01_ThongBao` các bạn đã tạo trước giờ nghỉ. Lab 01.

---

## SLIDE 18 · Thực hành cơ bản: Lab 01 Hello World

| ⏱ 01:12–01:37 (25 phút) | Màn hình: n8n (zoom 125–150%) | Loại: **thực hành, làm cùng từng bước** |
| -------------------------- | -------------------------------- | ----------------------------------------------------- |

**Trên slide có gì:** "THỰC HÀNH CƠ BẢN · Lab 01: Workflow 'Hello World'". **Bước 1** Manual Trigger (Khởi tạo nút bấm chạy thử nghiệm) · **Bước 2** Edit Fields (Set) (Gán giá trị thông điệp chào mừng) · **Bước 3** Test Step Run (Kiểm tra cấu trúc JSON trả về).

**Mục tiêu:** học viên thấy dữ liệu chảy từ node này sang node kia; đọc được INPUT, Parameters, OUTPUT; phân biệt Fixed và Expression; phân biệt Execute step và Execute workflow.

**Câu chốt phải thuộc:** *"Trigger bắn ra 1 item, Edit Fields thêm dữ liệu vào item đó. Mọi workflow sau này chỉ là thêm node vào chuỗi này."*

**Kết quả cuối Lab 01:**

```text
[When clicking 'Execute workflow'] ──1 item──► [Edit Fields]
                                                 loi_chao = "Xin chào Lá Nhỏ Store!"
                                                 gio      = "14:05 27/11/2026"
```

**Bảng nhịp Lab 01:**

| Bước | Nội dung                                   | Phút | Mốc kết thúc |
| ------ | ------------------------------------------- | ----- | --------------- |
| A      | Kiểm tra workflow `01_ThongBao`          | 1     | 01:13           |
| B      | Thêm trigger                               | 2     | 01:15           |
| C      | Edit Fields, trường `loi_chao`          | 5     | 01:20           |
| D      | Trường `gio` bằng Expression           | 5     | 01:25           |
| E      | Execute step, 3 cách xem dữ liệu         | 4     | 01:29           |
| F      | Execute workflow                            | 2     | 01:31           |
| G      | Include Other Input Fields (cắt nếu trễ) | 4     | 01:35           |
|        | Chốt Lab, lưu                             | 2     | 01:37           |

### Bước A · Kiểm tra workflow (1 phút)

🖥 Mở `01_ThongBao`, canvas trống.

✅ Mọi người đang ở canvas trống, tên `01_ThongBao`. Ai chưa có: Overview → **Create workflow** (trang trống: Build a workflow) → đổi tên.

### Bước B · Thêm Trigger manually (2 phút)

🖥 Bấm **Add first step** (dấu `+` giữa canvas) → bảng chọn trigger hiện ra → chọn **Trigger manually**.

🗣 *"Bảng này hỏi: **cái gì khởi động workflow?** Các bạn thấy nhiều lựa chọn: theo lịch, khi có form, khi có webhook, khi có tin Telegram... Hôm nay chọn **Trigger manually**: chỉ chạy khi mình bấm nút."*

🗣 *"Buổi 2, cái này đổi thành Form. Buổi 5 là Webhook. Buổi 6 là Schedule. Các node phía sau có thể giữ nguyên. Đó là sức mạnh của việc tách trigger khỏi phần xử lý."*

📚 Node mới có tên **"When clicking 'Execute workflow'"**. Slide gọi là "Manual Trigger"; hai tên là một.

✅ Canvas có một node (biểu tượng con trỏ chuột/bàn tay). Gõ XONG.

### Bước C · Thêm Edit Fields và trường `loi_chao` (5 phút)

🖥 Thao tác:

1. Rê chuột vào node trigger, bấm dấu **`+`** ở bên phải.
2. Gõ tìm `edit fields` → chọn **Edit Fields (Set)** (nằm trong nhóm *Data transformation*).
3. Cửa sổ node mở ra. **Mode: Manual Mapping** (để mặc định).
4. Bấm **Add Field**, điền:

| Ô    | Giá trị                                                      |
| ----- | -------------------------------------------------------------- |
| Name  | `loi_chao`                                                   |
| Type  | String                                                         |
| Value | `Xin chào Lá Nhỏ Store!` (để chế độ **Fixed**) |

🗣 *"Cửa sổ này có **ba vùng**. Bên trái là **INPUT**: dữ liệu đi vào. Ở giữa là **Parameters**: cài đặt của node. Bên phải là **OUTPUT**: dữ liệu đi ra. Các bạn sẽ sống ở cửa sổ này 80% thời gian của khóa học."*

🗣 *"Cột INPUT đang báo không có dữ liệu. Bình thường, vì trigger bấm tay **không mang theo dữ liệu nào**, nó chỉ là cú hích để luồng chạy."*

🗣 *"Tên trường mình viết **không dấu, không khoảng trắng**: `loi_chao`. Đây là quy ước của lớp, vì tên có dấu và khoảng trắng gây lỗi khi viết biểu thức."*

✅ Trong Fields to Set có trường `loi_chao`.

### Bước D · Trường `gio` bằng Expression (5 phút)

🖥 Bấm **Add Field** lần nữa:

| Ô    | Giá trị                                                                                       |
| ----- | ----------------------------------------------------------------------------------------------- |
| Name  | `gio`                                                                                         |
| Type  | String                                                                                          |
| Value | Chuyển sang **Expression**, rồi gõ đúng: `{{ $now.toFormat('HH:mm dd/MM/yyyy') }}` |

Cách chuyển sang Expression: rê chuột lên ô Value, bấm chữ **Expression** (cạnh chữ Fixed) ở phía trên ô.

🗣 *"Ô `loi_chao` là chữ cố định. Ô `gio` thì mình muốn **giờ hiện tại**, mỗi lần chạy một khác, nên phải dùng **Expression**. Dấu hiệu nhận biết: chữ trong `{{ }}` **đổi màu**, và bên dưới ô hiện **dòng xem trước** kết quả."*

🗣 *"`$now` là thời điểm hiện tại. `toFormat('HH:mm dd/MM/yyyy')` là cách trình bày: giờ, phút, rồi ngày, tháng, năm. Chữ **HH** viết hoa là giờ, **mm** viết thường là phút, **MM** viết hoa là tháng. Nhầm hoa thường là ra sai."*

📚 Trên bản 2.48.7, cả `$now.format(...)` và `$now.toFormat(...)` đều chạy. Dùng `toFormat` cho thống nhất.

⚠ **Lỗi số 1:** ô vẫn ở **Fixed**, xem trước hiện nguyên chuỗi `{{ $now... }}`. Sửa: rê chuột lên ô, bấm **Expression**.

⚠ **Lỗi kéo thả nhầm ô:** nếu kéo một trường từ INPUT thả vào ô cấu hình khác (không phải ô Value), ô đó biến thành Expression và báo lỗi kiểu *"The include option '...' is not known"*. Sửa: rê chuột lên ô bị lỗi, bấm **Fixed**, chọn lại giá trị. Dạy học viên: **ô nào có dấu cảnh báo đỏ thì sai ở ô đó; đọc thông báo lỗi trước khi hỏi.**

⚠ Gõ thiếu dấu `'` hoặc thiếu `}}`: dòng xem trước báo lỗi cú pháp. Cho học viên so từng ký tự với màn hình giảng viên.

✅ Ô `gio` đổi màu, dòng xem trước hiện giờ hiện tại. Gõ XONG.

### Bước E · Execute step và ba cách xem dữ liệu (4 phút)

🖥 Bấm **Execute step** (góc trên cửa sổ node). Cột OUTPUT hiện **1 item**. Bấm lần lượt **Schema**, **Table**, **JSON**.

🗣 *"Kết quả: **1 item**, gồm hai trường `loi_chao` và `gio`. Tại sao 1? Vì trigger sinh ra 1 item."*

🗣 *"Ba nút này là **ba cách nhìn cùng một dữ liệu**. **Schema** giống phiếu thông tin: liệt kê tên trường và kiểu. **Table** giống Excel: mỗi item một dòng. **JSON** là cách máy lưu thật, đúng dạng mình vừa viết lên bảng."*

🗣 *"Slide ghi 'Test Step Run'. Trên bản của mình nút tên là **Execute step**. Cùng một việc."*

✅ OUTPUT có `loi_chao` và `gio`, tổng **1 item**. Gõ XONG.

### Bước F · Execute workflow (2 phút)

🖥 Đóng cửa sổ node (dấu **X** hoặc **Back to canvas**). Ngoài canvas, bấm **Execute workflow** (nút dưới giữa canvas).

🗣 *"Hai node cùng **viền xanh**, và trên đường nối có chữ **1 item**. Đây là dữ liệu **chảy** từ node này sang node kia."*

🗣 *"Phân biệt hai nút, rất quan trọng cho Lab 02: **Execute step** chỉ chạy **một node** đang mở, dùng lại dữ liệu đầu vào từ lần chạy trước. **Execute workflow** chạy **cả luồng** từ trigger, tính lại mọi thứ. Đổi gì ở node trước thì phải chạy lại cả luồng, không thì node sau vẫn dùng dữ liệu cũ."*

✅ Hai node viền xanh, đường nối ghi 1 item.

### Bước G · Thử Include Other Input Fields (4 phút, **cắt nếu trễ**)

🖥 Thao tác:

1. Bấm `+` sau node Edit Fields, thêm một **Edit Fields** thứ hai (tên tự động `Edit Fields1`).
2. Add Field: `ghi_chu` = `Thử nghiệm`.
3. Tìm công tắc **Include Other Input Fields** (trong phần Options, nếu không thấy thì bấm **Add option**) `[kiểm tra vị trí trên 2.48.7]`. Để **tắt**. Execute step: OUTPUT chỉ có `ghi_chu`.
4. **Bật** công tắc. Execute step: OUTPUT có `loi_chao`, `gio`, `ghi_chu`.

🗣 *"Công tắc này hỏi: **có giữ lại các trường cũ không?** Tắt là chỉ còn trường mới thêm. Bật là giữ hết. Khi các bạn thấy dữ liệu 'tự nhiên biến mất' ở node sau, kiểm tra công tắc này trước tiên."*

📚 Khi bật, có thêm ô **Input Fields to Include** với lựa chọn **All** (giữ tất cả) hoặc **Selected** (chọn vài trường). Mặc định All là đủ cho khóa học.

⚠ Xong thí nghiệm: **xóa node `Edit Fields1`** (chọn node, nhấn Delete) để Lab 02 gọn.

### Chốt Lab 01 (2 phút)

🗣 *"Các bạn vừa hoàn thành workflow đầu tiên. **Trigger bắn ra 1 item, node Edit Fields thêm dữ liệu vào item đó.** Mọi workflow sau này, kể cả chatbot AI Buổi 5, chỉ là thêm node vào chuỗi này."*

🖥 Nhấn **Ctrl + S** để lưu. Nhắc cả lớp lưu.

### ⏩ Co giãn

- **Trễ 5 phút trở lên ở mốc 01:29:** bỏ bước G.
- **Dư giờ:** làm "thí nghiệm phá" (không bắt buộc):

| 💥 Làm                                                                                                                                                                                        | Quan sát                                                     | Bài học        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ---------------- |
| Đổi ô `gio` về Fixed, giữ nguyên `{{ ... }}`                                                                                                                                         | In nguyên chuỗi                                             | Lỗi số 1       |
| Thêm trường `gia` kiểu Number = `600000`, rồi trường `gia_x2` = `{{ $json.gia * 2 }}` | Lỗi hoặc rỗng, vì `$json` là dữ liệu node **trước**, chưa có `gia` | `$json` chỉ đọc node trước, không đọc ô cùng node |                  |
| Thêm node Code giữa trigger và Edit Fields: `return [{json:{a:1}},{json:{a:2}},{json:{a:3}}]`                                                                                             | Edit Fields nhận 3 item, chạy 3 lần                        | Khái niệm item |

---

## SLIDE 19 · Thực hành mở rộng: Lab 02 Telegram và Discord

| ⏱ 01:37–02:05 (28 phút) | Màn hình: n8n + Telegram + Discord | Loại: **thực hành, làm cùng từng bước** |
| -------------------------- | ------------------------------------ | ----------------------------------------------------- |

**Trên slide có gì:** "THỰC HÀNH MỞ RỘNG · Lab 02: Bắn Thông Báo Tự Động Ra Ứng Dụng Ngoài". **Kênh Telegram Bot**: BotFather: Lấy Access Token bảo mật. Chat ID: Định tuyến đích đến tin nhắn. **Kênh Discord Webhook**: Webhook URL: Kết nối thẳng vào channel. Rich Format: Tùy biến nội dung thông báo.

**Mục tiêu:** tạo credential an toàn; đưa dữ liệu ra ứng dụng thật; hiểu bẫy `$json`; so sánh hai kiểu kết nối.

**Câu chốt phải thuộc:** *"Token cho biết bot nào gửi. Chat ID cho biết gửi cho ai. `$json` là dữ liệu của node ngay trước."*

**Kết quả cuối Lab 02:**

```text
[When clicking...] ──► [Edit Fields] ──┬──► [Telegram: Send a text message]
                                       └──► [Discord: Send a Message]
```

**Bảng nhịp Lab 02:**

| Bước | Nội dung                    | Phút | Mốc kết thúc |
| ------ | ---------------------------- | ----- | --------------- |
| A      | Tạo bot Telegram            | 8     | 01:45           |
| B      | Lấy Chat ID                 | 3     | 01:48           |
| C      | Credential và node Telegram | 7     | 01:55           |
| D      | Tạo webhook Discord         | 4     | 01:59           |
| E      | Node Discord, bẫy `$json` | 4     | 02:03           |
| F      | So sánh hai kênh, chốt    | 2     | 02:05           |

### PHẦN TELEGRAM

### Bước A · Tạo bot (8 phút)

⚠ **Trước khi làm mẫu:** dùng **bot dự phòng** hoặc che vùng token. Không để token thật lên màn hình chia sẻ.

🖥 Thao tác (học viên làm trên Telegram, giảng viên chiếu của mình):

1. Mở Telegram, ô tìm kiếm gõ **@BotFather** (có **dấu tích xanh**, cẩn thận bot giả mạo).
2. Bấm **Start**, gõ `/newbot`.
3. BotFather hỏi **tên hiển thị**: gõ ví dụ `La Nho Thong Bao`.
4. BotFather hỏi **username**: phải **kết thúc bằng `bot`** và chưa ai dùng, ví dụ `lanho_tenban_bot`.
5. BotFather trả về **token** dạng `1234567890:AAH...`. **Copy, lưu tạm vào Notepad.**
6. Bấm vào đường link `t.me/...` BotFather gửi để mở bot vừa tạo, bấm **Start** hoặc nhắn `hi`.

🗣 *"BotFather là bot **chính thức** của Telegram dùng để tạo bot. Nhớ tìm cái có dấu tích xanh."*

🗣 *"Đoạn chữ dài BotFather vừa gửi là **token**, tức **chìa khóa điều khiển bot**. Ai có token là điều khiển được bot của bạn: gửi tin nhân danh bot, đọc tin người khác nhắn cho bot. **Không chụp màn hình bước này, không dán vào khung chat lớp học.**"*

🗣 *"Bước 6 **bắt buộc**: nhắn cho bot một tin. Telegram không cho bot chủ động nhắn người chưa từng nói chuyện với nó, để chống spam. Quên bước này là lát nữa sẽ gặp lỗi `chat not found`."*

⚠ Username bị trùng: BotFather báo đã có người dùng. Thêm số hoặc tên riêng.

⚠ **Dùng bot mới** cho n8n. Không dùng bot đang gắn với Dify hay hệ thống khác: một bot chỉ nhận tin qua **một** webhook.

✅ Học viên có token (lưu riêng) và **đã nhắn tin cho bot**. Gõ XONG.

### Bước B · Lấy Chat ID (3 phút)

🖥 Tìm **@userinfobot**, bấm **Start** (hoặc gõ `/start`). Bot trả về một dòng `Id: 123456789`. Copy dãy số.

🗣 *"**Chat ID** là 'địa chỉ nhà' của bạn trên Telegram. Hai thứ cần nhớ: **Token cho biết bot nào gửi. Chat ID cho biết gửi cho ai.** Thiếu Chat ID thì n8n không biết gửi tới đâu."*

⚠ Có cách khác là mở `api.telegram.org/bot<TOKEN>/getUpdates` trên trình duyệt, nhưng URL đó **chứa token**. Ưu tiên @userinfobot. Không dạy cách kia trên màn hình chia sẻ.

⚠ Chat ID của **nhóm** bắt đầu bằng dấu trừ (ví dụ `-100...`). Hôm nay chỉ gửi cho cá nhân.

✅ Mỗi học viên có một dãy số Chat ID.

### Bước C · Tạo credential và node Telegram (7 phút)

🖥 Thao tác trong n8n:

1. Bấm `+` bên phải node **Edit Fields**.
2. Gõ tìm `telegram` → chọn **Telegram** → trong danh sách Actions chọn **Send a text message**.
3. Ô **Credential to connect with** → **Create new credential**.
4. Dán token vào ô **Access Token** → **Save**. Đổi tên credential thành `Telegram_LaNho` (bấm vào tên ở góc trên cửa sổ credential) → đóng cửa sổ credential.
5. Ô **Chat ID**: dán dãy số.
6. Ô **Text**: chuyển sang **Expression**, gõ: `{{ $json.loi_chao }} ({{ $json.gio }})`
7. Bấm **Execute step**.

🗣 *"Đây là lúc **tab Credentials** ở phần C2 xuất hiện thật. Các bạn vừa cất chìa khóa vào tủ. Từ giờ node Telegram chỉ ghi 'dùng credential `Telegram_LaNho`'. Token **không còn hiện** ở đâu trong workflow."*

🗣 *"Ô Text lấy `loi_chao` và `gio` từ node ngay trước, là Edit Fields. Các bạn có thể **kéo thả**: kéo trường `loi_chao` từ cột INPUT thả vào ô Text, n8n tự viết `{{ $json.loi_chao }}` cho mình."*

⚠ Tìm action bằng chữ `send` có thể chỉ hiện **Send a video** hoặc mục khác (tìm kiếm không khớp hết). Xóa chữ tìm, hoặc gõ `text`, hoặc cuộn toàn bộ nhóm **Actions**.

⚠ **Lỗi thường gặp:**

| Lỗi                                    | Nguyên nhân                                         | Sửa                                           |
| --------------------------------------- | ----------------------------------------------------- | ---------------------------------------------- |
| `Bad Request: chat not found`         | Chưa nhắn tin cho bot, hoặc Chat ID sai            | Mở bot, nhắn `hi`; kiểm tra lại dãy số |
| `Unauthorized` (401)                  | Token sai, thiếu ký tự, hoặc thừa khoảng trắng | Mở credential, dán lại token                |
| Tin có nguyên chữ `{{ $json... }}` | Ô Text đang ở **Fixed**                      | Chuyển sang **Expression**              |
| Tin có giờ cũ                        | Chỉ bấm Execute step ở node Telegram               | Bấm **Execute workflow**                |

🗣 *"Nếu không nhận được tin, kiểm tra theo **thứ tự**: một, đã nhắn cho bot chưa; hai, Chat ID đúng chưa; ba, token đúng chưa. Và **đọc nguyên văn thông báo lỗi** màu đỏ, nó thường nói thẳng nguyên nhân."*

✅ **Điện thoại rung, tin đến:** `Xin chào Lá Nhỏ Store! (14:05 27/11/2026)`. Gõ XONG.

📚 Tin có thêm dòng *"This message was sent automatically with n8n"*. Đây là chữ ký n8n tự gắn. Có thể tắt trong phần **Additional Fields / Options** của node (tùy chọn tên gần giống "Append n8n Attribution") `[chưa kiểm chứng tên chính xác]`.

📚 **Chuyện giờ lệch:** nếu giờ trong tin là giờ **cũ** (ví dụ tin gửi lúc 00:40 nhưng ghi 00:34), nguyên nhân là chỉ bấm Execute step ở node Telegram, nó dùng lại dữ liệu cũ của Edit Fields. Bấm **Execute workflow** để chạy lại từ đầu. Đây là ví dụ thật để nhắc lại bài Execute step/Execute workflow.

⚠ **Bảo mật:** sau khi chạy, cột INPUT/OUTPUT của node Telegram hiện Chat ID, tên, username của người nhận. Nhắc học viên che khi chụp màn hình.

### PHẦN DISCORD

### Bước D · Tạo webhook Discord (4 phút)

🖥 Thao tác (học viên làm trên Discord):

1. Mở server **của riêng bạn** (chưa có thì bấm dấu `+` ở cột trái → Create My Own → For me and my friends).
2. Bấm tên server → **Server Settings**.
3. **Integrations** → **Webhooks** → **New Webhook**.
4. Bấm vào webhook vừa tạo: đổi tên thành `n8n-LaNho`, chọn kênh (ví dụ `#general`).
5. Bấm **Copy Webhook URL**. Bấm **Save Changes** nếu có.

🗣 *"**Webhook URL** là một địa chỉ bí mật: ai có địa chỉ này là gửi được tin vào kênh của bạn. Đối xử với nó **giống token**: không chụp, không dán vào chat."*

⚠ Discord đặt tên ngẫu nhiên cho webhook mới. Bấm New Webhook hai lần là có hai webhook; một cái là đủ, xóa cái thừa.

⚠ Không thấy mục Integrations: bạn không phải chủ server hoặc không có quyền Manage Webhooks. Dùng server của riêng mình.

✅ Học viên có Webhook URL trong clipboard.

### Bước E · Node Discord và bẫy `$json` (4 phút)

🖥 Thao tác:

1. Bấm `+` bên phải node **Edit Fields** (**không phải** sau node Telegram). Đường nối thứ hai mọc ra từ Edit Fields.
2. Tìm `discord` → chọn **Discord** → action gửi tin (tên gần giống **Send a Message**) `[kiểm tra tên trên 2.48.7]`.
3. **Connection Type:** đổi sang **Webhook** (mặc định có thể là Bot Token).
4. Credential → **Create new credential** → dán Webhook URL → Save → đổi tên `Discord_LaNho`.
5. Ô **Message** (Expression): `Thông báo từ n8n: {{ $json.loi_chao }}`
6. Bấm **Execute step**, xem kênh Discord.

🗣 *"Các bạn để ý: mình nối Discord **từ Edit Fields**, song song với Telegram. Có lý do, mình cho các bạn xem."*

### 🖥 Thao tác: chủ động cho lớp thấy bẫy `$json` (giảng viên làm, học viên xem)

1. Trên máy giảng viên, tạm nối thêm một node Discord **sau node Telegram**, dùng cùng `{{ $json.loi_chao }}`.
2. Execute workflow. Tin Discord chỉ có `Thông báo từ n8n:` và **phần sau trống**.
3. Mở node Discord đó, chỉ cột INPUT: dữ liệu là **kết quả của Telegram** (message_id, chat, text...), **không có** `loi_chao`.
4. Xóa node thử.

🗣 *"Vì sao trống? Vì **`$json` là dữ liệu của node ngay trước**. Node ngay trước bây giờ là Telegram, mà kết quả của Telegram không có trường `loi_chao`."*

🗣 *"Có hai cách sửa. **Một:** nối Discord song song, từ Edit Fields, như các bạn vừa làm. **Hai:** nói rõ 'lấy từ node tên Edit Fields':"*

```text
{{ $('Edit Fields').item.json.loi_chao }}
```

🗣 *"Quy tắc nhớ cả khóa: **`$json` là node ngay trước. Muốn lấy từ node xa hơn thì gọi tên node.** Đây cũng là lý do Buổi 6 mình bắt các bạn đặt tên node rõ ràng."*

✅ Kênh Discord có dòng `Thông báo từ n8n: Xin chào Lá Nhỏ Store!`. Gõ XONG.

### Bước F · So sánh hai kênh và chốt (2 phút)

🖥 Bấm **Execute workflow** một lần: tin đến **cả hai nơi** cùng lúc, giống demo đầu buổi.

🗣 *"Các bạn vừa làm đúng cái mình demo lúc mở đầu. Và các bạn vừa dùng **hai kiểu kết nối khác nhau**."*

|                              | Telegram Bot                                    | Discord Webhook                    |
| ---------------------------- | ----------------------------------------------- | ---------------------------------- |
| Cần gì                     | Bot + token + Chat ID                           | Chỉ một URL                      |
| Gửi tới                    | Một người hoặc một nhóm cụ thể          | Một kênh cố định              |
| Nhận được tin trả lời? | **Có** (dùng Telegram Trigger, Buổi 5) | **Không**, chỉ một chiều |
| Độ khó                    | Trung bình                                     | **Dễ nhất**                |
| Dùng khi                    | Báo riêng cho người; cần hai chiều        | Báo vào kênh chung của nhóm   |

🗣 *"Hai node cuối đưa dữ liệu **ra khỏi n8n**, đến ứng dụng thật. Từ giờ, mỗi buổi chỉ thêm node ở giữa. **Node cuối luôn là báo cho ai đó.**"*

🖥 Nhắc **Ctrl + S**.

### ⏩ Co giãn

- **Trễ ở mốc 01:55** (chưa xong Telegram): giao Discord về nhà, đi thẳng sang demo lịch. **Không cắt Telegram.**
- Một số học viên KẸT Telegram: cho Import file JSON cứu hộ, chỉ cần tạo credential và sửa Chat ID.
- **Dư giờ:** "thí nghiệm phá":

| 💥 Làm                                                                                                 | Quan sát                                                   |
| ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Sửa token trong credential sai 1 ký tự → Execute                                                    | `Unauthorized`; đọc nguyên văn lỗi; sửa lại        |
| Đổi Chat ID thành số bất kỳ                                                                       | `chat not found`                                          |
| Menu `...` → tải workflow về (Download/Export) → mở file JSON bằng Notepad, Ctrl + F tìm token | **Không thấy token**, chỉ thấy tên/ID credential |

---

## DEMO SAU LAB 02 · Lịch chạy, Publish, giới hạn local, Export

| ⏱ 02:05–02:20 (15 phút) | Màn hình: n8n + Telegram + PowerShell | Loại: **demo** (học viên xem, làm cùng nếu kịp) |
| -------------------------- | --------------------------------------- | ------------------------------------------------------------ |

**Không có slide riêng.** Phần này nối Lab 02 với bài về nhà ở slide 20.

**Mục tiêu:** học viên thấy workflow **tự chạy** không cần bấm; thấy tận mắt giới hạn của local; biết Publish/Unpublish và Export JSON.

**Câu chốt phải thuộc:** *"Trigger đổi, các node sau y nguyên. Và local tắt là lịch dừng."*

### Bước 1 · Thay trigger bằng lịch (4 phút)

🖥 Thao tác:

1. Bấm `+` trên canvas (hoặc nút thêm trigger), chọn **On a schedule** (Schedule Trigger).
2. **Trigger Interval:** Minutes · **Minutes Between Triggers:** `1`.
3. Nối đầu ra của Schedule Trigger vào node **Edit Fields**.
4. Xóa node trigger bấm tay cũ (hoặc để lại, không ảnh hưởng).

🗣 *"Trên lớp mình đặt **mỗi phút** để thấy ngay. Thực tế các bạn sẽ đặt mỗi ngày lúc 8 giờ sáng. Điểm cần nhớ: **trigger đổi, các node sau y nguyên.**"*

⚠ **Múi giờ:** menu `...` → **Settings** của workflow → **Timezone**: chọn `Asia/Ho_Chi_Minh` (Buổi 6 nói kỹ) `[chưa kiểm chứng: lịch có dùng múi giờ này]`.

### Bước 2 · Publish (4 phút)

🖥 Bấm **Publish** (góc phải trên). Chờ 2–3 phút. Chiếu Telegram: tin đến **mỗi phút**.

🗣 *"Mình **không bấm gì cả**, tin vẫn tự đến. Đây là **workflow chạy thật**. **Publish** nghĩa là: n8n, từ giờ hãy tự canh trigger này. Slide và tài liệu cũ gọi là **Activate**."*

🗣 *"Lưu ý: Publish không tự chạy workflow ngay. Nó chỉ bật chế độ 'canh trigger'. Trigger bấm tay thì Publish cũng không có ý nghĩa gì."*

### Bước 3 · Xem lịch sử ở tab Executions (2 phút)

🖥 Chuyển sang tab **Executions** của workflow. Chỉ danh sách các lần chạy tự động, bấm vào một lần, bấm từng node để xem dữ liệu.

🗣 *"Đây là **nhật ký**. Mỗi lần chạy một dòng: lúc nào, thành công hay lỗi. Bấm vào để xem dữ liệu đi qua từng node. Buổi 6, khi workflow lỗi lúc 3 giờ sáng, đây là chỗ đầu tiên các bạn mở."*

### Bước 4 · TẮT NGAY (1 phút)

🖥 Bấm lại nút Publish để tắt (có thể tên **Unpublish** hoặc là công tắc) `[kiểm tra tên trên 2.48.7]`.

🗣 *"**Nhắc mạnh:** nếu không tắt, nó gửi **mỗi phút** cho đến khi các bạn tắt. Trên Cloud dùng thử chỉ có 1.000 lần chạy; vòng này ăn hết trong khoảng 17 tiếng. Thử xong là **tắt ngay**."*

### Bước 5 · Bằng chứng giới hạn của local (2 phút)

🖥 Publish lại, xác nhận tin đến. Rồi nhấn **Ctrl + C** ở cửa sổ PowerShell đang chạy n8n. Chờ 1–2 phút: **không còn tin nào đến.**

🗣 *"Đây là **giới hạn lớn nhất của bản local**: n8n tắt thì lịch cũng dừng. Muốn chạy 24/7 cần một máy luôn bật: Cloud, hoặc máy chủ riêng. Đó là lý do Buổi 5 và 6 chúng ta dùng Cloud."*

⚠ Bật lại n8n mất vài phút. Nếu sợ mất giờ: **chỉ nói**, hoặc dùng n8n dự phòng. Sau khi bật lại, **nhớ Unpublish** (nếu không, lịch chạy tiếp mỗi phút).

### Bước 6 · Export JSON (2 phút)

🖥 Menu `...` cạnh tên workflow → mục tải xuống (**Download** hoặc **Export**) `[kiểm tra tên trên 2.48.7]` → lưu file `01_ThongBao.json`.

🗣 *"Đây là cách các bạn **nộp bài và sao lưu**. File này **không chứa token**. Cuối mỗi buổi, các bạn tải một file. Lỡ mất workflow thì vào Overview, tạo workflow mới, menu `...` → **Import from file** là khôi phục được. Credential không đi theo file, phải chọn lại."*

### ⏩ Co giãn

- **Trễ:** chỉ làm Bước 1, 2, 4 (8 phút); Bước 5 chỉ nói; Bước 6 giao về nhà.
- **Rất trễ:** chỉ nói và giao toàn bộ về nhà theo Phụ lục G.

---

## SLIDE 20 · Tổng kết Buổi 01

| ⏱ 02:20–02:30 (10 phút) | Màn hình: slide 20 | Loại: tổng kết |
| -------------------------- | -------------------- | ----------------- |

**Trên slide có gì:** "TỔNG KẾT BUỔI 01". *Bài tập về nhà: Hoàn thành cài đặt n8n môi trường cá nhân và tự cấu hình bot gửi thông báo lời chào hàng ngày.* · *Hỏi Đáp (Q&A) & Đánh Giá.*

**Mục tiêu:** củng cố 5 điểm cần nhớ; kiểm tra hiểu bài bằng exit ticket; giao bài về nhà rõ ràng; gửi tài liệu.

**Câu chốt phải thuộc:** *"Dữ liệu đi vào, được xử lý ở giữa, rồi đi ra. Cả khóa chỉ là câu này."*

### 🗣 Lời thoại: 5 điểm cần nhớ (2 phút)

> Mình chốt 5 điểm của hôm nay.
>
> **Một.** n8n là nền tảng **nối các ứng dụng** và xử lý dữ liệu bằng luồng kéo thả. Nó không thay Excel, CRM hay chatbot; nó nối chúng lại. Dify xây bộ não AI, n8n xây đường ống.
>
> **Hai.** Mọi workflow có dáng **Trigger → Transform → Action**. Dữ liệu là **JSON**, đi theo từng **item**. Node nhận 10 item thì chạy 10 lần.
>
> **Ba.** **`$json`** là dữ liệu của node **ngay trước**. Muốn lấy xa hơn thì gọi tên node.
>
> **Bốn.** **Credentials** giữ khóa. Không dán token vào ô thường, không chụp màn hình có token, lỡ lộ thì đổi ngay.
>
> **Năm.** **Local** để học, miễn phí nhưng tắt là dừng. **Cloud** có địa chỉ công khai và chạy 24/7. Doanh nghiệp tự cài thật thì dùng **Docker trên máy chủ**.

### ❓ Exit ticket (3 phút)

Hỏi miệng hoặc cho gõ vào khung chat. Gọi tên ngẫu nhiên, ưu tiên người ít phát biểu.

| # | Câu hỏi                                                                | Đáp án mong đợi                                                                                                          |
| - | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| 1 | Trigger là gì? Cho một ví dụ.                                       | Node đầu tiên, quyết định khi nào workflow chạy. Ví dụ: bấm nút, theo lịch 8:00, khi có form, khi có tin nhắn |
| 2 | `$json` nghĩa là gì?                                                | Dữ liệu (item hiện tại) của node ngay trước                                                                            |
| 3 | Execute step khác Execute workflow thế nào?                           | Execute step chạy một node, dùng dữ liệu cũ của node trước; Execute workflow chạy cả luồng từ trigger            |
| 4 | Vì sao cất token vào Credentials thay vì dán vào node?             | Không lộ khi chia sẻ/export; tạo một lần dùng nhiều nơi; đổi một chỗ                                             |
| 5 | Vì sao n8n local không nhận được tin nhắn từ Messenger hay Zalo? | Máy cá nhân không có địa chỉ công khai; `localhost` chỉ máy mình hiểu; và tắt máy là dừng                 |

- Ai trả lời sai câu 2 hoặc 3: ghi tên, đầu Buổi 2 ôn lại 2 phút.

### 🗣 Lời thoại: giao bài về nhà (2 phút)

> Bài về nhà, mình gửi kèm file PDF:
>
> **Một.** Làm lại Lab 01 và Lab 02 **một mình**, cố gắng không nhìn tài liệu. Kẹt chỗ nào thì ghi lại chỗ đó.
>
> **Hai.** Đúng như slide: **tự cấu hình bot gửi lời chào hằng ngày**. Thay trigger bằng **On a schedule**, mỗi ngày **8:00**, múi giờ `Asia/Ho_Chi_Minh`. Publish để thử, **rồi tắt**.
>
> **Ba.** **Export** workflow ra file JSON, gửi cho mình.
>
> **Bốn.** Tạo sẵn một **tài khoản Google riêng cho khóa học**, Buổi 2 dùng.
>
> Phần lịch chạy mình chưa dạy kỹ. Ai làm được thì làm, chưa tự tin thì chạy bằng nút Execute là đạt. **Buổi 6 mình học lịch đàng hoàng.**

### 🗣 Lời thoại: xem trước Buổi 2 và nhắc nhở (1 phút)

> Buổi sau, thay nút bấm bằng **form**. Khách điền form đăng ký ưu đãi, n8n tự chuẩn hóa họ tên, số điện thoại, rồi báo cho các bạn "có khách mới". Đó là việc **nhận và chuẩn hóa dữ liệu**, cốt lõi của tự động hóa. Vì các bạn đã hiểu item và JSON hôm nay, Buổi 2 chỉ thêm nơi nhận và nơi lưu dữ liệu.
>
> Nhắc lại hai điều: **đăng ký n8n Cloud sát Buổi 5, đừng đăng ký sớm**. Và trước mỗi buổi, **bật n8n trước 10 phút**.

### 🖥 Thao tác: gửi tài liệu (trong lúc hỏi đáp)

Gửi vào nhóm lớp các file PDF trong `N8N/TaiLieu_HocVien/Buoi1/`:

| File                                    | Nội dung                   |
| --------------------------------------- | --------------------------- |
| `B1_PhuLucA_DuAn_LaNhoStore.pdf`      | Project xuyên suốt        |
| `B1_PhuLucB_CauHoiThuongGap.pdf`      | Hỏi đáp                  |
| `B1_PhuLucD_ThuatNgu.pdf`             | Thuật ngữ                 |
| `B1_PhuLucE_HuongDan_Lab01_Lab02.pdf` | Làm lại Lab từng bước  |
| `B1_PhuLucF_LoiThuongGap.pdf`         | Tự sửa lỗi               |
| `B1_PhuLucG_TomTat_BaiVeNha.pdf`      | Tóm tắt và bài về nhà |

### Hỏi đáp và đánh giá (2 phút)

- Mở hỏi đáp. Câu hỏi khó hoặc ngoài phạm vi: *"Câu này hay, mình ghi lại và trả lời ở nhóm lớp / buổi sau."* Tham khảo Phụ lục B.
- Gửi phiếu đánh giá buổi học (nếu học viện có).

### ⏩ Co giãn

- Thiếu giờ: exit ticket chỉ hỏi câu 1, 2, 3; bài về nhà nói ngắn và chỉ vào PDF.

---

# PHỤ LỤC

| Phụ lục | Nội dung                                      | Dành cho                                | File PDF                                |
| --------- | ---------------------------------------------- | ---------------------------------------- | --------------------------------------- |
| A         | Dự án Lá Nhỏ Store                         | **Học viên** + chiếu ở slide 2 | `B1_PhuLucA_DuAn_LaNhoStore.pdf`      |
| B         | Câu hỏi thường gặp                        | **Học viên**                     | `B1_PhuLucB_CauHoiThuongGap.pdf`      |
| C         | Cứu nhanh sự cố trên lớp                  | Giảng viên                             | (không xuất)                          |
| D         | Thuật ngữ Buổi 1                            | **Học viên**                     | `B1_PhuLucD_ThuatNgu.pdf`             |
| E         | Hướng dẫn Lab 01 và Lab 02 từng bước    | **Học viên**                     | `B1_PhuLucE_HuongDan_Lab01_Lab02.pdf` |
| F         | Lỗi thường gặp và cách tự sửa          | **Học viên**                     | `B1_PhuLucF_LoiThuongGap.pdf`         |
| G         | Tóm tắt Buổi 1 và bài về nhà            | **Học viên**                     | `B1_PhuLucG_TomTat_BaiVeNha.pdf`      |
| H         | Kế hoạch luyện tập trước khi đứng lớp | Giảng viên                             | (không xuất)                          |
| I         | Những điều chưa kiểm chứng               | Giảng viên                             | (không xuất)                          |
| J         | Bảng chiếu song song với slide 5, 6, 9, 17 | Giảng viên chiếu; gửi được học viên | `B1_BangChieu.pdf` |

Các phụ lục dành cho học viên viết theo giọng gửi học viên ("bạn"). Nội dung nằm giữa hai dấu `<!-- PDF: ... -->` và `<!-- /PDF -->` được script chuyển thành PDF; sửa ở đây rồi chạy lại script.

---

## Phụ lục A · Dự án Lá Nhỏ Store

<!-- PDF: B1_PhuLucA_DuAn_LaNhoStore | Phụ lục A · Dự án xuyên suốt "Lá Nhỏ Store" | Sáu buổi học, sáu workflow cho một cửa hàng online -->

### A.1. Lá Nhỏ Store là ai?

**Lá Nhỏ Store** là một cửa hàng online **giả lập**, bán đồ gốm thủ công, trà và quà tặng, nhận đơn qua Website, Fanpage và Zalo. Mọi dữ liệu dùng trong khóa học (khách hàng, đơn hàng, email) đều là **dữ liệu giả**.

Nhân viên của cửa hàng đang làm rất nhiều việc lặp lại bằng tay. Mỗi buổi học, bạn dùng n8n để tự động hóa **một** việc. Hết khóa, bạn có cả một "văn phòng tự động" gồm 6 workflow.

### A.2. Một ngày của Lá Nhỏ Store

| Chuyện trong ngày                                  | Trước đây (làm tay)                                                              | Với n8n                                                                                              | Buổi       |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------- |
| Sáng, nhóm cần nhận thông báo                  | Nhắn tay cho từng người                                                           | Workflow tự gửi lên Telegram và Discord                                                           | **1** |
| Khách điền form đăng ký ưu đãi              | Chép từng người vào sổ, gõ lại tên, số điện thoại                        | Form → n8n chuẩn hóa → báo Telegram "Có khách mới"                                            | **2** |
| Cuối ngày có 50 đơn hàng                       | Kế toán mở Excel tính ship, hoa hồng mất khoảng một giờ; tự lọc đơn lớn | n8n tính hết; đơn lớn báo quản lý, đơn thường báo nhóm sale, đơn lỗi báo kỹ thuật | **3** |
| Email khiếu nại đổ về                           | Đọc từng email, đoán cái nào gấp                                              | n8n làm sạch, AI chấm mức khẩn 1–10; từ 8 điểm trở lên báo ngay                           | **4** |
| Khách nhắn hỏi sản phẩm ngoài giờ             | Nhân viên trả lời khi rảnh                                                       | Chatbot trả lời ngay                                                                                | **5** |
| Đăng bài khuyến mãi mỗi sáng; hệ thống lỗi | Có người nhớ thì đăng; lỗi thì không ai biết                               | n8n tự đăng đúng giờ; có lỗi thì báo về Telegram                                           | **6** |

### A.3. Sơ đồ toàn bộ hệ thống

```text
                     ┌──────────────── n8n (máy của bạn / Cloud) ────────────────┐
 Bạn bấm / đúng giờ ►│ [B1] 01_ThongBao  → Telegram + Discord                     │
 Khách điền form    ►│ [B2] 02_DangKy    → chuẩn hóa tên, SĐT → báo "khách mới"   │
 50 đơn hàng        ►│ [B3] 03_DonHang   → tính ship + hoa hồng → chia nhánh      │
 Email khiếu nại    ►│ [B4] 04_KhieuNai  → làm sạch → AI chấm điểm → báo khẩn     │
 Tin nhắn khách     ►│ [B5] 05_Chatbot   → AI trả lời                             │
 Đúng 9:00 sáng     ►│ [B6] 06_DangBai   → đăng bài      99_BaoLoi → báo lỗi      │
                     └───────────────────────────────────────────────────────────┘
                                            │
                                            ▼
                          Điện thoại của bạn (Telegram) + kênh Discord
```

Mọi workflow đều có cùng một dáng:

```text
 NHẬN (Trigger)  ──►  XỬ LÝ (các node ở giữa)  ──►  BÁO / LƯU (Action)
```

### A.4. Bạn sẽ thấy gì sau mỗi buổi

| Buổi | Workflow                      | Kết quả mẫu                                                                                                        |
| ----- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 1     | `01_ThongBao`               | Telegram nhận: `Xin chào Lá Nhỏ Store! (09:30 24/11/2026)`                                                      |
| 2     | `02_DangKy`                 | Telegram nhận: `Có khách mới: Nguyễn Văn An, 0901234567`                                                      |
| 3     | `03_DonHang`                | Quản lý nhận đơn VIP kèm hoa hồng; nhóm sale nhận đơn thường; kỹ thuật nhận các dòng dữ liệu lỗi |
| 4     | `04_KhieuNai`               | `KHẨN (9/10): KN08, "Shop lừa đảo", dọa trình báo`. Email cảm ơn chỉ được lưu, không báo            |
| 5     | `05_Chatbot`                | Gửi một câu hỏi, nhận câu trả lời tư vấn từ chatbot                                                        |
| 6     | `06_DangBai`, `99_BaoLoi` | Cố ý gây lỗi, vài giây sau nhận tin `Lỗi workflow 06_DangBai, node ...`                                     |

### A.5. Mỗi buổi một nhóm kỹ năng

Project chỉ là phương tiện. Thứ bạn mang về là kỹ năng:

| Buổi | Kỹ năng cốt lõi                                            |
| ----- | -------------------------------------------------------------- |
| 1     | Trigger, node, item, JSON, credential                          |
| 2     | Chuyển dữ liệu từ nơi này sang nơi khác (data mapping) |
| 3     | Xử lý hàng loạt, rẽ nhánh, viết code nhỏ               |
| 4     | Đưa AI vào luồng và kiểm soát kết quả                 |
| 5     | Nhận tin theo thời gian thực (webhook)                      |
| 6     | Chạy ổn định theo lịch, báo lỗi khi hỏng               |

### A.6. Quy ước chung của lớp

| Quy ước               | Cách làm                                                                                  | Ví dụ                                        |
| ----------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Tên workflow           | Số buổi, gạch dưới, tên việc, không dấu                                            | `01_ThongBao`, `03_DonHang`, `99_BaoLoi` |
| Tên node               | Đặt theo chức năng, không để mặc định                                             | `Tinh_Hoa_Hong`, `Bao_Quan_Ly`             |
| Tên credential         | Tên dịch vụ, gạch dưới, `LaNho`                                                     | `Telegram_LaNho`, `Discord_LaNho`          |
| Tên trường dữ liệu | Không dấu, không khoảng trắng                                                          | `loi_chao`, `tenKhach`, `tongTien`       |
| Bảo mật               | Không chụp màn hình có token, Chat ID, Webhook URL; không dán token vào ô thường |                                                |
| Nộp bài               | Cuối mỗi buổi tải workflow ra file JSON                                                 | `01_ThongBao.json`                           |

### A.7. Chạy n8n ở đâu trong từng buổi

| Buổi | Nền tảng                          | Lý do                                                                   |
| ----- | ----------------------------------- | ------------------------------------------------------------------------ |
| 1–4  | **n8n local** trên máy bạn | Miễn phí, không hết hạn; chỉ cần gửi dữ liệu ra ngoài         |
| 5–6  | **n8n Cloud dùng thử**      | Cần địa chỉ công khai để nhận tin từ bên ngoài và chạy 24/7 |

> **Đăng ký n8n Cloud sát Buổi 5.** Bản dùng thử chỉ có 14 ngày; đăng ký sớm sẽ hết hạn giữa khóa.

<!-- /PDF -->

---

## Phụ lục B · Câu hỏi thường gặp

<!-- PDF: B1_PhuLucB_CauHoiThuongGap | Phụ lục B · Câu hỏi thường gặp | Những câu học viên hay hỏi ở Buổi 1 -->

### Về n8n nói chung

| Câu hỏi                                           | Trả lời                                                                                                                                                                                                                                                                                          |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| n8n là gì?                                        | Nền tảng tự động hóa quy trình: nối các ứng dụng và xử lý dữ liệu bằng luồng kéo thả. Nó nhận việc (Trigger), xử lý dữ liệu, rồi làm hành động (gửi tin, lưu dữ liệu)                                                                                          |
| n8n có miễn phí không?                          | Bản tự cài (Community) không thu phí phần mềm khi dùng cho công việc nội bộ. n8n Cloud trả theo gói (từ 20€/tháng, trả theo năm, theo trang giá ngày 23/11/2026) và có bản dùng thử 14 ngày. Tự cài vẫn tốn tiền máy chủ và công quản trị                    |
| n8n có phải mã nguồn mở không?                | n8n công khai mã nguồn theo mô hình **fair-code** (giấy phép Sustainable Use License). Bạn xem được mã nguồn, tự cài được, dùng nội bộ miễn phí; nhưng có hạn chế khi bán lại n8n như một sản phẩm, nên không phải mã nguồn mở theo định nghĩa OSI |
| Có cần biết lập trình không?                  | Buổi 1–2 không cần. Buổi 3 có một đoạn code nhỏ, giảng viên cung cấp mẫu                                                                                                                                                                                                             |
| Có dùng được ChatGPT, Gemini trong n8n không? | Có, từ Buổi 4. Bạn cần khóa API của hãng AI tương ứng                                                                                                                                                                                                                                   |

### So sánh với công cụ khác

| Câu hỏi                                | Trả lời                                                                                                                                                                                                                                                                                             |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| n8n khác Zapier, Make ở đâu?         | Ba điểm chính: (1) n8n Cloud tính phí theo **lần chạy cả workflow**, không theo từng bước; (2) n8n **tự cài được** trên máy chủ riêng; (3) n8n cho **viết code** JavaScript, Python ngay trong luồng. Zapier dễ nhất cho người mới và quy trình ngắn |
| n8n khác Dify ở đâu?                 | Dify xây **bộ não AI**: chatbot, kho tri thức, hội thoại. n8n xây **đường ống**: nhận tin, xử lý dữ liệu, gửi kết quả, chạy theo lịch. Hai công cụ ghép được với nhau (Buổi 5)                                                                               |
| Khi nào nên dùng Zapier thay vì n8n? | Quy trình 2–3 bước, không cần code, cần chạy ngay trong vài phút, đội ngũ không rành kỹ thuật                                                                                                                                                                                        |

### Cloud, local và dữ liệu

| Câu hỏi                                                 | Trả lời                                                                                                                                                                                                  |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vì sao lớp không dùng Cloud ngay từ đầu?           | Bản dùng thử chỉ 14 ngày, khóa học kéo dài 6 tuần. Bản local miễn phí và không hết hạn                                                                                                    |
| Vì sao không dùng local cho cả khóa?                 | Máy cá nhân không có địa chỉ công khai, nên Telegram, Facebook không gọi vào được (Buổi 5 cần). Local cũng tắt là dừng, không chạy lịch 24/7 được                              |
| Tắt máy thì workflow có chạy tiếp không?           | **Không**, với bản local. Muốn chạy 24/7 cần máy luôn bật: n8n Cloud hoặc máy chủ riêng                                                                                                 |
| Dữ liệu của tôi nằm ở đâu?                        | Bản local: trong thư mục `C:\Users\<tên bạn>\.n8n`. Bản Cloud: trên máy chủ của n8n. Nội dung tin nhắn gửi qua Telegram, Discord thì nằm trên máy chủ của Telegram, Discord           |
| Tôi lỡ mất workflow thì sao?                          | Nếu đã tải file JSON: tạo workflow mới, menu `...` → Import from file. Vì vậy cuối mỗi buổi hãy tải file JSON. Sao lưu cả thư mục `.n8n` nếu muốn giữ mọi thứ                   |
| Tôi có thể bán dịch vụ dựng n8n cho khách không? | Dựng workflow cho khách dùng nội bộ thường không vướng; đóng gói n8n thành sản phẩm để bán lại thì có hạn chế. Đọc kỹ giấy phép Sustainable Use License trên GitHub của n8n |

### Bảo mật

| Câu hỏi                                       | Trả lời                                                                                                                                                                             |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Credential là gì?                             | "Tủ khóa" của n8n: nơi cất token, mật khẩu, API key. Workflow chỉ ghi tên credential, không chứa giá trị khóa                                                           |
| Tôi lỡ chụp màn hình có token thì sao?   | Đổi ngay. Telegram: nhắn @BotFather lệnh `/revoke`, chọn bot, lấy token mới, cập nhật vào credential. Discord: xóa webhook cũ, tạo webhook mới, cập nhật credential |
| File JSON tôi tải về có chứa token không? | Không. File chỉ có tên và mã định danh của credential. Bạn có thể tự kiểm tra: mở file bằng Notepad và tìm token                                                    |

### Giao diện

| Câu hỏi                                              | Trả lời                                                                                                    |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Slide ghi "Activate", màn hình ghi "Publish"?        | Cùng một việc: bật workflow chạy thật theo trigger. n8n đổi tên nút giữa các phiên bản         |
| Slide ghi Executions ở thanh bên, tôi không thấy? | Trên bản 2.48.7, Executions là một tab bên trong từng workflow (cạnh tab Editor)                      |
| Nút "Ask n8n Assistant" không chạy?                 | Trợ lý AI của n8n không hoạt động trên bản cài bằng npm. Khóa học không dùng tính năng này |
| Nên bấm "Create workflow" hay "Build an agent", tab Agents? | **Create workflow** (trang trống: Build a workflow). Khóa học dạy workflow; tab Agents chưa dùng                                                         |

<!-- /PDF -->

---

## Phụ lục C · Cứu nhanh sự cố trên lớp (giảng viên)

| Sự cố                                     | Cách xử lý ngay                                                                                                                                                                                        | Không nên                                          |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Học viên chưa cài được n8n local     | Cho xem chung màn hình với bạn bên cạnh, hoặc theo dõi màn hình giảng viên; hỗ trợ cài trong giờ nghỉ hoặc sau giờ. Phương án cuối: cho riêng người đó dùng Cloud dùng thử | Dừng cả lớp để sửa cài đặt cho một người |
| `ERR_CONNECTION_REFUSED`                  | n8n chưa khởi động xong: chờ dòng "Editor is now accessible via..." rồi F5                                                                                                                         | Bảo học viên Ctrl + C và chạy lại              |
| Báo cổng đang được sử dụng          | Đã có một n8n khác chạy ở cửa sổ PowerShell khác: tắt cửa sổ đó, hoặc khởi động lại máy                                                                                              |                                                      |
| `fnm`, `node`, `n8n` không nhận ra  | Mở PowerShell mới, chạy `fnm env --use-on-cd --shell powershell \| Out-String \| Invoke-Expression` rồi `fnm use 24`                                                                                |                                                      |
| Telegram `chat not found`                 | Đã nhắn bot chưa? Chat ID đúng chưa?                                                                                                                                                               |                                                      |
| Telegram `Unauthorized`                   | Token sai hoặc thừa khoảng trắng: dán lại vào credential                                                                                                                                           |                                                      |
| Biểu thức in nguyên chuỗi `{{ }}`     | Ô đang ở Fixed: bấm Expression                                                                                                                                                                        |                                                      |
| "The include option '...' is not known"     | Kéo thả nhầm ô: rê chuột lên ô, bấm Fixed, chọn lại All                                                                                                                                        |                                                      |
| Tin Discord chỉ có "Thông báo từ n8n:" | Đang dùng `$json` sau node Telegram: nối Discord từ Edit Fields hoặc dùng `$('Edit Fields').item.json.loi_chao`                                                                                 |                                                      |
| Giờ trong tin bị cũ                      | Dùng Execute workflow thay vì Execute step                                                                                                                                                              |                                                      |
| Học viên lỡ chiếu/lộ token             | Dừng chia sẻ màn hình của học viên; hướng dẫn `/revoke` ngay                                                                                                                                  | Bỏ qua "vì chỉ là bot thử"                      |
| Demo của giảng viên hỏng                | Nói "đây là lý do cần học đọc lỗi", chuyển tiếp, sửa trong giờ nghỉ; dùng file JSON cứu hộ                                                                                              | Sửa trước lớp quá 30 giây                      |
| Mạng chậm, Telegram không đến          | Đợi 30 giây, xem tab Executions có thành công không; nếu thành công thì là do mạng điện thoại                                                                                             |                                                      |
| Nhiều người KẸT cùng một bước       | Dừng, làm lại bước đó chậm trên màn hình giảng viên, zoom to                                                                                                                                 | Đi tiếp khi dưới 70% lớp XONG                   |
| Học viên đi nhanh, chờ người khác    | Giao "thí nghiệm phá" (cuối Lab 01, Lab 02)                                                                                                                                                           | Để họ ngồi không                                |
| Trễ giờ                                   | Cắt theo thứ tự ở Phần 0.3                                                                                                                                                                           | Cắt Telegram                                        |

---

## Phụ lục D · Thuật ngữ Buổi 1

<!-- PDF: B1_PhuLucD_ThuatNgu | Phụ lục D · Thuật ngữ Buổi 1 | Các từ bạn sẽ gặp suốt khóa n8n -->

### Khái niệm cốt lõi

| Thuật ngữ                | Nghĩa ngắn                                                                     | Ví dụ trong Buổi 1                                    |
| -------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------- |
| **Workflow**         | Một luồng tự động hoàn chỉnh, gồm nhiều node nối với nhau             | `01_ThongBao`                                          |
| **Node**             | Một khối làm một việc                                                       | Edit Fields, Telegram, Discord                           |
| **Trigger**          | Node đầu tiên, quyết định **khi nào** workflow chạy                | Trigger manually (bấm nút), On a schedule (theo lịch) |
| **Action**           | Node làm việc với ứng dụng bên ngoài: gửi, ghi, đăng                   | Telegram: Send a text message                            |
| **Execution**        | Một lần workflow thực sự chạy; n8n lưu lại dữ liệu của lần chạy đó | Mỗi lần bấm Execute workflow tạo một execution      |
| **Item**             | Một "dòng" dữ liệu. Node nhận 10 item thì tự chạy 10 lần                | Trigger bấm tay tạo 1 item                             |
| **JSON**             | Cách ghi dữ liệu dạng các cặp "tên: giá trị"                            | `{ "loi_chao": "Xin chào Lá Nhỏ Store!" }`          |
| **Trường (field)** | Một cặp "tên: giá trị" trong item, giống một cột trong bảng tính       | `loi_chao`, `gio`                                    |

### Dữ liệu và biểu thức

| Thuật ngữ                        | Nghĩa ngắn                                                                                | Ví dụ                                       |
| ---------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------- |
| **Expression (biểu thức)** | Đoạn viết trong `{{ }}` để lấy dữ liệu động hoặc tính toán                   | `{{ $now.toFormat('HH:mm dd/MM/yyyy') }}`   |
| **Fixed**                    | Chế độ ô nhập chữ cố định: gõ gì gửi nấy                                       | `Xin chào Lá Nhỏ Store!`                 |
| **`$json`**                | Dữ liệu (item hiện tại) của node **ngay trước**                                | `{{ $json.loi_chao }}`                      |
| **`$('Tên node')`**       | Lấy dữ liệu từ một node cụ thể, kể cả node ở xa                                   | `{{ $('Edit Fields').item.json.loi_chao }}` |
| **`$now`**                 | Thời điểm hiện tại                                                                     | `{{ $now.toFormat('HH:mm') }}`              |
| **INPUT / OUTPUT**           | Dữ liệu đi vào / đi ra một node, hiện ở hai cột trái và phải của cửa sổ node |                                               |
| **Schema / Table / JSON**    | Ba cách xem cùng một dữ liệu: danh sách trường / bảng như Excel / dạng gốc      |                                               |

### Giao diện và thao tác

| Thuật ngữ                          | Nghĩa ngắn                                                                                      |
| ------------------------------------ | ------------------------------------------------------------------------------------------------- |
| **Canvas**                     | Vùng chấm chấm, nơi đặt và nối node                                                       |
| **Overview**                   | Trang chủ, danh sách workflow                                                                   |
| **Execute step**               | Chạy **một node** đang mở, dùng lại dữ liệu cũ của node trước                   |
| **Execute workflow**           | Chạy **cả luồng** từ trigger                                                            |
| **Publish**                    | Bật workflow chạy thật theo trigger (tài liệu cũ gọi là Activate)                         |
| **Executions (tab)**           | Lịch sử các lần chạy của một workflow                                                      |
| **Export / Import**            | Tải workflow ra file JSON / nạp lại từ file JSON                                              |
| **Include Other Input Fields** | Công tắc trong Edit Fields: bật thì giữ các trường cũ, tắt thì chỉ còn trường mới |

### Kết nối và bảo mật

| Thuật ngữ                    | Nghĩa ngắn                                                                                                                                 |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **API**                  | "Cửa giao dịch" của một phần mềm dành cho máy móc (giống bồi bàn trong nhà hàng)                                               |
| **Credential**           | "Tủ khóa" của n8n: nơi cất token, mật khẩu, API key, dùng chung cho nhiều workflow                                                  |
| **Token (Access Token)** | Chuỗi bí mật dùng như chìa khóa. Ai có token là điều khiển được bot                                                           |
| **Chat ID**              | "Địa chỉ" của một người hoặc nhóm trên Telegram                                                                                    |
| **BotFather**            | Bot chính thức của Telegram dùng để tạo bot mới                                                                                      |
| **Webhook**              | Một địa chỉ URL để hệ thống này gọi vào hệ thống kia. Discord Webhook URL là địa chỉ bí mật để gửi tin vào một kênh |

### Triển khai

| Thuật ngữ                 | Nghĩa ngắn                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------ |
| **n8n Cloud**         | n8n chạy trên máy chủ của hãng; đăng ký là dùng, trả theo gói                             |
| **Self-host**         | Tự cài n8n trên máy tính hoặc máy chủ của mình                                               |
| **Local / localhost** | Chạy trên chính máy của bạn; `localhost` nghĩa là "chính máy này"                         |
| **Cổng (port) 5678** | "Số phòng" mà n8n mở trên máy bạn: `localhost:5678`                                           |
| **Instance**          | Một bản n8n riêng của bạn trên Cloud, có địa chỉ dạng `ten-cua-ban.app.n8n.cloud`         |
| **VPS**               | Máy chủ ảo thuê trên mạng, luôn bật, dùng để tự cài n8n chạy 24/7                        |
| **Node.js**           | Phần mềm nền để n8n chạy                                                                         |
| **fnm**               | Công cụ cài và chuyển đổi nhiều phiên bản Node.js                                            |
| **Fair-code**         | Mô hình giấy phép của n8n: xem được mã nguồn, dùng nội bộ miễn phí, hạn chế bán lại |
| **SaaS**              | Phần mềm dạng dịch vụ thuê trên mạng (Zapier, Make, n8n Cloud)                                 |

<!-- /PDF -->

---

## Phụ lục E · Hướng dẫn Lab 01 và Lab 02 từng bước

<!-- PDF: B1_PhuLucE_HuongDan_Lab01_Lab02 | Phụ lục E · Hướng dẫn Lab 01 và Lab 02 | Tự làm lại workflow 01_ThongBao từng bước -->

### Trước khi bắt đầu

| ☐ | Cần có                                                                           |
| -- | ---------------------------------------------------------------------------------- |
| ☐ | n8n đang chạy, mở được `http://localhost:5678` (xem tài liệu cài đặt) |
| ☐ | Telegram trên điện thoại hoặc máy tính                                      |
| ☐ | Tài khoản Discord và một server của riêng bạn                               |
| ☐ | Notepad để lưu tạm token, Chat ID, Webhook URL (**không** gửi cho ai)  |

Kết quả cuối cùng:

```text
[When clicking 'Execute workflow'] ──► [Edit Fields] ──┬──► [Telegram]
                                                       └──► [Discord]
```

### LAB 01 · Hello World

**Bước 1. Tạo workflow**

1. Ở trang **Overview**, bấm **Create workflow** ở góc phải trên. Nếu trang trống, nút ở giữa trang tên **Build a workflow**. Không bấm Build an agent hay tab Agents.
2. Bấm vào chữ **My workflow** ở góc trên, gõ `01_ThongBao`, nhấn Enter.
3. Nhấn **Ctrl + S** để lưu.

**Bước 2. Thêm trigger**

1. Bấm **Add first step** (dấu `+` giữa canvas).
2. Chọn **Trigger manually**.
3. Canvas có node tên **When clicking 'Execute workflow'**.

> Trigger manually nghĩa là workflow chỉ chạy khi bạn bấm nút Execute workflow.

**Bước 3. Thêm node Edit Fields và trường `loi_chao`**

1. Rê chuột vào node trigger, bấm dấu `+` bên phải.
2. Gõ `edit fields`, chọn **Edit Fields (Set)**.
3. Để **Mode: Manual Mapping**. Bấm **Add Field** và điền:

| Ô    | Giá trị                                                 |
| ----- | --------------------------------------------------------- |
| Name  | `loi_chao`                                              |
| Type  | String                                                    |
| Value | `Xin chào Lá Nhỏ Store!` (chế độ **Fixed**) |

> Cửa sổ node có 3 vùng: **INPUT** (dữ liệu vào) · **Parameters** (cài đặt) · **OUTPUT** (dữ liệu ra). INPUT đang trống là bình thường, vì trigger bấm tay không mang dữ liệu.

**Bước 4. Thêm trường `gio` bằng Expression**

1. Bấm **Add Field** lần nữa. Name: `gio`, Type: String.
2. Rê chuột lên ô Value, bấm **Expression**.
3. Gõ chính xác:

```text
{{ $now.toFormat('HH:mm dd/MM/yyyy') }}
```

4. Kiểm tra: chữ đổi màu và **dòng xem trước** bên dưới hiện giờ hiện tại.

> **HH** (hoa) là giờ, **mm** (thường) là phút, **MM** (hoa) là tháng. Gõ nhầm hoa thường sẽ ra sai.

**Bước 5. Chạy thử node và xem dữ liệu**

1. Bấm **Execute step**.
2. Cột OUTPUT hiện **1 item** có `loi_chao` và `gio`.
3. Bấm lần lượt **Schema**, **Table**, **JSON**: ba cách nhìn cùng một dữ liệu.

**Bước 6. Chạy cả workflow**

1. Đóng cửa sổ node.
2. Bấm **Execute workflow** ở dưới canvas.
3. Hai node viền xanh, đường nối ghi **1 item**.
4. Nhấn **Ctrl + S**.

> **Execute step** chạy một node, dùng lại dữ liệu cũ của node trước. **Execute workflow** chạy cả luồng từ trigger. Sửa gì ở node trước thì chạy lại cả workflow.

**Thử thêm (không bắt buộc): Include Other Input Fields**

1. Thêm một Edit Fields thứ hai sau Edit Fields đầu, tạo trường `ghi_chu` = `Thử nghiệm`.
2. Tìm công tắc **Include Other Input Fields** (trong phần Options/Add option). Tắt rồi chạy: OUTPUT chỉ có `ghi_chu`. Bật rồi chạy: có cả `loi_chao`, `gio`, `ghi_chu`.
3. Xong thì xóa node thứ hai này.

### LAB 02 · Gửi tin ra Telegram và Discord

**Bước 7. Tạo bot Telegram**

1. Trong Telegram, tìm **@BotFather** (có **dấu tích xanh**). Bấm Start.
2. Gõ `/newbot`.
3. Đặt **tên hiển thị**, ví dụ `La Nho Thong Bao`.
4. Đặt **username**, phải **kết thúc bằng `bot`**, ví dụ `lanho_tenban_bot`.
5. BotFather gửi **token** dạng `1234567890:AAH...`. Copy và lưu vào Notepad.
6. Bấm link `t.me/...` để mở bot vừa tạo, bấm **Start** hoặc nhắn `hi`.

> **Bắt buộc nhắn cho bot trước.** Telegram không cho bot chủ động nhắn người chưa từng nói chuyện với nó.
>
> **Token là chìa khóa của bot.** Không chụp màn hình, không gửi vào nhóm chat.

**Bước 8. Lấy Chat ID**

1. Tìm **@userinfobot**, bấm Start.
2. Bot trả về `Id: 123456789`. Copy dãy số này.

> Token cho biết **bot nào gửi**. Chat ID cho biết **gửi cho ai**.

**Bước 9. Thêm node Telegram và tạo credential**

1. Trong n8n, bấm `+` bên phải node **Edit Fields**.
2. Tìm `telegram`, chọn **Telegram** → **Send a text message**. (Nếu tìm chữ `send` không thấy, gõ `text` hoặc cuộn danh sách Actions.)
3. Ô **Credential to connect with** → **Create new credential**.
4. Dán token vào **Access Token** → **Save**. Đặt tên credential `Telegram_LaNho`. Đóng cửa sổ credential.
5. Điền node:

| Ô      | Giá trị                                                                          |
| ------- | ---------------------------------------------------------------------------------- |
| Chat ID | Dãy số lấy ở bước 8                                                          |
| Text    | Chuyển sang **Expression**, gõ: `{{ $json.loi_chao }} ({{ $json.gio }})` |

6. Bấm **Execute step**. Điện thoại nhận tin: `Xin chào Lá Nhỏ Store! (14:05 27/11/2026)`.

> Mẹo: bạn có thể **kéo** trường `loi_chao` từ cột INPUT thả vào ô Text, n8n tự viết biểu thức.

**Bước 10. Tạo webhook Discord**

1. Mở server **của bạn** trong Discord → bấm tên server → **Server Settings**.
2. **Integrations** → **Webhooks** → **New Webhook**.
3. Bấm vào webhook mới: đổi tên `n8n-LaNho`, chọn kênh (ví dụ `#general`).
4. Bấm **Copy Webhook URL**, lưu vào Notepad. Bấm **Save Changes** nếu có.

> Webhook URL là địa chỉ bí mật: ai có nó là gửi được tin vào kênh của bạn. Giữ như token.

**Bước 11. Thêm node Discord**

1. Bấm `+` bên phải node **Edit Fields** (**không** nối sau node Telegram).
2. Tìm `discord`, chọn **Discord** → action gửi tin (Send a Message).
3. **Connection Type:** đổi sang **Webhook**.
4. Credential → **Create new credential** → dán Webhook URL → Save → đặt tên `Discord_LaNho`.
5. Ô **Message** (Expression):

```text
Thông báo từ n8n: {{ $json.loi_chao }}
```

6. Bấm **Execute step**. Kênh Discord nhận: `Thông báo từ n8n: Xin chào Lá Nhỏ Store!`

**Bước 12. Chạy cả workflow và lưu**

1. Đóng node, bấm **Execute workflow**: tin đến cả Telegram và Discord.
2. Nhấn **Ctrl + S**.
3. Menu `...` cạnh tên workflow → tải xuống (Download/Export) → lưu file `01_ThongBao.json`.

### Vì sao phải nối Discord từ Edit Fields?

`$json` là dữ liệu của **node ngay trước**. Nếu nối Discord **sau** Telegram, node ngay trước là Telegram, mà kết quả của Telegram không có trường `loi_chao`, nên tin Discord bị trống. Hai cách đúng:

| Cách             | Làm                                                      |
| ----------------- | --------------------------------------------------------- |
| 1. Nối song song | Nối Discord trực tiếp từ Edit Fields (như bước 11) |
| 2. Gọi tên node | Dùng `{{ $('Edit Fields').item.json.loi_chao }}`       |

### Tự kiểm tra

| ☐ | Đạt khi                                                                                        |
| -- | ------------------------------------------------------------------------------------------------ |
| ☐ | Workflow tên `01_ThongBao`, có 4 node: trigger, Edit Fields, Telegram, Discord               |
| ☐ | Bấm Execute workflow: tin đến cả Telegram và Discord, giờ trong tin đúng giờ hiện tại |
| ☐ | Token và Webhook URL nằm trong **Credentials**, không nằm trong ô chữ nào           |
| ☐ | Đã tải file `01_ThongBao.json`                                                              |
| ☐ | Giải thích được: `$json` là gì; Execute step khác Execute workflow thế nào           |

Gặp lỗi? Xem **Phụ lục F · Lỗi thường gặp và cách tự sửa**.

<!-- /PDF -->

---

## Phụ lục F · Lỗi thường gặp và cách tự sửa

<!-- PDF: B1_PhuLucF_LoiThuongGap | Phụ lục F · Lỗi thường gặp và cách tự sửa | Đọc thông báo lỗi trước, rồi tra bảng này -->

### Ba thói quen khi gặp lỗi

1. **Đọc nguyên văn thông báo lỗi** màu đỏ. Nó thường nói thẳng nguyên nhân.
2. **Ô nào có dấu cảnh báo đỏ thì sai ở ô đó.** Rê chuột lên để đọc chi tiết.
3. **Xem cột INPUT** của node bị lỗi: dữ liệu đi vào có đúng như bạn nghĩ không?

### Trông giống lỗi nhưng không phải lỗi

| Bạn thấy                                                                                                             | Nghĩa là gì                                                                                                               | Cần làm gì                                                                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tam giác vàng ⚠ trên node, rê chuột thấy *"Node parameters have changed. Test node again to refresh output."* | Bạn đã sửa thông số của node **sau** lần chạy trước. OUTPUT đang hiện là kết quả **cũ**         | Bấm **Execute step** (hoặc **Execute workflow**) để chạy lại, cảnh báo sẽ mất                                                             |
| Dưới node Discord ghi `sendLegacy: undefined`                                                                      | Tên nội bộ của thao tác gửi tin qua **Webhook**. Chế độ Webhook không có ô Resource nên hiện "undefined" | Không cần làm gì. Node có dấu ✓ xanh và tin đến kênh Discord là đúng                                                                              |
| Cuối tin Telegram có dòng *"This message was sent automatically with n8n"*                                        | n8n tự thêm chữ ký vào tin nhắn                                                                                        | Trong node Telegram: **Additional Fields → Add Field → Append n8n Attribution**, tắt công tắc, rồi chạy lại. Mỗi node Telegram phải tắt riêng |
| Thanh thông báo *"Get ready for n8n 3.0… Settings > Migration Report"*                                            | n8n nhắc trước về bản 3.0 sắp ra                                                                                       | Không ảnh hưởng bài học. Muốn kiểm tra: mở **Settings → Migration Report**; workflow `01_ThongBao` của lớp đã được báo tương thích |

### Quên mật khẩu n8n local

Bạn không lấy lại được mật khẩu cũ, nhưng có thể **đặt lại tài khoản chủ** và tạo mật khẩu mới. Workflow, credential và lịch sử chạy **vẫn còn nguyên**.

1. Tắt n8n: bấm **Ctrl + C** trong cửa sổ PowerShell đang chạy n8n.
2. Sao lưu cho chắc: copy cả thư mục `C:\Users\<tên bạn>\.n8n` ra một chỗ khác.
3. Chạy lệnh đặt lại tài khoản (nếu PowerShell không nhận ra `n8n`, kích hoạt fnm trước như bảng "Lỗi khi chạy n8n"):

```powershell
n8n user-management:reset
```

4. Khởi động lại bằng `n8n start`, rồi mở `http://localhost:5678`.
5. Màn hình **Set up owner account** hiện ra như lần đầu cài. Nhập email, tên và mật khẩu mới. Nếu trước đó đã nhập license key miễn phí, có thể phải nhập lại.

### Lỗi khi chạy n8n

| Hiện tượng                                   | Nguyên nhân                                                                          | Cách sửa                                                                                                                                         |
| ----------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chrome báo `ERR_CONNECTION_REFUSED`          | n8n chưa khởi động xong, hoặc chưa bật                                          | Nhìn cửa sổ PowerShell, chờ dòng `Editor is now accessible via...` rồi tải lại trang (F5). Đừng nhấn Ctrl + C lúc đang khởi động |
| `fnm`, `node` hoặc `n8n` không nhận ra | Cửa sổ PowerShell chưa kích hoạt fnm                                              | Chạy `fnm env --use-on-cd --shell powershell \| Out-String \| Invoke-Expression`, rồi `fnm use 24`, rồi `n8n start`                         |
| Báo cổng (port) đang được sử dụng       | Một n8n khác đang chạy ở cửa sổ khác                                           | Tắt cửa sổ đó (Ctrl + C), hoặc khởi động lại máy                                                                                        |
| Đóng PowerShell, n8n mất                     | n8n local chỉ chạy khi cửa sổ PowerShell mở                                       | Mở lại PowerShell và chạy n8n. Dữ liệu vẫn còn                                                                                             |
| Quên mật khẩu đăng nhập n8n local         | Bản local không gửi được email, nên nút "Forgot password" không dùng được | Xem mục **Quên mật khẩu n8n local** ở trang 1                                                                                           |

### Lỗi trong Lab 01

| Hiện tượng                                  | Nguyên nhân                                                          | Cách sửa                                                                  |
| ---------------------------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Kết quả hiện nguyên chữ `{{ $now... }}` | Ô đang ở chế độ **Fixed**                                  | Rê chuột lên ô, bấm **Expression**                               |
| Dòng xem trước báo lỗi cú pháp          | Thiếu dấu `'`, thiếu `}}`, hoặc gõ sai chữ hoa thường      | So từng ký tự với `{{ $now.toFormat('HH:mm dd/MM/yyyy') }}`           |
| Giờ ra sai (ví dụ tháng thành phút)      | Nhầm `MM` (tháng) với `mm` (phút)                              | Sửa đúng chữ hoa, chữ thường                                         |
| Lỗi "The include option '...' is not known"   | Kéo thả trường vào nhầm ô cấu hình                            | Rê chuột lên ô bị lỗi, bấm **Fixed**, chọn lại **All** |
| Dữ liệu cũ "biến mất" ở node sau         | Công tắc **Include Other Input Fields** đang tắt             | Bật công tắc                                                             |
| INPUT báo không có dữ liệu                | Trigger bấm tay không mang dữ liệu; hoặc chưa chạy node trước | Bình thường với trigger. Với node khác: bấm Execute workflow         |

### Lỗi trong Lab 02

| Hiện tượng                                    | Nguyên nhân                                                     | Cách sửa                                                                              |
| ------------------------------------------------ | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `Bad Request: chat not found`                  | Chưa nhắn tin cho bot, hoặc Chat ID sai                        | Mở bot, nhắn `hi`; lấy lại Chat ID ở @userinfobot                                |
| `Unauthorized` (401)                           | Token sai, thiếu ký tự, thừa khoảng trắng                   | Mở credential `Telegram_LaNho`, dán lại token                                      |
| Không tìm thấy "Send a text message"          | Ô tìm kiếm không khớp hết                                   | Xóa chữ tìm, gõ `text`, hoặc cuộn danh sách Actions                            |
| Tin Telegram có nguyên chữ `{{ $json... }}` | Ô Text đang ở Fixed                                            | Chuyển sang Expression                                                                 |
| Giờ trong tin là giờ cũ                      | Chỉ bấm Execute step ở node Telegram, dùng lại dữ liệu cũ | Bấm **Execute workflow**                                                         |
| Tin Discord chỉ có "Thông báo từ n8n:"      | Node Discord nối sau Telegram, `$json` không có `loi_chao` | Nối Discord từ Edit Fields, hoặc dùng `{{ $('Edit Fields').item.json.loi_chao }}` |
| Discord báo lỗi xác thực                     | Connection Type còn là Bot Token, hoặc URL sai                 | Đổi Connection Type sang **Webhook**, dán lại URL                             |
| Không thấy mục Integrations trong Discord     | Bạn không phải chủ server                                     | Dùng server của riêng bạn                                                           |
| BotFather báo username đã có người dùng   | Trùng tên                                                       | Thêm số hoặc tên riêng, nhớ kết thúc bằng `bot`                              |

### Lỗi khi thử lịch chạy (bài về nhà)

| Hiện tượng                        | Nguyên nhân                               | Cách sửa                                                              |
| ------------------------------------ | ------------------------------------------- | ----------------------------------------------------------------------- |
| Đã Publish nhưng không thấy tin | Chưa đến giờ hẹn, hoặc n8n đang tắt | Đặt thử mỗi 1 phút; kiểm tra PowerShell còn chạy                |
| Tin đến liên tục mỗi phút      | Quên tắt lịch thử                       | Bấm Publish/Unpublish để tắt ngay                                   |
| Tin đến sai giờ                   | Múi giờ chưa đúng                      | Menu `...` → Settings của workflow → Timezone `Asia/Ho_Chi_Minh` |
| Tắt máy thì không có tin        | Giới hạn của bản local                  | Bình thường. Muốn chạy 24/7 cần Cloud hoặc máy chủ             |

### Lỡ lộ khóa

| Bị lộ             | Làm ngay                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Token Telegram      | Nhắn @BotFather lệnh `/revoke`, chọn bot, nhận token mới; mở credential `Telegram_LaNho` dán token mới        |
| Webhook URL Discord | Server Settings → Integrations → Webhooks: xóa webhook cũ, tạo webhook mới; cập nhật credential `Discord_LaNho` |

<!-- /PDF -->

---

## Phụ lục G · Tóm tắt Buổi 1 và bài về nhà

<!-- PDF: B1_PhuLucG_TomTat_BaiVeNha | Phụ lục G · Tóm tắt Buổi 1 và bài về nhà | Ôn lại kiến thức và hoàn thành bài trước Buổi 2 -->

### 5 điểm cần nhớ

1. **n8n** là nền tảng nối các ứng dụng và xử lý dữ liệu bằng luồng kéo thả. Nó không thay Excel, CRM hay chatbot; nó nối chúng lại. **Dify** xây bộ não AI, **n8n** xây đường ống.
2. Mọi workflow có dáng **Trigger → Transform → Action**. Dữ liệu là **JSON**, đi theo từng **item**. Node nhận 10 item thì tự chạy 10 lần.
3. **`$json`** là dữ liệu của node **ngay trước**. Muốn lấy từ node xa hơn thì gọi tên node: `$('Edit Fields')`.
4. **Credentials** giữ khóa. Không dán token vào ô thường, không chụp màn hình có token, lỡ lộ thì đổi ngay.
5. **Local** để học, miễn phí nhưng tắt là dừng. **Cloud** có địa chỉ công khai và chạy 24/7. Doanh nghiệp tự cài chạy thật thường dùng **Docker trên máy chủ**.

### n8n, Zapier, Make

| Tiêu chí                      | n8n                                    | Zapier          | Make                 |
| ------------------------------- | -------------------------------------- | --------------- | -------------------- |
| Mô hình                       | Fair-code, tự cài được            | SaaS            | SaaS                 |
| Tự cài trên máy chủ riêng | Có                                    | Không          | Không               |
| Cách tính phí bản Cloud     | Theo **lần chạy cả workflow** | Theo từng task | Theo từng operation |
| Viết code                      | JavaScript, Python                     | Hạn chế       | Hạn chế            |
| Dễ cho người mới            | Trung bình                            | Dễ nhất       | Dễ                  |

> Ví dụ: 50 đơn hàng, mỗi đơn qua 10 bước. Cách đếm từng bước có thể lên tới khoảng 500 đơn vị. n8n Cloud xử lý cả 50 đơn trong một lần chạy thì tính **1 execution**.

### Cloud hay self-host

|                                     | n8n Cloud                                   | Self-host (máy mình hoặc VPS)                                 |
| ----------------------------------- | ------------------------------------------- | ------------------------------------------------------------- |
| Bắt đầu                             | Đăng ký là dùng                             | Phải cài đặt                                                  |
| Máy chủ                             | Hãng lo                                     | Bạn lo: cập nhật, sao lưu, bảo mật                            |
| Nhận tin từ bên ngoài (Buổi 5)      | Có địa chỉ công khai sẵn                    | Máy cá nhân: không. Cần VPS có tên miền và HTTPS, hoặc tunnel |
| Chạy 24/7                           | Có                                          | Chỉ khi máy bật và n8n đang chạy                              |
| Chi phí                             | Dùng thử 14 ngày, sau đó trả theo gói       | Phần mềm miễn phí; tốn máy chủ và công quản trị               |
| Giới hạn                            | Số lần chạy theo gói                        | Không giới hạn số lần chạy                                    |
| Dữ liệu nằm ở                       | Máy chủ của hãng                            | Máy hoặc VPS bạn chọn                                         |
| Hợp với                             | Người mới, nhóm nhỏ                         | Doanh nghiệp có kỹ thuật, dữ liệu nhạy cảm, khối lượng lớn    |

Lớp mình: **Buổi 1–4 dùng bản local** trên máy bạn (miễn phí, không hết hạn). **Buổi 5–6 dùng n8n Cloud dùng thử** vì cần nhận tin từ bên ngoài. Đăng ký Cloud **sát Buổi 5** để 14 ngày dùng thử không hết giữa chừng.

> "0 đồng" khi tự cài là phí **phần mềm**. Máy chủ, sao lưu, bảo mật và người quản trị vẫn tốn tiền.

### Tự kiểm tra (trả lời không nhìn tài liệu)

1. Trigger là gì? Cho một ví dụ.
2. `$json` nghĩa là gì?
3. Execute step khác Execute workflow thế nào?
4. Vì sao cất token vào Credentials thay vì dán vào node?
5. Vì sao n8n local không nhận được tin nhắn từ Messenger hay Zalo?

### Bài về nhà

| # | Việc                                                                                                                               | Bắt buộc     |
| - | ----------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 1 | Làm lại **Lab 01** và **Lab 02** một mình, cố gắng không nhìn tài liệu. Kẹt chỗ nào ghi lại chỗ đó    | Có            |
| 2 | **Bot gửi lời chào hằng ngày:** thay trigger bằng lịch 8:00 sáng (hướng dẫn bên dưới). Thử xong **tắt** | Khuyến khích |
| 3 | Tải workflow ra file `01_ThongBao.json`, gửi cho giảng viên                                                                   | Có            |
| 4 | Tạo một **tài khoản Google riêng cho khóa học** (dùng ở Buổi 2)                                                     | Có            |

### Hướng dẫn bài 2: lời chào lúc 8:00 mỗi ngày

1. Mở workflow `01_ThongBao`.
2. Bấm `+` trên canvas, thêm trigger **On a schedule**.
3. Để **thử nhanh**: Trigger Interval **Minutes**, Minutes Between Triggers **1**.
4. Nối đầu ra của Schedule Trigger vào node **Edit Fields**. Xóa trigger bấm tay cũ.
5. Menu `...` → **Settings** của workflow → **Timezone**: chọn `Asia/Ho_Chi_Minh` → Save.
6. Bấm **Publish**. Chờ 1–2 phút, tin đến Telegram và Discord.
7. Mở tab **Executions** xem lịch sử các lần chạy tự động.
8. **Tắt ngay** (bấm lại Publish/Unpublish), nếu không tin sẽ đến mỗi phút.
9. Đổi lịch thành **mỗi ngày lúc 8:00**: Trigger Interval **Days**, Trigger at Hour **8am**, Minute **0**.
10. Nếu muốn chạy thật: Publish, và **để máy bật, n8n chạy** lúc 8:00.

> Bản local chỉ chạy lịch khi máy bật và n8n đang chạy. Nếu chưa làm được bài 2, chạy workflow bằng nút Execute workflow là đạt. Buổi 6 sẽ học lịch chạy kỹ hơn.

### Chuẩn bị cho Buổi 2

| ☐ | Việc                                                          |
| -- | -------------------------------------------------------------- |
| ☐ | Bật n8n trước giờ học ít nhất **10 phút**        |
| ☐ | Có tài khoản Google riêng cho khóa học                   |
| ☐ | Workflow `01_ThongBao` chạy được, đã tải file JSON    |
| ☐ | **Chưa** đăng ký n8n Cloud (đăng ký sát Buổi 5) |

<!-- /PDF -->

---

## Phụ lục J · Bảng chiếu song song với slide

Giảng viên mở file PDF này ở một cửa sổ riêng (hoặc màn hình thứ hai), lật đúng trang khi tới slide tương ứng. Mỗi trang một bảng, chữ to, khổ ngang. Nội dung đã **sửa các chỗ slide nói chưa chính xác** (xem phần ⚠ ở từng slide). Gửi được cho học viên sau buổi học.

| Trang | Chiếu cùng slide | Nội dung |
|---|---|---|
| 1 | Slide 5 | So sánh n8n, Zapier, Make |
| 2 | Slide 6 | "0 đồng": chi phí thật khi dùng n8n |
| 3 | Slide 9 | Cloud hay self-host, và lớp mình dùng gì |
| 4 | Slide 17 | Trigger → Transform → Action, item, JSON, Fixed/Expression |

<!-- PDF: B1_BangChieu | Bảng chiếu Buổi 1 | Các bảng so sánh chiếu song song với slide | chieu -->

### Slide 5 · n8n, Zapier và Make khác nhau ở đâu?

| Tiêu chí | n8n | Zapier | Make |
| --- | --- | --- | --- |
| Mô hình | **Fair-code**: công khai mã nguồn, tự cài được | Dịch vụ trên mạng (SaaS) | Dịch vụ trên mạng (SaaS) |
| Tự cài trên máy chủ riêng | **Có** | Không | Không |
| Cách tính phí bản thuê | Theo **lần chạy cả workflow** | Theo từng task | Theo từng operation |
| Khi tự cài | Phần mềm **không đếm** lần chạy | Không áp dụng | Không áp dụng |
| Viết code | JavaScript, Python | Hạn chế | Hạn chế |
| AI | Node AI Agent (LangChain) | Có, mức cơ bản | Có, mức vừa phải |
| Dễ cho người mới | Trung bình | **Dễ nhất** | Dễ |

> **Ví dụ:** 50 đơn hàng, mỗi đơn qua 10 bước. Cách đếm từng bước: có thể lên tới **khoảng 500 đơn vị**. n8n Cloud xử lý cả 50 đơn trong một lần chạy: **1 execution**.

### Slide 6 · "0 đồng" là phí phần mềm, không phải chi phí vận hành

| Cách dùng | Chi phí | Ghi chú |
| --- | --- | --- |
| n8n Cloud dùng thử | Miễn phí, không cần thẻ | 14 ngày; 1.000 lần chạy |
| n8n Cloud Starter | 20€/tháng, trả theo năm | 2.500 lần chạy mỗi tháng |
| n8n Cloud Pro | 50€/tháng, trả theo năm | 10.000 lần chạy mỗi tháng |
| Self-host bản Community | **0 đồng phí phần mềm** | Vẫn tốn: máy chủ, điện, Internet, cập nhật, sao lưu, bảo mật, **người quản trị** |

> Giá theo trang n8n.io/pricing ngày 23/11/2026, có thể thay đổi. **Cảnh báo:** lịch chạy mỗi phút trên bản dùng thử ăn hết 1.000 lần chạy trong khoảng **17 tiếng**.

### Slide 9 · Cloud hay self-host?

|  | n8n Cloud | Self-host (máy mình hoặc VPS) |
| --- | --- | --- |
| Bắt đầu | Đăng ký là dùng | Phải cài đặt |
| Máy chủ | Hãng lo | **Bạn lo**: cập nhật, sao lưu, bảo mật |
| Nhận tin từ bên ngoài (Buổi 5) | **Có địa chỉ công khai sẵn** | Máy cá nhân: không. Cần VPS có tên miền và HTTPS, hoặc tunnel |
| Chạy 24/7 | Có | **Chỉ khi máy bật** và n8n đang chạy |
| Chi phí | Dùng thử 14 ngày, sau đó theo gói | Phần mềm miễn phí; tốn máy chủ và công quản trị |
| Giới hạn | Số lần chạy theo gói | Không giới hạn số lần chạy |
| Dữ liệu nằm ở | Máy chủ của hãng | Máy hoặc VPS bạn chọn |
| Hợp với | Người mới, nhóm nhỏ | Doanh nghiệp có kỹ thuật, dữ liệu nhạy cảm, khối lượng lớn |

> **Lớp mình:** Buổi 1–4 dùng **bản local** (miễn phí, không hết hạn). Buổi 5–6 dùng **n8n Cloud dùng thử** vì cần nhận tin từ bên ngoài. Cloud giống **thuê nhà có người quản lý**; self-host giống **tự xây nhà**.

### Slide 17 · Ba mắt xích của mọi workflow

```text
 [Trigger]  ───►  [Transform]  ───►  [Action]
  khi nào           biến đổi            làm gì
  chạy?             dữ liệu             (gửi, lưu)

 hôm nay:           Edit Fields        Telegram + Discord
 bấm nút
```

**Một item** viết bằng JSON, giống một dòng bảng tính:

```json
{ "ten": "Lan", "san_pham": "Bình gốm", "gia": 250000 }
```

| Khái niệm | Nhớ một câu |
| --- | --- |
| Item | Dữ liệu là danh sách các dòng. Node nhận 10 item thì **tự chạy 10 lần** |
| `{{ $json.ten }}` | Lấy trường `ten` của item hiện tại, từ **node ngay trước** |
| Fixed | Chữ cố định, gõ gì gửi nấy |
| Expression | Ô có tính toán, đọc được `{{ }}`. Gõ `{{ }}` vào ô Fixed là **lỗi số 1** của người mới |

<!-- /PDF -->

---

## Phụ lục H · Kế hoạch luyện tập trước khi đứng lớp (giảng viên)

### H.1. Ba lượt luyện tập

| Lượt                            | Khi nào           | Làm gì                                                                                                                                                                                                                            | Thời lượng |
| --------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| **1. Đọc thành tiếng**  | Trước 5–7 ngày | Đọc to toàn bộ lời thoại, không slide. Gạch chân chỗ nói vấp, sửa thành giọng của mình. Học thuộc 20 **câu chốt** (H.2)                                                                                  | 90 phút      |
| **2. Chạy lab trên máy** | Trước 3–5 ngày | Làm Lab 01, Lab 02, demo lịch từ canvas trống, **bấm giờ từng bước**, so với bảng nhịp. Làm thêm một lần trên **tài khoản Windows mới** hoặc máy khác để thấy đúng trải nghiệm học viên | 90 phút      |
| **3. Tổng duyệt**         | Trước 1–2 ngày | Chạy đủ 150 phút: slide + n8n + Telegram + Discord, chia sẻ màn hình thật (Zoom/Meet với chính mình hoặc đồng nghiệp đóng vai học viên). Ghi hình để xem lại                                                 | 150 phút     |

**Sau lượt 3, ghi lại:** phút thực tế ở 4 mốc kiểm tra (00:23, 00:55, 01:37, 02:05); chỗ nào trễ nhất; chỗ nào nói dài hơn cần.

### H.2. 20 câu chốt phải thuộc

| Slide | Câu chốt                                                                                                                         |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1     | Cuối buổi hôm nay, mỗi bạn sẽ tự làm được đúng cái mình vừa bấm.                                                  |
| 2     | n8n không phải chatbot, không thay Excel hay phần mềm bán hàng. n8n là đường ống nối những thứ đó lại với nhau. |
| 3     | 12 phút để hiểu n8n là gì, rồi mở máy làm ngay.                                                                          |
| 4     | Zapier và Make cho bạn thuê dây chuyền. n8n cho bạn tự dựng dây chuyền trong nhà mình.                                 |
| 5     | n8n Cloud tính theo một lần chạy cả workflow, không tính từng bước bên trong.                                           |
| 6     | 0 đồng là phí phần mềm. Máy chủ, sao lưu, bảo mật và người quản trị thì vẫn tốn.                                |
| 7     | Dify làm bộ não. n8n làm đường ống. Hai cái ghép được với nhau.                                                      |
| 8     | Cloud là n8n chạy giúp bạn trên mạng. Self-host là bạn tự chạy.                                                          |
| 9     | Cloud giống thuê nhà có người quản lý. Self-host giống tự xây nhà.                                                     |
| 10    | n8n local không phải phần mềm có biểu tượng để bấm. Nó chạy trong PowerShell, giao diện là một trang web.          |
| 11    | Đăng ký Cloud sát Buổi 5, vì bản dùng thử chỉ có 14 ngày.                                                              |
| 12    | Chỉ cần ba chỗ: nơi quản lý workflow, nơi làm workflow, nơi xem lịch sử.                                                |
| 13    | Slide và màn hình khác nhau thì tin màn hình. Học khái niệm, không học thuộc tên nút.                               |
| 14    | Người làm workflow không cần biết token. Quyền được chia theo vai trò.                                                  |
| 15    | Credential là tủ khóa. Workflow chỉ ghi "lấy chìa số 3".                                                                    |
| 16    | Một hình phải nhớ cả khóa.                                                                                                   |
| 17    | Mỗi dòng là một item. Node nhận 10 item thì tự chạy 10 lần.                                                               |
| 18    | Trigger bắn ra 1 item, Edit Fields thêm dữ liệu. Mọi workflow sau chỉ là thêm node.                                        |
| 19    | Token cho biết bot nào gửi. Chat ID cho biết gửi cho ai. `$json` là node ngay trước.                                     |
| 20    | Dữ liệu đi vào, được xử lý ở giữa, rồi đi ra.                                                                         |

### H.3. Tự kiểm tra "đủ sức dạy chưa"

Trả lời được hết các câu sau **không nhìn tài liệu** thì sẵn sàng:

| ☐ | Câu hỏi tự kiểm tra                                                                                               |
| -- | --------------------------------------------------------------------------------------------------------------------- |
| ☐ | Giải thích fair-code trong 20 giây, nói rõ vì sao không phải mã nguồn mở OSI                               |
| ☐ | Giải thích vì sao local không nhận được webhook, dùng ví dụ `localhost`                                  |
| ☐ | Nói đúng giá và giới hạn bản dùng thử Cloud (đã kiểm tra lại tuần này)                                |
| ☐ | Dựng `01_ThongBao` từ canvas trống trong **dưới 8 phút**                                                |
| ☐ | Cố ý gây và sửa được 5 lỗi: Fixed/Expression, `chat not found`, `Unauthorized`, bẫy `$json`, giờ cũ |
| ☐ | Giải thích Execute step và Execute workflow bằng ví dụ giờ cũ                                                 |
| ☐ | Biết vị trí thật trên 2.48.7 của: Credentials, Include Other Input Fields, Publish/Unpublish, mục tải JSON    |
| ☐ | Trả lời được mọi câu trong Phụ lục B                                                                         |
| ☐ | Biết 4 mốc kiểm tra giờ và thứ tự cắt khi trễ                                                                |
| ☐ | Có phương án khi demo hỏng, khi mạng chậm, khi học viên lộ token (Phụ lục C)                              |

### H.4. Luyện riêng những đoạn khó

| Đoạn                          | Vì sao khó                          | Cách luyện                                                              |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------------------------- |
| Slide 5: fair-code              | Dễ nói sai hoặc nói dài          | Đọc to đoạn lời thoại 3 lần, bấm giờ dưới 1 phút              |
| Slide 6: tiêu đề slide sai   | Dễ lúng túng                       | Tập câu mở: "Tiêu đề slide này bị nhầm, nội dung đúng là..." |
| Slide 10: demo Ctrl + C         | Mất giờ chờ khởi động lại      | Tập với n8n dự phòng ở cửa sổ thứ hai                             |
| Slide 12–15: tour giao diện   | Dễ đi nhanh hơn lớp               | Tập nói tên → đếm thầm 15 giây → mới chỉ trên màn hình      |
| Lab 02 bước A: token          | Dễ lộ token khi chia sẻ màn hình | Tập với bot dự phòng; kiểm tra bản ghi hình xem có lộ không     |
| Lab 02 bước E: bẫy `$json` | Phải cố ý làm sai trước lớp    | Tập thao tác nối sai → chạy → mở INPUT → xóa, dưới 90 giây    |
| Demo lịch                      | Quên tắt, spam điện thoại        | Tập thứ tự: Publish → xem → Unpublish ngay                           |

### H.5. Những câu nói nên tránh

| Tránh nói                           | Nói thay bằng                                                     |
| ------------------------------------- | ------------------------------------------------------------------- |
| "n8n là mã nguồn mở"              | "n8n công khai mã nguồn theo mô hình fair-code"                |
| "Tự cài là miễn phí hoàn toàn" | "Phần mềm miễn phí, vận hành vẫn tốn"                       |
| "Bảo mật tuyệt đối"              | "Bạn kiểm soát được dữ liệu nằm ở đâu"                  |
| "n8n có 400+ tích hợp"             | "n8n có hàng trăm tích hợp"                                    |
| "Cloud sẵn sàng dưới 2 phút"     | "Đăng ký Cloud khá nhanh"                                       |
| "Zapier kém hơn"                    | "Zapier phù hợp cho quy trình ngắn, dễ nhất cho người mới" |
| "Cái này dễ mà"                   | "Bước này nhiều người kẹt, mình làm chậm lại"            |

---

## Phụ lục I · Những điều chưa kiểm chứng (xác nhận trước khi dạy)

| ☐ | Điều cần xác nhận                                                                               | Cách xác nhận                                   | Dùng ở                  |
| -- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------- |
| ☐ | Các màn hình đăng ký n8n Cloud; vị trí hiển thị số ngày và số lần chạy còn lại     | Tự đăng ký dùng thử, chụp ảnh từng bước | Slide 11                  |
| ☐ | Giá và giới hạn các gói Cloud (số liệu kiểm tra ngày 23/11/2026)                           | Mở n8n.io/pricing                                 | Slide 6, Phụ lục B, G   |
| ☐ | Đơn vị tính phí hiện tại của Zapier và Make                                                 | Mở trang giá của họ                            | Slide 5                   |
| ☐ | Nhãn có số (ví dụ `2`) cạnh chữ Personal trên dòng workflow nghĩa là gì | Rê chuột lên nhãn | Slide 12–15 (A6) |
| ☐ | Lần bấm tay có bị tính vào Prod. executions không; cách khai báo Time saved | Chạy tay rồi xem Overview | Slide 12–15 (A4) |
| ☐ | Tab Variables có bị khóa trên bản Community không | Bấm tab Variables | Slide 12–15 (A5) |
| ☐ | Các lựa chọn trong mũi tên ▾ của Create workflow, dấu + ở thanh bên, menu `...` cuối dòng workflow | Bấm thử từng chỗ | Slide 12–15 (A2, A3, A6) |
| ☐ | Tên ba nút dưới của cột công cụ phải canvas, nút thứ tư góc trái dưới, mũi tên ▾ cạnh Publish; cách kéo canvas | Rê chuột, bấm thử | Slide 12–15 (B3) |
| ☐ | Các mục trong Settings của bản local                                                             | Mở Settings                                       | Slide 12–15 (C1) |
| ☐ | Vị trí công tắc Include Other Input Fields (Options/Add option)                                  | Mở node Edit Fields                               | Lab 01 bước G           |
| ☐ | Tên action Discord ("Send a Message")                                                               | Thêm node Discord                                 | Lab 02 bước E           |
| ☐ | Tên tùy chọn tắt chữ ký "sent automatically with n8n" của Telegram                            | Xem Additional Fields của node                    | Lab 02 bước C           |
| ☐ | Tên nút tắt Publish (Unpublish hay công tắc)                                                    | Publish rồi tắt                                  | Demo lịch                |
| ☐ | Tên mục tải JSON trong menu `...` (Download hay Export)                                         | Mở menu                                           | Demo lịch, Phụ lục E   |
| ☐ | Lịch có dùng múi giờ đặt ở Settings của workflow                                            | Đặt lịch giờ cụ thể, xem giờ chạy          | Demo lịch, bài về nhà |
| ☐ | Khi dán chuỗi `{{ ... }}` vào ô Fixed, n8n có tự chuyển sang Expression không              | Thử gõ và thử dán                             | Lab 01 bước D           |
| ☐ | Khóa mã hóa credential nằm ở file `config` trong `.n8n`                                     | Tài liệu chính thức n8n                        | Slide 12–15 (C2) |
| ☐ | Lệnh `n8n user-management:reset` chạy được trên 2.48.7 và giữ nguyên workflow, credential | Sao lưu `.n8n`, chạy thử lệnh                | Phụ lục F               |
| ☐ | Quy trình cài trên máy Windows sạch theo PDF cài đặt                                         | Làm trên một máy mới                          | Slide 10                  |
| ☐ | Toàn bộ mốc thời gian                                                                            | Tổng duyệt bấm giờ (Phụ lục H)               | Cả buổi                 |

---

*Hết tài liệu. Bản gọn để mở khi đứng lớp: `n8n_B1_KichBan_Note.md`.*
