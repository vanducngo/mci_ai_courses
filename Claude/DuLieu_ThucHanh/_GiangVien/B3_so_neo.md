# B3: bảng số neo (CHỈ GIẢNG VIÊN)

Sinh bởi `nguon/tao_B3.js`. Số tính theo đúng quy tắc Q1–Q6 trong từ điển KPI. Nếu lớp chọn quy tắc khác thì số sẽ khác.

## Lỗi và tình huống cài sẵn

| Loại | Số lượng | Mã đơn |
|---|---:|---|
| Tổng dòng trong tệp gốc | 2400 | |
| Dòng trùng thừa (Q1) | 23 | DH00094, DH00161, DH00324, DH00379, DH00451, DH00582, DH00717, DH00747, DH00844, DH00915, DH00962, DH01292, DH01487, DH01489, DH01613, DH01639, DH01767, DH01903, DH01934, DH01940, DH02158, DH02238, DH02336 |
| Thiếu miền (Q4) | 17 | DH00079, DH00256, DH00728, DH00820, DH00912, DH00965, DH00983, DH01207, DH01346, DH01423, DH01541, DH01821, DH01928, DH01950, DH02111, DH02186, DH02299 |
| Doanh thu âm (Q5) | 11 | DH00185, DH00186, DH00608, DH00643, DH00764, DH00772, DH00996, DH01086, DH01231, DH01359, DH02017 |
| Ngày dạng chữ (Q2) | 32 | DH00183, DH00231, DH00270, DH00905, DH00972, DH01172, DH01232, DH01257, DH01289, DH01295, DH01366, DH01407, DH01508, DH01523, DH01547, DH01597, DH01606, DH01786, DH01863, DH01886, DH01895, DH01901, DH01988, DH02012, DH02014, DH02019, DH02070, DH02195, DH02212, DH02286, DH02300, DH02311 |
| Miền viết lệch (Q3) | 48 | |
| Kênh viết lệch (Q3) | 27 | |
| Đơn doanh nghiệp lớn, đúng nhưng bất thường (Q6) | 3 | DH01722, DH01867, DH01948 |

## Đối chiếu số dòng

2400 dòng gốc = 2366 dòng Clean_Data + 11 dòng Quarantine + 23 dòng trùng đã loại.

Trong 2366 dòng sạch: 2241 dòng thuộc phạm vi KPI, 125 đơn đã hủy.

## Đối chiếu tổng Doanh_Thu_Gop

| Mục | Giá trị |
|---|---:|
| Tổng cột trong tệp gốc | 1.538.550.000 |
| Phần của 23 dòng trùng | 14.290.000 |
| Phần của 11 dòng Quarantine (số âm) | -8.260.000 |
| Tổng Clean_Data | 1.532.520.000 |

## KPI theo tháng

| Phân khúc | Số đơn | Doanh thu thuần | Lợi nhuận gộp | Biên gộp | Tỷ lệ hoàn |
|---|---:|---:|---:|---:|---:|
| Tháng 1 | 350 | 172.346.000 | 62.246.000 | 36,12% | 3,52% |
| Tháng 2 | 335 | 178.373.000 | 58.538.000 | 32,82% | 7,64% |
| Tháng 3 | 375 | 192.529.000 | 67.564.000 | 35,09% | 4,42% |
| Tháng 4 | 374 | 198.125.000 | 69.625.000 | 35,14% | 4,35% |
| Tháng 5 | 404 | 395.102.000 | 137.477.000 | 34,80% | 1,80% |
| Tháng 6 | 403 | 191.750.000 | 55.478.000 | 28,93% | 10,17% |
| Cả 6 tháng | 2.241 | 1.328.225.000 | 450.928.000 | 33,95% | 4,87% |

## Tháng 6 theo miền

| Phân khúc | Số đơn | Doanh thu thuần | Lợi nhuận gộp | Biên gộp | Tỷ lệ hoàn |
|---|---:|---:|---:|---:|---:|
| Bắc | 167 | 80.474.000 | 25.459.000 | 31,64% | 9,54% |
| Trung | 98 | 46.593.000 | 14.926.000 | 32,03% | 9,17% |
| Nam | 136 | 62.996.000 | 14.464.000 | 22,96% | 11,92% |
| Chưa xác định | 2 | 1.687.000 | 629.000 | 37,29% | 0,00% |

## Tháng 6 theo kênh

| Phân khúc | Số đơn | Doanh thu thuần | Lợi nhuận gộp | Biên gộp | Tỷ lệ hoàn |
|---|---:|---:|---:|---:|---:|
| Website | 148 | 68.380.000 | 21.630.000 | 31,63% | 10,05% |
| Sàn TMĐT | 173 | 86.847.000 | 22.822.000 | 26,28% | 9,38% |
| Cửa hàng | 82 | 36.523.000 | 11.026.000 | 30,19% | 12,24% |

## Tháng 6 theo sản phẩm

| Phân khúc | Số đơn | Doanh thu thuần | Lợi nhuận gộp | Biên gộp | Tỷ lệ hoàn |
|---|---:|---:|---:|---:|---:|
| Bình giữ nhiệt | 110 | 44.527.000 | 15.817.000 | 35,52% | 4,42% |
| Hộp cơm điện | 78 | 43.528.000 | 11.775.000 | 27,05% | 7,48% |
| Đèn bàn LED | 79 | 37.592.000 | 15.396.000 | 40,96% | 0,62% |
| Máy xay mini | 66 | 42.720.000 | 2.590.000 | 6,06% | 26,53% |
| Bộ hộp bảo quản | 70 | 23.383.000 | 9.900.000 | 42,34% | 2,00% |

## Chênh lệch doanh thu thuần tháng 6 so với tháng 5

| Miền | Tháng 5 | Tháng 6 | Chênh lệch |
|---|---:|---:|---:|
| Bắc | 198.925.000 | 80.474.000 | -118.451.000 |
| Trung | 37.591.000 | 46.593.000 | 9.002.000 |
| Nam | 157.077.000 | 62.996.000 | -94.081.000 |
| Chưa xác định | 1.509.000 | 1.687.000 | 178.000 |

| Kênh | Tháng 5 | Tháng 6 | Chênh lệch |
|---|---:|---:|---:|
| Website | 251.243.000 | 68.380.000 | -182.863.000 |
| Sàn TMĐT | 100.273.000 | 86.847.000 | -13.426.000 |
| Cửa hàng | 43.586.000 | 36.523.000 | -7.063.000 |

| Sản phẩm | Tháng 5 | Tháng 6 | Chênh lệch |
|---|---:|---:|---:|
| Bình giữ nhiệt | 38.166.000 | 44.527.000 | 6.361.000 |
| Hộp cơm điện | 227.981.000 | 43.528.000 | -184.453.000 |
| Đèn bàn LED | 49.632.000 | 37.592.000 | -12.040.000 |
| Máy xay mini | 59.805.000 | 42.720.000 | -17.085.000 |
| Bộ hộp bảo quản | 19.518.000 | 23.383.000 | 3.865.000 |

## Câu chuyện cài trong dữ liệu (đáp án phần nhận định)

1. **Tháng 5 bị đội lên** bởi 3 đơn doanh nghiệp lớn. Không tính các đơn này, doanh thu thuần tháng 5 là 213.083.000 (tháng 6: 191.750.000). Học viên giỏi phải nêu điều này trước khi kết luận "tháng 6 giảm".
2. **Miền Nam, Sàn TMĐT, tháng 6:** giảm giá 18–25% so với 0–8% ở nơi khác. Dữ liệu cho thấy mức giảm giá cao; **không** chứng minh có chương trình khuyến mãi nào, cũng không chứng minh nguyên nhân sụt doanh thu.
3. **Máy xay mini, tháng 6:** tỷ lệ hoàn trả cao bất thường. Nguyên nhân (lỗi lô hàng, vận chuyển...) **không có trong dữ liệu**, chỉ được viết là giả thuyết.
4. **Miền Nam ít đơn hơn trong tháng 6** so với cơ cấu các tháng trước.
