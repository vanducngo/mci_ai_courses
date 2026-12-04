# n8n · Buổi 3 · Kịch bản dạy thẳng trên flow (không dùng slide)

> **Học Viện Đào Tạo Công Nghệ MCI Việt Nam** · Khóa **n8n Mastery** · Giảng viên: **Văn Đức Ngọ**
> **File dạy:** `TaiLieu_HocVien/Buoi3/Buoi_3_DonHang_Demo.json` (phần dạy: 20 node) · **Dữ liệu:** `TaiLieu_HocVien/Buoi3/don_hang_50.csv` · **Thời lượng:** 150 phút (ước lượng, chưa dạy thử)
> **Tài liệu phát cho lớp:** 5 hướng dẫn kết nối trong `TaiLieu_HocVien/` (Telegram, Discord, Google Sheets, Email, Zalo)
> Ký hiệu: 🗣 ý chính sẽ nói · 🖥 giảng viên làm · ✋ học viên thực hành · ❓ hỏi lớp · ✅ phải thấy · ⚠ hay vướng
> Số liệu ✅ đã chạy thử ngày 04/12/2026 trên n8n 2.48.7 với đúng file dạy, dữ liệu đọc từ CSV, các node gửi ra ngoài thay bằng node giả. Khi chạy thử file còn nhánh tập mảng; nhánh đó độc lập với luồng đơn hàng.

---

## 0.2. Sơ đồ file dạy

```text
 LẤY VÀ LÀM SẠCH ĐƠN                          TÍNH TOÁN ĐƠN
 Bat_Dau ─► Doc_DonHang ─► Chuan_Hoa_Don ─► Tinh_Hoa_Hong ─┬─► Du_Lieu_Hop_Le (If)      PHÂN LOẠI ĐƠN
                                                           │     │ true  ─► Switch
                                                           │     └ false ─┬─► Ghi_DonLoi
                                                           │              └─► Gom_DonLoi ─► Bao_DonLoi
                                                           │  BÁO CÁO
                                                           └─► Tong_Theo_NV ─► Soan_Bao_Cao ─┬─► Bao_Cao_Nhom
                                                                                             └─► HTTP Request (Zalo)
```

```text
 HÀNH ĐỘNG THEO NHÁNH, từ node Switch
  Cho_CK    (8)  ─► Gom_ChoCK ─► Email_KeToan
  Hoan_Tien (2)  ─► Bao_HoanTien
  VIP       (6)  ─► Bao_VIP
  Thuong    (31) ─► Chia_Lo ─(loop)─► Discord ─► Wait ─┐
                       ▲                               │
                       └───────────────────────────────┘
  Khong_Ro  (0)  ─► Gom_DonLoi ─► Bao_DonLoi
```

| Cụm chức năng | Node |
| --- | --- |
| Lấy và làm sạch đơn | `Bat_Dau`, `Doc_DonHang`, `Chuan_Hoa_Don` |
| Tính toán đơn | `Tinh_Hoa_Hong` |
| Phân loại đơn | `Du_Lieu_Hop_Le`, `Switch` |
| Hành động theo nhánh | `Ghi_DonLoi`, `Gom_DonLoi`, `Bao_DonLoi`, `Gom_ChoCK`, `Email_KeToan`, `Bao_HoanTien`, `Bao_VIP`, `Chia_Lo`, `Discord`, `Wait` |
| Báo cáo | `Tong_Theo_NV`, `Soan_Bao_Cao`, `Bao_Cao_Nhom`, `HTTP Request` |

## 0.3. Danh sách 20 node

| # | Node | Loại | Mục đích trong một câu | Cụm |
| --- | --- | --- | --- | --- |
| 1 | `Bat_Dau` | Manual Trigger | Nút bấm khởi động | Lấy, làm sạch |
| 2 | `Doc_DonHang` | Google Sheets | Đọc 50 đơn | Lấy, làm sạch |
| 3 | `Chuan_Hoa_Don` | Edit Fields | Làm sạch tên, SĐT, email, ngày | Lấy, làm sạch |
| 4 | `Tinh_Hoa_Hong` | Code | Ép số, gắn cờ lỗi, tính ship, hoa hồng, VIP | Tính toán |
| 5 | `Du_Lieu_Hop_Le` | If | Tách đơn sạch và đơn lỗi | Phân loại |
| 6 | `Switch` | Switch | Chia đơn sạch theo loại | Phân loại |
| 7 | `Ghi_DonLoi` | Google Sheets | Ghi đơn lỗi, không trùng | Hành động |
| 8 | `Gom_DonLoi` | Aggregate | Gom đơn lỗi thành một | Hành động |
| 9 | `Bao_DonLoi` | Telegram | Báo người xử lý lỗi | Hành động |
| 10 | `Gom_ChoCK` | Aggregate | Gom đơn chờ tiền | Hành động |
| 11 | `Email_KeToan` | Gmail | Một email cho kế toán | Hành động |
| 12 | `Bao_HoanTien` | Telegram | Mỗi đơn hoàn tiền một tin | Hành động |
| 13 | `Bao_VIP` | Telegram | Mỗi đơn VIP một tin | Hành động |
| 14 | `Chia_Lo` | Loop Over Items | Chia đơn thường thành đợt 5 | Hành động |
| 15 | `Discord` | Discord | Nhắc nhân viên xác nhận giao | Hành động |
| 16 | `Wait` | Wait | Nghỉ 2 giây giữa các đợt | Hành động |
| 17 | `Tong_Theo_NV` | Summarize | Cộng doanh thu theo nhân viên | Báo cáo |
| 18 | `Soan_Bao_Cao` | Code | Xếp hạng, viết báo cáo | Báo cáo |
| 19 | `Bao_Cao_Nhom` | Telegram | Gửi báo cáo vào nhóm | Báo cáo |
| 20 | `HTTP Request` | HTTP Request | Gửi báo cáo qua Zalo | Báo cáo |

Bốn node đang mang tên mặc định (`Switch`, `Discord`, `Wait`, `HTTP Request`). Đây là bài thực hành đổi tên khi học tới node đó: `Phan_Loai`, `Bao_Sale_Discord`, `Nghi_2s`, `Gui_Zalo`. Muốn dùng tên mới ngay từ đầu thì đổi trước trên bản demo.

---

# PHẦN 1 · MỞ BÀI VÀ DEMO · 00:00–00:10

## 1.1. Mở bài (2 phút)

🖥 Chiếu tab `DonHang` trên Google Sheets, cuộn chậm 50 dòng.

🗣 **Ý chính**

- Sổ đơn hàng của Lá Nhỏ Store: 50 đơn
- Nhiều loại đơn: đã trả tiền, chờ chuyển khoản, hoàn tiền, vài dòng nhập sai
- Làm tay: mỗi ngày một người đọc từng dòng rồi nhắn đúng người
- Workflow cần làm:
  - Chuẩn hóa dữ liệu: Tên khách hàng, Số điện thoại, email
  - Lọc đơn hàng:
    - Đơn lỗi: Thiếu tiền, hoặc số điện thoại
    - Đơn hoàn
    - Đơn chưa thanh toán
    - Đơn VIP
    - Đơn bình thường
  - Gởi báo cáo tổng quan:
    - Có bao nhiêu đơn, bao nhiêu đơn lỗi, bao nhiêu đơn hoàn, bao nhiêu doanh thu, bao nhiêu commission...
  - Gởi email cho kế toán đơn chưa thanh toán
  - Gởi cho nhóm nhân viên: Đơn hủy, đơn hoàn, đơn bình thường..

🗣 **Ý chính**

- Từ buổi 3 không học trên slide
- Buổi 1–2: học kỹ lý thuyết, làm tay để quen thao tác, đầu vào, đầu ra
- Từ buổi 3: làm trên một flow đã thiết kế sẵn
- Chúng ta sẽ Nhìn workflow tổng thể trước, rồi đi từng node theo dòng chảy dữ liệu
- Lợi ích: thấy bức tranh chung, biết nhiều node hơn, bớt thời gian thêm node và thao tác lặp

## 1.2. Demo (6 phút)

🖥 Mở canvas, thu vừa khung. Bấm **Execute workflow**. Im vài giây cho lớp nhìn số chạy trên dây.

| Thứ tự | Chuyển sang | Lớp thấy | 🗣 Ý chính |
| --- | --- | --- | --- |
| 1 | Gmail | 1 email, 8 đơn | Gom 8 đơn chờ tiền vào một email |
| 2 | Telegram nhóm | 2 tin hoàn tiền, 6 tin VIP | VIP: mỗi đơn một tin, chăm từng khách |
| 3 | Discord | 31 tin theo đợt 5 | Nhắc nhân viên; gửi theo đợt để không bị chặn |
| 4 | Telegram cá nhân, tab `DonLoi` | 1 tin, 3 dòng | Dòng sai không làm sập flow; được ghi lại để xử lý |
| 5 | Telegram nhóm, Zalo | Báo cáo, xếp hạng | Báo cáo: một nội dung, hai kênh |
| 6 | Canvas | 47 / 3, 8 / 2 / 6 / 31 / 0 | Cộng đủ 50, không mất đơn |


---

# PHẦN 2 · IMPORT VÀ KẾT NỐI · 00:10–00:25

## 2.1. Import

✋ Overview → **Create workflow** → menu `...` → **Import from file** → `Buoi_3_DonHang_Demo.json` → **Ctrl + S**.

🗣 **Ý chính**

- File chứa sơ đồ, không chứa chìa khóa
- Cảnh báo đỏ trên node: cần chọn credential

## 2.2. Gắn credential và điền chỗ trống

| Node | Credential | Phải điền | Hướng dẫn |
| --- | --- | --- | --- |
| `Doc_DonHang` | `GoogleSheets_LaNho` | Document `LaNho_DonHang`, Sheet `DonHang` | Google Sheets |
| `Ghi_DonLoi` | `GoogleSheets_LaNho` | Document, Sheet `DonLoi`; xem lại cột và `maDon` | Google Sheets |
| `Email_KeToan` | `Gmail_LaNho` | `<Your_Email_KeToan>` thành email của chính mình | Email |
| `Bao_DonLoi` | `Telegram_LaNho` | `<Your_Chat_ID_Ca_Nhan>` | Telegram |
| `Bao_HoanTien`, `Bao_VIP`, `Bao_Cao_Nhom` | `Telegram_LaNho` | `<Your_Chat_ID_Nhom>` | Telegram |
| `Discord` | `Discord_LaNho` | Webhook URL dán trong credential | Discord |
| `HTTP Request` | không | `<Your_Bot_Token>`, `<Your_Zalo_Chat_ID>` | Zalo |

⚠ Thiếu dịch vụ nào: chọn node, bấm `D` để tắt. Vẫn học được toàn bộ phần xử lý dữ liệu.

✅ Mở `Doc_DonHang` → **Execute step** → 50 item. Đây là mốc 00:25.

---

# PHẦN 3 · BẢN ĐỒ CANVAS · 00:25–00:28

🖥 Chỉ từng cụm theo sơ đồ 0.2.

🗣 **Ý chính**

- Đọc workflow như một câu chuyện
- Lấy và làm sạch → tính toán → phân loại → hành động → báo cáo

✋ Trò nhanh 1 phút, tìm: node gửi email; node có dây quay ngược; node có 5 cổng ra.

✅ `Email_KeToan`, `Wait`, `Switch`.

---

# CỤM LẤY VÀ LÀM SẠCH ĐƠN · `Bat_Dau`, `Doc_DonHang`, `Chuan_Hoa_Don` · 00:28–00:42

## Node 1 · `Bat_Dau` (Manual Trigger)

| Là gì | Điểm khởi động bằng tay |
| --- | --- |
| Mục đích | Mọi workflow cần một trigger: câu trả lời cho "khi nào chạy?" |
| Vào, ra | Không có đầu vào. Ra 1 item rỗng |
| Cấu hình | Không có gì |

🖥 Chỉ dây đi từ `Bat_Dau` sang `Doc_DonHang`.

🗣 **Ý chính**

- Trigger = cái chuông, trả lời câu hỏi khi nào chạy
- Ở đây là nút bấm
- Ngoài đời: giờ hẹn, form được gửi, tin nhắn đến

❓ Muốn 18 giờ mỗi ngày tự chạy thì đổi cái gì? → Thêm **Schedule Trigger** (làm ở thử thách cuối buổi).

## Node 2 · `Doc_DonHang` (Google Sheets, Get Row(s))

| Là gì | Node đọc bảng tính |
| --- | --- |
| Mục đích | Mang dữ liệu thật vào workflow |
| Vào, ra | 1 item vào, **50 item** ra |

| Ô cấu hình | Giá trị | Giải thích |
| --- | --- | --- |
| Credential | `GoogleSheets_LaNho` | Thẻ ra vào Google |
| Resource | Sheet Within Document | Làm việc với một tab |
| Operation | Get Row(s) | Đọc hàng |
| Document / Sheet | `LaNho_DonHang` / `DonHang` | File nào, tab nào |
| Filters | trống | Lấy hết |

### Ba cách xem OUTPUT: Table, Schema, JSON

🖥 Mở OUTPUT, bấm lần lượt **Table** → **Schema** → **JSON**.

🗣 **Ý chính**

- Hàng đầu của Sheet thành tên trường
- Mỗi hàng sau là một item
- Ba cách xem, cùng dữ liệu, trả lời ba câu hỏi khác nhau

**Table: "Dữ liệu có đúng không?"**

- Mục tiêu: nhìn nhiều item cùng lúc, thấy ô trống, ô lạ.
- Cách đọc: mỗi **hàng** là một item, mỗi **cột** là một trường.
- Dùng khi: đếm số item, dò một đơn, so INPUT với OUTPUT.
- 🗣 Ý chính: giống Google Sheet, dùng để soi dữ liệu

**Schema: "Có những trường nào để lấy?"**

- Mục tiêu: thấy danh sách tên trường, kiểu dữ liệu và giá trị mẫu, không bị ngợp bởi 50 dòng.
- Cách đọc: mỗi dòng là một trường; ký hiệu bên cạnh cho biết kiểu (chữ, số...).
- Dùng khi: viết biểu thức. **Kéo** trường từ cột INPUT thả vào ô cấu hình, n8n tự viết `{{ $json.tenKhach }}`.
- 🗣 Ý chính: là mục lục; kéo thả, không gõ tay nên không sai chính tả

**JSON: "Máy thật sự đang giữ cái gì?"**

- Mục tiêu: thấy đúng cấu trúc và kiểu dữ liệu.
- Cách đọc:
  - `[ ]` là danh sách, `{ }` là một đối tượng (một item)
  - `"3450000"` có ngoặc kép là **chữ**; `3450000` không ngoặc là **số**
  - `""` là chuỗi rỗng
- Dùng khi: biểu thức ra sai, tính tiền sai, dữ liệu lồng nhiều tầng (mảng món hàng, kết quả API).
- 🗣 Ý chính: chỉ JSON cho thấy rõ chữ hay số; nhớ `tongTien` cho phần tính toán

**Chốt cho lớp**

| Cần gì | Mở |
| --- | --- |
| Soi dữ liệu | Table |
| Lấy tên trường, kéo thả | Schema |
| Tìm lỗi kiểu, cấu trúc | JSON |

- 🗣 Ý chính: đổi cách xem không đổi dữ liệu
- ✋ 1 phút: tìm DH0001 bằng Table; kéo thử `tenKhach` từ Schema ở node sau; xem `tongTien` trong JSON.
- ⚠ Kiểm trước giờ dạy trên Sheet thật: `tongTien` hiện chữ hay số tùy cách Sheet lưu ô đó. Nếu JSON hiện số (không ngoặc kép), chỉ vào DH0027 `"3.450.000"` làm ví dụ "chữ".

✋ Tìm trong OUTPUT đơn DH0027 và DH0041: có gì lạ?

✅ DH0027: `tongTien` = `3.450.000`. DH0041: `tongTien` rỗng.

⚠ Số điện thoại mất số 0 đầu: Sheet nhập chưa bỏ tick chuyển kiểu. Nhập lại CSV.

## Node 3 · `Chuan_Hoa_Don` (Edit Fields)

| Là gì | Node sửa, thêm, đổi tên trường mà không cần viết chương trình |
| --- | --- |
| Mục đích | Làm sạch một chỗ để mọi node phía sau dùng dữ liệu đúng |
| Vào, ra | 50 item vào, 50 item ra |

| Cấu hình | Giá trị | Giải thích |
| --- | --- | --- |
| Mode | Manual Mapping | Khai từng trường |
| Include Other Input Fields | **Bật** | Giữ các cột còn lại. Tắt là mất hết |

| Trường | Biểu thức | Ý nghĩa |
| --- | --- | --- |
| `tenKhach` | `{{ ($json.tenKhach \|\| '').trim() }}` | Lấy tên; nếu trống dùng chuỗi rỗng; cắt khoảng trắng hai đầu |
| `sdt` | `{{ String($json.sdt \|\| '').replace(/\D/g, '') }}` | Biến thành chữ; xóa mọi ký tự không phải số |
| `email` | `{{ ($json.email \|\| '').trim().toLowerCase() }}` | Cắt trắng, viết thường |
| `ngayDat` | `{{ DateTime.fromISO($json.ngayDat).toFormat('dd/MM/yyyy') }}` | Đổi `2026-11-01` thành `01/11/2026` |

🗣 **Ý chính**

- `$json`: item đang xử lý, đến từ node ngay trước
- `|| ''`: không có dữ liệu thì dùng chuỗi rỗng, biểu thức không gãy

🗣 **Ý chính**

- Trùng tên cột cũ là **ghi đè**
- Ở đây ngày kiểu máy bị thay bằng ngày kiểu Việt Nam
- Cần sắp xếp theo ngày: giữ ngày gốc, tạo trường mới `ngayDatVN`

🖥 So INPUT và OUTPUT cạnh nhau.

✋ Thực hành 3 phút:
1. Thêm `.toUpperCase()` vào `tenKhach`, Execute step, xem.
2. Thêm trường mới `tenGoi`: `{{ $json.tenKhach.split(' ').pop() }}` (tên cuối).
3. **Tắt** Include Other Input Fields, Execute step: mất những gì?
4. Bật lại, xóa trường thử.

✅ Khi tắt, OUTPUT chỉ còn 4 trường. Nếu chạy cả flow lúc này thì **cả 50 đơn thành đơn lỗi** vì mất `tongTien`, và không có thông báo lỗi đỏ nào.

🗣 **Chốt**

- Dữ liệu từ ngoài vào là dữ liệu bẩn cho đến khi được làm sạch

---

# CỤM TÍNH TOÁN ĐƠN · `Tinh_Hoa_Hong` · 00:42–01:04

## Node 4 · `Tinh_Hoa_Hong` (Code)

| Là gì | Node chạy một đoạn JavaScript |
| --- | --- |
| Mục đích | Làm nhiều phép tính và điều kiện trong một chỗ: ép số, bắt lỗi, phí ship, hoa hồng, VIP |
| Mode | **Run Once for Each Item**: đoạn mã chạy 50 lần, mỗi lần một đơn |
| Vào, ra | 50 vào, 50 ra, thêm 6 trường |

🗣 **Ý chính**

- Không cần biết lập trình
- Việc của học viên: **đọc hiểu**, **sửa con số**, **kiểm kết quả**
- AI viết mã được, nhưng người chịu trách nhiệm con số là mình

```javascript
// Mode: Run Once for Each Item
const NGUONG_VIP = 10000000; // đơn từ 10 triệu là VIP
const NGUONG_MIEN_SHIP = 5000000; // đơn trên 5 triệu miễn ship
const TY_LE_HOA_HONG = 0.05; // hoa hồng 5%
const don = $input.item.json;
// 1) Ép tiền về SỐ. Sheets trả CHỮ; ô trống hoặc "3.450.000" sẽ thành 0
const tongTienSo = Number(don.tongTien) || 0;
// 2) Đánh dấu dòng lỗi
const thieuTien = tongTienSo <= 0;
const thieuSdt = !don.sdt;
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

| Đoạn mã | Ý nghĩa |
| --- | --- |
| `const NGUONG_VIP = ...` | Đặt tên cho con số, sửa một chỗ là đổi quy định |
| `$input.item.json` | Đơn đang xử lý |
| `Number(don.tongTien) \|\| 0` | Đổi chữ thành số; đổi không được thì tính 0 |
| `!don.sdt` | Không có số điện thoại |
| `return { json: {...} }` | Trả ra một item mới |
| `...don` | Giữ nguyên mọi trường cũ |
| `điều_kiện ? A : B` | Đúng thì A, sai thì B |
| `Math.round` | Làm tròn |

| Trường mới | Ý nghĩa | Ai dùng phía sau |
| --- | --- | --- |
| `tongTienSo` | Tiền dạng số | Tin nhắn, báo cáo |
| `loiDuLieu` | Đơn lỗi hay không | `Du_Lieu_Hop_Le` |
| `lyDoLoi` | Lỗi gì | `Ghi_DonLoi`, `Bao_DonLoi` |
| `shippingFee` | Phí ship | Để mở rộng |
| `commission` | Hoa hồng | `Bao_VIP`, báo cáo |
| `isHighValue` | Đơn VIP | `Switch` |

🖥 Execute step. Mở ba đơn: DH0001, DH0027, DH0013.

✋ Thực hành 1, **số neo** (3 phút): tính tay hoa hồng của DH0001 (2.120.000 × 5%), so với `commission`. ✅ 106000.

🗣 **Ý chính**

- Số neo: vài con số biết chắc để kiểm máy
- Chạy xanh chưa chắc đúng

✋ Thực hành 2, **đổi quy định** (2 phút): `NGUONG_VIP` thành `15000000`, Execute step ở `Soan_Bao_Cao`. ✅ Đơn VIP từ 7 còn 3. Trả lại.

✋ Thực hành 3, **đổi hoa hồng** (1 phút): `TY_LE_HOA_HONG` thành `0.1`. ✅ Tổng hoa hồng 27.898.000đ. Trả lại.

✋ Thực hành 4, **lỗi im lặng** (3 phút): sửa `don.tongTien` thành `don.tongtien`, Execute step ở `Soan_Bao_Cao`. ✅ Không có chữ đỏ; doanh thu **0đ**, 50 đơn lỗi. Trả lại.

🗣 **Ý chính**

- Sai một chữ hoa: máy không báo lỗi, báo cáo toàn số 0
- Lỗi im lặng là loại nguy hiểm nhất
- Cách bắt: so số neo

⚠ Nếu lúc này ai đó bấm **Execute workflow**, `Ghi_DonLoi` sẽ ghi cả 50 đơn vào tab `DonLoi`. Dặn lớp chỉ Execute step.

⚠ **Code ra chỉ 1 item** (If phía sau cũng chỉ 1): Mode đang là **Run Once for All Items**. Đổi lại **Run Once for Each Item**. Đã chạy thử: ở mode sai, node không báo lỗi, chỉ trả đơn đầu tiên. Kiểm thêm tab **Settings**: **Execute Once** phải tắt.

✋ Thực hành 5, nhờ AI (nếu còn giờ): copy đoạn mã, hỏi AI với yêu cầu: `Thêm trường giamGia bằng 3% nếu kenhBan là Fanpage`. Dán, chạy, **tự kiểm một đơn bằng tay**.

---

# CỤM PHÂN LOẠI ĐƠN · `Du_Lieu_Hop_Le`, `Switch` · 01:04–01:25

## Node 5 · `Du_Lieu_Hop_Le` (If)

| Là gì | Ngã rẽ hai hướng: true, false |
| --- | --- |
| Mục đích | Đơn lỗi không được đi vào luồng nghiệp vụ |
| Cấu hình | `{{ $json.loiDuLieu }}` · Boolean · **is false** |
| Vào, ra | 50 vào; true **47**, false **3** |

🗣 **Ý chính**

- Điều kiện "lỗi dữ liệu là sai" = đơn sạch
- Cổng true: đi tiếp; cổng false: chờ xử lý lỗi

❓ Vì sao không bỏ luôn đơn lỗi? → Đơn lỗi vẫn là tiền và khách thật. Phải có người xử lý.

✋ Đổi toán tử thành **is true**, Execute step, đọc số hai cổng. ✅ Đảo thành 3 và 47. Trả lại.

✋ Thử kiểu dữ liệu: thêm tạm một If, điều kiện Number: `{{ $json.tongTien }}` lớn hơn hoặc bằng `10000000`. ✅ Lỗi `Wrong type: '2120000' is a string but was expecting a number`. Đổi sang `tongTienSo` thì chạy. Xóa node thử.

## Node 6 · `Switch`

| Là gì | Ngã rẽ nhiều hướng |
| --- | --- |
| Mục đích | Mỗi loại đơn có một việc riêng |
| Mode | Rules |
| Vào, ra | 47 vào; **8 / 2 / 6 / 31 / 0** |

| Cổng | Tên | Điều kiện | Đi đến |
| --- | --- | --- | --- |
| 0 | `Cho_CK` | `trangThai` bằng `Chờ chuyển khoản` | Email kế toán |
| 1 | `Hoan_Tien` | `trangThai` bằng `Đã hoàn tiền` | Telegram |
| 2 | `VIP` | `isHighValue` là true | Telegram |
| 3 | `Thuong` | `trangThai` bằng `Đã thanh toán` | Discord |
| thêm | `Khong_Ro` | Fallback: không khớp quy tắc nào | Báo lỗi |

🗣 **Ý chính**

- Đọc quy tắc **từ trên xuống**
- Khớp quy tắc nào trước thì đi cổng đó rồi dừng
- Ví dụ: nhân viên phân thư

❓ **Câu đố "7 hay 6?"**: Code ra 7 đơn VIP, cổng VIP chỉ có 6. Một đơn đi đâu? Cho lớp 2 phút tìm.

✅ **DH0015**, 11,9 triệu, đang chờ chuyển khoản. Quy tắc `Cho_CK` đứng trên nên giữ đơn này.

✋ Thực hành 1: kéo quy tắc `VIP` lên đầu, Execute step. ✅ VIP **7**, `Cho_CK` **7**. ⚠ Kiểm lại dây ở các cổng, rồi `Ctrl + Z` về cũ.

🗣 **Ý chính**

- Không có đáp án đúng chung
- Ưu tiên báo kế toán hay chăm VIP trước là quy định công ty
- Thứ tự quy tắc **là** quy định

✋ Thực hành 2: trên Sheet, đổi trạng thái DH0002 thành `Đã huỷ`. Chọn `Switch` → Execute step (chạy lại cả `Doc_DonHang`). ✅ `Thuong` 30, `Khong_Ro` **1**. Đổi lại `Đã thanh toán`.

🗣 **Ý chính**

- Fallback: cái rổ hứng trường hợp chưa nghĩ tới
- Không có nó, đơn lạ biến mất không dấu vết

✋ Thực hành 3: đổi tên node `Switch` thành `Phan_Loai`. ❓ Sáu tháng sau mở lại, tên nào giúp bạn hơn?

---

# ☕ GIẢI LAO · 01:25–01:35

---

# CỤM HÀNH ĐỘNG THEO NHÁNH · `Ghi_DonLoi` → `Wait` · 01:35–02:00

🗣 **Ý chính**

- Từ đây workflow chạm ra ngoài: ghi sổ, gửi tin, gửi thư
- Execute step ở node gửi là **gửi thật**

## Node 7 · `Ghi_DonLoi` (Google Sheets, Append or Update Row)

| Mục đích | Lưu đơn lỗi để người xử lý |
| --- | --- |
| Nối từ | Cổng **false** của If |
| Cấu hình | Sheet `DonLoi`; **Column to match on: `maDon`** |
| Vào, ra | 3 vào, 3 dòng trên Sheet |

| Cột | Giá trị |
| --- | --- |
| `maDon`, `tenKhach`, `sdt`, `lyDoLoi`, `nhanVien` | `{{ $json.<tên cột> }}` |
| `tongTien` | `{{ $json.tongTien }}`: giữ bản gốc để người sửa thấy sai ở đâu |
| `ngayGhi` | `{{ $now.toISO() }}`: thời điểm ghi |

✋ Execute step **hai lần**, xem Sheet. ✅ Vẫn 3 dòng, chỉ `ngayGhi` đổi.

✋ Đổi Operation thành **Append Row**, chạy một lần. ✅ Thêm 3 dòng trùng. Đổi lại, xóa dòng trùng.

🗣 **Chốt**

- Có rồi thì sửa, chưa có thì thêm
- Cột khóa quyết định thế nào là "có rồi"

## Node 8 · `Gom_DonLoi` (Aggregate)

| Là gì | **Aggregate**: nhiều item thành một item chứa danh sách |
| --- | --- |
| Mục đích | Gom đơn lỗi thành một tin |
| Cấu hình | All Item Data (Into a Single List), kết quả vào trường `data` |
| Nối từ | **Hai nguồn**: cổng false của If và cổng `Khong_Ro` của Switch |
| Vào, ra | 3 vào, 1 ra |

🗣 **Ý chính**

- Một node nhận được hai dây
- Cả hai nguồn có dữ liệu: node chạy **hai lần**, người nhận được hai tin (đã chạy thử khi có đơn `Đã huỷ`)

## Node 9 · `Bao_DonLoi` (Telegram, cá nhân)

| Ô | Giá trị |
| --- | --- |
| Operation | Send a text message |
| Chat ID | Cá nhân (số dương) |
| Text | Expression, bên dưới |

```text
⚠ {{ $json.data.length }} đơn có dữ liệu lỗi, cần xem lại:
{{ $json.data.map(d => '• ' + d.maDon + ' (' + d.tenKhach + '): ' + (d.lyDoLoi || ('trạng thái lạ: ' + d.trangThai))).join('\n') }}
```

| Đoạn | Nghĩa |
| --- | --- |
| `$json.data` | Danh sách vừa gom |
| `.map(d => ...)` | Mỗi đơn `d` thành một dòng chữ |
| `d.lyDoLoi \|\| ...` | Có lý do thì ghi; không có thì ghi trạng thái lạ |
| `.join('\n')` | Nối các dòng, mỗi dòng xuống hàng |

✅ Một tin, 3 đơn: DH0013 thiếu số điện thoại, DH0027 và DH0041 lỗi tiền.

🗣 **Ý chính**

- Token: bot nào gửi
- Chat ID: gửi cho ai; người là số dương, nhóm là số âm

✋ Sửa tiêu đề tin theo ý mình, thêm tên nhân viên phụ trách (`d.nhanVien`), gửi thử.

## Node 10 · `Gom_ChoCK` (Aggregate) và Node 11 · `Email_KeToan` (Gmail)

| | `Gom_ChoCK` | `Email_KeToan` |
| --- | --- | --- |
| Mục đích | 8 đơn thành 1 danh sách | Một email cho kế toán |
| Vào, ra | 8 vào, 1 ra | 1 email |

| Ô Gmail | Giá trị |
| --- | --- |
| To | Email của chính học viên |
| Subject | `Lá Nhỏ: có {{ $json.data.length }} đơn chờ chuyển khoản` |
| Email Type | HTML |
| Message | Danh sách `<li>` và tổng tiền, bên dưới |

```html
<p>Chào kế toán,</p>
<p>Có <b>{{ $json.data.length }}</b> đơn đang chờ chuyển khoản:</p>
<ul>
{{ $json.data.map(d => '<li>' + d.maDon + ' · ' + d.tenKhach + ' · ' + d.tongTienSo.toLocaleString('vi-VN') + 'đ · NV ' + d.nhanVien + '</li>').join('') }}
</ul>
<p>Tổng tiền chờ về: <b>{{ $json.data.reduce((s, d) => s + d.tongTienSo, 0).toLocaleString('vi-VN') }}đ</b></p>
```

🗣 **Ý chính**

- `reduce`: cộng dồn từ 0 qua từng đơn
- `<ul><li>`: danh sách trong email

✅ Một email, 8 đơn, tổng chờ về **34.490.000đ**.

✋ Xóa tạm dây vào `Gom_ChoCK`, nối thẳng cổng `Cho_CK` vào Gmail. **Không bấm chạy.** ❓ Nếu chạy thì kế toán nhận mấy email? → 8, vì node chạy một lần cho mỗi item. Nối lại.

⚠ Học viên bỏ `Gom_ChoCK` và dùng `$input.all()`: vẫn nhận 8 email giống nhau, và phải viết `d.json.maDon` (không phải `d.maDon`). Muốn 1 email mà không gom thì bật thêm **Settings → Execute Once**. Trên lớp dùng Aggregate vì nhìn thấy bước gom trên canvas.

## Node 12 · `Bao_HoanTien` và Node 13 · `Bao_VIP` (Telegram, nhóm)

| | `Bao_HoanTien` | `Bao_VIP` |
| --- | --- | --- |
| Số tin | 2 | 6 |
| Vì sao không gom | Mỗi đơn cần một người xử lý | Mỗi khách cần chăm riêng |

```text
↩ Hoàn tiền {{ $json.maDon }} · {{ $json.tenKhach }} · {{ $json.tongTienSo.toLocaleString('vi-VN') }}đ · NV {{ $json.nhanVien }}
```

```text
🌟 Đơn VIP {{ $json.maDon }} · {{ $json.tenKhach }} · {{ $json.tongTienSo.toLocaleString('vi-VN') }}đ · Hoa hồng
{{ $json.commission.toLocaleString('vi-VN') }}đ · NV {{ $json.nhanVien }}
```

🗣 **Ý chính**

- Không có Aggregate thì n8n tự lặp: 6 item là 6 tin
- Không cần tự làm vòng lặp

✋ Kéo thả trường `kenhBan` từ INPUT vào ô Text. Bỏ dòng chữ ký n8n: Additional Fields → Append n8n Attribution → tắt.

⚠ Tin lỗi `can't parse entities`: Additional Fields → Parse Mode → HTML.

## Node 14–16 · `Chia_Lo`, `Discord`, `Wait` (vòng lặp)

| Node | Mục đích | Cấu hình |
| --- | --- | --- |
| `Chia_Lo` (Loop Over Items) | Đưa ra từng đợt | Batch Size **5**. Cổng **done** để trống, cổng **loop** nối Discord |
| `Discord` | Gửi tin nhắc | Connection Type **Webhook**; Message bên dưới |
| `Wait` | Nghỉ giữa các đợt | After Time Interval, **2** giây |

```text
Đơn {{ $json.maDon }} · {{ $json.tenKhach }} · NV {{ $json.nhanVien }}: nhớ xác nhận giao hàng
```

🖥 Mở `Chia_Lo`, chỉ khung vàng *"You may not need this node"*.

❓ n8n bảo có thể không cần node này, vậy sao mình dùng?

🗣 **Ý chính**

- Gửi đủ 31 tin thì không cần Loop
- Cần Loop để **điều khiển nhịp**: 5 tin, nghỉ 2 giây, 5 tin tiếp
- Gửi dồn có thể bị từ chối vì quá nhanh

🗣 **Ý chính**

- Ví dụ shipper chở 5 hộp một chuyến: giao xong quay về lấy tiếp
- Hết hàng thì ra cổng done

✅ 7 đợt: 6 đợt 5 tin, 1 đợt 1 tin.

✋ Thực hành 1: đổi Batch Size thành 10. ❓ Mấy đợt? ✅ 4 đợt (10, 10, 10, 1). Trả về 5.

✋ Thực hành 2 (giảng viên làm, lớp đoán): xóa dây `Wait` → `Chia_Lo`. ❓ Bao nhiêu tin? ✅ Chỉ **5**, không báo lỗi. Nối lại.

✋ Thực hành 3: đổi tên `Discord` thành `Bao_Sale_Discord`, `Wait` thành `Nghi_2s`.

⚠ Dây quay lại phải vào **đầu vào** của `Chia_Lo`.

---

# CỤM BÁO CÁO VÀ ZALO · `Tong_Theo_NV` → `HTTP Request` · 02:00–02:15

🖥 Chỉ dây thứ hai từ `Tinh_Hoa_Hong`.

🗣 **Ý chính**

- Báo cáo lấy dữ liệu **trước** khi chia nhánh nên đủ 50 đơn
- Một chỗ tính, nhiều chỗ dùng

## Node 17 · `Tong_Theo_NV` (Summarize)

| Là gì | **Summarize**: như Pivot Table, cộng, đếm, lấy lớn nhất |
| --- | --- |
| Mục đích | Doanh thu và hoa hồng theo nhân viên |
| Cấu hình | Sum `tongTienSo`, Sum `commission`; chia nhóm theo `nhanVien` |
| Vào, ra | 50 vào, **4** ra |

🗣 **Ý chính**

- Giống Pivot Table: tên vào hàng, tiền vào giá trị
- Aggregate gom thành **danh sách**; Summarize gom thành **con số**

✋ Bỏ ô chia nhóm, Execute step. ❓ Mấy item? → 1 (tổng chung). Điền lại. Thử đổi nhóm thành `kenhBan`, xem, rồi trả về `nhanVien`.

## Node 18 · `Soan_Bao_Cao` (Code, Run Once for All Items)

| Mục đích | Xếp hạng và viết nội dung báo cáo |
| --- | --- |
| Mode | **Run Once for All Items**: chạy một lần, thấy cả 4 dòng |
| Vào, ra | 4 vào, 1 ra có `noiDung` |

```javascript
// Mode: Run Once for All Items
const vnd = n => Number(n).toLocaleString('vi-VN') + 'đ';
// 4 dòng từ Summarize, xếp theo doanh thu giảm dần
const theoNV = $input.all()
.map(i => i.json)
.sort((a, b) => b.sum_tongTienSo - a.sum_tongTienSo);
const tong = theoNV.reduce((s, r) => s + r.sum_tongTienSo, 0);
const hoaHong = theoNV.reduce((s, r) => s + r.sum_commission, 0);
// Lấy lại 50 đơn từ node Tinh_Hoa_Hong để đếm
const tatCa = $('Tinh_Hoa_Hong').all().map(i => i.json);
const soDon = tatCa.length;
const soDonCoTien = tatCa.filter(d => d.tongTienSo > 0).length;
const soLoi = tatCa.filter(d => d.loiDuLieu).length;
const soVIP = tatCa.filter(d => d.isHighValue).length;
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

| Đoạn | Nghĩa |
| --- | --- |
| `$input.all()` | Tất cả item đi vào |
| `.sort(...)` | Sắp xếp, lớn đứng trước |
| `$('Tinh_Hoa_Hong').all()` | Lấy dữ liệu từ một node **ở xa**, gọi bằng tên |
| `.filter(...).length` | Lọc theo điều kiện rồi đếm |
| `` `...${x}...` `` | Chuỗi có chỗ trống để điền giá trị |

| | Run Once for Each Item | Run Once for All Items |
| --- | --- | --- |
| Chạy | Mỗi item một lần | Một lần cho tất cả |
| Dùng khi | Tính trên từng dòng | Tổng hợp, xếp hạng |
| Ở flow này | `Tinh_Hoa_Hong` | `Soan_Bao_Cao` |

⚠ Đổi tên node `Tinh_Hoa_Hong` thì kiểm lại dòng `$('Tinh_Hoa_Hong')`.

✋ Thêm một dòng vào báo cáo: `Đơn trung bình: ${vnd(Math.round(tong / soDonCoTien))}`. ✅ Khoảng 5.812.083đ.

## Node 19 · `Bao_Cao_Nhom` (Telegram)

| Cấu hình | Chat ID nhóm; Text `{{ $json.noiDung }}` |
| --- | --- |

✅ Báo cáo: 50 đơn, 3 đơn lỗi, 278.980.000đ, hoa hồng 13.949.000đ, VIP 7, xếp hạng Tuấn, Linh, Mai, Huy.

## Node 20 · `HTTP Request` (Zalo)

| Là gì | Node gọi API của bất kỳ dịch vụ nào |
| --- | --- |
| Mục đích | Gửi Zalo, vì n8n không có node Zalo |

| Ô | Giá trị | Ví như lá thư |
| --- | --- | --- |
| Method | POST | Cách gửi |
| URL | `https://bot-api.zaloplatforms.com/bot<Your_Bot_Token>/sendMessage` | Địa chỉ |
| Send Body, JSON, Using Fields Below | Bật | Ruột thư |
| `chat_id` | `<Your_Zalo_Chat_ID>` | Người nhận |
| `text` | `{{ $json.noiDung }}` | Nội dung |

🗣 **Ý chính**

- Telegram có node sẵn, n8n lo hết
- Zalo chưa có node: tự điền theo tài liệu của Zalo
- Biết HTTP Request là nối được phần mềm nội bộ, miễn có API

⚠ Không mở ô URL khi đang chiếu: token nằm trong đó. Không tải file gửi người khác khi chưa xóa token.

✋ Đổi tên node thành `Gui_Zalo`. Ai chưa có Zalo Bot: tắt node, xem giảng viên demo.

---

# PHẦN 4 · THỬ THÁCH · 02:15–02:25

Học viên chọn một, làm theo cặp.

| Mức | Đề bài | Gợi ý | Xong khi |
| --- | --- | --- | --- |
| Dễ | Tự chạy 18 giờ mỗi ngày | Thêm **Schedule Trigger**, nối vào `Doc_DonHang`; **không Publish** trong lớp, tắt node sau khi thử | Giải thích được hai trigger cùng một luồng |
| Vừa | Giữ ngày gốc | Đổi trường ngày ở `Chuan_Hoa_Don` thành `ngayDatVN` | OUTPUT có cả `ngayDat` và `ngayDatVN` |
| Vừa | Báo riêng đơn từ TikTok Shop | Thêm quy tắc vào Switch; chọn vị trí đúng | Giải thích được vì sao đặt ở vị trí đó |
| Khó | Báo cáo thêm doanh thu theo kênh bán | Thêm Summarize nhóm theo `kenhBan` | Có một tin riêng |

---

# PHẦN 5 · TỔNG KẾT · 02:25–02:30

🖥 Thu canvas vừa khung.

| Câu hỏi | Node trả lời |
| --- | --- |
| Khi nào chạy? | Trigger |
| Dữ liệu ở đâu? | Google Sheets |
| Dữ liệu bẩn thì sao? | Edit Fields, Code, If |
| Nhiều dòng muốn gộp hoặc cộng? | Aggregate, Summarize |
| Dòng nào đi đâu? | If, Switch, Fallback |
| Gửi nhiều thì sao? | Loop Over Items, Wait |
| App không có node? | HTTP Request |

❓ Mỗi người một câu: ở công việc của mình sẽ dùng nhánh nào?

🗣 **Ý chính**

- Đã đọc hiểu một hệ thống 20 node
- Bài về nhà: tự dựng lại từ canvas trống

## Bài về nhà

1. Từ canvas trống, dựng lại 6 node: `Bat_Dau`, `Doc_DonHang`, `Chuan_Hoa_Don`, `Tinh_Hoa_Hong`, `Du_Lieu_Hop_Le`, `Switch`. Nộp ảnh chụp số 47 / 3 và 8 / 2 / 6 / 31 / 0.
2. Thêm ít nhất một kênh gửi thật.
3. Viết 3 dòng: quy trình nào ở công ty bạn có thể làm tương tự.

⚠ Trước khi nộp file JSON: xóa token Zalo, Chat ID, email.

---

# PHỤ LỤC · CỨU NHANH

| Học viên báo | Kiểm | Cách sửa |
| --- | --- | --- |
| Code chỉ ra 1 item | Mode của `Tinh_Hoa_Hong`; tab Settings | Run Once for Each Item; tắt Execute Once |
| 50 đơn đều là đơn lỗi | `Chuan_Hoa_Don` tắt Include Other Input Fields, hoặc sai chữ `tongTien` | Bật lại; sửa tên |
| Ngày ra `Invalid DateTime` | Ngày trên Sheet đã bị Google đổi kiểu | Nhập lại CSV, bỏ tick chuyển đổi |
| Switch ra số khác | Chữ trạng thái sai dấu; thứ tự quy tắc | Chép chữ từ Sheet |
| Chỉ 5 tin Discord | Thiếu dây quay lại | Nối `Wait` về `Chia_Lo` |
| Node Loop báo không có node ở cổng loop | Discord chưa nối cổng loop | Nối cổng dưới (loop) |
| `chat not found` | Chat ID; đã Start bot chưa | Xem hướng dẫn Telegram |
| Google 403, `access_blocked` | API, Test users | Xem hướng dẫn Google Sheets |
| Zalo 408 khi lấy chat_id | Thứ tự bấm và nhắn | Execute trước, nhắn trong 30 giây |
| Báo cáo ra 0đ | `$('Tinh_Hoa_Hong')` hoặc tên trường sai | So với số neo |
| Lỡ phá hỏng | | `Ctrl + Z`, hoặc import lại file |

# PHỤ LỤC · ĐÃ KIỂM VÀ CHƯA KIỂM

| Đã chạy thử trên file dạy (04/12/2026) | Chưa thử |
| --- | --- |
| Số item mọi nhánh; số neo; xếp hạng; nội dung tin và tiêu đề email | Gửi thật qua Telegram, Discord, Gmail, Zalo; đọc ghi Google Sheets thật |
| Code ở mode All Items chỉ ra 1 item | Tên nút, vị trí menu khi bấm tay |
| Tắt Include Other Input Fields: 50 đơn lỗi | Dòng "Đơn trung bình" ở thử thách báo cáo |
| Batch Size 10; hoa hồng 10% | Các đề ở Phần 4 |
| Đổi ngưỡng VIP, sai tên cột, đổi thứ tự Switch, `Đã huỷ`, xóa dây quay lại, sai kiểu ở If (chạy trên bản mẫu cùng logic, 03/12/2026) | Thời lượng từng phần |
