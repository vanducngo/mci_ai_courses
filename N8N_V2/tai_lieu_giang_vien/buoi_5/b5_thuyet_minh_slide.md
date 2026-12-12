# Buổi 5 V2: kịch bản giảng theo slide HTML

Đi kèm `b5_slide.html` (cùng thư mục), 45 slide. Mỗi mục dưới đây ứng với một slide; các gạch đầu dòng theo thứ tự các lần bấm ▶. Gõ `#số` sau tên file để mở thẳng slide đó, ví dụ `b5_slide.html#19`. Giờ, prompt đầy đủ và bảng cứu nhanh ở `b5_giao_trinh.md`.

- Giọng nói với lớp: "mình" và "các bạn".
- **Chốt:** câu nên nói nguyên văn. **Hỏi lớp:** câu hỏi để kéo lớp tham gia.
- ⚠ là điểm chưa kiểm hoặc dễ sai, xem lại trước giờ dạy.
- Ảnh Phần 2 chụp ngày 12/12/2026 trên n8n Cloud dùng thử và claude.ai gói Free. Đã che email, tên instance (thay bằng `ten-cua-ban`), Chat ID, URL webhook.

| Phần | Slide | Mốc | Ước lượng |
|---|---|---|---|
| Mở đầu | 1–5 | 00:00 | 10 phút |
| Phần 1: Assistant trên Cloud | 6–15 | 00:10 | 47 phút |
| Giải lao | 16 | 00:57 | 10 phút |
| Phần 2: Claude qua MCP | 17–39 | 01:07 | 50 phút |
| Phần 3: Assistant local (nếu còn giờ) | 40–42 | 01:57 | 15 phút |
| Tổng kết | 43–45 | 02:12 | 10 phút |

---

## Mở đầu

### Slide 1: Bìa
- Buổi 4 mình tự tay dựng flow khiếu nại. Hôm nay mình **giao việc cho AI**: sửa flow cũ, dựng flow mới.
- Chỉ ba ô bên phải: ba cách nhờ AI. Hai cách đầu cả lớp làm, cách thứ ba mình demo.

### Slide 2: Ba cách nhờ AI dựng workflow
- ▶ Cách 1: Assistant có sẵn trong n8n Cloud. Dùng nó **sửa** flow Buổi 4.
- ▶ Cách 2: Claude trên claude.ai, nối vào n8n qua MCP. Dùng nó **dựng từ đầu** một bản tin. Gói Free là đủ, mình đã thử.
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
- ▶ Ví dụ 2-D2: chỉ từng phần tô cam ứng với từng ô.
- ▶ Hai câu cứu nguy S và D: có trong PDF, dùng cho cả ba cách.

---

## Phần 1: Assistant trên Cloud

### Slide 6: Chia phần 01
- Mở n8n Cloud của các bạn. Hôm nay làm trên **bản sao** của `04_KhieuNai_V2`.

### Slide 7: Đặt rào chắn trước
- ▶ Bảng Permissions: chạy thì hỏi trước, Publish và xóa thì chặn. ⚠ Tên mục trên Cloud có thể khác, GV kiểm trước.
- ▶ Dán PR vào Preferences: một lần, dùng cho mọi câu sau.
- ▶ Send actual data values: hôm nay bật vì dữ liệu giả. Ngoài đời cân nhắc.

### Slide 8: Bản sao trước, hỏi trước
- ▶ Cả lớp Duplicate, đặt tên `04_KhieuNai_V2_Sua`. Đợi mọi người xong.
- ▶ Dán 1-P0. ▶ Ghi credits trước và sau lên bảng.
- ▶ Đọc ô "Phải thấy". **Hỏi lớp:** "Assistant của bạn có nhắc cổng Thuong không?"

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

### Slide 14: Nghiệm thu Việc 2
- Mở khung Chat của workflow, hỏi từng câu, mở Logs.
- ▶ DH0050 là câu then chốt: 6 đơn cũ không có, trả lời được nghĩa là đã đọc Sheet.
- ▶ DH9999: AI phải nói không tìm thấy.
- ▶ So số tiền từng chữ số; kiểm cả Tro_Ly_Telegram.

### Slide 15: Chốt Phần 1
- ▶ **Chốt:** "Bản sao trước, giải thích trước, mỗi lần một việc, nghiệm thu cả cũ lẫn mới."
- ▶ 1-V3 làm ở nhà. Ghi credits còn lại.

### Slide 16: Giải lao
- Dặn: đăng nhập claude.ai trên cùng trình duyệt với n8n. GV mở sẵn hai tab.

---

## Phần 2: Claude qua MCP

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

### Slide 30: Dựng 05_Thu_Claude, 2-D1
- ▶ Dán 2-D1.
- ▶ Trong lúc chờ 2–3 phút: Claude đọc tài liệu SDK của n8n, best practices, định nghĩa node. Nói: "Claude học cách viết workflow n8n trước khi viết."
- ▶ Mỗi lần hỏi quyền: đọc tên công cụ, Allow once. Khoảng 6 lần.

### Slide 31: Đọc trước khi cho phép
- ▶ Tên công cụ. ▶ Request: mở ra đọc, thấy tên node, URL CoinGecko.
- ▶ Cảnh báo vàng là câu chuẩn cho mọi connector.
- ▶ **Hỏi lớp:** "Vì sao không Always allow?" → lần sau Claude Publish hay lưu trữ workflow cũng không hỏi.

### Slide 32: Claude chạy thử và đưa link
- ▶ Validating rồi mới Execute: Claude tự kiểm trước khi chạy.
- ▶ Bấm Open để mở workflow.
- ▶ Lần chạy nằm trong Executions của workflow.

### Slide 33: Nghiệm thu, chưa Publish
- ▶ Có workflow, không có nhãn Published.
- ▶ Ô Prod. executions không tăng. ⚠ Mới thấy một lần.

### Slide 34: Nghiệm thu, canvas
- ▶ 3 node tên không dấu, có dấu ✓. ▶ Publish chưa bấm.

### Slide 35: Nghiệm thu, mở node cuối
- ▶ ▶ ▶ Đi từ INPUT (47465, 2,5975…) qua code tới OUTPUT. Chỉ dòng `throw new Error`: Claude tự thêm xử lý lỗi.
- **Chốt:** "Mình xem tận OUTPUT, không chỉ nhìn dấu ✓."

### Slide 36: Lịch thật 8:30, demo mỗi phút
- ▶ ▶ ▶ Ba loại dữ liệu. Bitcoin hợp nhất để demo.
- ▶ 8:30 chưa mở phiên: báo giá hôm trước. 1.000 lần chạy: không để lịch mỗi phút chạy lâu.

### Slide 37: 2-D2
- Thay `<Chat_ID>` bằng Chat ID của mình (Buổi 4).
- ▶ ▶ Chạy tay hai lần cách một phút, so giá. ▶ Thiếu credential: chọn tay.
- ▶ GV Publish, đợi 2–3 phút cho lớp thấy tin tự đến, rồi Unpublish ngay. Học viên không Publish.

### Slide 38: 2-D3
- Dán 2-D3 nếu còn giờ, không thì để ở nhà.
- ▶ Đi bảng nghiệm thu. ⚠ Remove Duplicates nhớ giữa các lần chạy tay: chưa kiểm.

### Slide 39: An toàn khi dùng MCP
- ▶ 1–5 đọc từng dòng. **Chốt:** "Publish là việc người bấm."

---

## Phần 3: Assistant local (nếu còn giờ)

### Slide 40: Chia phần 03
- Quá 01:57 mà Phần 2 chưa xong: bỏ Phần 3, chuyển tổng kết.

### Slide 41: n8n trên máy mình cần gì
- ▶ ▶ ▶ Docker, Daytona, khóa model.
- ▶ Bản npm Buổi 1 không chạy Assistant được.
- ▶ Tài liệu cài trong PDF. MCP không cần Daytona.

### Slide 42: Demo 3-L
- Mở `http://localhost:5680`, workflow trống, dán 3-L. Trong lúc chờ hỏi lớp đoán tên node sẽ khác bản Claude chỗ nào.
- ▶ So hai bản: cùng một bảng nghiệm thu.
- ▶ Không đủ giờ: video hoặc bỏ.

---

## Tổng kết

### Slide 43: Khi nào dùng cách nào
- ▶ 1–4 đọc nhanh. Câu gợi ý: "Đang mở workflow cần sửa nhỏ: Assistant. Dựng mới hoặc làm kèm tài liệu: Claude. Dùng nhiều, không muốn giới hạn: local."

### Slide 44: AI làm gì, bạn làm gì
- ▶ ▶ Hai cột. ▶ **Chốt:** "AI là thợ, bạn là người nghiệm thu."

### Slide 45: Trước khi về
- ▶ Dọn dẹp làm ngay trên lớp: Unpublish, ai không dùng MCP thì Revoke.
- ▶ Bài về nhà. Buổi 6: xử lý lỗi và hỏi đáp; ghi bài toán công việc vào Sheet điểm danh.
