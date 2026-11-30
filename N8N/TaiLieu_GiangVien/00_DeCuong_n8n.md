# Đề cương chi tiết khóa n8n Mastery (6 buổi)

> **Đơn vị:** MCI Academy · **Nối tiếp:** khóa AI Agent trên Dify (5 buổi)
> **Thời lượng:** 6 buổi × 2,5 giờ (150 phút, gồm 10 phút giải lao) = 15 giờ
> **Nền tảng dạy:** **n8n Cloud** xuyên suốt (local `npx n8n` chỉ để minh họa)
> **Case xuyên suốt:** Mộc An Spa (dữ liệu giả), dùng chung với khóa Dify
> **Tài liệu đi kèm:** `n8n_CamNang_GiangVien.md` (lý thuyết, đáp án) · `n8n_B1_GiaoAn.md` … `n8n_B6_GiaoAn.md` (kịch bản) · 6 file slide PDF

---

## 1. Mục tiêu khóa học

Sau 6 buổi, học viên:

1. **Hiểu** n8n khác gì Zapier/Make/Dify, và biết **khi nào dùng cái nào**.
2. **Dựng** được workflow thật: nhận dữ liệu → xử lý → rẽ nhánh → hành động.
3. **Nối** được Google Sheets, Gmail, Telegram, Discord và **AI (LLM)**.
4. **Nhận** tin theo thời gian thực bằng **Webhook**, nối **chatbot Dify** vào kênh nhắn tin.
5. **Vận hành** workflow không chết âm thầm: Retry, Error Workflow, lịch chạy, bàn giao.

**Một câu tóm cả khóa:** khóa Dify dạy làm **bộ não**; khóa n8n dạy làm **đường ống và cửa ngõ**, rồi giữ cho nó **chạy 24/7**.

## 2. Đối tượng và điều kiện

| Mục | Nội dung |
|---|---|
| Đối tượng | Người đi làm, đã học khóa Dify hoặc quan tâm tự động hóa; **không cần biết lập trình** |
| Cần có | Laptop, Chrome, Gmail, Telegram; khuyến khích có Dify chatbot từ khóa trước |
| Không cần | Kiến thức Node.js, Docker (chỉ giới thiệu) |

## 3. Lộ trình 6 buổi

| Buổi | Chủ đề | Câu hỏi trả lời | Học viên làm được | Lab chính |
|---|---|---|---|---|
| **1** | Nền tảng, cài đặt, workspace | n8n là gì, bắt đầu thế nào? | Chạy workflow đầu tiên, gửi tin Telegram/Discord | Hello World; thông báo ra ngoài |
| **2** | Data mapping, CRUD, Google Sheets | Dữ liệu đi từ A sang B thế nào? | Form → lưu Google Sheets (chống trùng) → Telegram + email xác nhận | Luồng xử lý biểu mẫu khách hàng |
| **3** | Array/JSON, IF/Switch, Code, Loop | Xử lý hàng loạt và rẽ nhánh ra sao? | Phân loại 50 đơn hàng, tính hoa hồng, báo đúng người | Luồng 50 đơn hàng |
| **4** | Tích hợp LLM | Đưa AI vào luồng thế nào? | Phân tích email phàn nàn, đầu ra JSON, cảnh báo khẩn | Hệ thống phân loại khiếu nại |
| **5** | Webhook, AI Agent, đa kênh | Nhận tin thời gian thực, trả lời 24/7? | Webhook → lọc → gọi Dify → trả lời khách | Chatbot Fanpage/Telegram |
| **6** | Xử lý lỗi, lịch chạy, bàn giao | Làm sao luồng không chết âm thầm? | Retry + Error Workflow + Cron đăng bài | Đăng bài tự động có báo lỗi |

## 4. Đề cương chi tiết từng buổi

### Buổi 1. Nhập môn n8n: nền tảng, cài đặt, workflow đầu tiên

| Phần | Nội dung | Phút |
|---|---|---|
| 1 | Giới thiệu khóa, liên hệ khóa Dify, bảng ánh xạ Dify ↔ n8n | 15 |
| 2 | Tổng quan: vì sao n8n; so sánh Zapier/Make/n8n; 4 trụ cột | 20 |
| 3 | Cài đặt: Cloud vs Self-host; đăng ký Cloud; demo `npx n8n` | 20 |
| 4 | Workspace: 3 vùng giao diện, phân quyền, **Credentials** | 20 |
| ☕ | Giải lao | 10 |
| 5 | Cấu trúc workflow: Trigger → Transform → Action; item và JSON | 15 |
| 6 | **Lab 01** Hello World | 20 |
| 7 | **Lab 02** Telegram Bot + Discord Webhook | 20 |
| 8 | Tổng kết, giao bài về nhà | 10 |

**Bài về nhà:** môi trường cá nhân + bot gửi lời chào hằng ngày.

### Buổi 2. Tự động hóa luồng dữ liệu đồng bộ

| Phần | Nội dung | Phút |
|---|---|---|
| 1 | Chữa bài B1, mở bài | 10 |
| 2 | Data mapping và node Edit Fields | 25 |
| 3 | CRUD; so sánh Google Sheets với Airtable (chỉ giới thiệu, lớp dùng Sheets) | 20 |
| 4 | Kết nối Google (OAuth2) bằng client chung của lớp; học viên tự làm | 20 |
| ☕ | Giải lao | 10 |
| 5 | **Lab** Form → Edit Fields → Google Sheets (Append or update) + Telegram + Gmail | 50 |
| 6 | Ba lỗi phổ biến, tổng kết | 15 |

**Bài về nhà:** luồng nhận phản hồi Google Form, ghi sang Google Sheets, gửi thư cảm ơn. (Từ 30/11/2026 khóa **không dùng Airtable**: tốn phí, ít người dùng ở Việt Nam.)

### Buổi 3. Xử lý dữ liệu thực chiến và rẽ nhánh thông minh

| Phần | Nội dung | Phút |
|---|---|---|
| 1 | Chữa bài B2, mở bài | 10 |
| 2 | Item, mảng, JSON lồng; Split Out, Aggregate, Summarize | 25 |
| 3 | IF và Switch | 20 |
| 4 | Code node (JavaScript) + số neo | 30 |
| ☕ | Giải lao | 10 |
| 5 | Loop Over Items: khi nào cần | 10 |
| 6 | **Lab** 50 đơn hàng: Sheets → Code → Switch → Telegram/Discord | 35 |
| 7 | Ba lỗi, tổng kết | 10 |

**Bài về nhà:** hoàn thiện luồng 50 đơn hàng.

### Buổi 4. Tích hợp LLM vào quy trình tự động hóa

| Phần | Nội dung | Phút |
|---|---|---|
| 1 | Chữa bài B3, mở bài | 10 |
| 2 | HTTP Request vs AI node; 3 mắt xích AI Agent | 20 |
| 3 | Khóa API, credential, chọn model, prompt template | 20 |
| 4 | Tiền xử lý văn bản; ép đầu ra JSON | 25 |
| ☕ | Giải lao | 10 |
| 5 | Rate limit, timeout, retry | 10 |
| 6 | **Lab** phân tích email phàn nàn | 45 |
| 7 | Tổng kết | 10 |

**Bài về nhà:** luồng khiếu nại hoàn chỉnh.

### Buổi 5. Webhook và AI Agent đa kênh vận hành 24/7

| Phần | Nội dung | Phút |
|---|---|---|
| 1 | Chữa bài B4, "một bộ não nhiều cửa" | 10 |
| 2 | Polling vs Webhook; Test vs Production URL; 3 lớp phòng vệ | 20 |
| 3 | **Lab A** Webhook bằng curl/Postman; lọc dữ liệu | 20 |
| 4 | Gọi AI Agent: n8n AI Agent vs gọi **Dify API**; sessionId ↔ conversation_id | 25 |
| ☕ | Giải lao | 10 |
| 5 | Đặc điểm Zalo OA, Messenger, Slack | 15 |
| 6 | **Lab B** Chatbot kênh nhắn tin (Messenger demo / Telegram làm chung) | 40 |
| 7 | Ba lỗi nghiêm trọng, tổng kết | 10 |

**Bài về nhà:** Webhook → AI Agent → trả lời (Zalo/Messenger hoặc Telegram).

### Buổi 6. Tối ưu vận hành và xử lý lỗi

| Phần | Nội dung | Phút |
|---|---|---|
| 1 | Chữa bài B5, mở bài | 10 |
| 2 | Vì sao cần xử lý lỗi; Retry On Fail; On Error; idempotent | 25 |
| 3 | Error Workflow và Error Trigger | 20 |
| 4 | Schedule/Cron, múi giờ, Active | 15 |
| ☕ | Giải lao | 10 |
| 5 | **Lab** Cron đăng bài + giả lập lỗi + báo Telegram | 45 |
| 6 | Quy tắc bàn giao, checklist, chấm dự án cuối khóa | 15 |
| 7 | Tổng kết khóa, con đường tiếp theo | 10 |

**Bài cuối khóa:** Cron đăng bài + Retry + Error Trigger → Telegram.

## 5. Bảng liên hệ với khóa AI Agent (Dify)

| Khóa Dify | Khóa n8n | Sợi dây nối |
|---|---|---|
| B1 Persona, chatbot | B4 System message | Cùng kỹ năng viết Persona/prompt |
| B2 RAG | B5 gọi chatbot Dify | n8n **dùng lại** bộ não đã có RAG |
| B3 Quy trình, rẽ nhánh, tự kiểm tra | B3 IF/Switch, Code | Cùng tư duy: Kích hoạt → Nhận → Xử lý → Kiểm tra → Đầu ra |
| B3 Soạn bài Fanpage qua Telegram | B6 Cron đăng bài | Dify soạn, người duyệt, n8n đăng |
| B4 Ô Mã, **số neo** | B3 Code node | Cùng kỹ thuật kiểm số |
| B4 API, 401/404/429 | B4–B5 HTTP, rate limit | Kiến thức API dùng lại 100% |
| B4 Báo cáo tự động theo lịch | B6 Schedule + Retry + Error | Thêm lớp chống chết âm thầm |
| B4 Telegram + `conversation_id` | B5 Webhook + Dify API | n8n là "người đưa thư" |
| B4–B5 Guardrails, Human-in-the-loop | B4, B6 | Rào thật nằm ở quyền và hệ thống |
| Phụ lục: Zalo OA/Fanpage cần công cụ trung gian | B5 | **Thực hiện lời hứa** của khóa Dify |

Bảng ánh xạ **khái niệm** (Bắt đầu ↔ Trigger, Mã ↔ Code, NẾU ↔ IF, Biến ENV ↔ Credentials, Xuất bản ↔ Active, Nhật ký ↔ Executions…) nằm ở mục B.2 của cẩm nang.

## 6. Đánh giá

| Thành phần | Tỷ trọng | Cách chấm |
|---|---|---|
| Chuyên cần + làm lab trên lớp | 30% | Điểm danh, workflow chạy được |
| Bài về nhà B1–B5 | 40% | Mỗi bài 8 điểm: chạy đúng, tên node rõ, không lộ khóa |
| **Dự án cuối khóa** (B6) | 30% | Thang 10 điểm ở mục D6.8 của cẩm nang |

## 7. Chuẩn bị chung của giảng viên

- Tài khoản: n8n Cloud, Telegram + BotFather, Discord, Google (riêng cho khóa), Google AI Studio (Gemini), Dify Cloud + chatbot đã xuất bản, Meta Developer (demo).
- Học viên đăng ký n8n Cloud **sát Buổi 1** (bản thử có thời hạn và giới hạn lần chạy).
- Làm **thử toàn bộ lab** trước (kế hoạch 7 ngày ở mục C của cẩm nang).
- Mỗi buổi in/gửi: phiếu lab + bộ dữ liệu giả + đáp án (chỉ giảng viên).

## 8. Rủi ro lớn và phương án

| Rủi ro | Phương án |
|---|---|
| Cloud hết hạn dùng thử giữa khóa | Mục D1.4: tạo lại, chuyển local, export/import JSON |
| OAuth Google làm hỏng buổi 2 | Chuẩn bị trước, Test users, làm mẫu trên máy giảng viên |
| Không có Fanpage/OA để làm B5 | Telegram Trigger/curl làm chung; Messenger/Zalo giảng viên demo |
| Slide lệch thực tế (Item Lists, backoff, Google Form…) | Mục H của cẩm nang: bảng chỉnh khi giảng |
| Giao diện n8n đổi | Dạy theo màn hình thật; nói rõ "slide ghi X, màn hình ghi Y" |
