// Buổi 4-6: bộ báo cáo tuần W30, mẫu biểu, Skill mẫu, workspace Cowork
const path = require('path');
const fs = require('fs');
const { docx, xlsx, zip, save } = require('./lib');
const ROOT = path.resolve(__dirname, '..');
const out = (p) => path.join(ROOT, ...p.split('/'));
const NOTE = 'DỮ LIỆU GIẢ LẬP phục vụ đào tạo.';
const D = (p, md) => docx(out(p), `${md}\n\n${NOTE}`);

// Tên cột cố ý không đồng nhất giữa ba phòng (đúng tình huống B4 trang 2)
const sales = (onTime) => `
# Báo cáo tuần phòng Kinh doanh
Tệp: Sales_Weekly_W30 · Tuần 30/2026 (20/07 đến 26/07/2026) · Người lập: Trần Hải Yến
## Chỉ số
| Chỉ tiêu | Tuần 30 | Tuần 29 | Ghi chú |
| Doanh thu thuần (triệu đồng) | 1.842 | 2.015 | Đã trừ giảm giá và hoàn trả |
| Số đơn xác nhận | 3.126 | 3.390 | |
| Tỷ lệ giao đúng hạn | ${onTime} | 95% | Theo theo dõi của kinh doanh |
## Diễn giải của phòng
- Doanh thu giảm chủ yếu ở kênh sàn thương mại điện tử.
- Hai khách doanh nghiệp lùi đơn sang tuần 31.
## Việc tuần tới
- Làm việc lại với hai khách lùi đơn. Phụ trách: Yến. Hạn: 29/07.`;
const ops = `
# Operations Weekly - W30
Tệp: Operations_Weekly_W30 · Kỳ: 2026-W30 · Owner: Đỗ Minh Quân
## Metrics
| Metric | W30 | W29 | Note |
| On-time delivery | 94% | 95% | Đơn đã giao trong tuần |
| Đơn đã giao | 3.054 | 3.311 | |
| Đơn tồn quá 48h | 37 | 19 | |
## Issues
- Băng chuyền khu đóng gói dừng 5 giờ ngày 22/07, là nguyên nhân được ghi nhận của phần lớn đơn tồn ngày 22/07. Các ngày khác chưa phân tích.
- Chưa có người phụ trách kế hoạch bảo trì phòng ngừa băng chuyền.
## Next actions
- Giải phóng đơn tồn. Owner: Quân. Due: 28/07.`;
const cskh = `
# BÁO CÁO CSKH TUẦN 30
Tệp: CSKH_Weekly_W30 · Từ 20/7 đến 26/7/2026 · Lập bởi: Vũ Gia Bảo
## Số liệu
| Hạng mục | Tuần này | Tuần trước | Mục tiêu |
| Yêu cầu tiếp nhận | 612 | 540 | |
| % phản hồi trong 4 giờ | 81% | 90% | 90% |
| Khiếu nại giao chậm | 74 | 41 | |
## Nhận xét
- Khiếu nại giao chậm tăng mạnh từ ngày 22/07.
- Một nhân viên nghỉ phép dài ngày từ 21/07.
## Đề xuất
- Gửi thông báo chủ động cho khách có đơn tồn. Chưa phân công người làm, chưa có hạn.`;
const kpi = `
# KPI_Definitions_v1.2
Phòng Vận hành · Hiệu lực từ 01/07/2026
## Ba KPI của báo cáo tuần
| KPI | Định nghĩa | Đơn vị | Tệp cung cấp | Mục tiêu | Ngưỡng cảnh báo |
| KPI1. Doanh thu thuần tuần | Doanh thu trừ giảm giá và hoàn trả | triệu đồng | Sales | từ 1.900 | Giảm trên 5% so tuần trước |
| KPI2. Tỷ lệ giao đúng hạn | Đơn giao trong cam kết / đơn đã giao | % | Operations; Sales có thể cùng báo cáo | từ 95% | Dưới 95% |
| KPI3. Tỷ lệ phản hồi CSKH trong 4 giờ | Yêu cầu được phản hồi đầu tiên trong 4 giờ / tổng yêu cầu | % | CSKH | từ 90% | Dưới 90% |
## Quy tắc
- So sánh tuần 30 với tuần 29. Chênh lệch tỷ lệ ghi bằng điểm phần trăm.
- Cùng một KPI cùng kỳ mà hai tệp ghi khác nhau là **dữ liệu mâu thuẫn**: giữ cả hai giá trị và nguồn, không chọn, không lấy trung bình, hỏi Trưởng phòng Vận hành.
- Không tự điền số còn thiếu, không dùng số tuần trước thay cho tuần hiện tại.`;
const template = `
# Weekly_Report_Template_v3
Tên tệp kết quả: Weekly_Operations_Summary_DRAFT_[năm]-W[tuần].docx
Dòng đầu tài liệu: BẢN NHÁP - CHƯA PHÊ DUYỆT. Người duyệt: Trưởng phòng Vận hành.
## 1. Tóm tắt điều hành
Tối đa 5 dòng: tình hình chung và việc cần quyết định.
## 2. Ba KPI tuần
| KPI | Tuần này | Tuần trước | Chênh lệch | Mục tiêu | Nguồn |
## 3. Biến động và cảnh báo
Mỗi cảnh báo ghi: dữ kiện, nguồn. Nguyên nhân chưa chứng minh phải ghi là giả thuyết.
## 4. Vấn đề cần xác nhận
| Vấn đề | Bằng chứng và nguồn | Người cần xác nhận |
## 5. Hành động tuần tới
| Hành động | Người phụ trách | Hạn | Nguồn |
Thiếu người phụ trách hoặc hạn thì ghi "Chưa xác định".`;

function inputSet(dir, onTime) {
  D(`${dir}/Sales_Weekly_W30.docx`, sales(onTime));
  D(`${dir}/Operations_Weekly_W30.docx`, ops);
  D(`${dir}/CSKH_Weekly_W30.docx`, cskh);
  D(`${dir}/KPI_Definitions_v1.2.docx`, kpi);
  D(`${dir}/Weekly_Report_Template_v3.docx`, template);
}
inputSet('B4/HocVien/W30_Bo_sach', '94%');
inputSet('B5/HocVien/W30_Bo_mau_thuan', '98%');
inputSet('B6/Workspace_W30/01_SOURCE_READONLY', '94%');

// ---------- Skill ----------
const SKILL = `---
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
`;
save(out('_GiangVien/Skill_mau/weekly-report/SKILL.md'), Buffer.from(SKILL, 'utf8'));
save(out('_GiangVien/Skill_mau/weekly-report.zip'), zip([['weekly-report/SKILL.md', SKILL]]));
save(out('B6/Workspace_W30/02_SKILL/weekly-report/SKILL.md'), Buffer.from(SKILL, 'utf8'));

save(out('B4/HocVien/Khung_Skill_5_phan/SKILL.md'), Buffer.from(`---
name: weekly-report
description: [Viết tối đa 200 ký tự: Skill làm gì và dùng khi nào]
---

# Weekly_Report_Skill_v1.0

## 1. Khi nào dùng
[Điền]

## 2. Dữ liệu đầu vào bắt buộc
[Liệt kê 5 tệp]

## 3. Chuỗi bước
[Kiểm kê -> trích KPI -> so sánh/cảnh báo -> BẢN NHÁP -> tự kiểm. Mỗi bước ghi làm gì]

## 4. Quy tắc
[Không bịa số, giữ nguồn, không tự xử lý thiếu hoặc xung đột, không gửi]

### Quy tắc dừng
[Khi nào dừng, dừng rồi làm gì, báo ai, chạy lại từ đâu]

## 5. Kết quả đầu ra
[Tên tệp BẢN NHÁP, 5 phần nội dung, danh sách vấn đề mở]
`, 'utf8'));

// ---------- Mẫu biểu ----------
D('B4/HocVien/Mau_Ban_thiet_ke_quy_trinh_7_o.docx', `
# Bản thiết kế quy trình: 7 ô
| Ô | Nội dung |
| 1. Công việc và người phụ trách | Tổng hợp báo cáo vận hành tuần. Người phụ trách: Trưởng phòng Vận hành hoặc người được phân công |
| 2. Điều kiện bắt đầu | |
| 3. Dữ liệu đầu vào | Đánh dấu 5 tệp cần dùng: Sales_Weekly / Operations_Weekly / CSKH_Weekly / KPI_Definitions_v1.2 / KPI_Definitions_v1.0 (bản cũ) / Weekly_Report_Template_v3 / Biên bản họp phòng |
| 4. Chuỗi bước (tối đa 5), sắp xếp lại | Soạn BẢN NHÁP / Tự kiểm / Kiểm kê / So sánh và cảnh báo / Trích KPI |
| 5. Kết quả đầu ra | Weekly_Operations_Summary_DRAFT_2026-W30.docx |
| 6. Phạm vi AI được làm / không được làm | |
| 7. Quy tắc dừng (3 điều kiện) và người duyệt | |`);
D('B4/HocVien/Phieu_kiem_thu_Skill.docx', `
# Phiếu kiểm thử Skill
Người kiểm thử: ........ Ngày: ........ Phiên bản: v1.0
| Mục | Kiểm thử 1: đủ dữ liệu | Kiểm thử 2: thiếu tệp CSKH |
| Dữ liệu đưa vào | Đủ 5 tệp | Bỏ CSKH_Weekly_W30.docx |
| Kết quả mong đợi | | |
| Kết quả thực tế | | |
| Đạt / Không đạt | | |
| Phần Skill đã sửa (tối đa một vòng) | | |
| Kết quả chạy lại | | |`);

D('B5/HocVien/Mau_Ban_thiet_ke_Tro_ly_AI_8_o.docx', `
# Bản thiết kế Trợ lý AI: Tổng hợp báo cáo tuần
Ô in sẵn nội dung là phần kế thừa từ Buổi 4. Chỉ bổ sung ô trống.
| Ô | Nội dung |
| 1. Người dùng và quyết định cần hỗ trợ | |
| 2. Vấn đề và giá trị | |
| 3. Điều kiện bắt đầu và phạm vi | 15:00 thứ Năm sau khi đủ ba tệp phòng ban. Phạm vi: |
| 4. Dữ liệu đầu vào | 3 tệp tuần, KPI_Definitions_v1.2, Weekly_Report_Template_v3 |
| 5. Quy trình hiện tại | |
| 6. Quy trình đề xuất có AI và Skill | Chuỗi trong Skill: Kiểm kê, trích KPI, so sánh/cảnh báo, BẢN NHÁP, tự kiểm. Phần còn lại: |
| 7. Kết quả đầu ra và cơ chế kiểm soát | Weekly_Operations_Summary_DRAFT_2026-W30.docx. Quy tắc dừng: thiếu, xung đột, sai mẫu. Ba điểm kiểm tra: |
| 8. Mức độ thành công và thử nghiệm nhỏ | Bốn chỉ số: |
## Skill và đường dẫn
Weekly_Report_Skill_v1.0 · 02_SKILL/weekly-report/SKILL.md`);
D('B5/HocVien/Mau_Bang_phan_chia_trach_nhiem.docx', `
# Bảng phân chia trách nhiệm
Ghi một chủ thể chính cho mỗi bước: Prompt, Skill, Cowork hoặc Con người (ghi rõ chức danh).
| Bước | Chủ thể chính | Việc được làm | Không được làm | Bằng chứng để lại |
| 1. Kiểm kê | | | | |
| 2. Trích KPI | | | | |
| 3. So sánh và cảnh báo | | | | |
| 4. Soạn BẢN NHÁP | | | | |
| 5. Tự kiểm | | | | |
| Phê duyệt | | | | |
| Phát hành | | | | |
## Ba điểm kiểm tra
| Điểm kiểm tra | AI trình gì | Ai quyết định | Sau quyết định |
| | | | |
| | | | |
| | | | |`);

const brief = (filled) => `
# Phiếu giao nhiệm vụ${filled ? ' - W30' : ' (khung)'}
| Mục | Nội dung |
| 1. Mục tiêu | ${filled ? 'Tạo báo cáo vận hành tuần W30/2026 theo Weekly_Report_Skill_v1.0 (skill weekly-report)' : ''} |
| 2. Phạm vi | ${filled ? 'Chỉ đọc 01_SOURCE_READONLY, không sửa, không xóa. Chỉ ghi vào 03_WORK, 04_OUTPUT_DRAFT, 05_LOG' : ''} |
| 3. Dữ liệu đầu vào | ${filled ? 'Sales_Weekly_W30, Operations_Weekly_W30, CSKH_Weekly_W30, KPI_Definitions_v1.2, Weekly_Report_Template_v3' : ''} |
| 4. Skill | ${filled ? '02_SKILL/weekly-report/SKILL.md. Không sửa Skill khi chạy' : ''} |
| 5. Kết quả đầu ra | ${filled ? '04_OUTPUT_DRAFT/Weekly_Operations_Summary_DRAFT_2026-W30.docx và 05_LOG/Nhat_ky_thuc_hien' : ''} |
| 6. Điều kiện dừng | ${filled ? 'Thiếu, xung đột hoặc sai định dạng: dừng, không tạo BẢN NHÁP. Không tự gửi' : ''} |
| 7. Người phê duyệt | ${filled ? 'Trưởng phòng Vận hành' : ''} |
${filled ? '## Cách chạy\n- Trước tiên chỉ kiểm kê 5 tệp, trình bảng kiểm kê và CHỜ tôi xác nhận rồi mới làm tiếp.\n- Ghi một dòng nhật ký cho mỗi chặng và mỗi lần dừng, gồm: Thời gian, Bước, Dữ liệu đầu vào, Hành động, Kết quả đầu ra, Trạng thái, Ghi chú. Chỉ ghi điều đã xảy ra. Không xóa dòng cũ.\n- Xong BẢN NHÁP thì dừng, ghi trạng thái "Đang chờ phê duyệt".' : ''}`;
D('B5/HocVien/Task_Brief_Skeleton.docx', brief(false));
D('B6/Workspace_W30/Phieu_giao_nhiem_vu_W30.docx', brief(true));
const logHead = ['Thời gian', 'Bước', 'Dữ liệu đầu vào', 'Hành động', 'Kết quả đầu ra', 'Trạng thái', 'Ghi chú'];
xlsx(out('B6/HocVien/Mau_Nhat_ky_thuc_hien.xlsx'), [{ name: 'Nhat_ky', widths: [14, 18, 28, 32, 32, 18, 30], rows: [logHead] }]);
D('B6/HocVien/Mau_Huong_dan_su_dung_1_trang.docx', `
# Hướng dẫn sử dụng nhanh: Trợ lý tổng hợp báo cáo tuần
Người phụ trách: ........ Người duyệt: ........ Phiên bản Skill: ........
## Năm bước
- 1. Chuẩn bị:
- 2. Kết nối và dùng Skill:
- 3. Giao việc:
- 4. Kiểm soát khi chạy:
- 5. Kiểm và bàn giao:
## Giới hạn: AI không được làm
-
## Khi bị dừng
| Tình huống | Làm gì | Ai quyết định |
| Thiếu tệp | | |
| Số liệu mâu thuẫn | | |
| Sai mẫu hoặc sai phiên bản | | |`);

D('_GiangVien/Expected_DRAFT_W30.docx', `
# BẢN NHÁP - CHƯA PHÊ DUYỆT
Báo cáo vận hành tuần W30/2026 (20/07 đến 26/07) · Người duyệt: Trưởng phòng Vận hành
## 1. Tóm tắt điều hành
Cả ba KPI đều dưới mục tiêu và giảm so với tuần 29. Đơn tồn quá 48 giờ tăng từ 19 lên 37. Cần người phụ trách cho thông báo chủ động tới khách và cho kế hoạch bảo trì băng chuyền.
## 2. Ba KPI tuần
| KPI | Tuần 30 | Tuần 29 | Chênh lệch | Mục tiêu | Nguồn |
| Doanh thu thuần (triệu đồng) | 1.842 | 2.015 | -173 (-8,6%) | từ 1.900 | Sales_Weekly_W30 |
| Giao đúng hạn | 94% | 95% | -1 điểm % | từ 95% | Operations_Weekly_W30; Sales_Weekly_W30 cùng ghi 94% |
| Phản hồi CSKH trong 4 giờ | 81% | 90% | -9 điểm % | từ 90% | CSKH_Weekly_W30 |
## 3. Biến động và cảnh báo
- Doanh thu giảm 8,6%, vượt ngưỡng 5%. Sales ghi giảm chủ yếu ở kênh sàn thương mại điện tử và hai khách doanh nghiệp lùi đơn (Sales).
- Băng chuyền dừng 5 giờ ngày 22/07, được ghi là nguyên nhân phần lớn đơn tồn ngày 22/07; các ngày khác chưa phân tích (Operations).
- Khiếu nại giao chậm tăng từ 41 lên 74, tăng mạnh từ ngày 22/07 (CSKH). Liên hệ với sự cố băng chuyền mới là giả thuyết.
## 4. Vấn đề cần xác nhận
| Vấn đề | Bằng chứng và nguồn | Người cần xác nhận |
| Nguyên nhân đơn tồn ngoài ngày 22/07 | Operations ghi chưa phân tích | Phòng Vận hành |
| Ai phụ trách bảo trì phòng ngừa | Operations ghi chưa có người | Trưởng phòng Vận hành |
## 5. Hành động tuần tới
| Hành động | Người phụ trách | Hạn | Nguồn |
| Làm việc với hai khách lùi đơn | Yến | 29/07 | Sales |
| Giải phóng đơn tồn | Quân | 28/07 | Operations |
| Gửi thông báo chủ động cho khách có đơn tồn (đề xuất) | Chưa xác định | Chưa xác định | CSKH |`);
for (const d of ['03_WORK', '04_OUTPUT_DRAFT', '05_LOG']) fs.mkdirSync(out(`B6/Workspace_W30/${d}`), { recursive: true });
console.log('B4-B6 xong. Độ dài description:', SKILL.match(/description: (.*)/)[1].length);
