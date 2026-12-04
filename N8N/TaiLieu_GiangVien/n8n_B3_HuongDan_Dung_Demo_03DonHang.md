# Buổi 3 · Dựng và demo workflow `03_DonHang`

> Dành cho giảng viên. Đi cùng `n8n_B3_KichBan_DayDu.md`.
> File kèm theo, trong `N8N/DuAn_CuaHang/WorkflowMau/`: `03_DonHang_Mau.json` (import), `So_do_03DonHang.pdf` (sơ đồ, 5 trang), `So_do_03DonHang.png` (ảnh toàn cảnh).
> Đã chạy thử trên n8n 2.48.7 ngày 03/12/2026 với 50 đơn từ CSV; các node gửi ra ngoài được thay bằng node giả. **Chưa thử với Google Sheets, Telegram, Discord, Gmail, Zalo thật.**

<!-- PDF: B3_HuongDan_Dung_Demo_03DonHang | Dựng và demo workflow 03_DonHang | Sơ đồ nối dây, cấu hình từng node, kịch bản demo -->

## 1. Sơ đồ

Bản vẽ đầy đủ, có số thứ tự node và số item trên dây: mở `So_do_03DonHang.pdf` (trang 1 toàn cảnh, trang 2–5 phóng to).

```text
CHẶNG A                         CHẶNG C            CHẶNG D
1 Bat_Dau ─► 2 Doc_DonHang ─► 3 Chuan_Hoa_Don ─► 10 Tinh_Hoa_Hong ─┬─► 11 Du_Lieu_Hop_Le (If)
   │          ▲                                                    │        │ true ─► 12 Phan_Loai (Switch)
   │        4 Hang_Ngay_18h (tắt)                                  │        │ false ─► 13 Ghi_DonLoi
   │                                                               │        └ false ─► 14 Gom_DonLoi
   │                                                               │
   │                                    CHẶNG F                    └─► 23 Tong_Theo_NV ─► 24 Soan_Bao_Cao
   │                                                                      ├─► 25 Bao_Cao_Nhom
   │                                                                      └─► 26 Gui_Zalo (tắt)
   │  CHẶNG B
   └─► 5 Don_Mau_3_Mon ─► 6 Xe_Mon ─► 7 Tinh_Tien_Mon ─┬─► 8 Gom_Lai
                                                       └─► 9 Tong_Don
```

```text
CHẶNG E · từ 12 Phan_Loai
 cổng 0 Cho_CK    (8)  ─► 16 Gom_ChoCK ─► 17 Email_KeToan
 cổng 1 Hoan_Tien (2)  ─► 18 Bao_HoanTien
 cổng 2 VIP       (6)  ─► 19 Bao_VIP
 cổng 3 Thuong    (31) ─► 20 Chia_Lo ─(loop)─► 21 Bao_Sale_Discord ─► 22 Nghi_2s ─┐
                            ▲                                                     │
                            └─────────────────── quay lại ────────────────────────┘
 cổng 4 Khong_Ro  (0)  ─► 14 Gom_DonLoi ─► 15 Bao_DonLoi
```

## 2. Chuẩn bị trước khi dựng

| # | Cần có | Cách làm |
| --- | --- | --- |
| 1 | Google Sheet `LaNho_DonHang`, tab `DonHang` | File → Import → Upload `don_hang_50.csv` → Replace current sheet, **bỏ tick** "Convert text to numbers, dates, and formulas" |
| 2 | Tab `DonLoi` trong cùng file | Hàng 1: `maDon`, `tenKhach`, `sdt`, `tongTien`, `lyDoLoi`, `nhanVien`, `ngayGhi` (mỗi tên một ô) |
| 3 | Credential | `GoogleSheets_LaNho`, `Gmail_LaNho`, `Telegram_LaNho`, `Discord_LaNho` (webhook) |
| 4 | Chat ID cá nhân (số dương), Chat ID nhóm (số âm) | Như Buổi 1, 2 |
| 5 | Email nhận thử | Email của chính bạn |
| 6 | Zalo token và `chat_id` (nếu demo Zalo) | Ghi vào Notepad, không chiếu |

## 3. Cách nhanh: import file (5 phút)

1. n8n → Overview → **Create workflow**.
2. Menu `...` góc trên phải → **Import from file** → chọn `03_DonHang_Mau.json`. Đặt tên `03_DonHang` → **Ctrl + S**.
3. Mở lần lượt các node trong bảng dưới, chọn credential và điền chỗ trống.

| Node | Credential | Phải điền |
| --- | --- | --- |
| `Doc_DonHang` | `GoogleSheets_LaNho` | Document = `LaNho_DonHang`; Sheet = `DonHang` |
| `Ghi_DonLoi` | `GoogleSheets_LaNho` | Document = `LaNho_DonHang`; Sheet = `DonLoi`; xem lại 7 cột và Column to match on = `maDon` |
| `Email_KeToan` | `Gmail_LaNho` | To: thay `DAN_EMAIL_CUA_BAN@gmail.com` |
| `Bao_DonLoi` | `Telegram_LaNho` | Chat ID: thay `DAN_CHAT_ID_CA_NHAN` |
| `Bao_VIP`, `Bao_HoanTien`, `Bao_Cao_Nhom` | `Telegram_LaNho` | Chat ID: thay `DAN_CHAT_ID_NHOM` |
| `Bao_Sale_Discord` | `Discord_LaNho` | Connection Type = Webhook |
| `Gui_Zalo` (đang tắt) | không có | URL: thay `<DAN_TOKEN>`; `chat_id`: thay `DAN_CHAT_ID_ZALO`; chọn node bấm `D` để bật |

File này không chứa khóa, Chat ID hay token nào, nên **gửi thẳng cho lớp được**. Bản của bạn sau khi điền thì không gửi.

## 4. Cách dựng tay từng node (khoảng 60–90 phút lần đầu)

Quy tắc: bấm `+` ở bên phải node nguồn để thêm node, đổi tên ngay (bấm vào tên), **Execute step**, so cột "Phải thấy". Ô có `{{ }}` phải để chế độ **Expression**. Trong ô Expression không gõ thêm dấu `=` ở đầu.

### Chặng A · Cổng vào và dữ liệu

| # | Tên node | Thêm node | Nối từ | Cấu hình | Phải thấy |
| --- | --- | --- | --- | --- | --- |
| 1 | `Bat_Dau` | Trigger manually | (node đầu) | không | |
| 2 | `Doc_DonHang` | Google Sheets → Get row(s) in sheet | `Bat_Dau` | Resource: Sheet Within Document; Operation: **Get Row(s)**; Document; Sheet `DonHang`; không đặt Filters | 50 item |
| 3 | `Chuan_Hoa_Don` | Edit Fields (Set) | `Doc_DonHang` | Mode: Manual Mapping; bật **Include Other Input Fields**; 4 trường ở khung 4.1 | 50 item, có `ngayDatVN` |
| 4 | `Hang_Ngay_18h` | Schedule Trigger | nối **vào** `Doc_DonHang` | Trigger Interval: Days; Trigger at Hour: 6pm. Chọn node, bấm `D` để **tắt** | node xám |

**4.1. Bốn trường của `Chuan_Hoa_Don`** (đều là String):

```text
tenKhach    {{ ($json.tenKhach || '').trim() }}
sdt         {{ String($json.sdt || '').replace(/\D/g, '') }}
email       {{ ($json.email || '').trim().toLowerCase() }}
ngayDatVN   {{ DateTime.fromISO($json.ngayDat).toFormat('dd/MM/yyyy') }}
```

### Chặng B · Phòng thí nghiệm mảng

| # | Tên node | Thêm node | Nối từ | Cấu hình | Phải thấy |
| --- | --- | --- | --- | --- | --- |
| 5 | `Don_Mau_3_Mon` | Edit Fields (Set) | `Bat_Dau` (kéo thêm dây thứ hai) | Mode: **JSON**; dán khung 4.2 | 1 item |
| 6 | `Xe_Mon` | Split Out | `Don_Mau_3_Mon` | Fields To Split Out: `items`; Include: **All Other Fields** | 3 item; món nằm trong `items`, ví dụ `items.sp` |
| 7 | `Tinh_Tien_Mon` | Edit Fields (Set) | `Xe_Mon` | bật Include Other Input Fields; 3 trường ở khung 4.3 | 3 item; `thanhTien` 500000, 180000, 360000 |
| 8 | `Gom_Lai` | Aggregate | `Tinh_Tien_Mon` | Aggregate: **All Item Data (Into a Single List)**; Put Output in Field: `data` | 1 item |
| 9 | `Tong_Don` | Summarize | `Tinh_Tien_Mon` | Fields to Summarize: Sum `thanhTien`; Add Field: Sum `sl` | `sum_thanhTien` 1040000; `sum_sl` 6 |

**4.2. JSON của đơn mẫu**

```json
{
  "maDon": "DH-MAU",
  "tenKhach": "Nguyễn Thị Lan",
  "items": [
    { "sp": "Kem dưỡng", "sl": 2, "gia": 250000 },
    { "sp": "Sữa rửa mặt", "sl": 1, "gia": 180000 },
    { "sp": "Toner", "sl": 3, "gia": 120000 }
  ]
}
```

**4.3. Ba trường của `Tinh_Tien_Mon`**

```text
sp          (String)  {{ $json.items.sp }}
sl          (Number)  {{ $json.items.sl }}
thanhTien   (Number)  {{ $json.items.sl * $json.items.gia }}
```

> Sau Split Out với All Other Fields, mỗi item giữ tên `items` và bên trong là một món. Viết `$json.sl` sẽ ra lỗi `'thanhTien' expects a number but we got 'NaN'`. Đây cũng là ví dụ "đối tượng lồng" để dạy.

### Chặng C · Code

| # | Tên node | Thêm node | Nối từ | Cấu hình | Phải thấy |
| --- | --- | --- | --- | --- | --- |
| 10 | `Tinh_Hoa_Hong` | Code | `Chuan_Hoa_Don` | Mode: **Run Once for Each Item**; Language: JavaScript; xóa mã mẫu, dán khung 4.4 | 50 item, có `tongTienSo`, `loiDuLieu`, `commission`, `isHighValue` |

**4.4. Mã `Tinh_Hoa_Hong`**

```javascript
// Mode: Run Once for Each Item
const NGUONG_VIP        = 10000000;   // đơn từ 10 triệu là VIP
const NGUONG_MIEN_SHIP  = 5000000;    // đơn trên 5 triệu miễn ship
const TY_LE_HOA_HONG    = 0.05;       // hoa hồng 5%

const don = $input.item.json;

// 1) Ép tiền về SỐ. Sheets trả CHỮ; ô trống hoặc "3.450.000" sẽ thành 0
const tongTienSo = Number(don.tongTien) || 0;

// 2) Đánh dấu dòng lỗi
const thieuTien = tongTienSo <= 0;
const thieuSdt  = !don.sdt;

return {
  json: {
    ...don,
    tongTienSo,
    loiDuLieu: thieuTien || thieuSdt,
    lyDoLoi: thieuTien
      ? 'Tiền trống hoặc sai định dạng'
      : (thieuSdt ? 'Thiếu số điện thoại' : ''),
    shippingFee: tongTienSo > NGUONG_MIEN_SHIP ? 0 : 30000,
    commission: Math.round(tongTienSo * TY_LE_HOA_HONG),
    isHighValue: tongTienSo >= NGUONG_VIP
  }
};
```

### Chặng D · If và Switch

| # | Tên node | Thêm node | Nối từ | Cấu hình | Phải thấy |
| --- | --- | --- | --- | --- | --- |
| 11 | `Du_Lieu_Hop_Le` | If | `Tinh_Hoa_Hong` | `{{ $json.loiDuLieu }}` · kiểu Boolean · **is false** | true 47, false 3 |
| 12 | `Phan_Loai` | Switch | cổng **true** của If | Mode: **Rules**; 4 quy tắc ở khung 4.5; Options → **Fallback Output** = Extra Output; Options → **Rename Fallback Output** = `Khong_Ro` | 8 / 2 / 6 / 31 / 0 |

**4.5. Bốn quy tắc, đúng thứ tự này.** Mỗi quy tắc bật **Rename Output** và gõ tên cổng.

| Cổng | Rename Output | Điều kiện |
| --- | --- | --- |
| 0 | `Cho_CK` | `{{ $json.trangThai }}` · String · is equal to · `Chờ chuyển khoản` |
| 1 | `Hoan_Tien` | `{{ $json.trangThai }}` · String · is equal to · `Đã hoàn tiền` |
| 2 | `VIP` | `{{ $json.isHighValue }}` · Boolean · **is true** |
| 3 | `Thuong` | `{{ $json.trangThai }}` · String · is equal to · `Đã thanh toán` |

Không bật **Send data to all matching outputs**. Chép chữ trạng thái từ Sheet để đúng dấu.

> Quy tắc `VIP` chỉ hỏi `isHighValue`. Đơn DH0015 (11,9 triệu, chờ chuyển khoản) khớp cả `Cho_CK` lẫn `VIP`, và `Cho_CK` thắng vì đứng trên. Kéo `VIP` lên đầu thì VIP thành 7, `Cho_CK` còn 7.

### Chặng E · Hành động theo nhánh

| # | Tên node | Thêm node | Nối từ | Cấu hình | Phải thấy |
| --- | --- | --- | --- | --- | --- |
| 13 | `Ghi_DonLoi` | Google Sheets → Append or update row | cổng **false** của If | Operation: **Append or Update Row**; Sheet `DonLoi`; Column to match on: `maDon`; map 6 cột cùng tên, `ngayGhi` = `{{ $now.toISO() }}` | tab `DonLoi` 3 dòng |
| 14 | `Gom_DonLoi` | Aggregate | cổng **false** của If **và** cổng `Khong_Ro` của Switch | All Item Data; field `data` | 1 item |
| 15 | `Bao_DonLoi` | Telegram → Send a text message | `Gom_DonLoi` | Chat ID cá nhân; Text: khung 4.6 | 1 tin, 3 đơn |
| 16 | `Gom_ChoCK` | Aggregate | cổng `Cho_CK` | All Item Data; field `data` | 1 item (8 đơn) |
| 17 | `Email_KeToan` | Gmail → Send a message | `Gom_ChoCK` | To: email của bạn; Subject và Message: khung 4.7; Email Type: **HTML** | 1 email |
| 18 | `Bao_HoanTien` | Telegram → Send a text message | cổng `Hoan_Tien` | Chat ID nhóm; Text: khung 4.8 | 2 tin |
| 19 | `Bao_VIP` | Telegram → Send a text message | cổng `VIP` | Chat ID nhóm; Text: khung 4.9 | 6 tin |
| 20 | `Chia_Lo` | Loop Over Items (Split in Batches) | cổng `Thuong` | Batch Size: **5**. Xóa node "Replace Me" n8n tự thêm | |
| 21 | `Bao_Sale_Discord` | Discord → Send a message (Webhook) | cổng **loop** của `Chia_Lo` | Connection Type: Webhook; Message: khung 4.10 | 31 tin |
| 22 | `Nghi_2s` | Wait | `Bao_Sale_Discord` | Resume: After Time Interval; Wait Amount: 2; Wait Unit: Seconds. **Kéo dây từ `Nghi_2s` ngược về đầu vào `Chia_Lo`** | 7 vòng (6 vòng 5 đơn, 1 vòng 1 đơn) |

Với mọi node Telegram: Additional Fields → **Append n8n Attribution** = tắt. Gmail: Options → **Append n8n Attribution** = tắt.

**4.6. Text `Bao_DonLoi`**

```text
⚠ {{ $json.data.length }} đơn có dữ liệu lỗi, cần xem lại:
{{ $json.data.map(d => '• ' + d.maDon + ' (' + d.tenKhach + '): ' + (d.lyDoLoi || ('trạng thái lạ: ' + d.trangThai))).join('\n') }}
```

**4.7. Subject và Message `Email_KeToan`**

```text
Lá Nhỏ: có {{ $json.data.length }} đơn chờ chuyển khoản
```

```html
<p>Chào kế toán,</p>
<p>Có <b>{{ $json.data.length }}</b> đơn đang chờ chuyển khoản:</p>
<ul>
{{ $json.data.map(d => '<li>' + d.maDon + ' · ' + d.tenKhach + ' · ' + d.tongTienSo.toLocaleString('vi-VN') + 'đ · NV ' + d.nhanVien + '</li>').join('') }}
</ul>
<p>Tổng tiền chờ về: <b>{{ $json.data.reduce((s, d) => s + d.tongTienSo, 0).toLocaleString('vi-VN') }}đ</b></p>
```

**4.8. Text `Bao_HoanTien`**

```text
↩ Hoàn tiền {{ $json.maDon }} · {{ $json.tenKhach }} · {{ $json.tongTienSo.toLocaleString('vi-VN') }}đ · NV {{ $json.nhanVien }}
```

**4.9. Text `Bao_VIP`**

```text
🌟 Đơn VIP {{ $json.maDon }} · {{ $json.tenKhach }} · {{ $json.tongTienSo.toLocaleString('vi-VN') }}đ · Hoa hồng {{ $json.commission.toLocaleString('vi-VN') }}đ · NV {{ $json.nhanVien }}
```

**4.10. Message `Bao_Sale_Discord`**

```text
Đơn {{ $json.maDon }} · {{ $json.tenKhach }} · NV {{ $json.nhanVien }}: nhớ xác nhận giao hàng
```

### Chặng F · Báo cáo và Zalo

| # | Tên node | Thêm node | Nối từ | Cấu hình | Phải thấy |
| --- | --- | --- | --- | --- | --- |
| 23 | `Tong_Theo_NV` | Summarize | `Tinh_Hoa_Hong` (dây thứ hai) | Sum `tongTienSo`; Sum `commission`; ô chia nhóm (Fields to Split By hoặc Fields to Group By): `nhanVien` | 4 item, trường `sum_tongTienSo`, `sum_commission` |
| 24 | `Soan_Bao_Cao` | Code | `Tong_Theo_NV` | Mode: **Run Once for All Items**; dán khung 4.11 | 1 item; `tong` 278980000; `hoaHong` 13949000; `soVIP` 7 |
| 25 | `Bao_Cao_Nhom` | Telegram → Send a text message | `Soan_Bao_Cao` | Chat ID nhóm; Text: `{{ $json.noiDung }}` | 1 tin |
| 26 | `Gui_Zalo` | HTTP Request | `Soan_Bao_Cao` | Method: POST; URL `https://bot-api.zaloplatforms.com/bot<TOKEN>/sendMessage`; bật Send Body; Body Content Type: JSON; Specify Body: Using Fields Below; `chat_id` = mã của bạn; `text` = `{{ $json.noiDung }}` | `ok: true` |

**4.11. Mã `Soan_Bao_Cao`**

```javascript
// Mode: Run Once for All Items
const vnd = n => Number(n).toLocaleString('vi-VN') + 'đ';

// 4 dòng từ Summarize, xếp theo doanh thu giảm dần
const theoNV = $input.all()
  .map(i => i.json)
  .sort((a, b) => b.sum_tongTienSo - a.sum_tongTienSo);

const tong    = theoNV.reduce((s, r) => s + r.sum_tongTienSo, 0);
const hoaHong = theoNV.reduce((s, r) => s + r.sum_commission, 0);

// Lấy lại 50 đơn từ node Tinh_Hoa_Hong để đếm
const tatCa       = $('Tinh_Hoa_Hong').all().map(i => i.json);
const soDon       = tatCa.length;
const soDonCoTien = tatCa.filter(d => d.tongTienSo > 0).length;
const soLoi       = tatCa.filter(d => d.loiDuLieu).length;
const soVIP       = tatCa.filter(d => d.isHighValue).length;

const bangXepHang = theoNV
  .map((r, i) => `${i + 1}. ${r.nhanVien}: ${vnd(r.sum_tongTienSo)}`)
  .join('\n');

const noiDung =
`📊 Báo cáo đơn hàng Lá Nhỏ Store
Tổng ${soDon} đơn (${soLoi} đơn lỗi dữ liệu cần xem lại)
Doanh thu (${soDonCoTien} đơn có tiền): ${vnd(tong)}
Hoa hồng 5%: ${vnd(hoaHong)}
Đơn VIP: ${soVIP}

Xếp hạng nhân viên:
${bangXepHang}`;

return [{ json: { soDon, soDonCoTien, soLoi, soVIP, tong, hoaHong, noiDung } }];
```

### Cài đặt workflow và Sticky Note

1. Menu `...` → **Settings** → Timezone: `Asia/Ho_Chi_Minh` (file import đã đặt sẵn).
2. Thêm Sticky Note cho từng chặng theo màu và tiêu đề trên sơ đồ.
3. **Ctrl + S**. Không bấm Publish.

## 5. Nghiệm thu sau khi dựng

Bấm **Execute workflow** một lần, so từng dòng.

| ☐ | Phải thấy |
| --- | --- |
| ☐ | `Doc_DonHang` 50; If 47 / 3; Switch 8 / 2 / 6 / 31 / 0 |
| ☐ | Telegram nhóm: 2 tin hoàn tiền, 6 tin VIP, 1 tin báo cáo. Telegram cá nhân: 1 tin đơn lỗi |
| ☐ | Gmail: 1 email, 8 đơn, tổng chờ về 34.490.000đ |
| ☐ | Discord: 31 tin, ra theo đợt |
| ☐ | Tab `DonLoi`: DH0013, DH0027, DH0041. Chạy lần hai vẫn 3 dòng |
| ☐ | Báo cáo: 278.980.000đ; hoa hồng 13.949.000đ; VIP 7; Tuấn, Linh, Mai, Huy |

Nếu số khác: mở node đầu tiên có số sai, đọc OUTPUT. Hay gặp: Sheet nhập chưa bỏ tick chuyển kiểu (mất số 0 đầu ở `sdt`); gõ sai dấu ở quy tắc Switch; quên dây quay lại.

## 6. Demo trên lớp

### 6.1. Một ngày trước

1. Chạy mục 5 trên đúng máy sẽ đứng lớp.
2. Chụp màn hình tin ở Telegram, Discord, Gmail, Zalo để dự phòng.
3. Giữ hai workflow: `03_DonHang` (đã điền, để demo) và file `03_DonHang_Mau.json` (gửi lớp).

### 6.2. 15 phút trước demo

| # | Việc |
| --- | --- |
| 1 | Xóa các dòng dữ liệu trong tab `DonLoi`, **giữ hàng 1** (để lớp thấy 3 dòng xuất hiện) |
| 2 | Kiểm tab `DonHang`: DH0002 là `Đã thanh toán`, không còn sửa thử |
| 3 | Dọn tin cũ ở nhóm Telegram và kênh Discord |
| 4 | Mở sẵn: n8n, Telegram nhóm, Telegram cá nhân, Discord web, Gmail, tab `DonLoi`, Zalo PC |
| 5 | Bật `Gui_Zalo` nếu demo Zalo (chọn node, bấm `D`). Không mở ô URL khi đang chiếu |
| 6 | Canvas thu vừa khung, đóng cửa sổ node. Tắt thông báo riêng tư trên máy |

### 6.3. Bấm và nói (khoảng 4 phút)

n8n chạy từng nhánh, nhánh **trên trước**. Thứ tự dưới đây là thứ tự đã thấy khi chạy thử.

| Bước | Bạn làm | Lớp thấy | Bạn nói |
| --- | --- | --- | --- |
| 1 | Mở tab Sheet `DonHang`, cuộn 50 dòng, chỉ dòng DH0027 và DH0041 | Dữ liệu thô, có dòng bẩn | *"50 đơn, có vài dòng nhập sai. Việc của shop: mỗi đơn đến đúng người."* |
| 2 | Về n8n, chỉ 6 vùng màu | Toàn cảnh | *"Đừng đọc hết. Nhìn từ trái sang phải: lấy đơn, tính, chia, báo."* |
| 3 | Bấm **Execute workflow** | Số chạy trên dây | Im 3 giây cho lớp nhìn |
| 4 | Chuyển sang Gmail | 1 email 8 đơn | *"Kế toán nhận một email gom 8 đơn chờ tiền."* |
| 5 | Telegram nhóm | 2 tin hoàn tiền, 6 tin VIP | *"Đơn VIP mỗi đơn một tin để chăm từng khách."* |
| 6 | Discord | 31 tin theo đợt 5, mỗi đợt cách 2 giây | *"31 đơn thường nhắc nhân viên. Gửi từng đợt để không bị chặn vì quá nhanh."* |
| 7 | Telegram cá nhân, rồi tab `DonLoi` | 1 tin, 3 dòng mới | *"Dòng bẩn không làm sập hệ thống. Nó được ghi lại cho người xử lý."* |
| 8 | Telegram nhóm, Zalo PC | Báo cáo tổng hợp, xếp hạng | *"Cuối cùng là báo cáo. Cùng nội dung, hai kênh."* |
| 9 | Về n8n, đổ chuột lên các dây | 47 / 3, 8 / 2 / 6 / 31 / 0 | *"Cộng lại đủ 50. Không đơn nào mất. Giờ mình mở từng node."* |

Phần Discord mất khoảng 14 giây. Dùng thời gian đó để nói bước 4 và 5.

Chặng B cũng chạy trong lần bấm này (sau cùng) nhưng không gửi gì ra ngoài.

### 6.4. Dự phòng

| Sự cố | Làm |
| --- | --- |
| Một kênh không nhận tin | Mở OUTPUT node đó, chiếu ảnh chụp dự phòng, đi tiếp |
| Một node đỏ làm dừng cả luồng | Tắt node đó (`D`), chạy lại. Xóa tab `DonLoi` nếu muốn diễn lại |
| Mất mạng | Chiếu `So_do_03DonHang.pdf` và ảnh chụp; mở tab Executions xem lần chạy hôm trước |

### 6.5. Bốn màn "phá cho lớp xem" (đã chạy thử)

Chỉ dùng **Execute step** ở node ghi trong cột 2. Làm xong đặt lại.

| Phá | Execute step ở | Kết quả | Đặt lại |
| --- | --- | --- | --- |
| Đổi `NGUONG_VIP` thành `15000000` | `Soan_Bao_Cao` | `soVIP` còn 3 | 10000000 |
| Sửa `don.tongTien` thành `don.tongtien` | `Soan_Bao_Cao` | Không báo lỗi; `tong` = 0, `soLoi` = 50 | sửa lại chữ T |
| Kéo quy tắc `VIP` lên đầu `Phan_Loai` | `Phan_Loai` | VIP 7, `Cho_CK` 7 | kéo về vị trí thứ ba |
| DH0002 đổi trạng thái thành `Đã huỷ` trong Sheet | `Phan_Loai` (chạy lại cả `Doc_DonHang`) | `Thuong` 30, `Khong_Ro` 1 | `Đã thanh toán` |

Nếu chạy cả flow khi còn đơn `Đã huỷ`, `Bao_DonLoi` gửi **2 tin** (một từ cổng `Khong_Ro`, một từ cổng false của If). Nếu chạy cả flow khi còn lỗi `tongtien`, `Ghi_DonLoi` sẽ ghi cả 50 đơn vào `DonLoi`.

<!-- /PDF -->

## 7. Cách tạo lại file JSON và sơ đồ

Nguồn duy nhất là `N8N/DuAn_CuaHang/WorkflowMau/tao_03_DonHang.js`. Muốn đổi node thì sửa file này rồi chạy:

```bash
~/AppData/Roaming/fnm/node-versions/v24.22.3/installation/node.exe N8N/DuAn_CuaHang/WorkflowMau/tao_03_DonHang.js
```

PDF của tài liệu này:

```bash
~/AppData/Roaming/fnm/node-versions/v24.22.3/installation/node.exe N8N/TaiLieu_HocVien/nguon/build_phuluc_b2.js N8N/TaiLieu_GiangVien/n8n_B3_HuongDan_Dung_Demo_03DonHang.md N8N/TaiLieu_GiangVien N8N/TaiLieu_HocVien/nguon/giangvien "3 · Xử lý dữ liệu"
```

## 8. Đã kiểm và chưa kiểm

| Đã chạy thử (n8n 2.48.7, dữ liệu CSV, thư mục dữ liệu riêng) | Chưa thử |
| --- | --- |
| File JSON import được | Giao diện khi bấm tay: tên mục trong menu, vị trí nút, node "Replace Me" |
| Số item mọi nhánh; số neo; xếp hạng | Google Sheets thật: kiểu dữ liệu trả về, Append or update trên `DonLoi`, cột có giữ mapping sau khi chọn Document |
| Mọi biểu thức tin nhắn và email cho ra đúng chữ | Telegram, Discord (31 tin liên tiếp), Gmail, Zalo thật |
| Loop 7 vòng; xóa dây quay lại chỉ còn 5 đơn | Credential có tự gắn sau khi import hay không |
| So sánh Number với chữ ở If báo lỗi `Wrong type: '2120000' is a string but was expecting a number` | Thời gian thao tác thực tế trên lớp |
