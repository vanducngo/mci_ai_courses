// Dữ liệu thực hành Buổi 1 và Buổi 2 (toàn bộ là giả lập)
const path = require('path');
const { docx, xlsx, pdf, rng, save } = require('./lib');
const ROOT = path.resolve(__dirname, '..');
const TMP = process.argv[2] || require('os').tmpdir();
const out = (...p) => path.join(ROOT, ...p);
const NOTE = 'DỮ LIỆU GIẢ LẬP phục vụ đào tạo. Công ty, con người và số liệu đều không có thật.';
const D = (file, body) => docx(out(...file.split('/')), `${body}\n\n${NOTE}`);

// ================= BUỔI 1 =================
D('B1/HocVien/Project_Knowledge/Quy_dinh_van_phong.docx', `
# Quy định văn phong và email nội bộ
Công ty Sao Mai · Phòng Vận hành · Bản 2.0 ngày 01/10/2026
## Văn phong
- Xưng "tôi" hoặc "Phòng Vận hành". Gọi người nhận là "anh/chị" kèm tên.
- Câu ngắn, mỗi đoạn một ý. Không dùng từ cảm thán, không dùng biểu tượng cảm xúc.
- Việc cần làm ghi rõ: ai, làm gì, hạn nào.
## Cấu trúc email
- Tiêu đề theo mẫu: [Loại] Nội dung chính - Hạn (nếu có). Loại gồm: Thông báo, Đề nghị, Xác nhận.
- Thân email: bối cảnh (tối đa 3 câu), nội dung, hành động đề nghị, lời kết.
- Email gửi quản lý: kết luận và việc cần quyết định đặt ở 2 dòng đầu, tổng tối đa 150 từ.
## Giới hạn cam kết
- Không hứa ngày hoàn thành, bồi hoàn hoặc giảm phí khi Trưởng phòng Vận hành chưa duyệt.
- Không gửi số liệu chưa đối soát ra ngoài công ty.`);

D('B1/HocVien/Project_Knowledge/Quy_trinh_lam_viec_tuan.docx', `
# Quy trình làm việc tuần
Công ty Sao Mai · Phòng Vận hành
- Giờ làm việc: 08:30 đến 17:30, nghỉ trưa 12:00 đến 13:00, từ thứ Hai đến thứ Sáu.
- Mỗi ngày giữ tối thiểu 1 giờ dự phòng cho việc phát sinh.
- Mức ưu tiên: P1 có hạn trong 2 ngày hoặc ảnh hưởng khách hàng; P2 có hạn trong tuần; P3 không có hạn trong tuần.
- Khi phát sinh cuộc họp: chỉ dời việc P3 trước, sau đó P2. Không dời P1 khi chưa hỏi quản lý.
- Việc không xếp được vào tuần phải liệt kê riêng, không tự bỏ.`);

D('B1/HocVien/Project_Knowledge/Email_mau.docx', `
# Hai email mẫu đúng giọng văn
## Mẫu 1
Tiêu đề: [Đề nghị] Bổ sung chứng từ đối soát tháng 10 - Hạn 05/11
Anh Quân thân mến,
Phòng Vận hành đang đối soát chi phí tháng 10. Hồ sơ hiện thiếu hai biên bản giao nhận ngày 21/10 và 28/10.
Đề nghị anh gửi bổ sung hai biên bản trước 12:00 ngày 05/11.
Trân trọng,
Ngô Minh Thư
## Mẫu 2
Tiêu đề: [Xác nhận] Lịch bảo trì kho ngày 12/11
Chị Yến thân mến,
Phòng Vận hành xác nhận kho tạm ngừng xuất hàng từ 13:00 đến 15:00 ngày 12/11 để bảo trì. Đơn nhận trước 11:00 vẫn xuất trong ngày.
Đề nghị chị thông báo cho nhóm kinh doanh trước 17:00 ngày 10/11.
Trân trọng,
Ngô Minh Thư`);

D('B1/HocVien/TH1_Ghi_chu_cuoc_hop.docx', `
# Ghi chú thô: họp chuẩn bị chiến dịch cuối năm
Thời gian: 14:00 đến 15:10 ngày 04/12/2026. Người dự: Hà (Trưởng phòng Vận hành), Thư (chuyên viên vận hành), Quân (kho), Yến (kinh doanh), Bảo (chăm sóc khách hàng). Người ghi: Thư.
- Hà mở đầu: mục tiêu buổi họp là thống nhất việc chuẩn bị cho đợt bán hàng cuối năm, bắt đầu 15/12.
- Yến: dự báo đơn tăng khoảng 30% so với tuần thường. Con số này Yến nói là ước tính, chưa chốt với marketing.
- Quân: kho chịu được tăng 20% với nhân sự hiện tại. Nếu hơn thì cần thêm 2 người thời vụ. Quân sẽ gửi phương án nhân sự trước thứ Tư 09/12.
- Hà: đồng ý về nguyên tắc việc thuê thời vụ, nhưng chỉ quyết sau khi xem chi phí.
- Bảo: tuần trước có nhiều khách hỏi trạng thái đơn. Đề xuất gửi tin nhắn tự động khi đơn rời kho. Mọi người thấy hay, chưa ai nhận làm.
- Thư: sẽ cập nhật bảng tồn kho an toàn cho 20 mã bán chạy, xong trước 10/12.
- Yến muốn miễn phí giao hàng cho đơn từ 500 nghìn. Hà nói cần tài chính tính lại, chưa đồng ý.
- Bảo nhận soạn bộ câu trả lời mẫu cho khách về giao hàng chậm, chưa nói hạn.
- Quân nhắc: máy in tem ở kho 2 hay lỗi. Hà bảo "kiểm tra sớm".
- Chốt: họp lại 14:00 thứ Sáu 11/12.`);

D('B1/HocVien/TH2_Tinh_huong_email.docx', `
# Tình huống soạn email
Bạn là Ngô Minh Thư, chuyên viên vận hành.
## Dữ kiện đã xác nhận
- Lô hàng 128 đơn dự kiến giao ngày 03/12 bị chậm do xe trung chuyển hỏng.
- Đến 16:00 ngày 03/12 đã giao 46 đơn, còn 82 đơn.
- Kho xác nhận xe thay thế rời kho lúc 07:00 ngày 04/12.
## Chưa xác nhận
- Thời điểm khách nhận được 82 đơn còn lại.
- Có hỗ trợ phí giao hàng cho khách hay không (chưa được duyệt).
## Ba đối tượng nhận
| Phiên bản | Người nhận | Mục đích |
| A. Nội bộ | Chị Yến, kinh doanh | Phối hợp trả lời khách |
| B. Khách hàng | Khách có đơn bị chậm | Thông báo và xin lỗi |
| C. Quản lý | Chị Hà, Trưởng phòng Vận hành | Xin quyết định có hỗ trợ phí giao hàng không |`);

xlsx(out('B1/HocVien/TH3_Nhiem_vu_va_lich_tuan.xlsx'), [
  { name: 'Nhiem_vu', widths: [8, 52, 14, 16, 30], rows: [
    ['Mã', 'Nhiệm vụ', 'Số giờ ước tính', 'Hạn', 'Ghi chú'],
    ['T01', 'Cập nhật tồn kho an toàn 20 mã bán chạy', 6, '10/12', ''],
    ['T02', 'Đối soát chi phí vận chuyển tháng 11', 5, '09/12', 'Tài chính chờ số'],
    ['T03', 'Soạn quy trình tiếp nhận hàng trả', 8, '', 'Không có hạn'],
    ['T04', 'Phản hồi khiếu nại tồn của tuần trước', 3, '08/12', 'Ảnh hưởng khách hàng'],
    ['T05', 'Chuẩn bị số liệu họp ngày 11/12', 4, '11/12', 'Cần xong trước 12:00'],
    ['T06', 'Đào tạo nhân viên mới dùng hệ thống kho', 6, '11/12', ''],
    ['T07', 'Sắp xếp lại thư mục tài liệu dùng chung', 4, '', ''],
    ['T08', 'Rà soát hợp đồng thuê xe ngoài', 5, '14/12', 'Hạn sang tuần sau'],
  ] },
  { name: 'Lich_co_dinh', widths: [14, 16, 12, 12, 40], rows: [
    ['Thứ', 'Ngày', 'Bắt đầu', 'Kết thúc', 'Nội dung'],
    ['Thứ Hai', '07/12', '09:00', '10:30', 'Họp giao ban phòng'],
    ['Thứ Ba', '08/12', '14:00', '15:00', 'Làm việc với nhà vận chuyển'],
    ['Thứ Tư', '09/12', '10:00', '11:00', 'Xem phương án nhân sự thời vụ'],
    ['Thứ Sáu', '11/12', '14:00', '15:30', 'Họp chiến dịch cuối năm'],
  ] },
]);

D('B1/HocVien/TH3_Phat_sinh.docx', `
# Việc phát sinh (chỉ đưa cho học viên sau khi đã có kế hoạch)
Sáng thứ Ba 08/12, chị Hà báo thêm một cuộc họp khẩn với khách hàng doanh nghiệp từ 09:00 đến 12:00 thứ Năm 10/12. Thư phải dự.
Yêu cầu: cập nhật kế hoạch, nêu rõ việc nào bị dời, dời sang đâu và việc nào cần hỏi quản lý.`);

// ================= BUỔI 2: bộ CRM S01-S03 =================
D('B2/HocVien/Minh_hoa_CRM/S01_Hop_dong_trien_khai_CRM.docx', `
# HỢP ĐỒNG TRIỂN KHAI HỆ THỐNG CRM
Mã nguồn: S01 · Số HĐ-2026/118 · Ký ngày 02/11/2026
Bên A (khách hàng): Công ty Sao Mai. Bên B (nhà cung cấp): Công ty Giải pháp Bình Minh.
## Điều 1. Phạm vi
1.1. Bên B triển khai phân hệ Quản lý khách hàng, Quản lý cơ hội bán hàng và Báo cáo cơ bản cho tối đa 60 người dùng.
1.2. Việc tích hợp với hệ thống kế toán không thuộc phạm vi hợp đồng này, trừ khi hai bên ký phụ lục bổ sung.
## Điều 2. Tiến độ
2.1. Dự án bắt đầu ngày 16/11/2026.
2.2. Thời gian triển khai là 12 tuần kể từ ngày bắt đầu.
## Điều 3. Trách nhiệm
3.1. Bên A cung cấp dữ liệu khách hàng đã làm sạch trong vòng 10 ngày làm việc kể từ ngày bắt đầu.
3.2. Bên B chuyển đổi dữ liệu và đào tạo 2 buổi cho người dùng chính.
3.3. Nếu Bên A chậm cung cấp dữ liệu, các mốc tiến độ được lùi tương ứng số ngày chậm.
## Điều 4. Nghiệm thu
4.1. Bên A có 10 ngày làm việc để kiểm thử và phản hồi sau khi Bên B bàn giao.
4.2. Quá thời hạn tại khoản 4.1 mà Bên A không phản hồi bằng văn bản thì hạng mục được coi là đã nghiệm thu.
## Điều 5. Mức dịch vụ (SLA)
5.1. Sự cố nghiêm trọng (hệ thống ngừng hoạt động): phản hồi trong 4 giờ làm việc.
5.2. Sự cố thông thường: phản hồi trong 2 ngày làm việc.
5.3. SLA áp dụng từ ngày nghiệm thu toàn bộ, không áp dụng trong thời gian triển khai.
## Điều 6. Thanh toán
6.1. Tổng giá trị: 480.000.000 đồng, chưa gồm thuế giá trị gia tăng.
6.2. Đợt 1: 30% trong 7 ngày làm việc kể từ ngày ký. Đợt 2: 40% sau khi nghiệm thu phân hệ chính. Đợt 3: 30% sau khi nghiệm thu toàn bộ.
6.3. Bên A thanh toán trong 15 ngày kể từ ngày nhận hóa đơn hợp lệ.
## Điều 7. Thứ tự ưu tiên tài liệu
7.1. Khi có mâu thuẫn, Hợp đồng được ưu tiên hơn Bản mô tả phạm vi công việc. Biên bản họp không làm thay đổi Hợp đồng nếu chưa được lập thành phụ lục có chữ ký.`);

D('B2/HocVien/Minh_hoa_CRM/S02_SOW_pham_vi_cong_viec.docx', `
# BẢN MÔ TẢ PHẠM VI CÔNG VIỆC (SOW)
Mã nguồn: S02 · Phiên bản 1.3 ngày 28/10/2026 · Kèm HĐ-2026/118
## 1. Phạm vi
- Phân hệ Quản lý khách hàng, Quản lý cơ hội, Báo cáo cơ bản.
- Số người dùng: tối đa 80.
- Bàn giao 5 mẫu báo cáo chuẩn.
## 2. Lịch
| Mốc | Nội dung | Thời gian |
| M1 | Khởi động | 09/11/2026 |
| M2 | Xong cấu hình phân hệ chính | Tuần 6 |
| M3 | Chuyển đổi dữ liệu | Tuần 8 |
| M4 | Nghiệm thu toàn bộ | Tuần 12 |
## 3. Nghiệm thu
- Khách hàng kiểm thử và phản hồi trong 5 ngày làm việc sau mỗi lần bàn giao.
## 4. Hỗ trợ
- Sự cố nghiêm trọng: phản hồi trong 2 giờ làm việc.
- Sự cố thông thường: phản hồi trong 2 ngày làm việc.
## 5. Hóa đơn
- Nhà cung cấp xuất hóa đơn đợt 2 khi hoàn tất mốc M2. Khách hàng thanh toán trong 15 ngày.
## 6. Ngoài phạm vi
- Ứng dụng di động riêng.`);

D('B2/HocVien/Minh_hoa_CRM/S03_Bien_ban_hop_khoi_dong.docx', `
# BIÊN BẢN HỌP KHỞI ĐỘNG DỰ ÁN CRM
Mã nguồn: S03 · Ngày 16/11/2026 · Chưa có chữ ký của Bên B
Người dự: Lê Thu Hà, Đỗ Văn Nam (Bên A); Phạm Gia Huy, Vũ Lan Anh (Bên B).
- Anh Nam mong muốn hệ thống kết nối được với phần mềm kế toán để không nhập hai lần. Anh Huy ghi nhận và sẽ xem khả năng.
- Hai bên trao đổi lùi ngày bắt đầu sang 23/11/2026 do Bên A chưa sẵn sàng dữ liệu.
- Anh Nam phụ trách làm sạch dữ liệu khách hàng. Thời hạn: sau khi Bên B gửi mẫu dữ liệu.
- Chị Lan Anh gửi mẫu dữ liệu trong tuần này.
- Chị Hà đề nghị đào tạo 3 buổi thay vì 2. Chưa thống nhất chi phí.
- Anh Huy đề xuất nghiệm thu từng phân hệ để kịp xuất hóa đơn đợt 2.
- Chị Hà nói sẽ cố gắng phản hồi kiểm thử sớm.`);

// ================= TH1: báo cáo vận hành 30-40 trang =================
const R = rng(2026);
const int = (a, b) => a + Math.floor(R() * (b - a + 1));
const pages = [];
pages.push(`
# BÁO CÁO VẬN HÀNH QUÝ 3/2026
Công ty Sao Mai · Phòng Vận hành · Bản trình Ban điều hành ngày 15/10/2026
${NOTE}
## Cấu trúc báo cáo
- Phần A: tổng quan và phương pháp.
- Phần B: kho vận theo từng kho và từng tháng.
- Phần C: giao hàng theo khu vực.
- Phần D: chăm sóc khách hàng.
- Phần E: chi phí, nhân sự, hệ thống.
- Phần F: phụ lục.`);
pages.push(`
# A1. Phương pháp và nguồn số liệu
- Số liệu kho lấy từ hệ thống quản lý kho, chốt ngày 05/10/2026.
- Số liệu giao hàng lấy từ báo cáo đối soát của đơn vị vận chuyển. Tuần cuối tháng 9 của khu vực Nam chưa đối soát xong và đang là số tạm tính.
- Tỷ lệ giao đúng hạn = số đơn giao trong thời gian cam kết chia tổng số đơn đã giao. Đơn hủy không tính.
- Mục tiêu quý: giao đúng hạn từ 95%, sai lệch tồn kho dưới 0,8%, phản hồi khách hàng lần đầu dưới 4 giờ.`);
pages.push(`
# A2. Tổng quan quý
| Chỉ tiêu | Quý 2 | Quý 3 | Mục tiêu quý 3 |
| Số đơn đã giao | 41.250 | {{DON}} | 45.000 |
| Giao đúng hạn | 95,6% | {{OTD}} | từ 95% |
| Sai lệch tồn kho | 0,7% | 0,9% | dưới 0,8% |
| Phản hồi lần đầu (giờ) | 3,6 | 5,3 | dưới 4 |
| Chi phí vận chuyển mỗi đơn (đồng) | 21.400 | 23.900 | tối đa 22.000 |
Sản lượng vượt mục tiêu nhưng ba chỉ tiêu chất lượng và chi phí chưa đạt.`);
const months = ['Tháng 7', 'Tháng 8', 'Tháng 9'];
const kho = ['Kho 1 (Bắc)', 'Kho 2 (Nam)', 'Kho 3 (Trung)'];
for (const k of kho) for (let m = 0; m < 3; m++) {
  const rows = ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'].map((w) => `| ${w} | ${int(2800, 4200)} | ${int(2700, 4100)} | ${int(3, 28)} | ${(int(74, 90) / 100).toFixed(2).replace('.', ',')}% |`).join('\n');
  let extra = `Hoạt động kho trong ${months[m].toLowerCase()} diễn ra theo kế hoạch. Các sai lệch đã được lập biên bản và xử lý trong tuần phát sinh.`;
  if (k === 'Kho 2 (Nam)' && m === 2) extra = `**Ghi nhận đáng chú ý:** sai lệch tồn kho tại Kho 2 trong tháng 9 là 1,8%, gấp hơn hai lần mức mục tiêu 0,8%. Nguyên nhân ban đầu được cho là máy in tem lỗi khiến một số kiện không được quét; chưa có kết quả kiểm kê toàn bộ để xác nhận.`;
  pages.push(`
# B${pages.length - 2}. ${k} - ${months[m]}
| Tuần | Kiện nhập | Kiện xuất | Kiện lỗi | Sai lệch kiểm đếm |
${rows}
${extra}
## Nhân sự và ca làm
Số ca trong tháng: ${int(52, 66)}. Số giờ làm thêm: ${int(110, 260)} giờ. Không ghi nhận tai nạn lao động.
## Việc đã làm
- Sắp xếp lại khu hàng quay vòng nhanh.
- Kiểm tra định kỳ thiết bị quét mã.`);
}
const kv = ['Hà Nội', 'Đồng bằng Bắc Bộ', 'Bắc Trung Bộ', 'Nam Trung Bộ', 'Tây Nguyên', 'TP. Hồ Chí Minh', 'Đông Nam Bộ', 'Tây Nam Bộ'];
const SUM = { don: 0, dung: 0 };
kv.forEach((a, i) => {
  const nam = i >= 5;
  const rows = months.map((m, mi) => {
    const don = int(1700, 2300);
    const otd = nam ? [93.1, 89.8, 86.4][mi] : int(937, 962) / 10;
    SUM.don += don; SUM.dung += don * otd / 100;
    return `| ${m} | ${don} | ${otd.toFixed(1).replace('.', ',')}% | ${int(8, 60)} |`;
  }).join('\n');
  let extra = 'Khu vực không phát sinh thay đổi về đơn vị vận chuyển trong quý.';
  if (a === 'TP. Hồ Chí Minh') extra = '**Ghi nhận đáng chú ý:** giao đúng hạn toàn khu vực Nam giảm từ 93,1% (tháng 7) xuống 86,4% (tháng 9, số tạm tính cho tuần cuối). Thời điểm giảm trùng với việc một đơn vị vận chuyển cắt giảm tuyến tối từ ngày 10/8. Chưa phân tích đủ để khẳng định đây là nguyên nhân duy nhất.';
  if (a === 'Tây Nam Bộ') extra = '**Rủi ro:** 64% đơn khu vực Nam phụ thuộc vào một đơn vị vận chuyển duy nhất. Hợp đồng với đơn vị này hết hạn ngày 31/12/2026 và chưa có đơn vị dự phòng.';
  pages.push(`
# C${i + 1}. Giao hàng - ${a}
| Tháng | Số đơn | Giao đúng hạn | Khiếu nại giao hàng |
${rows}
${extra}
## Phối hợp với đơn vị vận chuyển
Hai bên rà soát tuyến hằng tuần. Biên bản được lưu tại thư mục dùng chung của khu vực.`);
});
const cs = [
  ['Khối lượng yêu cầu', '| Tháng | Yêu cầu | Phản hồi lần đầu (giờ) |\n| Tháng 7 | 3.120 | 4,1 |\n| Tháng 8 | 3.890 | 5,3 |\n| Tháng 9 | 4.410 | 6,2 |\n**Ghi nhận đáng chú ý:** yêu cầu chăm sóc khách hàng tăng 41% từ tháng 7 đến tháng 9, thời gian phản hồi lần đầu tăng từ 4,1 lên 6,2 giờ.'],
  ['Phân loại yêu cầu', '| Loại | Tỷ trọng quý |\n| Hỏi trạng thái đơn | 46% |\n| Giao chậm | 27% |\n| Đổi trả | 18% |\n| Khác | 9% |\nGần một nửa yêu cầu là hỏi trạng thái đơn, loại có thể giảm nếu khách được thông báo tự động.'],
  ['Chất lượng phản hồi', 'Điểm hài lòng sau hỗ trợ đạt 4,1 trên 5 (quý 2: 4,4). Mẫu khảo sát 612 phản hồi, chiếm 5% số yêu cầu; cần thận trọng khi suy rộng.'],
  ['Nhân sự chăm sóc khách hàng', 'Đội có 9 người, 2 người nghỉ việc trong tháng 9.\n**Rủi ro:** trong đợt bán cuối năm, nếu không bổ sung người, khối lượng dự kiến vượt năng lực xử lý. Con số dự báo tăng 30% chưa được marketing xác nhận.'],
];
cs.forEach(([t, b], i) => pages.push(`\n# D${i + 1}. Chăm sóc khách hàng - ${t}\n${b}\n## Việc đã làm\n- Cập nhật bộ câu trả lời mẫu.\n- Họp rà soát khiếu nại hằng tuần.`));
const e = [
  ['Chi phí vận chuyển', '| Tháng | Chi phí mỗi đơn (đồng) |\n| Tháng 7 | 22.100 |\n| Tháng 8 | 23.800 |\n| Tháng 9 | 25.600 |\n**Ghi nhận đáng chú ý:** chi phí vận chuyển mỗi đơn quý 3 là 23.900 đồng, cao hơn quý 2 11,7% và vượt trần 22.000 đồng. Phần tăng chủ yếu đến từ phụ phí chuyến phát sinh tại khu vực Nam.'],
  ['Chi phí kho', 'Chi phí kho trong quý nằm trong ngân sách. Chi phí làm thêm giờ tăng nhưng được bù bằng việc chưa tuyển vị trí còn trống.'],
  ['Đề nghị quyết định 1', '**Cần Ban điều hành quyết định:** có ký thêm một đơn vị vận chuyển dự phòng cho khu vực Nam trước ngày 30/11/2026 hay không. Chi phí thiết lập ước tính 60 triệu đồng, chưa có báo giá chính thức.'],
  ['Đề nghị quyết định 2', '**Cần Ban điều hành quyết định:** phê duyệt tuyển 3 nhân sự chăm sóc khách hàng thời vụ cho giai đoạn 15/12/2026 đến 15/01/2027.'],
  ['Đề nghị quyết định 3', '**Cần Ban điều hành quyết định:** có tổ chức kiểm kê toàn bộ Kho 2 trước đợt bán cuối năm không. Kiểm kê cần ngừng xuất hàng một ngày.'],
  ['Hệ thống và thiết bị', 'Máy in tem tại Kho 2 ghi nhận 14 lần lỗi trong tháng 9. Đã tạo yêu cầu sửa chữa, chưa có lịch thay thế.\n**Rủi ro:** nếu lỗi quét tiếp diễn trong cao điểm, số liệu tồn kho không đủ tin cậy để nhận đơn.'],
  ['An toàn và tuân thủ', 'Đã hoàn thành huấn luyện phòng cháy cho cả ba kho. Không có phát hiện nghiêm trọng.'],
  ['Kế hoạch quý 4', 'Ưu tiên: ổn định giao hàng khu vực Nam, kiểm soát tồn kho Kho 2, giữ thời gian phản hồi khách hàng.'],
];
e.forEach(([t, b], i) => pages.push(`\n# E${i + 1}. ${t}\n${b}`));
for (let i = 1; i <= 4; i++) pages.push(`
# F${i}. Phụ lục số liệu theo tuyến - phần ${i}
| Tuyến | Số chuyến | Số đơn | Tỷ lệ lấp đầy |
${Array.from({ length: 18 }, (_, j) => `| T${String((i - 1) * 18 + j + 1).padStart(3, '0')} | ${int(18, 60)} | ${int(250, 900)} | ${int(61, 94)}% |`).join('\n')}`);
const OTD = (SUM.dung / SUM.don * 100).toFixed(1).replace('.', ',') + '%';
pages[2] = pages[2].replace('{{DON}}', SUM.don.toLocaleString('vi-VN')).replace('{{OTD}}', OTD);
console.log('Quý 3: số đơn', SUM.don, '· giao đúng hạn', OTD);
pdf(out('B2/HocVien/TH1_Bao_cao_van_hanh_Q3.pdf'), pages, TMP, 'Công ty Sao Mai (giả lập) · Báo cáo vận hành Quý 3/2026');

// ================= TH2: biên bản, email, phụ lục =================
D('B2/HocVien/TH2/Bien_ban_hop_trien_khai.docx', `
# Biên bản họp triển khai thông báo trạng thái đơn
Mã nguồn: A01 · Ngày 20/11/2026
- Mục tiêu: gửi tin tự động khi đơn rời kho.
- Chị Thư soạn nội dung tin nhắn, hạn 27/11.
- Anh Quân xác định thời điểm kho cập nhật trạng thái rời kho. Hạn: trước khi thử nghiệm.
- Cần một người làm việc với đơn vị gửi tin nhắn. Chưa phân công.
- Anh Bảo lập danh sách câu hỏi khách thường gặp, hạn 25/11.
- Thử nghiệm dự kiến sau khi có nội dung tin được duyệt.
- Chị Hà duyệt nội dung tin trong 2 ngày làm việc kể từ khi nhận.`);
D('B2/HocVien/TH2/Chuoi_email.docx', `
# Chuỗi email về thử nghiệm thông báo trạng thái đơn
Mã nguồn: A02
## Email 1 · 23/11/2026 · Chị Hà gửi cả nhóm
Tôi muốn bắt đầu thử nghiệm từ ngày 07/12 nếu nội dung tin được duyệt trước 02/12.
## Email 2 · 24/11/2026 · Anh Quân trả lời
Kho cập nhật trạng thái theo lô lúc 11:00 và 16:00, không theo từng đơn. Tôi cần xác nhận khách nhận tin trễ vài giờ có chấp nhận được không.
## Email 3 · 25/11/2026 · Anh Bảo
Danh sách câu hỏi thường gặp tôi xin lùi sang 27/11.
## Email 4 · 25/11/2026 · Chị Hà
Đồng ý lùi danh sách sang 27/11. Về nhà cung cấp tin nhắn, anh Nam hỗ trợ được không?
(Chưa thấy email trả lời của anh Nam.)
## Email 5 · 26/11/2026 · Chị Yến
Tôi nghĩ nên thử nghiệm ngay từ 01/12 cho kịp đợt bán cuối năm.`);
D('B2/HocVien/TH2/Phu_luc_ke_hoach.docx', `
# Phụ lục kế hoạch triển khai
Mã nguồn: A03 · Phiên bản 0.9 ngày 19/11/2026 (lập trước cuộc họp 20/11)
| Việc | Người phụ trách | Thời hạn | Phụ thuộc |
| Soạn nội dung tin nhắn | Thư | 26/11 | Không |
| Danh sách câu hỏi thường gặp | Bảo | 25/11 | Không |
| Đăng ký tên thương hiệu gửi tin | (trống) | 10 ngày làm việc trước thử nghiệm | Nội dung tin được duyệt |
| Thử nghiệm với 50 đơn | Quân | Sau khi đăng ký xong | Đăng ký tên thương hiệu |`);

// ================= TH3: hai phiên bản hợp đồng =================
const hd = (v, c) => `
# HỢP ĐỒNG DỊCH VỤ VẬN CHUYỂN - ${v}
Bên thuê: Công ty Sao Mai. Bên vận chuyển: Công ty Vận tải Đông Dương.
## Điều 1. Phạm vi
${c.phamvi}
## Điều 2. Thời hạn hợp đồng
${c.thoihan}
## Điều 3. Mức dịch vụ
${c.sla}
## Điều 4. Giá và thanh toán
${c.gia}
## Điều 5. Phạt và bồi thường
${c.phat}
## Điều 6. Chấm dứt hợp đồng
${c.chamdut}
## Điều 7. Bảo mật dữ liệu
${c.baomat}`;
D('B2/HocVien/TH3/A_Hop_dong_hien_hanh.docx', hd('BẢN HIỆN HÀNH (mã A, ký 05/01/2026)', {
  phamvi: 'Giao hàng nội thành và liên tỉnh khu vực Nam, gồm cả tuyến tối đến 21:00.',
  thoihan: 'Từ 01/01/2026 đến 31/12/2026. Hết hạn thì chấm dứt, muốn gia hạn phải ký văn bản mới.',
  sla: 'Giao đúng hạn tối thiểu 95% tính theo tháng. Hàng thất lạc phải được xác minh trong 3 ngày làm việc.',
  gia: 'Đơn giá 21.000 đồng mỗi đơn đến 3 kg. Đơn giá cố định trong thời hạn hợp đồng. Thanh toán trong 30 ngày kể từ ngày nhận hóa đơn.',
  phat: 'Nếu giao đúng hạn dưới 95%, bên vận chuyển giảm 3% giá trị hóa đơn tháng đó. Hàng mất được bồi thường 100% giá trị khai báo.',
  chamdut: 'Mỗi bên được chấm dứt hợp đồng khi báo trước 30 ngày.',
  baomat: 'Bên vận chuyển chỉ dùng thông tin người nhận để giao hàng và phải xóa sau 90 ngày.',
}));
D('B2/HocVien/TH3/B_Du_thao_gia_han.docx', hd('DỰ THẢO 2027 DO BÊN VẬN CHUYỂN GỬI (mã B, ngày 20/11/2026)', {
  phamvi: 'Giao hàng nội thành và liên tỉnh khu vực Nam trong giờ hành chính. Tuyến ngoài giờ báo giá theo từng chuyến.',
  thoihan: 'Từ 01/01/2027 đến 31/12/2027. Tự động gia hạn từng năm nếu không bên nào phản đối bằng văn bản trước 60 ngày.',
  sla: 'Giao đúng hạn mục tiêu 92% tính theo quý, không tính đơn bị chậm do cao điểm.',
  gia: 'Đơn giá 23.500 đồng mỗi đơn đến 2 kg. Bên vận chuyển được điều chỉnh phụ phí nhiên liệu hằng tháng và thông báo qua email. Thanh toán trong 15 ngày kể từ ngày nhận hóa đơn.',
  phat: 'Nếu tỷ lệ dưới mục tiêu hai quý liên tiếp, hai bên họp để thống nhất phương án khắc phục. Hàng mất được bồi thường tối đa 4 lần cước vận chuyển.',
  chamdut: 'Bên thuê chấm dứt trước hạn phải báo trước 90 ngày và thanh toán phí chấm dứt bằng một tháng cước bình quân.',
  baomat: '(Dự thảo không có điều khoản về thời hạn lưu giữ và xóa dữ liệu người nhận.) Bên vận chuyển áp dụng biện pháp bảo mật phù hợp.',
}));
console.log('B1, B2 xong. Trang báo cáo (mục):', pages.length);
