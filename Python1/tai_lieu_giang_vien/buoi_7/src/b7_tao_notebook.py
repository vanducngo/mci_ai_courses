"""Sinh notebook Buổi 7 (bản giảng viên có output, bản học viên có TODO). Soạn mới 22/12/2026.

Buổi 7 = 2h30, theo slide MCI python1_buoi_7.pdf (gọn lại): datetime/timedelta + strptime/strftime ·
to_datetime + .dt · lọc theo thời gian (3 cách, bẫy "<= ngày cuối") · resample / shift / date_range ·
lab "Khi nào khách mua?".
Dữ liệu: hoa_don_uk.csv (40.077 hóa đơn Online Retail II, 12/2009 → 09/12/2011, tiền bảng Anh), đặt cạnh notebook.
File này sinh bằng b7_tao_du_lieu.py. Không dùng smarttech_sales.csv vì giờ đặt hàng trong đó rải đều, không có giờ vàng.

Chạy:  python b7_tao_notebook.py   (cần pandas). Sửa danh sách O rồi chạy lại, không sửa tay notebook.
Thứ tự: b7_tao_notebook.py → b7_tao_slide.py → b7_tao_notebook.py (để nhãn ô có số slide).
Mỗi ô code có dòng đầu "# ▶ cell N · slide M" (M lấy từ b7_cell_slide.json do b7_tao_slide.py ghi).
Loại ô:  theo = làm theo GV (HV giữ `giu` dòng đầu)
         bai  = bài tự làm (HV giữ `giu` dòng đầu + kết quả dự kiến)
         sua  = sửa lỗi (HV nhận code sai trong `loi`, GV có code đúng)
         loi  = thử lỗi: HV nhận nguyên code, chạy để đọc thông báo lỗi
         doc  = HV nhận nguyên code
Bộ ô code: (loai, mo_ta, giu, code[, loi])
Dòng cuối của ô là biểu thức thì hiện kết quả như Jupyter (bảng HTML + chữ).
"""
import ast
import contextlib
import io
import json
import os
import traceback
from pathlib import Path

GOC = Path(__file__).resolve().parents[3]          # Python1/
THU_MUC = GOC / "tai_lieu_giang_vien/buoi_7"
GV = THU_MUC / "b7_thuchanh_trenlop_giangvien.ipynb"
HV = GOC / "tai_lieu_hoc_vien/buoi_7/b7_thuchanh_trenlop.ipynb"
BAN_DO = Path(__file__).parent / "b7_cell_slide.json"
FILE_TAM = []

M = "md"
O = [
    (M, """# BUỔI 7 — THỰC HÀNH TRÊN LỚP: DỮ LIỆU NGÀY GIỜ (TIME SERIES)

> **Họ tên:** ……………… · **Khóa:** Python LV1 — MCI Academy

### Khách mua vào tháng nào, thứ mấy, mấy giờ?

**Lộ trình 2 giờ 30 phút**

| Phần | Nội dung | Thời gian |
|---|---|---|
| Khởi động | Hạn thanh toán sau 30 ngày: chuỗi không cộng được | 5 phút |
| 1 | `datetime`, `timedelta`, đọc và in ngày (`strptime`, `strftime`) | 30 phút |
| 2 | Cột ngày giờ trong pandas: `to_datetime` và `.dt` | 25 phút |
| 3 | Lọc theo thời gian: 3 cách, một cái bẫy | 25 phút |
| | ☕ Nghỉ giải lao | 10 phút |
| 4 | Gom theo khung thời gian: `resample`, `shift`, `date_range` | 30 phút |
| Lab | 🧪 Khi nào khách mua? | 25 phút |

**Chuẩn bị:** file `hoa_don_uk.csv` nằm **cùng thư mục** với notebook. Mỗi dòng là **một hóa đơn** của một cửa hàng quà tặng online ở Anh, tiền tính bằng **bảng Anh (£)**.

**Cách làm:** ô `# TODO Học viên đánh theo` gõ theo giảng viên · ô `# TODO học viên làm bài` tự làm rồi so với **kết quả dự kiến** · ô **❌ Thử lỗi** chạy để đọc lỗi. Chạy các ô theo thứ tự từ trên xuống."""),

    # ------------------------------------------------------------ KHỞI ĐỘNG
    (M, """---
## KHỞI ĐỘNG: HẠN THANH TOÁN SAU 30 NGÀY (5 phút)
Hóa đơn ngày 15/12/2010, khách được trả chậm 30 ngày. Hạn là ngày nào? Thử cộng thẳng vào chuỗi ngày."""),
    ("loi", "❌ Thử lỗi: ngày đang là chuỗi chữ, không cộng được số ngày", 0,
     """ngay = "15/12/2010"
ngay + 30"""),

    # ------------------------------------------------------------ PHẦN 1
    (M, """---
## PHẦN 1: `datetime` VÀ `timedelta` (30 phút)
| Cần | Viết |
|---|---|
| Một thời điểm | `datetime(năm, tháng, ngày, giờ, phút)` |
| Lấy phần | `.year` `.month` `.day` `.hour` · `.weekday()` (0 = thứ Hai … 6 = Chủ nhật) |
| Chuỗi → ngày | `datetime.strptime("15/12/2010", "%d/%m/%Y")` |
| Ngày → chuỗi | `d.strftime("%d/%m/%Y")` |
| Khoảng thời gian | `timedelta(days=30)` · ngày − ngày = khoảng |

Mã định dạng hay dùng: `%d` ngày · `%m` tháng · `%Y` năm 4 số · `%H` giờ · `%M` phút · `%A` tên thứ."""),
    ("theo", "Nạp thư viện cho cả buổi", 0,
     """import pandas as pd
from datetime import datetime, timedelta"""),
    ("theo", "Một thời điểm: 9h30 ngày 15/12/2010. Lấy từng phần ra như lấy thuộc tính", 1,
     """d = datetime(2010, 12, 15, 9, 30)
print(d)
print(d.year, d.month, d.day, d.hour, d.minute)
print("Thứ:", d.weekday())"""),
    ("theo", "strptime: đọc chuỗi thành ngày. Định dạng phải khớp đúng cách viết của chuỗi", 1,
     """ngay_hd = datetime.strptime("15/12/2010", "%d/%m/%Y")
ngay_hd"""),
    ("theo", "strftime: in ngày ra chuỗi theo kiểu mình muốn", 0,
     """print(ngay_hd.strftime("%d/%m/%Y"))
print(ngay_hd.strftime("%Y-%m"))
print(ngay_hd.strftime("%A, %d/%m/%Y"))"""),
    ("loi", "❌ Thử lỗi: định dạng viết tháng trước ngày, chuỗi lại viết ngày trước", 0,
     """datetime.strptime("15/12/2010", "%m/%d/%Y")"""),
    ("theo", "timedelta: cộng 30 ngày, Python tự qua tháng, qua năm", 1,
     """han_tt = ngay_hd + timedelta(days=30)
print("Hạn thanh toán:", han_tt.strftime("%A, %d/%m/%Y"))"""),
    ("theo", "Ngày trừ ngày ra một khoảng (timedelta). .days lấy số ngày", 1,
     """ngay_tra = datetime(2011, 2, 3)
tre = ngay_tra - han_tt
print(tre)
print("Trễ", tre.days, "ngày")"""),
    ("bai", "Bài 1: hóa đơn ngày \"28/01/2011\" (chuỗi), trả chậm 45 ngày. In hạn dạng dd/mm/yyyy kèm tên thứ; khách trả ngày 20/03/2011 thì trễ bao nhiêu ngày?", 0,
     """hd1 = datetime.strptime("28/01/2011", "%d/%m/%Y")
han1 = hd1 + timedelta(days=45)
print("Hạn:", han1.strftime("%A, %d/%m/%Y"))
print("Trễ", (datetime(2011, 3, 20) - han1).days, "ngày")"""),

    # ------------------------------------------------------------ PHẦN 2
    (M, """---
## PHẦN 2: CỘT NGÀY GIỜ TRONG PANDAS — `to_datetime` VÀ `.dt` (25 phút)
Cả cột 40.000 ngày thì không `strptime` từng ô mà đổi một lần cả cột:
- `pd.to_datetime(cột)`: chuỗi → ngày giờ.
- `cột.dt.year`, `.dt.month`, `.dt.hour`, `.dt.day_name()`, `.dt.strftime("%Y-%m")`: lấy phần cho **cả cột**, giống `.year` của một ngày."""),
    ("theo", "Đọc 40.077 hóa đơn. Cột invoice_date đang là kiểu gì?", 1,
     """hd = pd.read_csv("hoa_don_uk.csv")
print(hd.shape)
print(hd.dtypes)
hd.head(3)"""),
    ("loi", "❌ Thử lỗi: cột còn là chuỗi thì chưa có .dt", 0,
     """hd["invoice_date"].dt.year"""),
    ("theo", "to_datetime đổi cả cột sang ngày giờ, gán lại vào chính cột đó", 1,
     """hd["invoice_date"] = pd.to_datetime(hd["invoice_date"])
print(hd["invoice_date"].dtype)
hd["invoice_date"].head(3)"""),
    ("theo", ".dt tách năm, tháng, giờ thành cột riêng cho cả 40.077 dòng", 1,
     """hd["nam"] = hd["invoice_date"].dt.year
hd["thang"] = hd["invoice_date"].dt.month
hd["gio"] = hd["invoice_date"].dt.hour
hd[["invoice_date", "nam", "thang", "gio"]].head(3)"""),
    ("theo", "Tên thứ và nhãn tháng dạng năm-tháng (xếp đúng thứ tự thời gian)", 1,
     """hd["thu"] = hd["invoice_date"].dt.day_name()
hd["thang_nam"] = hd["invoice_date"].dt.strftime("%Y-%m")
hd[["invoice_date", "thu", "thang_nam"]].head(3)"""),
    ("theo", "Có cột nam rồi thì groupby như Buổi 6", 0,
     """hd.groupby("nam")["total_amount"].sum().round()"""),
    ("bai", "Bài 2: hóa đơn đầu tiên và cuối cùng là lúc nào (min, max của invoice_date)? Dữ liệu kéo dài bao nhiêu ngày?", 0,
     """dau = hd["invoice_date"].min()
cuoi = hd["invoice_date"].max()
print(dau, "→", cuoi)
print((cuoi - dau).days, "ngày")"""),

    # ------------------------------------------------------------ PHẦN 3
    (M, """---
## PHẦN 3: LỌC THEO THỜI GIAN — 3 CÁCH (25 phút)
| Cách | Viết | Khi nào |
|---|---|---|
| 1. Điều kiện trên cột `nam`, `thang` | `hd[(hd["nam"] == 2010) & (hd["thang"] == 11)]` | dễ hiểu nhất, như Buổi 5 |
| 2. Khoảng ngày | `hd[(hd["invoice_date"] >= "2011-01-01") & (hd["invoice_date"] < "2011-04-01")]` | từ ngày … đến ngày … |
| 3. Ngày làm index | `hd_ts.loc["2010-11"]` · `hd_ts.loc["2011-01":"2011-03"]` | gọn nhất, dùng tiếp cho `resample` |

⚠️ Bẫy: `"2011-03-31"` nghĩa là **0 giờ** ngày 31/03. Lọc `<= "2011-03-31"` mất cả ngày 31/03. Luôn dùng `< ngày đầu tiên của kỳ sau`."""),
    ("theo", "Cách 1: tháng 11/2010 (mùa mua quà Giáng sinh)", 1,
     """t11 = hd[(hd["nam"] == 2010) & (hd["thang"] == 11)]
print(len(t11), "hóa đơn ·", round(t11["total_amount"].sum()), "£")"""),
    ("sua", "Lọc quý 1/2011 bị hụt đơn mà không báo lỗi. So hai số, sửa điều kiện cho đủ", 0,
     """q1 = hd[(hd["invoice_date"] >= "2011-01-01") & (hd["invoice_date"] < "2011-04-01")]
print(len(q1), "hóa đơn")
print("Ngày 31/03:", len(q1[q1["invoice_date"] >= "2011-03-31"]), "hóa đơn")""",
     """q1 = hd[(hd["invoice_date"] >= "2011-01-01") & (hd["invoice_date"] <= "2011-03-31")]
print(len(q1), "hóa đơn")
print("Ngày 31/03:", len(q1[q1["invoice_date"] >= "2011-03-31"]), "hóa đơn")"""),
    ("theo", "Cách 3: đưa ngày lên làm index rồi sort_index. loc nhận chuỗi năm, năm-tháng, hay một khoảng", 1,
     """hd_ts = hd.set_index("invoice_date").sort_index()
print(len(hd_ts.loc["2010"]), "hóa đơn năm 2010")
print(len(hd_ts.loc["2010-11"]), "hóa đơn tháng 11/2010")
print(len(hd_ts.loc["2011-01":"2011-03"]), "hóa đơn quý 1/2011")"""),
    ("bai", "Bài 3: tháng 12/2009 (tháng đầu lên hệ thống) có bao nhiêu hóa đơn, bao nhiêu khách (customer_id, nunique), doanh thu bao nhiêu (làm tròn)? Cách lọc nào cũng được", 0,
     """t12 = hd_ts.loc["2009-12"]
print(len(t12), "hóa đơn ·", t12["customer_id"].nunique(), "khách ·", round(t12["total_amount"].sum()), "£")"""),

    # ------------------------------------------------------------ PHẦN 4
    (M, """---
## ☕ NGHỈ GIẢI LAO 10 PHÚT

---
## PHẦN 4: GOM THEO KHUNG THỜI GIAN — `resample`, `shift`, `date_range` (30 phút)
- `hd_ts["cột"].resample("ME").sum()`: chia trục thời gian thành **từng tháng** rồi cộng, giống `groupby` nhưng nhóm là khung thời gian. Khung khác: `"D"` ngày · `"W"` tuần · `"QE"` quý · `"YE"` năm.
- `cột.shift(1)`: đẩy cả cột xuống 1 dòng, để mỗi tháng đứng cạnh **tháng trước** → tính tăng trưởng.
- `pd.date_range(bắt_đầu, periods=n, freq="D")`: tạo một dãy ngày đều nhau (lịch).

Cần index là ngày (`hd_ts` ở Phần 3)."""),
    ("theo", "resample theo tháng: doanh thu từng tháng", 1,
     """thang = hd_ts["total_amount"].resample("ME").sum().round()
thang.head()"""),
    ("theo", "resample theo ngày: ngày không có hóa đơn vẫn hiện, đếm ra 0", 1,
     """so_hd_ngay = hd_ts["invoice"].resample("D").count()
print(so_hd_ngay.head(7))
print("Số ngày không có hóa đơn:", (so_hd_ngay == 0).sum())"""),
    ("theo", "shift(1): tháng trước đứng cạnh tháng này → % tăng trưởng so với tháng trước", 1,
     """bang = thang.to_frame("doanh_thu")
bang["thang_truoc"] = bang["doanh_thu"].shift(1)
bang["tang_pct"] = ((bang["doanh_thu"] - bang["thang_truoc"]) / bang["thang_truoc"] * 100).round(1)
bang.head(4)"""),
    ("theo", "date_range: lịch 7 ngày giao hàng đầu tháng 12/2011, kèm tên thứ", 1,
     """lich = pd.date_range("2011-12-01", periods=7, freq="D")
pd.DataFrame({"ngay": lich, "thu": lich.day_name()})"""),
    ("bai", "Bài 4: doanh thu theo quý (resample \"QE\", làm tròn). Quý nào cao nhất?", 0,
     """quy = hd_ts["total_amount"].resample("QE").sum().round()
print(quy)
print("Cao nhất:", quy.idxmax())"""),

    # ------------------------------------------------------------ LAB
    (M, """---
## 🧪 LAB: KHI NÀO KHÁCH MUA? (25 phút)
Giám đốc hỏi về **thời gian** để xếp ca kho và chạy quảng cáo:
1. Mỗi năm bán được bao nhiêu, bao nhiêu hóa đơn, bao nhiêu khách?
2. Thứ mấy trong tuần bán nhiều nhất?
3. Mấy giờ khách đặt nhiều nhất?
4. So cùng kỳ: tháng 10–12 năm này với năm trước.

Dùng các cột `nam`, `thang`, `gio`, `thu` đã tạo ở Phần 2."""),
    ("bai", "L1: theo nam tính doanh_thu (tổng total_amount), so_hoa_don (đếm invoice), so_khach (customer_id, nunique); làm tròn", 0,
     """bc_nam = hd.groupby("nam").agg(
    doanh_thu=("total_amount", "sum"),
    so_hoa_don=("invoice", "count"),
    so_khach=("customer_id", "nunique"),
).round()
bc_nam"""),
    ("bai", "L2: ngày vàng: tổng total_amount theo thu, xếp giảm dần, làm tròn", 0,
     """hd.groupby("thu")["total_amount"].sum().sort_values(ascending=False).round()"""),
    ("bai", "L3: giờ vàng: số hóa đơn (đếm invoice) theo gio, xếp giảm dần, lấy 3 giờ đầu", 0,
     """hd.groupby("gio")["invoice"].count().sort_values(ascending=False).head(3)"""),
    ("bai", "L4 ⭐: so cùng kỳ: pivot_table dòng thang, cột nam, tổng total_amount, làm tròn → cung_ky; xem 3 dòng cuối (tháng 10–12). Tính % tăng tháng 11/2011 so với 11/2010", 0,
     """cung_ky = hd.pivot_table(index="thang", columns="nam", values="total_amount", aggfunc="sum").round()
t11_2010 = cung_ky.loc[11, 2010]
t11_2011 = cung_ky.loc[11, 2011]
print("Tháng 11 tăng", round((t11_2011 - t11_2010) / t11_2010 * 100, 1), "%")
cung_ky.tail(3)"""),
    (M, """### ✍️ Gửi giám đốc
Viết 2–3 câu dùng số liệu L1 → L4: mùa nào bán mạnh, thứ mấy và mấy giờ nên tăng ca kho, nên chạy quảng cáo lúc nào.

> *Lưu ý khi đọc số:* năm 2009 chỉ có tháng 12, năm 2011 dừng ở ngày 09/12, nên **không so cả năm** 2009 hay tháng 12/2011 với năm khác. Ô `NaN` trong bảng cùng kỳ là **không có dữ liệu**, không phải bán được 0."""),

    (M, """---
## 📝 TỔNG KẾT

| Muốn | Viết |
|---|---|
| Một thời điểm | `datetime(2010, 12, 15, 9, 30)` |
| Chuỗi ↔ ngày | `datetime.strptime(chuoi, "%d/%m/%Y")` · `d.strftime("%d/%m/%Y")` |
| Cộng/trừ ngày | `d + timedelta(days=30)` · `(d2 - d1).days` |
| Cả cột thành ngày | `pd.to_datetime(hd["cot"])` |
| Lấy phần cho cả cột | `.dt.year` `.dt.month` `.dt.hour` `.dt.day_name()` `.dt.strftime("%Y-%m")` |
| Lọc theo thời gian | `>= "đầu kỳ"` và `< "đầu kỳ sau"` · `hd_ts.loc["2010-11"]` |
| Gom theo khung | `hd_ts["cot"].resample("ME").sum()` |
| So với kỳ trước | `cot.shift(1)` |
| Tạo lịch | `pd.date_range("2011-12-01", periods=7, freq="D")` |

**Buổi sau:** vẽ biểu đồ bằng matplotlib và seaborn từ chính các bảng vừa làm (doanh thu theo tháng, theo giờ)."""),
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
