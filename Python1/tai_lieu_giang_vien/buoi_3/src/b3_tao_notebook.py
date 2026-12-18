"""Sinh notebook Buổi 3 (bản giảng viên có output, bản học viên có TODO) khớp slide b3_slide_v3.html.

Chạy:  python b3_tao_notebook.py   (từ bất kỳ đâu)
Mỗi ô code có dòng đầu "# ▶ cell N · slide M". Sửa nội dung ở danh sách O bên dưới rồi chạy lại.
Loại ô:  theo = làm theo GV (HV giữ các dòng dữ liệu đầu, số dòng = giu)
         bai  = bài tự làm (HV giữ dữ liệu + kết quả dự kiến)
         sua  = sửa lỗi (HV nhận code sai trong `loi`)
         doc  = đọc thêm, HV nhận nguyên code
"""
import contextlib
import io
import json
from pathlib import Path

GOC = Path(__file__).resolve().parents[3]          # Python1/
GV = GOC / "tai_lieu_giang_vien/buoi_3/b3_thuchanh_trenlop_giangvien.ipynb"
HV = GOC / "tai_lieu_hoc_vien/buoi_3/b3_thuchanh_trenlop.ipynb"

M = "md"
O = [
    (M, """# BUỔI 3 — THỰC HÀNH TRÊN LỚP: LIST · TUPLE · SET · DICT · VÒNG LẶP

> **Họ tên:** ……………… · **Khóa:** Python LV1 — MCI Academy

### Từ xử lý 1 đơn hàng → xử lý cả trăm đơn bằng vài dòng

**Hôm nay bạn sẽ làm gì?**
1. 4 cách chứa nhiều giá trị: `list`, `tuple`, `set`, `dict`.
2. Vòng lặp `for`: cộng dồn, lọc, đếm theo nhóm.
3. Vòng lặp `while`, `break`, `continue`.
4. 🧪 Lab: báo cáo ca bán hàng từ 12 đơn SmartTech.

**Cách làm:**
- Dòng đầu mỗi ô ghi `# ▶ cell N · slide M`: slide M trên màn hình giảng viên đang nói về ô này.
- Ô có `# TODO Học viên đánh theo` → gõ theo giảng viên.
- Ô có `# TODO học viên làm bài` → tự làm, rồi so với **kết quả dự kiến**.
- Vòng lặp chạy mãi không dừng: bấm nút **Interrupt** phía trên notebook."""),

    (M, """---
## KHỞI ĐỘNG: ÔN CÂU LỆNH `if` (slide 3–4)

**Bài toán: xét duyệt vay ngân hàng.** Cho 2 biến `tuoi` (số tuổi) và `thu_nhap` (triệu đồng/tháng). In ra kết quả theo quy tắc:

1. **Dưới 18 tuổi** → in `Dưới 18 tuổi: không được vay` (không cần xét thu nhập).
2. **Từ 18 tuổi trở lên** → xét thu nhập:

| Thu nhập mỗi tháng | In ra |
|---|---|
| từ 50 triệu trở lên | `Duyệt vay 1 tỷ` |
| từ 30 đến dưới 50 triệu | `Duyệt vay 500 triệu` |
| từ 20 đến dưới 30 triệu | `Duyệt vay 200 triệu` |
| dưới 20 triệu | `Không duyệt vay` |

**Gợi ý:** `if` nằm trong `if`. Xét thu nhập từ mức **cao xuống thấp**.

**Thử 3 hồ sơ:** A (25 tuổi, 35 triệu), B (16 tuổi, 60 triệu), C (40 tuổi, 15 triệu)."""),
    ("bai", 1, "3–4", "Khởi động (7 phút): xét duyệt vay ngân hàng theo tuổi và thu nhập (đề ở ô phía trên)", 2, """tuoi = 25
thu_nhap = 35        # triệu đồng/tháng
if tuoi >= 18:
    if thu_nhap >= 50:
        print("Duyệt vay 1 tỷ")
    elif thu_nhap >= 30:
        print("Duyệt vay 500 triệu")
    elif thu_nhap >= 20:
        print("Duyệt vay 200 triệu")
    else:
        print("Không duyệt vay")
else:
    print("Dưới 18 tuổi: không được vay")""",
     "Duyệt vay 500 triệu\n(Đổi tuoi = 16, thu_nhap = 60 → Dưới 18 tuổi: không được vay)\n(Đổi tuoi = 40, thu_nhap = 15 → Không duyệt vay)"),

    (M, """---
## PHẦN 1: CẤU TRÚC DỮ LIỆU CÓ SẴN (slide 5–15)

| | `list` | `tuple` | `set` | `dict` |
|---|---|---|---|---|
| Viết bằng | `[a, b]` | `(a, b)` | `{a, b}` | `{khóa: giá_trị}` |
| Sửa được | ✅ | ❌ | ✅ | ✅ |
| Cho trùng | ✅ | ✅ | ❌ | khóa không trùng |
| Lấy theo | vị trí | vị trí | (không có) | khóa |
| Dùng khi | danh sách thay đổi | dữ liệu cố định | lọc trùng | tra cứu |

### 1.1 `list` — dãy ngăn có đánh số (slide 8–10)"""),
    ("theo", 2, "8", "Vị trí đếm từ 0; -1 là cuối; cắt [đầu : cuối] không lấy vị trí cuối", 1, """doanh_thu = [150, 200, 180, 250, 220]
print(len(doanh_thu))
print(doanh_thu[0])
print(doanh_thu[-1])
print(doanh_thu[1:3])
print(doanh_thu[:3])"""),
    ("theo", 3, "9", "Thêm, chèn, sửa, xóa, lấy ra", 1, """gio_hang = ["Laptop", "Chuột", "Tai nghe"]
gio_hang.append("Balo")           # thêm vào cuối
gio_hang.insert(1, "Bàn phím")    # chèn vào vị trí 1
gio_hang[0] = "Macbook"           # sửa
gio_hang.remove("Chuột")          # xóa theo giá trị
mon_cuoi = gio_hang.pop()         # lấy ra phần tử cuối
print(gio_hang, "| vừa lấy:", mon_cuoi)"""),
    ("theo", 4, "10", "Hàm có sẵn trên list số (dùng cho bài 1)", 1, """doanh_thu = [150, 200, 180, 250, 220]
print(sum(doanh_thu), len(doanh_thu))
print(max(doanh_thu), min(doanh_thu))
print(sum(doanh_thu) / len(doanh_thu))
print(200 in doanh_thu)"""),
    ("bai", 5, "10", "Bài 1 (4 phút): in doanh thu tháng 2; thêm doanh thu tháng 4 là 250; sửa tháng 1 thành 160; in list mới, tổng và trung bình", 1, """doanh_thu = [150, 200, 180]
print("Tháng 2:", doanh_thu[1])
doanh_thu.append(250)
doanh_thu[0] = 160
print(doanh_thu)
print("Tổng:", sum(doanh_thu))
print("Trung bình:", sum(doanh_thu) / len(doanh_thu))"""),
    ("bai", 6, "10", "Bài 2 (6 phút): hàng đợi xử lý đơn. Thêm \"ORD105\"; chèn \"ORD-VIP\" lên đầu hàng; lấy đơn đầu tiên ra xử lý bằng pop(0) và in; xóa đơn bị hủy \"ORD102\"; in hàng đợi và số đơn còn lại", 1, """hang_doi = ["ORD101", "ORD102", "ORD103", "ORD104"]
hang_doi.append("ORD105")
hang_doi.insert(0, "ORD-VIP")
dang_xu_ly = hang_doi.pop(0)
print("Đang xử lý:", dang_xu_ly)
hang_doi.remove("ORD102")
print(hang_doi)
print("Còn lại:", len(hang_doi))"""),

    (M, "### 1.2 `tuple` và `set` (slide 11–13)"),
    ("theo", 7, "11", "tuple: không sửa được. Gán nhiều biến một lúc (unpacking)", 1, """san_pham = ("SP01", "Laptop", 31506)
print(san_pham[1])
ma, ten, gia = san_pham
print(ma, ten, gia)
# ❌ Bỏ dấu # để xem lỗi TypeError:
# san_pham[2] = 30000"""),
    ("theo", 8, "12", "set: tự bỏ trùng; & phần chung, - phần riêng, | gộp", 2, """khach_t11 = {"An", "Bình", "Cúc", "An", "Bình"}
khach_t12 = {"Bình", "Dũng", "Cúc", "Hà"}
print(len(khach_t11))
khach_t11.add("Giang")
print("Giang" in khach_t11)
print(sorted(khach_t11 & khach_t12))   # mua cả 2 tháng
print(sorted(khach_t12 - khach_t11))   # khách mới tháng 12
print(len(khach_t11 | khach_t12))      # tổng khách khác nhau"""),
    ("bai", 9, "13", "Bài 3 (5 phút): từ danh sách mã khách của các đơn: tổng số đơn, số khách khác nhau (dùng set), danh sách mã khách không trùng đã sắp xếp", 1, """ma_khach = ["KH03", "KH01", "KH03", "KH02", "KH01", "KH03", "KH05"]
khach_duy_nhat = set(ma_khach)
print("Số đơn:", len(ma_khach))
print("Số khách:", len(khach_duy_nhat))
print(sorted(khach_duy_nhat))"""),

    (M, "### 1.3 `dict` — tra cứu theo khóa (slide 14–15)"),
    ("theo", 10, "14", "dict: lấy, sửa, thêm, xóa theo khóa", 6, """nhan_vien = {
    "ma": "NV01",
    "ten": "Lê Văn Bảo",
    "phong": "Marketing",
    "luong": 10_000_000,
}
print(nhan_vien["phong"])
nhan_vien["luong"] = 12_000_000     # sửa
nhan_vien["email"] = "bao@mci.vn"   # thêm
del nhan_vien["ma"]                 # xóa
print(nhan_vien.get("sdt", "chưa có"))
# print(nhan_vien["sdt"])           # ❌ KeyError"""),
    ("bai", 11, "15", "Bài 4 (5 phút): hồ sơ nhân sự. In phòng ban; tăng lương thêm 2 triệu; thêm khóa \"thuong\" = 1,500,000; in thu nhập tháng (lương + thưởng)", 1, """nv = {"ho_ten": "Trần Thu Hà", "phong_ban": "Kế toán", "luong": 11_000_000}
print(nv["phong_ban"])
nv["luong"] += 2_000_000
nv["thuong"] = 1_500_000
print(f"Thu nhập tháng: {nv['luong'] + nv['thuong']:,}")"""),
    ("bai", 12, "15", "Bài 5 (6 phút): bảng giá là dict, giỏ hàng là list. Thêm \"Balo\" giá 450 vào bảng giá; tính tiền 3 món trong giỏ (lấy giá từ bảng giá); in tổng", 2, """bang_gia = {"Laptop": 31506, "Chuột": 250, "Tai nghe": 450}
gio = ["Laptop", "Chuột", "Balo"]
bang_gia["Balo"] = 450
tong = bang_gia[gio[0]] + bang_gia[gio[1]] + bang_gia[gio[2]]
print(f"Tổng giỏ hàng: {tong:,} nghìn đồng")"""),

    (M, """---
## PHẦN 2: VÒNG LẶP `for` (slide 16–24)

```python
for bien in tap_hop:
    viec_lam_voi_bien
```
Mỗi vòng, `bien` nhận **một** phần tử, lần lượt đến hết. Ba mẫu dùng nhiều nhất: **cộng dồn**, **lọc**, **đếm theo nhóm**."""),
    ("theo", 13, "17", "for: mỗi vòng, biến mon nhận một phần tử", 1, """gio_hang = ["Laptop", "Chuột", "Tai nghe", "Balo"]
for mon in gio_hang:
    print(mon)
print("Hết giỏ hàng")"""),
    ("theo", 14, "18", "Mẫu 1 \"cộng dồn\": chuẩn bị tong = 0 TRƯỚC vòng lặp", 1, """don = [120, 450, 80, 250, 600]
tong = 0
for gia_tri in don:
    tong += gia_tri
    print("cộng", gia_tri, "-> tổng", tong)
print("Tổng cuối:", tong)"""),
    ("theo", 15, "19", "Mẫu 2 \"lọc\": for + if, gom kết quả vào list mới", 1, """don = [120, 450, 80, 250, 600]
don_lon = []
for gia_tri in don:
    if gia_tri >= 300:
        don_lon.append(gia_tri)
print(don_lon)
print("Số đơn lớn:", len(don_lon))"""),
    ("theo", 16, "20", "Mẫu 3 \"đếm theo nhóm\": chưa có khóa thì tạo = 1, có rồi thì cộng 1", 1, """kenh_don = ["Online", "Cửa hàng", "Online", "Online"]
dem = {}
for kenh in kenh_don:
    if kenh in dem:
        dem[kenh] += 1
    else:
        dem[kenh] = 1
print(dem)"""),
    ("theo", 17, "21", "Duyệt dict bằng .items(): mỗi vòng lấy một cặp (khóa, giá trị)", 1, """ton_kho = {"Laptop": 12, "Tablet": 0, "Đồng hồ": 3}
for san_pham, so_luong in ton_kho.items():
    if so_luong == 0:
        print(san_pham, "-> HẾT HÀNG")
    elif so_luong < 5:
        print(san_pham, "-> sắp hết")
    else:
        print(san_pham, "-> ổn")"""),
    ("sua", 18, "22", "Sửa lỗi (3 phút): code chạy được nhưng tổng ra SAI. Tìm và sửa", 0, """don = [100, 200, 300]
tong = 0
for gia_tri in don:
    tong += gia_tri
print("Tổng:", tong)""", None, """don = [100, 200, 300]
for gia_tri in don:
    tong = 0
    tong += gia_tri
print("Tổng:", tong)"""),
    ("theo", 19, "23", "range: dãy số, dừng TRƯỚC số cuối. sorted: list mới đã xếp, list gốc giữ nguyên", 0, """for thang in range(1, 4):
    print("Đang xuất báo cáo tháng", thang)
print(list(range(1, 6)))
diem = [75, 90, 60, 85, 95]
print(sorted(diem, reverse=True))
print(diem)"""),
    ("doc", 20, "23", "🔎 Đọc thêm, không bắt buộc: enumerate (số thứ tự), zip (ghép 2 list), pass (giữ chỗ). Chạy thử để biết", 0, """nhan_vien = ["Hương", "Bách", "Linh"]
doanh_so = [150, 220, 180]
for stt, ten in enumerate(nhan_vien, start=1):   # stt chạy 1, 2, 3
    print(stt, ten)
for ten, ds in zip(nhan_vien, doanh_so):          # ghép từng cặp
    print(ten, ds)
for ds in doanh_so:
    if ds < 200:
        pass                                      # chưa làm gì, viết sau
    else:
        print("Vượt chỉ tiêu:", ds)"""),
    ("bai", 21, "24", "Bài 6 (6 phút): duyệt 5 đơn buổi sáng: cộng dồn vào tong_tien; đơn từ 300,000 in \"Đơn lớn: ... - cần đóng gói kỹ\"; cuối cùng in tổng doanh thu", 1, """danh_sach_don = [120000, 450000, 80000, 250000, 600000]
tong_tien = 0
for don in danh_sach_don:
    tong_tien += don
    if don >= 300000:
        print(f"Đơn lớn: {don:,} - cần đóng gói kỹ")
print(f"Tổng doanh thu ca sáng: {tong_tien:,}")"""),
    ("bai", 22, "24", "Bài 7 (6 phút): KHÔNG dùng max() và min(), dùng for + if để tìm ngày bán cao nhất và thấp nhất", 1, """doanh_thu_ngay = [320, 510, 275, 640, 198, 455]
cao_nhat = doanh_thu_ngay[0]
thap_nhat = doanh_thu_ngay[0]
for dt in doanh_thu_ngay:
    if dt > cao_nhat:
        cao_nhat = dt
    if dt < thap_nhat:
        thap_nhat = dt
print("Cao nhất:", cao_nhat)
print("Thấp nhất:", thap_nhat)"""),
    ("bai", 23, "24", "Bài 8 (7 phút): đếm số đơn theo kênh bằng dict (kênh gõ lộn xộn, nhớ làm sạch bằng strip, lower). Kết quả lưu vào dem", 1, """kenh_don = ["Online", "online ", "Cửa hàng", "ONLINE", "cửa hàng", "Online"]
dem = {}
for kenh in kenh_don:
    k = kenh.strip().lower()
    if k in dem:
        dem[k] += 1
    else:
        dem[k] = 1
print(dem)"""),
    ("bai", 24, "24", "Bài 9 (4 phút): in bảng cửu chương 7 (từ 7 x 1 đến 7 x 10) dùng for + range", 0, """for i in range(1, 11):
    print(f"7 x {i} = {7 * i}")"""),

    (M, """---
## PHẦN 3: VÒNG LẶP `while` (slide 25–29)

```python
while dieu_kien:
    viec_lam      # phải có dòng làm điều kiện dần thành sai
```
- Biết trước số lần lặp (duyệt hết một list) → `for`. Lặp **đến khi** đạt điều kiện → `while`.
- `break`: thoát vòng lặp ngay · `continue`: bỏ qua, sang vòng tiếp.

⚠️ Quên cập nhật biến trong điều kiện → lặp vô hạn → bấm **Interrupt**."""),
    ("theo", 25, "26", "Mỗi tháng để dành 3 triệu, bao lâu đủ 20 triệu?", 0, """muc_tieu = 20
moi_thang = 3
da_co = 0
so_thang = 0
while da_co < muc_tieu:
    da_co += moi_thang
    so_thang += 1
print(f"Sau {so_thang} tháng có {da_co} triệu")"""),
    ("theo", 26, "28", "break và continue", 1, """don = [120, -1, 300, 0, 500]
for gia_tri in don:
    if gia_tri == -1:
        continue          # đơn lỗi: bỏ qua
    if gia_tri == 0:
        print("Gặp 0: kết thúc ca")
        break             # thoát hẳn
    print("Xử lý đơn", gia_tri)"""),
    ("bai", 27, "29", "Bài 10 (6 phút): ngân sách quảng cáo 25 triệu, mỗi ngày tiêu 3 triệu, không đủ 1 ngày thì dừng. Chạy được mấy ngày, dư bao nhiêu?", 2, """ngan_sach = 25_000_000
chi_phi_ngay = 3_000_000
so_ngay = 0
while ngan_sach >= chi_phi_ngay:
    ngan_sach -= chi_phi_ngay
    so_ngay += 1
print("Chạy được:", so_ngay, "ngày")
print(f"Còn dư: {ngan_sach:,} VNĐ")"""),
    ("bai", 28, "29", "Bài 11 (7 phút): gửi 100 triệu, lãi 6%/năm (cộng vào gốc). Sau bao nhiêu năm thì được ít nhất 150 triệu? In số dư từng năm, làm tròn 1 chữ số", 2, """so_du = 100
nam = 0
while so_du < 150:
    so_du = so_du * 1.06
    nam += 1
    print(f"Năm {nam}: {so_du:.1f} triệu")
print("Cần", nam, "năm")"""),

    (M, """---
## 🧪 LAB TỔNG HỢP — BÁO CÁO CA BÁN HÀNG SMARTTECH (slide 30–33)
12 đơn đầu tiên trong `smarttech_sales.csv`. Mỗi đơn là một `tuple`: `(mã đơn, ngành hàng, kênh, nhóm khách, thành tiền nghìn đồng)`. Chạy ô dữ liệu trước.

**L1.** Tổng doanh thu và giá trị đơn trung bình.
**L2.** Doanh thu theo **kênh** (dict).
**L3.** Số đơn theo **ngành hàng** (dict).
**L4.** Danh sách mã đơn từ 20,000 nghìn trở lên.
**L5.** Đơn lớn nhất: mã gì, ngành gì, bao nhiêu (không dùng `max()`).
**L6 ⭐** Xếp hạng ngành hàng theo doanh thu, từ cao xuống thấp.

Gợi ý: `for ma, nganh, kenh, nhom, tien in don_hang:` tách mỗi đơn thành 5 biến. Gom theo nhóm: `d[khoa] = d.get(khoa, 0) + gia_tri`."""),
    ("doc", 29, "30", "Dữ liệu lab: chạy ô này trước", 0, """don_hang = [
    ("ORD00001", "Laptop", "Online", "Cá nhân", 31506.0),
    ("ORD00002", "Đồng hồ", "Cửa hàng", "VIP", 6830.5),
    ("ORD00003", "Phụ kiện", "Online", "Doanh nghiệp", 1887.0),
    ("ORD00004", "Phụ kiện", "Online", "VIP", 2264.8),
    ("ORD00005", "Điện thoại", "Online", "Cá nhân", 9307.2),
    ("ORD00006", "Điện thoại", "Online", "Doanh nghiệp", 86620.0),
    ("ORD00007", "Điện thoại", "Online", "Cá nhân", 20610.0),
    ("ORD00008", "Tablet", "Online", "Cá nhân", 12500.0),
    ("ORD00009", "Phụ kiện", "Online", "VIP", 820.2),
    ("ORD00010", "Phụ kiện", "Cửa hàng", "Cá nhân", 716.4),
    ("ORD00011", "Điện thoại", "Online", "VIP", 18365.4),
    ("ORD00012", "Đồng hồ", "Cửa hàng", "Cá nhân", 1927.8),
]
print("Số đơn:", len(don_hang))"""),
    ("bai", 30, "31", "L1: tổng doanh thu và giá trị đơn trung bình (làm tròn 1 chữ số)", 0, """tong = 0
for ma, nganh, kenh, nhom, tien in don_hang:
    tong += tien
print(f"Tổng: {tong:,.1f}")
print(f"Trung bình: {tong / len(don_hang):,.1f}")"""),
    ("bai", 31, "31", "L2: doanh thu theo kênh, lưu vào dict dt_kenh", 0, """dt_kenh = {}
for ma, nganh, kenh, nhom, tien in don_hang:
    dt_kenh[kenh] = dt_kenh.get(kenh, 0) + tien
for kenh, tien in dt_kenh.items():
    print(f"{kenh}: {tien:,.1f}")"""),
    ("bai", 32, "32", "L3: số đơn theo ngành hàng, lưu vào dict so_don", 0, """so_don = {}
for ma, nganh, kenh, nhom, tien in don_hang:
    so_don[nganh] = so_don.get(nganh, 0) + 1
print(so_don)"""),
    ("bai", 33, "32", "L4: list mã các đơn từ 20,000 trở lên", 0, """don_lon = []
for ma, nganh, kenh, nhom, tien in don_hang:
    if tien >= 20000:
        don_lon.append(ma)
print(don_lon)"""),
    ("bai", 34, "33", "L5: tìm đơn lớn nhất (không dùng max)", 0, """lon_nhat = don_hang[0]
for don in don_hang:
    if don[4] > lon_nhat[4]:
        lon_nhat = don
print(f"{lon_nhat[0]} - {lon_nhat[1]} - {lon_nhat[4]:,.1f}")"""),
    ("bai", 35, "33", "L6 ⭐: xếp hạng ngành hàng theo doanh thu. Gợi ý: dict doanh thu → list các (doanh_thu, ngành) → sorted(..., reverse=True) → for in kèm số hạng", 0, """dt_nganh = {}
for ma, nganh, kenh, nhom, tien in don_hang:
    dt_nganh[nganh] = dt_nganh.get(nganh, 0) + tien

bang = []
for nganh, tien in dt_nganh.items():
    bang.append((tien, nganh))

hang = 0
for tien, nganh in sorted(bang, reverse=True):
    hang += 1
    print(f"{hang}. {nganh}: {tien:,.1f}")"""),

    (M, """### ✍️ Insight gửi sếp
*Viết 2 câu từ số liệu L1–L6 (kênh nào mạnh, ngành nào dẫn đầu):*
> ...

---
## 📝 TỔNG KẾT (slide 34)
| Việc | Cú pháp mẫu |
|---|---|
| List | `ds.append(x)` · `ds[0]` · `ds[-1]` · `ds[1:3]` · `len/sum(ds)` |
| Set | `set(ds)` để bỏ trùng |
| Dict | `d["khóa"]` · `d.get("khóa", 0)` · `d.items()` |
| Lặp | `for x in ds:` · `while dieu_kien:` · `break` · `continue` |
| 3 mẫu for | cộng dồn · lọc · đếm theo nhóm |

**3 điều nhớ nhất:**
1. Vị trí đếm từ **0**.
2. Biến cộng dồn đặt **trước** vòng lặp.
3. `while` phải có dòng làm điều kiện thành sai.

## 🏠 Bài tập về nhà (slide 35) — file `b3_btvn_ho_ten.ipynb`, nộp trước buổi 4
1. Cho `diem = [6.5, 8, 4, 9.5, 7, 3.5]`: in số người đạt (từ 5), điểm trung bình, điểm cao nhất, không dùng `max()`.
2. Cho một câu bất kỳ, đếm số lần xuất hiện của mỗi từ bằng dict (gợi ý: `cau.split()`).
3. Cho dict `ton_kho` (ít nhất 5 sản phẩm): dùng `for` + `.items()` tạo list sản phẩm cần nhập thêm (tồn < 10).
4. Dùng `while` tính: khoản vay 50 triệu, mỗi tháng trả 4 triệu, lãi 1%/tháng trên dư nợ. Bao nhiêu tháng thì trả hết?"""),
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
    ns, gv, hv = {}, [], []
    for c in O:
        if c[0] == M:
            for ds in (gv, hv):
                ds.append({"cell_type": "markdown", "metadata": {}, "source": nguon(c[1])})
            continue
        loai, so, slide, mo_ta, giu, code = c[:6]
        du_kien = c[6] if len(c) > 6 else None
        loi = c[7] if len(c) > 7 else None
        ra = chay(code, ns)
        nhan = f"# ▶ cell {so} · slide {slide}"
        dau = {"theo": f"# {mo_ta}", "doc": f"# {mo_ta}", "bai": f"# {mo_ta}", "sua": f"# {mo_ta}"}[loai]
        gv.append({"cell_type": "code", "execution_count": so, "metadata": {},
                   "outputs": [{"name": "stdout", "output_type": "stream", "text": nguon(ra.rstrip("\n") + "\n")}] if ra else [],
                   "source": nguon(f"{nhan}\n{dau}\n{code}")})
        dong = code.split("\n")
        kq = "\n".join("# " + x for x in (du_kien or ra.rstrip("\n")).split("\n"))
        if loai == "theo":
            s = "\n".join([nhan, dau, *dong[:giu], "# TODO Học viên đánh theo", ""])
        elif loai == "doc":
            s = "\n".join([nhan, dau, code])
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
