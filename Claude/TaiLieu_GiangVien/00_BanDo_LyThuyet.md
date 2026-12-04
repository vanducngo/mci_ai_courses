# Bản đồ lý thuyết v2 — Khóa Claude AI thực chiến cho người đi làm (MCI)

> Tài liệu cho giảng viên, **không gửi học viên**. Bản v2 ngày 01/12/2026, **Buổi 1 ngày 08/12/2026**.
> v2 viết lại sau khi **xem hình cả 126 trang** (v1 chủ yếu dựa trên chữ trích). Dữ liệu thực hành đã có ở [`../DuLieu_ThucHanh/`](../DuLieu_ThucHanh/README.md).
> `[chưa kiểm chứng]` = chưa xác nhận từ trang chính thức hoặc chưa thử trên tài khoản thật.

**Mức độ:** ★★★ giảng bằng lời của mình, trả lời câu vặn, demo được · ★★ hiểu và giải thích khi được hỏi · ★ biết chỗ tra.

---

## Phần 1. Một tuần có đủ không?

**Kết luận:** 7 ngày × 2–3 giờ (14–21 giờ) **đủ để đứng lớp Buổi 1 tự tin**, **chưa đủ để nắm chắc cả 6 buổi**. Phải học cuốn chiếu giữa các buổi.

Số giờ dưới đây là **ước lượng của người soạn**, cho người đã dùng Claude cơ bản và Claude Code. Sau Ngày 3 hãy đối chiếu với tốc độ thật.

| Phần việc | Giờ ước lượng |
|---|---:|
| Chuẩn bị Buổi 1 đầy đủ (lý thuyết, thực hành, tập dượt 150 phút) | 11–14 |
| Thử sớm hai chỗ rủi ro của B4 và B6 | 2–3 |
| Chuẩn bị thêm B2 và B3 | 12–15 |
| Chuẩn bị thêm B4, B5, B6 | 14–18 |
| **Cả khóa** | **39–50** |

### Vốn đang có giúp được gì

| Đã có | Dùng lại được | Vẫn phải học |
|---|---|---|
| Dùng Claude cơ bản | K0, phần lớn K2 | Giải thích **vì sao**, không chỉ làm được |
| Claude Code | Khái niệm AI tự thực thi, quyền, `SKILL.md`, đọc và ghi file | Khóa dạy **claude.ai và Cowork**, không dạy Claude Code: giao diện Projects, tải Skill dạng ZIP, quyền thư mục trong Cowork, giới hạn gói Free |
| | | Phần nghiệp vụ: bám nguồn tài liệu (B2), quy tắc dữ liệu và KPI (B3), thiết kế quy trình (B5) |

> Trên lớp tránh lấy Claude Code làm chuẩn: thao tác, tên nút và quyền có thể khác thứ học viên nhìn thấy.

### Kế hoạch 7 ngày

| Ngày | Giờ | Việc | Xong khi |
|---|---:|---|---|
| **T3 01/12** | 2 | Đọc Phần 1, 2, 3 (mục Buổi 1). **Gửi MCI các câu hỏi ở Phần 8.** Chuẩn bị 1 tài khoản Free + 1 trả phí | Đã gửi câu hỏi |
| **T4 02/12** | 2,5 | K0, K1, K10. Đi hết giao diện bằng cả hai tài khoản, chụp màn hình. Kiểm tra Styles còn không | Trả lời được câu tự kiểm tra K0, K1 |
| **T5 03/12** | 2,5 | K2. Bài nâng cấp prompt 4 vòng (slide 14–16). Lưu mọi prompt và kết quả | Có bản mẫu "prompt yếu" và "prompt tốt" |
| **T6 04/12** | 2,5 | K3, K4. Dựng Project bằng 3 file knowledge, chạy 5 phép thử (slide 19–20) | Có bảng kết quả 5 phép thử |
| **T7 05/12** | 3 | Làm 3 bài thực hành B1 bằng tài khoản **Free**, bấm giờ, đối chiếu đáp án | Biết bài nào quá giờ, Free còn đủ lượt không |
| **CN 06/12** | 2,5 | **Thử khói:** tải Skill mẫu lên claude.ai (30'), chạy Cowork đủ dữ liệu và thiếu tệp (90'). Chỉ ghi vấn đề, chưa học sâu | Biết B4, B6 có vướng gói hay giao diện không |
| **T2 07/12** | 3 | Tập dượt trọn Buổi 1 có bấm giờ. Quay hoặc chụp bản dự phòng cho mọi demo. Gửi học viên hướng dẫn tạo tài khoản và file | Chạy trọn trong 150 phút |
| **T3 08/12** | | **Buổi 1** | |

Tổng 18 giờ. **Nếu chỉ có 2 giờ mỗi ngày (14 giờ):** bỏ thử khói sang sau Buổi 1, **không** bỏ tập dượt và 3 bài thực hành.

**Việc cần làm trước nhất sau ngày 01/12:** tài liệu chuẩn bị gửi học viên (tạo tài khoản) nên đi **trước 07/12** nếu được.

**Sau Buổi 1:** mỗi buổi tiếp theo cần khoảng 5–8 giờ. Nếu lịch là 1 buổi/tuần thì theo được; nếu 2 buổi/tuần trở lên thì sẽ rất căng. Lịch các buổi sau chưa biết.

---

## Phần 2. Toàn cảnh khóa học

**Một câu:** chuyển học viên từ "hỏi AI" sang "giao việc cho AI có tiêu chuẩn, có bằng chứng, có người duyệt", rồi đóng gói để người khác chạy lại được.

| Buổi (150') | Chủ đề | Trang | Sản phẩm học viên |
|---|---|---:|---|
| 1 | Tổng quan Claude, prompt | 26 | Project + tóm tắt họp, email, kế hoạch tuần |
| 2 | Tài liệu PDF/Word | 25 | Executive Brief, bảng hành động, bảng rủi ro |
| 3 | Dữ liệu và báo cáo | 24 | Clean_Data, Quarantine, Cleaning_Log, KPI, biểu đồ |
| 4 | Quy trình và Claude Skills | 17 | Bản thiết kế 7 ô, Skill v1.0, 2 kiểm thử |
| 5 | Thiết kế Trợ lý AI | 17 | Bản thiết kế 8 ô, bảng trách nhiệm, bộ tài liệu Project |
| 6 | Cowork, vận hành, bàn giao | 17 | BẢN NHÁP, nhật ký, hướng dẫn 1 trang, thuyết trình |

B1–B3 là ba kỹ năng rời. **B4–B6 là một dự án nối tiếp** (báo cáo tuần W30): cần bản mẫu dự phòng ở đầu B5 và B6 cho học viên trượt buổi trước.

**Năm nguyên tắc lặp lại cả khóa** (nên nhắc đầu mỗi buổi):
1. Không bịa; thiếu thì nói thiếu.
2. Kết luận truy được về nguồn.
3. Chia chặng, mỗi chặng có Đạt/Không đạt.
4. Tách phát hiện khỏi xử lý.
5. AI làm nháp, người quyết định.

**Khác n8n và Dify:** n8n đi theo sơ đồ node cố định; ở khóa này model quyết định bước làm theo hướng dẫn bằng lời, kết quả có thể khác nhau giữa các lần. "Quy tắc dừng" là hướng dẫn, **không phải khóa cứng**, nên phải kiểm thử và có người duyệt.

---

## Phần 3. Bản đồ theo từng slide

Cột "Phải nắm" là điều giảng viên cần ngoài việc đọc slide. ⚠ = cần sửa hoặc dễ bị hỏi vặn.

### Buổi 1 — Tổng quan và prompt

| Slide | Nội dung | Khối | Phải nắm / ⚠ |
|---|---|---|---|
| 1–2 | Mở đầu; vì sao kết quả khác nhau | K2 | Chuẩn bị một cặp demo A/B thật: cùng việc, hai cách giao |
| 3 | Nguyên lý hoạt động | K0 ★★★ | ⚠ "Không tự truy cập internet trừ khi qua Project/tài liệu" và "phụ thuộc **hoàn toàn** vào prompt" đều quá mức: có tìm web, memory, connector, kiến thức huấn luyện |
| 4 | Mục tiêu buổi | | |
| 5 | Hệ sinh thái, gói | K1 | Slide không có giá. API tính tiền riêng. Free không có Cowork |
| 6 | Tour giao diện | K1 | ⚠ "Styles": kiểm tra tài khoản thật còn không `[chưa kiểm chứng]` |
| 7 | Claude làm tốt việc gì | K0 | Nói cả việc làm **chưa** tốt: số liệu tính nhẩm, thông tin rất mới khi không tìm web, thông tin nội bộ chưa được đưa vào |
| 8 | Khi nào phải kiểm tra | K4 ★★★ | ⚠ Tiêu đề "04 thành phần" nhưng hình là 3 mức rủi ro + 1 bước phê duyệt. Cho ví dụ mỗi mức |
| 9 | Prompt là bản giao việc | K2 | ⚠ Hình ghi "**5** câu hỏi" (chữ có 4) và "Tiêu chuẩn **dst**" |
| 10–11 | 6 thành phần; 4 thành phần ngữ cảnh | K2 ★★★ | Thuộc lòng, có một ví dụ đủ 6 phần |
| 12 | Chuẩn hóa dữ liệu đầu vào | K2, K3 | Văn bản mẫu được bám rất sát, kể cả lỗi trong mẫu |
| 13 | Đầu ra và tiêu chí | K2 ★★★ | Phân biệt: "bảng 4 cột" là đầu ra, "không dòng nào thiếu nguồn" là tiêu chí. Tự đối chiếu **không** thay người kiểm |
| 14 | Demo prompt yếu → tốt | K2 | Lưu kết quả dự phòng. ⚠ "chỉ cần rà soát trước khi dùng": vẫn có thể phải sửa |
| 15 | Nhiều vòng | K2 | Vòng đánh giá phải đối chiếu **tiêu chí**, không hỏi "ổn chưa" |
| 16 | Bài tập nhanh | K2 | Đề: "Lập kế hoạch công việc tuần sau" |
| 17–18 | Vì sao tách Project; cấu trúc | K3 ★★★ | 6 thành phần là cách tổ chức của khóa, không phải 6 ô giao diện. ⚠ "Styles" |
| 19–20 | Demo Project, kiểm thử | K3 | 5 phép thử: giọng văn, cấu trúc, dữ liệu, chat mới, ngoài phạm vi. File: `B1/HocVien/Project_Knowledge/` |
| 21 | Bộ tình huống | | |
| 22 | TH1 tóm tắt họp | K4 | File TH1. 5 bẫy trong đáp án |
| 23 | TH2 email | K2 | Hình có "**CTA**" = lời kêu gọi hành động, slide không giải thích. 3 đối tượng: nội bộ, khách, quản lý |
| 24 | TH3 kế hoạch tuần | K2, K4 | Hình có **P1, P2, P3** không giải thích; định nghĩa nằm trong file quy trình tuần. Dữ liệu cài sẵn: **41 giờ việc, chỉ còn 30 giờ** |
| 25–26 | Đánh giá chéo, checklist | K4 | ⚠ Slide 26 nhắc "kiểm tra trước/sau" nhưng không có nội dung checklist: tự soạn 1 trang |

**Nhịp 150 phút, bản rút lý thuyết** (đề xuất, slide không có bảng giờ, cần chỉnh sau tập dượt). Slide 1–20 từ 95' còn **73'** (gồm demo và bài tập nhanh); thực hành 21–24 từ 35' lên **52'**.

| Mốc | Phút | Slide | Cách làm | Chỉ giữ lại |
|---|---:|---|---|---|
| 00:00 | 7 | 1–4 | Mở bằng một cặp kết quả A/B làm sẵn | Câu thay slide 3 (K0). Mục tiêu lướt 1' |
| 00:07 | 10 | 5–7 | Gộp thành một lượt đi trên màn hình thật | Dùng ở đâu, Free thiếu gì, 4 nhóm việc. Không đọc bảng giá |
| 00:17 | 3 | 8 | Một ví dụ | Rủi ro càng cao kiểm càng kỹ |
| 00:20 | 15 | 9–13 | Gộp quanh **một** prompt, thêm dần từng phần | 6 thành phần; đầu ra khác tiêu chí |
| 00:35 | 18 | 14–16 | Demo 8' · nói slide 15 ngay trên demo 2' · học viên làm 8' | 4 vòng. Slide 16 chỉ làm một vòng |
| 00:53 | 10 | | **Giải lao** | |
| 01:03 | 7 | 17–18 | | Khi nào cần Project; Instructions khác Knowledge |
| 01:10 | 13 | 19–20 | Demo; học viên tạo Project và nạp 3 file theo | Chạy trực tiếp 2 phép thử: dữ liệu, ngoài phạm vi. 3 phép còn lại phát phiếu |
| 01:23 | 2 | 21 | | Chỉ dùng dữ liệu đã cấp |
| 01:25 | 15 | 22 | TH1 | |
| 01:40 | 15 | 23 | TH2 | Làm bản A hoặc B, rồi đổi sang bản C (quản lý) |
| 01:55 | 20 | 24 | TH3 | Đưa việc phát sinh ở 10' cuối |
| 02:15 | 10 | 25 | Đánh giá chéo theo cặp | Đạt / Cần chỉnh / Chưa đạt |
| 02:25 | 5 | 26 | Checklist 1 trang, giao bài về nhà | |

**Nếu trễ:** trước giải lao, bỏ phần học viên tự làm ở slide 16 (giao về nhà). Ở phần thực hành, TH3 chỉ làm kế hoạch, việc phát sinh để về nhà. **Không cắt** slide 8, slide 20 và đánh giá chéo.

**Chuẩn bị để giữ được nhịp:** học viên có tài khoản và đã tải file trước buổi; prompt mẫu phát dạng chép dán; demo có sẵn kết quả dự phòng.

### Buổi 2 — Tài liệu

| Slide | Nội dung | Phải nắm / ⚠ |
|---|---|---|
| 2–3 | Vấn đề, mục tiêu | Đọc hết khác với ra được quyết định |
| 4 | 5 nhiệm vụ: Lập bản đồ, Trích xuất, So sánh, Đánh giá, Tổng hợp | ⚠ Chuỗi ở slide 8 có "Rà soát" thay cho "Đánh giá": giải thích hai từ khác nhau |
| 5 | Kiểm tra đầu vào | K10. Gán mã S01, S02… |
| 6 | Dữ kiện, suy luận, chưa xác định | ★★★ Mỗi loại một ví dụ từ bộ CRM |
| 7 | 7 trường: Item ID, Loại, Nội dung, Người phụ trách, Thời hạn, Nguồn, Trạng thái | |
| 8–11 | Chuỗi; Lập bản đồ, Trích xuất, Tổng hợp | OCR; một dòng một ý một nguồn; 4 loại người nhận |
| 12 | Người kiểm duyệt độc lập | Chat mới tốt hơn chat cũ, vẫn không thay người |
| 13 | Đóng vai chuyên gia rủi ro | ⚠ Ghi "**trước khi trích xuất**", lệch thứ tự slide 8. Không phải ý kiến pháp lý |
| 14 | So sánh: tiêu chí, nguồn A, nguồn B, tác động, cần xác nhận | "Không đề cập" khác "đã hủy" |
| 15 | 5 Artifact: Executive Brief, Action Register, Risk Register, Comparison Matrix, Checklist/SOP | Biết tên Việt của cả 5. Ở đây "Artifact" nghĩa là **loại sản phẩm đầu ra**, khác tính năng Artifacts của giao diện: nói rõ |
| 16 | Bài tập chuỗi | ⚠ Chuỗi ở đây bỏ "Tổng hợp" |
| 17–20 | Demo CRM S01–S03 | File `Minh_hoa_CRM/`. ⚠ **Hai trang cùng số 18** |
| 21 | TH1 báo cáo 30–40 trang → 1 trang | File PDF 36 trang |
| 22 | TH2: hành động, người, hạn, phụ thuộc, nguồn, trạng thái | Giữ hạn dạng điều kiện, không đổi thành ngày |
| 23 | TH3 so hợp đồng, bảng rủi ro | File `TH3/` A và B |
| 24–25 | Đánh giá chéo, checklist | |

### Buổi 3 — Dữ liệu

| Slide | Nội dung | Phải nắm / ⚠ |
|---|---|---|
| 2–4 | Vấn đề, mục tiêu, tình huống | Cột: ngày, miền, kênh, sản phẩm, doanh thu, hoàn trả, giá vốn, trạng thái |
| 5 | Hồ sơ dữ liệu | Kiểu, trống, duy nhất, phạm vi, bất thường |
| 6–7 | Quy tắc chất lượng; lỗi, bất thường, sự kiện | ★★★ Gắn cờ, cách ly, chờ duyệt |
| 8–9 | Raw, Clean, Log; chuẩn hóa | Không đổi trống thành 0 |
| 10–12 | Câu hỏi; khóa KPI; đối chiếu | ★★★ Tự cộng được bằng Excel để chứng minh |
| 13 | Chọn biểu đồ | ⚠ Hình "06 thành phần" có thêm đồng hồ KPI, chữ không nhắc. ⚠ "Không cần Excel/PowerBI" chỉ đúng cho báo cáo nhanh |
| 14 | Sự kiện → Ý nghĩa → Giả thuyết → Hành động | ★★★ |
| 15 | Chuỗi dữ liệu | ⚠ Hình có 6 bước (thêm "Kế hoạch làm sạch"), tiêu đề 5 |
| 16–19 | Demo | File 2.400 dòng: 17 thiếu miền, 23 trùng, 11 âm. ⚠ Hình slide 17 ghi "**Gắn** duyệt" (nên là "Cần duyệt") |
| 20–22 | 3 thực hành | ⚠ "Năm KPI theo Từ điển chỉ số": **slide không nêu 5 KPI**, dùng từ điển đã tạo |
| 23 | Đánh giá chéo | ⚠ "sạch **cơ** dấu vết", "Dấu vết **có hậu**"; cột trái 4 mục, phải 5 |

### Buổi 4 — Quy trình và Skill

| Slide | Nội dung | Phải nắm / ⚠ |
|---|---|---|
| Cả buổi | | ⚠ Chân trang ghi "CLAUDE AI **CHO DOANH NGHIỆP**", khác các buổi khác |
| 2 | Tình huống: Sales, Operations, CSKH; 120 phút | |
| 3 | 5 câu hỏi | ⚠ Đánh số 01, 02, 03, 04, **04** |
| 4–7 | Việc nên đóng gói; bản 7 ô; thực hành | ⚠ Slide 6: người phụ trách là Trưởng phòng hoặc người thay; B5 lại là Chuyên viên dùng, Trưởng phòng duyệt. Tách **người chạy / người duyệt** |
| 8 | Skill là gì | ★★★ K7 |
| 9 | Kết nối đa nền tảng | ⚠ Đọc/ghi Google, Microsoft phụ thuộc **connector và quyền**, không riêng Skill `[chưa kiểm chứng khả năng ghi]` |
| 10–11 | Khung 5 phần | ⚠ `DATA/SKILL-TEMPLATE.md` có 8 mục: dùng `B4/HocVien/Khung_Skill_5_phan/` |
| 12–15 | Kiểm thử, sửa một vòng | ⚠ **"đủ 5 phần" nhưng không trang nào nêu tên 5 phần.** ⚠ Slide 13 bị mất chữ cuối dòng ở mục 01 |
| 16–17 | Chấp nhận, kết | ⚠ "Nhiều người dùng được": chia sẻ trong tổ chức là tính năng Team/Enterprise; cá nhân thì gửi ZIP |

### Buổi 5 — Thiết kế Trợ lý AI

| Slide | Nội dung | Phải nắm / ⚠ |
|---|---|---|
| 2–3 | Bàn giao; người dùng, vấn đề, quyết định | |
| 4 | Điểm nghẽn | ⚠ **Lỗi nặng nhất của bộ slide.** Hình ghi 15 + 45 + 120 + 90 + 30 = **300 phút** và 0,5 + 1,2 + 2,5 + 1,8 + 0,8 = **6,8 lần**, trong khi slide 5 và 13 ghi **120 phút** và **6 điểm**. Riêng "tìm biến động" đã bằng cả 120 phút. Sửa hình hoặc nói rõ là ví dụ khác và che số |
| 5–7 | AS-IS, trao đổi phương án, TO-BE | 5 bước thủ công **khác** 5 bước của Skill |
| 8–9 | Bản 8 ô | ⚠ Hình ghi "**Qui** trình đề xuất" |
| 10 | Prompt, Skill, Cowork, con người | ★★★ |
| 11 | Điểm kiểm tra | ⚠ Nói "ba điểm kiểm tra" ở slide 14–15 nhưng không liệt kê rõ ba điểm. Câu "Có xung đột và BẢN NHÁP hoàn tất" dễ hiểu là xung đột vẫn ra nháp, trái quy tắc dừng |
| 12 | 98% và 94% | Bộ `W30_Bo_mau_thuan` |
| 13 | 4 chỉ số, pilot 4 tuần | K11 |
| 14–17 | Demo, thực hành, kết | Bộ tài liệu **4 thư mục** |

### Buổi 6 — Cowork

| Slide | Nội dung | Phải nắm / ⚠ |
|---|---|---|
| 2–3 | Nhận bộ tài liệu; không gian làm việc | ⚠ 4 thư mục (B5) thành **5 thư mục**, không có bảng ánh xạ. ⚠ "Chỉ đọc" xem K9 |
| 4–5 | Phiếu 7 mục; preflight 3' | |
| 6–8 | 4 chặng; demo; thực hành | ⚠ "**ba KPI**" không được nêu tên ở bất kỳ slide nào |
| 9–10 | Nhật ký 7 cột; 3 nhánh duyệt | ⚠ Slide 10: "Trả lại để sửa **để sửa** \| Tạm dừng chờ **để chờ**" (lặp chữ) |
| 11–13 | Thiếu tệp CSKH, khắc phục | Chạy lại từ Kiểm kê, giữ dòng lỗi cũ |
| 14–15 | Hướng dẫn 1 trang; bàn giao | |
| 16 | Đo giờ tiết kiệm | ⚠ So thời gian thủ công với thời gian Cowork chạy là **khác phạm vi**: phải cộng chuẩn bị, kiểm, sửa, duyệt |
| 17 | Kết khóa | |

---

## Phần 4. Các khối lý thuyết

### K0. Mô hình ngôn ngữ làm việc thế nào ★★★ (B1 và cả khóa)
- Model tạo câu trả lời từng phần nhỏ, dựa trên kiến thức huấn luyện **và** nội dung trong ngữ cảnh.
- **Token** là đơn vị xử lý. **Cửa sổ ngữ cảnh** là lượng nội dung xét được cùng lúc: hướng dẫn, lịch sử, tài liệu, kết quả công cụ.
- Ba nguồn: kiến thức huấn luyện (có mốc cắt) · ngữ cảnh được đưa vào · công cụ (tìm web, đọc file, connector, chạy mã).
- **Bịa:** trôi chảy nhưng sai; dễ gặp ở số, tên, trích dẫn, điều luật.
- **Không tất định:** cùng prompt có thể ra khác nhau.
- **Dễ chiều theo người hỏi:** hỏi trung tính hoặc yêu cầu tìm lý do phản bác.
- Tính bằng chạy mã đáng tin hơn tính trong câu trả lời, nhưng mã vẫn có thể sai quy tắc nghiệp vụ.

**Câu nên nói thay slide 3:** *"Claude không tự biết dữ liệu công ty bạn. Nó chỉ thấy cái bạn đưa vào hoặc cái công cụ được phép lấy về. Chất lượng đầu vào quyết định phần lớn chất lượng đầu ra."*

**Tự thử:** hỏi về một công ty bịa, bật và tắt tìm web · chạy một prompt 3 chat mới · cho cộng một bảng rồi đối chiếu Excel.
**Tự kiểm tra:** Vì sao sai mà vẫn nói chắc? · Claude có "học" ngay từ chat của tôi không (phân biệt ngữ cảnh, memory, dữ liệu huấn luyện)? · Chat quá dài thì sao?

### K1. Hệ sinh thái và giao diện ★★★ (B1)
- Web, Desktop, Mobile, Chrome; **API tính tiền riêng**.
- Họ model trên trang giá: Haiku, Sonnet, Opus, Fable. Nói nguyên tắc "việc đơn giản dùng model nhẹ", đừng thuộc số phiên bản. Danh sách trong ô chọn model `[chưa kiểm chứng]`.

| Gói (claude.com/pricing, đọc 01/12/2026, chưa thuế) | USD | Cần cho khóa |
|---|---|---|
| Free | 0 | Chat, tìm web, tạo file, chạy mã, Skills, tối đa 5 Projects. **Không Cowork, không Opus** |
| Pro | 20/tháng (17 khi trả năm) | Có Cowork |
| Max / Ultra | 100 / 200 | Hạn mức cao hơn |
| Team | Ghế Standard 20 (năm) / 25 (tháng) | Chia sẻ Project, Skill |
| Enterprise | 20/ghế + phí dùng, tối thiểu 20 ghế | Quản trị |

**B6 cần gói trả phí.** B1–B5 có thể làm trên Free nhưng hạn mức có thể hết giữa buổi `[chưa kiểm chứng]`.

**Tự kiểm tra:** Mua Pro có được gọi API miễn phí không? · Học viên Free kẹt ở bước nào?

### K2. Prompt ★★★
- 4 câu hỏi giao việc → 6 thành phần: **Vai trò → Mục tiêu → Bối cảnh → Dữ liệu → Đầu ra → Tiêu chí**.
- 4 vòng: Nháp → Đánh giá → Tinh chỉnh → Kiểm tra cuối.
- Ngoài slide: nói **lý do** của yêu cầu · đưa ví dụ (chọn kỹ vì bị bám sát) · tách dữ liệu bằng tiêu đề hoặc thẻ `<tai_lieu>…</tai_lieu>` · tài liệu dài đặt trước, câu hỏi sau, yêu cầu trích đoạn trước khi kết luận · cho phép nói "không biết" và quy định cách ghi · nói điều cần làm hơn là chỉ cấm.
- 6 thành phần là danh sách kiểm tra; việc nhỏ không cần đủ.

**Tự kiểm tra:** "Đóng vai chuyên gia" có làm Claude giỏi hơn? · Prompt dài hơn luôn tốt hơn? · Viết tiếng Anh có tốt hơn? (tự thử trên đúng việc của lớp)

### K3. Project và ngữ cảnh lâu dài ★★★
- Chat cho việc ngắn; Project cho việc lặp lại có tài liệu nền.
- **Instructions** (cách làm) khác **Knowledge** (tài liệu).
- Bản cổ điển: các chat dùng chung instructions và knowledge, **không** chung lịch sử chat.
- Gói trả phí: knowledge gần đầy ngữ cảnh thì chuyển sang tìm đoạn liên quan (**RAG**), sức chứa tăng tới 10 lần theo trang trợ giúp.
- Năm lớp: hướng dẫn cấp tài khoản · Project instructions · prompt · Skill · memory.
- Sửa lỗi đúng chỗ: Instructions / prompt / Knowledge / ví dụ.

**Tự thử:** cài hai quy định mâu thuẫn vào knowledge, xem Claude xử lý.
**Tự kiểm tra:** Thông tin này đặt ở đâu? · Đổi instructions thì chat cũ ra sao (tự thử)?

### K4. Kiểm chứng và bám nguồn ★★★
- Kiểm theo rủi ro = hậu quả × khả năng sai. Luôn kiểm tên, ngày, số, chính sách, nội dung gửi ngoài.
- Dữ kiện · Suy luận · Chưa xác định.
- Trích dẫn cũng phải mở nguồn kiểm.
- **Tự rà soát không phải kiểm chứng độc lập.**

**Demo đáng làm:** cài 5 lỗi vào bản tóm tắt, cho Claude rà trong chat cũ và chat mới, đếm số lỗi bắt được.

### K5. Tài liệu dài ★★ (B2)
- Chuỗi: Lập bản đồ → Trích xuất → So sánh → Tổng hợp → Rà soát; mỗi chặng dùng đầu ra đã duyệt.
- Thuật ngữ: SOW, SLA, nghiệm thu, phụ lục, thứ tự ưu tiên tài liệu, OCR.

| Giới hạn (trang trợ giúp, bản 23/07/2026) | |
|---|---|
| File trong chat | 500 MB, 20 file/chat (trang "tạo file" ghi 30 MB: **hai trang lệch nhau**) |
| File trong Project | 30 MB/file |
| PDF | Tối đa 1.000 trang; **từ 101 trang chỉ đọc chữ** |
| XLSX | Phải bật chạy mã và tạo file |

Tải được **chưa chắc** vừa ngữ cảnh.

### K6. Dữ liệu, KPI, biểu đồ ★★★ (B3)
- Hồ sơ trước, chưa sửa. Lỗi / bất thường / sự kiện nghiệp vụ.
- **Trùng mã chưa chắc trùng bản ghi:** phải biết một dòng đại diện cho cái gì. Trong bộ dữ liệu lớp: một dòng một đơn.
- Raw_Data, Clean_Data, Quarantine, Cleaning_Log.
- KPI cần công thức, phạm vi, bộ lọc, thời gian, cách xử lý trống, hủy, hoàn, mẫu số 0.
- **Biên tổng = tổng lợi nhuận / tổng doanh thu**, không lấy trung bình các biên.
- Đối chiếu: 2.400 = 2.366 sạch + 11 cách ly + 23 trùng.
- Biểu đồ: đường (xu hướng), cột (so sánh), cột chồng (cơ cấu), histogram/hộp (phân phối), phân tán (quan hệ).
- Tương quan không phải nhân quả. Một vài đơn lớn có thể làm sai nhận định xu hướng (dữ liệu lớp cài đúng tình huống này ở tháng 5).

**Tự kiểm tra:** Số Claude ra khác Excel thì tìm lệch thế nào? · Vì sao không điền 0 vào ô trống?

### K7. Quy trình và Skills ★★★ (B4)
- Skill = thư mục có `SKILL.md` (YAML `name`, `description` + hướng dẫn), có thể kèm tài liệu, script.
- **Nạp dần:** Claude thấy tên và mô tả trước, hợp việc mới đọc hướng dẫn. **`description` quyết định Skill có được gọi không.**
- Prompt (lần này làm gì) · Skill (cách làm lặp lại) · Project (nơi làm, tài liệu nền) · Connector (đường tới dữ liệu).
- Có trên mọi gói kể cả Free; **phải bật "Code execution and file creation"**.
- Tải lên: Customize → Skills → "+" → "+ Create skill" → "Upload a skill" → ZIP có **thư mục Skill ở gốc**, tên thư mục khớp `name`.

| Điểm vênh | Chi tiết |
|---|---|
| Tên | Tài liệu lập trình: ≤64 ký tự, chữ thường, số, gạch ngang, không chứa "claude"/"anthropic". Nên `name: weekly-report`, giữ "Weekly_Report_Skill_v1.0" làm tên phiên bản. claude.ai có chặn không `[chưa kiểm chứng]` |
| Mô tả | Trợ giúp ghi 200 ký tự, tài liệu lập trình 1.024. Skill mẫu dùng 117 |
| Tên file | `skill.md` (trợ giúp) / `SKILL.md` (lập trình) |
| Chia sẻ | Mặc định cá nhân; chia sẻ tổ chức là Team/Enterprise; không tự đồng bộ sang API, Claude Code |

Chỉ cài Skill từ nguồn tin cậy. **Tự kiểm tra:** Vì sao Skill không được gọi? · Quy tắc dừng có đảm bảo 100%?

### K8. Thiết kế Trợ lý AI ★★ (B5)
- Người dùng · người duyệt · người nhận · vấn đề · quyết định cần hỗ trợ.
- AS-IS, TO-BE, điểm nghẽn; xin nhiều phương án rồi mới chọn. Có thể phương án tốt nhất **không cần AI**.
- Phân vai: Prompt giao · Skill giữ cách làm · Cowork thực thi · Người cấp dữ liệu, xử lý ngoại lệ, duyệt, phát hành.
- Mỗi điểm kiểm tra: AI trình gì · ai quyết · sau đó làm gì.
- Nên biết: bảng RACI.

### K9. Cowork ★★★ (B6)

| Nội dung (trang chính thức, đọc 01/12/2026) | |
|---|---|
| Gói | Desktop (macOS, Windows, Linux beta): mọi gói trả phí. Web, mobile: Pro, Max, Ultra, Team (beta), Enterprise khi quản trị bật |
| Gộp với Chat | Từ 16/9/2026 triển khai dần cho Pro, Max, Ultra: **không còn chọn Chat/Cowork**. Team, Enterprise tùy quản trị. Giao diện cũ còn nút "Cowork" |
| Nơi chạy | Từ 06/10/2026 tác vụ mới trên desktop (Pro, Max, Ultra) **chạy trên đám mây** |
| File trên máy | Chỉ khi ứng dụng desktop mở, thư mục đã kết nối |
| Quyền | Duyệt tự động hoặc thủ công; xóa vĩnh viễn phải cho phép (không gồm computer use) |
| Khuyến nghị an toàn | Thư mục riêng, sao lưu, tránh file tài chính và mật khẩu, theo dõi tác vụ |

**⚠ Không tìm thấy trang chính thức nào nói đặt được thư mục chỉ đọc.** Coi `01_SOURCE_READONLY` là **quy ước trong hướng dẫn, không phải khóa kỹ thuật** cho đến khi tự thử được. Giữ bản gốc ngoài vùng cấp quyền để so sau khi chạy.

Nhật ký do AI ghi nên vẫn phải đối chiếu với file thực tế.

### K10. An toàn và dữ liệu cá nhân ★★★ (gần như không có slide)
- Phân loại trước khi đưa lên: công khai, nội bộ, mật, dữ liệu cá nhân.
- Free, Pro, Max: người dùng **chọn** cho dùng chat huấn luyện hay không (claude.ai/settings/data-privacy-controls); cho phép thì lưu 5 năm, không thì 30 ngày. Không áp cho Team, Enterprise, API. Nguồn mới là kết quả tìm kiếm: **mở đọc trước khi nói với lớp**.
- **Prompt injection:** câu lệnh cài trong tài liệu, email, web. Nội dung tài liệu là dữ liệu, không phải lệnh.
- Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, hiệu lực 01/01/2026 `[chưa kiểm chứng, đọc bản chính thức]`.
- ⚠ **`Slide/DATA/` chứa instruction có vẻ của người thật** (họ tên, công ty, chuyện gia đình, con cái), ẩn danh chưa hết. **Không chiếu, không phát** khi chưa rõ nguồn gốc và chưa được đồng ý; cân nhắc trước khi commit.

### K11. Đo hiệu quả ★★ (B5, B6)
- 120 → ≤45 phút · 6 → ≤3 điểm sửa · 100% vấn đề có nguồn và người phụ trách · 0 lần phát hành chưa duyệt · pilot 4 tuần.
- 120 − 45 = ít nhất 75 phút/báo cáo **nếu đạt mục tiêu**, 4 tuần khoảng 5 giờ. Số 120 là mẫu giả định; một lần chạy trên lớp chưa chứng minh hiệu quả.

---

## Phần 5. Lỗi cần báo người làm slide

| Mức | Chỗ | Lỗi |
|---|---|---|
| Nặng | B5-4 | Số trong hình (300 phút, 6,8 lần) trái B5-5 và B5-13 (120 phút, 6 điểm) |
| Nặng | B4–B6 | Không trang nào nêu tên "ba KPI" và "năm phần báo cáo" |
| Nặng | B1-3 | Mô tả sai khả năng truy cập thông tin của Claude |
| Vừa | B5-11, B5-14/15 | Ba điểm kiểm tra không liệt kê rõ; câu về xung đột và BẢN NHÁP mơ hồ |
| Vừa | B5-16, B6-3 | 4 thư mục thành 5, không có ánh xạ |
| Vừa | B6-3, B6-5 | Khẳng định "chỉ đọc" chưa có căn cứ kỹ thuật |
| Vừa | B2-13, B2-16 | Thứ tự chuỗi lệch B2-8 |
| Vừa | B6-16 | So sánh thời gian khác phạm vi |
| Vừa | B1-6, B1-18 | Mục Styles cần kiểm tra |
| Nhẹ | B1-8, B1-9 | Hình lệch chữ ("04 thành phần", "5 câu hỏi", "dst") |
| Nhẹ | B2-19 | Đánh số 18 trùng |
| Nhẹ | B3-17, B3-23 | "Gắn duyệt", "cơ dấu vết", "có hậu" |
| Nhẹ | B3-13, B3-15 | Hình nhiều mục hơn chữ |
| Nhẹ | B4 | Chân trang khác; B4-3 đánh số trùng; B4-13 mất chữ |
| Nhẹ | B5-8, B6-10 | "Qui trình"; lặp "để sửa", "để chờ" |

---

## Phần 6. Thực hành giảng viên tự làm

| # | Bài | Khối | Dữ liệu | Khi nào |
|---|---|---|---|---|
| T1 | Tour giao diện 2 tài khoản | K1 | | 02/12 |
| T2 | Prompt 4 vòng | K2 | | 03/12 |
| T3 | Project + 5 phép thử | K3 | `B1/.../Project_Knowledge` | 04/12 |
| T4 | 3 thực hành B1 trên Free | K2, K4 | `B1/HocVien` | 05/12 |
| T8a, T10a | Thử khói Skill và Cowork | K7, K9 | `_GiangVien/Skill_mau`, `B6/Workspace_W30` | 06/12 |
| T5–T6 | CRM + 3 thực hành tài liệu | K4, K5 | `B2` | Trước B2 |
| T7 | Làm sạch, KPI, biểu đồ | K6 | `B3` + bảng số neo | Trước B3 |
| T8 | Skill đầy đủ, mỗi kiểm thử vài lần | K7 | `B4` | Trước B4 |
| T9 | Bản 8 ô, kèm một việc thật của mình | K8, K11 | `B5` | Trước B5 |
| T10 | Cowork trọn vẹn, quay video | K9 | `B6` | Trước B6 |
| T11 | Thử cài lệnh trong tài liệu | K10 | Tự tạo | Trước B2 |

**Về dữ liệu:** DATA gốc không khớp tình huống nào trên slide nên cần dữ liệu riêng. Bộ đã tạo phủ các bài của 6 buổi. Báo cáo, file doanh thu, bộ W30 là giả lập. **"Ba KPI" và "5 phần báo cáo" trong bộ W30 là đề xuất của người soạn**, cần MCI đồng ý. Chưa bài nào được chạy thử trên Claude.

---

## Phần 7. Thay đổi sản phẩm cần thử trên tài khoản thật

| Chủ đề | Tình trạng | Thử vào |
|---|---|---|
| Styles | Nhiều blog nói đã chuyển sang Skills; trang chính thức đã đọc không nhắc | 02/12 |
| Projects bản mới (beta) | Từ 30/11/2026 cho Team/Enterprise; Team đủ điều kiện bật mặc định từ 09/12 (**sau Buổi 1 một ngày**) nếu quản trị không tắt. Bản mới chưa chia sẻ được | 02/12, kiểm lại 09/12 nếu lớp dùng Team |
| Cowork gộp Chat | Đã xác nhận, triển khai dần: học viên có thể thấy hai kiểu giao diện | 06/12 |
| Thư mục chỉ đọc | `[chưa kiểm chứng]` | 06/12 |
| Tên, mô tả Skill | Hai nguồn lệch | 06/12 |
| Hạn mức Free trong một buổi | `[chưa kiểm chứng]` | 05/12 |

---

## Phần 8. Câu hỏi gửi MCI ngay

1. Học viên là ai, đã học n8n/Dify chưa, dùng Windows hay Mac, sĩ số?
2. Dùng gói nào: Free, Pro tự mua hay MCI cấp Team? Ai trả phí cho B6?
3. Có bộ dữ liệu thực hành chính thức không? Nếu không, có đồng ý dùng bộ giả lập đã tạo, gồm định nghĩa 3 KPI và 5 phần báo cáo?
4. Bộ instruction trong `DATA` của ai, có được dùng khi dạy không?
5. Ai sửa slide (xem Phần 5)? Giảng viên có được chỉnh không?
6. Lịch Buổi 2–6?

---

## Phụ lục. Nguồn

**Trang chính thức** (đọc 01/12/2026 qua công cụ đọc trang, phần lớn dạng tóm lược; mở bản gốc trước khi trích nguyên văn):
[Bảng giá](https://claude.com/pricing) · [Projects](https://support.claude.com/en/articles/9517075-what-are-projects) · [Dùng Skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude) · [Tạo Skill](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) · [Skills cho lập trình](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) · [Tải file](https://support.claude.com/en/articles/8241126) · [Tạo file](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude) · [Cowork an toàn](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely) · [Cowork web, desktop, mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile) · [Cowork gộp Chat](https://support.claude.com/en/articles/16761823) · [Ghi chú phát hành](https://support.claude.com/en/articles/12138966-release-notes) (chưa đọc nguyên văn phần cuối trang)

**Chỉ qua tìm kiếm:** [chính sách dữ liệu](https://www.anthropic.com/news/updates-to-our-consumer-terms) · [Styles, bên thứ ba](https://freakyjolly.com/claude-styles-guide/)

**Từ kiến thức chung, không tra lại:** phần lớn K0, mẹo prompt, K4, K6, K8, tên và số hiệu luật. Ước lượng giờ học và nhịp 150 phút là đánh giá của người soạn.
