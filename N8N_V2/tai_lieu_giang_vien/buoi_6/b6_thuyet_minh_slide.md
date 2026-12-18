# Buổi 6 V2: kịch bản giảng theo slide HTML

Đi kèm `b6_slide.html` (cùng thư mục), 29 slide. Đang chiếu slide, bấm phím **N** để mở lời giảng ở cửa sổ riêng. Mỗi mục ứng với một slide; các gạch đầu dòng theo thứ tự các lần bấm ▶. Gõ `#số` sau tên file để mở thẳng slide, ví dụ `b6_slide.html#21`. Sửa file này xong chạy `b6_slide_files/tao_thuyet_minh.py`.

- Giọng nói với lớp: "mình" và "các bạn".
- Mỗi node có một **animation lặp**: các ô nhỏ là item. Hiện thẻ xong cứ để chạy hai ba vòng, vừa chỉ vừa nói, đừng đọc chữ.
- ⚠ là điểm chưa kiểm hoặc dễ sai, xem lại trước giờ dạy.
- Phần "Kiến thức Buổi 6" theo đề cương cũ: Retry, On Error, Error Workflow, Schedule, bàn giao. **Chưa chạy thử trên n8n Cloud** các bước ở slide 19–24.

| Phần | Slide | Mốc | Ước lượng |
|---|---|---|---|
| Mở đầu | 1–2 | 00:00 | 5 phút |
| Phần 1: Nhìn lại các node | 3–11 | 00:05 | 45 phút |
| Phần 2: Chưa học tới | 12–16 | 00:50 | 20 phút |
| Giải lao | 16–16 | 01:10 | 10 phút |
| Phần 3: Kiến thức Buổi 6 | 17–25 | 01:20 | 35 phút |
| Tổng kết khóa | 26–26 | 01:55 | 5 phút |
| Phần 4: Hỏi đáp | 27–29 | 02:00 | 30 phút |

---

## Mở đầu

### Slide 1: Bìa
- Buổi cuối. Hôm nay không học thêm node nặng. Mình làm ba việc: nhìn lại cả bộ node đã học, chỉ ra phần nâng cao còn chưa học tới, rồi học cách giữ flow chạy bền.
- ▶ Bốn ô bên phải là bốn phần. Phần cuối **30 phút hỏi đáp**, mình để dành thời gian thật.

### Slide 2: Bảng giờ
- Đi lần lượt từng dòng. Nhấn: phần 1 là phần dài nhất (45 phút) vì mỗi node có animation.
- Giải lao ở 01:10, hỏi đáp bắt đầu 02:00 đúng giờ. Phần nào chậm thì bớt ở Phần 2, không bớt hỏi đáp.

---

## Phần 1: Nhìn lại các node

### Slide 3: Chia phần 1
- Cách xem animation: ô vuông nhỏ là **item**. Item đi từ trái vào node, node làm việc (viền sáng lên), item đi ra bên phải.
- Hỏi lớp: "Nhắc lại, item là gì?" (một dòng dữ liệu, nhiều trường). Đây là điều quan trọng nhất của cả khóa.

### Slide 4: Bốn nhóm node
- ▶ **Kích hoạt**: khi nào flow chạy. ▶ **Biến đổi**: dữ liệu đổi hình. ▶ **Điều khiển**: đi đường nào, đi lúc nào. ▶ **Hành động và AI**: tác động ra ngoài.
- ▶ Gần 20 node nhưng chỉ 4 việc. Đứng trước node lạ, hỏi: nó thuộc nhóm nào?
- **Chốt:** "Mọi workflow là: nhận, biến đổi, điều khiển, hành động."

### Slide 5: Nhóm Kích hoạt
- ▶ **Form Trigger** (Buổi 2): animation cho thấy ô "Gửi form" đi vào, ra item có tên và số điện thoại. Ngoài đời đây là Google Form hoặc form trên web của bạn.
- ▶ **Webhook** (Buổi 4): "Người gọi" (web hoặc app) gửi POST, Webhook sinh item, node **Respond** trả `200` kèm JSON; ô xanh chạy đường vòng nét đứt phía dưới về lại người gọi. Nhắc: Test URL khác Production URL.
- ▶ **Telegram Trigger**: khách nhắn bot thì flow chạy. Hỏi lớp: "Bên dưới nó thực chất là gì?" (một webhook mà Telegram gọi).
- ▶ Dòng cuối: còn Manual (bấm tay), Chat Trigger, và hôm nay thêm Schedule.

### Slide 6: Nhóm Biến đổi
- ▶ **Edit Fields**: vào ba trường kèm rác, ra hai trường sạch. Nhắc biểu thức `{{ }}`.
- ▶ **Code**: dùng khi node có sẵn không đủ. Số neo của Buổi 4: 3.795 ký tự rút còn 1.526.
- ▶ **Wait**: thanh tiến độ chạy đầy rồi item mới đi tiếp. Gửi hàng loạt thì cần giãn nhịp.

### Slide 7: Nhóm Điều khiển
- ▶ **IF**: đơn 2 triệu đi nhánh true, đơn 90k đi nhánh false.
- ▶ **Switch**: ba item đi ba cổng khác nhau. Nhắc câu đố "7 hay 6 VIP": quy tắc xét từ trên xuống, khớp trước thì đi trước.
- ▶ **Loop Over Items**: chỉ ra vòng quay lại: A, B, C đi từng cái một qua node Gửi tin rồi quay về. Hết vòng ra nhánh Done.

### Slide 8: Tách và gộp
- ▶ **Split Out**: một đơn 3 món thành 3 item.
- ▶ **Aggregate**: ngược lại, ba item gộp thành một chứa danh sách.
- ▶ **Summarize**: ba số 500k, 300k, 200k thành một tổng 1 triệu. So với Aggregate: Aggregate giữ nguyên các phần, Summarize tính ra số.
- Hỏi lớp: "Gửi một báo cáo 10 khách cho sếp thì dùng cái nào?" (Aggregate).

### Slide 9: Nhóm Hành động
- ▶ **Google Sheets**: item rơi vào bảng thành dòng mới. Nhắc Append or Update theo cột khóa để không trùng.
- ▶ **Telegram, Gmail, Discord**: animation chạy lần lượt ba hàng, mỗi hàng một ứng dụng ra một kiểu tin (tin nhắn, thư, kênh chat). Cùng một kiểu, khác credential.
- ▶ **HTTP Request**: cửa ngõ tới mọi API. Gửi GET, API trả JSON về. Ví dụ Gui_Zalo. ⚠ Token Zalo nằm trong URL nên file JSON có token, không chia sẻ.

### Slide 10: Nhóm AI
- ▶ **Basic LLM Chain**: một lượt hỏi đáp, đi qua Gemini rồi ra JSON. Phan_Tich_AI.
- ▶ **AI Agent**: khác ở chỗ nó **tự quyết gọi công cụ** (Tra đơn hàng) và đọc lại trí nhớ hội thoại (Nhớ chat), có thể nhiều lần rồi mới trả lời. Tro_Ly_Shop gọi Tra_Don_Hang, nhớ qua Nho_Hoi_Thoai.
- ▶ **Phụ kiện**: AI Agent có ba ổ cắm: Chat Model, Memory, Tool (đúng như trên canvas). Gemini_Chat và Tra_Don_Hang dùng chung cho hai Agent. Ổ **Output Parser** không có sẵn: chỉ hiện khi bật "Require Specific Output Format" trong Options của node (Chain cũng vậy).
- **Chốt:** Chain là dây chuyền cố định, Agent là nhân viên tự xoay xở.

### Slide 11: Ghép lại
- Đi từng dòng: mỗi buổi một workflow, mỗi buổi thêm node mới. Dòng 5: Buổi 5 không thêm node, mà thêm cách dựng.
- ▶ Dòng 6 (màu cam) là hôm nay.
- **Chốt:** "Học node mới là hiểu đầu vào, việc làm, đầu ra."
- Nếu còn thời gian: hỏi lớp "node nào còn mơ hồ nhất?" và mở lại animation của node đó.

---

## Phần 2: Chưa học tới

### Slide 12: Chia phần 2
- Cho trung thực: các flow trong khóa chạy trên máy và tài khoản của mình. Đưa ra ngoài đời thì mỗi node có thêm một lớp: **khóa cửa, giới hạn, quy mô**.

### Slide 13: Mỗi node còn gì chưa học
- Đi từng hàng (mỗi lần bấm một hàng). Không giảng sâu, mục đích là **bản đồ**: biết chỗ nào còn chưa biết.
- Nhấn hàng Webhook (sang slide 14) và HTTP Request (slide 15).
- Hàng AI: RAG là khóa Dify đã nhắc; n8n có node Vector Store.

### Slide 14: Webhook cần xác thực
- ▶ Animation: người lạ gửi POST không khóa thì bị từ chối ở cửa. App của bạn gửi kèm khóa bí mật thì qua, flow chạy. Webhook của n8n khi không khớp trả lỗi 401/403. ⚠ Chưa thử mã trả về chính xác, nói "bị từ chối".
- ▶ Năm cách khóa. Với lớp: **Header Auth** là đủ cho phần lớn. Cách làm: tạo credential Header Auth (tên header, giá trị khóa), chọn trong ô Authentication của node Webhook; bên gọi gửi đúng header đó.
- ▶ Khóa bí mật không dán vào ảnh hay file chia sẻ.
- ▶ Test URL và Production URL (đã nói Buổi 4).
- Ngoài đời: form web hay hệ thống thanh toán gọi vào webhook của bạn, mà không khóa thì ai biết URL cũng chạy được.
- ⚠ Chữ ký HMAC không có sẵn trong node Webhook, phải kiểm bằng Code. Chỉ nhắc để biết tồn tại.

### Slide 15: HTTP Request nâng cao
- ▶ Animation phân trang: API trả 100 dòng mỗi trang, node gọi liên tục: 100, 200, 300.
- ▶ Bốn điều cần biết. Authentication: dùng credential sẵn của dịch vụ nếu có, nếu không dùng loại chung.
- ▶ Mẹo Import cURL. Nên làm demo 30 giây nếu có mạng: lấy một lệnh curl từ tài liệu, dán vào.

### Slide 16: Những node chưa gặp
- ▶ Hàng 1: Merge, Filter, Remove Duplicates, Sort/Limit. ▶ Hàng 2: Date & Time, Execute Sub-workflow, Stop and Error, Data Table. Nhắc: Stop and Error dùng ở demo hôm nay.
- ▶ Cách tự học node mới: đọc ô, tìm template, hỏi AI (Buổi 5).
- ▶ **Chốt:** cần biết nó tồn tại để biết đi tìm.
- **Giải lao 10 phút sau slide này** (mốc 01:10).

---

## Phần 3: Kiến thức Buổi 6

### Slide 17: Chia phần 3
- Câu hỏi mở: "Flow đang chạy mà một ngày không ai ở đó thì chuyện gì xảy ra?"

### Slide 18: Chết âm thầm
- ▶ Animation bảy ngày: T2, T3 ổn, từ T4 đỏ mà không ai biết. Đến T7 khách mới hỏi.
- ▶ Ba lớp phòng vệ: Retry (lỗi vặt tự khỏi), On Error (chọn cách xử lý), Error Workflow (báo cho người).
- ▶ **Chốt:** "Lỗi không tránh được, lỗi không ai biết thì tránh được."

### Slide 19: Lớp 1, Retry On Fail
- ▶ Animation: lần 1 lỗi, lần 2 lỗi, lần 3 thành công thì item đi tiếp.
- ▶ Ô Retry On Fail. ▶ Max Tries (mặc định 3). ▶ Wait Between Tries (mili giây).
- ▶ Nên bật cho node gọi ra ngoài. Cẩn thận node làm việc không rút lại được: ví dụ Telegram đã gửi tin thật nhưng mạng đứt nên n8n tưởng lỗi, thử lại thì khách nhận hai tin. Nối sang slide 23.
- ▶ Thử lại 3 lần vẫn lỗi thì xuống lớp 2.

### Slide 20: Lớp 2, On Error
- ▶ **Stop Workflow** (mặc định): lỗi ở "Gửi tin" thì "Lưu" không chạy.
- ▶ **Continue**: bỏ qua lỗi, đi tiếp. Cẩn thận dữ liệu thiếu.
- ▶ **Continue (error output)**: node mọc thêm cổng riêng cho lỗi, mình tự xử lý.
- Hỏi lớp: "Node Lưu Sheets lỗi, bạn chọn gì?" (thường Stop hoặc cổng lỗi, tùy việc).

### Slide 21: Lớp 3, Error Workflow
- ▶ Animation: "Đăng bài" lỗi, một item báo lỗi đi sang Error Trigger của workflow 99_BaoLoi, tới Telegram, ra tin trên điện thoại.
- ▶ ① Dựng 99_BaoLoi. Error Trigger đưa ra tên workflow, node cuối chạy, nội dung lỗi, link execution. ▶ ② Gắn vào từng flow qua Settings. ▶ ③ Chỉ chạy khi flow tự chạy (lịch, webhook), bấm chạy tay không kích hoạt. ⚠ Chưa kiểm trên Cloud.
- Một 99_BaoLoi dùng chung cho nhiều workflow.

### Slide 22: Schedule Trigger
- ▶ Kim đồng hồ chạy tới 9 giờ, node Schedule phát item.
- ▶ Bốn mẫu cron (sáu ô).
- ▶ **Cron là gì:** cách viết lịch chạy ngắn gọn (lấy từ hệ thống Linux). Trong n8n là **sáu ô**: giây, phút, giờ, ngày, tháng, thứ; dấu * là "mọi". `0 0 9 * * *` = giây 0, phút 0, giờ 9, mọi ngày. Cron Linux gốc chỉ có năm ô, n8n thêm ô giây ở đầu; gặp mẫu năm ô trên mạng thì thêm `0 ` vào đầu. Không cần nhớ, dùng Interval hoặc nhờ AI.
- ▶ Hai bẫy: phải Publish, và múi giờ. ⚠ Kiểm múi giờ của tài khoản Cloud trước giờ dạy.

### Slide 23: Chạy đúng một lần
- ▶ Không kiểm tra: bài 1 bị đăng hai lần (do Retry, chạy lại tay, hai lịch trùng giờ). ▶ Có kiểm tra "đã đăng chưa?": lần hai bị chặn.
- ▶ Ba cách: cột da_dang trong Sheets, Remove Duplicates, Append or Update theo khóa.
- ▶ Tên gọi: **idempotent** (đọc "ai-đem-pô-tần"): một thao tác mà chạy lại bao nhiêu lần, kết quả vẫn như chạy một lần. Ví dụ: bấm nút "tắt đèn" hai lần, đèn vẫn tắt (idempotent); bấm "đổi trạng thái đèn" hai lần thì đèn lại sáng (không idempotent). Đăng bài cũng vậy: nếu chạy lại mà bài không bị đăng lần hai thì flow idempotent.

### Slide 24: Demo cố ý gây lỗi
- Làm thật trên màn hình GV, không bắt cả lớp làm (còn giờ thì mời vài bạn).
- ▶ 1 thêm Stop and Error. ▶ 2 gắn Error workflow. ▶ 3 lịch mỗi 2 phút, Publish. ▶ 4 đợi: tin về Telegram, mở link thấy node đỏ. ▶ 5 dọn: Unpublish.
- ⚠ Dựng sẵn 06_DangBai và 99_BaoLoi trước giờ dạy và chạy thử một lần. Nếu Cloud hết lượt chạy thì demo bằng ảnh chụp execution.

### Slide 25: Checklist bàn giao
- Tám dấu tích, mỗi lần bấm một mục. Cho lớp chụp ảnh slide này.
- **Chốt:** "Đủ tám dấu tích mới gọi là xong."

---

## Tổng kết khóa

### Slide 26: Sáu buổi, một đường đi
- Sáu ô: mỗi buổi một câu. ▶ Bạn làm được. ▶ Đi tiếp thế nào: làm một việc thật của mình, nhỏ thôi.
- **Chốt:** "Cái còn lại sau khóa là các workflow bạn tự dựng."

---

## Phần 4: Hỏi đáp

### Slide 27: Chia phần 4
- Bắt đầu hỏi đáp. Mình để 30 phút.

### Slide 28: Hỏi đáp
- Không có đồng hồ trên slide; GV tự canh 30 phút (02:00 đến 02:30).
- ▶ Gợi ý để hỏi nếu lớp ngại. Mời trước các bạn đã hỏi nhiều ở buổi trước.
- ▶ Có flow đang lỗi: chiếu lên cùng sửa.
- **Nếu hỏi "học gì tiếp sau khóa này":** (1) quan trọng nhất là làm một việc thật của chính mình, nhỏ thôi (báo cáo tự động, nhắc việc, gom dữ liệu); (2) học thêm theo nhu cầu: Sub-workflow và Merge khi flow lớn, database khi dữ liệu nhiều, RAG khi cần AI đọc tài liệu của mình; (3) tự cài n8n trên máy hoặc máy chủ riêng nếu muốn không giới hạn lượt chạy; (4) tài liệu n8n và Template là nơi tự học; hỏi Assistant hoặc Claude khi kẹt (Buổi 5).
- ⚠ Giữ lại các câu hỏi hay để cập nhật vào tài liệu cho lớp sau.

### Slide 29: Cảm ơn
- ▶ Nhắc dọn dẹp tài khoản dùng thử: Unpublish, thu hồi MCP, tải JSON về máy. ▶ Giảng viên và đơn vị.
- Cảm ơn lớp.
