---
name: weekly-report
description: Tổng hợp báo cáo vận hành tuần từ tệp Sales, Operations, CSKH thành BẢN NHÁP. Dùng khi được yêu cầu làm báo cáo tuần.
---

# Weekly_Report_Skill_v1.0

## 1. Khi nào dùng
Dùng khi người dùng yêu cầu tổng hợp báo cáo vận hành của một tuần. Không dùng để phê duyệt, gửi báo cáo hoặc phân tích ngoài ba KPI.

## 2. Dữ liệu đầu vào bắt buộc (5 tệp)
- Sales_Weekly_W[tuần]
- Operations_Weekly_W[tuần]
- CSKH_Weekly_W[tuần]
- KPI_Definitions_v1.2
- Weekly_Report_Template_v3

## 3. Chuỗi bước
1. Kiểm kê: lập bảng 5 tệp gồm tên, có/thiếu, kỳ báo cáo, phiên bản, đọc được hay không. Thiếu tệp, sai tuần, sai phiên bản hoặc không đọc được thì DỪNG.
2. Trích KPI: lấy 3 KPI theo KPI_Definitions_v1.2 cho tuần này và tuần trước, kèm tên tệp nguồn. Kiểm tra mọi tệp xem có tệp khác báo cáo cùng KPI không.
3. So sánh và cảnh báo: tính chênh lệch, đối chiếu ngưỡng. Hai giá trị khác nhau cho cùng KPI cùng kỳ thì DỪNG.
4. Soạn BẢN NHÁP theo đúng Weekly_Report_Template_v3.
5. Tự kiểm: đối chiếu lại từng con số với tệp nguồn, đủ 5 phần, mọi KPI có nguồn. Liệt kê điểm chưa đạt.

## 4. Quy tắc
- Không bịa số. Không dùng số tuần trước thay tuần này. Không dùng thông tin ngoài 5 tệp.
- Mọi số và vấn đề đều ghi tệp nguồn.
- Thiếu người phụ trách hoặc hạn thì ghi "Chưa xác định".
- Nguyên nhân chưa được nguồn chứng minh thì ghi là giả thuyết.
- Không sửa tệp nguồn. Không gửi, chia sẻ hay phát hành.

### Quy tắc dừng
Khi DỪNG: KHÔNG tạo tệp BẢN NHÁP. Trả lời đúng 4 mục:
1. Đã dừng ở bước nào.
2. Bằng chứng: tệp thiếu, hoặc hai giá trị kèm hai tên tệp.
3. Tác động đến báo cáo.
4. Cần ai làm gì (thiếu tệp: người phụ trách phòng bổ sung; mâu thuẫn: Trưởng phòng Vận hành chọn số chính thức).
Sau khi được bổ sung hoặc có quyết định: chạy lại từ bước 1. Nếu đã có quyết định về số chính thức, ghi quyết định, người quyết định và vẫn nêu giá trị còn lại ở mục Vấn đề cần xác nhận.

## 5. Kết quả đầu ra
- Tệp: Weekly_Operations_Summary_DRAFT_[năm]-W[tuần].docx, dòng đầu ghi "BẢN NHÁP - CHƯA PHÊ DUYỆT".
- 5 phần: Tóm tắt điều hành · Ba KPI tuần · Biến động và cảnh báo · Vấn đề cần xác nhận · Hành động tuần tới.
- Cuối câu trả lời: danh sách vấn đề còn mở và trạng thái "Đang chờ phê duyệt".
