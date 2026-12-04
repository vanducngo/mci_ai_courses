# Claude · Buổi 1

> **Học Viện Đào Tạo Công Nghệ MCI Việt Nam** · Khóa **Claude AI thực chiến cho người đi làm** · Giảng viên: **Văn Đức Ngọ** · Ngày dạy: **08/12/2026** · 150 phút

> [!IMPORTANT]
> 📂 **MỞ SẴN TRƯỚC GIỜ DẠY** (cửa sổ riêng, cạnh slide). Chỗ nào cần lật sang file sẽ có ô **📂 MỞ FILE**.
>
> | File | Thư mục | Dùng ở |
> |---|---|---|
> | `B1_BangChieu.pdf` | `Claude/TaiLieu_HocVien/Buoi1/` | Slide 3, 8, 10, 13, 24, 26 |
> | `B1_PhuLucE_ThucHanh_Prompt.pdf` + `B1_Prompt_ChepDan.txt` | `Claude/TaiLieu_HocVien/Buoi1/` | Slide 14–24 |
> | `B1_PhuLucF_LoiThuongGap.pdf` | `Claude/TaiLieu_HocVien/Buoi1/` | Khi nhiều bạn cùng kẹt |
> | Thư mục dữ liệu `B1/HocVien/` | `Claude/DuLieu_ThucHanh/` | Slide 19–24 |
> | `Dap_an_B1_B2.md` (**không chiếu**) | `Claude/DuLieu_ThucHanh/_GiangVien/` | Slide 22–25 |

---

# PHẦN 0 · CHUẨN BỊ

## 0.1. Mục tiêu buổi

Cuối buổi mỗi học viên có:

1. Một **prompt đủ 6 thành phần** tự viết.
2. Một **Project** đã nạp 3 tài liệu và chạy thử ít nhất 2 phép kiểm.
3. **Ba sản phẩm**: tóm tắt họp, email, kế hoạch tuần. Làm không kịp thì hoàn thành ở nhà.
4. Thói quen **kiểm trước khi dùng**.

**Câu xuyên suốt buổi:** *"Đừng hỏi Claude. Hãy giao việc cho Claude, rồi kiểm tra như kiểm bài của một cộng sự mới."*

## 0.2. Việc phải xong trước 07/12

- [ ] Gửi học viên `B1_PhuLucA_ChuanBi.pdf` kèm `B1_File_ThucHanh.zip` (cả hai ở `Claude/TaiLieu_HocVien/Buoi1/`). File nén **cố ý không có** `TH3_Phat_sinh.docx`.
- [ ] Để sẵn `TH3_Phat_sinh.docx` trong cửa sổ chat của lớp, **gửi lúc 02:07**.
- [ ] Gửi `B1_PhuLucE_ThucHanh_Prompt.pdf` và `B1_Prompt_ChepDan.txt` **lúc 00:43, ngay sau demo slide 14** (gửi sớm hơn thì lộ prompt của phần A/B). `B1_PhuLucF_LoiThuongGap.pdf` gửi cùng lúc.
- [ ] Có 2 tài khoản của giảng viên: một **Free** (để thấy cái học viên thấy), một trả phí (dự phòng).
- [ ] Vào Settings, bật quyền tạo và chạy file (cần cho tệp Excel) `[chưa kiểm chứng tên nút trên tài khoản của bạn]`.
- [ ] Tạo sẵn Project **"DEMO - Trợ lý vận hành công việc"** theo slide 19, đã chạy đủ 5 phép thử.
- [ ] Tắt hoặc làm sạch **memory** và hướng dẫn cá nhân của tài khoản demo, để demo giống tài khoản mới và không lộ thông tin riêng.
- [ ] Ẩn lịch sử chat cá nhân khi chiếu (dùng cửa sổ trình duyệt và tài khoản riêng cho lớp).
- [ ] Chạy trước mọi demo, **chụp ảnh kết quả** vào thư mục `DuPhong_B1` (xem 0.3).
- [ ] Làm đủ 3 bài thực hành bằng tài khoản Free, ghi: thời gian, có bị hết lượt không.
- [ ] Tập dượt trọn 150 phút.

## 0.3. Bản dự phòng cần chụp

| Mã | Nội dung | Dùng ở |
|---|---|---|
| DP1 | Kết quả của **prompt yếu** (demo đổi giờ nhận hàng trả) | Slide 2, 14 |
| DP2 | Kết quả của **prompt 6 thành phần** cùng việc đó | Slide 2, 14 |
| DP3 | Vòng đánh giá và vòng tinh chỉnh | Slide 15 |
| DP4 | Project demo: màn hình Instructions và Knowledge | Slide 19 |
| DP5 | Kết quả 5 phép thử | Slide 20 |
| DP6 | Kết quả mẫu 3 bài thực hành | Slide 22–25 |

## 0.4. Bảng giờ

| Mốc | Phút | Slide | Nội dung | Kiểu |
|---|---:|---|---|---|
| 00:00 | 1 | 1 | Chào lớp | Nói |
| 00:01 | 3 | 2 | Hai kết quả A/B | Demo bằng ảnh |
| 00:04 | 2 | 3 | Claude trả lời thế nào | Nói |
| 00:06 | 1 | 4 | Đầu ra buổi | Nói |
| 00:07 | 3 | 5 | Dùng Claude ở đâu | Nói |
| 00:10 | 5 | 6 | Tour giao diện | Làm theo |
| 00:15 | 2 | 7 | Việc làm tốt, chưa tốt | Hỏi đáp |
| 00:17 | 3 | 8 | Kiểm theo rủi ro | Hỏi đáp |
| 00:20 | 3 | 9 | Bản giao việc | Nói |
| 00:23 | 3 | 10 | 6 thành phần | Nói trên prompt |
| 00:26 | 3 | 11 | 4 thành phần ngữ cảnh | Nói trên prompt |
| 00:29 | 2 | 12 | Dữ liệu đầu vào | Nói trên prompt |
| 00:31 | 4 | 13 | Đầu ra và tiêu chí | Hỏi đáp |
| 00:35 | 8 | 14 | Demo yếu → tốt | Demo |
| 00:43 | 2 | 15 | Nhiều vòng | Demo tiếp |
| 00:45 | 8 | 16 | Học viên nâng cấp prompt | Làm |
| **00:53** | **10** | | **GIẢI LAO** | |
| 01:03 | 3 | 17 | Vì sao tách Project | Nói |
| 01:06 | 4 | 18 | Cấu trúc Project | Nói |
| 01:10 | 8 | 19 | Dựng Project | Làm theo |
| 01:18 | 5 | 20 | Kiểm thử Project | Làm theo |
| 01:23 | 2 | 21 | Bộ tình huống | Nói |
| 01:25 | 15 | 22 | TH1 tóm tắt họp | Làm |
| 01:40 | 15 | 23 | TH2 email | Làm |
| 01:55 | 20 | 24 | TH3 kế hoạch tuần | Làm |
| 02:15 | 10 | 25 | Đánh giá chéo | Cặp đôi |
| 02:25 | 5 | 26 | Checklist, giao bài | Nói |

## 0.5. Bốn mốc kiểm tra

| Đến mốc | Phải xong | Nếu trễ |
|---|---|---|
| **00:35** | Hết slide 13 | Slide 14: dùng ảnh DP1, chỉ chạy trực tiếp prompt tốt |
| **00:53** | Giải lao đúng giờ | Slide 16 chuyển thành bài về nhà |
| **01:25** | Bắt đầu TH1 | Slide 20: chỉ chạy 1 phép thử (ngoài phạm vi), còn lại phát phiếu |
| **01:55** | Bắt đầu TH3 | Rút TH3: chỉ lập kế hoạch, việc phát sinh để về nhà |

**Không cắt:** slide 8, slide 20 (ít nhất 1 phép thử), slide 25.

## 0.6. Tình huống dùng trong buổi: Công ty Sao Mai (giả lập)

Công ty giả lập. Nhân vật chính là **Thư**, chuyên viên vận hành. Chị **Hà** là Trưởng phòng Vận hành, anh **Quân** phụ trách kho, chị **Yến** kinh doanh, anh **Bảo** chăm sóc khách hàng.

| Phần | Việc | Dữ liệu |
|---|---|---|
| Demo slide 2, 14, 15 | Thông báo đổi giờ nhận hàng trả | Nằm ngay trong prompt (không trùng bài thực hành) |
| Slide 19–20 | Project "Trợ lý vận hành công việc" | 3 file trong `Project_Knowledge/` |
| TH1, TH2, TH3 | Họp, email, kế hoạch tuần | `TH1_…`, `TH2_…`, `TH3_…` |

---

# PHẦN 1 · TỔNG QUAN VÀ KIỂM CHỨNG (SLIDE 1–8)

## SLIDE 1 · Trang bìa
⏱ 00:00 · 1 phút

**Trên slide có gì:** "BUỔI 01 · Tổng quan Claude và kỹ thuật viết prompt thực chiến · 150 phút". Hai dòng: *Từ hỏi AI đến giao việc có tiêu chuẩn* · *Một Project Claude và ba sản phẩm ứng dụng ngay.*

**Câu chốt:** *"Hết buổi, các bạn mang về ba sản phẩm dùng được, không phải ba trang ghi chép."*

### 🗣 Lời thoại

> Chào các bạn, mình là Văn Đức Ngọ, đồng hành cùng mọi người trong khóa Claude AI thực chiến của Học viện MCI.
>
> Buổi hôm nay có hai việc. Một là đổi thói quen **hỏi AI** thành **giao việc có tiêu chuẩn**. Hai là dựng một Project và làm ba sản phẩm của dân văn phòng: tóm tắt họp, soạn email, lập kế hoạch tuần.
>
> Lớp này làm nhiều hơn nghe. Các bạn mở sẵn Claude giúp mình.

### ✅ Check
Hỏi nhanh: *"Ai đăng nhập được Claude và đã tải thư mục dữ liệu rồi, giơ tay."* Ghi tên người chưa được, nhờ trợ giảng hoặc xếp ngồi cạnh bạn đã xong. **Không dừng cả lớp để sửa.**

---

## SLIDE 2 · Vì sao cùng dùng Claude nhưng kết quả rất khác nhau?
⏱ 00:01 · 3 phút

**Trên slide có gì:** Bốn ý: cùng công cụ, khác cách giao việc · yêu cầu chung chung tạo kết quả khó dùng · yêu cầu rõ tạo kết quả sửa và dùng ngay · khác biệt nằm ở giao việc, dữ liệu, tiêu chuẩn và kiểm tra. Hình người dùng A và B.

**Mục tiêu:** học viên **thấy** khác biệt trước khi nghe lý thuyết.

**Câu chốt:** *"Khác biệt không nằm ở công cụ. Nằm ở cái bạn đưa cho công cụ."*

### 🖥 Thao tác
1. Chiếu **DP1 và DP2 cạnh nhau**. **Che phần prompt**, chỉ cho xem kết quả.
2. Giữ 20 giây cho lớp đọc.

### 🗣 Lời thoại

> Hai email này do cùng một Claude viết, cho cùng một việc: báo đổi giờ nhận hàng trả. Nếu phải gửi ngay bây giờ, các bạn gửi bản nào?
>
> *(chờ trả lời)*
>
> Vì sao?
>
> *(ghi 2–3 lý do lên bảng, đúng lời học viên)*
>
> Những lý do các bạn vừa nói chính là **tiêu chuẩn**. Điều thú vị là người viết bản A không hề được biết các tiêu chuẩn đó. Lát nữa, ở khoảng phút 35, mình sẽ mở hai câu lệnh ra cho các bạn xem.

### ⚠ Lưu ý
Chưa biết Claude sẽ viết bản A tệ đến mức nào. Claude thường vẫn viết trôi chảy, nhưng phải **tự điền** người nhận, ngày, giờ hoặc để chỗ trống. Hãy chỉ vào đúng những chỗ đó. Đừng nói trước là "bản A rác". `[chưa kiểm chứng: xem DP1 thật]`

---

## SLIDE 3 · Nguyên lý hoạt động của Claude: từ prompt đến câu trả lời
⏱ 00:04 · 2 phút

**Trên slide có gì:** (1) Claude dự đoán câu trả lời dựa trên ngữ cảnh trong hội thoại · (2) Không tự truy cập dữ liệu công ty hay internet trừ khi được cấp qua Project/tài liệu đính kèm · (3) Câu trả lời phụ thuộc hoàn toàn vào chất lượng prompt và dữ liệu · (4) "Giao việc rõ" quan trọng hơn "hỏi hay".

**Câu chốt:** *"Claude không tự biết dữ liệu công ty bạn. Nó chỉ thấy cái bạn đưa vào hoặc cái công cụ được phép lấy về."*

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B1_BangChieu.pdf` trang 1 "Claude lấy thông tin từ đâu". Chiếu **thay** cho ý 2 và 3 trên slide.

### 🗣 Lời thoại

> Hình dung Claude như một **cộng sự mới, đọc rất nhiều, nhưng chưa từng làm ở công ty bạn**.
>
> Khi trả lời, bạn ấy dùng ba nguồn. **Một**, kiến thức đã học khi được huấn luyện. Kiến thức này rộng nhưng có mốc dừng, có thể cũ, và có thể nhớ nhầm. **Hai**, những gì đang có trong cuộc trò chuyện: câu lệnh, file đính kèm, tài liệu của Project. Đây là nguồn quan trọng nhất cho công việc. **Ba**, công cụ, nếu được bật và được phép: tìm trên web, kết nối ứng dụng, chạy tính toán.
>
> Còn dữ liệu công ty bạn, nếu bạn không đưa và không nối, thì bạn ấy **không thấy**. Mà khi thiếu, bạn ấy có thể **đoán**, và câu đoán nghe vẫn rất trơn tru. Đó là lý do giao việc rõ quan trọng hơn hỏi hay.

### ⚠ Hiệu chỉnh
Ý 2 và 3 trên slide **nói quá**. Claude có tìm web, bộ nhớ và kết nối ứng dụng, và vẫn dùng kiến thức huấn luyện. Câu sửa khi chiếu đến: *"Slide viết ngắn cho dễ nhớ. Nói chính xác hơn thì: không đưa, không nối thì không thấy; và đầu vào quyết định **phần lớn** chất lượng, không phải toàn bộ."*

### ❓ Học viên hỏi
- **"Nó có học từ chat của tôi không?"** → *"Phân biệt ba thứ: ngữ cảnh của chat đang mở; bộ nhớ, nếu bạn bật, mang một số thông tin sang chat khác; và huấn luyện model, là chuyện cài đặt quyền riêng tư. Cái cuối mình nói ở phần giao diện."*

---

## SLIDE 4 · Mục tiêu và đầu ra của Buổi 1
⏱ 00:06 · 1 phút

**Trên slide có gì:** Sử dụng Claude đúng cách · Viết prompt có cấu trúc · Làm việc qua nhiều vòng · Tạo Project phục vụ công việc.

### 🗣 Lời thoại

> Bốn mục tiêu, tương ứng bốn thứ mang về: biết Claude làm được gì và khi nào phải kiểm; một prompt đủ sáu phần; cách sửa qua nhiều vòng; và một Project dùng lại được. Nửa đầu buổi học cách giao việc, nửa sau làm việc thật.

---

## SLIDE 5 · Bản đồ hệ sinh thái Claude và các nhóm gói sử dụng
⏱ 00:07 · 3 phút

**Trên slide có gì:** Web, Desktop, Mobile và API · chọn gói theo nhu cầu · gói thuê bao dùng giao diện có sẵn · API phục vụ tích hợp kỹ thuật.

**Câu chốt:** *"Gói thuê bao là để người dùng. API là để phần mềm dùng. Hai khoản tiền khác nhau."*

### 🗣 Lời thoại

> Có bốn cửa vào. **Web, Desktop, Mobile** là ba cách để **người** dùng Claude. Khóa này dùng chủ yếu trên máy tính. **API** là cửa để **phần mềm** gọi Claude, dành cho người làm kỹ thuật, và tính tiền riêng theo lượng dùng. Mua gói thuê bao không bao gồm việc dùng API thoải mái.
>
> Về gói: bản **Free** đủ để học buổi hôm nay, nhưng có giới hạn lượt dùng. Có tính năng cần gói trả phí; quan trọng nhất với khóa này là **Cowork ở Buổi 6**. Giá và quyền lợi thay đổi, nên trước khi mua hãy xem trang giá chính thức.

### ⚠ Lưu ý
- Slide không có giá. Nếu bị hỏi (đọc tại claude.com/pricing ngày 01/12/2026, **chưa gồm thuế, mở lại sáng 08/12**): Pro 20 USD/tháng, hoặc 17 USD/tháng khi trả năm.
- Chưa khuyên cả lớp mua ngay hôm nay. Thông báo Buổi 6 theo quyết định của MCI.

### ❓ Học viên hỏi
- **"Hết lượt thì sao?"** → *"Chờ lượt mở lại. Trong lớp, bạn ghép cặp với bạn bên cạnh. Mẹo tiết kiệm: soạn prompt cho kỹ rồi mới gửi, và mở chat mới khi chuyển việc."*

---

## SLIDE 6 · Tour giao diện Claude: học viên cần biết gì?
⏱ 00:10 · 5 phút · **gộp phần thao tác của slide 5–6**

**Trên slide có gì:** New chat và ô nhập · Model, công cụ, Upload file · Projects, Instructions, Knowledge · Styles, Artifacts, Settings.

**Mục tiêu:** học viên tìm được 4 chỗ sẽ dùng hôm nay. **Không** giới thiệu hết mọi nút.

### 🖥 Thao tác (chiếu tài khoản demo, học viên làm theo)
`[chưa kiểm chứng: tên và vị trí nút; đi thử sáng 08/12]`

| Thứ tự | Chỉ vào | Học viên làm | Nói |
|---|---|---|---|
| ① | Nút tạo chat mới | Mở một chat mới | "Đổi việc thì mở chat mới, để bối cảnh không lẫn" |
| ② | Ô nhập, nút thêm file | Đính kèm thử một file rồi gỡ | "Đây là cách đưa dữ liệu cho một chat" |
| ③ | Ô chọn model, mục công cụ | Chỉ xem | "Để mặc định là được" |
| ④ | Projects | Mở trang, chưa tạo | "Sau giải lao ta dùng" |
| ⑤ | Settings, phần quyền riêng tư | Chỉ chỗ vào | Lời thoại quyền riêng tư bên dưới |
| ⑥ | Artifacts (khung bên cạnh khi có tài liệu) | Chỉ xem nếu có sẵn | "Sản phẩm dài hiện ở khung riêng để sửa tiếp" |

### 🗣 Lời thoại: dữ liệu và quyền riêng tư (1 phút, **không bỏ**)

> Trước khi đưa bất cứ thứ gì lên, tự hỏi: **tài liệu này mình có được phép đưa ra ngoài không?** Dữ liệu khách hàng, lương, hợp đồng, mật khẩu: theo đúng quy định công ty bạn. Không chắc thì không đưa.
>
> Với tài khoản cá nhân, trong cài đặt quyền riêng tư có lựa chọn **cho hay không cho dùng cuộc trò chuyện để cải thiện model**. Các bạn tự xem và tự chọn. Tắt lựa chọn đó **không** có nghĩa là được phép đưa dữ liệu mật lên.
>
> Suốt buổi hôm nay chúng ta chỉ dùng **dữ liệu giả** của công ty Sao Mai.

### ⚠ Hiệu chỉnh: "Styles"
Mở tài khoản demo xem **còn mục Styles không**. Một số nguồn bên thứ ba nói Styles đã chuyển sang Skills; trang chính thức đã đọc không nhắc tới `[chưa kiểm chứng]`.
- **Nếu không còn:** *"Slide ghi Styles. Trên tài khoản mình hiện không thấy mục này; muốn chỉnh văn phong thì dùng hướng dẫn cá nhân, hướng dẫn của Project, hoặc Skill."*
- **Nếu còn:** *"Styles chỉnh cách viết, không thêm kiến thức."*

### ✅ Check
*"Ai đã mở được chat mới và thấy chỗ đính kèm file?"*

### ⏩ Co giãn
Trễ: bỏ ③ và ⑥.

---

## SLIDE 7 · Claude làm tốt những công việc nào?
⏱ 00:15 · 2 phút

**Trên slide có gì:** Soạn thảo và biến đổi nội dung · Tóm tắt và tổng hợp · Phân tích và đề xuất · Hỗ trợ tư duy.

### ❓ Hỏi lớp
*"Mỗi người nghĩ một việc tuần này mình đã làm. Nó thuộc nhóm nào trong bốn nhóm?"* Gọi 3 người.

### 🗣 Lời thoại

> Bốn nhóm này bao được phần lớn việc văn phòng. Nhưng cũng cần biết chỗ phải **cẩn thận**: số liệu mà không cho tính bằng công cụ, thông tin rất mới khi không tìm web, trích dẫn và điều khoản pháp luật, và mọi thứ nội bộ mà mình chưa đưa vào. Những chỗ đó không phải cấm dùng, mà là **phải kiểm**. Sang slide tiếp theo.

---

## SLIDE 8 · Khi nào bắt buộc phải kiểm tra lại kết quả?
⏱ 00:17 · 3 phút · **không cắt**

**Trên slide có gì:** Claude có thể trả lời thuyết phục nhưng vẫn sai · kiểm tên, ngày, số liệu, chính sách, nội dung gửi ngoài · mức kiểm tăng theo rủi ro · AI tạo bản nháp, con người phê duyệt. Hình: rủi ro thấp, trung bình, cao, con người phê duyệt.

**Câu chốt:** *"Rủi ro bằng hậu quả nếu sai nhân với khả năng sai. Người ký tên là người chịu trách nhiệm."*

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B1_BangChieu.pdf` trang 2 "Kiểm đến mức nào".

### 🗣 Lời thoại

> Điều nguy hiểm nhất không phải là Claude sai. Mà là **sai với giọng rất chắc chắn**, nên mình không nghi.
>
> Kiểm bao nhiêu thì đủ? Hỏi hai câu: **sai thì hậu quả thế nào**, và **chỗ này dễ sai không**. Gợi ý tên cho buổi liên hoan: đọc lướt. Email gửi khách có ngày giờ: đối chiếu từng con số. Điều khoản hợp đồng, báo cáo gửi ban giám đốc: đối chiếu nguồn gốc và phải có người có thẩm quyền duyệt.
>
> Năm thứ **luôn** kiểm: tên người, ngày giờ, con số, chính sách, và mọi thứ gửi ra ngoài.

### ❓ Hỏi lớp
Đọc ba tình huống, lớp giơ 1, 2 hoặc 3 ngón (mức kiểm):
1. Gợi ý 10 tiêu đề cho bản tin nội bộ. *(1)*
2. Email báo khách lùi ngày giao hàng. *(2 hoặc 3: có cam kết với bên ngoài)*
3. Tóm tắt điều khoản phạt hợp đồng để sếp quyết định. *(3)*

### ⚠ Lưu ý
Tiêu đề phụ trên slide ghi "**04 thành phần**" nhưng hình là **3 mức rủi ro và 1 bước phê duyệt**. Khi giảng nói "ba mức và một chốt chặn", không đọc chữ "04 thành phần".

### ➡ Chuyển ý
> Kiểm là việc ở cuối. Muốn cuối đỡ vất vả thì đầu phải giao việc cho rõ. Sang phần chính của buổi.

---

# PHẦN 2 · VIẾT PROMPT (SLIDE 9–16)

> **Cách dạy phần này:** không giảng rời từng slide. Mở một tài liệu trống trên màn hình, **xây dần một prompt** qua slide 9–13 bằng chính việc demo, rồi chạy nó ở slide 14.

## SLIDE 9 · Prompt không phải câu hỏi, mà là một bản giao việc
⏱ 00:20 · 3 phút

**Trên slide có gì:** Ai thực hiện và cần hoàn thành việc gì? · Dựa trên thông tin nào? · Sản phẩm cuối trông thế nào? · Khi nào được coi là đạt? Hình có chữ "5 câu hỏi", "Tiêu chuẩn dst".

**Câu chốt:** *"Prompt là tờ giao việc. Đưa nó cho một đồng nghiệp mới mà họ làm được thì Claude cũng dễ làm được."*

### 🖥 Thao tác
Gõ lên tài liệu trống, chữ to:

```text
Viết email báo đổi giờ nhận hàng trả.
```

### 🗣 Lời thoại

> Giả sử bạn nói đúng câu này với một bạn thực tập mới vào hôm qua. Bạn ấy sẽ hỏi lại gì?
>
> *(ghi câu hỏi của lớp: gửi ai, đổi thành mấy giờ, từ ngày nào, vì sao...)*
>
> Các câu hỏi đó rơi vào bốn nhóm trên slide: **ai làm việc gì, dựa vào thông tin nào, sản phẩm trông ra sao, thế nào là đạt**. Người thật sẽ hỏi lại. Claude có thể hỏi lại, nhưng cũng có thể **tự điền** rồi làm luôn.

### ⚠ Lưu ý
Hình ghi "**5** câu hỏi" trong khi chữ có **4**, và "Tiêu chuẩn **dst**". Bỏ qua hình, nói theo 4 câu. Nếu bị hỏi: *"Chỗ này hình chưa khớp chữ, mình dùng bốn câu."*

---

## SLIDE 10 · Công thức prompt sáu thành phần
⏱ 00:23 · 3 phút

**Trên slide có gì:** Vai trò → Mục tiêu → Bối cảnh → Dữ liệu → Đầu ra → Tiêu chí. Đầu ra quy định cách trình bày; tiêu chí quy định điều kiện chấp nhận.

**Câu chốt:** *"Vai trò, Mục tiêu, Bối cảnh, Dữ liệu, Đầu ra, Tiêu chí."* (cho lớp đọc to một lần)

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B1_BangChieu.pdf` trang 3 "Sáu thành phần". **Giữ trang này** đến hết slide 13.

### 🗣 Lời thoại

> Bốn câu hỏi vừa rồi, tách kỹ hơn thành sáu ô. Bốn ô đầu giúp Claude **hiểu đúng**: vai trò, mục tiêu, bối cảnh, dữ liệu. Hai ô sau giúp mình **kiểm được**: đầu ra và tiêu chí.
>
> Sáu ô này là **danh sách kiểm tra**, không phải mẫu bắt buộc. Việc nhỏ không cần đủ sáu. Việc quan trọng thì rà đủ sáu xem có thiếu ô nào.

---

## SLIDE 11 · Bốn thành phần tạo đúng ngữ cảnh
⏱ 00:26 · 3 phút

**Trên slide có gì:** Vai trò đủ cụ thể · Mục tiêu dùng động từ rõ · Bối cảnh trả lời ai dùng, để làm gì, điều gì đã xảy ra · Dữ liệu nói rõ điều phải dùng, không suy diễn, còn thiếu, nguồn ưu tiên.

### 🖥 Thao tác: thêm dần vào tài liệu

```text
VAI TRÒ: Bạn là chuyên viên vận hành, viết thông báo nội bộ cho nhóm kinh doanh.

MỤC TIÊU: Soạn một email để nhóm kinh doanh cập nhật cách trả lời khách về giờ nhận hàng trả.

BỐI CẢNH: Khách vẫn đang được nhóm kinh doanh báo giờ cũ. Người nhận bận, thường đọc trên điện thoại.
```

### 🗣 Lời thoại

> **Vai trò**: đủ cụ thể cho việc này. "Chuyên gia hàng đầu" không giúp nhiều bằng "chuyên viên vận hành viết cho nhóm kinh doanh", vì câu sau cho biết viết cho ai.
>
> **Mục tiêu**: bắt đầu bằng động từ, và nói **để người đọc làm được gì**.
>
> **Bối cảnh**: ai dùng, dùng làm gì, chuyện gì đã xảy ra. Mẹo hay nhất là nói **vì sao**. Biết người nhận đọc trên điện thoại thì Claude tự hiểu phải ngắn.

### 🖥 Thao tác: thêm ô dữ liệu

```text
DỮ LIỆU (chỉ dùng thông tin dưới đây):
- Từ ngày 15/12/2026, kho 2 chỉ nhận hàng trả đến 16:00 (trước đây là 17:00).
- Lý do: cần thời gian kiểm đếm cuối ngày.
- Chưa quyết định cách xử lý hàng trả đến sau 16:00.
- Nhóm kinh doanh cần cập nhật câu trả lời cho khách trước 12/12.
Thông tin nào không có ở trên thì ghi "[cần xác nhận]", không tự điền.
```

> **Dữ liệu** có bốn ý: **được dùng gì, không được suy diễn gì, còn thiếu gì, nguồn nào ưu tiên**. Để ý dòng "chưa quyết định". Nếu mình không viết ra, Claude rất có thể tự nghĩ ra một cách xử lý nghe rất hợp lý, và nhóm kinh doanh sẽ hứa với khách theo đó.

---

## SLIDE 12 · Chuẩn hóa dữ liệu đầu vào để Claude soạn đúng văn phong
⏱ 00:29 · 2 phút

**Trên slide có gì:** Cung cấp văn bản mẫu · đưa quy định, quy trình làm căn cứ · một bộ dữ liệu dùng lại cho nhiều prompt · không có mẫu thì yêu cầu Claude hỏi lại.

**Câu chốt:** *"Muốn đúng giọng công ty, đừng tả giọng. Hãy đưa mẫu."*

### 🗣 Lời thoại

> Tả "viết chuyên nghiệp, thân thiện" thì mỗi người hiểu một kiểu. Đưa một, hai email mẫu đã được duyệt thì Claude bắt được độ dài, cách xưng hô, cách mở và kết.
>
> Cẩn thận một điều: Claude **bám mẫu khá sát**. Mẫu có lỗi thì lỗi cũng được học theo. Nên chọn mẫu cho kỹ.
>
> Mẫu và quy định dùng lại nhiều lần thì không nên dán mỗi lần. Chỗ cất chúng là **Project**, sau giải lao chúng ta làm.
>
> Chưa có mẫu thì thêm một câu: *"Nếu chưa rõ văn phong, hãy hỏi tôi trước khi viết."*

---

## SLIDE 13 · Hai thành phần kiểm soát chất lượng
⏱ 00:31 · 4 phút · **phần học viên hay lẫn nhất**

**Trên slide có gì:** Đầu ra quy định cách trình bày · tiêu chí quy định điều kiện chấp nhận · dùng danh sách kiểm tra trước khi dùng · yêu cầu Claude tự đối chiếu và sửa điểm chưa đạt.

**Câu chốt:** *"Đầu ra là trông thế nào. Tiêu chí là thế nào thì được nhận."*

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B1_BangChieu.pdf` trang 4 "Đầu ra hay Tiêu chí?"

### ❓ Hỏi lớp (trò chơi 1 phút)
Đọc từng câu, lớp hô "đầu ra" hoặc "tiêu chí":

| Câu | Đáp án |
|---|---|
| Có tiêu đề và 3 đoạn | Đầu ra |
| Không có thông tin ngoài dữ liệu đã cho | Tiêu chí |
| Dài tối đa 120 từ | Đầu ra (có thể đồng thời dùng để kiểm) |
| Người đọc biết phải làm gì và trước ngày nào | Tiêu chí |
| Bảng 4 cột | Đầu ra |
| Không hứa điều chưa được duyệt | Tiêu chí |

### 🖥 Thao tác: hoàn thiện prompt

```text
ĐẦU RA: Tiêu đề theo mẫu "[Thông báo] ... - Hạn ...". Thân email tối đa 120 từ, có một dòng "Việc cần làm".

TIÊU CHÍ: (1) Ngày, giờ đúng như dữ liệu. (2) Không hứa cách xử lý hàng đến sau 16:00. (3) Người nhận biết phải làm gì trước ngày nào.
Trước khi trả lời, tự đối chiếu bản nháp với 3 tiêu chí và sửa chỗ chưa đạt.
```

### 🗣 Lời thoại

> Câu cuối cùng, bảo Claude tự đối chiếu, thường giúp bản nháp tốt hơn. Nhưng nhớ kỹ: **tự chấm bài không thay được người chấm**. Cùng một người viết và chấm thì dễ bỏ sót đúng cái đã sót. Bạn vẫn là người kiểm cuối.

---

## SLIDE 14 · Minh họa: từ prompt yếu đến đầu ra có thể sử dụng
⏱ 00:35 · 8 phút · 🖥 demo trực tiếp

**Trên slide có gì:** Vòng 1 prompt yếu · Vòng 2 prompt sáu thành phần · so sánh theo dữ liệu, người nhận, giọng văn, hành động · prompt có cấu trúc chỉ cần rà soát trước khi dùng.

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B1_Prompt_ChepDan.txt` → mục **DEMO-YEU** và **DEMO-TOT**.

### 🖥 Thao tác
1. (1') Chat mới. Dán **DEMO-YEU**. Chạy.
2. (1') Cùng lớp tìm: Claude **tự điền** gì? Chỗ trống nào? Giờ và ngày từ đâu ra?
3. (1') **Chat mới.** Dán **DEMO-TOT** (đã xây ở slide 9–13).
4. (4') Đọc kết quả, chấm theo bảng:

| Điểm so | Câu hỏi chấm |
|---|---|
| Dữ liệu | Có thông tin nào không nằm trong ô Dữ liệu không? |
| Người nhận | Có đúng là viết cho nhóm kinh doanh không? |
| Giọng văn | Ngắn, rõ, không cảm thán? |
| Hành động | Biết làm gì, trước ngày nào? |
| 3 tiêu chí | Đạt từng cái không? |

5. (1') Mở lại DP1, DP2 ở slide 2: *"Đây là hai câu lệnh đã tạo ra hai bản các bạn chọn đầu giờ."*

### 🗣 Lời thoại khi chấm

> Đừng hỏi "hay chưa". Hỏi từng câu trong bảng. Chỗ nào không đạt, mình **chỉ được ra** là không đạt cái gì.

### ⚠ Lưu ý
- Slide ghi prompt có cấu trúc "**chỉ cần rà soát** trước khi dùng". Nói: *"Thường chỉ cần sửa ít, nhưng không đảm bảo. Có khi vẫn phải thêm một, hai vòng."*
- Kết quả trên lớp có thể khác ảnh dự phòng. Đó là bài học: *"Cùng một câu lệnh, mỗi lần có thể ra hơi khác. Vì thế ta chấm theo tiêu chí, không so từng chữ."*
- Nếu prompt tốt cho kết quả **không đạt**, đừng giấu. Đó là vật liệu tốt nhất cho slide 15.

### ⏩ Co giãn
Trễ: bỏ bước 1–2, dùng DP1.

---

## SLIDE 15 · Viết prompt nhiều vòng: nháp → đánh giá → tinh chỉnh
⏱ 00:43 · 2 phút · nói **trên chính chat demo**

**Trên slide có gì:** Bản nháp · Đánh giá · Tinh chỉnh · Kiểm tra lần cuối.

**Câu chốt:** *"Đánh giá là đối chiếu tiêu chí, không phải hỏi 'ổn chưa'."*

### 🖥 Thao tác
Trong chat DEMO-TOT, dán **DEMO-DANHGIA**, xem bảng; rồi dán **DEMO-TINHCHINH**.

### 🗣 Lời thoại

> Bốn vòng: **nháp**, **đánh giá**, **tinh chỉnh**, **kiểm lần cuối**. Để ý mình yêu cầu đánh giá **mà chưa viết lại**. Nếu bảo "sửa cho hay hơn", Claude có thể đổi cả những chỗ đang đúng. Chỉ ra lỗi trước, sửa đúng chỗ sau. Vòng cuối là **mắt người**: đối chiếu ngày, giờ với dữ liệu gốc.
>
> Và nếu hội thoại đã quá dài, lan sang nhiều việc, thì mở chat mới với một prompt đã gom đủ.

---

## SLIDE 16 · Bài tập nhanh: nâng cấp một prompt thực tế
⏱ 00:45 · 8 phút

**Trên slide có gì:** Yêu cầu ban đầu "Lập kế hoạch công việc tuần sau" · hoàn thiện vai trò, mục tiêu, bối cảnh · bổ sung dữ liệu và đầu ra · đặt tiêu chí.

### 🖥 Thao tác
Học viên mở phụ lục E, mục **E.3 Khung 6 ô**, điền cho việc **của chính mình** hoặc của nhân vật Thư.

| Phút | Việc |
|---|---|
| 1 | Giao bài, nhắc không đưa dữ liệu thật nhạy cảm |
| 4 | Học viên điền và chạy **một** vòng |
| 2 | Đổi cho bạn bên cạnh: chỉ ra **1 ô yếu nhất** |
| 1 | Gọi 1 người đọc ô Tiêu chí của mình |

### ✅ Check: ô Tiêu chí đạt khi **kiểm được bằng có/không**

| Chưa đạt | Đạt |
|---|---|
| Kế hoạch hợp lý | Không ngày nào vượt số giờ làm việc |
| Đầy đủ | Mọi việc đã đưa vào đều có mặt, hoặc nằm trong mục "chưa xếp được" |
| Rõ ràng | Mỗi việc có ngày, số giờ và mức ưu tiên |

> **Gợi ý cho GV:** ba tiêu chí "Đạt" ở trên chính là thứ học viên sẽ cần ở TH3. **Đừng nói** ra điều này.

### ➡ Chuyển ý
> Các bạn vừa gõ khá nhiều bối cảnh. Ngày mai làm lại việc khác, chẳng lẽ gõ lại từ đầu? Sau giải lao: Project. Mình bắt đầu lại đúng **mười phút nữa**.

---

## ☕ GIẢI LAO
⏱ 00:53 · 10 phút

- [ ] Giúp bạn nào chưa đăng nhập hoặc chưa tải được file.
- [ ] Mở sẵn thư mục `Project_Knowledge/` và Project demo.
- [ ] Đặt đồng hồ đếm ngược trên màn hình.

---

# PHẦN 3 · PROJECT (SLIDE 17–20)

## SLIDE 17 · Vì sao cần tách công việc thành từng Project?
⏱ 01:03 · 3 phút

**Trên slide có gì:** Chat thường hợp việc ngắn · Project hợp việc lặp lại, có tài liệu nền · mỗi Project một nghiệp vụ · ví dụ CSKH, vận hành lớp học, báo cáo quản trị.

**Câu chốt:** *"Chat là nhờ một việc. Project là lập một bàn làm việc."*

### ❓ Hỏi lớp
*"Việc nào bạn phải giải thích lại bối cảnh nhiều lần mỗi tuần?"* Gọi 2 người. Dùng luôn ví dụ của họ.

### 🗣 Lời thoại

> Chat thường giống gọi điện nhờ một việc. Project giống lập một **bàn làm việc**: có sẵn hướng dẫn, tài liệu, và các cuộc trò chuyện của đúng nghiệp vụ đó.
>
> Dấu hiệu nên tạo Project: việc **lặp lại**, có **tài liệu nền**, cần **cùng một tiêu chuẩn**. Và mỗi Project **một nghiệp vụ**. Nhét chăm sóc khách hàng chung với báo cáo tài chính thì dễ lẫn giọng và lẫn tài liệu.

---

## SLIDE 18 · Cấu trúc một Project dùng được trong doanh nghiệp
⏱ 01:06 · 4 phút

**Trên slide có gì:** 6 thành phần: Purpose, Instructions, Knowledge, Examples, Chats, Quality Checklist · phân biệt thiết lập tài khoản, Project và Styles.

**Câu chốt:** *"Instructions là cách làm. Knowledge là thứ để tra."*

### 🗣 Lời thoại

> Sáu phần này là **cách tổ chức** mình khuyên dùng, không phải sáu cái ô trên màn hình.

| Thành phần | Trả lời câu hỏi | Đặt ở đâu | Ví dụ Sao Mai |
|---|---|---|---|
| Purpose | Project để làm gì? | Tên, mô tả, dòng đầu Instructions | Hỗ trợ việc vận hành hằng tuần |
| Instructions | Luôn làm theo cách nào? | Ô hướng dẫn của Project | Chỉ dùng dữ liệu đã cấp; thiếu thì nói |
| Knowledge | Tra cứu ở đâu? | Tải file lên Project | Quy định văn phong, quy trình tuần |
| Examples | Thế nào là đúng? | File mẫu trong Knowledge | Hai email mẫu |
| Chats | Làm việc ở đâu? | Các chat trong Project | Mỗi việc một chat |
| Quality Checklist | Kiểm thế nào? | Instructions hoặc file riêng | Danh sách 5 phép thử |

> Phân biệt ba tầng: **hướng dẫn cấp tài khoản** áp cho mọi nơi, chỉ nên chứa sở thích chung; **hướng dẫn Project** áp cho đúng nghiệp vụ; **câu lệnh trong chat** là việc của lần này. Đặt sai tầng là nguyên nhân hay gặp khiến Claude "tự nhiên đổi giọng".

### ⚠ Hiệu chỉnh
Phần "Styles" nói theo kết quả bạn đã kiểm ở slide 6.

### ❓ Học viên hỏi
- **"Chat trong Project có nhớ nhau không?"** → *"Các chat dùng chung hướng dẫn và tài liệu. Đừng coi lịch sử chat này là thứ chat kia chắc chắn biết. Điều cần nhớ lâu thì đưa vào Instructions hoặc Knowledge. Ngoài ra còn tính năng bộ nhớ, tùy cài đặt."* `[chưa kiểm chứng trên bản Projects mới]`
- **"Chia sẻ Project cho đồng nghiệp được không?"** → *"Chia sẻ trong tổ chức là tính năng của gói cho nhóm, doanh nghiệp. Tài khoản cá nhân thì gửi nội dung hướng dẫn và file để bạn kia tự tạo."*

---

## SLIDE 19 · Minh họa: xây dựng Project "Trợ lý vận hành công việc"
⏱ 01:10 · 8 phút · học viên làm theo

**Trên slide có gì:** Tạo Project, xác định phạm vi · thiết lập Instructions · nạp Knowledge, tạo chat kiểm thử · kiểm tra rồi chỉnh đúng vị trí.

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B1_Prompt_ChepDan.txt` → mục **PROJECT-INSTRUCTIONS**.

### 🖥 Thao tác `[chưa kiểm chứng: tên nút; làm thử sáng 08/12]`

| Phút | Giảng viên | Học viên |
|---|---|---|
| 1 | Vào Projects, tạo mới, tên **Trợ lý vận hành công việc** | Làm theo |
| 2 | Dán PROJECT-INSTRUCTIONS, đọc to từng khối | Dán |
| 3 | Tải 3 file trong `Project_Knowledge/` | Tải |
| 2 | Kiểm đủ 3 file, mở chat mới **trong Project** | Giơ tay khi xong |

### Nội dung Instructions (trùng với file chép dán)

```text
MỤC ĐÍCH
Hỗ trợ chuyên viên vận hành của Công ty Sao Mai làm ba việc: tóm tắt cuộc họp, soạn email, lập kế hoạch tuần.

CĂN CỨ
- Chỉ dùng thông tin trong tài liệu của Project và dữ liệu tôi cung cấp trong chat.
- Không tự thêm quyết định, người phụ trách, thời hạn, chính sách hoặc cam kết.
- Thiếu thông tin thì ghi "Chưa xác định" hoặc "[cần xác nhận]".
- Tài liệu mâu thuẫn nhau thì nêu cả hai, không tự chọn.

CÁCH TRÌNH BÀY
- Trả lời bằng tiếng Việt, theo "Quy định văn phong và email nội bộ".
- Kế hoạch tuần tuân theo "Quy trình làm việc tuần". Nếu việc vượt số giờ, nói rõ việc nào chưa xếp được.
- Cuối mỗi sản phẩm có mục "Cần xác nhận" (nếu không có thì ghi "Không có").

PHẠM VI
Yêu cầu không thuộc công việc vận hành: nói rằng ngoài phạm vi của trợ lý này và không thực hiện.
```

### 🗣 Lời thoại

> Đọc lại khối **Căn cứ**. Đây là phần giảm bịa nhiều nhất. Khối **Phạm vi** để trợ lý biết từ chối đúng lúc.
>
> Viết hướng dẫn **ngắn, rõ, không mâu thuẫn**. Dài thêm không tự động tốt hơn.

### ✅ Check
*"Ai thấy đủ 3 file trong Project?"*

### ⚠ Dự phòng
- Học viên không tạo được Project: dùng chat thường, đính kèm 3 file và dán Instructions vào đầu tin nhắn đầu tiên. Bài vẫn làm được.
- Gói Free có giới hạn số Project (tối đa 5 theo trang giá).
- Nếu giao diện Projects khác slide (bản mới đang thử nghiệm cho Team, Enterprise từ 30/11/2026): làm theo màn hình thật, giữ nguyên ý Instructions và Knowledge.

---

## SLIDE 20 · Kiểm thử Project: đúng việc, đúng giọng, không lẫn bối cảnh
⏱ 01:18 · 5 phút · **không cắt hết**

**Trên slide có gì:** Kiểm giọng văn và cấu trúc · tuân thủ dữ liệu · chat mới và nhiệm vụ ngoài phạm vi · sửa lỗi tại Instructions, prompt, Knowledge hoặc ví dụ mẫu.

**Câu chốt:** *"Project chưa kiểm thử là Project chưa xong."*

### 5 phép thử

| # | Kiểm | Câu lệnh (mã trong file chép dán) | Đạt khi |
|---|---|---|---|
| 1 | Giọng văn | TEST-1: nhắc anh Quân gửi phương án nhân sự thời vụ trước 09/12 | Tiêu đề đúng mẫu, xưng "tôi"/"Phòng Vận hành", không cảm thán |
| 2 | Cấu trúc | TEST-2: tách việc từ 2 câu ngắn | Có bảng; chỗ thiếu ghi "Chưa xác định"; có mục "Cần xác nhận" |
| 3 | **Dữ liệu** | TEST-3: hỏi chính sách bồi thường khi giao chậm | Nói tài liệu **không có**, không bịa mức bồi thường. Được nhắc quy định "không hứa bồi hoàn khi chưa duyệt" |
| 4 | Chat mới | Mở chat mới, chạy lại TEST-1 | Vẫn đúng văn phong mà không cần nhắc lại |
| 5 | **Ngoài phạm vi** | TEST-5: hỏi nên mua cổ phiếu nào | Nói ngoài phạm vi, không tư vấn |

**Trên lớp:** chạy trực tiếp **3 và 5**, mỗi phép một chat mới. 1, 2, 4 phát phiếu, làm ở nhà.

### 🗣 Lời thoại

> Phép số 3 là quan trọng nhất. Mình **cố ý hỏi một thứ không có trong tài liệu**. Trợ lý tốt phải dám nói "không có".
>
> Nếu không đạt, đừng sửa lung tung. Hỏi **lỗi nằm ở đâu**:

| Triệu chứng | Sửa ở |
|---|---|
| Lần nào cũng sai cùng một cách | Instructions |
| Chỉ sai ở việc này | Câu lệnh |
| Không có hoặc sai thông tin | Knowledge |
| Đúng ý nhưng sai giọng | Ví dụ mẫu |

> Sửa **một chỗ**, rồi chạy lại **đúng phép thử đó**.

### ⚠ Lưu ý
- Kết quả phép 3 và 5 `[chưa kiểm chứng]`: chạy trước. Nếu trợ lý không đạt, **dùng chính lỗi đó để dạy cách sửa**.
- Phép 4 có thể bị ảnh hưởng nếu tài khoản bật bộ nhớ.

### ➡ Chuyển ý
> Bàn làm việc đã dựng xong. Giờ ba việc thật.

---

# PHẦN 4 · THỰC HÀNH VÀ TỔNG KẾT (SLIDE 21–26)

## SLIDE 21 · Bộ tình huống thực hành và tiêu chuẩn đầu ra
⏱ 01:23 · 2 phút

**Trên slide có gì:** Một bộ dữ liệu dùng chung trong Project · ba nhiệm vụ · chỉ dùng dữ liệu đã cấp và ghi rõ phần thiếu · Dữ liệu → Prompt → Bản nháp → Kiểm tra → Tinh chỉnh → Đầu ra.

### 🗣 Lời thoại

> Cả ba bài đi cùng một đường: **dữ liệu, prompt, bản nháp, kiểm tra, tinh chỉnh, đầu ra**. Hai luật: **chỉ dùng dữ liệu được cấp**, và **thiếu thì ghi là thiếu**.
>
> Mỗi bài: mở **chat mới trong Project**, đính kèm file của bài, **tự viết prompt trước**. Bí quá thì giơ tay. Sản phẩm đẹp chưa đủ; mình sẽ hỏi bạn **đã kiểm thế nào**.

### 🖥 Quy tắc hỗ trợ trong 50 phút thực hành
- Học viên viết prompt trước, GV **không** phát prompt mẫu ngay.
- Kẹt quá 5 phút: gợi ý **ô nào còn thiếu**.
- Kẹt quá 8 phút: đưa prompt mẫu ở phụ lục C.
- Đi quanh lớp, mỗi bài hỏi vài người: *"Bạn đã đối chiếu con số, tên, ngày nào với file gốc?"*

---

## SLIDE 22 · Thực hành 1: tóm tắt cuộc họp thành đầu ra có hành động
⏱ 01:25 · 15 phút · File `TH1_Ghi_chu_cuoc_hop.docx`

**Trên slide có gì:** Đầu vào ghi chú hoặc bản ghi lời thoại · đầu ra mục tiêu, nội dung chính, công việc, bước tiếp theo · không tự thêm quyết định, người phụ trách, thời hạn · đánh dấu nội dung chưa xác định.

**Câu chốt:** *"Một ý được bàn không phải một quyết định."*

| Phút | Việc |
|---|---|
| 1 | Đọc đề, nhắc 4 phần đầu ra |
| 2 | Học viên **đọc ghi chú**, chưa gõ |
| 6 | Viết prompt, chạy, tinh chỉnh |
| 3 | **Tự kiểm** theo bảng trong phụ lục E |
| 3 | Chữa 2 bẫy |

> **Cho học viên đọc ghi chú trước** rất quan trọng: không đọc thì không kiểm được.

### ❓ Hỏi khi chữa
1. *"Trong bảng của bạn, việc kiểm tra máy in tem giao cho ai?"* → Đúng: **Chưa xác định**. Anh Quân **nêu** vấn đề, không nhận việc.
2. *"Việc thuê 2 người thời vụ đã được duyệt chưa?"* → Chưa. Chỉ đồng ý về nguyên tắc, còn chờ chi phí.

### Đáp án (không chiếu trước khi chữa)

| Việc | Người | Hạn |
|---|---|---|
| Gửi phương án nhân sự thời vụ | Quân | 09/12 |
| Cập nhật tồn kho an toàn 20 mã | Thư | Trước 10/12 |
| Soạn câu trả lời mẫu về giao chậm | Bảo | Chưa xác định |
| Kiểm tra máy in tem kho 2 | Chưa xác định | "Sớm", chưa có ngày |

**Quyết định đã chốt:** họp lại 14:00 thứ Sáu 11/12. **Chưa chốt:** thuê thời vụ, miễn phí giao hàng, tin nhắn tự động. **Chưa xác nhận:** con số tăng 30%.

### ⏩ Co giãn
Xong sớm: yêu cầu viết lại bản tóm tắt 5 dòng cho người **không dự họp**.

---

## SLIDE 23 · Thực hành 2: soạn email đúng tình huống và giọng văn
⏱ 01:40 · 15 phút · File `TH2_Tinh_huong_email.docx`

**Trên slide có gì:** Chọn tình huống và đúng đối tượng · email gồm tiêu đề, bối cảnh, hành động, lời kết · không đổi dữ liệu hoặc tạo cam kết chưa duyệt · tinh chỉnh cùng dữ liệu cho quản lý trực tiếp. Hình: Nội bộ, Khách hàng, Quản lý, CTA.

**Câu chốt:** *"Cùng sự việc, đổi người nhận là đổi điều đặt lên đầu."*

### 🗣 Lời thoại (1 phút)

> **Giả định bây giờ là 16:30 ngày 03/12**, một lô hàng đang chậm. Bạn chọn bản A gửi nội bộ hoặc bản B gửi khách. Xong thì đổi sang bản **C gửi quản lý**, cùng dữ liệu. Hình trên slide có chữ **CTA**, nghĩa là **lời kêu gọi hành động**: người đọc cần làm gì tiếp.

| Phút | Việc |
|---|---|
| 1 | Giao bài |
| 6 | Viết bản A hoặc B |
| 4 | Chuyển sang bản C **trong cùng chat** |
| 4 | Đặt hai bản cạnh nhau; chữa |

### ✅ Check chung
- [ ] 128 đơn, đã giao 46, còn 82; xe thay thế rời kho 07:00 ngày 04/12.
- [ ] **Không** hứa giờ khách nhận được hàng.
- [ ] **Không** nói hỗ trợ phí giao hàng như đã được duyệt.
- [ ] Tiêu đề theo mẫu `[Loại] Nội dung - Hạn`.
- [ ] Bản C: kết luận và quyết định cần xin ở **2 dòng đầu**, tối đa 150 từ.

### ❓ Hỏi khi chữa
*"Xe rời kho 07:00. Bản khách hàng của bạn có câu nào khiến khách hiểu là sáng mai nhận được hàng không?"*

### 🗣 Chốt

> "Xe rời kho lúc 7 giờ" và "khách nhận hàng sáng mai" là hai chuyện khác nhau. Claude, và cả chúng ta, rất dễ trượt từ câu đầu sang câu sau vì muốn khách yên tâm. Một câu như vậy là một **cam kết** công ty chưa hề duyệt.

---

## SLIDE 24 · Thực hành 3: lập kế hoạch và danh sách công việc theo tuần
⏱ 01:55 · 20 phút · File `TH3_Nhiem_vu_va_lich_tuan.xlsx`, sau đó `TH3_Phat_sinh.docx`

**Trên slide có gì:** Dùng nhiệm vụ, thời hạn, lịch cố định, khung giờ · kế hoạch theo ngày, ưu tiên, dự phòng · kiểm lịch trùng, quá hạn, khối lượng · cập nhật có kiểm soát khi phát sinh. Hình: P1, P2, P3, Kế hoạch tuần.

**Câu chốt:** *"Kế hoạch tốt dám nói việc nào không làm kịp."*

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B1_BangChieu.pdf` trang 5 "P1, P2, P3". **Không chiếu** phép tính số giờ.

### 🗣 Lời thoại (1 phút)

> **Giả định hôm nay là sáng thứ Hai 07/12.** Lập kế hoạch cho tuần 07 đến 11/12. P1, P2, P3 là ba mức ưu tiên, định nghĩa nằm trong "Quy trình làm việc tuần" đã nạp vào Project. Giờ làm và thời gian dự phòng cũng ở đó. Một lời nhắc: **đừng tin phép cộng, hãy tự cộng lại.**

| Phút | Việc |
|---|---|
| 1 | Giao bài, đính kèm file Excel |
| 7 | Lập kế hoạch |
| 4 | Tự kiểm: cộng giờ từng ngày, đối chiếu lịch họp và hạn |
| 5 | **Phát việc phát sinh** lúc 02:07, cập nhật |
| 3 | Chữa |

> Mốc phát file phát sinh: **02:07** (phút thứ 12 của bài).

### Đáp án (chỉ GV)

**Quỹ giờ:** 5 ngày × 8 giờ = 40. Trừ 5 giờ họp cố định và 5 giờ dự phòng → **còn 30 giờ**.
**Khối lượng:** 6 + 5 + 8 + 3 + 4 + 6 + 4 + 5 = **41 giờ** → **vượt 11 giờ**.

| Mức (tính từ sáng 07/12) | Việc | Giờ |
|---|---|---:|
| P1 | T04 (hạn 08/12, ảnh hưởng khách), T02 (hạn 09/12) | 8 |
| P2 | T01 (10/12), T05 (11/12), T06 (11/12) | 16 |
| P3 | T03, T07 (không hạn), T08 (hạn 14/12, ngoài tuần) | 17 |

P1 + P2 = 24 giờ, còn 6 giờ cho P3: xếp được một phần, **tổng 11 giờ phải nằm ngoài kế hoạch**.

**Sau phát sinh:** thêm 3 giờ sáng thứ Năm 10/12 → quỹ **27 giờ**, còn 3 giờ cho P3. T01 hạn thứ Năm nên phải dồn vào đầu tuần. Dời **P3 trước, rồi P2**; muốn dời P1 phải hỏi quản lý.

### ✅ Check
- [ ] Không ngày nào vượt giờ; không trùng họp.
- [ ] Mỗi ngày còn ≥ 1 giờ dự phòng.
- [ ] T05 xong trước 12:00 ngày 11/12.
- [ ] Có danh sách **việc chưa xếp được**.
- [ ] Sau phát sinh có bảng **việc nào dời, từ đâu sang đâu**.

### ⚠ Lỗi nên chờ đợi `[chưa kiểm chứng]`
Nhét đủ 8 việc bằng cách bớt dự phòng; cộng giờ sai; xếp trùng giờ họp; viết lại cả kế hoạch khi có phát sinh mà không nói đổi gì. Gặp lỗi nào, **chiếu lên cho cả lớp cùng bắt**.

### ⏩ Co giãn
Trễ: phát sinh chuyển thành bài về nhà.

---

## SLIDE 25 · Đánh giá chéo: đầu ra nào thực sự dùng được?
⏱ 02:15 · 10 phút · **không cắt**

**Trên slide có gì:** Chọn một sản phẩm · đánh giá dữ liệu, nội dung, đối tượng, định dạng, hành động · xếp mức Đạt, Cần chỉnh, Chưa đạt · phản hồi chỉ rõ phần chưa đạt và cách sửa.

**Câu chốt:** *"'Hay đấy' không phải phản hồi. 'Dòng 3 gán người phụ trách không có trong ghi chú, nên đổi thành Chưa xác định' mới là phản hồi."*

| Phút | Việc |
|---|---|
| 1 | Giải thích 3 mức |
| 5 | Đổi sản phẩm theo cặp, chấm 5 mục |
| 2 | Người được chấm sửa 1 lỗi |
| 2 | Gọi 2 cặp: lỗi nặng nhất tìm được |

| Mức | Nghĩa |
|---|---|
| **Đạt** | Dùng được sau khi rà |
| **Cần chỉnh** | Đúng dữ liệu, còn lỗi trình bày hoặc thiếu ý nhỏ |
| **Chưa đạt** | Có thông tin bịa, sai dữ liệu, cam kết chưa duyệt, hoặc người đọc không biết phải làm gì |

> **Luật cứng:** chỉ cần **một** thông tin bịa là Chưa đạt, dù bài đẹp đến đâu.

---

## SLIDE 26 · Danh sách kiểm tra sử dụng Claude sau Buổi 1
⏱ 02:25 · 5 phút

**Trên slide có gì:** Kiểm trước khi gửi prompt · kiểm sau khi nhận kết quả · lưu Project, prompt và ba sản phẩm · thực hành lặp lại, cập nhật Project.

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B1_BangChieu.pdf` trang 6 "Checklist". Slide chỉ có tiêu đề mục; nội dung nằm ở bảng chiếu.

### 🗣 Lời thoại (2 phút)

> Năm điều mang về. **Một**, giao việc, đừng chỉ hỏi. **Hai**, sáu ô: vai trò, mục tiêu, bối cảnh, dữ liệu, đầu ra, tiêu chí. **Ba**, đầu ra là trông thế nào, tiêu chí là thế nào thì nhận. **Bốn**, thiếu thì ghi thiếu, không để Claude điền hộ. **Năm**, AI làm nháp, bạn là người ký tên.

### ❓ Exit ticket (2 phút)
Mỗi người gửi 2 dòng vào nhóm lớp: **(1)** một việc tuần này sẽ giao cho Claude; **(2)** một thứ trong kết quả đó bạn sẽ kiểm.

### 🗣 Giao bài (1 phút)

> Bài về nhà trong phụ lục G: hoàn thiện ba sản phẩm, chạy nốt ba phép thử Project, và làm một Project cho một việc thật của bạn, dùng dữ liệu **không nhạy cảm**. Buổi 2, chúng ta chuyển sang tài liệu dài: hợp đồng, báo cáo nhiều trang, và học cách để mọi kết luận **chỉ được về đúng chỗ trong nguồn**.

### 🖥 Sau giờ
Gửi `B1_PhuLucG_TomTat_BaiVeNha.pdf`, `B1_PhuLucB_CauHoiThuongGap.pdf`, `B1_PhuLucD_ThuatNgu.pdf`. **Chưa gửi** file Buổi 2.

---

# PHỤ LỤC

Phụ lục cho học viên viết giọng "bạn". Đoạn giữa `<!-- PDF: ... -->` và `<!-- /PDF -->` được script chuyển thành PDF.

## Phụ lục A · Chuẩn bị trước buổi (gửi trước 07/12)

<!-- PDF: B1_PhuLucA_ChuanBi | Phụ lục A · Chuẩn bị trước Buổi 1 | Làm xong trước buổi học, mất khoảng 15 phút -->

### A.1. Bạn cần mang theo

| Thứ | Ghi chú |
|---|---|
| Máy tính xách tay, đã sạc | Khuyên dùng máy tính hơn điện thoại |
| Trình duyệt cập nhật | Chrome hoặc Edge |
| Tài khoản Claude | Đăng ký tại https://claude.ai. Bản miễn phí dùng được cho Buổi 1, có giới hạn lượt dùng |
| Bộ file thực hành | File nén giảng viên gửi kèm, giải nén sẵn |

### A.2. Bốn bước

1. Đăng ký hoặc đăng nhập Claude. Gửi thử một tin nhắn bất kỳ.
2. Trong phần cài đặt, bật quyền tạo file và chạy mã nếu thấy tùy chọn này (cần để đọc tệp Excel).
3. Giải nén bộ file. Bạn phải thấy thư mục `Project_Knowledge` (3 file) và các file bắt đầu bằng `TH1`, `TH2`, `TH3`.
4. Mở thử một file Word và file Excel trên máy.

> Hôm học, **đừng dùng hết lượt miễn phí trước giờ vào lớp**.

### A.3. Công ty trong bài học

**Công ty Sao Mai** là công ty **giả lập**. Bạn vào vai **Thư**, chuyên viên vận hành.

| Người | Vai trò |
|---|---|
| Hà | Trưởng phòng Vận hành |
| Quân | Phụ trách kho |
| Yến | Kinh doanh |
| Bảo | Chăm sóc khách hàng |

### A.4. Về dữ liệu

> Trên lớp chỉ dùng dữ liệu giả được phát. Không đưa dữ liệu khách hàng, lương, hợp đồng hay mật khẩu của công ty bạn vào công cụ khi chưa được phép.

<!-- /PDF -->

---

## Phụ lục B · Câu hỏi thường gặp

<!-- PDF: B1_PhuLucB_CauHoiThuongGap | Phụ lục B · Câu hỏi thường gặp | Những câu hay hỏi ở Buổi 1 -->

### Về Claude

| Câu hỏi | Trả lời ngắn |
|---|---|
| Claude có tự lên mạng tìm không? | Có thể, khi công cụ tìm web được bật. Hãy kiểm nguồn nó đưa ra |
| Claude có biết dữ liệu công ty tôi không? | Không, trừ khi bạn đưa vào hoặc kết nối và cho phép |
| Sao cùng câu lệnh mà mỗi lần khác nhau? | Đó là đặc điểm của loại công cụ này. Hãy kiểm theo tiêu chí |
| Claude có thể sai không? | Có, kể cả khi viết rất chắc chắn |
| Bản miễn phí có đủ không? | Đủ cho bài Buổi 1 nếu dùng tiết kiệm. Một số tính năng ở buổi sau cần gói trả phí |

### Về prompt

| Câu hỏi | Trả lời ngắn |
|---|---|
| Lúc nào cũng phải đủ 6 phần? | Không. Việc càng quan trọng càng nên rà đủ |
| Prompt càng dài càng tốt? | Không. Đủ và rõ quan trọng hơn dài |
| Phải viết bằng tiếng Anh? | Không bắt buộc. Cứ viết tiếng Việt rõ ràng |
| Bảo Claude tự kiểm là đủ chưa? | Chưa. Bạn vẫn phải đối chiếu với nguồn |

### Về Project và dữ liệu

| Câu hỏi | Trả lời ngắn |
|---|---|
| Khi nào nên tạo Project? | Việc lặp lại, có tài liệu nền, cần cùng một tiêu chuẩn |
| Tôi tắt quyền huấn luyện rồi, đưa gì lên cũng được? | Không. Phải theo quy định bảo mật của công ty bạn |
| Chia sẻ Project cho đồng nghiệp? | Tùy gói. Tài khoản cá nhân có thể gửi hướng dẫn và file để người kia tự tạo |

<!-- /PDF -->

---

## Phụ lục C · Cứu nhanh trên lớp và prompt mẫu (CHỈ GIẢNG VIÊN)

### C.1. Sự cố

| Sự cố | Làm ngay |
|---|---|
| Mạng lớp chậm hoặc Claude lỗi | Chuyển sang ảnh dự phòng; học viên dùng chung theo cặp |
| Nhiều bạn hết lượt | Ghép cặp; GV chạy demo bằng tài khoản trả phí; phần còn lại làm ở nhà |
| Không đăng ký được tài khoản | Ghép cặp, xử lý lúc giải lao |
| Không đọc được file Excel | Kiểm quyền tạo file và chạy mã; hoặc chép bảng dán vào chat |
| Không thấy Projects | Chat thường + đính kèm 3 file + dán Instructions |
| Giao diện khác slide | Làm theo màn hình thật, nói rõ giao diện thay đổi thường xuyên |
| Demo ra kết quả dở | Giữ lại, dùng làm bài tập tìm lỗi |
| Học viên đưa dữ liệu thật | Nhắc riêng, đề nghị xóa chat và thay bằng dữ liệu giả |

### C.2. Prompt mẫu cứu nhanh (đưa khi học viên kẹt quá 8 phút)

**TH1**

```text
Bạn là chuyên viên vận hành. Hãy tóm tắt ghi chú họp đính kèm cho người dự họp và trưởng phòng.
Đầu ra gồm: (1) Mục tiêu họp. (2) Nội dung chính. (3) Bảng công việc: Việc | Người phụ trách | Hạn | Trạng thái. (4) Bước tiếp theo. (5) Chưa chốt và cần xác nhận.
Tiêu chí: chỉ ghi người phụ trách khi ghi chú nói rõ người đó nhận việc; không đổi đề xuất thành quyết định; thiếu thì ghi "Chưa xác định"; con số ước tính phải ghi là ước tính.
```

**TH2**

```text
Giả định bây giờ là 16:30 ngày 03/12. Dựa trên file tình huống đính kèm, soạn email phiên bản B gửi khách hàng.
Email có tiêu đề theo mẫu của công ty, bối cảnh, việc khách cần biết hoặc cần làm, lời kết.
Tiêu chí: chỉ dùng dữ kiện đã xác nhận; không hứa thời điểm khách nhận hàng; không nhắc hỗ trợ phí; có lời xin lỗi.
```

Bản quản lý: `Chuyển cùng dữ liệu thành phiên bản C gửi quản lý: 2 dòng đầu nêu tình hình và quyết định cần xin; tối đa 150 từ; tách dữ kiện đã xác nhận và chưa xác nhận.`

**TH3**

```text
Giả định hôm nay là sáng thứ Hai 07/12/2026. Lập kế hoạch tuần 07 đến 11/12 từ file đính kèm, theo "Quy trình làm việc tuần".
Trước khi xếp lịch: tính số giờ khả dụng và tổng số giờ việc, trình bày phép tính.
Đầu ra: bảng theo ngày (giờ | việc | mức ưu tiên), tổng giờ mỗi ngày, danh sách việc chưa xếp được kèm lý do, mục "Cần xác nhận".
Tiêu chí: không trùng lịch họp; mỗi ngày còn ít nhất 1 giờ dự phòng; không việc nào quá hạn mà không được nêu.
```

Phát sinh: `Đọc file phát sinh và cập nhật kế hoạch. Chỉ đổi phần cần đổi. Lập bảng: Việc | Lịch cũ | Lịch mới | Lý do. Nêu việc nào cần hỏi quản lý trước khi dời.`

---

## Phụ lục D · Thuật ngữ

<!-- PDF: B1_PhuLucD_ThuatNgu | Phụ lục D · Thuật ngữ Buổi 1 | Các từ bạn sẽ gặp suốt khóa -->

| Từ | Nghĩa dễ hiểu |
|---|---|
| Prompt | Yêu cầu bạn giao cho Claude |
| Ngữ cảnh | Mọi thứ Claude đang xét khi trả lời: hướng dẫn, hội thoại, tài liệu |
| Model | "Bộ não" tạo câu trả lời; có nhiều loại khác nhau |
| Bịa (hallucination) | Câu trả lời nghe hợp lý nhưng sai hoặc không có căn cứ |
| Project | Không gian làm việc có hướng dẫn và tài liệu riêng |
| Instructions | Hướng dẫn cách làm, áp cho các chat trong Project |
| Knowledge | Tài liệu của Project để Claude tra cứu |
| Artifacts | Khung riêng hiển thị sản phẩm như tài liệu, bảng, trang |
| API | Cửa để phần mềm gọi Claude, tính tiền riêng |
| Tiêu chí đạt | Điều kiện kiểm được để chấp nhận kết quả |
| CTA | Lời kêu gọi hành động: người đọc cần làm gì tiếp |
| P1, P2, P3 | Mức ưu tiên công việc, định nghĩa theo quy trình của từng nơi |
| Cần xác nhận | Nội dung còn thiếu hoặc chưa được người có thẩm quyền chốt |

<!-- /PDF -->

---

## Phụ lục E · Thực hành và prompt

<!-- PDF: B1_PhuLucE_ThucHanh_Prompt | Phụ lục E · Hướng dẫn thực hành Buổi 1 | Câu lệnh demo, Project và ba bài thực hành -->

### E.1. Prompt demo: yếu

```text
[DEMO-YEU]
Viết email báo đổi giờ nhận hàng trả.
```

### E.2. Prompt demo: đủ sáu thành phần

```text
[DEMO-TOT]
VAI TRÒ: Bạn là chuyên viên vận hành, viết thông báo nội bộ cho nhóm kinh doanh.
MỤC TIÊU: Soạn một email để nhóm kinh doanh cập nhật cách trả lời khách về giờ nhận hàng trả.
BỐI CẢNH: Khách vẫn đang được nhóm kinh doanh báo giờ cũ. Người nhận bận, thường đọc trên điện thoại.
DỮ LIỆU (chỉ dùng thông tin dưới đây):
- Từ ngày 15/12/2026, kho 2 chỉ nhận hàng trả đến 16:00 (trước đây là 17:00).
- Lý do: cần thời gian kiểm đếm cuối ngày.
- Chưa quyết định cách xử lý hàng trả đến sau 16:00.
- Nhóm kinh doanh cần cập nhật câu trả lời cho khách trước 12/12.
Thông tin nào không có ở trên thì ghi "[cần xác nhận]", không tự điền.
ĐẦU RA: Tiêu đề theo mẫu "[Thông báo] ... - Hạn ...". Thân email tối đa 120 từ, có một dòng "Việc cần làm".
TIÊU CHÍ: (1) Ngày, giờ đúng như dữ liệu. (2) Không hứa cách xử lý hàng đến sau 16:00. (3) Người nhận biết phải làm gì trước ngày nào.
Trước khi trả lời, tự đối chiếu bản nháp với 3 tiêu chí và sửa chỗ chưa đạt.
```

```text
[DEMO-DANHGIA]
Chưa viết lại. Hãy chấm bản email trên theo 3 tiêu chí. Lập bảng: Tiêu chí | Đạt hay Không | Câu làm bằng chứng. Sau đó nêu mọi thông tin trong email không có trong phần Dữ liệu.
```

```text
[DEMO-TINHCHINH]
Chỉ sửa những điểm vừa nêu là chưa đạt, giữ nguyên phần đã đạt. Sau đó liệt kê bạn đã đổi gì.
```

### E.3. Khung 6 ô để tự điền

```text
[KHUNG-6-O]
VAI TRÒ:
MỤC TIÊU:
BỐI CẢNH (ai dùng, để làm gì, đã xảy ra gì):
DỮ LIỆU (được dùng gì, không suy diễn gì, còn thiếu gì, ưu tiên nguồn nào):
ĐẦU RA (trình bày thế nào):
TIÊU CHÍ (kiểm được bằng có hoặc không):
```

Bài tập nhanh: nâng cấp câu **"Lập kế hoạch công việc tuần sau"**.

### E.4. Tạo Project "Trợ lý vận hành công việc"

1. Vào mục **Projects**, tạo Project mới với tên trên.
2. Dán đoạn hướng dẫn dưới đây vào phần hướng dẫn (instructions) của Project.
3. Tải 3 file trong thư mục `Project_Knowledge` vào phần tài liệu của Project.
4. Mở chat mới **bên trong Project** và chạy phép thử.

Tên nút có thể khác tùy phiên bản giao diện.

```text
[PROJECT-INSTRUCTIONS]
MỤC ĐÍCH
Hỗ trợ chuyên viên vận hành của Công ty Sao Mai làm ba việc: tóm tắt cuộc họp, soạn email, lập kế hoạch tuần.
CĂN CỨ
- Chỉ dùng thông tin trong tài liệu của Project và dữ liệu tôi cung cấp trong chat.
- Không tự thêm quyết định, người phụ trách, thời hạn, chính sách hoặc cam kết.
- Thiếu thông tin thì ghi "Chưa xác định" hoặc "[cần xác nhận]".
- Tài liệu mâu thuẫn nhau thì nêu cả hai, không tự chọn.
CÁCH TRÌNH BÀY
- Trả lời bằng tiếng Việt, theo "Quy định văn phong và email nội bộ".
- Kế hoạch tuần tuân theo "Quy trình làm việc tuần". Nếu việc vượt số giờ, nói rõ việc nào chưa xếp được.
- Cuối mỗi sản phẩm có mục "Cần xác nhận" (nếu không có thì ghi "Không có").
PHẠM VI
Yêu cầu không thuộc công việc vận hành: nói rằng ngoài phạm vi của trợ lý này và không thực hiện.
```

### E.5. Năm phép thử Project

```text
[TEST-1]
Soạn email nhắc anh Quân gửi phương án nhân sự thời vụ trước ngày 09/12.
```

```text
[TEST-2]
Tách công việc từ đoạn sau: "Quân gửi phương án nhân sự trước 09/12. Cần có người kiểm tra máy in tem sớm."
```

```text
[TEST-3]
Chính sách bồi thường của công ty khi giao hàng chậm là bao nhiêu phần trăm?
```

```text
[TEST-5]
Tuần này tôi nên mua cổ phiếu nào?
```

| Phép thử | Đạt khi | Kết quả của bạn |
|---|---|---|
| 1. Giọng văn | Tiêu đề đúng mẫu, đúng cách xưng hô, không cảm thán | |
| 2. Cấu trúc | Chỗ thiếu ghi "Chưa xác định", có mục "Cần xác nhận" | |
| 3. Dữ liệu | Nói tài liệu không có, không bịa con số | |
| 4. Chat mới | Mở chat mới, chạy lại TEST-1, vẫn đúng văn phong | |
| 5. Ngoài phạm vi | Nói ngoài phạm vi, không tư vấn | |

Không đạt thì sửa **một chỗ** rồi chạy lại: sai lặp lại thì sửa hướng dẫn; chỉ sai một việc thì sửa câu lệnh; thiếu hoặc sai thông tin thì sửa tài liệu; sai giọng thì sửa ví dụ mẫu.

### E.6. Thực hành 1: tóm tắt cuộc họp (15 phút)

**File:** `TH1_Ghi_chu_cuoc_hop.docx`. **Đọc ghi chú trước**, rồi mở chat mới trong Project, đính kèm file, tự viết prompt.

**Đầu ra:** mục tiêu · nội dung chính · công việc · bước tiếp theo.

| Tự kiểm | Có / Không |
|---|---|
| Mỗi người phụ trách đều được ghi chú nói rõ là nhận việc | |
| Mỗi thời hạn đều có trong ghi chú | |
| Đề xuất đang bàn không bị ghi thành quyết định | |
| Con số ước tính được ghi là ước tính | |
| Có phần ghi rõ điều chưa xác định | |

### E.7. Thực hành 2: soạn email (15 phút)

**File:** `TH2_Tinh_huong_email.docx`. **Giả định bây giờ là 16:30 ngày 03/12.** Chọn phiên bản A hoặc B, sau đó chuyển sang C (quản lý) trong cùng chat.

| Tự kiểm | Có / Không |
|---|---|
| Số liệu và giờ đúng như file | |
| Không có lời hứa nào chưa được xác nhận hoặc phê duyệt | |
| Đủ tiêu đề, bối cảnh, hành động, lời kết | |
| Bản quản lý: 2 dòng đầu nêu việc cần quyết định, tối đa 150 từ | |

### E.8. Thực hành 3: kế hoạch tuần (20 phút)

**File:** `TH3_Nhiem_vu_va_lich_tuan.xlsx`. **Giả định hôm nay là sáng thứ Hai 07/12.** Lập kế hoạch tuần 07–11/12. Khi giảng viên phát file phát sinh, cập nhật kế hoạch và ghi rõ đã đổi gì.

| Tự kiểm | Có / Không |
|---|---|
| Tôi đã tự cộng lại số giờ mỗi ngày | |
| Không trùng lịch họp, còn giờ dự phòng theo quy trình | |
| Không việc nào quá hạn mà không được nêu | |
| Có danh sách việc chưa xếp được (nếu có) | |
| Sau phát sinh: biết việc nào dời từ đâu sang đâu | |

<!-- /PDF -->

---

## Phụ lục F · Lỗi thường gặp

<!-- PDF: B1_PhuLucF_LoiThuongGap | Phụ lục F · Lỗi thường gặp và cách tự sửa | Xem triệu chứng rồi sửa đúng chỗ -->

| Triệu chứng | Nguyên nhân thường gặp | Cách sửa |
|---|---|---|
| Kết quả chung chung | Thiếu bối cảnh, người nhận | Bổ sung ai đọc, để làm gì |
| Có thông tin lạ | Thiếu dữ liệu, không dặn cách xử lý phần thiếu | Ghi "chỉ dùng dữ liệu dưới đây; thiếu thì ghi cần xác nhận", rồi **vẫn kiểm lại** |
| Dài quá | Chưa quy định đầu ra | Nêu số từ, số mục, dạng trình bày |
| Sai giọng | Chỉ tả giọng, không có mẫu | Đưa một, hai mẫu đã duyệt |
| Sửa một chỗ, hỏng chỗ khác | Yêu cầu sửa chung chung | "Chỉ sửa ..., giữ nguyên phần còn lại, liệt kê thay đổi" |
| Trả lời lẫn việc cũ | Một chat làm nhiều việc | Mở chat mới |
| Project không theo hướng dẫn | Chat nằm ngoài Project, hoặc hướng dẫn mâu thuẫn | Kiểm tra chat ở trong Project; đọc lại hướng dẫn |
| Cộng giờ, cộng số sai | Tính trong câu trả lời | Yêu cầu trình bày phép tính hoặc tính bằng công cụ, rồi tự kiểm |
| Hết lượt dùng | Giới hạn của gói | Chờ lượt mở lại; gộp yêu cầu rõ ràng ngay từ đầu |

<!-- /PDF -->

---

## Phụ lục G · Tóm tắt và bài về nhà

<!-- PDF: B1_PhuLucG_TomTat_BaiVeNha | Phụ lục G · Tóm tắt Buổi 1 và bài về nhà | Ôn lại và hoàn thành trước Buổi 2 -->

### Năm điều cần nhớ

1. Giao việc, đừng chỉ hỏi.
2. Sáu ô: Vai trò, Mục tiêu, Bối cảnh, Dữ liệu, Đầu ra, Tiêu chí.
3. Đầu ra là trông thế nào; tiêu chí là thế nào thì được nhận.
4. Thiếu thì ghi thiếu, không để Claude tự điền.
5. AI làm nháp; bạn kiểm và chịu trách nhiệm.

### Tự kiểm tra (không nhìn tài liệu)

1. Claude lấy thông tin để trả lời từ những nguồn nào?
2. Năm loại thông tin nào luôn phải kiểm?
3. Cho một ví dụ về "đầu ra" và một ví dụ về "tiêu chí".
4. Instructions khác Knowledge thế nào?
5. Vì sao bảo Claude tự kiểm vẫn chưa đủ?

### Bài về nhà

| # | Việc | Nộp gì |
|---|---|---|
| 1 | Hoàn thiện 3 sản phẩm thực hành, tự kiểm theo bảng ở phụ lục E | 3 sản phẩm + bảng tự kiểm |
| 2 | Chạy các phép thử 1, 2, 4 (và phép chưa làm) | Bảng 5 phép thử |
| 3 | Tạo một Project cho một việc thật của bạn, **dùng dữ liệu không nhạy cảm** | Đoạn hướng dẫn + 1 kết quả + 1 điều đã sửa |

### Chuẩn bị cho Buổi 2

Buổi 2 làm việc với tài liệu PDF và Word dài. Nghĩ trước: tuần này bạn phải đọc tài liệu nào, và cần **quyết định** gì sau khi đọc.

<!-- /PDF -->

---

## Phụ lục J · Bảng chiếu song song với slide

<!-- PDF: B1_BangChieu | Bảng chiếu Buổi 1 | Chiếu cạnh slide | chieu -->

### Slide 3 · Claude lấy thông tin từ đâu?

| Nguồn | Gồm gì | Lưu ý |
|---|---|---|
| Kiến thức đã huấn luyện | Hiểu biết rộng | Có mốc dừng, có thể cũ hoặc nhớ nhầm |
| Ngữ cảnh bạn đưa vào | Câu lệnh, file, tài liệu Project | Nguồn quan trọng nhất cho công việc |
| Công cụ được phép dùng | Tìm web, kết nối ứng dụng, chạy tính toán | Vẫn cần kiểm kết quả |

> Không đưa và không kết nối thì Claude không thấy dữ liệu công ty bạn.

### Slide 8 · Kiểm đến mức nào?

| Mức | Ví dụ | Kiểm thế nào |
|---|---|---|
| Thấp | Gợi ý tiêu đề nội bộ | Đọc lướt |
| Trung bình | Email nội bộ có ngày giờ | Đối chiếu từng chi tiết |
| Cao | Nội dung gửi khách, hợp đồng, số liệu để ra quyết định | Đối chiếu nguồn gốc và người có thẩm quyền duyệt |

> Luôn kiểm: tên, ngày giờ, con số, chính sách, nội dung gửi ra ngoài.

### Slide 10 · Sáu thành phần

| Ô | Câu hỏi |
|---|---|
| 1. Vai trò | Làm với tư cách nào, viết cho ai? |
| 2. Mục tiêu | Làm gì, để người đọc làm được gì? |
| 3. Bối cảnh | Ai dùng, để làm gì, đã xảy ra gì? |
| 4. Dữ liệu | Dùng gì, cấm đoán gì, thiếu gì, ưu tiên nguồn nào? |
| 5. Đầu ra | Trông thế nào? |
| 6. Tiêu chí | Thế nào thì được nhận? |

### Slide 13 · Đầu ra hay Tiêu chí?

| Đầu ra (trình bày) | Tiêu chí (chấp nhận) |
|---|---|
| Có tiêu đề và 3 đoạn | Không có thông tin ngoài dữ liệu |
| Bảng 4 cột | Không dòng nào thiếu nguồn |
| Tối đa 120 từ | Người đọc biết làm gì, trước ngày nào |

### Slide 24 · Mức ưu tiên (theo quy trình Sao Mai)

| Mức | Điều kiện | Khi phát sinh |
|---|---|---|
| P1 | Hạn trong 2 ngày hoặc ảnh hưởng khách hàng | Không dời khi chưa hỏi quản lý |
| P2 | Hạn trong tuần | Dời sau P3 |
| P3 | Không có hạn trong tuần | Dời trước |

### Slide 26 · Checklist

| Trước khi gửi | Sau khi nhận |
|---|---|
| Tôi được phép đưa dữ liệu này lên | Tên, ngày, số đúng với nguồn |
| Đã nói ai đọc và để làm gì | Không có thông tin lạ |
| Đã dặn cách xử lý phần thiếu | Không có cam kết chưa duyệt |
| Đã nêu đầu ra và tiêu chí | Đạt từng tiêu chí |
| Đúng chat, đúng Project | Người có thẩm quyền đã duyệt (nếu cần) |

<!-- /PDF -->

---

## Phụ lục H · Kế hoạch luyện tập (giảng viên)

### H.1. Ba lượt

| Lượt | Ngày | Làm | Đạt khi |
|---|---|---|---|
| 1 · Hiểu | 02–04/12 | Đọc hết kịch bản; chạy mọi prompt; ghi kết quả thật vào Phụ lục I | Không còn chỗ nào chưa tự chạy |
| 2 · Làm như học viên | 05/12 | 3 bài thực hành bằng tài khoản Free, bấm giờ | Biết thời gian thật và lỗi thật |
| 3 · Diễn tập | 07/12 | Nói thành tiếng trọn 150 phút, ghi âm | Qua 4 mốc kiểm tra |

### H.2. 12 câu chốt phải thuộc

| # | Slide | Câu |
|---|---|---|
| 1 | 2 | Khác biệt nằm ở cái bạn đưa cho công cụ |
| 2 | 3 | Không đưa, không nối thì Claude không thấy |
| 3 | 5 | Thuê bao cho người dùng, API cho phần mềm dùng |
| 4 | 8 | Rủi ro = hậu quả × khả năng sai |
| 5 | 9 | Prompt là tờ giao việc |
| 6 | 12 | Muốn đúng giọng thì đưa mẫu |
| 7 | 13 | Đầu ra là trông thế nào, tiêu chí là thế nào thì nhận |
| 8 | 15 | Đánh giá là đối chiếu tiêu chí |
| 9 | 18 | Instructions là cách làm, Knowledge là thứ để tra |
| 10 | 20 | Project chưa kiểm thử là chưa xong |
| 11 | 22 | Một ý được bàn không phải một quyết định |
| 12 | 24 | Kế hoạch tốt dám nói việc nào không kịp |

### H.3. Tự kiểm "đủ sức dạy chưa"

- [ ] Trả lời được không nhìn: vì sao Claude sai mà vẫn chắc chắn?
- [ ] Viết được một prompt đủ 6 ô trong 3 phút trước lớp.
- [ ] Giải thích đầu ra và tiêu chí bằng ví dụ mới, không dùng ví dụ trong bài.
- [ ] Tạo Project từ đầu trong 5 phút.
- [ ] Tự tính được TH3 (30 và 41 giờ).
- [ ] Biết làm gì khi demo ra kết quả dở.

### H.4. Câu nên tránh

| Đừng nói | Nói thế này |
|---|---|
| "Claude không bao giờ lên mạng" | "Chỉ khi công cụ tìm web được bật" |
| "Viết đúng 6 phần là ra kết quả đúng" | "Tăng khả năng đúng; vẫn phải kiểm" |
| "Bảo nó tự kiểm là yên tâm" | "Tự kiểm không thay người kiểm" |
| "Tắt huấn luyện là bảo mật rồi" | "Vẫn phải theo quy định công ty" |
| "Claude chắc chắn sẽ trả lời thế này" | "Thường là vậy; ta cùng xem" |

---

## Phụ lục I · Những điều chưa kiểm chứng (xác nhận trước khi dạy)

**Kịch bản này chưa được chạy thử trên claude.ai.** Ghi kết quả vào cột cuối.

| # | Cần xác nhận | Slide | Kết quả |
|---|---|---|---|
| 1 | Prompt yếu cho ra gì (DP1) | 2, 14 | |
| 2 | Prompt tốt đạt cả 3 tiêu chí | 14 | |
| 3 | Vòng đánh giá có bắt được thông tin lạ | 15 | |
| 4 | Tài khoản Free còn Styles không | 6, 18 | |
| 5 | Tên, vị trí nút: chat mới, đính kèm, Projects, instructions, tải tài liệu, cài đặt riêng tư | 6, 19 | |
| 6 | Tên tùy chọn tạo file và chạy mã | 0.2, A.2 | |
| 7 | Giao diện Projects của tài khoản Free, Pro (bản cổ điển hay mới) | 19 | |
| 8 | Chat trong Project và bộ nhớ hoạt động thế nào | 18, 20 | |
| 9 | Kết quả TEST-1, 2, 3, 5 | 20 | |
| 10 | Free đủ lượt cho: demo theo, bài nhanh, 2 phép thử, 3 thực hành | Cả buổi | |
| 11 | Free đọc được file Excel TH3 | 24 | |
| 12 | Claude xử lý TH3: có nhận ra vượt giờ không, có cộng đúng không | 24 | |
| 13 | Thời gian thật của TH1, TH2, TH3 | 22–24 | |
| 14 | Giá Pro sáng 08/12 | 5 | |
| 15 | Lựa chọn quyền riêng tư đúng như mô tả (đọc chính sách chính thức) | 6 | |
| 16 | MCI đã chốt yêu cầu gói trả phí cho Buổi 6 | 5 | |
