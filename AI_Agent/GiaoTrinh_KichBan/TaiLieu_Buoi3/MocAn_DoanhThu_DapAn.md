# Đáp án — Báo cáo doanh thu 2 tuần Mộc An Spa

Dùng để đối chiếu kết quả của quy trình **Bài 1 – Báo cáo doanh thu tuần** (Buổi 3). Số liệu tính bằng máy từ file `MocAn_DoanhThu_2Tuan.csv`. Dữ liệu giả, dùng cho lớp học.

**Cách đọc file:** mỗi dòng là một liệu trình, tại một chi nhánh, trong một tuần. `doanh_thu = so_luot × don_gia − giam_gia`.

- Tuần 42: 12/10/2026 – 18/10/2026 (tuần trước)
- Tuần 43: 19/10/2026 – 25/10/2026 (tuần này)

## 1. Tổng quan

| Chỉ số | Tuần 42 | Tuần 43 | Thay đổi |
|---|---|---|---|
| **Tổng doanh thu** | **146.226.000đ** | **159.724.000đ** | **+13.498.000đ (+9,2%)** |
| Tổng lượt khách | 308 | 331 | +23 (+7,5%) |
| Tổng tiền giảm giá | 894.000đ | 1.786.000đ | +892.000đ (gần gấp đôi) |

## 2. Theo chi nhánh

| Chi nhánh | Tuần 42 | Tuần 43 | Thay đổi |
|---|---|---|---|
| Quận 1 | 75.246.000đ | 79.604.000đ | +5,8% |
| Quận 7 | 70.980.000đ | 80.120.000đ | +12,9% |

Tuần 43, **Quận 7 vượt Quận 1** về doanh thu (tuần 42 Quận 1 cao hơn).

## 3. Theo nhóm dịch vụ

| Nhóm | Tuần 42 | Tuần 43 |
|---|---|---|
| Da mặt | 83.600.000đ | 93.560.000đ |
| Massage | 51.676.000đ | 53.814.000đ |
| Tóc | 10.950.000đ | 12.350.000đ |

## 4. Theo liệu trình (cộng cả 2 chi nhánh)

| Liệu trình | Tuần 42 | Lượt | Tuần 43 | Lượt | Thay đổi |
|---|---|---|---|---|---|
| Chăm sóc da cơ bản | 30.780.000đ | 69 | **32.940.000đ** | 74 | +7,0% |
| Làm sạch sâu lấy nhân mụn | 21.890.000đ | 40 | 23.540.000đ | 43 | +7,5% |
| Cấp ẩm phục hồi da khô | 16.080.000đ | 27 | 17.280.000đ | 29 | +7,5% |
| Sáng da Vitamin C | 14.850.000đ | 20 | 19.800.000đ | 27 | **+33,3%** (tăng mạnh nhất) |
| Massage body đá nóng | 27.170.000đ | 42 | **31.460.000đ** | 49 | +15,8% |
| Massage cổ vai gáy | 16.256.000đ | 51 | 13.664.000đ | 43 | **−15,9%** (giảm duy nhất) |
| Massage bầu | 8.250.000đ | 15 | 8.690.000đ | 16 | +5,3% |
| Gội đầu dưỡng sinh | 10.950.000đ | 44 | 12.350.000đ | 50 | +12,8% |

## 5. Top 3 liệu trình tuần 43 (theo doanh thu)

1. Chăm sóc da cơ bản: 32.940.000đ
2. Massage body đá nóng: 31.460.000đ
3. Làm sạch sâu lấy nhân mụn: 23.540.000đ

## 6. Điểm đáng chú ý (báo cáo tốt nên nêu được)

- **Massage cổ vai gáy giảm 15,9%**, giảm ở **cả hai** chi nhánh (Quận 1: 30 → 26 lượt; Quận 7: 21 → 17 lượt). Là liệu trình duy nhất giảm.
- **Sáng da Vitamin C tăng 33,3%** (20 → 27 lượt).
- **Tiền giảm giá gần gấp đôi** (894.000đ → 1.786.000đ): nhiều khách dùng ưu đãi hơn.
- **Quận 7 tăng nhanh hơn Quận 1** (12,9% so với 5,8%).

## 7. Lỗi AI hay mắc khi làm bài này (dùng khi chữa bài)

| Lỗi | Dấu hiệu |
|---|---|
| Cộng sai tổng | Tổng tuần lệch vài trăm nghìn đến vài triệu so với đáp án |
| Quên trừ giảm giá | Tính `so_luot × don_gia` thay vì dùng cột `doanh_thu` |
| Nhầm tuần | Gọi tuần 42 là "tuần này" |
| Top 3 theo lượt thay vì doanh thu | Đưa Massage cổ vai gáy hoặc Gội đầu vào top 3 (nhiều lượt nhưng giá thấp) |
| Bỏ sót liệu trình giảm | Nhận xét "tất cả đều tăng" |
| Bịa nguyên nhân | "Giảm do thời tiết…": dữ liệu không có thông tin nguyên nhân |
