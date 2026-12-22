"""Dựng b5_slide.html: deck Buổi 5 bản hoạt hình (Pandas: Series, DataFrame, lấy/lọc, làm sạch, apply, to_csv).

Lấy <head> từ ../buoi_4/b4_slide_v3.html, code và kết quả của ô notebook từ b5_thuchanh_trenlop_giangvien.ipynb,
vài dòng dữ liệu thật từ sales_data_raw.csv. Hoạt hình ở b5_slide_files/hoat_hinh.js.
Ghi thêm src/b5_cell_slide.json (cell → slide) để b5_tao_notebook.py gắn "· slide M" vào nhãn ô.

Chạy:  python b5_tao_notebook.py && python b5_tao_slide.py && python b5_tao_notebook.py
(script này không cần pandas; b5_tao_notebook.py thì cần)
"""
import csv
import html
import json
import re
from pathlib import Path

DAY = Path(__file__).resolve().parents[1]
B4 = (DAY.parent / "buoi_4" / "b4_slide_v3.html").read_text(encoding="utf-8")
NB = json.loads((DAY / "b5_thuchanh_trenlop_giangvien.ipynb").read_text(encoding="utf-8"))
with open(DAY / "sales_data_raw.csv", encoding="utf-8-sig") as f:
    DL = list(csv.DictReader(f))


def chu_ra(outs):
    s = []
    for o in outs:
        if o["output_type"] == "stream":
            s.append("".join(o["text"]).rstrip("\n"))
        elif o["output_type"] == "execute_result":
            s.append("".join(o["data"]["text/plain"]))
        else:
            s.append(o["traceback"][-1])
    return "\n".join(s)


CELL, LOI = {}, set()
for c in NB["cells"]:
    if c["cell_type"] != "code":
        continue
    src = "".join(c["source"]).split("\n")
    so = int(re.match(r"# ▶ cell (\d+)", src[0]).group(1))
    bo = 3 if len(src) > 2 and src[2].startswith("# Code sai báo") else 2
    CELL[so] = ("\n".join(src[bo:]), chu_ra(c["outputs"]))
    if any(o["output_type"] == "error" for o in c["outputs"]):
        LOI.add(so)

e = lambda s: html.escape(s, quote=False)


def badge(t):
    return f'  <div class="thbadge">{t}</div>\n'


def vua(fs, width, *khoi):
    """Thu nhỏ chữ để dòng dài nhất vừa khung (chữ mono rộng khoảng 0,6 cỡ chữ, trừ lề trái của ô)."""
    dai = max(len(x) for k in khoi for x in k.split("\n"))
    return min(fs, int((width - 120) / (.6 * dai)))


def o_code(so, left, top, width, fs=28, out=True, buoc=1, code=None, ra=None):
    code = code or CELL[so][0]
    ra = CELL[so][1] if ra is None else ra
    fs = vua(fs, width, code, ra if out else "")
    s = f'  <div class="cell" style="left:{left}px;top:{top}px;width:{width}px">\n    <div class="in"><i>[{so}]</i><pre class="py" style="font-size:{fs}px">\n{e(code)}\n</pre></div>\n'
    if out and ra:
        lop = "out loi" if so in LOI else "out"
        s += f'    <div class="{lop}" data-s="{buoc}" style="font-size:{fs * .85:.1f}px">{e(ra)}</div>\n'
    return s + "  </div>\n"


def slide(part, title, h, body, small="", cls="slide"):
    sm = f"<small>{small}</small>" if small else ""
    return f'<section class="{cls}" data-part="{part}" data-title="{title}">\n<div class="h">{h}{sm}</div>\n{body}</section>\n'


def hh(ten, so_buoc, top=230, height=780):
    return f'  <div class="hh" data-hh="{ten}" style="left:90px;top:{top}px;width:1740px;height:{height}px"></div>\n  <i data-s="{so_buoc}"></i>\n'


def chia(so, ten, phu, part):
    return f'<section class="slide chiaphan glow" data-part="{part}" data-title="{part}: {ten}">\n  <div class="so">{so}</div>\n  <div class="ten">{ten}</div>\n  <div class="phu">{phu}</div>\n</section>\n'


def bai(items, top=270, width=1740, left=90):
    li = "".join(f'    <li data-s="{i + 1}" style="font-size:34px"><b>{b}</b>{t}<span class="cid">cell {c}</span><small style="font-size:26px">{m}</small></li>\n'
                 for i, (b, t, c, m) in enumerate(items))
    return f'  <ol class="steps dan" style="left:{left}px;top:{top}px;width:{width}px">\n{li}  </ol>\n'


def ket_qua(text, left, top, width, fs, buoc=1, nhan="Kết quả cần đạt"):
    return (f'  <div class="lbl xanh" style="position:absolute;left:{left}px;top:{top}px" data-s="{buoc}">{nhan}</div>\n'
            f'  <div class="cell" style="left:{left}px;top:{top + 40}px;width:{width}px" data-s="{buoc}"><div class="out" style="border-top:0;padding-left:30px;font-size:{fs}px">{e(text)}</div></div>\n')


def note(text, left, top, width, buoc=1, fs=28, lop="note", a="right"):
    return f'  <div class="{lop}" style="left:{left}px;top:{top}px;width:{width}px;font-size:{fs}px;line-height:1.45" data-s="{buoc}" data-a="{a}">{text}</div>\n'


def loi_giai(part, ten, cells, ra=None):
    code = "\n\n".join(CELL[c][0] for c in cells)
    ra = ra if ra is not None else "\n".join(CELL[c][1] for c in cells if CELL[c][1])
    nc, no = code.count("\n") + 1, ra.count("\n") + 1
    fs = vua(min(30, int(740 / (1.5 * nc + 1.31 * no))), 1740, code, ra)
    body = (f'  <div class="cell" style="left:90px;top:220px;width:1740px">\n    <div class="in"><i>[{cells[0]}]</i><pre class="py" style="font-size:{fs}px">\n{e(code)}\n</pre></div>\n'
            f'    <div class="out" data-s="1" style="font-size:{fs * .9:.1f}px">{e(ra)}</div>\n  </div>\n')
    nhan = f"cell {cells[0]}" if len(cells) == 1 else f"cell {cells[0]}–{cells[-1]}"
    return slide(part, ten, ten, body + badge(nhan))


def dap_an(part, ten, c, ra=None):
    """Slide đáp án đặt ngay sau slide đề: code hiện trước, bấm nữa mới hiện kết quả."""
    S.append((loi_giai(part, "Đáp án: " + ten, [c], ra), [c]))


def bang_du_lieu(cot, dong, left, top, width, fs=22, buoc=None, nhan=None):
    """Bảng HTML vài dòng thật của sales_data_raw.csv (giống bảng Jupyter hiện)."""
    ds = DL if nhan is None else [DL[i] for i in nhan]
    so = range(dong) if nhan is None else nhan
    th = "".join(f"<th>{c}</th>" for c in cot)
    tr = "".join("<tr><td class='mo'>" + str(i) + "</td>" + "".join(f"<td>{e(r[c]) if r[c] else '<b class=do>NaN</b>'}</td>" for c in cot) + "</tr>"
                 for i, r in zip(so, ds[:dong] if nhan is None else ds))
    ds_ = f' data-s="{buoc}"' if buoc is not None else ""
    return f'  <table class="tb" style="left:{left}px;top:{top}px;width:{width}px;font-size:{fs}px"{ds_}><tr><th></th>{th}</tr>{tr}</table>\n'


P1, P2, P3, P4, P5, LAB = ("Phần 1 · Series", "Phần 2 · DataFrame", "Phần 3 · Lấy và lọc", "Phần 4 · Làm sạch",
                          "Phần 5 · apply và xuất file", "Lab")
S = []   # (html, [các cell của slide])

# ---------------------------------------------------------------- mở đầu
S.append(("""<section class="slide glow" data-title="Bìa: Buổi 5">
  <div class="abs lbl nhan" style="left:90px;top:250px;font-size:26px">Python LV1 · Buổi 5</div>
  <div class="abs" style="left:86px;top:292px;font-size:88px;font-weight:800;line-height:1.1;width:970px">Pandas: đọc, lọc, làm sạch dữ liệu</div>
  <div class="abs mo" style="left:90px;top:620px;width:930px;font-size:32px;line-height:1.4">Từ hôm nay dữ liệu là một bảng. Tính cả cột một lần, không viết vòng for.</div>
  <div class="abs mo" style="left:90px;top:820px;font-size:26px">Giảng viên: Văn Đức Ngọ · Học Viện Công Nghệ MCI</div>
""" + o_code(9, 1060, 250, 780, 22, out=False, code="df_don = pd.DataFrame(don_hang)\ndf_don[\"thanh_tien\"] = df_don[\"gia\"] * df_don[\"so_luong\"]\ndf_don[\"thanh_tien\"].sum()", ra="")
          + """  <div class="abs mo" style="left:1090px;top:520px;font-size:26px;width:750px;line-height:1.4">Tổng doanh thu 4 đơn: một dòng tính cho cả cột, không cần vòng for.</div>
</section>
""", []))

muc = [("Mở đầu", "pandas là gì, sinh ra để làm gì", "5 phút"), ("Series", "một cột có nhãn, tính cả cột", "20 phút"),
       ("DataFrame", "tạo bảng, đọc file CSV", "25 phút"), ("Lấy và lọc", "cột, dòng, loc, điều kiện", "30 phút"),
       ("Làm sạch", "drop, trùng, ô trống", "25 phút"), ("apply, xuất file", "def, lambda, to_csv", "20 phút"),
       ("Lab", "báo cáo nhanh cho giám đốc", "15 phút")]
li = "".join(f'  <div class="num" style="left:90px;top:{236 + 100 * i}px" data-s="0" data-d="{100 * i}">{i + 1}</div>\n'
             f'  <div class="abs" style="left:180px;top:{230 + 100 * i}px" data-s="0" data-d="{100 * i}" data-a="left"><div style="font-size:36px;font-weight:800">{a} <span class="mo" style="font-size:25px;font-weight:600">· {t}</span></div><div class="mo" style="font-size:24px">{b}</div></div>\n'
             for i, (a, b, t) in enumerate(muc))
S.append((f'<section class="slide" data-title="Hôm nay học gì">\n<div class="h">Hôm nay học gì<small>2 giờ 30 phút, có 10 phút nghỉ</small></div>\n{li}'
          '  <div class="note" style="left:1250px;top:300px;width:580px" data-s="1">Dữ liệu: <span class="mono">sales_data_raw.csv</span>, 100 đơn hàng, có ô trống, dòng trùng, tên viết lộn xộn. Đặt file <b>cùng thư mục</b> với notebook.</div>\n'
          '  <div class="note" style="left:1250px;top:560px;width:580px" data-s="2">Mỗi slide có nhãn vàng <b>cell N</b>: mở notebook, làm đúng ô có dòng <span class="mono">▶ cell N</span>.</div>\n</section>\n', []))

S.append((slide("Mở đầu", "Pandas là gì", "Pandas là gì?", """
  <div class="card" style="left:90px;top:230px;width:1000px" data-s="0"><div class="lbl nhan">Định nghĩa</div><div style="font-size:38px;font-weight:800;margin-top:12px;line-height:1.3">Thư viện Python để xử lý <span class="nhan">dữ liệu dạng bảng</span></div><div class="mo" style="font-size:28px;margin-top:10px;line-height:1.4">Hàng và cột, giống một sheet Excel, nhưng điều khiển bằng code.</div></div>
  <div class="card" style="left:90px;top:520px;width:1000px" data-s="1"><div class="lbl">Ra đời</div><div style="font-size:28px;margin-top:12px;line-height:1.5">Tên lấy từ <b>panel data</b> (dữ liệu bảng). <b>Wes McKinney</b> viết từ <b>2008</b> khi làm ở một quỹ đầu tư, vì cần phân tích dữ liệu tài chính nhanh hơn Excel. <b>2009</b> mở mã nguồn, miễn phí cho mọi người.</div></div>
  <div class="card" style="left:90px;top:800px;width:1000px" data-s="2"><div class="lbl">Hôm nay</div><div style="font-size:28px;margin-top:12px;line-height:1.5">Công cụ quen thuộc nhất của <b>Data Analyst</b> dùng Python. Buổi 5 → 7 học pandas, Buổi 8 vẽ biểu đồ từ bảng pandas.</div></div>
  <table class="tb" style="left:1170px;top:250px;width:660px;font-size:26px" data-s="0">
    <tr><th></th><th>san_pham</th><th>gia</th><th>so_luong</th></tr>
    <tr><td class="mo">0</td><td>Laptop</td><td>25000000</td><td>2</td></tr>
    <tr><td class="mo">1</td><td>Chuột</td><td>350000</td><td>10</td></tr>
    <tr><td class="mo">2</td><td>Màn hình</td><td>5500000</td><td>3</td></tr>
    <tr><td class="mo">…</td><td class="mo">…</td><td class="mo">…</td><td class="mo">…</td></tr>
  </table>
  <div class="abs mo" style="left:1170px;top:640px;width:660px;font-size:26px;line-height:1.45" data-s="0">Một bảng pandas: mỗi cột một loại thông tin, mỗi dòng một đơn hàng, cột xám bên trái là nhãn dòng.</div>
""", "pandas = Python + bảng dữ liệu"), []))
S.append((slide("Mở đầu", "Pandas sinh ra để làm gì", "Pandas sinh ra để làm gì?", """
  <table class="tb" style="left:90px;top:220px;width:1740px;font-size:27px">
    <tr><th></th><th>Excel</th><th>list of dict + for (Buổi 3–4)</th><th>pandas</th></tr>
    <tr data-s="1"><td><b>Số dòng</b></td><td>tối đa 1.048.576, nặng dần</td><td>không giới hạn</td><td class="nhan"><b>hàng triệu dòng vẫn nhanh</b></td></tr>
    <tr data-s="2"><td><b>Lọc, tính tổng…</b></td><td>bấm chuột, làm tay</td><td>mỗi việc một vòng lặp</td><td class="nhan"><b>một dòng lệnh</b></td></tr>
    <tr data-s="3"><td><b>Tháng sau làm lại</b></td><td>làm lại từ đầu</td><td>chạy lại code</td><td class="nhan"><b>chạy lại code</b></td></tr>
    <tr data-s="4"><td><b>Đọc file</b></td><td>xlsx, csv</td><td>phải tự viết</td><td class="nhan"><b>read_csv, read_excel, database</b></td></tr>
  </table>
  <div class="lbl nhan" style="position:absolute;left:90px;top:700px" data-s="5">Quy trình với pandas · Buổi 5 → 7</div>
  <div class="abs" style="left:90px;top:750px;width:1740px;font-size:30px;font-weight:800;line-height:1.6" data-s="5">đọc file → xem bảng → lấy, lọc → làm sạch → <span class="mo">tính, gom nhóm (Buổi 6) → theo thời gian (Buổi 7)</span> → xuất kết quả</div>
""", "Ba cách xử lý cùng một bảng bán hàng"), []))
# ---------------------------------------------------------------- Phần 1: Series
S.append((chia("01", "Series", "Một cột dữ liệu có nhãn.", "Phần 1"), []))
S.append((slide(P1, "Nhập pandas", "Nhập pandas", o_code(1, 90, 240, 900, 34, out=False)
                + """  <div class="card" style="left:1050px;top:240px;width:780px" data-s="1"><div class="lbl nhan">Cài một lần (Terminal)</div><div class="mono" style="font-size:28px;margin-top:14px;background:#1e1f26;color:#e6e6e6;padding:14px 22px;border-radius:10px">python -m pip install pandas openpyxl</div><div class="mo" style="font-size:24px;margin-top:10px">Slide MCI ghi <span class="mono">conda install</span>: lớp mình cài Python từ python.org nên dùng pip.</div></div>
""" + badge("Làm theo cell 1"), "<span class='mono'>import pandas as pd</span>: pd là tên tắt cả thế giới dùng"), [1]))
S.append((slide(P1, "Series và DataFrame", "Hai cấu trúc chính: Series và DataFrame", hh("cau-truc", 2), "Mọi thứ trong pandas đều là một trong hai thứ này"), []))
S.append((slide(P1, "Series: một cột có nhãn", "Series: một cột có nhãn", hh("series", 4) + badge("Làm theo cell 2–4"), "Doanh thu 5 ngày trong tuần, đơn vị triệu đồng"), [2, 3, 4]))
S.append((slide(P1, "Tính cả cột cùng lúc", "Tính cả cột cùng lúc, không cần for", hh("vector", 3) + badge("Làm theo cell 5"), "Phép tính và phép so sánh đều chạy cho từng ô của cột"), [5]))
S.append((slide(P1, "Thực hành: bài 1", "Thực hành: bài 1", bai([
    ("1", "Tồn kho", 6, "Series <span class='mono'>ton_kho</span> có sẵn · In tồn của Cáp sạc, tổng tồn, mặt hàng tồn nhiều nhất · Mặt hàng nào tồn dưới 10 (True/False)")])
    + ket_qua(CELL[6][1], 90, 520, 900, 26, 2) + badge("Thực hành cell 6"), "khoảng 4 phút"), [6]))
dap_an(P1, "bài 1", 6)

# ---------------------------------------------------------------- Phần 2: DataFrame
S.append((chia("02", "DataFrame", "Nhiều Series đứng cạnh nhau thành một bảng.", "Phần 2"), []))
S.append((slide(P2, "Tạo bảng từ dict", "Tạo bảng từ dict: mỗi khóa thành một cột", hh("dict-df", 3) + badge("Làm theo cell 7")), [7]))
S.append((slide(P2, "Tạo bảng từ list of dict", "Tạo bảng từ list of dict: mỗi dict thành một dòng", hh("listdict-df", 3) + badge("Làm theo cell 8"), "don_hang: 4 đơn hàng kiểu list of dict của Buổi 3–4"), [8]))
S.append((slide(P2, "Cột mới từ phép tính", "Thêm cột mới bằng phép tính giữa hai cột", hh("cot-moi", 3) + badge("Làm theo cell 9"), "Thành tiền = giá × số lượng, tính cho cả cột một lần"), [9]))
S.append((slide(P2, "Đọc file CSV", "Đọc file CSV: dữ liệu thật", o_code(10, 90, 230, 900, 30, out=False)
                + bang_du_lieu(["Ma_Don_Hang", "Ngay_Ban", "Ten_Nhan_Vien", "Ten_San_Pham", "So_Luong", "Don_Gia"], 5, 90, 430, 1740, 23, buoc=1)
                + note("Notebook hiện đủ 11 cột, slide chỉ trích 6 cột. <span class='mono'>head()</span> xem 5 dòng đầu, <span class='mono'>tail()</span> xem 5 dòng cuối.", 1040, 230, 790, 2, 26)
                + badge("Làm theo cell 10"), "File phải nằm cùng thư mục với notebook"), [10]))
S.append((slide(P2, "Khám nhanh một bảng", "Khám nhanh một bảng: shape và info()", o_code(11, 90, 220, 1080, 22)
                + note("<span class='mono'>shape</span> = (số dòng, số cột): 100 đơn, 11 cột", 1220, 220, 610, 2, 27)
                + note("<b>Non-Null Count</b> nhỏ hơn 100 → cột đó có ô trống: Ten_Nhan_Vien, Phong_Ban, So_Luong, Chiet_Khau_Phan_Tram", 1220, 420, 610, 3, 27)
                + note("<span class='mono'>str</span> là chữ, <span class='mono'>int64</span> số nguyên, <span class='mono'>float64</span> số thực. So_Luong là float64 vì có ô trống.", 1220, 680, 610, 4, 27)
                + badge("Làm theo cell 11"), "Ba lệnh nên chạy đầu tiên mỗi khi mở một file mới"), [11]))
S.append((slide(P2, "Sai tên file, đọc Excel", "Thử lỗi: sai tên file · đọc thêm: file Excel", o_code(12, 90, 240, 1100, 26)
                + note("Đọc <b>dòng cuối</b> của lỗi: <span class='mono'>No such file or directory</span> → kiểm tra tên file và file có nằm cùng thư mục không.", 1240, 240, 590, 2, 27)
                + o_code(13, 90, 560, 1100, 26, buoc=3)
                + note("🔎 Đọc thêm: Excel dùng <span class='mono'>pd.read_excel</span>, cần cài <span class='mono'>openpyxl</span> một lần.", 1240, 560, 590, 3, 27)
                + badge("Thử lỗi cell 12–13")), [12, 13]))
S.append((slide(P2, "Thực hành: bài 2", "Thực hành: bài 2", bai([
    ("2", "Bảng có bao nhiêu đơn, 3 dòng cuối là gì?", 14, "In số đơn bằng <span class='mono'>len(df)</span> · Xem 3 dòng cuối bằng <span class='mono'>tail(3)</span>")])
    + note("Nhìn kỹ mã đơn ở 3 dòng cuối: có gì lạ? Phần 4 sẽ xử lý.", 90, 560, 1100, 2, 30)
    + badge("Thực hành cell 14"), "khoảng 3 phút"), [14]))
S.append((slide(P2, "Đáp án: bài 2", "Đáp án: bài 2", o_code(14, 90, 230, 1000, 30, out=False)
                + bang_du_lieu(["Ma_Don_Hang", "Ngay_Ban", "Ten_Nhan_Vien", "Ten_San_Pham", "Don_Gia"], 3, 90, 470, 1740, 24, buoc=1, nhan=[97, 98, 99])
                + '  <div class="cell" style="left:1120px;top:230px;width:710px" data-s="1"><div class="out" style="border-top:0;font-size:28px">Số đơn: 100</div></div>\n'
                + note("DH003, DH004, DH005 đã có ở đầu bảng: <b>dòng trùng</b>.", 90, 760, 1200, 2, 30)
                + badge("cell 14")), [14]))

# ---------------------------------------------------------------- Phần 3: lấy và lọc
S.append((chia("03", "Lấy cột, lấy dòng, lọc", "Hỏi bảng đúng câu, lấy đúng phần cần.", "Phần 3"), []))
S.append((slide(P3, "Một cột hay nhiều cột", "Một lớp ngoặc hay hai lớp ngoặc?", hh("ngoac", 2) + badge("Làm theo cell 15–16")), [15, 16]))
S.append((slide(P3, "Sai tên cột", "Thử lỗi: sai hoa/thường tên cột", o_code(17, 90, 250, 900, 30)
                + note("<span class='mono'>KeyError</span>: không có cột tên đó. Tên cột phân biệt <b>hoa/thường</b>, phải gõ đúng từng chữ.", 1040, 250, 790, 2, 28)
                + note("Không nhớ tên cột? <span class='mono'>print(list(df.columns))</span> rồi sao chép.", 1040, 500, 790, 3, 28)
                + badge("Thử lỗi cell 17")), [17]))
S.append((slide(P3, "loc: chọn dòng và cột", "loc: chọn dòng theo nhãn, cột theo tên", hh("loc", 4) + badge("Làm theo cell 18")), [18]))
S.append((slide(P3, "Lọc một điều kiện", "Lọc: điều kiện → cột True/False → giữ dòng True", hh("loc-dk", 3) + badge("Làm theo cell 19"), "Đơn nào có đơn giá trên 20 triệu?"), [19]))
S.append((slide(P3, "Nhiều điều kiện: & và |", "Nhiều điều kiện: & (và), | (hoặc)", hh("va-hoac", 4) + badge("Làm theo cell 20"), "Khách VIP mua Online"), [20]))
S.append((slide(P3, "Sửa lỗi: and với cột", "Sửa lỗi: dùng and để nối hai điều kiện", o_code(21, 90, 240, 1740, 25, out=False, code='dn_online = df[(df["Loai_Khach_Hang"] == "Doanh nghiệp") and (df["Kenh_Ban_Hang"] == "Online")]\nprint("Doanh nghiệp mua Online:", len(dn_online))')
                + note("Chạy thử, đọc dòng cuối của lỗi. Sửa thế nào?", 90, 480, 900, 1, 30)
                + '  <div class="cell" style="left:90px;top:620px;width:1740px" data-s="2"><div class="out loi" style="border-top:0;font-size:24px">ValueError: The truth value of a Series is ambiguous. Use a.empty, a.bool(), a.item(), a.any() or a.all().</div></div>\n'
                + badge("Sửa lỗi cell 21"), "Đếm đơn khách Doanh nghiệp mua Online"), [21]))
dap_an(P3, "sửa lỗi and", 21)
S.append((slide(P3, "Thực hành: bài 3", "Thực hành: bài 3", bai([
    ("3a", "iPhone ở Showroom", 22, "Lọc đơn <span class='mono'>iPhone 15 Pro</span> bán ở <span class='mono'>Showroom</span> · In số đơn · Hiện 3 cột Ma_Don_Hang, Ten_Nhan_Vien, So_Luong"),
    ("3b", "Mua nhiều hoặc giảm sâu", 22, "Đếm đơn có So_Luong từ 7 trở lên <b>hoặc</b> chiết khấu 20%")])
    + badge("Thực hành cell 22"), "khoảng 6 phút"), [22]))
dap_an(P3, "bài 3", 22)

S.append(('<section class="slide glow" data-part="Nghỉ" data-title="Nghỉ giải lao">\n  <div class="abs" style="left:90px;top:360px;font-size:110px;font-weight:800">☕ Nghỉ 10 phút</div>\n'
          '  <div class="abs mo" style="left:90px;top:540px;font-size:36px;width:1500px;line-height:1.5">Sau giờ nghỉ: dọn dẹp bảng dữ liệu bẩn. Cột rác, dòng trùng, ô trống, số lượng âm.</div>\n</section>\n', []))

# ---------------------------------------------------------------- Phần 4: làm sạch
S.append((chia("04", "Làm sạch dữ liệu", "Dữ liệu bẩn thì báo cáo sai.", "Phần 4"), []))
S.append((slide(P4, "Khám bệnh bảng", "Khám bệnh bảng: ô trống và dòng trùng", o_code(23, 90, 220, 900, 23)
                + note("<span class='mono'>isna()</span> đánh dấu ô trống là True, <span class='mono'>.sum()</span> đếm True của từng cột", 1040, 220, 790, 2, 28)
                + note("<span class='mono'>duplicated()</span>: dòng giống hệt một dòng phía trên → 5 dòng (DH001–DH005 bị chép lại ở cuối bảng)", 1040, 450, 790, 3, 28)
                + badge("Làm theo cell 23"), "Chạy trước khi sửa gì, để biết bảng bị bệnh gì"), [23]))
S.append((slide(P4, "drop: phải gán lại", "drop trả về bảng mới: quên gán lại thì như chưa làm", hh("gan-lai", 2) + badge("Làm theo cell 24"), "drop(columns=...) xóa cột · drop(index=...) xóa dòng"), [24]))
S.append((slide(P4, "Xóa dòng trùng", "Xóa dòng trùng: toàn bộ dòng, hoặc theo một cột", o_code(25, 90, 230, 1100, 25)
                + note("<span class='mono'>drop_duplicates()</span>: xóa dòng giống hệt nhau ở <b>mọi cột</b> → còn 95", 1240, 230, 590, 2, 27)
                + note("<span class='mono'>subset=\"Ma_Don_Hang\"</span>: chỉ cần trùng mã đơn là xóa (DH050 nhập 2 lần, khác ngày) → còn 94", 1240, 470, 590, 3, 27)
                + badge("Làm theo cell 25"), "Giữ dòng xuất hiện đầu tiên, xóa các dòng lặp lại phía sau"), [25]))
S.append((slide(P4, "Ô trống: dropna, fillna", "Ô trống: xóa dòng hay điền giá trị?", hh("o-trong", 3) + badge("Làm theo cell 26–27"), "Mỗi cột một quyết định, tùy nghiệp vụ"), [26, 27]))
S.append((slide(P4, "Số liệu vô lý", "Soát số liệu vô lý: số lượng âm", o_code(28, 90, 230, 1100, 27)
                + note("Không có ô trống nhưng vẫn sai: số lượng <b>âm</b> là lỗi nhập liệu", 1240, 230, 590, 2, 28)
                + note("Lọc giữ dòng hợp lệ rồi <b>gán lại</b> vào df: cách lọc của Phần 3 cũng là một cách làm sạch", 1240, 470, 590, 3, 28)
                + badge("Làm theo cell 28"), "Còn 91 đơn sạch"), [28]))

# ---------------------------------------------------------------- Phần 5: apply, to_csv
S.append((chia("05", "apply và xuất file", "Đưa từng ô qua một hàm, rồi lưu bảng sạch.", "Phần 5"), []))
S.append((slide(P5, "apply: hàm chạy trên từng ô", "apply: đưa từng ô của cột qua một hàm", hh("apply", 5) + badge("Làm theo cell 29"), "Tên nhân viên viết lộn xộn: hoa, thường, thừa khoảng trắng"), [29]))
S.append((slide(P5, "lambda: hàm viết tắt", "lambda: hàm một dòng viết tắt", hh("lambda", 3) + badge("Làm theo cell 30"), "apply(int) dùng hàm có sẵn · apply(lambda ...) dùng hàm viết tắt"), [30]))
S.append((slide(P5, "Thành tiền và loại đơn", "Thành tiền cả cột, phân loại đơn bằng def", o_code(31, 90, 220, 1240, 22)
                + note("Thành tiền: tính bằng phép toán trên cột, <b>không cần apply</b>", 1370, 220, 460, 2, 27)
                + note("Phân loại có <span class='mono'>if/elif</span> nhiều dòng → viết <span class='mono'>def</span> rồi <span class='mono'>apply</span>", 1370, 470, 460, 3, 27)
                + badge("Làm theo cell 31"), "Lớn: từ 100 triệu · Vừa: từ 20 triệu · Nhỏ: còn lại"), [31]))
S.append((slide(P5, "Xuất file to_csv", "Xuất bảng sạch: to_csv", o_code(32, 90, 230, 1240, 24)
                + note("<span class='mono'>index=False</span>: không ghi cột nhãn 0, 1, 2… vào file. Quên thì đọc lại sẽ thừa cột <span class='mono'>Unnamed: 0</span>", 1370, 230, 460, 2, 27)
                + note("Đọc lại file vừa ghi để chắc chắn: 91 dòng × 13 cột", 1370, 560, 460, 3, 27)
                + badge("Làm theo cell 32"), "File sạch dùng cho báo cáo, Excel, hoặc buổi sau"), [32]))

# ---------------------------------------------------------------- Lab
S.append((chia("🧪", "Lab: báo cáo nhanh cho giám đốc", "Dùng bảng df đã làm sạch: Thanh_Tien, Loai_Don.", "Lab"), []))
S.append((slide(LAB, "Lab: yêu cầu", "Lab: 4 câu hỏi của giám đốc", bai([
    ("L1", "Tổng quan", 33, "Tổng doanh thu, số đơn, trung bình mỗi đơn"),
    ("L2", "Khách VIP", 34, "Doanh thu VIP mua Online và VIP mua qua Đại lý"),
    ("L3", "Một nhân viên", 35, "Trần Thị Bình: số đơn, doanh thu, số đơn loại Lớn"),
    ("L4 ⭐", "Xuất danh sách", 36, "Đơn Lớn của khách VIP, 4 cột, ra file <span class='mono'>don_vip_lon.csv</span>")], 250, 1100)
    + ket_qua("\n".join(CELL[c][1] for c in (33, 34, 35, 36)), 1240, 250, 590, 24, 5)
    + badge("Lab cell 33–36"), "15 phút · chạy hết các ô Phần 4–5 trước"), [33, 34, 35, 36]))
for k, c in enumerate((33, 34, 35, 36), 1):
    S.append((loi_giai(LAB, f"Lời giải L{k}", [c]), [c]))

# ---------------------------------------------------------------- tổng kết
S.append(("""<section class="slide" data-part="Tổng kết" data-title="Tổng kết">
<div class="h">Tổng kết Buổi 5</div>
  <table class="tb" style="left:90px;top:220px;width:1100px;font-size:26px">
    <tr><th>Việc</th><th>Lệnh</th></tr>
    <tr><td>Tạo</td><td class="mono">pd.Series · pd.DataFrame(dict / list of dict)</td></tr>
    <tr><td>Đọc, xem</td><td class="mono">read_csv · head · tail · shape · info</td></tr>
    <tr><td>Lấy</td><td class="mono">df["a"] · df[["a", "b"]] · df.loc[dòng, cột]</td></tr>
    <tr><td>Lọc</td><td class="mono">df[df["a"] &gt; x] · &amp; · | · ( )</td></tr>
    <tr><td>Làm sạch</td><td class="mono">drop · drop_duplicates · isna · dropna · fillna</td></tr>
    <tr><td>Biến đổi, xuất</td><td class="mono">cột × cột · apply · lambda · to_csv</td></tr>
  </table>
  <div class="card" style="left:1250px;top:220px;width:580px;height:700px;border-color:var(--nhan)" data-s="1" data-a="right">
    <div class="lbl nhan">3 điều nhớ nhất hôm nay</div>
    <ul style="margin-top:14px"><li data-s="1">Phép tính trên cột chạy cho <b>cả cột</b>, không cần for</li><li data-s="2">Lọc = cột True/False, giữ dòng True · <span class='mono'>&amp;</span> <span class='mono'>|</span> và ngoặc tròn</li><li data-s="3"><span class='mono'>drop</span>, <span class='mono'>fillna</span>… trả về bảng mới: <b>phải gán lại</b></li></ul>
    <div class="mo" style="font-size:24px;margin-top:24px" data-s="4">Buổi sau: groupby. "Doanh thu từng nhân viên" chỉ còn một dòng.</div>
  </div>
</section>
""", []))
S.append(("""<section class="slide glow" data-part="Tổng kết" data-title="Kết thúc">
  <div class="abs" style="left:90px;top:300px;font-size:110px;font-weight:800">Cảm ơn cả lớp</div>
  <div class="card" style="left:90px;top:480px;width:1100px;height:220px">
    <div class="lbl">Gõ vào chat Zoom</div>
    <div style="font-size:36px;font-weight:600;margin-top:16px;line-height:1.4">1 điều bạn thích nhất hôm nay, và 1 điều còn mơ hồ.<br><span class="mo" style="font-size:28px;font-weight:400">GV giải đáp đầu buổi sau.</span></div>
  </div>
  <div class="abs" style="left:90px;top:780px;font-size:32px;line-height:1.5;width:1700px"><span class="lbl nhan">Buổi sau</span><br>Gom nhóm: groupby, agg, pivot table. Báo cáo theo nhân viên, theo kênh, theo tháng.</div>
</section>
""", []))

# ---------------------------------------------------------------- ghép
dau = B4[:B4.index("<body")]
dau = re.sub(r"<title>.*?</title>", "<title>Python LV1 · Buổi 5 · Pandas: đọc, lọc, làm sạch · bản hoạt hình</title>", dau)
duoi = """</div>
<script src="../../../_chung/slide_engine/hoat_hinh.js"></script>
<script src="b5_slide_files/hoat_hinh.js"></script>
<script src="../../../_chung/slide_engine/code.js"></script>
<script src="../../../_chung/slide_engine/engine.js"></script>
</body></html>
"""
noi = dau + '<body data-label="Python LV1 · Buổi 5 · GV: Văn Đức Ngọ">\n<div id="stage">\n\n' + "\n".join(s for s, _ in S) + duoi
(DAY / "b5_slide.html").write_text(noi, encoding="utf-8")

ban_do = {}
for i, (_, cells) in enumerate(S, 1):
    for c in cells:
        ban_do.setdefault(str(c), i)
(Path(__file__).parent / "b5_cell_slide.json").write_text(json.dumps(ban_do, indent=1), encoding="utf-8")
print("Đã ghi b5_slide.html:", len(S), "slide")
