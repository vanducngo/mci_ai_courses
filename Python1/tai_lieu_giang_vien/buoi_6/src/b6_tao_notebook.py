"""Sinh notebook Buổi 6 (bản giảng viên có output, bản học viên có TODO). Soạn mới 22/12/2026.

Buổi 6 = 2h30, theo slide MCI python1_buoi_6.pdf: groupby (tách → tính → gộp) · agg nhiều chỉ số ·
apply theo nhóm (top N, điền ô trống theo nhóm) · pivot_table · lab báo cáo SmartTech.
Dữ liệu: bảng nhỏ 8 đơn gõ trong notebook (để thấy rõ cơ chế) và smarttech_sales.csv (5.000 đơn năm 2024, tiền đơn vị nghìn đồng), đặt cạnh notebook.

Chạy:  python b6_tao_notebook.py   (cần pandas). Sửa danh sách O rồi chạy lại, không sửa tay notebook.
Thứ tự: b6_tao_notebook.py → b6_tao_slide.py → b6_tao_notebook.py (để nhãn ô có số slide).
Mỗi ô code có dòng đầu "# ▶ cell N · slide M" (M lấy từ b6_cell_slide.json do b6_tao_slide.py ghi).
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
THU_MUC = GOC / "tai_lieu_giang_vien/buoi_6"
GV = THU_MUC / "b6_thuchanh_trenlop_giangvien.ipynb"
HV = GOC / "tai_lieu_hoc_vien/buoi_6/b6_thuchanh_trenlop.ipynb"
BAN_DO = Path(__file__).parent / "b6_cell_slide.json"
FILE_TAM = ["bao_cao_smarttech.csv"]

DON = """import pandas as pd

don = pd.DataFrame({
    "ma": ["DH1", "DH2", "DH3", "DH4", "DH5", "DH6", "DH7", "DH8"],
    "nhan_vien": ["An", "Bình", "An", "Cúc", "Bình", "An", "Cúc", "Bình"],
    "kenh": ["Online", "Cửa hàng", "Cửa hàng", "Online", "Online", "Online", "Cửa hàng", "Online"],
    "doanh_thu": [12, 30, 8, 25, 15, 20, 10, 5],
})
don"""

M = "md"
O = [
    (M, """# BUỔI 6 — THỰC HÀNH TRÊN LỚP: GROUPBY · AGG · APPLY THEO NHÓM · PIVOT TABLE

> **Họ tên:** ……………… · **Khóa:** Python LV1 — MCI Academy

### Từ bảng nghìn dòng ra báo cáo theo nhân viên, theo ngành, theo kênh, theo tháng

**Lộ trình 2 giờ 30 phút**

| Phần | Nội dung | Thời gian |
|---|---|---|
| Khởi động | Doanh thu từng nhân viên: lọc từng người thì mệt | 5 phút |
| 1 | `groupby`: tách → tính → gộp | 35 phút |
| 2 | `agg`: nhiều chỉ số cùng lúc | 25 phút |
| | ☕ Nghỉ giải lao | 10 phút |
| 3 | `apply` theo nhóm: top N mỗi nhóm, điền ô trống theo nhóm | 25 phút |
| 4 | `pivot_table`: bảng chéo như Excel | 30 phút |
| Lab | 🧪 Báo cáo năm 2024 của SmartTech | 20 phút |

**Chuẩn bị:** file `smarttech_sales.csv` nằm **cùng thư mục** với notebook. Tiền trong file tính bằng **nghìn đồng**.

**Cách làm:** ô `# TODO Học viên đánh theo` gõ theo giảng viên · ô `# TODO học viên làm bài` tự làm rồi so với **kết quả dự kiến** · ô **❌ Thử lỗi** chạy để đọc lỗi. Chạy các ô theo thứ tự từ trên xuống."""),

    # ------------------------------------------------------------ KHỞI ĐỘNG
    (M, """---
## KHỞI ĐỘNG: DOANH THU TỪNG NHÂN VIÊN (5 phút)
Bảng nhỏ 8 đơn của 3 nhân viên, doanh thu tính bằng triệu đồng. Với cách lọc đã học ở Buổi 5, muốn biết doanh thu từng người phải lọc từng người một."""),
    ("theo", "Bảng 8 đơn hàng dùng cho cả Phần 1 và Phần 4", 0, DON),
    ("theo", "Cách Buổi 5: lọc từng nhân viên rồi cộng. 3 người thì 3 lần lọc, 50 người thì sao?", 0,
     """for ten in ["An", "Bình", "Cúc"]:
    print(ten, don[don["nhan_vien"] == ten]["doanh_thu"].sum())"""),

    # ------------------------------------------------------------ PHẦN 1: GROUPBY
    (M, """---
## PHẦN 1: `groupby` — TÁCH → TÍNH → GỘP (35 phút)
`bang.groupby("cột nhóm")["cột tính"].phép_tính()`
1. **Tách** bảng thành từng nhóm theo giá trị của cột nhóm.
2. **Tính** trên từng nhóm: `sum`, `mean`, `count`, `max`, `min`…
3. **Gộp** kết quả lại: mỗi nhóm một dòng, tên nhóm làm nhãn.

Nhóm theo 2 cột: đưa list `["cot1", "cot2"]`. Muốn kết quả là bảng phẳng: `as_index=False` hoặc `.reset_index()`. Sắp xếp: `.sort_values(ascending=False)`."""),
    ("theo", "groupby: doanh thu từng nhân viên chỉ một dòng", 0,
     """don.groupby("nhan_vien")["doanh_thu"].sum()"""),
    ("theo", "Đổi phép tính: trung bình, số đơn, đơn lớn nhất", 0,
     """print(don.groupby("nhan_vien")["doanh_thu"].mean())
print(don.groupby("nhan_vien")["doanh_thu"].count())
print(don.groupby("kenh")["doanh_thu"].max())"""),
    ("theo", "Nhóm theo 2 cột: nhân viên và kênh. Nhãn kết quả có 2 tầng", 0,
     """don.groupby(["nhan_vien", "kenh"])["doanh_thu"].sum()"""),
    ("theo", "Kết quả thành bảng phẳng: as_index=False (hoặc .reset_index())", 0,
     """theo_nv_kenh = don.groupby(["nhan_vien", "kenh"], as_index=False)["doanh_thu"].sum()
theo_nv_kenh"""),
    ("theo", "Sắp xếp kết quả: sort_values, ascending=False là giảm dần", 0,
     """theo_nv_kenh.sort_values("doanh_thu", ascending=False)"""),
    ("theo", "Đọc dữ liệu thật SmartTech, thêm cột doanh thu đơn vị triệu đồng cho dễ đọc", 0,
     """df = pd.read_csv("smarttech_sales.csv")
df["Doanh_Thu_Trieu"] = df["Total_Amount_k"] / 1000
print(df.shape)
df[["Order_ID", "Category", "Channel", "Customer_Segment", "Quantity", "Doanh_Thu_Trieu", "Month"]].head()"""),
    ("theo", "Doanh thu từng ngành hàng, xếp từ cao xuống thấp, làm tròn", 0,
     """nganh = df.groupby("Category")["Doanh_Thu_Trieu"].sum()
nganh.sort_values(ascending=False).round()"""),
    ("loi", "❌ Thử lỗi: groupby rồi tính trung bình cả bảng (bảng có cột chữ)", 0,
     """df.groupby("Category").mean()"""),
    ("bai", "Bài 1 (6 phút): (a) số đơn của từng kênh bán (Channel); (b) doanh thu (triệu) từng nhóm khách (Customer_Segment), xếp giảm dần, làm tròn", 0,
     """print(df.groupby("Channel")["Order_ID"].count())
df.groupby("Customer_Segment")["Doanh_Thu_Trieu"].sum().sort_values(ascending=False).round()"""),

    # ------------------------------------------------------------ PHẦN 2: AGG
    (M, """---
## PHẦN 2: `agg` — NHIỀU CHỈ SỐ CÙNG LÚC (25 phút)
- `.agg(["sum", "mean", "count"])`: nhiều phép tính trên một cột.
- **Đặt tên cột kết quả**: `.agg(ten_moi=("cot_goc", "phep_tinh"), ...)`: mỗi cặp là một cột của báo cáo, tính trên cột nào cũng được.
- Hàm tự viết bằng `def` cũng đưa vào `agg` được: hàm nhận **cả cột của một nhóm**, trả về **một số**."""),
    ("theo", "Ba phép tính cho một cột", 0,
     """df.groupby("Category")["Doanh_Thu_Trieu"].agg(["sum", "mean", "count"]).round(1)"""),
    ("theo", "Báo cáo đặt tên cột: mỗi cột tính trên một cột gốc khác nhau", 0,
     """bao_cao = df.groupby("Category").agg(
    doanh_thu=("Doanh_Thu_Trieu", "sum"),
    so_don=("Order_ID", "count"),
    sl_tb=("Quantity", "mean"),
    giam_tb=("Discount_Pct", "mean"),
)
bao_cao.sort_values("doanh_thu", ascending=False).round(1)"""),
    ("theo", "Hàm tự viết trong agg: chênh lệch giá cao nhất và thấp nhất mỗi ngành", 0,
     """def chenh_lech(cot):
    return cot.max() - cot.min()

df.groupby("Category")["Price_k"].agg(["min", "max", chenh_lech])"""),
    ("doc", "🔎 Đọc thêm: describe() theo nhóm: 8 chỉ số thống kê một lúc", 0,
     """df.groupby("Channel")["Doanh_Thu_Trieu"].describe().round(1)"""),
    ("bai", "Bài 2 (7 phút): báo cáo theo nhóm khách (Customer_Segment) có 4 cột: doanh_thu (tổng Doanh_Thu_Trieu), so_don (đếm Order_ID), don_tb (trung bình Doanh_Thu_Trieu), giam_tb (trung bình Discount_Pct); xếp doanh_thu giảm dần, làm tròn 1 chữ số", 0,
     """bc_khach = df.groupby("Customer_Segment").agg(
    doanh_thu=("Doanh_Thu_Trieu", "sum"),
    so_don=("Order_ID", "count"),
    don_tb=("Doanh_Thu_Trieu", "mean"),
    giam_tb=("Discount_Pct", "mean"),
)
bc_khach.sort_values("doanh_thu", ascending=False).round(1)"""),

    # ------------------------------------------------------------ PHẦN 3: APPLY THEO NHÓM
    (M, """---
## ☕ NGHỈ GIẢI LAO 10 PHÚT

---
## PHẦN 3: `apply` THEO NHÓM (25 phút)
- `agg`: mỗi nhóm trả về **một số**. `apply`: mỗi nhóm trả về **một bảng nhỏ** (ví dụ 2 đơn lớn nhất của nhóm).
- Hàm cho `apply` nhận **bảng con của một nhóm**. Kết quả có nhãn 2 tầng: tên nhóm + nhãn dòng cũ.
- Tham số thêm của hàm viết sau tên hàm: `.apply(top, n=3)`.
- Điền ô trống theo nhóm: mỗi nhóm điền bằng trung bình **của chính nhóm đó**, sát thực tế hơn trung bình cả bảng."""),
    ("theo", "Top 2 đơn lớn nhất của mỗi ngành: hàm nhận bảng con, trả về bảng con đã lọc", 0,
     """def top(bang, n=2):
    return bang.sort_values("Doanh_Thu_Trieu", ascending=False).head(n)

df.groupby("Category").apply(top)[["Order_ID", "Channel", "Doanh_Thu_Trieu"]]"""),
    ("theo", "Truyền thêm tham số cho hàm, rồi đưa tên nhóm về thành cột bằng reset_index", 0,
     """def top(bang, n=2, cot="Doanh_Thu_Trieu"):
    return bang.sort_values(cot, ascending=False).head(n)

top_sl = df.groupby("Channel").apply(top, n=1, cot="Quantity")
top_sl.reset_index(level=0)[["Channel", "Order_ID", "Category", "Quantity"]]"""),
    ("theo", "Điền ô trống bằng trung bình của chính nhóm đó", 0,
     """gia = pd.DataFrame({
    "nhom": ["Phụ kiện", "Phụ kiện", "Phụ kiện", "Laptop", "Laptop", "Laptop"],
    "gia": [300, None, 500, 25000, 31000, None],
})

def dien_tb(cot):
    return cot.fillna(cot.mean())

print("Trung bình cả bảng:", gia["gia"].mean())
gia["gia_dien"] = gia.groupby("nhom", group_keys=False)["gia"].apply(dien_tb)
gia"""),
    ("bai", "Bài 3 (6 phút): 2 đơn có số lượng (Quantity) lớn nhất của mỗi nhóm khách (Customer_Segment), dùng hàm top ở trên; chỉ hiện Order_ID, Category, Quantity", 0,
     """df.groupby("Customer_Segment").apply(top, n=2, cot="Quantity")[["Order_ID", "Category", "Quantity"]]"""),

    # ------------------------------------------------------------ PHẦN 4: PIVOT
    (M, """---
## PHẦN 4: `pivot_table` — BẢNG CHÉO NHƯ EXCEL (30 phút)
`bang.pivot_table(index="dòng", columns="cột", values="giá trị", aggfunc="sum")`
- `index`: giá trị nào thành **dòng**, `columns`: giá trị nào thành **cột**, `values`: cột đem đi tính, `aggfunc`: phép tính.
- **Không ghi `aggfunc` thì pandas lấy trung bình**, không phải tổng: lỗi im lặng hay gặp.
- `margins=True` thêm dòng, cột tổng `All` (Grand Total). `fill_value=0` thay ô trống bằng 0."""),
    ("theo", "Từ groupby 2 cột sang bảng chéo: nhân viên × kênh", 0,
     """don.pivot_table(index="nhan_vien", columns="kenh", values="doanh_thu", aggfunc="sum")"""),
    ("theo", "Thêm dòng và cột tổng: margins=True", 0,
     """don.pivot_table(index="nhan_vien", columns="kenh", values="doanh_thu", aggfunc="sum", margins=True)"""),
    ("sua", "❌ Sửa lỗi im lặng: bảng dưới không báo lỗi nhưng số sai. An bán Online 12 + 20 = 32 triệu, bảng lại ghi 16. Sửa cho đúng", 0,
     """don.pivot_table(index="nhan_vien", columns="kenh", values="doanh_thu", aggfunc="sum")""",
     """don.pivot_table(index="nhan_vien", columns="kenh", values="doanh_thu")"""),
    ("theo", "Dữ liệu thật: doanh thu (triệu) ngành × kênh, có tổng", 0,
     """df.pivot_table(index="Category", columns="Channel", values="Doanh_Thu_Trieu",
               aggfunc="sum", margins=True).round()"""),
    ("theo", "Số đơn mỗi tháng theo kênh: aggfunc=\"count\"", 0,
     """df.pivot_table(index="Month", columns="Channel",
               values="Order_ID", aggfunc="count")"""),
    ("theo", "Trung bình mới có nghĩa: chiết khấu trung bình (%) ngành × nhóm khách", 0,
     """df.pivot_table(index="Category", columns="Customer_Segment",
               values="Discount_Pct", aggfunc="mean").round(1)"""),
    ("bai", "Bài 4 (6 phút): bảng chéo doanh thu (triệu) ngành (Category) × nhóm khách (Customer_Segment), có dòng và cột tổng, làm tròn. Ngành nào khách VIP chi nhiều nhất?", 0,
     """df.pivot_table(index="Category", columns="Customer_Segment", values="Doanh_Thu_Trieu",
               aggfunc="sum", margins=True).round()"""),

    # ------------------------------------------------------------ LAB
    (M, """---
## 🧪 LAB: BÁO CÁO NĂM 2024 CỦA SMARTTECH (20 phút)
Giám đốc cần báo cáo năm. Dùng bảng `df` (có cột `Doanh_Thu_Trieu`)."""),
    ("bai", "L1: theo tháng (Month): doanh_thu (tổng Doanh_Thu_Trieu) và so_don (đếm Order_ID), làm tròn; in tháng có doanh thu cao nhất", 0,
     """theo_thang = df.groupby("Month").agg(
    doanh_thu=("Doanh_Thu_Trieu", "sum"),
    so_don=("Order_ID", "count"),
).round()
print("Tháng cao nhất:", theo_thang["doanh_thu"].idxmax())
theo_thang"""),
    ("bai", "L2: bảng chéo doanh thu (triệu) tháng × kênh, làm tròn. Tháng nào Cửa hàng bán hơn Online? (lọc các dòng có cột Cửa hàng lớn hơn cột Online)", 0,
     """thang_kenh = df.pivot_table(index="Month", columns="Channel", values="Doanh_Thu_Trieu", aggfunc="sum").round()
print(thang_kenh[thang_kenh["Cửa hàng"] > thang_kenh["Online"]])
thang_kenh.head(3)"""),
    ("bai", "L3: đơn lớn nhất (Doanh_Thu_Trieu) của mỗi nhóm khách, dùng hàm top; hiện Order_ID, Category, Doanh_Thu_Trieu", 0,
     """df.groupby("Customer_Segment").apply(top, n=1)[["Order_ID", "Category", "Doanh_Thu_Trieu"]]"""),
    ("bai", "L4 ⭐: báo cáo ngành hàng gồm doanh_thu, so_don, don_tb (trung bình Doanh_Thu_Trieu), xếp doanh_thu giảm dần, làm tròn 1 chữ số; xuất ra file bao_cao_smarttech.csv (giữ tên ngành, không dùng index=False) rồi in số dòng đã xuất", 0,
     """bc_nganh = df.groupby("Category").agg(
    doanh_thu=("Doanh_Thu_Trieu", "sum"),
    so_don=("Order_ID", "count"),
    don_tb=("Doanh_Thu_Trieu", "mean"),
).sort_values("doanh_thu", ascending=False).round(1)
bc_nganh.to_csv("bao_cao_smarttech.csv")
print("Đã xuất", len(bc_nganh), "ngành")
bc_nganh"""),

    (M, """---
## 📝 TỔNG KẾT

| Muốn | Viết |
|---|---|
| 1 chỉ số theo nhóm | `df.groupby("nhom")["cot"].sum()` |
| Nhóm 2 cột, bảng phẳng | `groupby(["a", "b"], as_index=False)` · `.reset_index()` |
| Sắp xếp | `.sort_values("cot", ascending=False)` |
| Nhiều chỉ số, đặt tên | `.agg(ten=("cot", "sum"), ...)` |
| Mỗi nhóm một bảng nhỏ | `.groupby("nhom").apply(ham, n=2)` |
| Bảng chéo | `pivot_table(index=, columns=, values=, aggfunc="sum", margins=True)` |

**3 điều nhớ nhất hôm nay:**
1. groupby = **tách** theo nhóm → **tính** từng nhóm → **gộp** lại, tên nhóm thành nhãn.
2. `agg` trả về một số mỗi nhóm; `apply` trả về một bảng nhỏ mỗi nhóm.
3. `pivot_table` không ghi `aggfunc` là tính **trung bình**: muốn tổng phải ghi `aggfunc="sum"`.

**Buổi sau:** dữ liệu ngày giờ. Doanh thu theo thứ trong tuần, theo giờ, so sánh cùng kỳ."""),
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
