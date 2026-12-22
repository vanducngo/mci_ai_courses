"""Dựng b7_slide.html: deck Buổi 7 bản hoạt hình (datetime, timedelta, to_datetime/.dt, lọc theo thời gian, resample/shift/date_range).

Lấy <head> từ ../buoi_4/b4_slide_v3.html, code và kết quả của ô notebook từ b7_thuchanh_trenlop_giangvien.ipynb.
Hoạt hình ở b7_slide_files/hoat_hinh.js. Ghi thêm src/b7_cell_slide.json (cell → slide) để b7_tao_notebook.py gắn "· slide M".

Chạy:  python b7_tao_notebook.py && python b7_tao_slide.py && python b7_tao_notebook.py
(script này không cần pandas; b7_tao_notebook.py thì cần)
"""
import html
import json
import re
from pathlib import Path

DAY = Path(__file__).resolve().parents[1]
B4 = (DAY.parent / "buoi_4" / "b4_slide_v3.html").read_text(encoding="utf-8")
NB = json.loads((DAY / "b7_thuchanh_trenlop_giangvien.ipynb").read_text(encoding="utf-8"))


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



P1, P2, P3, P4, LAB = "Phần 1 · datetime", "Phần 2 · to_datetime", "Phần 3 · lọc theo thời gian", "Phần 4 · resample", "Lab"
S = []   # (html, [các cell của slide])

# ---------------------------------------------------------------- mở đầu
S.append(("""<section class="slide glow" data-title="Bìa: Buổi 7">
  <div class="abs lbl nhan" style="left:90px;top:250px;font-size:26px">Python LV1 · Buổi 7</div>
  <div class="abs" style="left:86px;top:292px;font-size:88px;font-weight:800;line-height:1.1;width:970px">Dữ liệu ngày giờ</div>
  <div class="abs mo" style="left:90px;top:520px;width:930px;font-size:32px;line-height:1.4">Khách mua vào tháng nào, thứ mấy, mấy giờ? Cộng trừ ngày, lọc theo kỳ, gom theo tháng.</div>
  <div class="abs mo" style="left:90px;top:820px;font-size:26px">Giảng viên: Văn Đức Ngọ · Học Viện Công Nghệ MCI</div>
""" + o_code(8, 1060, 250, 780, 26) + """  <div class="abs mo" style="left:1060px;top:600px;font-size:26px;width:780px;line-height:1.4">Ngày trừ ngày ra số ngày trễ hạn: việc kế toán làm mỗi tháng.</div>
</section>
""", []))

muc = [("Khởi động", "chuỗi ngày không cộng được", "5 phút"), ("datetime", "một thời điểm, cộng trừ ngày, đọc và in ngày", "30 phút"),
       ("to_datetime và .dt", "cả cột ngày giờ trong pandas", "25 phút"), ("Lọc theo thời gian", "3 cách, một cái bẫy", "25 phút"),
       ("resample", "gom theo tháng, so với tháng trước, tạo lịch", "30 phút"), ("Lab", "khi nào khách mua?", "25 phút")]
li = "".join(f'  <div class="num" style="left:90px;top:{246 + 112 * i}px" data-s="0" data-d="{100 * i}">{i + 1}</div>\n'
             f'  <div class="abs" style="left:180px;top:{240 + 112 * i}px" data-s="0" data-d="{100 * i}" data-a="left"><div style="font-size:37px;font-weight:800">{a} <span class="mo" style="font-size:25px;font-weight:600">· {t}</span></div><div class="mo" style="font-size:25px">{b}</div></div>\n'
             for i, (a, b, t) in enumerate(muc))
S.append((f'<section class="slide" data-title="Hôm nay học gì">\n<div class="h">Hôm nay học gì<small>2 giờ 30 phút, có 10 phút nghỉ</small></div>\n{li}'
          '  <div class="note" style="left:1250px;top:300px;width:580px" data-s="1">Dữ liệu: <span class="mono">hoa_don_uk.csv</span>, <b>40.077 hóa đơn</b> thật của một cửa hàng quà tặng online ở Anh, 12/2009 → 12/2011, tiền bảng Anh (£).</div>\n'
          '  <div class="note" style="left:1250px;top:580px;width:580px" data-s="2">Mỗi slide có nhãn vàng <b>cell N</b>: mở notebook, làm đúng ô có dòng <span class="mono">▶ cell N</span>.</div>\n</section>\n', []))

S.append((slide("Khởi động", "Khởi động: hạn thanh toán", "Khởi động: hạn thanh toán sau 30 ngày",
                o_code(1, 90, 230, 1000, 32)
                + note("Chuỗi chỉ là chữ: Python không biết <span class='mono'>\"15/12/2010\"</span> là ngày, càng không biết tháng 12 có 31 ngày.", 1140, 230, 690, 2)
                + note("Hôm nay: biến chữ thành <b>ngày</b>, rồi cộng trừ, lọc theo kỳ, gom theo tháng, thứ, giờ.", 1140, 470, 690, 3)
                + badge("Thử lỗi cell 1"), "Hóa đơn ngày 15/12/2010, khách được trả chậm 30 ngày"), [1]))

# ---------------------------------------------------------------- Phần 1: datetime
S.append((chia("01", "datetime và timedelta", "Một thời điểm, một khoảng thời gian.", "Phần 1"), []))
S.append((slide(P1, "datetime: hộp nhiều ngăn", "datetime: một thời điểm, nhiều ngăn", hh("datetime-hop", 3) + badge("Làm theo cell 2–3"), "Cell 2 nạp thư viện: from datetime import datetime, timedelta"), [2, 3]))
S.append((slide(P1, "strptime và strftime", "Đọc chuỗi thành ngày, in ngày ra chuỗi", hh("ma-dinh-dang", 3) + badge("Làm theo cell 4–5"), "strptime: string → time · strftime: time → string"), [4, 5]))
S.append((slide(P1, "Lỗi định dạng", "Thử lỗi: định dạng không khớp chuỗi", o_code(6, 90, 230, 1740, 32)
                + note("Định dạng nói <span class='mono'>%m</span> đứng đầu, tức tháng là <b>15</b>: không có tháng 15 nên báo lỗi.", 90, 520, 840, 2)
                + note("Đọc lỗi: <span class='mono'>does not match format</span> = chuỗi và mã định dạng không khớp. Đặt chồng hai cái lên nhau mà so.", 990, 520, 840, 3)
                + badge("Thử lỗi cell 6")), [6]))
S.append((slide(P1, "timedelta", "timedelta: cộng trừ ngày trên trục thời gian", hh("truc-thoi-gian", 3) + badge("Làm theo cell 7–8"), "Hạn thanh toán và số ngày trễ"), [7, 8]))
S.append((slide(P1, "Thực hành: bài 1", "Thực hành: bài 1", bai([
    ("1", "Hạn thanh toán và số ngày trễ", 9, "Hóa đơn ngày <span class='mono'>\"28/01/2011\"</span> (chuỗi), trả chậm <b>45 ngày</b> · in hạn dạng dd/mm/yyyy kèm tên thứ · khách trả ngày 20/03/2011 thì trễ bao nhiêu ngày?")])
    + ket_qua(CELL[9][1], 90, 520, 900, 30, 2) + badge("Thực hành cell 9"), "khoảng 6 phút · đọc chuỗi bằng strptime, cộng timedelta, trừ hai ngày"), [9]))
dap_an(P1, "bài 1", 9)

# ---------------------------------------------------------------- Phần 2: to_datetime
S.append((chia("02", "to_datetime và .dt", "Cả cột ngày giờ trong pandas.", "Phần 2"), []))
S.append((slide(P2, "Đọc hóa đơn", "40.077 hóa đơn: cột ngày đang là chữ", o_code(10, 90, 205, 1740, 24)
                + note("Mỗi dòng là <b>một hóa đơn</b> · <span class='mono'>invoice_date</span> kiểu <b>str</b>: đọc từ CSV thì cái gì không phải số đều là chữ · <span class='mono'>customer_id</span> là số thực (13085.0) vì có ô trống: khách không đăng nhập.", 90, 850, 1740, 2, 27)
                + badge("Làm theo cell 10")), [10]))
S.append((slide(P2, "Lỗi .dt trên cột chữ", "Thử lỗi: cột chữ chưa có .dt", o_code(11, 90, 230, 1740, 30)
                + note("<span class='mono'>.dt</span> chỉ dùng được với cột <b>ngày giờ</b>. Cột còn là chữ thì phải đổi kiểu trước.", 90, 520, 1000, 2)
                + badge("Thử lỗi cell 11")), [11]))
S.append((slide(P2, "to_datetime và .dt", "to_datetime đổi cả cột, .dt lấy phần cho cả cột", hh("to-datetime", 3) + badge("Làm theo cell 12–14"), "Cell 13 tách thêm cột thang · cell 14 thêm thang_nam bằng .dt.strftime(\"%Y-%m\")"), [12, 13, 14]))
S.append((slide(P2, "groupby theo năm", "Có cột nam rồi thì groupby như Buổi 6", o_code(15, 90, 230, 1000, 30)
                + note("2010 và 2011 gần bằng nhau, khoảng 9,8 triệu £.", 1140, 230, 690, 2)
                + note("Đừng so năm 2009 (chỉ có tháng 12) hay năm 2011 (dừng ở 09/12) với cả năm 2010: <b>kỳ phải bằng nhau</b> mới so.", 1140, 420, 690, 3)
                + badge("Làm theo cell 15")), [15]))
S.append((slide(P2, "Thực hành: bài 2", "Thực hành: bài 2", bai([
    ("2", "Dữ liệu kéo dài bao lâu?", 16, "Hóa đơn đầu tiên và cuối cùng là lúc nào (<span class='mono'>min</span>, <span class='mono'>max</span> của <span class='mono'>invoice_date</span>)? Hai mốc cách nhau bao nhiêu ngày?")])
    + ket_qua(CELL[16][1], 90, 520, 900, 30, 2) + badge("Thực hành cell 16"), "khoảng 4 phút · ngày trừ ngày như Phần 1, giờ áp dụng cho cột"), [16]))
dap_an(P2, "bài 2", 16)

# ---------------------------------------------------------------- Phần 3: lọc theo thời gian
S.append((chia("03", "Lọc theo thời gian", "Ba cách, một cái bẫy.", "Phần 3"), []))
S.append((slide(P3, "Cách 1: điều kiện trên cột", "Cách 1: điều kiện trên cột nam, thang", o_code(17, 90, 230, 1150, 30)
                + note("Giống lọc Buổi 5: hai điều kiện nối bằng <span class='mono'>&amp;</span>, mỗi điều kiện trong ngoặc tròn.", 1290, 230, 540, 2, 27)
                + note("Tháng 11/2010 gần <b>1,46 triệu £</b>, khoảng 15% doanh thu cả năm: mùa mua quà Giáng sinh.", 1290, 470, 540, 3, 27)
                + badge("Làm theo cell 17")), [17]))
S.append((slide(P3, "Cách 2 và cái bẫy", "Cách 2: khoảng ngày · lỗi im lặng", hh("bay-ngay", 2) + badge("Sửa lỗi cell 18"), "Chạy thử cell 18: lọc quý 1/2011 được bao nhiêu hóa đơn?"), [18]))
S.append((slide(P3, "Cách 3: ngày làm index", "Cách 3: ngày làm index, loc bằng chuỗi", hh("loc-chuoi", 3) + badge("Làm theo cell 19"), "Gọn nhất, và Phần 4 cần đúng bảng hd_ts này"), [19]))
S.append((slide(P3, "Thực hành: bài 3", "Thực hành: bài 3", bai([
    ("3", "Tháng đầu lên hệ thống", 20, "Tháng 12/2009 có bao nhiêu hóa đơn, bao nhiêu khách (<span class='mono'>customer_id</span>, <span class='mono'>nunique</span>), doanh thu bao nhiêu (làm tròn)? Cách lọc nào cũng được")])
    + ket_qua(CELL[20][1], 90, 520, 1100, 30, 2) + badge("Thực hành cell 20"), "khoảng 5 phút"), [20]))
dap_an(P3, "bài 3", 20)
S.append(('<section class="slide glow" data-part="Nghỉ" data-title="Nghỉ giải lao">\n  <div class="abs" style="left:90px;top:360px;font-size:110px;font-weight:800">☕ Nghỉ 10 phút</div>\n'
          '  <div class="abs mo" style="left:90px;top:540px;font-size:36px;width:1500px;line-height:1.5">Sau giờ nghỉ: gom 40.000 hóa đơn thành từng tháng, so mỗi tháng với tháng trước, tạo lịch ngày.</div>\n</section>\n', []))

# ---------------------------------------------------------------- Phần 4: resample
S.append((chia("04", "resample, shift, date_range", "Gom theo khung thời gian.", "Phần 4"), []))
S.append((slide(P4, "resample theo tháng", "resample: gom theo khung thời gian", hh("resample", 3) + badge("Làm theo cell 21"), "Cần index là ngày: dùng hd_ts của Phần 3"), [21]))
S.append((slide(P4, "resample theo ngày", "resample theo ngày: ngày trống vẫn có dòng", o_code(22, 90, 220, 1000, 28)
                + note("<span class='mono'>count()</span> đếm số hóa đơn mỗi ngày. Ngày không bán vẫn hiện, ra <b>0</b>: groupby thì không có dòng đó.", 1140, 220, 690, 2, 27)
                + note("135 ngày không có hóa đơn: hầu hết là <b>thứ Bảy</b> và kỳ nghỉ lễ cuối năm. Lab sẽ thấy rõ.", 1140, 470, 690, 3, 27)
                + badge("Làm theo cell 22")), [22]))
S.append((slide(P4, "shift: so với tháng trước", "shift: so mỗi tháng với tháng trước", hh("shift", 2) + badge("Làm theo cell 23"), "Tăng trưởng tháng sau so với tháng trước, như cột % trong Excel"), [23]))
S.append((slide(P4, "date_range", "date_range: tạo một dãy ngày đều nhau", o_code(24, 90, 220, 1000, 28)
                + note("Một ngày bắt đầu, <span class='mono'>periods</span> bao nhiêu ngày, <span class='mono'>freq</span> bước nhảy: <span class='mono'>\"D\"</span> ngày · <span class='mono'>\"W\"</span> tuần · <span class='mono'>\"MS\"</span> đầu tháng.", 1140, 220, 690, 2, 27)
                + note("Dùng làm lịch giao hàng, lịch nhắc nợ, hay khung ngày đủ để ghép số liệu vào.", 1140, 470, 690, 3, 27)
                + badge("Làm theo cell 24")), [24]))
S.append((slide(P4, "Thực hành: bài 4", "Thực hành: bài 4", bai([
    ("4", "Doanh thu theo quý", 25, "<span class='mono'>resample(\"QE\")</span> trên <span class='mono'>total_amount</span>, làm tròn · quý nào cao nhất (<span class='mono'>idxmax</span>)?")])
    + badge("Thực hành cell 25"), "khoảng 5 phút · giống resample theo tháng, chỉ đổi chữ khung"), [25]))
dap_an(P4, "bài 4", 25)

# ---------------------------------------------------------------- Lab
S.append((chia("🧪", "Lab: khi nào khách mua?", "Giám đốc cần biết để xếp ca kho và chạy quảng cáo.", "Lab"), []))
S.append((slide(LAB, "Lab: yêu cầu", "Lab: khi nào khách mua?", bai([
    ("L1", "Theo năm", 26, "doanh_thu, so_hoa_don, so_khach theo <span class='mono'>nam</span>"),
    ("L2", "Ngày vàng", 27, "Tổng doanh thu theo <span class='mono'>thu</span>, xếp giảm dần"),
    ("L3", "Giờ vàng", 28, "Số hóa đơn theo <span class='mono'>gio</span>, 3 giờ đông nhất"),
    ("L4 ⭐", "So cùng kỳ", 29, "pivot_table dòng <span class='mono'>thang</span>, cột <span class='mono'>nam</span> · tháng 11/2011 tăng bao nhiêu % so với 11/2010?")], 250, 1740)
    + badge("Lab cell 26–29"), "25 phút · mở notebook xem kết quả dự kiến từng ô"), [26, 27, 28, 29]))
for k, c in enumerate((26, 27, 28, 29), 1):
    S.append((loi_giai(LAB, f"Lời giải L{k}", [c]), [c]))
S.append((slide(LAB, "Gửi giám đốc", "Đọc số: gửi giám đốc", ""
                + note("<b>Mùa:</b> tháng 10–11 cao nhất năm, tháng 11/2011 tăng 2,7% so với cùng kỳ: tăng ca kho từ tháng 10.", 90, 230, 1740, 1, 32)
                + note("<b>Thứ:</b> thứ Năm và thứ Ba bán tốt nhất, thứ Bảy gần như nghỉ (khách chủ yếu là cửa hàng, doanh nghiệp).", 90, 400, 1740, 2, 32)
                + note("<b>Giờ:</b> 12h, 13h, 14h đông nhất: gửi email quảng cáo khoảng 11h để đón đầu.", 90, 570, 1740, 3, 32)
                + note("Ô <span class='mono'>NaN</span> trong bảng cùng kỳ là <b>không có dữ liệu</b>, không phải bán được 0.", 90, 740, 1740, 4, 28, "note"),
                "Mỗi câu một con số lấy từ L1 → L4"), []))

# ---------------------------------------------------------------- tổng kết
S.append(("""<section class="slide" data-part="Tổng kết" data-title="Tổng kết">
<div class="h">Tổng kết Buổi 7</div>
  <table class="tb" style="left:90px;top:210px;width:1100px;font-size:23px">
    <tr><th>Muốn</th><th>Viết</th></tr>
    <tr><td>Một thời điểm</td><td class="mono">datetime(2010, 12, 15, 9, 30)</td></tr>
    <tr><td>Chuỗi ↔ ngày</td><td class="mono">strptime(s, "%d/%m/%Y") · d.strftime(...)</td></tr>
    <tr><td>Cộng, trừ ngày</td><td class="mono">d + timedelta(days=30) · (d2 - d1).days</td></tr>
    <tr><td>Cả cột thành ngày</td><td class="mono">pd.to_datetime(hd["cot"])</td></tr>
    <tr><td>Lấy phần cho cả cột</td><td class="mono">.dt.year · .dt.hour · .dt.day_name()</td></tr>
    <tr><td>Lọc theo kỳ</td><td class="mono">&gt;= "đầu kỳ" &amp; &lt; "đầu kỳ sau" · loc["2010-11"]</td></tr>
    <tr><td>Gom theo tháng</td><td class="mono">hd_ts["cot"].resample("ME").sum()</td></tr>
    <tr><td>So với kỳ trước</td><td class="mono">cot.shift(1)</td></tr>
  </table>
  <div class="card" style="left:1250px;top:210px;width:580px;height:720px;border-color:var(--nhan)" data-s="1" data-a="right">
    <div class="lbl nhan">3 điều nhớ nhất hôm nay</div>
    <ul style="margin-top:14px"><li data-s="1">Đọc từ CSV, cột ngày là <b>chữ</b>: <span class='mono'>to_datetime</span> trước rồi mới <span class='mono'>.dt</span></li><li data-s="2"><span class='mono'>"2011-03-31"</span> là <b>0 giờ</b>: lọc bằng <span class='mono'>&lt; ngày đầu kỳ sau</span></li><li data-s="3"><span class='mono'>resample</span> = groupby theo <b>khung thời gian</b></li></ul>
    <div class="mo" style="font-size:24px;margin-top:24px" data-s="4">Buổi sau: vẽ biểu đồ từ chính các bảng hôm nay.</div>
  </div>
</section>
""", []))
S.append(("""<section class="slide glow" data-part="Tổng kết" data-title="Kết thúc">
  <div class="abs" style="left:90px;top:300px;font-size:110px;font-weight:800">Cảm ơn cả lớp</div>
  <div class="card" style="left:90px;top:480px;width:1100px;height:220px">
    <div class="lbl">Gõ vào chat Zoom</div>
    <div style="font-size:36px;font-weight:600;margin-top:16px;line-height:1.4">1 điều bạn thích nhất hôm nay, và 1 điều còn mơ hồ.<br><span class="mo" style="font-size:28px;font-weight:400">GV giải đáp đầu buổi sau.</span></div>
  </div>
  <div class="abs" style="left:90px;top:780px;font-size:32px;line-height:1.5;width:1700px"><span class="lbl nhan">Buổi sau</span><br>Vẽ biểu đồ với matplotlib và seaborn: doanh thu theo tháng, theo giờ thành hình.</div>
</section>
""", []))

# ---------------------------------------------------------------- ghép
dau = B4[:B4.index("<body")]
dau = re.sub(r"<title>.*?</title>", "<title>Python LV1 · Buổi 7 · dữ liệu ngày giờ · bản hoạt hình</title>", dau)
duoi = """</div>
<script src="../../../_chung/slide_engine/hoat_hinh.js"></script>
<script src="b7_slide_files/hoat_hinh.js"></script>
<script src="../../../_chung/slide_engine/code.js"></script>
<script src="../../../_chung/slide_engine/engine.js"></script>
</body></html>
"""
noi = dau + '<body data-label="Python LV1 · Buổi 7 · GV: Văn Đức Ngọ">\n<div id="stage">\n\n' + "\n".join(s for s, _ in S) + duoi
(DAY / "b7_slide.html").write_text(noi, encoding="utf-8")

ban_do = {}
for i, (_, cells) in enumerate(S, 1):
    for c in cells:
        ban_do.setdefault(str(c), i)
(Path(__file__).parent / "b7_cell_slide.json").write_text(json.dumps(ban_do, indent=1), encoding="utf-8")
print("Đã ghi b7_slide.html:", len(S), "slide")
