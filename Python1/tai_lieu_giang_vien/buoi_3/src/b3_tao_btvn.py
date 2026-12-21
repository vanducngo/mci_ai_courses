"""Sinh notebook BTVN Buổi 3: bản học viên (đề + kết quả dự kiến) và bản giảng viên (lời giải + output).

Chạy:  python b3_tao_btvn.py   (từ bất kỳ đâu)
  HV: tai_lieu_hoc_vien/buoi_3/B3_BTVN_TenHocVien.ipynb   (học viên đổi TenHocVien thành tên mình khi nộp)
  GV: tai_lieu_giang_vien/buoi_3/b3_btvn_giangvien.ipynb
Chỉ dùng kiến thức tới for (chưa có while, chưa nhắc pandas, không ghi điểm).
Phần A: 3 bài nhỏ. Phần B: bài tổng hợp B1–B5 dùng list of dictionary, làm nền cho pandas. Sửa danh sách O rồi chạy lại, không sửa tay notebook.
Loại ô code:  bai = học viên tự làm (HV giữ `giu` dòng đầu của lời giải + kết quả dự kiến)
              doc = HV nhận nguyên code
"""
import json
from pathlib import Path

from b3_tao_notebook import chay, nguon

GOC = Path(__file__).resolve().parents[3]          # Python1/
GV = GOC / "tai_lieu_giang_vien/buoi_3/b3_btvn_giangvien.ipynb"
HV = GOC / "tai_lieu_hoc_vien/buoi_3/B3_BTVN_TenHocVien.ipynb"

M = "md"
O = [
    (M, """# BUỔI 3 — BÀI TẬP VỀ NHÀ: LIST · DICT · VÒNG LẶP

> **Khóa:** Python LV1 — MCI Academy · **Nộp:** trước Buổi 4

**Cách nộp:**
1. Đổi tên file thành `B3_BTVN_<TênHọcViên>.ipynb`, viết liền không dấu. Ví dụ: `B3_BTVN_NguyenVanAn.ipynb`.
2. Ghi họ tên vào ô code đầu tiên bên dưới rồi chạy.
3. Làm xong: **Restart → Run All**, thấy mọi ô chạy không lỗi rồi mới nộp.

**Cách làm:** mỗi ô có `# TODO học viên làm bài` → viết code vào chỗ trống, chạy rồi so với **kết quả dự kiến** ở cuối ô."""),
    ("bai", "Thông tin học viên", "Ghi họ tên của bạn vào giữa hai dấu nháy rồi chạy ô này", 1,
     """ten_hoc_vien = "Văn Đức Ngọ (bài giải mẫu)"
print("Bài làm của:", ten_hoc_vien)""", 'Bài làm của: <họ tên của bạn>', 'ten_hoc_vien = ""'),

    # ---------------------------------------------------------------- PHẦN A
    (M, """---
## PHẦN A — 3 BÀI NHỎ"""),
    ("bai", "A1", "Từ list điểm: in số người đạt (từ 5 trở lên), điểm trung bình (làm tròn 2 chữ số), điểm cao nhất. Không dùng max()", 1,
     """diem = [6.5, 8, 4, 9.5, 7, 3.5]
so_dat = 0
cao_nhat = diem[0]
for d in diem:
    if d >= 5:
        so_dat += 1
    if d > cao_nhat:
        cao_nhat = d
print("Số người đạt:", so_dat)
print(f"Điểm trung bình: {sum(diem) / len(diem):.2f}")
print("Điểm cao nhất:", cao_nhat)"""),
    ("bai", "A2", "Đếm số lần xuất hiện của mỗi từ trong câu bằng dict. Gợi ý: cau.lower().split() cho list các từ viết thường", 1,
     """cau = "Khách mua laptop thì mua thêm chuột vì chuột rẻ mà laptop thì đắt"
dem = {}
for tu in cau.lower().split():
    dem[tu] = dem.get(tu, 0) + 1
print(dem)"""),
    ("bai", "A3", "Dùng for + .items() tạo list can_nhap gồm các sản phẩm tồn kho dưới 10", 8,
     """ton_kho = {
    "Laptop": 12,
    "Chuột": 4,
    "Tai nghe": 25,
    "Sạc dự phòng": 7,
    "Đồng hồ": 9,
    "Ốp lưng": 40,
}
can_nhap = []
for sp, sl in ton_kho.items():
    if sl < 10:
        can_nhap.append(sp)
print("Cần nhập thêm:", can_nhap)"""),
    # ---------------------------------------------------------------- PHẦN B
    (M, """---
## PHẦN B — BÀI TỔNG HỢP: BÁO CÁO TUẦN SMARTTECH BẰNG LIST OF DICTIONARY

Ở lab trên lớp, mỗi đơn là một **tuple**, phải nhớ vị trí: `don[4]` là thành tiền. Bài này mỗi đơn là một **dict**, gọi theo **tên**: `don["don_gia"]`. Cả tuần bán hàng là một **list các dict**:

```python
don_hang = [
    {"ma_don": "ORD101", "ngay": "2026-12-01", "nganh": "Laptop", ...},   # dòng 1
    {"ma_don": "ORD102", "ngay": "2026-12-01", "nganh": "Phụ kiện", ...}, # dòng 2
]
```

Hãy nhìn nó như **một bảng Excel**: mỗi dict là **một dòng**, mỗi khóa là **tên một cột**.

| Cột | Ý nghĩa |
|---|---|
| `ma_don` | mã đơn |
| `ngay` | ngày bán |
| `nganh` | ngành hàng |
| `kenh` | `Online` hoặc `Cửa hàng` |
| `nhom_khach` | `Cá nhân`, `VIP`, `Doanh nghiệp` |
| `so_luong` | số lượng |
| `don_gia` | đơn giá, nghìn đồng |
| `giam_gia` | tỷ lệ giảm giá, ví dụ `0.05` là 5%. **Có đơn bị trống (`None`)** do nhân viên quên nhập |

**Chạy ô dữ liệu trước**, rồi làm B1 → B5 **theo thứ tự** (câu sau dùng kết quả câu trước)."""),
    ("doc", "Dữ liệu", "tuần 01–05/12/2026, chạy ô này trước", 0, """don_hang = [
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
print("Ngành của đơn đầu tiên:", don_hang[0]["nganh"])"""),

    (M, """### B1. Xem nhanh bảng
In: số dòng (số đơn), **list tên các cột** (gợi ý: `list(don_hang[0].keys())`), rồi in **3 đơn đầu tiên**, mỗi đơn một dòng theo mẫu `ORD101 | 2026-12-01 | Laptop | 25990`."""),
    ("bai", "B1", "số dòng, tên các cột, 3 đơn đầu", 0, """print("Số dòng:", len(don_hang))
print("Các cột:", list(don_hang[0].keys()))
for don in don_hang[:3]:
    print(f'{don["ma_don"]} | {don["ngay"]} | {don["nganh"]} | {don["don_gia"]}')"""),

    (M, """### B2. Lấy một cột
Tạo list `cot_nganh` chứa ngành hàng của 15 đơn (theo đúng thứ tự). Dùng `set` để biết **có bao nhiêu ngành khác nhau**, in ra các ngành đó đã sắp xếp bằng `sorted(...)`. *Lưu ý: Python xếp theo mã ký tự, nên chữ có dấu như `Đ` đứng sau `T`.*"""),
    ("bai", "B2", "lấy cột nganh, đếm và in các ngành khác nhau", 0, """cot_nganh = []
for don in don_hang:
    cot_nganh.append(don["nganh"])
print("Cột ngành:", cot_nganh)

cac_nganh = set(cot_nganh)
print("Số ngành khác nhau:", len(cac_nganh))
print("Các ngành:", sorted(cac_nganh))"""),

    (M, """### B3. Xử lý ô trống
Một số đơn có `giam_gia` là `None` (trống). Hãy:
1. Đếm số đơn bị trống và in list mã các đơn đó.
2. Quy ước đơn trống là **không giảm giá**: gán `giam_gia` của các đơn đó **bằng 0** ngay trong dict (`don["giam_gia"] = 0`).
3. Kiểm tra lại: đếm số đơn còn trống, phải ra 0.

Gợi ý: kiểm tra trống bằng `if don["giam_gia"] is None:`. Phải làm câu này trước B4, nếu không B4 sẽ báo lỗi khi nhân với `None`."""),
    ("bai", "B3", "đếm ô trống ở cột giam_gia, điền 0, kiểm tra lại", 0, """ma_trong = []
for don in don_hang:
    if don["giam_gia"] is None:
        ma_trong.append(don["ma_don"])
print("Số đơn trống giảm giá:", len(ma_trong), ma_trong)

for don in don_hang:
    if don["giam_gia"] is None:
        don["giam_gia"] = 0

con_trong = 0
for don in don_hang:
    if don["giam_gia"] is None:
        con_trong += 1
print("Sau khi điền, còn trống:", con_trong)"""),

    (M, """### B4. Thêm cột mới
Thêm vào **mỗi** dict khóa mới `thanh_tien`:

$$\\text{thanh\\_tien} = \\text{so\\_luong} \\times \\text{don\\_gia} \\times (1 - \\text{giam\\_gia})$$

làm tròn 1 chữ số (`round(..., 1)`). In mã đơn và thành tiền của từng đơn, rồi in **tổng doanh thu cả tuần**. In số có dấu phẩy ngăn hàng nghìn như kết quả dự kiến: `f"{so:,.1f}"`."""),
    ("bai", "B4", "thêm khóa thanh_tien vào mỗi đơn, in từng đơn và tổng doanh thu", 0, """tong = 0
for don in don_hang:
    don["thanh_tien"] = round(don["so_luong"] * don["don_gia"] * (1 - don["giam_gia"]), 1)
    tong += don["thanh_tien"]
    print(f'{don["ma_don"]}: {don["thanh_tien"]:,.1f}')
print(f"Tổng doanh thu tuần: {tong:,.1f} nghìn đồng")"""),

    (M, """### B5. Lọc dòng
Lọc ra các đơn **bán Online** **và** có **thành tiền từ 20,000 trở lên**, lưu vào list `don_online_lon` (mỗi phần tử vẫn là **nguyên dict** của đơn đó). In số đơn lọc được, rồi in mỗi đơn một dòng: mã, ngành, nhóm khách, thành tiền."""),
    ("bai", "B5", "lọc đơn Online có thành tiền từ 20,000 trở lên", 0, """don_online_lon = []
for don in don_hang:
    if don["kenh"] == "Online" and don["thanh_tien"] >= 20000:
        don_online_lon.append(don)

print("Số đơn:", len(don_online_lon))
for don in don_online_lon:
    print(f'{don["ma_don"]} | {don["nganh"]} | {don["nhom_khach"]} | {don["thanh_tien"]:,.1f}')"""),

    (M, """---
**Trước khi nộp:** Restart → Run All, kiểm tra không ô nào báo lỗi, tên file đúng mẫu `B3_BTVN_<TênHọcViên>.ipynb`."""),
]


def main():
    ns, gv, hv = {}, [], []
    so = 0
    for c in O:
        if c[0] == M:
            for ds in (gv, hv):
                ds.append({"cell_type": "markdown", "metadata": {}, "source": nguon(c[1])})
            continue
        loai, ten, mo_ta, giu, code = c[:5]
        du_kien = c[5] if len(c) > 5 else None
        dau_hv = c[6] if len(c) > 6 else None      # dòng HV nhận thay cho `giu` dòng đầu của lời giải
        so += 1
        ra = chay(code, ns)
        nhan = f"# ▶ {ten}"
        gv.append({"cell_type": "code", "execution_count": so, "metadata": {},
                   "outputs": [{"name": "stdout", "output_type": "stream", "text": nguon(ra.rstrip("\n") + "\n")}] if ra else [],
                   "source": nguon(f"{nhan}: {mo_ta}\n{code}")})
        if loai == "doc":
            s = f"{nhan}: {mo_ta}\n{code}"
        else:
            kq = "\n".join("# " + x for x in (du_kien or ra.rstrip("\n")).split("\n"))
            dau = [dau_hv] if dau_hv else code.split("\n")[:giu]
            s = "\n".join([nhan, f"# TODO học viên làm bài: {mo_ta}", *dau, "", "", "", "# Kết quả dự kiến để so sánh:", kq])
        hv.append({"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": nguon(s)})
    meta = {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
            "language_info": {"name": "python"}}
    for duong, cells in ((GV, gv), (HV, hv)):
        duong.write_text(json.dumps({"cells": cells, "metadata": meta, "nbformat": 4, "nbformat_minor": 5},
                                    ensure_ascii=False, indent=1), encoding="utf-8")
        print("Đã ghi", duong, len(cells), "ô")


if __name__ == "__main__":
    main()
