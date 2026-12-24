"""Sinh BTVN gộp Buổi 3 + 4 (giao 24/12/2026, vì BTVN Buổi 3 trước đó giao nhầm lớp).

Một notebook dưới 1 tiếng, dùng lại bảng 15 đơn SmartTech (list of dict) của BTVN Buổi 3, phủ Python cơ bản:
  Phần 1 (Buổi 3): list, slice, set, sorted, dict đếm theo nhóm, for + if, None
  Phần 2 (Buổi 4): hàm + return, tham số mặc định, hàm gọi hàm, continue, tuple + sorted(reverse=True), while
  Phần 3 (Buổi 4): đoán kết quả, phạm vi biến và hàm thiếu return
Chạy:  python b34_tao_btvn.py   (từ bất kỳ đâu). Sửa ở đây rồi chạy lại, không sửa tay notebook.
  HV: tai_lieu_hoc_vien/buoi_4/B34_BTVN_TenHocVien.ipynb     GV: tai_lieu_giang_vien/buoi_4/b34_btvn_giangvien.ipynb
Mỗi ô code: (tên, cho_san_dau, loi_giai, cho_san_cuoi, viec_can_lam[, dau_gv]).
  loi_giai rỗng = ô cho sẵn, HV chỉ chạy. dau_gv = phần đầu riêng cho bản GV (ô đoán kết quả). ChiGV = ô markdown chỉ có ở bản GV.
"""
import json
from pathlib import Path

from b4_tao_notebook import chay, nguon

GOC = Path(__file__).resolve().parents[3]          # Python1/
GV = GOC / "tai_lieu_giang_vien/buoi_4/b34_btvn_giangvien.ipynb"
HV = GOC / "tai_lieu_hoc_vien/buoi_4/B34_BTVN_TenHocVien.ipynb"


class ChiGV(str):
    """Ô markdown chỉ có trong bản giảng viên."""


GV_MO_DAU = ChiGV("""## Dành cho giảng viên: gợi ý chữa bài trong 15 phút

| Phút | Câu | Nên chữa gì |
|---|---|---|
| 0–3 | 1–3 | `set` bỏ trùng; `is None`; mẫu đếm theo nhóm `d[k] = d.get(k, 0) + 1` |
| 3–8 | 4–5 | Hàm `return` khác `print`; hàm `tong_theo` dùng lại cho 2 cột nhờ tham số `cot`; vì sao số tiền đứng đầu tuple |
| 8–11 | 6–7 | `continue` bỏ đơn Cửa hàng; chạy tay `so_tuan` vài vòng `while` |
| 11–15 | 8 | Hỏi lớp dự đoán trước, rồi mới chạy: `thuong` trong hàm là biến mới; hàm không `return` trả về `None` |

**Lỗi hay gặp**
- Chưa làm Câu 2 mà chạy Câu 4: `TypeError` vì nhân với `None`.
- Hàm `thanh_tien` dùng `print` thay `return`: cột `thanh_tien` toàn `None`, cộng tổng báo `TypeError`.
- Đặt `tong = 0` hay `ket_qua = {}` bên trong vòng lặp: chỉ còn số của đơn cuối.
- Xếp hạng bằng tuple `(nganh, tien)`: `sorted` xếp theo tên ngành, không theo tiền.
- Viết `while doanh_thu <= muc_tieu`: lệch số tuần khi doanh thu đúng bằng mục tiêu.""")

DU_LIEU = '''don_hang = [
    {"ma_don": "ORD101", "ngay": "2026-12-01", "nganh": "Laptop",     "kenh": "Online",   "nhom_khach": "Cá nhân",      "so_luong": 1,  "don_gia": 25990, "giam_gia": 0.05},
    {"ma_don": "ORD102", "ngay": "2026-12-01", "nganh": "Phụ kiện",   "kenh": "Cửa hàng", "nhom_khach": "Cá nhân",      "so_luong": 3,  "don_gia": 450,   "giam_gia": None},
    {"ma_don": "ORD103", "ngay": "2026-12-01", "nganh": "Điện thoại", "kenh": "Online",   "nhom_khach": "VIP",          "so_luong": 2,  "don_gia": 18990, "giam_gia": 0.1},
    {"ma_don": "ORD104", "ngay": "2026-12-02", "nganh": "Tablet",     "kenh": "Online",   "nhom_khach": "Doanh nghiệp", "so_luong": 5,  "don_gia": 9490,  "giam_gia": 0.1},
    {"ma_don": "ORD105", "ngay": "2026-12-02", "nganh": "Đồng hồ",    "kenh": "Cửa hàng", "nhom_khach": "VIP",          "so_luong": 1,  "don_gia": 7990,  "giam_gia": 0},
    {"ma_don": "ORD106", "ngay": "2026-12-02", "nganh": "Phụ kiện",   "kenh": "Online",   "nhom_khach": "Cá nhân",      "so_luong": 4,  "don_gia": 290,   "giam_gia": 0},
    {"ma_don": "ORD107", "ngay": "2026-12-03", "nganh": "Điện thoại", "kenh": "Cửa hàng", "nhom_khach": "Cá nhân",      "so_luong": 1,  "don_gia": 12490, "giam_gia": None},
    {"ma_don": "ORD108", "ngay": "2026-12-03", "nganh": "Laptop",     "kenh": "Online",   "nhom_khach": "Doanh nghiệp", "so_luong": 3,  "don_gia": 21990, "giam_gia": 0.1},
    {"ma_don": "ORD109", "ngay": "2026-12-03", "nganh": "Phụ kiện",   "kenh": "Online",   "nhom_khach": "VIP",          "so_luong": 2,  "don_gia": 890,   "giam_gia": 0.05},
    {"ma_don": "ORD110", "ngay": "2026-12-04", "nganh": "Đồng hồ",    "kenh": "Online",   "nhom_khach": "Cá nhân",      "so_luong": 1,  "don_gia": 5490,  "giam_gia": 0},
    {"ma_don": "ORD111", "ngay": "2026-12-04", "nganh": "Điện thoại", "kenh": "Online",   "nhom_khach": "Cá nhân",      "so_luong": 1,  "don_gia": 8990,  "giam_gia": 0.05},
    {"ma_don": "ORD112", "ngay": "2026-12-04", "nganh": "Tablet",     "kenh": "Cửa hàng", "nhom_khach": "VIP",          "so_luong": 1,  "don_gia": 14990, "giam_gia": None},
    {"ma_don": "ORD113", "ngay": "2026-12-05", "nganh": "Laptop",     "kenh": "Cửa hàng", "nhom_khach": "Cá nhân",      "so_luong": 1,  "don_gia": 17990, "giam_gia": 0},
    {"ma_don": "ORD114", "ngay": "2026-12-05", "nganh": "Phụ kiện",   "kenh": "Online",   "nhom_khach": "Doanh nghiệp", "so_luong": 10, "don_gia": 350,   "giam_gia": 0.1},
    {"ma_don": "ORD115", "ngay": "2026-12-05", "nganh": "Điện thoại", "kenh": "Online",   "nhom_khach": "VIP",          "so_luong": 1,  "don_gia": 29990, "giam_gia": 0.05},
]
print("Đã nạp", len(don_hang), "đơn")
print("Đơn đầu tiên:", don_hang[0])
print("Ngành của đơn đầu tiên:", don_hang[0]["nganh"])'''

DOAN = '''thuong = 100

def cong_thuong(luong):
    thuong = 50
    luong = luong + thuong
    print("Trong hàm:", luong)

ket_qua = cong_thuong(1000)
print("thuong =", thuong)
print("ket_qua =", ket_qua)'''

O = [
    """# BUỔI 3 + 4 — BÀI TẬP VỀ NHÀ: BÁO CÁO TUẦN SMARTTECH

> **Khóa:** Python LV1 — MCI Academy · **Thời gian:** khoảng 50–60 phút · **Nộp:** trước buổi học tiếp theo

Bài này gộp bài tập Buổi 3 và Buổi 4, ôn lại **toàn bộ Python cơ bản** trên một bộ dữ liệu: 15 đơn hàng một tuần của cửa hàng SmartTech.

| Phần | Kiến thức | Thời gian |
|---|---|---|
| 1. Làm quen bảng dữ liệu | list, `set`, `sorted`, dict, `for` + `if`, `None` | 15 phút |
| 2. Báo cáo bằng hàm | `def` + `return`, tham số mặc định, `continue`, tuple + `sorted`, `while` | 35 phút |
| 3. Đoán kết quả | phạm vi biến, hàm thiếu `return` | 5 phút |

**Cách làm:** mỗi ô có `# TODO học viên làm bài` → viết code vào chỗ trống, chạy rồi so với **kết quả dự kiến** ở cuối ô. Làm **theo thứ tự**, câu sau dùng kết quả câu trước.

**Yêu cầu comment:**
1. **Mỗi khối code** có một dòng `# KHỐI ...` phía trên, nói cả đoạn đó làm việc gì.
2. **Mỗi dòng trong hàm** bạn viết (Phần 2) có comment cuối dòng, nói dòng đó làm gì. Viết bằng lời của bạn.

```python
# KHỐI 1: tính tổng tiền các đơn trong ngày
def tong_tien(ds_tien):          # nhận vào một list số tiền
    tong = 0                     # tổng ban đầu bằng 0
    for tien in ds_tien:         # lấy lần lượt từng số tiền
        tong += tien             # cộng vào tổng
    return tong                  # đưa tổng ra ngoài hàm
```

**Cách nộp:** đổi tên file thành `B34_BTVN_<TênHọcViên>.ipynb`, viết liền không dấu (ví dụ `B34_BTVN_NguyenVanAn.ipynb`). Trước khi nộp bấm **Restart → Run All**, không ô nào báo lỗi.""",
    GV_MO_DAU,
    ("Thông tin học viên: ghi họ tên vào giữa hai dấu nháy", 'ten_hoc_vien = ""\nprint("Bài làm của:", ten_hoc_vien)', "", "", ""),

    """---
## Dữ liệu: chạy ô này trước
Cả tuần bán hàng là **một list các dict**. Hãy nhìn nó như **một bảng Excel**: mỗi dict là **một dòng** (một đơn), mỗi khóa là **tên một cột**.

| Cột | Ý nghĩa |
|---|---|
| `ma_don`, `ngay` | mã đơn, ngày bán |
| `nganh` | ngành hàng |
| `kenh` | `"Online"` hoặc `"Cửa hàng"` |
| `nhom_khach` | `"Cá nhân"`, `"VIP"`, `"Doanh nghiệp"` |
| `so_luong`, `don_gia` | số lượng, đơn giá (nghìn đồng) |
| `giam_gia` | tỷ lệ giảm giá, ví dụ `0.05` là 5%. **Có đơn bị trống (`None`)** do nhân viên quên nhập |""",
    ("Dữ liệu tuần 01–05/12/2026 (cho sẵn, không cần comment)", DU_LIEU, "", "", ""),

    # ------------------------------------------------------------------ PHẦN 1
    """---
# PHẦN 1. LÀM QUEN BẢNG DỮ LIỆU (kiến thức Buổi 3, khoảng 15 phút)

### Câu 1. Xem nhanh bảng (4 phút)
1. In số đơn và **list tên các cột** (gợi ý: `list(don_hang[0].keys())`).
2. In **3 đơn đầu**, mỗi đơn một dòng theo mẫu `ORD101 | Laptop | Online` (gợi ý: `don_hang[:3]`).
3. Tạo list `cot_nganh` chứa ngành của cả 15 đơn, rồi dùng `set` đếm **số ngành khác nhau** và in các ngành đã xếp bằng `sorted(...)`.

*Python xếp theo mã ký tự, nên chữ có dấu như `Đ` đứng sau `T`.*""",
    ("Câu 1: xem nhanh bảng", "", '''# KHỐI 1: số đơn, tên cột, 3 đơn đầu
print("Số đơn:", len(don_hang))
print("Các cột:", list(don_hang[0].keys()))
for don in don_hang[:3]:
    print(f'{don["ma_don"]} | {don["nganh"]} | {don["kenh"]}')

# KHỐI 2: lấy cột ngành, đếm số ngành khác nhau
cot_nganh = []
for don in don_hang:
    cot_nganh.append(don["nganh"])
cac_nganh = set(cot_nganh)
print("Số ngành khác nhau:", len(cac_nganh))
print("Các ngành:", sorted(cac_nganh))''', "", "số đơn, tên cột, 3 đơn đầu, các ngành khác nhau"),

    """### Câu 2. Xử lý ô trống (5 phút)
1. Lập list `ma_trong` gồm mã các đơn có `giam_gia` là `None`, in số đơn và list đó.
2. Quy ước đơn trống là **không giảm giá**: gán `don["giam_gia"] = 0` cho các đơn đó.

Gợi ý: kiểm tra trống bằng `if don["giam_gia"] is None:`. Phải làm câu này trước Câu 4, nếu không nhân với `None` sẽ báo lỗi.""",
    ("Câu 2: xử lý ô trống", "", '''# KHỐI 3: tìm đơn trống giảm giá và điền 0
ma_trong = []
for don in don_hang:
    if don["giam_gia"] is None:
        ma_trong.append(don["ma_don"])
        don["giam_gia"] = 0
print("Số đơn trống giảm giá:", len(ma_trong), ma_trong)''', '''# Kiểm tra (cho sẵn): sau khi điền, không còn đơn nào trống
con_trong = 0
for don in don_hang:
    if don["giam_gia"] is None:
        con_trong += 1
print("Còn trống:", con_trong)''', "tìm đơn trống giảm giá, điền 0"),

    """### Câu 3. Đếm số đơn theo nhóm khách (5 phút)
Dùng dict `dem_nhom` để đếm **mỗi nhóm khách có bao nhiêu đơn**, rồi in mỗi nhóm một dòng.

Gợi ý: mẫu đếm theo nhóm `d[khoa] = d.get(khoa, 0) + 1`, in dict bằng `for khoa, gia_tri in d.items():`.""",
    ("Câu 3: đếm số đơn theo nhóm khách", "", '''# KHỐI 4: đếm số đơn của từng nhóm khách
dem_nhom = {}
for don in don_hang:
    nhom = don["nhom_khach"]
    dem_nhom[nhom] = dem_nhom.get(nhom, 0) + 1

# KHỐI 5: in kết quả
for nhom, so_don in dem_nhom.items():
    print(f"{nhom}: {so_don} đơn")''', "", "đếm số đơn theo nhóm khách"),

    # ------------------------------------------------------------------ PHẦN 2
    """---
# PHẦN 2. BÁO CÁO BẰNG HÀM (kiến thức Buổi 4, khoảng 35 phút)
Từ đây, mỗi dòng trong hàm phải có comment.

### Câu 4. Hai hàm tính tiền và xếp loại đơn (10 phút)
1. Hàm `thanh_tien(don)` nhận **một dict đơn hàng**, **trả về** `so_luong × don_gia × (1 − giam_gia)`, làm tròn 1 chữ số bằng `round(..., 1)`.
2. Hàm `xep_loai(tien)` **trả về** `"lớn"` nếu từ 20,000 trở lên, `"vừa"` nếu từ 5,000 trở lên, còn lại `"nhỏ"`.
3. Dùng `for` chạy qua `don_hang`: gọi hai hàm, lưu vào mỗi dict 2 khóa mới `"thanh_tien"` và `"loai"`, cộng dồn tổng doanh thu. In mỗi đơn một dòng, cuối cùng in tổng.

Gợi ý: in số có dấu phẩy ngăn hàng nghìn bằng `f"{so:,.1f}"`.""",
    ("Câu 4: hàm thanh_tien, xep_loai và cột mới", "", '''# KHỐI 6: hàm tính thành tiền của một đơn
def thanh_tien(don):                                                   # nhận một dict đơn hàng
    tien = don["so_luong"] * don["don_gia"] * (1 - don["giam_gia"])    # số lượng × đơn giá × phần còn lại sau giảm
    return round(tien, 1)                                              # làm tròn 1 chữ số rồi trả ra

# KHỐI 7: hàm xếp loại đơn theo số tiền
def xep_loai(tien):                  # nhận số tiền của một đơn
    if tien >= 20000:                # từ 20,000 trở lên
        return "lớn"                 # trả về và ra khỏi hàm
    if tien >= 5000:                 # từ 5,000 đến dưới 20,000
        return "vừa"                 # đơn vừa
    return "nhỏ"                     # còn lại là đơn nhỏ

# KHỐI 8: thêm 2 cột mới cho mọi đơn và tính tổng doanh thu
tong = 0
for don in don_hang:
    don["thanh_tien"] = thanh_tien(don)
    don["loai"] = xep_loai(don["thanh_tien"])
    tong += don["thanh_tien"]
    print(f'{don["ma_don"]}: {don["thanh_tien"]:,.1f} ({don["loai"]})')
print(f"Tổng doanh thu tuần: {tong:,.1f} nghìn đồng")''', "", "viết hàm thanh_tien, xep_loai, thêm 2 cột và tính tổng"),

    """### Câu 5. Doanh thu theo nhóm và xếp hạng (10 phút)
1. Viết hàm `tong_theo(ds_don, cot)`: cộng `thanh_tien` theo từng giá trị của cột `cot`, **trả về** một dict. Ví dụ `tong_theo(don_hang, "kenh")` trả về `{"Online": ..., "Cửa hàng": ...}`.
2. Gọi hàm **2 lần**: theo `"kenh"` (in ra dict) và theo `"nganh"`.
3. Xếp hạng ngành theo doanh thu từ cao xuống thấp: tạo list tuple `(doanh_thu, nganh)`, xếp bằng `sorted(..., reverse=True)`, in theo mẫu `1. Tên ngành: 12,345.6`.

Gợi ý: cùng mẫu cộng dồn của Câu 3, nhưng cộng `don["thanh_tien"]` thay vì cộng 1. Khóa của nhóm là `don[cot]`.""",
    ("Câu 5: hàm tong_theo và xếp hạng ngành", "", '''# KHỐI 9: hàm cộng thành tiền theo từng giá trị của một cột
def tong_theo(ds_don, cot):                                     # nhận list đơn và tên cột cần gom
    ket_qua = {}                                                # dict rỗng: giá trị của cột → tổng tiền
    for don in ds_don:                                          # lấy lần lượt từng đơn
        khoa = don[cot]                                         # giá trị cột của đơn này, ví dụ "Online"
        ket_qua[khoa] = ket_qua.get(khoa, 0) + don["thanh_tien"]   # tiền đã có (chưa có thì 0) cộng thêm đơn này
    return ket_qua                                              # trả dict ra ngoài hàm

# KHỐI 10: doanh thu theo kênh
print("Theo kênh:", tong_theo(don_hang, "kenh"))

# KHỐI 11: xếp hạng ngành theo doanh thu
theo_nganh = tong_theo(don_hang, "nganh")
bang_xep = []
for nganh, tien in theo_nganh.items():
    bang_xep.append((tien, nganh))
bang_xep = sorted(bang_xep, reverse=True)
hang = 0
for tien, nganh in bang_xep:
    hang += 1
    print(f"{hang}. {nganh}: {tien:,.1f}")''', "", "viết hàm tong_theo, doanh thu theo kênh và xếp hạng ngành"),

    """### Câu 6. Đơn Online cần gửi quà cảm ơn (5 phút)
Công ty gửi quà cho các đơn **Online** loại **"lớn"**. Dùng `for` chạy qua `don_hang`:
- Đơn **không phải Online**: bỏ qua ngay bằng `continue`.
- Đơn Online loại `"lớn"`: thêm **nguyên dict** vào list `tang_qua`.

In số đơn được quà, rồi in mỗi đơn một dòng: mã, ngành, nhóm khách, thành tiền.""",
    ("Câu 6: lọc đơn bằng continue", "", '''# KHỐI 12: lọc đơn Online loại lớn
tang_qua = []
for don in don_hang:
    if don["kenh"] != "Online":
        continue
    if don["loai"] == "lớn":
        tang_qua.append(don)

# KHỐI 13: in danh sách gửi quà
print("Số đơn được quà:", len(tang_qua))
for don in tang_qua:
    print(f'{don["ma_don"]} | {don["nganh"]} | {don["nhom_khach"]} | {don["thanh_tien"]:,.1f}')''', "", "lọc đơn Online loại lớn, dùng continue"),

    """### Câu 7. Mấy tuần thì đạt mục tiêu? (10 phút)
Sếp đặt mục tiêu doanh thu **400,000 nghìn đồng một tuần**. Giả sử từ tuần sau, doanh thu mỗi tuần **tăng 10%** so với tuần trước.

1. Viết hàm `so_tuan(doanh_thu, muc_tieu, tang=10)`: dùng `while` nhân doanh thu lên `(1 + tang / 100)` mỗi tuần, đếm số tuần, **trả về** số tuần để doanh thu **đạt** (từ bằng trở lên) mục tiêu.
2. Gọi hàm với doanh thu tuần này là biến `tong` của Câu 4: một lần với mức tăng mặc định 10%, một lần với mức tăng 5%.""",
    ("Câu 7: hàm so_tuan dùng while", "", '''# KHỐI 14: hàm đếm số tuần để doanh thu đạt mục tiêu
def so_tuan(doanh_thu, muc_tieu, tang=10):        # tang mặc định 10%, gọi không truyền thì dùng 10
    tuan = 0                                      # chưa qua tuần nào
    while doanh_thu < muc_tieu:                   # chưa đạt mục tiêu thì sang tuần sau
        doanh_thu = doanh_thu * (1 + tang / 100)  # doanh thu tuần sau tăng thêm tang %
        tuan += 1                                 # đếm thêm một tuần
    return tuan                                   # trả số tuần ra ngoài hàm

# KHỐI 15: hai kịch bản tăng trưởng
print("Tăng 10% mỗi tuần:", so_tuan(tong, 400000), "tuần")
print("Tăng 5% mỗi tuần:", so_tuan(tong, 400000, 5), "tuần")''', '''# Kiểm tra hàm (cho sẵn): 100 tăng 10% → 110 → 121, cần 2 tuần để đạt 120
print(so_tuan(100, 120), so_tuan(100, 100), so_tuan(100, 120, 20))''', "viết hàm so_tuan, chạy hai kịch bản"),

    # ------------------------------------------------------------------ PHẦN 3
    """---
# PHẦN 3. ĐOÁN KẾT QUẢ (kiến thức Buổi 4, khoảng 5 phút)

### Câu 8. Phạm vi biến và hàm thiếu `return`
**Chưa chạy vội.** Đọc code trong ô dưới, ghi dự đoán 3 dòng sẽ in ra vào các dòng comment `# Dự đoán`, rồi mới chạy để kiểm tra. Cuối cùng trả lời 2 câu hỏi bằng comment:
1. Vì sao `thuong` in ra không phải 50?
2. Vì sao `ket_qua` không phải 1050? Sửa hàm thế nào để `ket_qua` bằng 1050?""",
    ("Câu 8: đoán kết quả trước, chạy sau", '''# Dự đoán dòng 1:
# Dự đoán dòng 2:
# Dự đoán dòng 3:
# Trả lời câu 1:
# Trả lời câu 2:

''' + DOAN, "", "", "", '''# Dự đoán dòng 1: Trong hàm: 1050
# Dự đoán dòng 2: thuong = 100
# Dự đoán dòng 3: ket_qua = None
# Trả lời câu 1: gán thuong = 50 trong hàm tạo biến cục bộ mới trùng tên, biến thuong ngoài hàm vẫn là 100
# Trả lời câu 2: hàm chỉ print, không return nên trả về None; thêm dòng return luong ở cuối hàm

''' + DOAN),

    """---
**Tự kiểm tra trước khi nộp**
- [ ] Kết quả giống kết quả dự kiến ở cuối mỗi ô.
- [ ] Bốn hàm `thanh_tien`, `xep_loai`, `tong_theo`, `so_tuan` đều dùng `return`, không phải `print`.
- [ ] Mỗi khối code có một comment `# KHỐI` phía trên, mỗi dòng trong hàm có comment.
- [ ] Câu 8 đã ghi dự đoán và trả lời 2 câu hỏi.
- [ ] Đã ghi họ tên, đã đổi tên file, đã Restart → Run All.""",
]


def main():
    ns, gv, hv, so = {}, [], [], 0
    for c in O:
        if isinstance(c, str):
            for ds in ((gv,) if isinstance(c, ChiGV) else (gv, hv)):
                ds.append({"cell_type": "markdown", "metadata": {}, "source": nguon(c)})
            continue
        ten, dau, giai, cuoi, viec = c[:5]
        dau_gv = c[5] if len(c) > 5 else dau
        so += 1
        if so == 1:
            dau_gv = dau.replace('""', '"Bài giải mẫu"', 1)
        ma_gv = "\n\n".join(x for x in (dau_gv, giai, cuoi) if x)
        ra = chay(ma_gv, ns).rstrip("\n")
        gv.append({"cell_type": "code", "execution_count": so, "metadata": {},
                   "outputs": [{"name": "stdout", "output_type": "stream", "text": nguon(ra + "\n")}],
                   "source": nguon(f"# ▶ {ten}\n{ma_gv}")})
        if giai:
            kq = "\n".join("# " + x for x in ra.split("\n"))
            ma_hv = "\n".join([f"# TODO học viên làm bài: {viec}", "", "", "", *([cuoi, ""] if cuoi else []), "# Kết quả dự kiến để so sánh:", kq])
        else:
            ma_hv = dau
        hv.append({"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": nguon(f"# ▶ {ten}\n{ma_hv}")})
    meta = {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"}, "language_info": {"name": "python"}}
    for duong, cells in ((GV, gv), (HV, hv)):
        duong.write_text(json.dumps({"cells": cells, "metadata": meta, "nbformat": 4, "nbformat_minor": 5}, ensure_ascii=False, indent=1), encoding="utf-8")
        print("Đã ghi", duong.name, len(cells), "ô")


if __name__ == "__main__":
    main()
