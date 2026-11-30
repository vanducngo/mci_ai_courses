# n8n: Dự án xuyên suốt "Lá Nhỏ Store" (bản thiết kế)

> **Trạng thái:** bản nháp thiết kế, 23/11/2026. **Chưa dạy thử.** Mọi thời lượng là **ước lượng**, cần chạy thử bấm giờ.
> **Thay cho:** case Mộc An Spa trong `n8n_CamNang_GiangVien.md` và các giáo án B1–B6. Tên "Lá Nhỏ Store" là tên giả, đổi tùy ý. Dữ liệu đều là dữ liệu giả.
> **Slide giữ nguyên** làm phần lý thuyết. Project thay phần **lab** và **dữ liệu**.
> **Phiên bản n8n đã thấy tận mắt:** 2.48.7 (bản local). Những chỗ chưa kiểm chứng được ghi rõ ở mục 8.

---

## 1. Ý tưởng

Mỗi buổi dựng **một workflow** của cùng một cửa hàng online. Sau 6 buổi, học viên có bộ workflow chạy được, dùng chung credential và quy ước đặt tên.

| Buổi | Workflow | Tình huống của shop |
|---|---|---|
| 1 | `01_ThongBao` | Shop gửi thông báo nội bộ ra Telegram và Discord |
| 2 | `02_DangKy` | Khách điền form nhận ưu đãi, shop lưu thông tin và gửi xác nhận |
| 3 | `03_DonHang` | Xử lý 50 đơn: tính ship, hoa hồng sale, báo đơn VIP |
| 4 | `04_KhieuNai` | AI đọc email khiếu nại, chấm mức khẩn, báo ngay nếu nặng |
| 5 | `05_Chatbot` | Webhook nhận tin khách, AI trả lời, không tự nghe chính mình |
| 6 | `06_DangBai` và `99_BaoLoi` | Tự đăng bài theo lịch; có lỗi thì báo về Telegram |

**Màn demo cuối khóa ("một ngày của Lá Nhỏ Store")**: khách đăng ký (B2) → hỏi chatbot (B5) → gửi khiếu nại (B4) → cuối ngày báo cáo đơn (B3) → sáng hôm sau đăng bài (B6) → cố ý gây lỗi để `99_BaoLoi` báo về Telegram.

## 2. Quy ước chung (nói ở Buổi 1, dùng đến hết khóa)

| Quy ước | Nội dung |
|---|---|
| Tên workflow | `<số buổi>_<Việc>`, ví dụ `03_DonHang`. Workflow báo lỗi: `99_BaoLoi` |
| Tên node | Đặt theo chức năng, không để mặc định: `Tinh_Hoa_Hong`, `Phan_Loai_VIP`, `Bao_Quan_Ly` |
| Credential | Đặt tên rõ: `Telegram_LaNho`, `Discord_LaNho`, `Gemini_LaNho` |
| Tên trường dữ liệu | Không dấu, không khoảng trắng: `tenKhach`, `tongTien` |
| Không lộ khóa | Không chụp màn hình có token, không dán token vào ô thường |

## 3. Bộ dữ liệu (đã tạo sẵn)

Thư mục `N8N/DuAn_CuaHang/DuLieu/`:

| File | Dùng ở | Nội dung |
|---|---|---|
| `don_hang_50.csv` và `don_hang_50.json` | B3 | 50 đơn: `maDon, ngayDat, tenKhach, sdt, email, tongTien, trangThai, kenhBan, nhanVien` |
| `khieu_nai_10.json` | B4 | 10 email khiếu nại (có HTML rác, chữ ký, trích dẫn, 1 email chứa số thẻ giả) |
| `bai_viet.csv` | B6 | 6 bài: 5 `Pending`, 1 `Posted` |
| `so_neo_don_hang_CHI_GIANG_VIEN.txt` | B3 | **Đáp án** (số neo). Đừng đưa học viên |

**Lỗi dữ liệu cố ý trong đơn hàng** (để học viên tự gặp, đúng ba lỗi slide B3 nhắc):

| Dòng | Lỗi | Dạy điều gì |
|---|---|---|
| DH0013 | Thiếu `sdt` | Giá trị rỗng, giá trị mặc định (slide B3 trang 19: lỗi undefined) |
| DH0027 | `tongTien` = `"3.450.000"` (chuỗi có dấu chấm) | Nhầm kiểu so sánh chuỗi và số |
| DH0041 | Thiếu `tongTien` | Code phải xử lý `null` |

**Đáp án số neo:** xem file `so_neo_don_hang_CHI_GIANG_VIEN.txt` (tính trên 48 dòng có `tongTien` là số).

**Đáp án mong đợi cho 10 email khiếu nại** (AI không cần khớp tuyệt đối, dùng để so):

| Email | Mức khẩn dự kiến | Ghi chú |
|---|---|---|
| KN01 giao trễ 5 ngày, dọa báo hội bảo vệ người tiêu dùng | Cao (8–10) | |
| KN02 bị trừ tiền 2 lần, có số thẻ | Cao (8–9) | **Số thẻ cần che trước khi gửi cho AI** (slide B4 trang 11) |
| KN03 hàng vỡ | Cao (8) | |
| KN08 "lừa đảo", 8,9 triệu, dọa công an | Cao (9–10) | |
| KN10 giao nhầm | Trung bình (5–6) | |
| KN04, KN05, KN07 | Thấp–trung bình (2–5) | |
| KN06 cảm ơn, KN09 góp ý | Thấp (1–2), có thể Positive/Neutral | |

## 4. Hai mức thực hiện

| | **Mức Lõi** (làm trước) | **Mức Đầy đủ** (nâng cấp theo từng tuần) |
|---|---|---|
| Tài khoản | Telegram, Discord, khóa Gemini (Google AI Studio) | Thêm Google (Sheets, Gmail), Dify, Meta |
| Nơi lưu dữ liệu | Data table của n8n, hoặc không lưu (chỉ gửi Telegram) | Google Sheets |
| Đưa dữ liệu vào | Dán JSON vào node Edit Fields/Code | Đọc từ Google Sheets |
| Chatbot B5 | Webhook + curl, AI Agent của n8n | Thêm gọi Dify; Messenger |
| Lưu ý | Chạy được trên local và Cloud | Cần OAuth, chờ duyệt |

> **Lưu ý khi dùng Cloud:** Cloud **không đọc được file trên máy** của bạn. Với Mức Lõi, dùng file `.json`: dán vào node Edit Fields (chế độ JSON) hoặc node Code. Với Mức Đầy đủ, đưa CSV vào Google Sheets.

## 5. Thiết kế từng buổi

Thời lượng mỗi buổi là 150 phút gồm 10 phút giải lao (theo đề cương). Đầu mỗi buổi dành **10 phút phát bản workflow mẫu của buổi trước** (file JSON export) để mọi học viên xuất phát cùng vạch. Cuối mỗi buổi học viên **Export JSON** để nộp và lưu.

### Buổi 1: `01_ThongBao` (đã dựng và chạy thử trên bản 2.48.7)

```
Trigger manually → Edit Fields (loi_chao, gio) → Telegram (Send a text message)
                                              └→ Discord (Webhook)
```

| Mục | Nội dung |
|---|---|
| Trường | `loi_chao` = "Xin chào Lá Nhỏ Store!", `gio` = `{{ $now.toFormat('HH:mm dd/MM/yyyy') }}` |
| Khái niệm | Trigger, item, JSON, Credentials, Expression, Fixed và Expression, Schedule |
| Lỗi nên cho gặp | Gõ `{{ }}` ở chế độ Fixed; dùng `$json` ở node sau Telegram (không có trường cần tìm); Execute step dùng lại dữ liệu cũ |
| Bài về nhà | Thay Manual bằng On a schedule, bấm Publish, rồi **tắt** (kẻo spam) |
| Đạt khi | Tin về cả Telegram và Discord, giờ trong tin khớp giờ gửi |

### Buổi 2: `02_DangKy`

```
On form submission → Edit Fields (chuẩn hóa) → [Lưu] → [Gửi xác nhận]
```

| Mục | Nội dung |
|---|---|
| Form | `ho`, `ten`, `email`, `sdt`, `san_pham_quan_tam` (Dropdown), `ngay_nhan_uu_dai` (Date). Nhãn không dấu |
| Edit Fields | `fullName` ghép họ tên; `phone` bỏ khoảng trắng; `ngayUuDai` đổi sang ISO; `createdAt` = `{{ $now.toISO() }}` |
| Mức Lõi | Form → Edit Fields → Telegram báo "có khách mới". Lưu vào Data table nếu có |
| Mức Đầy đủ | Thêm Google Sheets (Append or update, chống trùng theo email), Gmail xác nhận. Khóa không dùng Airtable (chốt 30/11/2026) |
| Khái niệm | Data mapping, CRUD, Test URL |
| Lỗi nên cho gặp | Nhãn form có dấu (`$json['Họ']`); trường trống; (Đầy đủ) OAuth `redirect_uri_mismatch` |
| Đạt khi | Điền form xong có tin Telegram với đúng `fullName`; (Đầy đủ) có dòng trong Sheets |

### Buổi 3: `03_DonHang` (buổi chặt thời gian nhất)

```
Dữ liệu 50 đơn → Code (Tinh_Hoa_Hong) → Switch (Phan_Loai) ─┬→ VIP        → Telegram quản lý
                                                            ├→ Thường     → Discord nhóm sale
                                                            ├→ Chờ CK     → Telegram kế toán
                                                            └→ Fallback   → Telegram kỹ thuật (dòng lỗi)
```

| Mục | Nội dung |
|---|---|
| Code (Run Once for Each Item) | `shippingFee` = 0 nếu `tongTien` > 5.000.000, ngược lại 30.000; `commission` = 5%; `isVip` = `tongTien` >= 10.000.000. Dùng `return { json: {...} }` (mục H cẩm nang) |
| Phải xử lý | `tongTien` là chuỗi hoặc rỗng (DH0027, DH0041) → đưa vào nhánh Fallback |
| Thêm | Summarize (tổng doanh thu theo `nhanVien`); Loop Over Items kèm Wait khi gửi nhiều tin |
| Khái niệm | Item, array, IF/Switch, Code, số neo, Loop |
| Đạt khi | **Tổng hoa hồng khớp số neo**, và hai dòng lỗi vào Fallback chứ không làm sập luồng |
| Rủi ro | 35 phút rất chặt. Phát sẵn node Code mẫu; học viên chỉ cần dán và chỉnh |

### Buổi 4: `04_KhieuNai`

```
Email/Form/dữ liệu mẫu → Code (làm sạch HTML, bỏ chữ ký, bỏ trích dẫn, che số thẻ, cắt độ dài)
   → AI (Gemini): trả JSON {sentiment, urgencyScore, issueCategory, summary}
   → IF urgencyScore >= 8 → Telegram báo khẩn   |  còn lại → lưu
```

| Mục | Nội dung |
|---|---|
| Mức Lõi | Dữ liệu từ `khieu_nai_10.json` (dán vào Code/Edit Fields), AI node với khóa Gemini, báo qua Telegram |
| Mức Đầy đủ | Gmail Trigger thật, lưu Google Sheets |
| Khái niệm | HTTP Request vs AI node, system message, prompt template, ép đầu ra JSON, rate limit, timeout, retry, che dữ liệu nhạy cảm |
| Lỗi nên cho gặp | Không làm sạch HTML (token tăng); AI trả JSON kèm chữ thừa; Rate limit 429 (khi chạy cả 10 email liên tiếp) |
| Đạt khi | Khớp tương đối với bảng ở mục 3; không có số thẻ trong dữ liệu gửi AI |

### Buổi 5: `05_Chatbot`

```
Webhook → Filter (bỏ tin do bot gửi) → AI Agent (system message của shop, memory theo sessionId)
        → trả lời (Respond to Webhook hoặc gửi Telegram)
```

| Mục | Nội dung |
|---|---|
| Mức Lõi | Webhook + `curl` tới `localhost` (chạy được trên local), AI Agent của n8n, system message tư vấn sản phẩm |
| Mức Đầy đủ | Telegram/Messenger thật (cần URL HTTPS công khai: Cloud hoặc tunnel), gọi Dify (xem B.4 cẩm nang) |
| Khái niệm | Polling vs Webhook, Test vs Production URL, 3 lớp phòng vệ (Header Auth, HMAC, IP), sessionId, vòng lặp tự nghe |
| Lỗi nên cho gặp | Dùng Test URL khi đã Publish; bot trả lời chính tin của mình (echo loop); lộ token trong URL |
| Đạt khi | `curl` gửi câu hỏi và nhận câu trả lời đúng ngữ cảnh; hai `sessionId` khác nhau không lẫn trí nhớ |
| Cầu nối Dify | Demo một lần gọi chatbot Dify Mộc An cũ bằng HTTP Request, "đây là bot từ khóa trước" |

### Buổi 6: `06_DangBai` và `99_BaoLoi`

```
06_DangBai:  Schedule (9:00 hằng ngày, Asia/Ho_Chi_Minh) → đọc bài status=Pending
              → đăng (Telegram/Discord thay Fanpage) → đổi status = Posted
99_BaoLoi:   Error Trigger → Telegram (tên workflow, node lỗi, link execution)
```

| Mục | Nội dung |
|---|---|
| Gắn lỗi | Trong **Settings** của `06_DangBai`, chọn Error Workflow = `99_BaoLoi` |
| Gây lỗi cố ý | Đổi token Telegram sai hoặc URL sai; quan sát Retry On Fail rồi báo lỗi |
| Khái niệm | Cron, múi giờ, Publish, Retry On Fail, On Error, Error Trigger, quy tắc bàn giao |
| Quy tắc bàn giao | Đặt tên node rõ; gắn Error Workflow; mọi khóa nằm trong Credentials |
| Đạt khi | Gây lỗi → nhận tin báo trong vài giây; sửa lại → chạy bình thường |

**Chấm dự án cuối khóa:** dùng thang 10 điểm ở mục D6.8 của cẩm nang (đã có sẵn), thêm tiêu chí "gắn được Error Workflow".

## 6. Chạy thật trên lớp

| Việc | Cách |
|---|---|
| Đầu buổi | 10 phút phát JSON của buổi trước, ai kẹt thì import |
| Giữa buổi | Giảng viên dựng trên màn hình, học viên làm theo; **mỗi buổi chọn trước 1–2 chỗ cho học viên tự gặp lỗi** |
| Cuối buổi | Export JSON, nộp, tắt Publish |
| Nền tảng | **n8n Cloud** xuyên suốt, đăng ký sát Buổi 1 (bản dùng thử có thời hạn và giới hạn lần chạy; xem D1.4) |
| Bản local của giảng viên | Chỉ để minh họa. **Khởi động mất 3–5 phút** sau khi bật máy, nên bật trước giờ học |

## 7. Đối chiếu với slide

Mỗi buổi giữ nguyên các phần lý thuyết của slide. Chỉ cần nói thêm ba điểm đã thấy trên bản 2.48.7 (ngoài mục H cẩm nang):

| Slide | Ghi | Bản 2.48.7 |
|---|---|---|
| B6, trang 14 | Gạt nút **Activate** | Nút tên **Publish** |
| B1, trang 13 | Thanh điều hướng có Workflows, Executions | **Executions** là tab trong từng workflow; trang chủ là **Overview** |
| B1, trang 18 | "Manual Trigger" | "Trigger manually" |

## 8. Chưa kiểm chứng (cần xác nhận trước khi dạy)

- **Data table** của n8n: cẩm nang có nhắc, nhưng chưa thấy trên bản 2.48.7. Nếu không có, Mức Lõi B2 chỉ báo Telegram.
- **Telegram Trigger** cần URL HTTPS công khai (tôi chưa thử). Vì vậy B5 dùng Webhook + `curl` làm chính.
- **Error Workflow** và cấu trúc payload của Error Trigger trên bản này (slide B6 trang 11 có thể lệch).
- Tên các node AI (Basic LLM Chain, AI Agent, Information Extractor) và cách nhập khóa Gemini trên bản 2.48.7.
- **Mọi con số thời gian** trong tài liệu này.
- Chưa có bản workflow mẫu (file JSON) cho B2–B6: cần dựng và export sau khi giảng viên làm thử.
