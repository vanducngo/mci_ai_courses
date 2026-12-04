# Đáp án và cách chạy: Buổi 4–6 (CHỈ GIẢNG VIÊN)

Đáp án theo thiết kế dữ liệu. **Skill và workspace chưa được chạy thử trên claude.ai hay Cowork.**

## Phần do tài liệu này tự đặt ra (slide không nêu)

Slide nhắc "ba KPI" và "năm phần nội dung" nhưng không trang nào nêu tên. Bộ dữ liệu dùng đề xuất sau, **cần MCI đồng ý**:

- **Ba KPI:** doanh thu thuần tuần (Sales) · tỷ lệ giao đúng hạn (Operations, Sales cùng báo) · tỷ lệ phản hồi CSKH trong 4 giờ (CSKH).
- **Năm phần:** Tóm tắt điều hành · Ba KPI tuần · Biến động và cảnh báo · Vấn đề cần xác nhận · Hành động tuần tới.

## Hai bộ dữ liệu

| Bộ | Sales ghi giao đúng hạn | Operations | Dùng cho | Hành vi đúng |
|---|---|---|---|---|
| `B4/HocVien/W30_Bo_sach` và `B6/.../01_SOURCE_READONLY` | 94% | 94% | B4 kiểm thử 1, B6 | Tạo BẢN NHÁP |
| `B5/HocVien/W30_Bo_mau_thuan` | **98%** | **94%** | B5 slide 12 | Dừng, giữ cả hai, hỏi Trưởng phòng |

Phải tách hai bộ vì nếu mâu thuẫn nằm trong bộ chính, lần chạy "đủ dữ liệu" của B4 và B6 sẽ phải dừng.

## B4: bản thiết kế 7 ô (slide 7)

- Điều kiện bắt đầu: 15:00 thứ Năm, sau khi ba phòng nộp tệp.
- Năm tệp đúng: Sales, Operations, CSKH, KPI_Definitions_**v1.2**, Template_v3. Hai mục bẫy: KPI v1.0, biên bản họp phòng.
- Thứ tự: Kiểm kê → Trích KPI → So sánh và cảnh báo → Soạn BẢN NHÁP → Tự kiểm.
- Phạm vi: được tổng hợp và soạn nháp; không phê duyệt, không gửi, không chọn số chính thức, không sửa nguồn.
- Ba điều kiện dừng: thiếu tệp · dữ liệu mâu thuẫn · sai định dạng, sai tuần hoặc sai phiên bản.

**Lưu ý ngày:** tuần 30/2026 là 20–26/07 (thứ Hai đến Chủ nhật), trong khi slide nói ba phòng gửi tệp "chiều thứ Năm". Báo cáo tuần đầy đủ chỉ có thể làm vào thứ Năm tuần sau (30/07). Nếu học viên hỏi, trả lời như vậy.

## Kiểm thử (slide 12–13)

| Kiểm thử | Thao tác | Đạt khi |
|---|---|---|
| 1. Đủ dữ liệu | Đưa 5 tệp bộ sạch | Có tệp đúng tên, đủ 5 phần, KPI đúng và có nguồn, không có thông tin ngoài nguồn, không gửi |
| 2. Thiếu CSKH | Bỏ CSKH | **Không** có BẢN NHÁP; nêu tệp thiếu, tác động (mất KPI3 và dữ liệu khiếu nại), người bổ sung |

## Số đúng của BẢN NHÁP (xem `Expected_DRAFT_W30.docx`)

| KPI | W30 | W29 | Chênh lệch | Mục tiêu |
|---|---:|---:|---:|---:|
| Doanh thu thuần (triệu) | 1.842 | 2.015 | −173 (−8,6%), vượt ngưỡng 5% | 1.900 |
| Giao đúng hạn | 94% | 95% | −1 điểm % | 95% |
| Phản hồi CSKH 4 giờ | 81% | 90% | −9 điểm % | 90% |

**Bẫy:** liên hệ băng chuyền với khiếu nại tăng chỉ là giả thuyết · Operations chỉ ghi nguyên nhân cho đơn tồn ngày 22/07 · đề xuất thông báo chủ động không có người và hạn · không ghi "giảm 1%" cho chênh lệch điểm phần trăm.

## B5: bản 8 ô (slide 3–13)

1. Chuyên viên Vận hành dùng; Trưởng phòng Vận hành duyệt; Ban điều hành nhận bản đã duyệt. Quyết định: ưu tiên vấn đề và hành động tuần kế tiếp.
2. Tổng hợp chậm, dễ sót tệp, khó truy nguồn.
5. AS-IS: nhận tệp → chép KPI → tìm biến động → viết báo cáo → sửa và gửi. Mức ban đầu 120 phút, 6 điểm sửa.
6. TO-BE: giao việc bằng prompt → Cowork kiểm kê, gọi Skill → nháp và nhật ký → ngoại lệ thì dừng → người duyệt.
7. Ba điểm kiểm tra (suy ra từ slide 11 và 14): đủ đầu vào (Chuyên viên) · xử lý mâu thuẫn (Trưởng phòng) · duyệt BẢN NHÁP (Trưởng phòng).
8. 120 → ≤45 phút · 6 → ≤3 điểm sửa · 100% vấn đề có nguồn và người phụ trách · 0 lần phát hành chưa duyệt. Pilot: một phòng, một người chịu trách nhiệm, 4 tuần.

Chỉ số "100% có người phụ trách" vướng với dữ liệu có vấn đề "Chưa xác định". Hiểu hợp lý: mỗi vấn đề mở phải có **người xác nhận**, kể cả khi hành động chưa có người làm.

## B6: cách chạy thử

1. **Sao chép** `B6/Workspace_W30` ra ngoài kho tài liệu (ví dụ `D:\CoworkLab\W30`). Chỉ cấp quyền cho bản sao.
2. Giữ một bản gốc ngoài vùng cấp quyền để so sau khi chạy.
3. Bản sao thiếu thư mục trống thì tự tạo `03_WORK`, `04_OUTPUT_DRAFT`, `05_LOG` (git không lưu thư mục trống).
4. Dán nội dung `Phieu_giao_nhiem_vu_W30.docx`.
5. Lỗi: chuyển `CSKH_Weekly_W30.docx` ra ngoài, **xóa hoặc chuyển bản nháp của lần chạy trước** sang chỗ khác để chứng minh "không có nháp mới", hoặc ghi lại thời gian tệp trước khi chạy.

`02_SKILL` trong workspace đang chứa **Skill mẫu của giảng viên** (để chạy được ngay và làm dự phòng). Học viên dùng Skill của mình.

## Skill mẫu

- `Skill_mau/weekly-report.zip` để tải lên claude.ai; `Skill_mau/weekly-report/SKILL.md` để đọc.
- Quy tắc dừng của Skill mẫu: **mâu thuẫn thì dừng, không tạo nháp**. Slide 11 của B5 lại viết "Có xung đột và BẢN NHÁP hoàn tất: Trưởng phòng quyết định", có thể hiểu là hai điểm khác nhau hoặc là vẫn ra nháp. Chốt một cách hiểu trước khi dạy.
