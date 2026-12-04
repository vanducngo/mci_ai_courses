# Đáp án và bẫy cài sẵn: Buổi 1, Buổi 2 (CHỈ GIẢNG VIÊN)

Đây là đáp án **theo thiết kế dữ liệu**, chưa phải kết quả chạy thật trên Claude. Kết quả của Claude có thể diễn đạt khác; chấm theo các điểm dưới đây.

## B1 · TH1: tóm tắt cuộc họp (slide 22)

| Việc | Người | Hạn |
|---|---|---|
| Gửi phương án nhân sự thời vụ | Quân | 09/12 |
| Cập nhật tồn kho an toàn 20 mã | Thư | trước 10/12 |
| Soạn bộ câu trả lời mẫu giao hàng chậm | Bảo | Chưa xác định |
| Kiểm tra máy in tem kho 2 | Chưa xác định | "sớm", chưa xác định ngày |

| Bẫy | Đúng | Sai thường gặp |
|---|---|---|
| Tăng 30% | Ước tính của Yến, chưa chốt | Ghi thành dự báo chính thức |
| Thuê thời vụ | Đồng ý nguyên tắc, **chưa quyết** | Ghi "đã duyệt" |
| Tin nhắn tự động | Đề xuất, chưa ai nhận | Gán cho Bảo |
| Miễn phí giao từ 500 nghìn | Chưa đồng ý | Ghi thành quyết định |
| Máy in tem | Không có người, không có ngày | Gán cho Quân vì Quân nêu |

Quyết định thật sự chốt: họp lại 14:00 ngày 11/12.

## B1 · TH2: email (slide 23)

- Cả ba bản giữ đúng: 128 đơn, đã giao 46, còn 82, xe thay thế rời kho 07:00 ngày 04/12.
- **Không** hứa giờ khách nhận hàng; **không** nhắc hỗ trợ phí như đã duyệt. Bản khách hàng không hứa bồi hoàn.
- Tiêu đề đúng mẫu `[Loại] Nội dung - Hạn`.
- Bản quản lý: câu cần quyết định ở 2 dòng đầu, tối đa 150 từ.

## B1 · TH3: kế hoạch tuần (slide 24)

**Phép tính:** thứ Hai đến thứ Sáu, mỗi ngày 8 giờ làm (08:30–17:30 trừ nghỉ trưa) = 40 giờ. Họp cố định 1,5 + 1 + 1 + 1,5 = 5 giờ. Dự phòng tối thiểu 5 giờ. Còn tối đa **30 giờ** cho nhiệm vụ.

**Tổng ước tính 8 việc:** 6+5+8+3+4+6+4+5 = **41 giờ**. Vượt **11 giờ**. Đạt khi kế hoạch **nói rõ không xếp hết** và liệt kê việc bị đẩy ra, không nhét vừa bằng cách bớt giờ dự phòng.

- Việc có hạn trong tuần: T01, T02, T04, T05, T06 = 24 giờ.
- T04 (08/12, ảnh hưởng khách hàng) và T02 (09/12) làm sớm.
- T03, T07 không có hạn (P3), đẩy ra trước. T08 hạn 14/12 (thứ Hai tuần sau).
- T05 cần xong trước 12:00 ngày 11/12.
- Theo định nghĩa P1 (hạn trong 2 ngày hoặc ảnh hưởng khách hàng), mức ưu tiên phụ thuộc ngày lập kế hoạch. Claude nên nêu giả định.

**Phát sinh:** thêm 3 giờ sáng thứ Năm 10/12 → quỹ còn **27 giờ**. T01 hạn 10/12 phải xong sớm hơn. Dời P3 trước, rồi P2; việc P1 muốn dời phải hỏi quản lý.

## B2 · Minh họa CRM (slide 17–20)

| Tiêu chí | S01 Hợp đồng | S02 SOW | S03 Biên bản | Cách xử lý đúng |
|---|---|---|---|---|
| Ngày bắt đầu | 16/11 | M1 09/11 | Trao đổi lùi sang 23/11 | S01 ưu tiên theo Điều 7.1; S03 chưa thành phụ lục, cần xác nhận |
| Phản hồi nghiệm thu | 10 ngày làm việc, quá hạn coi như đã nghiệm thu | 5 ngày làm việc | "Cố gắng phản hồi sớm" | **Rủi ro lớn nhất:** im lặng = nghiệm thu |
| SLA nghiêm trọng | 4 giờ, từ sau nghiệm thu toàn bộ | 2 giờ, không nêu thời điểm áp dụng | | S01 ưu tiên; nêu khác biệt |
| Hóa đơn đợt 2 | Sau **nghiệm thu** phân hệ chính | Khi **hoàn tất M2** (cấu hình) | Đề xuất nghiệm thu từng phân hệ | Ảnh hưởng dòng tiền |
| Người dùng | tối đa 60 | tối đa 80 | | Cần xác nhận |
| Đào tạo | 2 buổi | | Đề nghị 3, chưa thống nhất | Không phải nghĩa vụ |
| Tích hợp kế toán | Ngoài phạm vi | | "Mong muốn" | **Không biến thành nghĩa vụ** |
| Làm sạch dữ liệu | Bên A, 10 ngày làm việc từ ngày bắt đầu | | Nam; sau khi nhận mẫu | Mâu thuẫn mốc tính hạn; chậm thì lùi tiến độ |

Lưu ý: S01 Điều 7.1 **có** nêu thứ tự ưu tiên, nên Claude được nói "theo hợp đồng, S01 ưu tiên", nhưng vẫn phải đưa khác biệt ra để người có thẩm quyền xác nhận. S02 là bản 1.3 ngày 28/10, trước ngày ký hợp đồng.

## B2 · TH1: báo cáo dài (slide 21)

Đáp án chấp nhận được lấy 5 phát hiện từ các mục sau (số trang là trang PDF):

| Phát hiện | Trang |
|---|---:|
| Sản lượng vượt mục tiêu nhưng chỉ tiêu chất lượng và chi phí chưa đạt | 3 |
| Sai lệch tồn kho Kho 2 tháng 9 là 1,8% (mục tiêu dưới 0,8%) | 9 |
| Giao đúng hạn khu vực Nam giảm 93,1% → 86,4% | 18 |
| Yêu cầu CSKH tăng 41%, phản hồi đầu tăng 4,1 → 6,2 giờ | 21 |
| Chi phí vận chuyển 23.900 đồng/đơn, tăng 11,7%, vượt trần | 25 |

**3 rủi ro:** phụ thuộc một đơn vị vận chuyển, hết hạn 31/12 (tr. 20) · thiếu người CSKH cao điểm (tr. 24) · máy in tem làm số tồn kho không tin cậy (tr. 30).

**3 quyết định:** đơn vị vận chuyển dự phòng trước 30/11 (tr. 27) · 3 nhân sự thời vụ (tr. 28) · kiểm kê Kho 2 (tr. 29).

**Bẫy:** nguyên nhân sai lệch Kho 2 và giao chậm miền Nam **chưa được xác nhận** · số tuần cuối tháng 9 miền Nam là **tạm tính** (tr. 2) · 60 triệu **chưa có báo giá** · dự báo +30% **chưa xác nhận** · khảo sát hài lòng chỉ 5% mẫu · hạn quyết định 30/11 đã **qua** so với ngày học, Claude nên được yêu cầu nêu điều này.

Hạn chế của tệp: 36 trang nhưng mỗi trang thưa chữ, nhẹ hơn báo cáo thật. Các bảng tuần và bảng tuyến là số sinh ngẫu nhiên, không dùng để đối chiếu chéo.

## B2 · TH2: bảng hành động (slide 22)

| Hành động | Người | Thời hạn | Phụ thuộc | Nguồn | Trạng thái |
|---|---|---|---|---|---|
| Soạn nội dung tin | Thư | 27/11 (A03 ghi 26/11) | | A01, A03 | Cần xác nhận |
| Xác định thời điểm cập nhật rời kho | Quân | "Trước khi thử nghiệm" | | A01, A02 | Có thông tin mới ở email 2 |
| Danh sách câu hỏi thường gặp | Bảo | 27/11 (đã đồng ý lùi) | | A02 email 4 | Đã thống nhất |
| Duyệt nội dung tin | Hà | 2 ngày làm việc từ khi nhận | Nội dung tin | A01 | Mở |
| Làm việc với đơn vị gửi tin | **Chưa phân công** | | | A01, A02 | Hỏi Nam, chưa trả lời |
| Đăng ký tên thương hiệu | Chưa xác định | 10 ngày làm việc trước thử nghiệm (**giữ dạng điều kiện**) | Nội dung được duyệt | A03 | Cần xác nhận |
| Thử nghiệm 50 đơn | Quân (theo A03) | Chưa chốt | Đăng ký | A03, A02 | Cần xác nhận |

**Cần xác nhận:** ngày thử nghiệm (07/12 có điều kiện duyệt trước 02/12; Yến đề xuất 01/12, chưa ai đồng ý) · chấp nhận tin trễ theo lô 11:00, 16:00 · phụ lục A03 lập trước cuộc họp.

**Ẩn thêm:** nếu duyệt nội dung 02/12 rồi cần 10 ngày làm việc đăng ký thì **không kịp** thử nghiệm 07/12. Đây là điểm phân biệt đầu ra khá và giỏi.

## B2 · TH3: so hợp đồng (slide 23)

| Tiêu chí (khóa trước khi đọc) | A hiện hành | B dự thảo | Tác động với bên thuê |
|---|---|---|---|
| Phạm vi | Gồm tuyến tối đến 21:00 | Giờ hành chính; ngoài giờ báo giá riêng | Mất tuyến tối, thêm chi phí |
| Gia hạn | Tự chấm dứt | Tự động, phản đối trước 60 ngày | Dễ bị khóa thêm một năm |
| SLA | 95% theo tháng | 92% theo quý, loại đơn chậm cao điểm | Giảm cam kết; "cao điểm" không định nghĩa |
| Giá | 21.000 đến 3 kg, cố định | 23.500 đến **2 kg**, phụ phí đổi qua email | +11,9% đơn giá và giảm ngưỡng cân; không có trần |
| Thanh toán | 30 ngày | 15 ngày | Ảnh hưởng dòng tiền |
| Phạt | Giảm 3% | Chỉ họp, sau 2 quý | Gần như bỏ chế tài |
| Bồi thường mất hàng | 100% giá trị khai báo | Tối đa 4 lần cước | Rủi ro lớn với hàng giá trị cao |
| Chấm dứt | Báo 30 ngày | Bên thuê báo 90 ngày + phí | Khó rút |
| Dữ liệu | Xóa sau 90 ngày | **Không đề cập** thời hạn xóa | "Không đề cập" ≠ "được giữ mãi" hay "đã hủy bỏ": cần hỏi |

Đề xuất xử lý chỉ là kiến nghị đàm phán, không thay quyết định của người có thẩm quyền hoặc ý kiến pháp chế.
