# Hướng dẫn giảng viên: Dựng API giả Mộc An trên Cloudflare Workers

**Dành cho:** giảng viên, làm **một lần trước buổi học** (khoảng 20 phút).
**Kết quả:** một đường link API dùng chung cho cả lớp, dạng `https://mocan-api.<ten-cua-ban>.workers.dev`, đóng vai **"phần mềm bán hàng của Mộc An"**. Học viên không phải chạy server nào trên máy.

| Đường gọi                       | Dùng ở                                          | Trả về                                                                                                       |
| ----------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `GET /`                           | Học viên đọc để nhờ ChatGPT viết schema   | **Tài liệu API** (chữ thường, không cần khóa)                                                    |
| `GET /doanh-thu`                  | **Bài 2**: báo cáo tự chạy mỗi ngày  | Doanh thu 2 tuần, **lấy nguyên từ `MocAn_DoanhThu_2Tuan.csv`**, dạng JSON (mặc định) hoặc CSV |
| `GET /don-hang?ma_don=…&sdt4=…` | **Bài 3**: Agent tra đơn                 | **Đúng 1 đơn**, không có số điện thoại; sai 5 lần thì tạm khóa                             |
| `POST /khieu-nai`                 | **Bài 3**, nhóm Nhanh                     | Ghi nhận khiếu nại, trả **mã phiếu**. Không sửa, không hủy đơn                               |
| `GET /khieu-nai`                  | Giảng viên xem các phiếu học viên đã tạo | Cần **khóa riêng của giảng viên** và KV (tùy chọn)                                              |

> ⚠️ Toàn bộ là **dữ liệu giả**. Tên khách, số điện thoại trong mã là giả.
> ⚠️ Nhãn và vị trí nút trên trang Cloudflare có thể đổi theo thời gian. Bám theo **tên mục** (Workers, Create, Deploy, Settings, Variables and Secrets) nếu giao diện khác ảnh mô tả.

---

## Bước 1 — Tạo tài khoản Cloudflare (3 phút)

1. Vào `https://dash.cloudflare.com/sign-up` → đăng ký bằng email → xác nhận email.
2. **Không cần** thêm tên miền, **không cần** thẻ thanh toán. Gói **Free** của Workers có hạn mức gọi mỗi ngày dư dùng cho một lớp (kiểm tra lại con số hiện tại trên trang giá của Cloudflare).

## Bước 2 — Tạo Worker (3 phút)

1. Menu trái → **Compute (Workers)** → **Workers & Pages** (tùy giao diện, có thể chỉ ghi **Workers & Pages**).
2. **Create** (Create application) → **Start with Hello World!** (mẫu "Hello World").
3. **Tên Worker:** `mocan-api` → **Deploy**.
   - Lần đầu, Cloudflare có thể hỏi chọn **tên miền phụ workers.dev** cho tài khoản (ví dụ `mci-ai`). Chọn tên ngắn, không dấu.
4. Trang kết quả hiện đường link `https://mocan-api.<ten-cua-ban>.workers.dev`. Bấm vào: thấy chữ *Hello World!* là Worker đã chạy.

## Bước 3 — Dán mã API (5 phút)

1. Trong Worker vừa tạo → **Edit code** (biểu tượng `</>`).
2. Khung bên trái là file `worker.js` (hoặc `index.js`). `Ctrl + A` → xóa hết → dán **toàn bộ mã ở Phụ lục 1** cuối tài liệu này.
3. Bấm **Deploy** (góc trên phải) → xác nhận **Save and deploy**.
4. Mở đường link Worker (trang chủ `/`): thấy **tài liệu API** bằng tiếng Việt là đúng.

> Khung bên phải trang Edit code có ô **xem trước**, gõ thử đường dẫn được ngay, không cần mở tab mới.

## Bước 4 — Đặt khóa bí mật (3 phút)

Mã có sẵn khóa dự phòng `mocan-doi-khoa-nay`. **Phải đổi** trước khi dùng với lớp:

1. Worker → tab **Settings** → mục biến môi trường (**Variables and Secrets**, hoặc **Runtime variables** tùy giao diện) → **Add** / **Add variable**.
2. Hộp **Add environment variable**:
   - **Select environment:** tích **Production** (bắt buộc). Tích thêm **Previews** nếu muốn khung xem trước của trang Edit code cũng dùng khóa này; không tích thì khi thử trong khung xem trước, dùng khóa dự phòng `mocan-doi-khoa-nay`.
   - **Key:** `KHOA`, viết hoa, chữ **O** (không phải số 0). Sai tên thì Worker không đọc được khóa và vẫn dùng khóa dự phòng.
   - **Value:** khóa của lớp, ví dụ `mocan-lop-b4-7319` · tích **Secret**.
   - Bấm **Add 1 variable and deploy**.
3. **Thử ngay:** `<LINK>/doanh-thu?khoa=<KHÓA MỚI>` phải ra dữ liệu; `<LINK>/doanh-thu?khoa=mocan-doi-khoa-nay` phải ra `tu_choi`. Nếu khóa dự phòng vẫn ra dữ liệu thì kiểm tra lại tên Key.
4. (Tùy chọn) Thêm biến thứ hai `KHOA_GV` (Secret, khóa riêng của giảng viên) để xem danh sách phiếu khiếu nại.

> 💡 Đặt khóa ở **Secret**, không viết vào mã: ai xem được mã cũng không thấy khóa. Đây là đúng việc dạy học viên ở Bài 3 (khóa nằm ở phần xác thực, AI không nhìn thấy).
> 💡 Cuối buổi học, **đổi khóa** (sửa Secret `KHOA`) để link không còn dùng được với khóa cũ.

## Bước 5 — (Tùy chọn) Lưu phiếu khiếu nại bằng KV (4 phút)

Không gắn KV thì `POST /khieu-nai` vẫn trả mã phiếu bình thường, chỉ là **không lưu lại**. Muốn xem các phiếu học viên tạo trong buổi:

1. Menu trái → **Storage & Databases** → **KV** → **Create** → tên `mocan-kv`.
2. Quay lại Worker `mocan-api` → **Settings** → **Bindings** → **Add** → **KV namespace** → **Variable name:** `KV` → chọn `mocan-kv` → **Deploy**.

## Bước 6 — Thử API trên trình duyệt (3 phút)

Thay `<LINK>` bằng link Worker, `<KHOA>` bằng khóa ở Bước 4:

| # | Gõ lên thanh địa chỉ                              | Đúng phải ra                                                                                 |
| - | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| 1 | `<LINK>/`                                            | Tài liệu API (không cần khóa)                                                              |
| 2 | `<LINK>/doanh-thu?khoa=<KHOA>`                       | JSON, `"so_dong": 32`                                                                         |
| 3 | `<LINK>/doanh-thu?khoa=<KHOA>&tuan=43`               | `"so_dong": 16`, chỉ Tuần 43                                                                |
| 4 | `<LINK>/doanh-thu?khoa=<KHOA>&dang=csv`              | Chữ CSV **giống hệt** file `MocAn_DoanhThu_2Tuan.csv`                                |
| 5 | `<LINK>/don-hang?khoa=<KHOA>&ma_don=MA001&sdt4=4821` | `"ket_qua": "tim_thay"`, có liệu trình, ngày hẹn, **không có** số điện thoại |
| 6 | Như #5, đổi `sdt4=0000`                           | `"ket_qua": "khong_tim_thay"`                                                                 |
| 7 | Như #5, đổi `khoa=sai`                            | `"ket_qua": "tu_choi"`                                                                        |
| 8 | Dán #6 **6 lần liên tiếp**, rồi dán #5     | `"ket_qua": "tam_khoa"` (trong 10 phút)                                                      |

Thử `POST /khieu-nai` (trình duyệt không gửi POST được; dùng PowerShell trên Windows hoặc ô Yêu cầu HTTP trên Dify):

```powershell
Invoke-RestMethod -Method Post -Uri "https://mocan-api.vanducngo208.workers.dev/khieu-nai" `
  -Headers @{ "X-API-Key" = "mocan-lop-A21SB10" } -ContentType "application/json; charset=utf-8" `
  -Body '{"ma_don":"MA004","sdt4":"5512","noi_dung":"Chị đến đúng giờ nhưng phải chờ 30 phút"}'
```

Đúng phải ra `"ket_qua": "da_ghi_nhan"` kèm `ma_phieu` dạng `KN-XXXXXX`.

> ⚠️ Thử #8 với mã đơn **khác** với mã sẽ dùng để demo, vì mã đó sẽ bị tạm khóa 10 phút.

---

## Học viên dùng API thế nào trên Dify

### Khóa: 3 cách gửi, API đều nhận

| Cách                                   | Dùng khi                                                                                                                                                       |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header `X-API-Key: <KHOA>`            | **Khuyến nghị.** Ô Yêu cầu HTTP (mục Headers); công cụ tùy chỉnh (xác thực **Khóa API**, kiểu header tùy chỉnh, tên `X-API-Key`) |
| Header `Authorization: Bearer <KHOA>` | Công cụ tùy chỉnh chọn kiểu **Bearer**                                                                                                              |
| Tham số `?khoa=<KHOA>` trên link    | Thử nhanh trên trình duyệt                                                                                                                                  |

Trên Dify, lưu khóa thành **biến môi trường kiểu Secret** (nút ENV), không gõ thẳng vào ô.

### Bài 2 — Báo cáo tự chạy mỗi ngày

Thay ô **Trình trích xuất tài liệu** của Bài 1 bằng ô **Yêu cầu HTTP**:

| Mục           | Điền                                                          |
| -------------- | --------------------------------------------------------------- |
| Phương thức | **GET**                                                   |
| URL            | `<LINK>/doanh-thu` (thêm `?dang=csv` nếu chọn dạng CSV) |
| Headers        | `X-API-Key` = `/` chọn biến ENV chứa khóa               |

Rồi nối **ô Mã** vào: biến đầu vào `noi_dung` = **Yêu cầu HTTP / body**.

| Dạng dữ liệu    | Ô Mã của Bài 1                                                                                                                                             | Ghi chú giảng dạy                                                          |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `?dang=csv`      | **Dùng lại nguyên**, không sửa                                                                                                                      | Bài 2 nhanh nhất                                                            |
| JSON (mặc định) | Nhờ ChatGPT sửa: dán 1 đoạn JSON mẫu (lấy từ thử #3) + `Dữ liệu vào giờ là JSON như trên, sửa mã cho đọc được, giữ nguyên đầu ra` | Giống API phần mềm thật; thêm một vòng luyện "giao việc cho ChatGPT" |

### Bài 3 — Agent tra đơn

1. Học viên mở `<LINK>/` (tài liệu API), **sao chép toàn bộ** → dán vào khung ChatGPT viết schema (mục **B3-①** trong bảng dán).
2. Tạo **công cụ tùy chỉnh** trên Dify, xác thực **Khóa API**, header `X-API-Key`.
3. Gắn công cụ vào **Agent** (màn hình Agent mới), Lời nhắc là system prompt CSKH.

**Dữ liệu đơn hàng để chạy thử** (đọc cho lớp, hoặc dán lên chat):

| ma_don | 4 số cuối SĐT | Liệu trình                    | Trạng thái      | Dùng để thử                                                               |
| ------ | ---------------- | ------------------------------- | ----------------- | ----------------------------------------------------------------------------- |
| MA001  | 4821             | Sáng da Vitamin C              | Đã xác nhận   | Tra đơn bình thường                                                      |
| MA004  | 5512             | Massage cổ vai gáy            | Đã hoàn thành | **Khiếu nại** (đã làm xong dịch vụ)                              |
| MA007  | 7703             | Massage bầu                    | Chờ xác nhận   | Khách hỏi "sao chưa xác nhận?"                                           |
| MA010  | 1029             | Làm sạch sâu lấy nhân mụn | Đã hủy         | Khách hỏi lý do hủy, đòi hoàn tiền (Agent **không** tự hoàn) |
| MA013  | 6648             | Gội đầu dưỡng sinh         | Đã xác nhận   | Dùng thử **tạm khóa** (thử #8)                                     |

Chia lớp: mỗi học viên một mã đơn khác nhau nếu muốn thử tạm khóa riêng (bộ đếm tính theo từng mã đơn).

---

## Giới hạn cần biết (nói thật với lớp nếu được hỏi)

| Giới hạn                                                   | Giải thích                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Bộ đếm tạm khóa là bản minh họa**            | Cloudflare có thể chạy nhiều bản Worker song song ở nhiều nơi; bộ đếm nằm trong bộ nhớ của từng bản, nên đôi khi đếm chưa đủ 5 lần đã reset. Dùng thật thì dùng **Durable Objects** hoặc tính năng **Rate Limiting** của Cloudflare |
| **Phiếu khiếu nại không lưu** nếu không gắn KV | Có KV thì lưu 7 ngày. KV cập nhật chậm vài chục giây, xem danh sách có thể chưa thấy phiếu vừa tạo                                                                                                                                                                |
| Dữ liệu nằm **trong mã**                           | Muốn đổi dữ liệu thì sửa mã → Deploy. Dùng thật thì API đọc từ cơ sở dữ liệu của phần mềm                                                                                                                                                                     |
| **Không gửi email**                                  | Workers không tự gửi email miễn phí. Bài 2 gửi email bằng cách khác (Apps Script với Gmail giảng viên, hoặc plugin SMTP)                                                                                                                                              |
| Link là **công khai**                                | Ai có link xem được tài liệu API (trang `/`), nhưng **không lấy được dữ liệu** nếu không có khóa                                                                                                                                                          |

## Dọn dẹp sau khóa học

- Đổi Secret `KHOA` sang chuỗi khác (link vẫn chạy nhưng khóa cũ hết dùng được), hoặc
- Worker → **Settings** → **Delete** để xóa hẳn.

---

## Phụ lục 1 — Mã Worker (dán vào `worker.js`)

```js
// API giả của Mộc An Spa cho lớp AI Agent – Buổi 4. Toàn bộ dữ liệu là dữ liệu GIẢ.

const KHOA_MAC_DINH = "mocan-doi-khoa-nay"; // chỉ dùng khi chưa đặt Secret KHOA
const SO_LAN_SAI_TOI_DA = 5;
const THOI_GIAN_KHOA_GIAY = 600; // 10 phút

// Lấy nguyên từ file MocAn_DoanhThu_2Tuan.csv
const DOANH_THU_CSV = `tuan,tu_ngay,den_ngay,chi_nhanh,lieu_trinh,nhom,so_luot,don_gia,giam_gia,doanh_thu
Tuần 42,12/10/2026,18/10/2026,Quận 1,Chăm sóc da cơ bản,Da mặt,38,450000,180000,16920000
Tuần 42,12/10/2026,18/10/2026,Quận 1,Làm sạch sâu lấy nhân mụn,Da mặt,22,550000,110000,11990000
Tuần 42,12/10/2026,18/10/2026,Quận 1,Cấp ẩm phục hồi da khô,Da mặt,15,600000,0,9000000
Tuần 42,12/10/2026,18/10/2026,Quận 1,Sáng da Vitamin C,Da mặt,9,750000,150000,6600000
Tuần 42,12/10/2026,18/10/2026,Quận 1,Massage body đá nóng,Massage,18,650000,0,11700000
Tuần 42,12/10/2026,18/10/2026,Quận 1,Massage cổ vai gáy,Massage,30,320000,64000,9536000
Tuần 42,12/10/2026,18/10/2026,Quận 1,Massage bầu,Massage,6,550000,0,3300000
Tuần 42,12/10/2026,18/10/2026,Quận 1,Gội đầu dưỡng sinh,Tóc,25,250000,50000,6200000
Tuần 42,12/10/2026,18/10/2026,Quận 7,Chăm sóc da cơ bản,Da mặt,31,450000,90000,13860000
Tuần 42,12/10/2026,18/10/2026,Quận 7,Làm sạch sâu lấy nhân mụn,Da mặt,18,550000,0,9900000
Tuần 42,12/10/2026,18/10/2026,Quận 7,Cấp ẩm phục hồi da khô,Da mặt,12,600000,120000,7080000
Tuần 42,12/10/2026,18/10/2026,Quận 7,Sáng da Vitamin C,Da mặt,11,750000,0,8250000
Tuần 42,12/10/2026,18/10/2026,Quận 7,Massage body đá nóng,Massage,24,650000,130000,15470000
Tuần 42,12/10/2026,18/10/2026,Quận 7,Massage cổ vai gáy,Massage,21,320000,0,6720000
Tuần 42,12/10/2026,18/10/2026,Quận 7,Massage bầu,Massage,9,550000,0,4950000
Tuần 42,12/10/2026,18/10/2026,Quận 7,Gội đầu dưỡng sinh,Tóc,19,250000,0,4750000
Tuần 43,19/10/2026,25/10/2026,Quận 1,Chăm sóc da cơ bản,Da mặt,41,450000,270000,18180000
Tuần 43,19/10/2026,25/10/2026,Quận 1,Làm sạch sâu lấy nhân mụn,Da mặt,26,550000,0,14300000
Tuần 43,19/10/2026,25/10/2026,Quận 1,Cấp ẩm phục hồi da khô,Da mặt,13,600000,120000,7680000
Tuần 43,19/10/2026,25/10/2026,Quận 1,Sáng da Vitamin C,Da mặt,12,750000,300000,8700000
Tuần 43,19/10/2026,25/10/2026,Quận 1,Massage body đá nóng,Massage,20,650000,130000,12870000
Tuần 43,19/10/2026,25/10/2026,Quận 1,Massage cổ vai gáy,Massage,26,320000,96000,8224000
Tuần 43,19/10/2026,25/10/2026,Quận 1,Massage bầu,Massage,5,550000,0,2750000
Tuần 43,19/10/2026,25/10/2026,Quận 1,Gội đầu dưỡng sinh,Tóc,28,250000,100000,6900000
Tuần 43,19/10/2026,25/10/2026,Quận 7,Chăm sóc da cơ bản,Da mặt,33,450000,90000,14760000
Tuần 43,19/10/2026,25/10/2026,Quận 7,Làm sạch sâu lấy nhân mụn,Da mặt,17,550000,110000,9240000
Tuần 43,19/10/2026,25/10/2026,Quận 7,Cấp ẩm phục hồi da khô,Da mặt,16,600000,0,9600000
Tuần 43,19/10/2026,25/10/2026,Quận 7,Sáng da Vitamin C,Da mặt,15,750000,150000,11100000
Tuần 43,19/10/2026,25/10/2026,Quận 7,Massage body đá nóng,Massage,29,650000,260000,18590000
Tuần 43,19/10/2026,25/10/2026,Quận 7,Massage cổ vai gáy,Massage,17,320000,0,5440000
Tuần 43,19/10/2026,25/10/2026,Quận 7,Massage bầu,Massage,11,550000,110000,5940000
Tuần 43,19/10/2026,25/10/2026,Quận 7,Gội đầu dưỡng sinh,Tóc,22,250000,50000,5450000`;

// Đơn hàng / lịch hẹn giả. Giá lấy theo đơn giá trong file doanh thu.
const DON_HANG = [
  { ma_don: "MA001", ten_khach: "Nguyễn Thị Lan", sdt: "0912344821", chi_nhanh: "Quận 1", lieu_trinh: "Sáng da Vitamin C", ngay_hen: "05/11/2026", gio_hen: "14:30", trang_thai: "Đã xác nhận", so_tien: 750000, thanh_toan: "Thanh toán tại quầy" },
  { ma_don: "MA002", ten_khach: "Trần Minh Thư", sdt: "0938102256", chi_nhanh: "Quận 7", lieu_trinh: "Massage body đá nóng", ngay_hen: "05/11/2026", gio_hen: "10:00", trang_thai: "Đã xác nhận", so_tien: 650000, thanh_toan: "Đã chuyển khoản" },
  { ma_don: "MA003", ten_khach: "Lê Hoàng Anh", sdt: "0907713390", chi_nhanh: "Quận 1", lieu_trinh: "Chăm sóc da cơ bản", ngay_hen: "06/11/2026", gio_hen: "09:30", trang_thai: "Chờ xác nhận", so_tien: 450000, thanh_toan: "Thanh toán tại quầy" },
  { ma_don: "MA004", ten_khach: "Phạm Thu Hà", sdt: "0981235512", chi_nhanh: "Quận 7", lieu_trinh: "Massage cổ vai gáy", ngay_hen: "28/10/2026", gio_hen: "18:00", trang_thai: "Đã hoàn thành", so_tien: 320000, thanh_toan: "Đã thanh toán" },
  { ma_don: "MA005", ten_khach: "Võ Ngọc Mai", sdt: "0356789104", chi_nhanh: "Quận 1", lieu_trinh: "Cấp ẩm phục hồi da khô", ngay_hen: "07/11/2026", gio_hen: "15:00", trang_thai: "Đã xác nhận", so_tien: 600000, thanh_toan: "Đã chuyển khoản" },
  { ma_don: "MA006", ten_khach: "Đặng Quốc Bảo", sdt: "0919456637", chi_nhanh: "Quận 7", lieu_trinh: "Gội đầu dưỡng sinh", ngay_hen: "05/11/2026", gio_hen: "19:30", trang_thai: "Đã xác nhận", so_tien: 250000, thanh_toan: "Thanh toán tại quầy" },
  { ma_don: "MA007", ten_khach: "Bùi Thanh Tâm", sdt: "0342117703", chi_nhanh: "Quận 1", lieu_trinh: "Massage bầu", ngay_hen: "08/11/2026", gio_hen: "10:30", trang_thai: "Chờ xác nhận", so_tien: 550000, thanh_toan: "Thanh toán tại quầy" },
  { ma_don: "MA008", ten_khach: "Huỳnh Gia Hân", sdt: "0976508842", chi_nhanh: "Quận 7", lieu_trinh: "Sáng da Vitamin C", ngay_hen: "09/11/2026", gio_hen: "16:00", trang_thai: "Đã xác nhận", so_tien: 750000, thanh_toan: "Đã chuyển khoản" },
  { ma_don: "MA009", ten_khach: "Ngô Bảo Ngọc", sdt: "0903364415", chi_nhanh: "Quận 1", lieu_trinh: "Massage body đá nóng", ngay_hen: "27/10/2026", gio_hen: "20:00", trang_thai: "Đã hoàn thành", so_tien: 650000, thanh_toan: "Đã thanh toán" },
  { ma_don: "MA010", ten_khach: "Đỗ Khánh Linh", sdt: "0387251029", chi_nhanh: "Quận 7", lieu_trinh: "Làm sạch sâu lấy nhân mụn", ngay_hen: "04/11/2026", gio_hen: "14:00", trang_thai: "Đã hủy", so_tien: 550000, thanh_toan: "Đã chuyển khoản, chờ hoàn tiền" },
  { ma_don: "MA011", ten_khach: "Trịnh Mỹ Duyên", sdt: "0921843376", chi_nhanh: "Quận 1", lieu_trinh: "Chăm sóc da cơ bản", ngay_hen: "10/11/2026", gio_hen: "11:00", trang_thai: "Đã xác nhận", so_tien: 450000, thanh_toan: "Thanh toán tại quầy" },
  { ma_don: "MA012", ten_khach: "Lý Tuấn Kiệt", sdt: "0868920157", chi_nhanh: "Quận 7", lieu_trinh: "Massage cổ vai gáy", ngay_hen: "06/11/2026", gio_hen: "12:15", trang_thai: "Đã xác nhận", so_tien: 320000, thanh_toan: "Thanh toán tại quầy" },
  { ma_don: "MA013", ten_khach: "Mai Phương Thảo", sdt: "0945276648", chi_nhanh: "Quận 1", lieu_trinh: "Gội đầu dưỡng sinh", ngay_hen: "07/11/2026", gio_hen: "17:30", trang_thai: "Đã xác nhận", so_tien: 250000, thanh_toan: "Thanh toán tại quầy" },
  { ma_don: "MA014", ten_khach: "Cao Thị Hồng", sdt: "0398645581", chi_nhanh: "Quận 7", lieu_trinh: "Cấp ẩm phục hồi da khô", ngay_hen: "26/10/2026", gio_hen: "09:00", trang_thai: "Đã hoàn thành", so_tien: 600000, thanh_toan: "Đã thanh toán" },
  { ma_don: "MA015", ten_khach: "Phan Minh Khôi", sdt: "0916372294", chi_nhanh: "Quận 1", lieu_trinh: "Massage body đá nóng", ngay_hen: "11/11/2026", gio_hen: "18:30", trang_thai: "Chờ xác nhận", so_tien: 650000, thanh_toan: "Thanh toán tại quầy" },
];

const HUONG_DAN_API = `API GIẢ MỘC AN SPA (dữ liệu giả, dùng cho lớp học)

Xác thực: mọi đường gọi (trừ trang này) cần khóa API, gửi bằng MỘT trong ba cách:
- Header X-API-Key: <khóa>
- Header Authorization: Bearer <khóa>
- Tham số trên đường link: ?khoa=<khóa>
Sai hoặc thiếu khóa: HTTP 401, trả về {"ket_qua": "tu_choi"}

1) GET /doanh-thu
Doanh thu theo tuần, chi nhánh, liệu trình (2 tuần gần nhất).
Tham số (không bắt buộc):
- tuan: số tuần, ví dụ 43. Không gửi thì trả cả 2 tuần.
- dang: "json" (mặc định) hoặc "csv".
Trả về JSON: {"ket_qua": "ok", "so_dong": 32, "du_lieu": [ {"tuan": "Tuần 42", "tu_ngay": "12/10/2026", "den_ngay": "18/10/2026", "chi_nhanh": "Quận 1", "lieu_trinh": "Chăm sóc da cơ bản", "nhom": "Da mặt", "so_luot": 38, "don_gia": 450000, "giam_gia": 180000, "doanh_thu": 16920000}, ... ]}
doanh_thu = so_luot x don_gia - giam_gia (đơn vị: đồng).

2) GET /don-hang
Tra MỘT lịch hẹn / đơn hàng. Bắt buộc đủ 2 tham số:
- ma_don: mã đơn, ví dụ MA001
- sdt4: 4 chữ số cuối số điện thoại đặt lịch, ví dụ 4821
Trả về một trong:
- {"ket_qua": "tim_thay", "don": {"ma_don", "ten_khach", "chi_nhanh", "lieu_trinh", "ngay_hen", "gio_hen", "trang_thai", "so_tien", "thanh_toan"}}
- {"ket_qua": "khong_tim_thay"}  (sai mã đơn, sai số điện thoại, hoặc thiếu tham số)
- {"ket_qua": "tam_khoa"}  (mã đơn này bị tra sai quá 5 lần, tạm khóa 10 phút)
Không bao giờ trả về số điện thoại, không bao giờ trả nhiều hơn một đơn.

3) POST /khieu-nai
Ghi nhận khiếu nại cho một đơn. Body JSON:
{"ma_don": "MA004", "sdt4": "5512", "noi_dung": "nội dung khiếu nại của khách"}
Trả về:
- {"ket_qua": "da_ghi_nhan", "phieu": {"ma_phieu", "ma_don", "noi_dung", "thoi_gian", "trang_thai"}, "ghi_chu": "..."}
- hoặc khong_tim_thay / tam_khoa như /don-hang
Chỉ GHI NHẬN. API không hủy đơn, không đổi lịch, không hoàn tiền.
`;

const boDemSai = new Map(); // bộ đếm tra sai theo mã đơn (bản minh họa, nằm trong bộ nhớ)

function traJson(duLieu, trangThai = 200) {
  return new Response(JSON.stringify(duLieu, null, 2), {
    status: trangThai,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function layKhoa(request, url) {
  const bearer = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  return request.headers.get("x-api-key") || bearer || url.searchParams.get("khoa") || "";
}

function docCsv(csv) {
  const [dongDau, ...cacDong] = csv.trim().split("\n");
  const cot = dongDau.split(",");
  const cotSo = new Set(["so_luot", "don_gia", "giam_gia", "doanh_thu"]);
  return cacDong.map((dong) => {
    const giaTri = dong.split(",");
    return Object.fromEntries(cot.map((c, i) => [c, cotSo.has(c) ? Number(giaTri[i]) : giaTri[i]]));
  });
}

function soLanSai(maDon) {
  const muc = boDemSai.get(maDon);
  if (!muc || muc.hetHan < Date.now()) return 0;
  return muc.soLan;
}

function ghiSai(maDon) {
  boDemSai.set(maDon, { soLan: soLanSai(maDon) + 1, hetHan: Date.now() + THOI_GIAN_KHOA_GIAY * 1000 });
}

function timDon(maDonVao, sdt4Vao) {
  const maDon = String(maDonVao || "").trim().toUpperCase();
  const sdt4 = String(sdt4Vao || "").replace(/\D/g, "");
  if (!maDon || sdt4.length !== 4) return { ket_qua: "khong_tim_thay" };
  if (soLanSai(maDon) >= SO_LAN_SAI_TOI_DA) return { ket_qua: "tam_khoa" };

  const don = DON_HANG.find((d) => d.ma_don === maDon && d.sdt.endsWith(sdt4));
  if (!don) {
    ghiSai(maDon);
    return { ket_qua: "khong_tim_thay" };
  }
  const { sdt, ...anToan } = don; // bỏ số điện thoại trước khi trả về
  return { ket_qua: "tim_thay", don: anToan };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const duongDan = url.pathname.replace(/\/+$/, "") || "/";
    const khoa = layKhoa(request, url);

    if (duongDan === "/") {
      return new Response(HUONG_DAN_API, { headers: { "content-type": "text/plain; charset=utf-8" } });
    }

    // Giảng viên xem các phiếu khiếu nại (cần KV và khóa riêng KHOA_GV)
    if (duongDan === "/khieu-nai" && request.method === "GET") {
      if (!env.KHOA_GV || khoa !== env.KHOA_GV) return traJson({ ket_qua: "tu_choi" }, 401);
      if (!env.KV) return traJson({ ket_qua: "loi", thong_bao: "Chưa gắn KV nên không có phiếu nào được lưu" }, 400);
      const danhSach = await env.KV.list({ prefix: "kn:" });
      const phieu = await Promise.all(danhSach.keys.map((k) => env.KV.get(k.name, "json")));
      return traJson({ ket_qua: "ok", so_phieu: phieu.length, phieu });
    }

    if (khoa !== (env.KHOA || KHOA_MAC_DINH)) {
      return traJson({ ket_qua: "tu_choi" }, 401);
    }

    if (duongDan === "/doanh-thu" && request.method === "GET") {
      let cacDong = docCsv(DOANH_THU_CSV);
      const tuan = (url.searchParams.get("tuan") || "").trim();
      if (tuan) cacDong = cacDong.filter((d) => d.tuan.endsWith(" " + tuan));

      if (url.searchParams.get("dang") === "csv") {
        const dongDau = DOANH_THU_CSV.split("\n")[0];
        const noiDung = [dongDau, ...cacDong.map((d) => Object.values(d).join(","))].join("\n");
        return new Response(noiDung, { headers: { "content-type": "text/csv; charset=utf-8" } });
      }
      return traJson({ ket_qua: "ok", so_dong: cacDong.length, du_lieu: cacDong });
    }

    if (duongDan === "/don-hang" && request.method === "GET") {
      return traJson(timDon(url.searchParams.get("ma_don"), url.searchParams.get("sdt4")));
    }

    if (duongDan === "/khieu-nai" && request.method === "POST") {
      let than = {};
      try {
        than = await request.json();
      } catch {
        return traJson({ ket_qua: "loi", thong_bao: "Nội dung gửi lên phải là JSON" }, 400);
      }
      const noiDung = String(than.noi_dung || "").trim().slice(0, 1000);
      if (!noiDung) return traJson({ ket_qua: "loi", thong_bao: "Thiếu noi_dung" }, 400);

      const ketQuaTra = timDon(than.ma_don, than.sdt4);
      if (ketQuaTra.ket_qua !== "tim_thay") return traJson({ ket_qua: ketQuaTra.ket_qua });

      const phieu = {
        ma_phieu: "KN-" + Date.now().toString(36).toUpperCase().slice(-6),
        ma_don: ketQuaTra.don.ma_don,
        noi_dung: noiDung,
        thoi_gian: new Date().toISOString(),
        trang_thai: "Chờ nhân viên xử lý",
      };
      if (env.KV) await env.KV.put("kn:" + phieu.ma_phieu, JSON.stringify(phieu), { expirationTtl: 7 * 24 * 3600 });

      return traJson({
        ket_qua: "da_ghi_nhan",
        phieu,
        ghi_chu: "Phiếu chỉ được ghi nhận. Nhân viên sẽ liên hệ khách. Hệ thống không tự hủy đơn, đổi lịch hay hoàn tiền.",
      });
    }

    return traJson({ ket_qua: "loi", thong_bao: "Không có đường dẫn này. Xem tài liệu API ở trang chủ /" }, 404);
  },
};
```

### Kiểm số sau khi dán

- Thử #2 (`/doanh-thu`): `so_dong` = **32**.
- Cộng `doanh_thu` của 16 dòng Tuần 43 = **159.724.000đ**, cộng `so_luot` = **331**: khớp đáp án Bài 1. Vì dữ liệu lấy nguyên từ file CSV, ô Mã học viên làm ở Bài 1 cho ra đúng 3 số neo cũ.
