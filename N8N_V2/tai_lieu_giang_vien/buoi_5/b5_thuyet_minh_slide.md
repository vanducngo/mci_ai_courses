# Buổi 5 V2: kịch bản giảng theo slide HTML

Đi kèm `b5_slide.html` (cùng thư mục), 39 slide. Đang chiếu slide, bấm phím **N** để mở lời giảng ở cửa sổ riêng. Mỗi mục dưới đây ứng với một slide; các gạch đầu dòng theo thứ tự các lần bấm ▶. Gõ `#số` sau tên file để mở thẳng slide đó, ví dụ `b5_slide.html#19`. Giờ, prompt đầy đủ và bảng cứu nhanh ở `b5_giao_trinh.md`.

- Giọng nói với lớp: "mình" và "các bạn".
- **Chốt:** câu nên nói nguyên văn. **Hỏi lớp:** câu hỏi để kéo lớp tham gia.
- ⚠ là điểm chưa kiểm hoặc dễ sai, xem lại trước giờ dạy.
- Ảnh Phần 2 chụp ngày 12/12/2026 trên n8n Cloud dùng thử và claude.ai gói Free. Đã che email, tên instance (thay bằng `ten-cua-ban`), Chat ID, URL webhook.

| Phần | Slide | Mốc | Ước lượng |
|---|---|---|---|
| Mở đầu | 1–5 | 00:00 | 10 phút |
| Phần 1: Assistant trên Cloud | 6–15 | 00:10 | 47 phút |
| Giải lao | 16 | 00:57 | 10 phút |
| Phần 2: Claude qua MCP | 17–33 | 01:07 | 50 phút |
| Phần 3: Assistant local (nếu còn giờ) | 34–36 | 01:57 | 15 phút |
| Tổng kết | 37–39 | 02:12 | 10 phút |

---

## Mở đầu

### Slide 1: Bìa
- Buổi 4 mình tự tay dựng flow khiếu nại. Hôm nay mình **giao việc cho AI**: sửa flow cũ, dựng flow mới.
- Chỉ ba ô bên phải: ba cách nhờ AI. Hai cách đầu cả lớp làm, cách thứ ba mình demo.

### Slide 2: Ba cách nhờ AI dựng workflow
- ▶ Cách 1: Assistant có sẵn trong n8n Cloud. Dùng nó **sửa** flow Buổi 4.
- ▶ Cách 2: Claude trên claude.ai, nối vào n8n qua MCP. Dùng nó đi **từ ý tưởng đến workflow**: form đăng ký ưu đãi; còn giờ thì làm thêm bản tin. Gói Free là đủ, mình đã thử.
- ▶ Cách 3: Assistant trên n8n cài ở máy mình bằng Docker. Cài mất 30–45 phút nên không làm trên lớp; tài liệu cài đã gửi.

### Slide 3: Ba cách khác nhau ở đâu
- Đọc từng dòng theo ▶. Dừng ở dòng "Trả bằng": Assistant Cloud có 800 credits, hết là hết trong thời gian dùng thử; Claude tính theo gói Claude; local thì trả tiền khóa model.
- **Hỏi lớp:** "Bạn nào đã có tài khoản Claude?" Ai chưa có thì giờ giải lao tạo.

### Slide 4: Luật chơi
- ▶ 1–4 đọc từng luật, mỗi luật một câu ví dụ:
  - Bản sao: "AI sửa lan sang node khác thì xóa bản sao, làm lại. Bản gốc không sao."
  - Hỏi trước: "Câu đầu tiên chỉ hỏi, không cho sửa. Mình xem AI hiểu flow đúng chưa."
  - Một việc: "Giao 3 việc một lần, AI làm sai việc thứ 2 thì khó tìm."
  - Màu xanh: "Node xanh chỉ nghĩa là không lỗi, không nghĩa là đúng ý mình."
- ▶ **Chốt:** "AI là thợ, bạn là người nghiệm thu."

### Slide 5: Đề bài 5 ý
- ▶ Năm ô: Trigger, Dữ liệu, Đích, Khi lỗi, Điều cấm. Thiếu ý nào, AI tự đoán ý đó.
- ▶ Ví dụ đăng ký qua form: chỉ từng phần tô cam ứng với từng ô.
- ▶ Hai câu cứu nguy S và D: có trên slide, dùng cho cả ba cách.

---

### Slide 6: Chia phần 01
- Mở n8n Cloud của các bạn. Hôm nay làm trên **bản sao** của `04_KhieuNai_V2`.

### Slide 7: Đặt rào chắn trước
- ▶ Bảng Permissions: chạy thì hỏi trước, Publish và xóa thì chặn. ⚠ Tên mục trên Cloud có thể khác, GV kiểm trước.
- ▶ Preferences giống tờ nội quy đưa cho người mới: dặn một lần, câu nào sau cũng theo. Cả lớp: Settings → Context → Preferences → bấm **Create preference** → dán PR → lưu.
- ▶ Send actual data values: phải bật thì Assistant mới sửa được workflow. ⚠ Nói trước khi lớp bấm: **bật rồi không tắt được**. Hôm nay bật vì là tài khoản thử, dữ liệu giả. n8n công ty có dữ liệu khách thì hỏi người phụ trách trước.

### Slide 8: Bản sao trước, hỏi trước
- ▶ Cả lớp Duplicate, đặt tên `04_KhieuNai_V2_Sua`. Đợi mọi người xong.
- ▶ Dán 1-P0. ▶ Ghi credits trước và sau lên bảng.
- ▶ Đọc ô "Phải thấy". **Hỏi lớp:** "Assistant của bạn có nhắc cổng Thuong không?"
- Nếu có người hỏi sao AI vẫn trả lời dài: "Dặn *ngắn gọn* thì AI không biết ngắn là bao nhiêu. Nói rõ số dòng, và nói là cho **cả câu trả lời**."
- ▶ AI cũng báo nhầm. Ví dụ thật khi thử: AI bảo công cụ tra đơn có thể không đọc được mã đơn, thực ra vẫn đúng. 🗣 "Giống nhân viên mới báo máy hỏng: mình bấm thử rồi mới gọi thợ." Mở khung chat thử, hỏi `Đơn DH0044 bao nhiêu tiền?`, ra 4.250.000đ.

### Slide 9: Việc 1, cổng Thuong đang bỏ trống
- Chỉ sơ đồ: Khan và Can_Xem đều có đích; Thuong thì không.
- ▶ ▶ ▶ Ba cách a, b, c.
- ▶ Buổi 4 để trống có chủ ý. Hôm nay chọn b: gom thành 1 tin.

### Slide 10: Câu lệnh 1-V1
- Đọc nhanh câu lệnh, chỉ các chỗ tô cam: phạm vi, hỏi trước khi chạy.
- ▶ Bốn nhãn: đây là thói quen viết đề bài tốt.
- ▶ Lúc Assistant làm: hỏi lớp "Vì sao gom?"

### Slide 11: Nghiệm thu Việc 1
- ▶ 1–5 đi từng dòng, cả lớp mở canvas kiểm cùng.
- ▶ Lỗi im lặng: ai thấy 6 tin thay vì 1 thì dùng câu S. Đây là bài học quan trọng nhất Phần 1.

### Slide 12: Việc 2, đơn ghi cứng trong code
- Mở `Tra_Don_Hang` cho lớp thấy 6 đơn trong code.
- ▶ 1–4 bốn nguồn thay thế. Nói thêm: shop dùng KiotViet, Sapo thì gọi API của phần mềm bằng HTTP Request Tool.
- ▶ Chuẩn bị: tab `DonHang`. Ai chưa có thì nhập `don_hang_50.csv` ngay.

### Slide 13: Câu lệnh 1-V2
- Thay `<Link_Sheet>` bằng link Sheet của mình. Chỉ ý 3: **gỡ dây, không xóa node**.
- ▶ Nhắc Description của tool.
- Ý 4: System Message của Agent đang dặn "dùng công cụ Tra_Don_Hang". Đổi công cụ thì phải đổi cả tên trong lời dặn.

### Slide 14: Nghiệm thu Việc 2
- Mở khung Chat của workflow, hỏi từng câu, mở Logs.
- ▶ DH0050 là câu then chốt: 6 đơn cũ không có, trả lời được nghĩa là đã đọc Sheet.
- ▶ DH9999: AI phải nói không tìm thấy.
- ▶ So số tiền từng chữ số; kiểm cả Tro_Ly_Telegram.

### Slide 15: Chốt Phần 1
- ▶ **Chốt:** "Bản sao trước, giải thích trước, mỗi lần một việc, nghiệm thu cả cũ lẫn mới."
- Ghi credits còn lại.

### Slide 16: Giải lao
- Dặn: đăng nhập claude.ai trên cùng trình duyệt với n8n. GV mở sẵn hai tab.

---

### Slide 17: Chia phần 02
- Phần này cả lớp làm từng bước theo slide. Mỗi bước đợi cả lớp xong mới bấm tiếp.

### Slide 18: MCP là ổ cắm chung
- ▶ Đi theo mũi tên: bạn gõ → Claude → MCP → n8n.
- ▶ Mỗi lần Claude chạm vào n8n đều hỏi bạn.
- ▶ So với Assistant: nằm ở Claude, mạnh ở dựng mới và làm kèm việc khác (đọc file, tra tài liệu).

### Slide 19: Bước 1
- ▶ Settings → Instance-level MCP (mục AI). ▶ Enable MCP access.
- ▶ Ai không tìm thấy Settings: góc dưới trái.

### Slide 20: Bước 2
- ▶ Đọc câu cảnh báo: mọi workflow sẽ mở cho client đã nối.
- ▶ Bấm Enable.
- ▶ Ngoài đời: dùng Workflows enabled để chỉ mở vài workflow.

### Slide 21: Bước 3
- ▶ Mở hộp Connect a client, tab OAuth. ⚠ Ảnh chưa chụp trang ngay sau bước 2; nút mở hộp nằm trên trang MCP.
- ▶ Chọn Claude.ai. ▶ Chép Server URL (bước 5 cần). ▶ Add to Claude.ai.
- ▶ OAuth: không có token, không cài gì. Bỏ qua ô "Teach Claude.ai".

### Slide 22: Bước 4
- ▶ Kiểm đúng plugin của n8n GmbH, có Verified. ▶ Connect.
- ▶ Trang trống: đăng nhập claude.ai rồi làm lại từ bước 3.

### Slide 23: Bước 5
- ▶ Dán URL, phải kết thúc bằng `/mcp-server/http`. ▶ Connect: tab n8n mở ra.

### Slide 24: Bước 6, chọn mức quyền
- ▶ All là mặc định: quá nhiều quyền. ▶ Read only: không dựng được.
- ▶ Chọn Custom. ▶ **Chốt:** "Cấp ít quyền nhất mà vẫn đủ làm việc."

### Slide 25: Bước 6–7
- ▶ Giữ 4 nhóm: Workflows, Executions, Credentials, Projects and folders. Bỏ phần còn lại. Đi từng bạn kiểm.
- ▶ Không có quyền xóa, Publish riêng: rào chắn là prompt và Allow once.
- ▶ Kiểm URL đích là claude.ai, tick ô trust, Allow access. Allow access mờ nghĩa là chưa tick.

### Slide 26: Bước 8, phía Claude
- ▶ Connected. ▶ Tab Permissions: ⚠ GV kiểm trước xem tắt được từng công cụ không; được thì chỉ lớp tắt `publish_workflow`.
- ▶ Nhóm Write/delete có archive, publish: lý do luôn Allow once.

### Slide 27: Bước 8, phía n8n
- ▶ Connected clients có Claude, nút Revoke access.
- ▶ Workflows enabled. ▶ MCP access for new workflows: bật thì workflow Claude tạo tự mở cho Claude.
- ▶ **Mốc kiểm 01:25:** cả lớp Connected hai bên. Ai chưa được: xem bảng cứu nhanh (Phụ lục A giáo trình).

### Slide 28: Bật n8n trong khung chat
- ▶ 1–4: + → Plugins → Connectors → bật n8n. Mỗi cuộc chat mới kiểm lại công tắc.
- ▶ Làm trên claude.ai. Gói Free được 1 connector.

### Slide 29: Đọc thử, 2-K
- ▶ Gõ 2-K, Allow once.
- ▶ Claude kể đúng workflow và trigger.
- ▶ Claude tự chỉ lỗ hổng và nhận ra câu ra lệnh trong KN11. **Hỏi lớp:** "KN11 là gì?" (email bẫy Buổi 4.)
- ▶ Câu trả lời thật có URL webhook và Chat ID: không chia sẻ màn hình cuộc chat.

### Slide 30: Từ ý tưởng đến workflow
- 🗣 "Nãy giờ ta sửa cái có sẵn. Giờ bắt đầu từ một ý tưởng trong đầu chủ shop."
- ▶ Bước 1 quan trọng nhất. "Giống đặt may áo: không nói số đo thì thợ tự đoán."
- ▶ Năm ý khi kể bài toán. **Hỏi lớp:** "Đăng ký hai lần thì shop muốn gì?"
- ▶ ▶ ▶ Bốn bước còn lại. Nhấn bước 5: khi chạy thử, flow xanh hết nhưng chưa thấy chỗ chặn đăng ký trùng.

### Slide 31: An toàn khi dùng MCP
- ▶ 1–5 đọc từng dòng. **Chốt:** "Publish là việc người bấm."

---

### Slide 32: Bài toán 1, đăng ký ưu đãi
- **Trước khi dán:** tạo tab `DangKy`, hàng 1 gõ `hoTen`, `sdt`, `nguon`; cột `sdt` đặt Format → Number → Plain text.
- ▶ Chỉ vào 5 dòng đánh số: "Đúng 5 ý ở slide trước." **Hỏi lớp:** "Dòng 4 bỏ đi thì chuyện gì xảy ra?" → một khách được ghi hai lần.
- Cả lớp dán 2-P1 vào cuộc chat đã bật connector n8n.
- ▶ Mỗi người được hỏi một kiểu, kế hoạch cũng khác nhau. Đi quanh lớp, không bắt giống nhau.
- ▶ Claude hỏi Sheet và Chat ID: đưa link file và Chat ID ở node `Cau_Hinh` của Buổi 4.
- ▶ Thử đăng ký hai lần cùng số. Chưa chặn thì bảo Claude sửa. Có gửi email thì mở cả mục Spam.
- Hết giờ thì bấm qua Bài toán 2.

### Slide 33: Bài toán 2, bản tin buổi sáng (nếu còn giờ)
- ▶ So với Bài toán 1: vẫn đúng 5 ý, chỉ khác nội dung. Dòng 2: "Không biết lấy ở đâu thì cứ nói là không biết."
- ▶ Đọc kế hoạch, hỏi nguồn dữ liệu. Nguồn cần đăng ký hoặc trả tiền thì bảo đổi.
- ▶ ▶ Cho dựng, chạy tay, so giá, mở một link. Không Publish.

## Phần 3: Assistant local (nếu còn giờ)

### Slide 34: Chia phần 03
- Quá 01:57 mà Phần 2 chưa xong: bỏ Phần 3, chuyển tổng kết.

### Slide 35: n8n trên máy mình cần gì
- ▶ ▶ ▶ Docker, Daytona, khóa model.
- ▶ Bản npm Buổi 1 không chạy Assistant được.
- ▶ Link tài liệu cài ở trên slide và trong PDF. MCP không cần Daytona.

### Slide 36: Demo, Bài toán 1 bằng Assistant local
- **Trước buổi:** n8n Docker phải có sẵn credential Telegram và Google Sheets `[chưa kiểm trên bản local]`, và tab `DangKy`.
- ▶ Dán 3-L. Cùng câu như Bài toán 1.
- ▶ So với bản Claude: hỏi lại gì, kế hoạch khác gì. Không đủ giờ thì bỏ.

## Tổng kết

### Slide 37: Khi nào dùng cách nào
- ▶ 1–4 đọc nhanh. Câu gợi ý: "Đang mở workflow cần sửa nhỏ: Assistant. Dựng mới hoặc làm kèm tài liệu: Claude. Dùng nhiều, không muốn giới hạn: local."

### Slide 38: AI làm gì, bạn làm gì
- ▶ ▶ Hai cột. ▶ **Chốt:** "AI là thợ, bạn là người nghiệm thu."

### Slide 39: Trước khi về
- ▶ Dọn dẹp: đi từng dòng, cả lớp làm cùng.
- ▶ Hẹn Buổi 6: xử lý lỗi, hỏi đáp.
