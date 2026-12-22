"""Dựng b6_slide.html: deck Buổi 6 bản hoạt hình (groupby, agg, apply theo nhóm, pivot_table).

Lấy <head> từ ../buoi_4/b4_slide_v3.html, code và kết quả của ô notebook từ b6_thuchanh_trenlop_giangvien.ipynb.
Hoạt hình ở b6_slide_files/hoat_hinh.js. Ghi thêm src/b6_cell_slide.json (cell → slide) để b6_tao_notebook.py gắn "· slide M".

Chạy:  python b6_tao_notebook.py && python b6_tao_slide.py && python b6_tao_notebook.py
(script này không cần pandas; b6_tao_notebook.py thì cần)
"""
import html
import json
import re
from pathlib import Path

DAY = Path(__file__).resolve().parents[1]
B4 = (DAY.parent / "buoi_4" / "b4_slide_v3.html").read_text(encoding="utf-8")
NB = json.loads((DAY / "b6_thuchanh_trenlop_giangvien.ipynb").read_text(encoding="utf-8"))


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


P1, P2, P3, P4, LAB = "Phần 1 · groupby", "Phần 2 · agg", "Phần 3 · apply theo nhóm", "Phần 4 · pivot_table", "Lab"
S = []   # (html, [các cell của slide])

# ---------------------------------------------------------------- mở đầu
S.append(("""<section class="slide glow" data-title="Bìa: Buổi 6">
  <div class="abs lbl nhan" style="left:90px;top:250px;font-size:26px">Python LV1 · Buổi 6</div>
  <div class="abs" style="left:86px;top:292px;font-size:88px;font-weight:800;line-height:1.1;width:970px">Gom nhóm: groupby, agg, pivot table</div>
  <div class="abs mo" style="left:90px;top:620px;width:930px;font-size:32px;line-height:1.4">Từ 5.000 dòng đơn hàng ra báo cáo theo ngành, theo kênh, theo tháng.</div>
  <div class="abs mo" style="left:90px;top:820px;font-size:26px">Giảng viên: Văn Đức Ngọ · Học Viện Công Nghệ MCI</div>
""" + o_code(3, 1060, 250, 780, 26) + """  <div class="abs mo" style="left:1060px;top:560px;font-size:26px;width:780px;line-height:1.4">Doanh thu từng nhân viên: một dòng, bao nhiêu nhân viên cũng được.</div>
</section>
""", []))

muc = [("Khởi động", "lọc từng người thì mệt", "5 phút"), ("groupby", "tách → tính → gộp", "35 phút"),
       ("agg", "nhiều chỉ số, đặt tên cột", "25 phút"), ("apply theo nhóm", "top N, điền ô trống theo nhóm", "25 phút"),
       ("pivot_table", "bảng chéo như Excel", "30 phút"), ("Lab", "báo cáo năm 2024 SmartTech", "20 phút")]
li = "".join(f'  <div class="num" style="left:90px;top:{246 + 112 * i}px" data-s="0" data-d="{100 * i}">{i + 1}</div>\n'
             f'  <div class="abs" style="left:180px;top:{240 + 112 * i}px" data-s="0" data-d="{100 * i}" data-a="left"><div style="font-size:37px;font-weight:800">{a} <span class="mo" style="font-size:25px;font-weight:600">· {t}</span></div><div class="mo" style="font-size:25px">{b}</div></div>\n'
             for i, (a, b, t) in enumerate(muc))
S.append((f'<section class="slide" data-title="Hôm nay học gì">\n<div class="h">Hôm nay học gì<small>2 giờ 30 phút, có 10 phút nghỉ</small></div>\n{li}'
          '  <div class="note" style="left:1250px;top:300px;width:580px" data-s="1">Dữ liệu: bảng nhỏ <b>8 đơn</b> gõ trong notebook để thấy cơ chế, rồi <span class="mono">smarttech_sales.csv</span> <b>5.000 đơn</b> năm 2024 để làm thật.</div>\n'
          '  <div class="note" style="left:1250px;top:580px;width:580px" data-s="2">Mỗi slide có nhãn vàng <b>cell N</b>: mở notebook, làm đúng ô có dòng <span class="mono">▶ cell N</span>.</div>\n</section>\n', []))

S.append((slide("Khởi động", "Khởi động: lọc từng người", "Khởi động: doanh thu từng nhân viên",
                o_code(1, 90, 220, 1000, 22) + o_code(2, 1130, 220, 700, 24)
                + note("Cách Buổi 5: lọc từng người rồi cộng. 3 người là 3 lần lọc.<br>Công ty <b>50 nhân viên</b>, cần theo cả tháng, cả kênh thì sao?", 1130, 500, 700, 2)
                + badge("Làm theo cell 1–2"), "Doanh thu tính bằng triệu đồng"), [1, 2]))

# ---------------------------------------------------------------- Phần 1: groupby
S.append((chia("01", "groupby", "Tách theo nhóm, tính từng nhóm, gộp lại.", "Phần 1"), []))
S.append((slide(P1, "Tách → tính → gộp", "groupby: tách → tính → gộp", hh("tach-tinh-gop", 3) + badge("Làm theo cell 3"), "Ba bước pandas làm hộ, mình chỉ viết một dòng"), [3]))
S.append((slide(P1, "Đổi phép tính", "Đổi phép tính: mean, count, max…", o_code(4, 90, 220, 1000, 24)
                + note("Chỉ đổi chữ cuối: <span class='mono'>sum</span> tổng · <span class='mono'>mean</span> trung bình · <span class='mono'>count</span> số dòng · <span class='mono'>max</span>, <span class='mono'>min</span>", 1140, 220, 690, 2, 28)
                + note("Đổi cột nhóm cũng vậy: dòng cuối nhóm theo <b>kênh</b>, lấy đơn lớn nhất của mỗi kênh", 1140, 500, 690, 3, 28)
                + badge("Làm theo cell 4")), [4]))
S.append((slide(P1, "Nhóm theo 2 cột", "Nhóm theo 2 cột: nhãn 2 tầng, rồi bảng phẳng", hh("nhom-2-cot", 3) + badge("Làm theo cell 5–6"), "Doanh thu từng nhân viên ở từng kênh"), [5, 6]))
S.append((slide(P1, "Sắp xếp: sort_values", "Sắp xếp kết quả: sort_values", o_code(7, 90, 230, 1100, 28)
                + note("<span class='mono'>sort_values(\"cột\")</span> xếp tăng dần, thêm <span class='mono'>ascending=False</span> để xếp giảm dần", 1240, 230, 590, 2, 28)
                + note("Nhãn dòng (1, 2, 5…) đi theo dòng của nó, không đánh số lại. Kết quả groupby một cột (Series) thì không cần tên cột: <span class='mono'>.sort_values(ascending=False)</span>", 1240, 470, 590, 3, 27)
                + badge("Làm theo cell 7"), "Báo cáo nào cũng nên xếp: cái quan trọng nhất ở trên cùng"), [7]))
S.append((slide(P1, "Dữ liệu thật SmartTech", "Dữ liệu thật: 5.000 đơn SmartTech", o_code(8, 90, 220, 1740, 26)
                + note("Tiền trong file tính bằng <b>nghìn đồng</b>. Chia 1000 ra cột <span class='mono'>Doanh_Thu_Trieu</span> cho dễ đọc.", 90, 720, 860, 2, 28)
                + note("Cột hay dùng để nhóm: <span class='mono'>Category</span> ngành · <span class='mono'>Channel</span> kênh · <span class='mono'>Customer_Segment</span> nhóm khách · <span class='mono'>Month</span> tháng", 990, 720, 840, 3, 28)
                + badge("Làm theo cell 8")), [8]))
S.append((slide(P1, "Doanh thu theo ngành, lỗi mean", "Doanh thu theo ngành · thử lỗi: mean cả bảng", o_code(9, 90, 210, 1000, 26)
                + o_code(10, 90, 640, 1000, 26, buoc=3)
                + note("Báo cáo ngành: nhóm → tổng, rồi xếp giảm dần → làm tròn. Điện thoại dẫn đầu, hơn 91 tỷ.", 1140, 220, 690, 2, 28)
                + note("Không chọn cột thì pandas tính trung bình <b>mọi cột</b>, gặp cột chữ (Order_ID, Channel…) là báo lỗi. Luôn chọn cột trước: <span class='mono'>[\"cột\"]</span>", 1140, 640, 690, 4, 27)
                + badge("cell 9–10")), [9, 10]))
S.append((slide(P1, "Thực hành: bài 1", "Thực hành: bài 1", bai([
    ("1a", "Số đơn mỗi kênh", 11, "Nhóm theo <span class='mono'>Channel</span>, đếm <span class='mono'>Order_ID</span>"),
    ("1b", "Doanh thu mỗi nhóm khách", 11, "Nhóm theo <span class='mono'>Customer_Segment</span>, tổng <span class='mono'>Doanh_Thu_Trieu</span>, xếp giảm dần, làm tròn")])
    + ket_qua(CELL[11][1], 90, 560, 900, 26, 3) + badge("Thực hành cell 11"), "khoảng 6 phút"), [11]))
dap_an(P1, "bài 1", 11)

# ---------------------------------------------------------------- Phần 2: agg
S.append((chia("02", "agg: nhiều chỉ số cùng lúc", "Một báo cáo, nhiều cột, tên cột do mình đặt.", "Phần 2"), []))
S.append((slide(P2, "agg với list phép tính", "agg: nhiều phép tính cho một cột", o_code(12, 90, 230, 1000, 28)
                + note("<span class='mono'>.agg([\"sum\", \"mean\", \"count\"])</span>: mỗi phép tính thành một cột", 1140, 230, 690, 2, 28)
                + note("Đọc báo cáo: Phụ kiện bán nhiều đơn (1253) nhưng mỗi đơn chỉ 2,8 triệu, Laptop ít đơn hơn nhưng 68,7 triệu mỗi đơn", 1140, 460, 690, 3, 28)
                + badge("Làm theo cell 12")), [12]))
S.append((slide(P2, "agg đặt tên cột", "agg đặt tên: tên_mới=(\"cột\", \"phép_tính\")", hh("agg-ten", 4) + badge("Làm theo cell 13"), "Báo cáo ngành hàng: mỗi cột tính trên một cột gốc khác nhau"), [13]))
S.append((slide(P2, "Hàm tự viết trong agg", "Hàm tự viết trong agg · describe theo nhóm", o_code(14, 90, 220, 1000, 24)
                + note("Hàm nhận <b>cả cột giá của một ngành</b>, trả về <b>một số</b>. Đưa tên hàm vào list, không có ngoặc tròn.", 1140, 220, 690, 2, 27)
                + o_code(15, 90, 620, 1000, 23, buoc=3)
                + note("🔎 <span class='mono'>describe()</span>: 8 chỉ số thống kê một lúc (đếm, trung bình, độ lệch, nhỏ nhất, các mốc 25–50–75%, lớn nhất)", 1140, 620, 690, 3, 27)
                + badge("Làm theo cell 14–15")), [14, 15]))
S.append((slide(P2, "Thực hành: bài 2", "Thực hành: bài 2", bai([
    ("2", "Báo cáo theo nhóm khách", 16, "Nhóm theo <span class='mono'>Customer_Segment</span>, 4 cột: <span class='mono'>doanh_thu</span> (tổng), <span class='mono'>so_don</span> (đếm Order_ID), <span class='mono'>don_tb</span> (trung bình doanh thu), <span class='mono'>giam_tb</span> (trung bình Discount_Pct) · xếp doanh_thu giảm dần, làm tròn 1 chữ số")])
    + ket_qua(CELL[16][1], 90, 560, 1100, 28, 2) + badge("Thực hành cell 16"), "khoảng 7 phút · làm giống slide agg đặt tên cột"), [16]))
dap_an(P2, "bài 2", 16)
S.append(('<section class="slide glow" data-part="Nghỉ" data-title="Nghỉ giải lao">\n  <div class="abs" style="left:90px;top:360px;font-size:110px;font-weight:800">☕ Nghỉ 10 phút</div>\n'
          '  <div class="abs mo" style="left:90px;top:540px;font-size:36px;width:1500px;line-height:1.5">Sau giờ nghỉ: mỗi nhóm không chỉ trả về một số, mà trả về cả một bảng nhỏ. Rồi bảng chéo như Excel.</div>\n</section>\n', []))

# ---------------------------------------------------------------- Phần 3: apply theo nhóm
S.append((chia("03", "apply theo nhóm", "Mỗi nhóm trả về một bảng nhỏ.", "Phần 3"), []))
S.append((slide(P3, "apply: top 2 mỗi ngành", "apply: 2 đơn lớn nhất của mỗi ngành", hh("apply-top", 4) + badge("Làm theo cell 17"), "Hàm nhận bảng con của một nhóm, trả về bảng con đã lọc"), [17]))
S.append((slide(P3, "Truyền tham số, reset_index", "Truyền thêm tham số · đưa tên nhóm về thành cột", o_code(18, 90, 220, 1140, 25)
                + note("Tham số thêm của hàm viết <b>sau tên hàm</b>: <span class='mono'>apply(top, n=1, cot=\"Quantity\")</span>. Một hàm top dùng cho mọi cột.", 1270, 220, 560, 2, 27)
                + note("<span class='mono'>reset_index(level=0)</span>: đưa tầng nhãn ngoài cùng (tên nhóm) về thành cột thường", 1270, 520, 560, 3, 27)
                + badge("Làm theo cell 18"), "Đơn có số lượng lớn nhất của mỗi kênh"), [18]))
S.append((slide(P3, "Điền ô trống theo nhóm", "Điền ô trống theo trung bình của nhóm", hh("dien-nhom", 3) + badge("Làm theo cell 19"), "Buổi 5 điền một giá trị cho cả cột. Giờ mỗi nhóm một giá trị"), [19]))
S.append((slide(P3, "Thực hành: bài 3", "Thực hành: bài 3", bai([
    ("3", "Khách mua số lượng lớn", 20, "2 đơn có <span class='mono'>Quantity</span> lớn nhất của mỗi <span class='mono'>Customer_Segment</span> · dùng lại hàm top · chỉ hiện Order_ID, Category, Quantity")])
    + badge("Thực hành cell 20"), "khoảng 6 phút"), [20]))
dap_an(P3, "bài 3", 20)

# ---------------------------------------------------------------- Phần 4: pivot
S.append((chia("04", "pivot_table", "Bảng chéo: dòng một chiều, cột một chiều.", "Phần 4"), []))
S.append((slide(P4, "pivot_table", "pivot_table: từ bảng dọc sang bảng chéo", hh("pivot", 3) + badge("Làm theo cell 21–22"), "Giống PivotTable trong Excel: kéo nhân viên vào Rows, kênh vào Columns"), [21, 22]))
S.append((slide(P4, "Sửa lỗi im lặng: aggfunc", "Sửa lỗi im lặng: số sai mà không báo lỗi", hh("pivot-mean", 2) + badge("Sửa lỗi cell 23"), "Chạy thử cell 23, so ô An × Online với dữ liệu"), [23]))
S.append((slide(P4, "Pivot dữ liệu thật", "Pivot dữ liệu thật: doanh thu ngành × kênh", o_code(24, 90, 230, 1150, 26)
                + note("Ngành nào cũng bán Online nhiều hơn Cửa hàng. Dòng và cột <b>All</b> là tổng: cả năm khoảng 190,6 tỷ.", 1280, 230, 550, 2, 28)
                + badge("Làm theo cell 24")), [24]))
S.append((slide(P4, "count và mean trong pivot", "aggfunc khác: đếm đơn, trung bình chiết khấu", o_code(25, 90, 210, 820, 24)
                + o_code(26, 960, 210, 870, 24, buoc=3)
                + note("<span class='mono'>\"count\"</span>: số đơn mỗi tháng mỗi kênh. Tháng nào Online cũng nhiều đơn hơn.", 960, 560, 870, 2, 27)
                + note("<span class='mono'>\"mean\"</span> hợp với tỷ lệ %: cộng các % lại thì vô nghĩa", 960, 700, 870, 4, 27)
                + badge("Làm theo cell 25–26")), [25, 26]))
S.append((slide(P4, "Thực hành: bài 4", "Thực hành: bài 4", bai([
    ("4", "Ngành × nhóm khách", 27, "Bảng chéo doanh thu (triệu) <span class='mono'>Category</span> × <span class='mono'>Customer_Segment</span>, có dòng và cột tổng, làm tròn · Ngành nào khách VIP chi nhiều nhất?")])
    + badge("Thực hành cell 27"), "khoảng 6 phút"), [27]))
dap_an(P4, "bài 4", 27)

# ---------------------------------------------------------------- Lab
S.append((chia("🧪", "Lab: báo cáo năm 2024", "Giám đốc SmartTech cần 4 bảng.", "Lab"), []))
S.append((slide(LAB, "Lab: yêu cầu", "Lab: báo cáo năm 2024 của SmartTech", bai([
    ("L1", "Theo tháng", 28, "doanh_thu, so_don theo <span class='mono'>Month</span> · in tháng cao nhất"),
    ("L2", "Tháng × kênh", 29, "Bảng chéo doanh thu · tháng nào Cửa hàng bán hơn Online?"),
    ("L3", "Đơn lớn nhất", 30, "Đơn lớn nhất của mỗi nhóm khách, dùng hàm top"),
    ("L4 ⭐", "Báo cáo ngành, xuất file", 31, "doanh_thu, so_don, don_tb · xếp giảm dần · <span class='mono'>to_csv</span>")], 250, 1740)
    + badge("Lab cell 28–31"), "20 phút · mở notebook xem kết quả dự kiến từng ô"), [28, 29, 30, 31]))
for k, c in enumerate((28, 29, 30, 31), 1):
    S.append((loi_giai(LAB, f"Lời giải L{k}", [c]), [c]))

# ---------------------------------------------------------------- tổng kết
S.append(("""<section class="slide" data-part="Tổng kết" data-title="Tổng kết">
<div class="h">Tổng kết Buổi 6</div>
  <table class="tb" style="left:90px;top:220px;width:1100px;font-size:25px">
    <tr><th>Muốn</th><th>Viết</th></tr>
    <tr><td>1 chỉ số theo nhóm</td><td class="mono">df.groupby("nhom")["cot"].sum()</td></tr>
    <tr><td>Nhóm 2 cột, bảng phẳng</td><td class="mono">groupby(["a", "b"], as_index=False)</td></tr>
    <tr><td>Sắp xếp</td><td class="mono">sort_values("cot", ascending=False)</td></tr>
    <tr><td>Nhiều chỉ số, đặt tên</td><td class="mono">agg(ten=("cot", "sum"), ...)</td></tr>
    <tr><td>Mỗi nhóm một bảng nhỏ</td><td class="mono">groupby("nhom").apply(top, n=2)</td></tr>
    <tr><td>Bảng chéo</td><td class="mono">pivot_table(index, columns, values, aggfunc)</td></tr>
  </table>
  <div class="card" style="left:1250px;top:220px;width:580px;height:700px;border-color:var(--nhan)" data-s="1" data-a="right">
    <div class="lbl nhan">3 điều nhớ nhất hôm nay</div>
    <ul style="margin-top:14px"><li data-s="1">groupby = <b>tách</b> → <b>tính</b> → <b>gộp</b>, tên nhóm thành nhãn</li><li data-s="2"><span class='mono'>agg</span>: mỗi nhóm một số · <span class='mono'>apply</span>: mỗi nhóm một bảng nhỏ</li><li data-s="3">pivot không ghi <span class='mono'>aggfunc</span> là tính <b>trung bình</b></li></ul>
    <div class="mo" style="font-size:24px;margin-top:24px" data-s="4">Buổi sau: ngày giờ. Bán chạy nhất thứ mấy, giờ nào?</div>
  </div>
</section>
""", []))
S.append(("""<section class="slide glow" data-part="Tổng kết" data-title="Kết thúc">
  <div class="abs" style="left:90px;top:300px;font-size:110px;font-weight:800">Cảm ơn cả lớp</div>
  <div class="card" style="left:90px;top:480px;width:1100px;height:220px">
    <div class="lbl">Gõ vào chat Zoom</div>
    <div style="font-size:36px;font-weight:600;margin-top:16px;line-height:1.4">1 điều bạn thích nhất hôm nay, và 1 điều còn mơ hồ.<br><span class="mo" style="font-size:28px;font-weight:400">GV giải đáp đầu buổi sau.</span></div>
  </div>
  <div class="abs" style="left:90px;top:780px;font-size:32px;line-height:1.5;width:1700px"><span class="lbl nhan">Buổi sau</span><br>Dữ liệu ngày giờ: doanh thu theo thứ trong tuần, theo giờ, so sánh cùng kỳ năm trước.</div>
</section>
""", []))

# ---------------------------------------------------------------- ghép
dau = B4[:B4.index("<body")]
dau = re.sub(r"<title>.*?</title>", "<title>Python LV1 · Buổi 6 · groupby, agg, pivot table · bản hoạt hình</title>", dau)
duoi = """</div>
<script src="../../../_chung/slide_engine/hoat_hinh.js"></script>
<script src="b6_slide_files/hoat_hinh.js"></script>
<script src="../../../_chung/slide_engine/code.js"></script>
<script src="../../../_chung/slide_engine/engine.js"></script>
</body></html>
"""
noi = dau + '<body data-label="Python LV1 · Buổi 6 · GV: Văn Đức Ngọ">\n<div id="stage">\n\n' + "\n".join(s for s, _ in S) + duoi
(DAY / "b6_slide.html").write_text(noi, encoding="utf-8")

ban_do = {}
for i, (_, cells) in enumerate(S, 1):
    for c in cells:
        ban_do.setdefault(str(c), i)
(Path(__file__).parent / "b6_cell_slide.json").write_text(json.dumps(ban_do, indent=1), encoding="utf-8")
print("Đã ghi b6_slide.html:", len(S), "slide")
