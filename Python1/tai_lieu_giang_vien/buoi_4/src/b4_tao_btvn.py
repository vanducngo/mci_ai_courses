"""Sinh BTVN Buổi 4: MỘT bài tổng hợp khoảng 1 tiếng (theo dõi công nợ, chữa 15 phút trên lớp), học viên phải comment từng dòng và từng khối code.

Chạy:  python b4_tao_btvn.py   (từ bất kỳ đâu). Sửa ở đây rồi chạy lại, không sửa tay notebook.
  HV: tai_lieu_hoc_vien/buoi_4/B4_BTVN_TenHocVien.ipynb     GV: tai_lieu_giang_vien/buoi_4/b4_btvn_giangvien.ipynb
Mỗi ô code: (tên, cho_san_dau, loi_giai, cho_san_cuoi, viec_can_lam). loi_giai rỗng = ô cho sẵn, HV chỉ chạy. ChiGV = ô chỉ có ở bản GV.
"""
import json
from pathlib import Path

from b4_tao_notebook import chay, nguon

GOC = Path(__file__).resolve().parents[3]          # Python1/
GV = GOC / "tai_lieu_giang_vien/buoi_4/b4_btvn_giangvien.ipynb"
HV = GOC / "tai_lieu_hoc_vien/buoi_4/B4_BTVN_TenHocVien.ipynb"

class ChiGV(str):
    """Ô markdown chỉ có trong bản giảng viên."""


GV_MO_DAU = ChiGV("""## Dành cho giảng viên: gợi ý chữa bài trong 15 phút

| Phút | Phần | Nên chữa gì |
|---|---|---|
| 0–4 | Bước 1 | Thứ tự các nhánh `if`; mốc 30 và 60 ngày; giảm VIP đặt sau khi đã có tiền phí |
| 4–9 | Bước 2 | Chiếu code của một học viên. `continue` bỏ qua KH06 và KH11; biến tổng tạo trước vòng lặp |
| 9–13 | Bước 3 | `.get(nv, 0)` để cộng dồn theo nhóm; vì sao số tiền đứng đầu tuple |
| 13–15 | Bước 4 | Chạy tay `so_thang_tra(21_000_000)`: 21 → 11 → 1 → −9 triệu, tức 3 tháng |

**Lỗi hay gặp**
- Dùng `print` trong hàm thay cho `return`: lấy còn nợ cộng phí sẽ báo `TypeError` vì phí là `None`.
- Tính phí trên `so_no` thay vì số còn nợ: tổng phí ra lớn hơn dự kiến.
- Quên `continue`: Tiệm sách Trang và Xưởng in Nhanh vẫn hiện trong báo cáo với số phải thu bằng 0.
- Đặt `tong_phai_thu = 0` bên trong vòng lặp: tổng chỉ bằng số của khách cuối cùng.
- Viết `ngay_tre < 30` thay vì `<= 30`: KH04 bị tính 3%.
- Bước 3 chạy qua `cong_no` thay vì `can_thu`: báo `KeyError: 'phai_thu'` ở khách đã trả đủ.""")

O = [
    """# BUỔI 4 — BÀI TẬP VỀ NHÀ: THEO DÕI CÔNG NỢ KHÁCH HÀNG

> **Khóa:** Python LV1 — MCI Academy · **Thời gian:** khoảng 1 tiếng · **Nộp:** trước Buổi 5, chữa bài đầu giờ Buổi 5

**Tình huống:** Bạn làm kế toán ở một công ty bán thiết bị văn phòng. Cuối tháng, sổ công nợ có 15 khách. Sếp cần bạn trả lời 4 câu hỏi:
1. Mỗi khách còn phải trả bao nhiêu, gồm cả phí trễ hạn? Tổng cộng thu về bao nhiêu?
2. Mỗi nhân viên kinh doanh đang phụ trách bao nhiêu tiền cần thu?
3. Hôm nay phải gọi cho những khách nào, gọi ai trước?
4. Nếu các khách đó xin trả góp thì mất mấy tháng mới trả xong?

**Yêu cầu khi viết code:**
1. Có **hàm** dùng `return`, có vòng lặp **`for`** chạy qua **list of dict**.
2. **Comment từng khối code**: một dòng `# KHỐI ...` đặt phía trên, nói cả đoạn đó làm việc gì.
3. **Comment từng dòng code** bạn viết: đặt cuối dòng, nói dòng đó làm gì. Viết bằng lời của bạn.

**Mẫu comment** (ví dụ khác, để bạn xem cách viết):

```python
# KHỐI 1: tính tổng tiền của các đơn trong ngày
tong = 0                      # tổng ban đầu bằng 0
for tien in [120, 80, 300]:   # lấy lần lượt từng đơn
    tong += tien              # cộng tiền đơn này vào tổng
print(tong)                   # in tổng ra màn hình
```

**Cách nộp:** đổi tên file thành `B4_BTVN_<TênHọcViên>.ipynb`, viết liền không dấu (ví dụ `B4_BTVN_NguyenVanAn.ipynb`). Trước khi nộp bấm **Restart → Run All**, không ô nào báo lỗi.""",
    GV_MO_DAU,
    ("Thông tin học viên: ghi họ tên vào giữa hai dấu nháy", 'ten_hoc_vien = ""\nprint("Bài làm của:", ten_hoc_vien)', "", "", ""),

    """---
## Dữ liệu: chạy ô này trước
Mỗi khách là một dict:

| Khóa | Ý nghĩa |
|---|---|
| `ma`, `ten` | mã khách, tên khách |
| `nhom` | `"VIP"` hoặc `"Thường"` |
| `nhan_vien` | nhân viên kinh doanh phụ trách khách này |
| `so_no` | tổng tiền mua chịu (đồng) |
| `da_tra` | số tiền khách đã trả (đồng) |
| `ngay_tre` | số ngày trễ hạn, 0 là chưa đến hạn |""",
    ("Sổ công nợ cuối tháng (cho sẵn, không cần comment)", '''cong_no = [
    {"ma": "KH01", "ten": "Văn phòng An Phú", "nhom": "VIP", "nhan_vien": "Lan", "so_no": 42_000_000, "da_tra": 12_000_000, "ngay_tre": 0},
    {"ma": "KH02", "ten": "Trường Hoa Sen", "nhom": "VIP", "nhan_vien": "Minh", "so_no": 68_000_000, "da_tra": 20_000_000, "ngay_tre": 35},
    {"ma": "KH03", "ten": "Cafe Góc Phố", "nhom": "Thường", "nhan_vien": "Hùng", "so_no": 9_500_000, "da_tra": 1_500_000, "ngay_tre": 75},
    {"ma": "KH04", "ten": "Nha khoa Mỉm Cười", "nhom": "Thường", "nhan_vien": "Lan", "so_no": 15_000_000, "da_tra": 0, "ngay_tre": 30},
    {"ma": "KH05", "ten": "Nội thất Mộc Việt", "nhom": "Thường", "nhan_vien": "Minh", "so_no": 36_000_000, "da_tra": 6_000_000, "ngay_tre": 60},
    {"ma": "KH06", "ten": "Tiệm sách Trang", "nhom": "Thường", "nhan_vien": "Hùng", "so_no": 7_200_000, "da_tra": 7_200_000, "ngay_tre": 0},
    {"ma": "KH07", "ten": "Khách sạn Biển Xanh", "nhom": "VIP", "nhan_vien": "Lan", "so_no": 95_000_000, "da_tra": 35_000_000, "ngay_tre": 65},
    {"ma": "KH08", "ten": "Phòng gym Khỏe", "nhom": "Thường", "nhan_vien": "Hùng", "so_no": 22_000_000, "da_tra": 10_000_000, "ngay_tre": 15},
    {"ma": "KH09", "ten": "Luật sư Tâm Đức", "nhom": "VIP", "nhan_vien": "Minh", "so_no": 18_000_000, "da_tra": 8_000_000, "ngay_tre": 20},
    {"ma": "KH10", "ten": "Siêu thị Mini Hạnh", "nhom": "Thường", "nhan_vien": "Lan", "so_no": 27_500_000, "da_tra": 7_500_000, "ngay_tre": 48},
    {"ma": "KH11", "ten": "Xưởng in Nhanh", "nhom": "Thường", "nhan_vien": "Minh", "so_no": 13_000_000, "da_tra": 13_000_000, "ngay_tre": 25},
    {"ma": "KH12", "ten": "Trung tâm Anh ngữ Sao", "nhom": "VIP", "nhan_vien": "Hùng", "so_no": 50_000_000, "da_tra": 25_000_000, "ngay_tre": 0},
    {"ma": "KH13", "ten": "Quán cơm Cô Ba", "nhom": "Thường", "nhan_vien": "Hùng", "so_no": 4_600_000, "da_tra": 600_000, "ngay_tre": 5},
    {"ma": "KH14", "ten": "Vận tải Đại Lộc", "nhom": "Thường", "nhan_vien": "Lan", "so_no": 58_000_000, "da_tra": 18_000_000, "ngay_tre": 92},
    {"ma": "KH15", "ten": "Studio Ảnh Nắng", "nhom": "Thường", "nhan_vien": "Minh", "so_no": 11_000_000, "da_tra": 5_000_000, "ngay_tre": 31},
]
print("Số khách trong sổ:", len(cong_no))''', "", "", ""),

    """---
## Bước 1. Viết 2 hàm theo quy định của công ty (khoảng 15 phút)

| Số ngày trễ | Phí trễ hạn | Mức nhắc nợ |
|---|---|---|
| 0 ngày | không phí | `"chưa đến hạn"` |
| từ 1 đến 30 ngày | 1% số còn nợ | `"nhắn tin"` |
| từ 31 đến 60 ngày | 3% số còn nợ | `"gọi điện"` |
| trên 60 ngày | 5% số còn nợ | `"khẩn cấp"` |

**Khách VIP được giảm một nửa tiền phí.**

- Hàm `tinh_phi(con_no, ngay_tre, nhom)` **trả về** số tiền phí.
- Hàm `xep_muc(ngay_tre)` **trả về** mức nhắc nợ.

Gợi ý: 1% của số còn nợ là `con_no * 1 / 100`. Tìm phần trăm phí trước, tính tiền phí, rồi mới xét khách VIP.""",
    ("Bước 1: hai hàm theo quy định của công ty", "", '''# KHỐI 1: hàm nhận số còn nợ, số ngày trễ, nhóm khách và trả về tiền phí
def tinh_phi(con_no, ngay_tre, nhom):       # đặt tên hàm, nhận 3 tham số
    if ngay_tre == 0:                       # khách chưa đến hạn
        phan_tram = 0                       # không tính phí
    elif ngay_tre <= 30:                    # trễ từ 1 đến 30 ngày
        phan_tram = 1                       # phí 1%
    elif ngay_tre <= 60:                    # trễ từ 31 đến 60 ngày
        phan_tram = 3                       # phí 3%
    else:                                   # còn lại là trễ trên 60 ngày
        phan_tram = 5                       # phí 5%
    phi = con_no * phan_tram / 100          # đổi phần trăm ra số tiền
    if nhom == "VIP":                       # khách thuộc nhóm VIP
        phi = phi / 2                       # giảm một nửa phí
    return phi                              # đưa tiền phí ra ngoài hàm

# KHỐI 2: hàm nhận số ngày trễ và trả về mức nhắc nợ
def xep_muc(ngay_tre):                      # đặt tên hàm, nhận 1 tham số
    if ngay_tre == 0:                       # chưa đến hạn trả
        return "chưa đến hạn"               # trả về chữ và ra khỏi hàm
    if ngay_tre <= 30:                      # trễ từ 1 đến 30 ngày
        return "nhắn tin"                   # mức nhẹ
    if ngay_tre <= 60:                      # trễ từ 31 đến 60 ngày
        return "gọi điện"                   # mức vừa
    return "khẩn cấp"                       # còn lại là trễ trên 60 ngày''', '''# Kiểm tra hàm (cho sẵn, không cần comment)
print(f"{tinh_phi(1_000_000, 0, 'Thường'):,.0f}", xep_muc(0))
print(f"{tinh_phi(1_000_000, 30, 'Thường'):,.0f}", xep_muc(30))
print(f"{tinh_phi(1_000_000, 60, 'Thường'):,.0f}", xep_muc(60))
print(f"{tinh_phi(1_000_000, 61, 'Thường'):,.0f}", xep_muc(61))
print(f"{tinh_phi(1_000_000, 61, 'VIP'):,.0f}")''', "viết hàm tinh_phi và hàm xep_muc, comment từng khối và từng dòng"),

    """---
## Bước 2. Lập báo cáo công nợ (khoảng 20 phút)
Dùng **một vòng `for`** chạy qua `cong_no`. Với mỗi khách:
1. Tính số còn nợ = `so_no` − `da_tra`.
2. Khách **đã trả đủ** (còn nợ bằng 0): bỏ qua, chuyển sang khách tiếp theo bằng `continue`.
3. Gọi hàm `tinh_phi` lấy tiền phí, tính số phải thu = còn nợ + phí.
4. Lưu vào chính dict của khách 2 khóa mới: `"phai_thu"` và `"muc"` (gọi hàm `xep_muc`).
5. Thêm khách vào list `can_thu`, cộng dồn tổng phí và tổng phải thu.
6. In một dòng: mã, tên, phí, số phải thu, mức nhắc nợ.

Hết vòng lặp, in số khách còn phải thu, tổng phí và tổng phải thu.

Gợi ý: in số có dấu phẩy, không lẻ: `f"{so:,.0f}"`. Biến tổng và list `can_thu` phải tạo **trước** vòng lặp.""",
    ("Bước 2: báo cáo công nợ", "", '''# KHỐI 3: chuẩn bị chỗ chứa kết quả trước khi lặp
can_thu = []                                             # list rỗng, chờ thêm khách còn nợ
tong_phi = 0                                             # tổng phí ban đầu bằng 0
tong_phai_thu = 0                                        # tổng phải thu ban đầu bằng 0

# KHỐI 4: xử lý lần lượt từng khách
for khach in cong_no:                                    # mỗi vòng lấy ra một khách (một dict)
    con_no = khach["so_no"] - khach["da_tra"]            # số tiền khách còn nợ
    if con_no == 0:                                      # khách đã trả đủ
        continue                                         # bỏ qua, sang khách tiếp theo
    phi = tinh_phi(con_no, khach["ngay_tre"], khach["nhom"])   # gọi hàm lấy tiền phí
    khach["phai_thu"] = con_no + phi                     # khóa mới: còn nợ cộng phí
    khach["muc"] = xep_muc(khach["ngay_tre"])            # khóa mới: mức nhắc nợ
    can_thu.append(khach)                                # thêm khách vào danh sách cần thu
    tong_phi += phi                                      # cộng dồn tiền phí
    tong_phai_thu += khach["phai_thu"]                   # cộng dồn số phải thu
    print(f"{khach['ma']} {khach['ten']}: phí {phi:,.0f}, phải thu {khach['phai_thu']:,.0f}, {khach['muc']}")   # in một dòng cho khách này

# KHỐI 5: in kết quả chung cho sếp
print("Số khách còn phải thu:", len(can_thu))            # đếm số khách trong danh sách
print(f"Tổng phí: {tong_phi:,.0f} đồng")                 # in tổng phí
print(f"Tổng phải thu: {tong_phai_thu:,.0f} đồng")       # in tổng phải thu''', "",
     "lập báo cáo công nợ, comment từng khối và từng dòng"),

    """---
## Bước 3. Chia việc cho nhân viên (khoảng 15 phút)
Chạy qua list `can_thu` vừa tạo ở Bước 2:
1. Tính **tổng phải thu theo từng nhân viên** vào dict `theo_nhan_vien`, rồi in ra mỗi nhân viên một dòng.
2. Lập list `can_goi` gồm các khách trễ **trên 30 ngày**. Mỗi phần tử là một tuple `(phai_thu, ten, nhan_vien)`.
3. Xếp `can_goi` theo số phải thu **từ cao xuống thấp**, rồi in danh sách gọi điện.

Gợi ý: cộng dồn theo nhóm bằng `d[khoa] = d.get(khoa, 0) + so`; xếp giảm dần bằng `sorted(..., reverse=True)`.""",
    ("Bước 3: chia việc cho nhân viên", "", '''# KHỐI 6: cộng dồn số phải thu theo nhân viên và lọc khách cần gọi
theo_nhan_vien = {}                                      # dict rỗng: tên nhân viên → tổng tiền
can_goi = []                                             # list rỗng, chờ thêm khách cần gọi
for khach in can_thu:                                    # lấy lần lượt từng khách còn nợ
    nv = khach["nhan_vien"]                              # nhân viên phụ trách khách này
    theo_nhan_vien[nv] = theo_nhan_vien.get(nv, 0) + khach["phai_thu"]   # tiền đã có (chưa có thì 0) cộng thêm khách này
    if khach["ngay_tre"] > 30:                           # khách trễ trên 30 ngày
        can_goi.append((khach["phai_thu"], khach["ten"], nv))   # thêm một tuple, số tiền đứng đầu để xếp hạng

# KHỐI 7: in tổng phải thu của từng nhân viên
for nv, tien in theo_nhan_vien.items():                  # lấy từng cặp nhân viên và số tiền
    print(f"{nv}: {tien:,.0f} đồng")                     # in một dòng cho nhân viên này

# KHỐI 8: xếp hạng rồi in danh sách gọi điện
can_goi = sorted(can_goi, reverse=True)                  # xếp số phải thu từ cao xuống thấp
print("Danh sách gọi điện hôm nay:")                     # in tiêu đề
for tien, ten, nv in can_goi:                            # tách tuple thành 3 biến
    print(f"- {ten}: {tien:,.0f} đồng, {nv} gọi")        # in tên khách, số tiền, người gọi''', "",
     "tổng phải thu theo nhân viên và danh sách gọi điện, comment từng khối và từng dòng"),

    """---
## Bước 4. Phương án trả góp (khoảng 10 phút)
Khách trong danh sách gọi điện có thể xin trả góp **10 triệu mỗi tháng** (không tính thêm phí). Tháng cuối còn bao nhiêu trả bấy nhiêu.

1. Viết hàm `so_thang_tra(so_tien, moi_thang=10_000_000)`: dùng `while` trừ dần từng tháng, **trả về** số tháng để trả hết.
2. Dùng `for` chạy qua `can_goi`, gọi hàm cho từng khách và in số tháng.""",
    ("Bước 4: phương án trả góp", "", '''# KHỐI 9: hàm đếm số tháng để trả hết một khoản tiền
def so_thang_tra(so_tien, moi_thang=10_000_000):   # mỗi tháng mặc định trả 10 triệu
    thang = 0                                      # chưa trả tháng nào
    while so_tien > 0:                             # còn nợ thì còn trả
        so_tien -= moi_thang                       # trừ số tiền trả tháng này
        thang += 1                                 # đếm thêm một tháng
    return thang                                   # đưa số tháng ra ngoài hàm

# KHỐI 10: in phương án trả góp cho từng khách trong danh sách gọi
for tien, ten, nv in can_goi:                      # tách tuple thành 3 biến
    print(f"{ten}: {so_thang_tra(tien)} tháng")    # gọi hàm rồi in số tháng''', '''# Kiểm tra hàm (cho sẵn, không cần comment)
print(so_thang_tra(20_000_000), so_thang_tra(21_000_000), so_thang_tra(20_000_000, 5_000_000))''',
     "viết hàm so_thang_tra và in phương án trả góp, comment từng khối và từng dòng"),

    """---
**Tự kiểm tra trước khi nộp**
- [ ] Kết quả giống kết quả dự kiến ở cuối mỗi ô.
- [ ] Cả 3 hàm dùng `return`, không phải `print`.
- [ ] Mỗi khối code có một comment phía trên, mỗi dòng code bạn viết có comment.
- [ ] Đã ghi họ tên, đã đổi tên file, đã Restart → Run All.""",
]


def main():
    ns, gv, hv, so = {}, [], [], 0
    for c in O:
        if isinstance(c, str):
            for ds in ((gv,) if isinstance(c, ChiGV) else (gv, hv)):
                ds.append({"cell_type": "markdown", "metadata": {}, "source": nguon(c)})
            continue
        ten, dau, giai, cuoi, viec = c
        so += 1
        if so == 1:
            dau_gv = dau.replace('""', '"Bài giải mẫu"', 1)
        else:
            dau_gv = dau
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
