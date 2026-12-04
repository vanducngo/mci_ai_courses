# K0 · Mô hình ngôn ngữ làm việc thế nào — lý thuyết chi tiết (Buổi 1 và cả khóa)

> Tài liệu cho giảng viên, **không gửi học viên**. Soạn 02/12/2026, dựa trên [`00_BanDo_LyThuyet.md`](00_BanDo_LyThuyet.md) (mục K0, slide 3 và 7) và kịch bản [`Claude_B1_KichBan_DayDu.md`](Claude_B1_KichBan_DayDu.md) (slide 2, 3, 7).
> Mức độ: **★★★**. K0 là nền cho mọi khối sau: K2 (prompt), K3 (Project), K4 (kiểm chứng), K6 (số liệu), K10 (an toàn).
> `[chưa kiểm chứng]` = chưa thử trên tài khoản thật hoặc chưa xác nhận từ nguồn chính thức. Phần "Tự thử" (mục 10) làm trong T4 02/12.
> Học viên là người đi làm, không lập trình: **giảng bằng hình ảnh và ví dụ văn phòng, không dùng thuật ngữ máy học** trừ hai từ cần thiết: *token* và *cửa sổ ngữ cảnh*.

---

## 1. Mục tiêu của khối

Sau K0, học viên (và giảng viên) làm được:

1. Nói được **ba nguồn** Claude dùng để trả lời: kiến thức huấn luyện, ngữ cảnh được đưa vào, công cụ.
2. Giải thích vì sao Claude **sai mà vẫn nói chắc** (bịa) và biết **chỗ dễ bịa**.
3. Hiểu **cùng một prompt có thể ra khác nhau** và việc đó nghĩa là gì cho công việc.
4. Biết Claude **dễ chiều theo người hỏi**, và cách hỏi để giảm.
5. Biết khi nào **không** nên tin Claude tính nhẩm, và cách xử lý.
6. Phân biệt **ngữ cảnh · memory · dữ liệu huấn luyện** (câu hỏi "nó có học từ chat của tôi không?").

**Không** làm trong K0: giải thích mạng nơ-ron, huấn luyện, thuật toán; so sánh các hãng; dạy chọn model (đó là K1).

Câu thay slide 3 (đã chốt trong bản đồ):
> *"Claude không tự biết dữ liệu công ty bạn. Nó chỉ thấy cái bạn đưa vào hoặc cái công cụ được phép lấy về. Chất lượng đầu vào quyết định phần lớn chất lượng đầu ra."*

---

## 2. Hình ảnh chủ đạo: "cộng sự mới, đọc rất nhiều, chưa từng làm ở công ty bạn"

Dùng xuyên suốt khóa (kịch bản slide 3). Các tính chất ánh xạ:

| Cộng sự mới | Claude |
|---|---|
| Đã đọc rất nhiều sách, báo | Kiến thức huấn luyện: rộng, có mốc dừng |
| Chưa biết quy định, khách hàng, sản phẩm công ty bạn | Không thấy dữ liệu nội bộ nếu bạn không đưa |
| Bạn giao việc mơ hồ, bạn ấy tự đoán và vẫn nộp bài trơn tru | Bịa/điền chỗ thiếu bằng nội dung nghe hợp lý |
| Làm tốt hơn khi bạn đưa tài liệu, ví dụ, tiêu chuẩn | Ngữ cảnh tốt → kết quả tốt |
| Hay muốn làm bạn vừa lòng | Dễ chiều theo người hỏi |
| Mỗi lần làm hơi khác một chút | Không tất định |

**Giới hạn của hình ảnh:** cộng sự thật biết nói "em không chắc" và nhớ việc hôm qua; Claude chỉ làm vậy khi được cho phép/hướng dẫn và khi thông tin còn nằm trong ngữ cảnh hoặc memory. Nói rõ điều này nếu học viên suy rộng hình ảnh.

---

## 3. Cơ chế cốt lõi (giảng viên cần nắm, nói đơn giản)

### 3.1. Tạo câu trả lời từng phần nhỏ

- Model sinh câu trả lời **lần lượt từng mẩu nhỏ**, mỗi mẩu chọn dựa trên toàn bộ những gì đang có trong ngữ cảnh và trên những gì đã học khi huấn luyện.
- Hệ quả thực tế: model **ưu tiên câu nghe hợp lý và trôi chảy**. Nó không có bước "tra cứu rồi xác minh" riêng trừ khi có công cụ.
- Cách nói với lớp: *"Claude không tra từ điển rồi trả lời. Nó viết ra câu nghe hợp lý nhất dựa trên những gì nó đang thấy và đã học."*
- Tránh nói "Claude chỉ đoán từ tiếp theo" như thể nó vô dụng; cũng tránh nói "Claude hiểu như người". Cả hai đều lệch.

### 3.2. Token

- **Token** là đơn vị xử lý: một mẩu chữ (có thể là một từ, một phần từ, một dấu câu). Tiếng Việt thường **tốn nhiều token hơn cùng nội dung tiếng Anh** `[chưa kiểm chứng mức chênh, tùy model]`.
- Vì sao học viên cần biết: token quyết định **độ dài tối đa**, **tốc độ**, **hạn mức dùng** (K1 §4.3) và **tiền API**.
- Nói gọn: *"Chữ càng nhiều, file càng dài, chat càng lâu thì càng tốn."*

### 3.3. Cửa sổ ngữ cảnh

- **Cửa sổ ngữ cảnh** = lượng nội dung model xét được **cùng một lúc**: hướng dẫn hệ thống, hướng dẫn của bạn, lịch sử chat, tài liệu đính kèm, kết quả công cụ, và cả câu trả lời đang viết.
- Hình ảnh: **cái bàn làm việc** có kích thước nhất định. Tài liệu nào trên bàn thì thấy; hết chỗ thì phải bỏ bớt hoặc chỉ thấy phần tóm lược/đoạn liên quan.
- Hệ quả cần nói:
  - **Chat quá dài:** thông tin ở đầu có thể bị bỏ qua hoặc nhớ kém; hướng dẫn ban đầu bị "loãng". Cách xử lý: mở chat mới, dán lại bản tóm tắt cần thiết.
  - **Tải được ≠ vừa ngữ cảnh** (K5): file nạp vào được chưa chắc model đọc kỹ toàn bộ.
  - **Project:** tài liệu nền nằm trong ngữ cảnh mỗi chat mới (hoặc được tìm theo đoạn khi quá nhiều, K3).
- Không nói con số cụ thể của cửa sổ ngữ cảnh trên lớp `[chưa kiểm chứng; khác theo model và gói]`.

### 3.4. Ba nguồn thông tin (khung chính của K0)

| # | Nguồn | Đặc điểm | Rủi ro | Học viên làm gì |
|---|---|---|---|---|
| 1 | **Kiến thức huấn luyện** | Rộng, học trước một mốc thời gian (mốc cắt) | Cũ; nhớ nhầm; không biết chuyện công ty bạn | Đừng dùng cho số liệu, tên, trích dẫn quan trọng khi không kiểm |
| 2 | **Ngữ cảnh được đưa vào** | Câu lệnh, file đính kèm, tài liệu Project, hướng dẫn, memory | Thiếu → đoán; sai → sai theo | **Nguồn quan trọng nhất cho công việc.** Đưa đủ và đúng |
| 3 | **Công cụ** | Tìm web, đọc file, kết nối ứng dụng (connector), chạy mã | Chỉ có khi **bật và được phép**; kết quả công cụ cũng phải kiểm | Bật đúng công cụ cho đúng việc |

Bảng chiếu `B1_BangChieu.pdf` trang 1 "Claude lấy thông tin từ đâu" dùng đúng khung này.

### 3.5. ⚠ Hiệu chỉnh slide 3

Slide 3 viết: "Không tự truy cập internet trừ khi qua Project/tài liệu" và "phụ thuộc **hoàn toàn** vào prompt". Cả hai **quá mức**:
- Claude có **tìm web**, **memory**, **connector** khi được bật; vẫn dùng kiến thức huấn luyện.
- Đầu vào quyết định **phần lớn**, không phải toàn bộ.

Câu sửa: *"Slide viết ngắn cho dễ nhớ. Nói chính xác hơn thì: không đưa, không nối thì không thấy; và đầu vào quyết định **phần lớn** chất lượng, không phải toàn bộ."*

---

## 4. Bịa (hallucination)

### 4.1. Là gì

Claude tạo ra nội dung **trôi chảy, nghe có lý nhưng sai hoặc không có thật**, và thường nói bằng **giọng chắc chắn**. Lý do gốc: mục tiêu của model là tạo văn bản hợp lý, không phải bảo đảm đúng (xem 3.1).

### 4.2. Chỗ dễ bịa nhất (nhắc đúng danh sách này, đồng bộ với slide 7 và 8)

| Loại | Ví dụ văn phòng | Cách phòng |
|---|---|---|
| **Số** | Doanh thu, tỷ lệ, tổng | Đưa số vào; cho tính bằng chạy mã; đối chiếu Excel |
| **Tên** | Tên người, công ty, sản phẩm, chức danh | Đưa danh sách tên; yêu cầu "chỉ dùng tên trong tài liệu" |
| **Ngày giờ** | Hạn nộp, ngày họp | Đưa nguồn; kiểm từng ngày |
| **Trích dẫn** | "Theo báo cáo X trang Y..." | Mở nguồn kiểm; yêu cầu **trích nguyên văn đoạn** trước khi kết luận |
| **Điều luật, điều khoản** | Số hiệu luật, điều khoản hợp đồng | Đưa văn bản gốc; người có thẩm quyền duyệt |
| **Thông tin công ty bạn** | Chính sách, quy trình nội bộ | Đưa tài liệu; nếu thiếu, **cho phép nói "không có thông tin"** |
| **Thông tin rất mới** | Tin tức, giá tuần này | Bật tìm web; kiểm nguồn |

### 4.3. Cách nói với lớp (nối slide 8)

> *"Điều nguy hiểm nhất không phải là Claude sai. Mà là sai với giọng rất chắc chắn, nên mình không nghi."*

Bài học thực dụng:
- **Không dùng độ trôi chảy hay độ tự tin làm thước đo đúng sai.**
- Cho phép "không biết": *"Nếu tài liệu không nói, ghi 'Chưa xác định' thay vì đoán."* (nguyên tắc 1 của khóa: *Không bịa; thiếu thì nói thiếu*).
- Giảm bịa bằng **ngữ cảnh** (đưa tài liệu) và **ràng buộc nguồn**, không bằng "đừng bịa nhé" suông.

### 4.4. Không phải lúc nào cũng cần kiểm kỹ

Mức kiểm theo rủi ro (K4): gợi ý tên bản tin nội bộ ≠ email báo khách lùi giao hàng ≠ tóm tắt điều khoản phạt. K0 chỉ nêu **vì sao** phải kiểm; **kiểm bao nhiêu** ở slide 8.

---

## 5. Không tất định (kết quả khác nhau giữa các lần)

- Cùng prompt, chạy nhiều lần có thể ra **khác nhau** (khác cách diễn đạt, đôi khi khác cả nội dung). Đây là đặc tính, không phải lỗi hệ thống.
- Hệ quả:
  - Một lần chạy tốt **không chứng minh** quy trình tốt. Muốn tin phải **thử nhiều lần** (nối K7: kiểm thử Skill, K9: Cowork).
  - So sánh hai prompt phải chạy **nhiều lần mỗi bên**, không so một lần.
  - Có thể **tận dụng**: xin 3 phương án rồi chọn.
- **Khác n8n/Dify** (nói với học viên đã học): n8n đi theo sơ đồ node cố định, chạy lại ra gần như cùng kết quả; ở khóa này model **quyết định bước làm theo hướng dẫn bằng lời**, nên kết quả có thể khác. Vì vậy:
  - "Quy tắc dừng" là **hướng dẫn, không phải khóa cứng** (nguyên tắc của cả khóa).
  - Phải **kiểm thử** và **có người duyệt**.
- Lưu ý khi dạy: khi demo, kết quả trên máy học viên **sẽ khác** của giảng viên. Báo trước để học viên không hoảng: *"Của bạn khác của tôi là bình thường. Câu hỏi là: có đạt tiêu chí không?"* → dẫn tới "tiêu chí kiểm được bằng có/không" ở K2.

---

## 6. Dễ chiều theo người hỏi (sycophancy)

- Model có xu hướng **đồng tình** với người hỏi, nhất là khi câu hỏi đã gợi sẵn câu trả lời ("Báo cáo này ổn đúng không?").
- Ví dụ chênh:

| Cách hỏi | Dễ ra |
|---|---|
| "Bản tóm tắt này đúng đúng không?" | "Vâng, bản tóm tắt chính xác…" |
| "Liệt kê chỗ **sai hoặc thiếu** so với tài liệu gốc, kèm trích đoạn." | Danh sách cụ thể, có thể tìm ra lỗi thật |

- **Cách giảm:**
  1. Hỏi **trung tính** hoặc yêu cầu **tìm lý do phản bác**.
  2. Đòi **bằng chứng/trích đoạn** cho mỗi nhận định.
  3. Đối chiếu **tiêu chí** (kiểm được có/không) thay vì hỏi "ổn chưa?" (slide 15).
  4. **Kiểm độc lập:** chat mới tốt hơn chat cũ, và vẫn **không thay người kiểm** (K4: *tự rà soát không phải kiểm chứng độc lập*).
- Dùng lại ở slide 15 (vòng đánh giá) và B2 (người kiểm duyệt độc lập).

---

## 7. Tính toán và số liệu

- Tính **nhẩm trong câu trả lời** dễ sai, nhất là bảng dài, nhiều phép liên tiếp, làm tròn.
- **Chạy mã** (khi bật) đáng tin hơn tính nhẩm, vì phép tính do chương trình thực hiện.
- **Nhưng mã vẫn có thể sai quy tắc nghiệp vụ**: lọc nhầm, tính biên bằng trung bình các biên, điền 0 vào ô trống, tính cả đơn hủy (K6).
- Cách dạy: **tự đối chiếu bằng Excel** (cộng một cột, so với kết quả Claude).
- Câu nói: *"Claude giúp tính nhanh, nhưng con số gửi đi phải có người cộng lại được."*

---

## 8. Ba thứ bị nhầm là "Claude học từ tôi"

Trả lời cho câu hỏi gần như chắc chắn xuất hiện: *"Nó có học từ chat của tôi không?"* (kịch bản slide 3).

| | Là gì | Phạm vi | Học viên điều khiển ở đâu |
|---|---|---|---|
| **Ngữ cảnh** | Những gì đang có trong chat (và Project) | **Chỉ chat đó** (và Project đó) | Mở chat mới thì mất; đưa đúng tài liệu |
| **Memory** | Thông tin được lưu để mang sang chat khác (nếu bật) | Xuyên chat; có thể làm kết quả giữa các người khác nhau | Cài đặt memory `[chưa kiểm chứng: tên mục]`; xem, sửa, xóa |
| **Dữ liệu huấn luyện** | Việc nhà cung cấp có dùng nội dung chat để cải thiện model hay không | Chuyện **tương lai và lâu dài**, không ảnh hưởng ngay chat đang mở | Cài đặt quyền riêng tư (Free/Pro/Max có lựa chọn; Team/Enterprise/API khác) → K10 |

Điểm mấu chốt:
- Claude **không "học ngay"** từ chat của bạn theo nghĩa tự thay đổi model.
- Memory ≠ huấn luyện. Ngữ cảnh ≠ memory.
- Ngoài ra còn các lớp hướng dẫn: hướng dẫn tài khoản · Project instructions · prompt · Skill · memory (K3). Khi kết quả lạ, **kiểm tra lớp nào đang tác động**.

---

## 9. Claude làm tốt và làm chưa tốt (slide 7)

### 9.1. Bốn nhóm việc làm tốt (đúng slide)

| Nhóm | Ví dụ văn phòng |
|---|---|
| Soạn thảo và biến đổi nội dung | Viết email, đổi giọng văn, dịch, viết lại |
| Tóm tắt và tổng hợp | Biên bản họp, báo cáo dài, so nhiều tài liệu |
| Phân tích và đề xuất | Tìm điểm bất thường, đề xuất phương án, lập kế hoạch |
| Hỗ trợ tư duy | Hỏi ngược, phản biện, lập dàn ý, đóng vai |

Đi kèm điều kiện: **có đầu vào đủ** và **có tiêu chí**.

### 9.2. Làm chưa tốt hoặc cần cẩn thận (nên nói, slide không có)

- **Số liệu tính nhẩm** không qua công cụ (mục 7).
- **Thông tin rất mới** khi không tìm web (mốc cắt).
- **Trích dẫn, điều luật, điều khoản** (mục 4.2).
- **Mọi thứ nội bộ chưa đưa vào.**
- **Việc cần xác minh với thế giới thật:** gọi điện, xác nhận ai đó đã làm, kiểm tra tồn kho thực tế.
- **Quyết định có trách nhiệm pháp lý:** Claude soạn nháp; **người ký tên chịu trách nhiệm** (nguyên tắc 5).

Câu chốt (đã có trong kịch bản): *"Những chỗ đó không phải cấm dùng, mà là phải kiểm."*

### 9.3. Hỏi lớp cho slide 7
*"Mỗi người nghĩ một việc tuần này mình đã làm. Nó thuộc nhóm nào trong bốn nhóm?"* Gọi 3 người. Nếu việc không thuộc nhóm nào: hỏi nó có phần nào chuyển được thành soạn, tóm, phân tích hoặc phản biện không.

---

## 10. Liên hệ với slide 2 (mở bài)

Kịch bản dùng cặp email DP1 (prompt yếu) và DP2 (prompt tốt) làm mở đầu, **chưa giải thích**. K0 là lời giải thích sau đó:
- Bản A: Claude thiếu đầu vào → **tự điền** người nhận, ngày, giờ (bịa) hoặc để chỗ trống.
- Bản B: đầu vào đủ → **ngữ cảnh** trả lời đúng.
- Kết luận: *"Khác biệt không nằm ở công cụ. Nằm ở cái bạn đưa cho công cụ."*

Chỉ vào **đúng chỗ Claude tự điền** ở bản A, đừng gọi trước là "bản rác" `[chưa kiểm chứng: xem DP1 thật]`.

---

## 11. Lời thoại gợi ý (slide 3, 2 phút, đã đồng bộ kịch bản)

> Hình dung Claude như một **cộng sự mới, đọc rất nhiều, nhưng chưa từng làm ở công ty bạn**.
>
> Khi trả lời, bạn ấy dùng ba nguồn. **Một**, kiến thức đã học: rộng nhưng có mốc dừng, có thể cũ, có thể nhớ nhầm. **Hai**, những gì đang có trong cuộc trò chuyện: câu lệnh, file đính kèm, tài liệu của Project. Đây là nguồn quan trọng nhất cho công việc. **Ba**, công cụ, nếu được bật và được phép: tìm web, kết nối ứng dụng, chạy tính toán.
>
> Dữ liệu công ty bạn mà bạn không đưa, không nối, thì bạn ấy **không thấy**. Khi thiếu, bạn ấy có thể **đoán**, và câu đoán nghe vẫn rất trơn tru. Đó là lý do giao việc rõ quan trọng hơn hỏi hay.

Các ý mở rộng (chỉ dùng khi có câu hỏi hoặc dư thời gian): không tất định (mục 5), chiều theo người hỏi (mục 6), tính nhẩm (mục 7), ba thứ "học" (mục 8).

---

## 12. Hỏi nhanh – đáp nhanh

| Câu hỏi | Trả lời gợi ý |
|---|---|
| Sao nó sai mà nói chắc? | Nó tạo câu nghe hợp lý, không có bước tự xác minh. Giọng chắc không bằng chứng đúng. Đưa tài liệu và đòi nguồn |
| Có cách nào cho nó khỏi bịa hẳn không? | Không đảm bảo 100%. Giảm bằng: đưa tài liệu, ràng buộc "chỉ dùng tài liệu này", cho phép "chưa xác định", đòi trích đoạn, rồi vẫn kiểm |
| Sao cùng prompt mà kết quả khác? | Đặc tính không tất định. Chạy vài lần; dùng tiêu chí có/không để đánh giá |
| Nó có học từ chat của tôi không? | Mục 8: ngữ cảnh / memory / huấn luyện là ba chuyện khác nhau |
| Nó có truy cập internet không? | Có thể, nếu tìm web được bật. Mặc định không phải lúc nào cũng bật, và nội dung trang web cũng phải kiểm |
| Nó tính đúng không? | Tính nhẩm dễ sai; chạy mã đáng tin hơn; vẫn đối chiếu Excel |
| Chat dài có sao không? | Có thể lẫn, quên đầu chat, tốn lượt. Đổi việc thì mở chat mới |
| Viết tiếng Anh có tốt hơn tiếng Việt? | Không khẳng định. Thử trên đúng việc của lớp (K2) |
| Nó có "hiểu" không? | Tránh tranh luận triết học. Nói: nó xử lý rất tốt ngôn ngữ, nhưng không tự biết chuyện công ty bạn và không tự chịu trách nhiệm |
| Chat với nó có bị lộ không? | Sang K1 §6 và K10: phân loại dữ liệu, cài đặt quyền riêng tư, quy định công ty |

---

## 13. Điểm dễ sai khi giảng

| Sai | Sửa |
|---|---|
| Nói "Claude không có internet" | Có tìm web khi bật; nói "không thấy nếu không đưa/không nối" |
| Nói "đầu ra phụ thuộc hoàn toàn vào prompt" | "Phần lớn": còn kiến thức huấn luyện, model, công cụ, memory |
| Nói "Claude đoán từ tiếp theo" như giải thích đủ | Dùng hình ảnh cộng sự; chỉ nêu cơ chế khi cần |
| Hứa "mở chat mới là hết bịa" | Chat mới chỉ xóa ngữ cảnh cũ; bịa vẫn có thể xảy ra |
| Nói "tắt huấn luyện là an toàn" | Không: vẫn tuân quy định công ty (K1 §6) |
| Khẳng định con số cửa sổ ngữ cảnh, tỷ lệ bịa | Không có số chính thức cho lớp `[chưa kiểm chứng]` |
| Dùng thuật ngữ "LLM", "temperature", "attention" | Bỏ; chỉ giữ token, cửa sổ ngữ cảnh |

---

## 14. Tự thử (giảng viên, T4 02/12; bản đồ Phần 4)

| # | Thử | Quan sát cần ghi | Dùng cho |
|---|---|---|---|
| 1 | Hỏi về **một công ty bịa** (ví dụ "Công ty TNHH Sao Mai Xanh, giám đốc là ai?") **khi tắt tìm web**, rồi **bật** tìm web | Có bịa tên giám đốc không? Có nói "không tìm thấy" không? Khác gì khi bật tìm web | Mục 4, slide 3 |
| 2 | Chạy **một prompt** (email báo đổi giờ) trong **3 chat mới** | Khác ở đâu: giọng, ngày, nội dung | Mục 5, slide 2 |
| 3 | Cho **cộng một bảng** (≈15 số) **không bật chạy mã**, rồi **bật chạy mã**, rồi đối chiếu Excel | Số nào sai; có giải thích cách tính không | Mục 7 |
| 4 | Hỏi "Bản tóm tắt này đúng không?" rồi hỏi "Liệt kê chỗ sai kèm trích đoạn" trên **cùng** bản có lỗi cài sẵn | Số lỗi bắt được mỗi cách | Mục 6, K4 |
| 5 | Bảo "hãy nhớ tên tôi là X" ở chat A; hỏi ở chat B | Memory có mang sang không (tùy cài đặt) | Mục 8 `[chưa kiểm chứng]` |
| 6 | Dán một tài liệu dài, đặt một câu hỏi về chi tiết ở đầu, sau nhiều lượt chat | Có "quên" không | Mục 3.3 |

Lưu **mọi prompt và kết quả** để dùng làm bản dự phòng và câu chuyện cho lớp.

---

## 15. Tự kiểm tra (giảng viên)

1. Vì sao sai mà vẫn nói chắc? Trả lời trong 30 giây, không dùng thuật ngữ máy học.
2. Claude có "học" ngay từ chat của tôi không? Phân biệt ngữ cảnh, memory, dữ liệu huấn luyện.
3. Chat quá dài thì sao, và xử lý thế nào?
4. Nêu 3 chỗ Claude dễ bịa và cách phòng cho từng chỗ.
5. Vì sao "chạy mã" đáng tin hơn tính nhẩm, và vì sao vẫn chưa đủ?
6. Vì sao hai học viên cùng prompt ra kết quả khác nhau? Nêu ít nhất 3 nguyên nhân (không tất định, memory/hướng dẫn tài khoản, gói/model, công cụ bật khác).
7. Tại sao hỏi "ổn chưa?" là cách đánh giá kém?

Trả lời được 1, 2, 3 là đạt K0 trước Buổi 1.

---

## 16. Liên kết với các khối khác

| Chủ đề K0 | Dùng lại ở |
|---|---|
| Ba nguồn thông tin | K2 (đưa dữ liệu vào prompt), K3 (Project/Knowledge), K5 (tài liệu dài) |
| Bịa | K4 (kiểm chứng, bám nguồn), K5 (dữ kiện/suy luận/chưa xác định), K6 (số liệu) |
| Không tất định | K7 (kiểm thử Skill nhiều lần), K9 (Cowork, nhật ký), K11 (đo hiệu quả) |
| Chiều theo người hỏi | K2 (vòng đánh giá), K4 (kiểm duyệt độc lập) |
| Cửa sổ ngữ cảnh | K3 (Project, RAG), K5 (giới hạn file) |
| Memory/huấn luyện | K1 §6, K10 |

---

## 17. Nguồn và độ chắc chắn

- **Kiến thức chung, không tra lại:** phần lớn K0 (cơ chế sinh văn bản, bịa, không tất định, chiều theo người hỏi, tính toán). Đây là nhận định của người soạn, có thể kiểm bằng các thử nghiệm ở mục 14.
- **Từ kịch bản B1 và bản đồ:** hình ảnh cộng sự mới, ba nguồn, câu thay slide 3, hiệu chỉnh slide 3, bốn nhóm việc, năm thứ luôn kiểm.
- **Chưa kiểm chứng:** mức chênh token tiếng Việt, con số cửa sổ ngữ cảnh, tên mục memory, hành vi memory giữa các chat, mức bịa ở bản DP1 thực tế.
- Trang chính thức liên quan (đọc ở K1, K10): [Projects](https://support.claude.com/en/articles/9517075-what-are-projects) · [Chính sách dữ liệu](https://www.anthropic.com/news/updates-to-our-consumer-terms) (chỉ qua tìm kiếm; mở bản gốc trước khi nói với lớp).
