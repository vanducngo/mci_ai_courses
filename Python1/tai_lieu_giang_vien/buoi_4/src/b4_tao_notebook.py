"""Sinh notebook Buổi 4 (bản giảng viên có output, bản học viên có TODO). Soạn lại 20/12/2026.

Buổi 4 = 2h30, khép lại Python cơ bản: while (chuyển từ Buổi 3) · hàm · phạm vi biến và luồng xử lý
· 2 bài tổng hợp. Bỏ comprehension và lambda của bản cũ.

Chạy:  python b4_tao_notebook.py   (từ bất kỳ đâu). Sửa danh sách O rồi chạy lại, không sửa tay notebook.
Mỗi ô code có dòng đầu "# ▶ cell N · slide M" (M lấy từ b4_cell_slide.json do b4_tao_slide.py ghi).
Loại ô:  theo = làm theo GV (HV giữ `giu` dòng đầu)
         bai  = bài tự làm (HV giữ `giu` dòng đầu + kết quả dự kiến)
         sua  = sửa lỗi (HV nhận code sai trong `loi`)
         doc  = HV nhận nguyên code
Bộ ô code: (loai, mo_ta, giu, code[, du_kien[, loi]])
"""
import contextlib
import io
import json
from pathlib import Path

GOC = Path(__file__).resolve().parents[3]          # Python1/
GV = GOC / "tai_lieu_giang_vien/buoi_4/b4_thuchanh_trenlop_giangvien.ipynb"
HV = GOC / "tai_lieu_hoc_vien/buoi_4/b4_thuchanh_trenlop.ipynb"

M = "md"
O = [
    (M, """# BUỔI 4 — THỰC HÀNH TRÊN LỚP: WHILE · HÀM · PHẠM VI BIẾN · TỔNG HỢP

> **Họ tên:** ……………… · **Khóa:** Python LV1 — MCI Academy

### Buổi cuối của Python cơ bản: lặp đến khi đạt mục tiêu, đóng gói code thành hàm

**Lộ trình 2 giờ 30 phút**

| Phần | Nội dung | Thời gian |
|---|---|---|
| Khởi động | Ôn for + list of dict | 8 phút |
| 1 | Vòng lặp `while`, `break`, `continue` | 30 phút |
| 2 | Hàm: `def`, tham số, `return` | 35 phút |
| | ☕ Nghỉ giải lao | 10 phút |
| 3 | Phạm vi biến và luồng xử lý, hàm gọi hàm | 25 phút |
| 4 | 🧪 2 bài tổng hợp: hoa hồng bậc thang · xử lý đơn hàng | 37 phút |
| | Tổng kết, bài tập về nhà | 5 phút |

**Cách làm:**
- Ô có `# TODO Học viên đánh theo` → gõ theo giảng viên.
- Ô có `# TODO học viên làm bài` → tự làm, rồi so với **kết quả dự kiến**.
- Vòng lặp chạy mãi không dừng: bấm nút **Interrupt** phía trên notebook.
- Đã sửa hàm thì phải **chạy lại ô định nghĩa** hàm đó."""),

    # ------------------------------------------------------------ KHỞI ĐỘNG
    (M, """---
## KHỞI ĐỘNG: ÔN `for` VỚI LIST OF DICT (8 phút)
Giống phần B bài tập về nhà Buổi 3: mỗi sản phẩm là một dict, cả kho là một list."""),
    ("bai", "Khởi động (8 phút): in tên các sản phẩm tồn dưới 5 cái, rồi tính tổng giá trị tồn kho (giá × tồn của mọi sản phẩm)", 7,
     """kho = [
    {"ten": "Laptop", "gia": 31506, "ton": 3},
    {"ten": "Chuột", "gia": 250, "ton": 40},
    {"ten": "Tai nghe", "gia": 450, "ton": 12},
    {"ten": "Đồng hồ", "gia": 7190, "ton": 4},
    {"ten": "Balo", "gia": 650, "ton": 25},
]
tong_gia_tri = 0
for sp in kho:
    if sp["ton"] < 5:
        print("Sắp hết:", sp["ten"])
    tong_gia_tri += sp["gia"] * sp["ton"]
print(f"Tổng giá trị tồn kho: {tong_gia_tri:,} nghìn đồng")"""),

    # ------------------------------------------------------------ PHẦN 1: WHILE
    (M, """---
## PHẦN 1: VÒNG LẶP `while` (30 phút)

```python
while dieu_kien:
    viec_lam      # phải có dòng làm điều kiện dần thành sai
```
- `while` kiểm tra điều kiện **trước mỗi vòng**: còn đúng thì chạy tiếp, sai thì thoát.
- Biết trước phải duyệt hết một list → `for`. Lặp **đến khi** đạt mục tiêu, chưa biết bao nhiêu vòng → `while`.

⚠️ Quên cập nhật biến trong điều kiện → điều kiện mãi đúng → **lặp vô hạn** → bấm **Interrupt**."""),
    ("theo", "Mỗi tháng để dành 3 triệu, bao lâu đủ 20 triệu? In từng tháng để thấy vòng lặp chạy", 0,
     """muc_tieu = 20
moi_thang = 3
da_co = 0
so_thang = 0
while da_co < muc_tieu:
    da_co += moi_thang
    so_thang += 1
    print(f"Tháng {so_thang}: có {da_co} triệu")
print(f"Sau {so_thang} tháng có {da_co} triệu")"""),
    ("sua", "Sửa lỗi (3 phút): đếm ngược 5 → 1 rồi in \"Bắt đầu khuyến mãi!\". Code dưới chạy mãi không dừng (đừng chạy, hãy tìm lỗi trước)", 0,
     """dem = 5
while dem > 0:
    print(dem)
    dem -= 1
print("Bắt đầu khuyến mãi!")""", None,
     """dem = 5
while dem > 0:
    print(dem)
print("Bắt đầu khuyến mãi!")"""),
    ("bai", "Bài 1 (6 phút): ngân sách quảng cáo 25 triệu, mỗi ngày tiêu 3 triệu, không đủ 1 ngày thì dừng. Chạy được mấy ngày, dư bao nhiêu?", 2,
     """ngan_sach = 25_000_000
chi_phi_ngay = 3_000_000
so_ngay = 0
while ngan_sach >= chi_phi_ngay:
    ngan_sach -= chi_phi_ngay
    so_ngay += 1
print("Chạy được:", so_ngay, "ngày")
print(f"Còn dư: {ngan_sach:,} VNĐ")"""),

    (M, """### `break` và `continue`
- `break`: **thoát** vòng lặp ngay, không chạy các vòng còn lại.
- `continue`: **bỏ qua** phần còn lại của vòng này, sang vòng tiếp theo.
- Dùng được trong cả `for` và `while`.
- `while True:` lặp mãi, chỉ dừng khi gặp `break`: hợp khi điều kiện dừng nằm **giữa** vòng lặp."""),
    ("theo", "break và continue trong for", 1,
     """don = [120, -1, 300, 0, 500]
for gia_tri in don:
    if gia_tri == -1:
        continue          # đơn lỗi: bỏ qua
    if gia_tri == 0:
        print("Gặp 0: kết thúc ca")
        break             # thoát hẳn
    print("Xử lý đơn", gia_tri)"""),
    ("theo", "while True + break: khách nhập mã giảm giá, sai quá 3 lần thì khóa. (Thực tế dùng input() để khách gõ; ở đây giả lập bằng list)", 2,
     """ma_dung = "SALE50"
cac_lan_nhap = ["sale10", "SALE5O", "SALE50"]   # 3 lần khách gõ
lan = 0
while True:
    ma = cac_lan_nhap[lan]
    lan += 1
    if ma == ma_dung:
        print(f"Lần {lan}: {ma} → đúng mã, giảm 50%")
        break
    print(f"Lần {lan}: {ma} → sai mã")
    if lan == 3:
        print("Sai 3 lần: khóa mã")
        break"""),
    ("bai", "Bài 2 (6 phút): gửi 100 triệu, lãi 6%/năm (cộng vào gốc). Sau bao nhiêu năm thì được ít nhất 150 triệu? In số dư từng năm, làm tròn 1 chữ số", 2,
     """so_du = 100
nam = 0
while so_du < 150:
    so_du = so_du * 1.06
    nam += 1
    print(f"Năm {nam}: {so_du:.1f} triệu")
print("Cần", nam, "năm")"""),

    # ------------------------------------------------------------ PHẦN 2: HÀM
    (M, """---
## PHẦN 2: HÀM (35 phút)

**Hàm** là đoạn code được đặt tên để làm một việc cụ thể. Viết một lần, gọi nhiều lần.

```python
def ten_ham(tham_so_1, tham_so_2):
    ...                # thân hàm: thụt vào 4 dấu cách
    return ket_qua
```
- Hàm có sẵn bạn đã dùng: `print`, `len`, `sum`, `round`, `sorted`…
- **Định nghĩa** (`def`) chưa làm hàm chạy. Phải **gọi**: `ten_ham(...)`.
- `return` trả kết quả về chỗ gọi và **kết thúc hàm ngay**. Không có `return` → hàm trả về `None`."""),
    ("theo", "Định nghĩa một lần, gọi nhiều lần", 0,
     """def chao(ten):
    print(f"Xin chào {ten}!")

chao("An")
chao("Bình")"""),
    ("theo", "Hàm có kết quả trả về: thành tiền sau giảm giá (giam_gia tính bằng %)", 0,
     """def thanh_tien(don_gia, so_luong, giam_gia):
    return don_gia * so_luong * (1 - giam_gia / 100)

a = thanh_tien(7190, 1, 5)
b = thanh_tien(629, 3, 0)
print(a, b, a + b)"""),
    ("theo", "print trong hàm khác return: thử dùng kết quả", 0,
     """def cong_print(x, y):
    print(x + y)

def cong_return(x, y):
    return x + y

p = cong_print(2, 3)
r = cong_return(2, 3)
print("p =", p)
print("r =", r)
print("r * 10 =", r * 10)
# ❌ p * 10 sẽ lỗi vì p là None"""),
    ("theo", "return kết thúc hàm ngay: xét từ mức cao xuống thấp", 0,
     """def xep_loai(doanh_so):
    if doanh_so >= 300:
        return "A"
    if doanh_so >= 200:
        return "B"
    return "C"
    print("Dòng này không bao giờ chạy")

print(xep_loai(350), xep_loai(220), xep_loai(90))"""),
    ("theo", "Tham số có giá trị mặc định · trả về nhiều giá trị cùng lúc (tuple)", 0,
     """def tinh_vat(tien, thue=8):
    return tien * thue / 100

print(tinh_vat(1000))          # không truyền thue → dùng 8
print(tinh_vat(1000, 10))

def thong_ke(ds):
    return sum(ds), max(ds), min(ds)

tong, cao, thap = thong_ke([150, 200, 180])
print(tong, cao, thap)"""),
    ("sua", "Sửa lỗi (3 phút): hàm tính lợi nhuận nhưng in ra None", 0,
     """def loi_nhuan(doanh_thu, chi_phi):
    ket_qua = doanh_thu - chi_phi
    return ket_qua

print("Lợi nhuận:", loi_nhuan(500, 350))""", None,
     """def loi_nhuan(doanh_thu, chi_phi):
    ket_qua = doanh_thu - chi_phi

print("Lợi nhuận:", loi_nhuan(500, 350))"""),
    ("bai", "Bài 3 (5 phút): viết ty_le_chuyen_doi(so_don, so_truy_cap) trả về % làm tròn 2 chữ số; số truy cập bằng 0 thì trả về 0", 0,
     """def ty_le_chuyen_doi(so_don, so_truy_cap):
    if so_truy_cap == 0:
        return 0
    return round(so_don / so_truy_cap * 100, 2)

print(ty_le_chuyen_doi(85, 1560))
print(ty_le_chuyen_doi(40, 800))
print(ty_le_chuyen_doi(0, 0))"""),
    ("bai", "Bài 4 (6 phút): viết phi_ship(tien_don): từ 500k → 0, từ 200k → 20k, còn lại 35k. Dùng for in phí ship cho cả danh sách", 1,
     """cac_don = [150_000, 350_000, 800_000]
def phi_ship(tien_don):
    if tien_don >= 500_000:
        return 0
    if tien_don >= 200_000:
        return 20_000
    return 35_000

for don in cac_don:
    print(f"Đơn {don:,} → ship {phi_ship(don):,}")"""),

    (M, """---
## ☕ NGHỈ GIẢI LAO (10 phút)"""),

    # ------------------------------------------------------------ PHẦN 3: PHẠM VI BIẾN
    (M, """---
## PHẦN 3: PHẠM VI BIẾN VÀ LUỒNG XỬ LÝ (25 phút)

- **Biến cục bộ** (kể cả tham số): tạo trong hàm, chỉ sống trong hàm. Hàm chạy xong là mất.
- **Biến toàn cục**: tạo ngoài mọi hàm. Trong hàm **đọc** được.
- Gán biến trong hàm (`x = ...`) là tạo **biến cục bộ mới**, không đổi biến bên ngoài cùng tên.
- Quy tắc dễ nhớ: dữ liệu **vào** hàm qua tham số, **ra** khỏi hàm qua `return`."""),
    ("theo", "Biến tạo trong hàm không dùng được bên ngoài", 0,
     """def cong_sau(so):
    them = 6
    return so + them

a = cong_sau(5)
print(a)
# ❌ Bỏ dấu # ở dòng dưới để xem lỗi NameError:
# print(them)"""),
    ("theo", "Gán trong hàm tạo biến cục bộ mới, biến bên ngoài không đổi", 0,
     """thue = 8
def doi_thue():
    thue = 10
    print("Trong hàm:", thue)

doi_thue()
print("Ngoài hàm:", thue)"""),
    ("theo", "Muốn đổi giá trị bên ngoài: return kết quả rồi gán lại", 0,
     """def tang_gia(gia):
    gia = gia * 1.1          # chỉ đổi biến cục bộ gia
    return round(gia)

gia = 1000
tang_gia(gia)
print("Quên gán lại:", gia)
gia = tang_gia(gia)
print("Gán lại     :", gia)"""),

    (M, """### Luồng xử lý: chương trình chạy theo thứ tự nào?
Gặp lời gọi hàm → nhảy vào hàm chạy hết (đến `return`) → **quay lại đúng chỗ gọi** chạy tiếp.

**Đoán thứ tự in** của ô dưới đây, ghi ra giấy **trước khi chạy**:"""),
    ("doc", "Đoán trước rồi mới chạy", 0,
     """def buoc(ten):
    print("   → vào hàm buoc với", ten)
    return ten.upper()

print("1. Bắt đầu")
for sp in ["laptop", "chuột"]:
    kq = buoc(sp)
    print("2. Quay lại vòng for, nhận", kq)
print("3. Kết thúc")"""),

    (M, """### Hàm gọi hàm
Bài toán lớn → chia thành các hàm nhỏ, mỗi hàm làm một việc, hàm lớn gọi hàm nhỏ."""),
    ("theo", "Chia bài tính đơn hàng thành 3 hàm", 0,
     """def tien_hang(gia, sl):
    return gia * sl

def tien_giam(tien, nhom_khach):
    if nhom_khach == "VIP":
        return tien * 10 / 100
    return 0

def tong_don(gia, sl, nhom_khach):
    t = tien_hang(gia, sl)
    return t - tien_giam(t, nhom_khach)

print(tong_don(9797, 2, "VIP"))
print(tong_don(9797, 2, "Cá nhân"))"""),
    ("bai", "Bài 5 (8 phút): viết 3 hàm: doanh_thu(gia, sl) · loi_nhuan(gia, gia_von, sl) dùng lại doanh_thu · bao_cao(ten, gia, gia_von, sl) in 1 dòng gồm doanh thu, lãi, biên lợi nhuận %", 0,
     """def doanh_thu(gia, sl):
    return gia * sl

def loi_nhuan(gia, gia_von, sl):
    return doanh_thu(gia, sl) - doanh_thu(gia_von, sl)

def bao_cao(ten, gia, gia_von, sl):
    dt = doanh_thu(gia, sl)
    ln = loi_nhuan(gia, gia_von, sl)
    print(f"{ten}: doanh thu {dt:,}, lãi {ln:,}, biên {ln / dt * 100:.1f}%")

bao_cao("Tai nghe", 450, 300, 12)
bao_cao("Laptop", 31506, 27000, 3)"""),

    # ------------------------------------------------------------ PHẦN 4: TỔNG HỢP 1
    (M, """---
## 🧪 PHẦN 4: HAI BÀI TỔNG HỢP (37 phút)

### Bài tổng hợp 1 — Hoa hồng bậc thang (17 phút)
*Dùng: hàm + `if/elif`, list of dict, `for`, cộng dồn, tìm lớn nhất, `while` gọi hàm.*

Hoa hồng tính trên **phần vượt** của từng bậc (giống thuế thu nhập):

| Doanh thu | Hoa hồng |
|---|---|
| đến 100 triệu | 0% |
| phần từ 100 → 200 triệu | 10% |
| phần từ 200 → 300 triệu | 20% |
| phần trên 300 triệu | 35% |

Ví dụ doanh thu 150 triệu → hoa hồng = (150 − 100) × 10% = 5 triệu.

**H1.** Viết hàm `tinh_hoa_hong(doanh_thu)` trả về số tiền (dùng `// 100` để ra số nguyên).
**H2.** Dùng `for` in bảng hoa hồng cả 10 người, tính **tổng quỹ** và tìm **người nhận cao nhất** (không dùng `max()`).
**H3 ⭐.** Bình đang có 80 triệu doanh thu. Mỗi tuần bán thêm 15 triệu. Dùng `while` + hàm H1: sau bao nhiêu tuần thì hoa hồng của Bình đạt **ít nhất 10 triệu**?"""),
    ("doc", "Dữ liệu bài tổng hợp 1: chạy ô này trước", 0,
     """bang_sales = [
    {"ten": "An", "doanh_thu": 520_000_000},
    {"ten": "Bình", "doanh_thu": 80_000_000},
    {"ten": "Cúc", "doanh_thu": 150_000_000},
    {"ten": "Dũng", "doanh_thu": 220_000_000},
    {"ten": "Hạnh", "doanh_thu": 310_000_000},
    {"ten": "Khoa", "doanh_thu": 95_000_000},
    {"ten": "Lan", "doanh_thu": 180_000_000},
    {"ten": "Minh", "doanh_thu": 270_000_000},
    {"ten": "Nga", "doanh_thu": 400_000_000},
    {"ten": "Phúc", "doanh_thu": 120_000_000},
]
print("Số nhân viên:", len(bang_sales))"""),
    ("bai", "H1: hàm tinh_hoa_hong(doanh_thu). Kiểm tra với 80 triệu, 150 triệu, 520 triệu", 0,
     """def tinh_hoa_hong(doanh_thu):
    if doanh_thu <= 100_000_000:
        hh = 0
    elif doanh_thu <= 200_000_000:
        hh = (doanh_thu - 100_000_000) * 10 // 100
    elif doanh_thu <= 300_000_000:
        hh = 10_000_000 + (doanh_thu - 200_000_000) * 20 // 100
    else:
        hh = 30_000_000 + (doanh_thu - 300_000_000) * 35 // 100
    return hh

print(tinh_hoa_hong(80_000_000))
print(tinh_hoa_hong(150_000_000))
print(tinh_hoa_hong(520_000_000))"""),
    ("bai", "H2: in \"Tên | doanh thu | hoa hồng\" từng người, tổng quỹ hoa hồng, người nhận cao nhất (không dùng max)", 0,
     """quy = 0
cao_nhat = bang_sales[0]
for nv in bang_sales:
    hh = tinh_hoa_hong(nv["doanh_thu"])
    quy += hh
    if hh > tinh_hoa_hong(cao_nhat["doanh_thu"]):
        cao_nhat = nv
    print(f"{nv['ten']:<6} | {nv['doanh_thu']:>12,} | {hh:>12,}")
print(f"Tổng quỹ hoa hồng: {quy:,}")
print(f"Cao nhất: {cao_nhat['ten']} - {tinh_hoa_hong(cao_nhat['doanh_thu']):,}")"""),
    ("bai", "H3 ⭐: Bình có 80 triệu, mỗi tuần bán thêm 15 triệu. Sau bao nhiêu tuần hoa hồng đạt ít nhất 10 triệu?", 2,
     """doanh_thu = 80_000_000
tuan = 0
while tinh_hoa_hong(doanh_thu) < 10_000_000:
    doanh_thu += 15_000_000
    tuan += 1
print(f"Sau {tuan} tuần: doanh thu {doanh_thu:,}, hoa hồng {tinh_hoa_hong(doanh_thu):,}")"""),

    # ------------------------------------------------------------ PHẦN 4: TỔNG HỢP 2
    (M, """### Bài tổng hợp 2 — Dây chuyền xử lý đơn hàng (20 phút)
*Dùng: chuỗi (`strip/split/replace/upper/title`), đổi kiểu `int`, `None`, dict, list, `for` + `continue`, hàm gọi hàm, trả về nhiều giá trị, gom nhóm bằng dict, `sorted`.*

Hệ thống cũ xuất mỗi đơn thành một chuỗi `"mã|ngành|đơn giá|số lượng|giảm %"`, gõ lộn xộn chữ hoa chữ thường, có dòng **bị lỗi** (thiếu trường, hoặc số lượng bằng 0). Ta viết 4 hàm nối thành một dây chuyền:

```
chuỗi thô ──doc_don──▶ dict ──tinh_tien──▶ thành tiền
        xu_ly: chạy cả danh sách, tách đơn hợp lệ / dòng lỗi ──▶ in_bao_cao
```

**Q1.** `doc_don(dong)`: trả về `dict` đã làm sạch, đúng kiểu (`ma` viết hoa, `nganh` dạng `Title`, số đổi sang `int`); dòng không đủ 5 trường thì trả về `None`.
**Q2.** `tinh_tien(don)`: thành tiền sau giảm.
**Q3.** `xu_ly(du_lieu)`: trả về **2 list**: đơn hợp lệ (thêm khóa `"thanh_tien"`) và dòng lỗi.
**Q4 ⭐.** `in_bao_cao(hop_le, loi)`: số đơn, số dòng lỗi, tổng doanh thu, doanh thu theo ngành xếp từ cao xuống thấp."""),
    ("doc", "Dữ liệu bài tổng hợp 2: chạy ô này trước", 0,
     """du_lieu = [
    " ord00001|Laptop|31,506|1|0 ",
    "ord00002|đồng hồ|7,190|1|5",
    "ord00003|phụ kiện|629|3|0",
    "ord00004|Phụ Kiện|1,192|0|5",
    "ord00005|điện thoại|9,797|1|5",
    "ord00006|Điện Thoại|10,131",
    "ord00007|điện thoại|22,900|1|10",
]
print("Số dòng:", len(du_lieu))"""),
    ("bai", "Q1: hàm doc_don(dong) → dict (ma, nganh, don_gia, so_luong, giam) hoặc None. Gợi ý: dong.strip().split(\"|\")", 0,
     """def doc_don(dong):
    phan = dong.strip().split("|")
    if len(phan) != 5:
        return None
    return {
        "ma": phan[0].upper(),
        "nganh": phan[1].strip().title(),
        "don_gia": int(phan[2].replace(",", "")),
        "so_luong": int(phan[3]),
        "giam": int(phan[4]),
    }

print(doc_don(du_lieu[0]))
print(doc_don(du_lieu[5]))"""),
    ("bai", "Q2: hàm tinh_tien(don) = đơn giá × số lượng × (100 − giảm) / 100", 0,
     """def tinh_tien(don):
    return don["don_gia"] * don["so_luong"] * (100 - don["giam"]) / 100

print(tinh_tien(doc_don(du_lieu[1])))"""),
    ("bai", "Q3: hàm xu_ly(du_lieu) → (hop_le, loi). Dòng lỗi: doc_don trả None hoặc so_luong bằng 0 (dùng continue)", 0,
     """def xu_ly(du_lieu):
    hop_le = []
    loi = []
    for dong in du_lieu:
        don = doc_don(dong)
        if don is None or don["so_luong"] == 0:
            loi.append(dong)
            continue
        don["thanh_tien"] = tinh_tien(don)
        hop_le.append(don)
    return hop_le, loi

hop_le, loi = xu_ly(du_lieu)
print(len(hop_le), "đơn hợp lệ")
print("Dòng lỗi:", loi)"""),
    ("bai", "Q4 ⭐: hàm in_bao_cao(hop_le, loi). Xếp hạng ngành: list các (doanh_thu, ngành) → sorted(..., reverse=True)", 0,
     """def in_bao_cao(hop_le, loi):
    theo_nganh = {}
    tong = 0
    for don in hop_le:
        theo_nganh[don["nganh"]] = theo_nganh.get(don["nganh"], 0) + don["thanh_tien"]
        tong += don["thanh_tien"]
    print(f"Đơn hợp lệ: {len(hop_le)} · Dòng lỗi: {len(loi)}")
    print(f"Doanh thu : {tong:,.1f} nghìn đồng")
    bang = []
    for nganh, tien in theo_nganh.items():
        bang.append((tien, nganh))
    for tien, nganh in sorted(bang, reverse=True):
        print(f"  - {nganh}: {tien:,.1f}")

in_bao_cao(hop_le, loi)"""),

    # ------------------------------------------------------------ TỔNG KẾT
    (M, """---
## 📝 TỔNG KẾT PYTHON CƠ BẢN (Buổi 1 → 4) (5 phút)
| Chủ đề | Nhớ |
|---|---|
| Chuỗi, kiểu | `strip/lower/upper/split/replace` · `int/float/str` · f-string |
| Điều kiện | `if / elif / else` · `and / or / not` |
| Cấu trúc | `list` · `tuple` · `set` · `dict` · list of dict |
| Lặp | `for` (duyệt hết) · `while` (đến khi đạt) · `break` · `continue` |
| Hàm | `def` · tham số · `return` · biến cục bộ / toàn cục · hàm gọi hàm |

**3 điều nhớ nhất hôm nay:**
1. `while` phải có dòng làm điều kiện thành sai.
2. Muốn dùng kết quả của hàm → `return`, không phải `print`.
3. Dữ liệu vào hàm qua tham số, ra khỏi hàm qua `return`.

**Buổi sau:** Pandas. Những vòng lặp cộng dồn, lọc, gom nhóm bạn đã viết sẽ còn lại vài dòng.

## 🏠 Bài tập về nhà — file `B4_BTVN_TenHocVien.ipynb`, nộp trước Buổi 5
**Một bài, khoảng 1 tiếng: theo dõi công nợ khách hàng.** Từ sổ công nợ 15 khách (list of dict): viết hàm tính phí trễ hạn và xếp mức nhắc nợ, dùng `for` lập báo cáo, chia việc theo nhân viên, xếp danh sách gọi điện, tính phương án trả góp. Chữa bài đầu giờ Buổi 5.

Yêu cầu: **comment từng khối code và từng dòng code** bạn viết."""),
]


def nguon(s):
    d = s.split("\n")
    return [x + "\n" for x in d[:-1]] + [d[-1]]


def chay(code, ns):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(code, ns)
    return buf.getvalue()


def main():
    bd = Path(__file__).parent / "b4_cell_slide.json"          # do b4_tao_slide.py ghi
    slide_cua = json.loads(bd.read_text(encoding="utf-8")) if bd.exists() else {}
    ns, gv, hv = {}, [], []
    so = 0
    for c in O:
        if c[0] == M:
            for ds in (gv, hv):
                ds.append({"cell_type": "markdown", "metadata": {}, "source": nguon(c[1])})
            continue
        loai, mo_ta, giu, code = c[:4]
        du_kien = c[4] if len(c) > 4 else None
        loi = c[5] if len(c) > 5 else None
        so += 1
        ra = chay(code, ns)
        nhan = f"# ▶ cell {so}" + (f" · slide {slide_cua[str(so)]}" if str(so) in slide_cua else "")
        gv.append({"cell_type": "code", "execution_count": so, "metadata": {},
                   "outputs": [{"name": "stdout", "output_type": "stream", "text": nguon(ra.rstrip("\n") + "\n")}] if ra else [],
                   "source": nguon(f"{nhan}\n# {mo_ta}\n{code}")})
        dong = code.split("\n")
        kq = "\n".join("# " + x for x in (du_kien or ra.rstrip("\n")).split("\n"))
        if loai == "theo":
            s = "\n".join([nhan, f"# {mo_ta}", *dong[:giu], "# TODO Học viên đánh theo", ""])
        elif loai == "doc":
            s = "\n".join([nhan, f"# {mo_ta}", code])
        elif loai == "bai":
            s = "\n".join([nhan, f"# TODO học viên làm bài: {mo_ta}", *dong[:giu], "", "", "", "# Kết quả dự kiến để so sánh:", kq])
        else:
            s = "\n".join([nhan, f"# TODO học viên làm bài: {mo_ta}", loi, "", "# Kết quả dự kiến sau khi sửa:", kq])
        hv.append({"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": nguon(s)})
    meta = {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
            "language_info": {"name": "python"}}
    for duong, cells in ((GV, gv), (HV, hv)):
        duong.write_text(json.dumps({"cells": cells, "metadata": meta, "nbformat": 4, "nbformat_minor": 5},
                                    ensure_ascii=False, indent=1), encoding="utf-8")
        print("Đã ghi", duong, len(cells), "ô")


if __name__ == "__main__":
    main()
