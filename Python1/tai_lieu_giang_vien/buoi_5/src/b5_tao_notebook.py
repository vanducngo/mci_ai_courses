"""Sinh notebook Buổi 5 (bản giảng viên có output, bản học viên có TODO). Soạn mới 22/12/2026.

Buổi 5 = 2h30, mở đầu Pandas theo slide MCI python1_buoi_5.pdf: Series · DataFrame, đọc file ·
lấy cột, dòng, lọc · xóa cột/dòng/trùng, ô trống · apply (def trước, lambda sau), to_csv · lab.
Dữ liệu: sales_data_raw.csv (100 đơn, có ô trống, dòng trùng, tên viết lẫn hoa/thường, cột rác), đặt cạnh notebook.

Chạy:  python b5_tao_notebook.py   (cần pandas + openpyxl). Sửa danh sách O rồi chạy lại, không sửa tay notebook.
Thứ tự: b5_tao_notebook.py → b5_tao_slide.py → b5_tao_notebook.py (để nhãn ô có số slide).
Mỗi ô code có dòng đầu "# ▶ cell N · slide M" (M lấy từ b5_cell_slide.json do b5_tao_slide.py ghi).
Loại ô:  theo = làm theo GV (HV giữ `giu` dòng đầu)
         bai  = bài tự làm (HV giữ `giu` dòng đầu + kết quả dự kiến)
         sua  = sửa lỗi (HV nhận code sai trong `loi`, GV có code đúng)
         loi  = thử lỗi: HV nhận nguyên code, chạy để đọc thông báo lỗi
         doc  = HV nhận nguyên code
Bộ ô code: (loai, mo_ta, giu, code[, loi])
Dòng cuối của ô là biểu thức (vd. df.head()) thì hiện kết quả như Jupyter (bảng HTML + chữ).
"""
import ast
import contextlib
import io
import json
import os
import traceback
from pathlib import Path

GOC = Path(__file__).resolve().parents[3]          # Python1/
THU_MUC = GOC / "tai_lieu_giang_vien/buoi_5"
GV = THU_MUC / "b5_thuchanh_trenlop_giangvien.ipynb"
HV = GOC / "tai_lieu_hoc_vien/buoi_5/b5_thuchanh_trenlop.ipynb"
BAN_DO = Path(__file__).parent / "b5_cell_slide.json"
FILE_TAM = ["sales_data_clean.csv", "don_vip_lon.csv"]   # file notebook ghi ra khi chạy, xóa sau khi sinh

M = "md"
O = [
    (M, """# BUỔI 5 — THỰC HÀNH TRÊN LỚP: LÀM QUEN PANDAS

> **Họ tên:** ……………… · **Khóa:** Python LV1 — MCI Academy

### Đọc · xem · lọc · làm sạch · xuất file dữ liệu bán hàng

**Lộ trình 2 giờ 30 phút**

| Phần | Nội dung | Thời gian |
|---|---|---|
| Mở đầu | Pandas là gì, sinh ra để làm gì | 5 phút |
| 1 | Series: một cột dữ liệu có nhãn | 20 phút |
| 2 | DataFrame: tạo bảng, đọc file CSV | 25 phút |
| 3 | Lấy cột, lấy dòng, lọc dữ liệu | 30 phút |
| | ☕ Nghỉ giải lao | 10 phút |
| 4 | Làm sạch: xóa cột, xóa trùng, xử lý ô trống | 25 phút |
| 5 | `apply()` và xuất file `to_csv()` | 20 phút |
| Lab | 🧪 Báo cáo nhanh cho giám đốc | 15 phút |

**Chuẩn bị:** file `sales_data_raw.csv` nằm **cùng thư mục** với notebook này. Máy chưa có pandas thì mở Terminal gõ `python -m pip install pandas openpyxl`.

**Cách làm:**
- Ô có `# TODO Học viên đánh theo` → gõ theo giảng viên.
- Ô có `# TODO học viên làm bài` → tự làm, rồi so với **kết quả dự kiến**.
- Ô **❌ Thử lỗi** → chạy để đọc thông báo lỗi, đọc dòng cuối cùng trước.
- Chạy các ô **theo thứ tự từ trên xuống**: ô sau dùng bảng mà ô trước đã sửa."""),

    # ------------------------------------------------------------ MỞ ĐẦU
    (M, """---
## MỞ ĐẦU: PANDAS LÀ GÌ, SINH RA ĐỂ LÀM GÌ? (5 phút)
- **pandas** là thư viện Python để xử lý **dữ liệu dạng bảng**: hàng và cột, giống một sheet Excel nhưng điều khiển bằng code.
- Tên lấy từ *panel data* (dữ liệu bảng trong kinh tế lượng). Wes McKinney viết pandas từ năm 2008 khi làm ở một quỹ đầu tư, vì cần phân tích dữ liệu tài chính nhanh hơn Excel; năm 2009 mở mã nguồn miễn phí. Nay là công cụ quen thuộc nhất của Data Analyst dùng Python.
- **Vì sao cần pandas?**

| | Excel | list of dict + `for` (Buổi 3–4) | pandas |
|---|---|---|---|
| Số dòng | tối đa 1.048.576 dòng, nặng dần | không giới hạn | hàng triệu dòng vẫn nhanh |
| Một việc (lọc, tính tổng…) | bấm chuột, làm lại bằng tay | viết một vòng lặp | **một dòng lệnh** |
| Làm lại tháng sau | làm lại từ đầu | chạy lại code | chạy lại code |
| Đọc file | xlsx, csv | phải tự viết | `read_csv`, `read_excel`, cả database |

- **Quy trình làm việc với pandas** (Buổi 5 → 7): đọc file → xem bảng → lấy, lọc → làm sạch → tính, gom nhóm → xuất kết quả."""),

    # ------------------------------------------------------------ PHẦN 1: SERIES
    (M, """---
## PHẦN 1: SERIES — MỘT CỘT DỮ LIỆU CÓ NHÃN (20 phút)
- `pandas` là thư viện xử lý dữ liệu dạng bảng. Quy ước nhập: `import pandas as pd`.
- **Series** = một cột giá trị, mỗi giá trị có một **nhãn** (index). Không đặt nhãn thì pandas tự đánh số 0, 1, 2…
- Phép tính trên Series chạy cho **cả cột cùng lúc**, không cần vòng `for`."""),
    ("theo", "Nhập thư viện pandas, đặt tên tắt là pd", 0,
     """import pandas as pd
print(pd.__version__)"""),
    ("theo", "Tạo Series từ list: pandas tự đánh nhãn 0, 1, 2…", 0,
     """doanh_thu = pd.Series([15, 20, 12, 30, 25])
doanh_thu"""),
    ("theo", "Series có nhãn là thứ trong tuần (đơn vị: triệu đồng)", 0,
     """doanh_thu = pd.Series([15, 20, 12, 30, 25],
                      index=["T2", "T3", "T4", "T5", "T6"],
                      name="doanh_thu")
doanh_thu"""),
    ("theo", "Tra cứu theo nhãn, tính nhanh tổng, trung bình, cao nhất", 0,
     """print("Thứ 5:", doanh_thu["T5"])
print("Tổng tuần:", doanh_thu.sum())
print("Trung bình:", doanh_thu.mean())
print("Cao nhất:", doanh_thu.max(), "vào", doanh_thu.idxmax())"""),
    ("theo", "Tính cho cả cột cùng lúc, không cần for", 0,
     """muc_tieu = doanh_thu * 1.1     # tuần sau: mỗi ngày tăng 10%
print(muc_tieu)
vuot = doanh_thu > 18          # ngày nào vượt 18 triệu?
print(vuot)"""),
    ("bai", "Bài 1 (4 phút): in tồn kho của 'Cáp sạc', tổng tồn kho, mặt hàng tồn nhiều nhất, và mặt hàng nào tồn dưới 10 (True/False)", 2,
     """ton_kho = pd.Series([120, 45, 0, 300, 8],
                    index=["Chuột", "Bàn phím", "Tai nghe", "Cáp sạc", "Màn hình"])
print("Cáp sạc:", ton_kho["Cáp sạc"])
print("Tổng tồn:", ton_kho.sum())
print("Tồn nhiều nhất:", ton_kho.idxmax())
print(ton_kho < 10)"""),

    # ------------------------------------------------------------ PHẦN 2: DATAFRAME
    (M, """---
## PHẦN 2: DATAFRAME — BẢNG DỮ LIỆU (25 phút)
- **DataFrame** = nhiều Series đứng cạnh nhau, dùng chung cột nhãn bên trái. Mỗi cột là một Series.
- Tạo bảng từ **dict of list** (mỗi khóa là một cột) hoặc từ **list of dict** (mỗi dict là một dòng, giống Buổi 3–4).
- Dữ liệu thật thường đọc từ file: `pd.read_csv("tên_file.csv")`."""),
    ("theo", "Tạo DataFrame từ dict: mỗi khóa thành một cột", 0,
     """bang = pd.DataFrame({
    "san_pham": ["Laptop", "Chuột", "Màn hình"],
    "gia": [25_000_000, 350_000, 5_500_000],
    "so_luong": [2, 10, 3],
})
bang"""),
    ("theo", "Tạo DataFrame từ list of dict (kiểu dữ liệu Buổi 3–4): mỗi dict thành một dòng", 0,
     """don_hang = [
    {"ma": "DH01", "san_pham": "Laptop", "gia": 25_000_000, "so_luong": 2},
    {"ma": "DH02", "san_pham": "Chuột", "gia": 350_000, "so_luong": 10},
    {"ma": "DH03", "san_pham": "Màn hình", "gia": 5_500_000, "so_luong": 3},
    {"ma": "DH04", "san_pham": "Tai nghe", "gia": 1_200_000, "so_luong": 5},
]
df_don = pd.DataFrame(don_hang)
df_don"""),
    ("theo", "Mỗi cột là một Series. Tạo cột mới bằng phép tính giữa hai cột", 0,
     """print(type(df_don["gia"]))
df_don["thanh_tien"] = df_don["gia"] * df_don["so_luong"]
print(f"Tổng doanh thu: {df_don['thanh_tien'].sum():,}")
df_don"""),
    ("theo", "Đọc file CSV bán hàng, xem 5 dòng đầu", 0,
     """df = pd.read_csv("sales_data_raw.csv")
df.head()"""),
    ("theo", "Khám nhanh bảng: kích thước, rồi info() cho tên cột, kiểu dữ liệu và số ô có dữ liệu", 0,
     """print(df.shape)
df.info()"""),
    ("loi", "❌ Thử lỗi: gõ sai tên file. Đọc dòng cuối của thông báo lỗi", 0,
     """df_sai = pd.read_csv("sales_data.csv")"""),
    ("doc", "🔎 Đọc thêm: đọc file Excel (cần cài một lần: python -m pip install openpyxl)", 0,
     """df_excel = pd.read_excel("sales_data_raw.xlsx")
print(df_excel.shape)"""),
    ("bai", "Bài 2 (3 phút): in số đơn hàng của bảng df (dùng len), rồi xem 3 dòng cuối (dùng tail)", 0,
     """print("Số đơn:", len(df))
df.tail(3)"""),

    # ------------------------------------------------------------ PHẦN 3: LẤY, LỌC
    (M, """---
## PHẦN 3: LẤY CỘT, LẤY DÒNG, LỌC DỮ LIỆU ⭐ (30 phút)
| Muốn | Viết | Ra |
|---|---|---|
| 1 cột | `df["cot"]` | Series |
| nhiều cột | `df[["cot1", "cot2"]]` (hai lớp ngoặc vuông) | DataFrame |
| dòng theo nhãn | `df.loc[nhãn]`, `df.loc[0:2, ["cot1", "cot2"]]` | dòng 0 **đến hết** 2 |
| lọc | `df[df["cot"] > 10]` | các dòng thỏa điều kiện |

Nhiều điều kiện: `&` (và), `|` (hoặc), **mỗi điều kiện bọc trong ngoặc tròn**."""),
    ("theo", "Lấy 1 cột: ra một Series", 0,
     """san_pham = df["Ten_San_Pham"]
print(type(san_pham))
san_pham.head(3)"""),
    ("theo", "Lấy nhiều cột: đưa vào một list tên cột, ra một DataFrame", 0,
     """gon = df[["Ma_Don_Hang", "Ten_San_Pham", "Don_Gia"]]
gon.head(3)"""),
    ("loi", "❌ Thử lỗi: gõ sai hoa/thường tên cột", 0,
     """df["ten_san_pham"]"""),
    ("theo", "Lấy dòng theo nhãn bằng loc: lấy cả dòng, hoặc một khúc dòng × cột. loc[0:2] lấy CẢ nhãn 2; iloc[0:2] theo vị trí, bỏ vị trí 2 như cắt list", 0,
     """print(df.loc[0])
print(len(df.loc[0:2]), "dòng với loc[0:2] ·", len(df.iloc[0:2]), "dòng với iloc[0:2]")
df.loc[0:2, ["Ma_Don_Hang", "Ten_Nhan_Vien", "Don_Gia"]]"""),
    ("theo", "Lọc 1 điều kiện: điều kiện tạo ra cột True/False, bảng chỉ giữ dòng True", 0,
     """dieu_kien = df["Don_Gia"] > 20_000_000
print(dieu_kien.head())
don_dat = df[dieu_kien]
print("Số đơn giá trên 20 triệu:", len(don_dat))
don_dat[["Ma_Don_Hang", "Ten_San_Pham", "Don_Gia"]].head()"""),
    ("theo", "Lọc nhiều điều kiện: & là VÀ, | là HOẶC, mỗi điều kiện trong ngoặc tròn", 0,
     """vip_online = df[(df["Loai_Khach_Hang"] == "VIP") & (df["Kenh_Ban_Hang"] == "Online")]
print("VIP mua Online:", len(vip_online))
dai_ly_showroom = df[(df["Kenh_Ban_Hang"] == "Đại lý") | (df["Kenh_Ban_Hang"] == "Showroom")]
print("Đại lý hoặc Showroom:", len(dai_ly_showroom))"""),
    ("sua", "❌ Sửa lỗi: chạy thử để xem lỗi, rồi sửa cho đúng (đếm đơn khách Doanh nghiệp mua Online)", 0,
     """dn_online = df[(df["Loai_Khach_Hang"] == "Doanh nghiệp") & (df["Kenh_Ban_Hang"] == "Online")]
print("Doanh nghiệp mua Online:", len(dn_online))""",
     """dn_online = df[(df["Loai_Khach_Hang"] == "Doanh nghiệp") and (df["Kenh_Ban_Hang"] == "Online")]
print("Doanh nghiệp mua Online:", len(dn_online))"""),
    ("bai", "Bài 3 (6 phút): (a) bảng các đơn 'iPhone 15 Pro' bán ở 'Showroom', in số đơn rồi hiện 3 cột Ma_Don_Hang, Ten_Nhan_Vien, So_Luong; (b) đếm đơn có So_Luong từ 7 trở lên HOẶC chiết khấu 20%", 0,
     """iphone_sr = df[(df["Ten_San_Pham"] == "iPhone 15 Pro") & (df["Kenh_Ban_Hang"] == "Showroom")]
nhieu_hoac_giam = df[(df["So_Luong"] >= 7) | (df["Chiet_Khau_Phan_Tram"] == 20)]
print("Số đơn iPhone ở Showroom:", len(iphone_sr))
print("Số lượng từ 7 hoặc giảm 20%:", len(nhieu_hoac_giam))
iphone_sr[["Ma_Don_Hang", "Ten_Nhan_Vien", "So_Luong"]]"""),

    # ------------------------------------------------------------ PHẦN 4: LÀM SẠCH
    (M, """---
## ☕ NGHỈ GIẢI LAO 10 PHÚT

---
## PHẦN 4: LÀM SẠCH — XÓA CỘT, XÓA TRÙNG, XỬ LÝ Ô TRỐNG ⭐ (25 phút)
- Ô trống trong pandas hiện là `NaN`. Đếm ô trống từng cột: `df.isna().sum()`.
- `drop`, `drop_duplicates`, `dropna`, `fillna` **không sửa bảng cũ**: chúng trả về một bảng mới. Muốn giữ kết quả phải **gán lại**: `df = df.drop(...)`.
- Giống hàm ở Buổi 4: kết quả ra qua `return`, muốn đổi biến thì phải gán lại."""),
    ("theo", "Khám bệnh bảng: mỗi cột có bao nhiêu ô trống, có bao nhiêu dòng trùng 100%", 0,
     """print(df.isna().sum())
print("Dòng trùng 100%:", df.duplicated().sum())"""),
    ("theo", "drop trả về bảng mới: quên gán lại thì bảng df không đổi", 0,
     """df.drop(columns="Cot_Rac_Can_Xoa")
print("Chưa gán lại:", df.shape)
df = df.drop(columns="Cot_Rac_Can_Xoa")
print("Đã gán lại:", df.shape)
print("Thử bỏ 2 dòng đầu:", df.drop(index=[0, 1]).shape)"""),
    ("theo", "Xóa dòng trùng 100%, rồi xóa dòng trùng mã đơn (subset)", 0,
     """df = df.drop_duplicates()
print("Sau khi xóa trùng 100%:", df.shape)
print("Mã đơn còn trùng:", df.duplicated(subset="Ma_Don_Hang").sum())
df = df.drop_duplicates(subset="Ma_Don_Hang")
print("Sau khi xóa trùng mã đơn:", df.shape)"""),
    ("theo", "dropna: xóa đơn không có tên nhân viên (không biết tính doanh số cho ai)", 0,
     """df = df.dropna(subset=["Ten_Nhan_Vien"])
print(df.shape)"""),
    ("theo", "fillna: điền ô trống bằng giá trị hợp lý cho từng cột", 0,
     """df["Chiet_Khau_Phan_Tram"] = df["Chiet_Khau_Phan_Tram"].fillna(0)
df["Phong_Ban"] = df["Phong_Ban"].fillna("Chưa rõ")
df["So_Luong"] = df["So_Luong"].fillna(1)
print("Còn ô trống:", df.isna().sum().sum())"""),
    ("theo", "Soát số liệu vô lý: lọc bỏ đơn có số lượng âm hoặc bằng 0 (lọc xong nhớ gán lại)", 0,
     """print("Số lượng nhỏ nhất:", df["So_Luong"].min())
print("Đơn không hợp lệ:", list(df[df["So_Luong"] <= 0]["Ma_Don_Hang"]))
df = df[df["So_Luong"] > 0]
print(df.shape)"""),

    # ------------------------------------------------------------ PHẦN 5: APPLY, TO_CSV
    (M, """---
## PHẦN 5: `apply()` VÀ XUẤT FILE `to_csv()` (20 phút)
- `cot.apply(ham)`: đưa **từng ô** của cột vào hàm, gom các giá trị `return` thành cột mới. Hàm viết bằng `def` như Buổi 4.
- `lambda` là cách viết tắt một hàm chỉ có một dòng `return`: `lambda gia: gia / 1_000_000` giống `def doi(gia): return gia / 1_000_000`.
- Xuất file: `df.to_csv("ten.csv", index=False)` (`index=False` để không ghi cột số thứ tự thừa)."""),
    ("theo", "apply với hàm def: chuẩn hóa tên nhân viên (bỏ khoảng trắng thừa, viết hoa chữ đầu)", 0,
     """def chuan_hoa_ten(ten):
    return ten.strip().title()

print("Trước:", df["Ten_Nhan_Vien"].nunique(), "tên khác nhau")
df["Ten_Nhan_Vien"] = df["Ten_Nhan_Vien"].apply(chuan_hoa_ten)
print("Sau:", df["Ten_Nhan_Vien"].nunique(), "tên khác nhau")
df["Ten_Nhan_Vien"].value_counts()"""),
    ("theo", "apply với hàm có sẵn (int) và với lambda (hàm viết tắt một dòng)", 0,
     """df["So_Luong"] = df["So_Luong"].apply(int)
df["Gia_Trieu"] = df["Don_Gia"].apply(lambda gia: gia / 1_000_000)
df[["Ten_San_Pham", "So_Luong", "Don_Gia", "Gia_Trieu"]].head(3)"""),
    ("theo", "Tính thành tiền cho cả cột, rồi phân loại đơn bằng hàm def + apply", 0,
     """df["Thanh_Tien"] = df["So_Luong"] * df["Don_Gia"] * (100 - df["Chiet_Khau_Phan_Tram"]) / 100

def loai_don(tien):
    if tien >= 100_000_000:
        return "Lớn"
    elif tien >= 20_000_000:
        return "Vừa"
    return "Nhỏ"

df["Loai_Don"] = df["Thanh_Tien"].apply(loai_don)
df["Loai_Don"].value_counts()"""),
    ("theo", "Xuất bảng sạch ra file CSV, đọc lại để kiểm tra", 0,
     """df.to_csv("sales_data_clean.csv", index=False)
kiem_tra = pd.read_csv("sales_data_clean.csv")
print(kiem_tra.shape)
kiem_tra[["Ma_Don_Hang", "Ten_Nhan_Vien", "Thanh_Tien", "Loai_Don"]].head(3)"""),

    # ------------------------------------------------------------ LAB
    (M, """---
## 🧪 LAB: BÁO CÁO NHANH CHO GIÁM ĐỐC (15 phút)
Dùng bảng `df` đã làm sạch ở Phần 4–5 (có cột `Thanh_Tien`, `Loai_Don`). Giám đốc hỏi 4 câu:"""),
    ("bai", "L1: tổng doanh thu (tổng Thanh_Tien), số đơn, doanh thu trung bình mỗi đơn. In số có dấu phẩy, không lẻ", 0,
     """print(f"Tổng doanh thu: {df['Thanh_Tien'].sum():,.0f}")
print("Số đơn:", len(df))
print(f"Trung bình mỗi đơn: {df['Thanh_Tien'].mean():,.0f}")"""),
    ("bai", "L2: doanh thu từ khách VIP mua Online, và từ khách VIP mua qua Đại lý", 0,
     """vip = df[df["Loai_Khach_Hang"] == "VIP"]
vip_online = vip[vip["Kenh_Ban_Hang"] == "Online"]
vip_dai_ly = vip[vip["Kenh_Ban_Hang"] == "Đại lý"]
print(f"VIP Online: {vip_online['Thanh_Tien'].sum():,.0f}")
print(f"VIP Đại lý: {vip_dai_ly['Thanh_Tien'].sum():,.0f}")"""),
    ("bai", "L3: nhân viên 'Trần Thị Bình' có bao nhiêu đơn, doanh thu bao nhiêu, bao nhiêu đơn loại 'Lớn'", 0,
     """binh = df[df["Ten_Nhan_Vien"] == "Trần Thị Bình"]
print("Số đơn:", len(binh))
print(f"Doanh thu: {binh['Thanh_Tien'].sum():,.0f}")
print("Đơn lớn:", len(binh[binh["Loai_Don"] == "Lớn"]))"""),
    ("bai", "L4 ⭐: xuất các đơn 'Lớn' của khách VIP ra file don_vip_lon.csv, chỉ gồm 4 cột Ma_Don_Hang, Ten_Nhan_Vien, Ten_San_Pham, Thanh_Tien; in số đơn đã xuất", 0,
     """vip_lon = df[(df["Loai_Khach_Hang"] == "VIP") & (df["Loai_Don"] == "Lớn")]
vip_lon = vip_lon[["Ma_Don_Hang", "Ten_Nhan_Vien", "Ten_San_Pham", "Thanh_Tien"]]
vip_lon.to_csv("don_vip_lon.csv", index=False)
print("Đã xuất", len(vip_lon), "đơn")"""),

    (M, """---
## 📝 TỔNG KẾT

| Việc | Lệnh |
|---|---|
| Tạo | `pd.Series(list)`, `pd.DataFrame(dict)`, `pd.DataFrame(list_of_dict)` |
| Đọc, xem | `pd.read_csv` · `head` · `tail` · `shape` · `info` |
| Lấy | `df["cot"]` · `df[["a", "b"]]` · `df.loc[dòng, cột]` |
| Lọc | `df[df["cot"] > x]` · `&` · `|` · ngoặc tròn |
| Làm sạch | `drop` · `drop_duplicates` · `isna().sum()` · `dropna` · `fillna` |
| Biến đổi, xuất | cột × cột · `apply(ham)` · `lambda` · `to_csv(index=False)` |

**3 điều nhớ nhất hôm nay:**
1. Phép tính trên cột chạy cho **cả cột**, không cần `for`.
2. Lọc = điều kiện tạo cột True/False, bảng giữ dòng True. Nhiều điều kiện: `&`, `|` và ngoặc tròn.
3. `drop`, `dropna`, `fillna`… trả về bảng mới: **phải gán lại**.

**Buổi sau:** gom nhóm `groupby`. Câu hỏi "doanh thu từng nhân viên" sẽ chỉ còn một dòng."""),
]


def nguon(s):
    d = s.split("\n")
    return [x + "\n" for x in d[:-1]] + [d[-1]]


def chay(code, ns):
    """Chạy như một ô Jupyter. Trả về list output theo nbformat."""
    import pandas as pd
    pd.set_option("display.width", 160)
    pd.set_option("display.max_columns", 20)
    ra, buf = [], io.StringIO()
    cay = ast.parse(code)
    cuoi = cay.body[-1] if cay.body and isinstance(cay.body[-1], ast.Expr) else None
    if cuoi:
        cay.body = cay.body[:-1]
    try:
        with contextlib.redirect_stdout(buf):
            exec(compile(cay, "<cell>", "exec"), ns)
            gt = eval(compile(ast.Expression(cuoi.value), "<cell>", "eval"), ns) if cuoi else None
    except Exception as loi:
        if buf.getvalue():
            ra.append({"name": "stdout", "output_type": "stream", "text": nguon(buf.getvalue())})
        dong = traceback.format_exception_only(type(loi), loi)[-1].strip()
        ra.append({"output_type": "error", "ename": type(loi).__name__, "evalue": str(loi),
                   "traceback": [dong]})
        return ra
    if buf.getvalue():
        ra.append({"name": "stdout", "output_type": "stream", "text": nguon(buf.getvalue())})
    if gt is not None:
        data = {"text/plain": nguon(repr(gt))}
        if hasattr(gt, "_repr_html_") and gt._repr_html_():
            data["text/html"] = nguon(gt._repr_html_())
        ra.append({"output_type": "execute_result", "execution_count": None, "metadata": {}, "data": data})
    return ra


def chu_ra(outs):
    """Phần chữ của output (để ghi kết quả dự kiến và đưa lên slide)."""
    s = []
    for o in outs:
        if o["output_type"] == "stream":
            s.append("".join(o["text"]).rstrip("\n"))
        elif o["output_type"] == "execute_result":
            s.append("".join(o["data"]["text/plain"]))
        else:
            s.append(o["traceback"][-1])
    return "\n".join(s)


def main():
    slide_cua = json.loads(BAN_DO.read_text(encoding="utf-8")) if BAN_DO.exists() else {}
    ns, gv, hv, so = {}, [], [], 0
    cu = os.getcwd()
    os.chdir(THU_MUC)                       # notebook đọc file dữ liệu cùng thư mục
    try:
        for c in O:
            if c[0] == M:
                for ds in (gv, hv):
                    ds.append({"cell_type": "markdown", "metadata": {}, "source": nguon(c[1])})
                continue
            loai, mo_ta, giu, code = c[:4]
            loi = c[4] if len(c) > 4 else None
            so += 1
            ra_loi = ""
            if loai == "sua":                # bản GV: chạy code sai, có báo lỗi thì ghi vào ghi chú
                ra_sai = chay(loi, dict(ns))
                ra_loi = chu_ra(ra_sai) if any(o["output_type"] == "error" for o in ra_sai) else ""
            outs = chay(code, ns)
            for i, o in enumerate(outs):
                if o["output_type"] == "execute_result":
                    o["execution_count"] = so
            nhan = f"# ▶ cell {so}" + (f" · slide {slide_cua[str(so)]}" if str(so) in slide_cua else "")
            mo_gv = f"# {mo_ta}" + (f"\n# Code sai báo: {ra_loi}" if ra_loi else "")
            gv.append({"cell_type": "code", "execution_count": so, "metadata": {}, "outputs": outs,
                       "source": nguon(f"{nhan}\n{mo_gv}\n{code}")})
            dong = code.split("\n")
            kq = "\n".join("# " + x if x else "#" for x in chu_ra(outs).split("\n"))
            if loai == "theo":
                s = "\n".join([nhan, f"# {mo_ta}", *dong[:giu], "# TODO Học viên đánh theo", ""])
            elif loai in ("doc", "loi"):
                s = "\n".join([nhan, f"# {mo_ta}", code])
            elif loai == "bai":
                s = "\n".join([nhan, f"# TODO học viên làm bài: {mo_ta}", *dong[:giu], "", "", "", "# Kết quả dự kiến để so sánh:", kq])
            else:
                s = "\n".join([nhan, f"# TODO học viên làm bài: {mo_ta}", loi, "", "# Kết quả dự kiến sau khi sửa:", kq])
            hv.append({"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": nguon(s)})
    finally:
        for f in FILE_TAM:
            (THU_MUC / f).unlink(missing_ok=True)
        os.chdir(cu)
    meta = {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
            "language_info": {"name": "python"}}
    for duong, cells in ((GV, gv), (HV, hv)):
        duong.write_text(json.dumps({"cells": cells, "metadata": meta, "nbformat": 4, "nbformat_minor": 5},
                                    ensure_ascii=False, indent=1), encoding="utf-8")
        print("Đã ghi", duong.name, len(cells), "ô,", sum(c["cell_type"] == "code" for c in cells), "ô code")


if __name__ == "__main__":
    main()
