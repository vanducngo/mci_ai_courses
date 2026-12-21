"""Dựng b4_slide_v3.html: deck Buổi 4 bản hoạt hình (while, hàm, phạm vi biến, 2 bài tổng hợp).

Lấy <head> từ ../buoi_3/b3_slide_v3.html, vài slide tĩnh (bìa, hoa hồng, dây chuyền, kết thúc) từ b4_slide_v2.html,
code của ô notebook từ b4_thuchanh_trenlop_giangvien.ipynb. Hoạt hình ở b4_slide_files/hoat_hinh.js.
Ghi thêm src/b4_cell_slide.json (cell → slide) để b4_tao_notebook.py gắn "· slide M" vào nhãn ô.

Chạy:  python b4_tao_notebook.py && python b4_tao_slide.py && python b4_tao_notebook.py
"""
import html
import json
import re
from pathlib import Path

DAY = Path(__file__).resolve().parents[1]
V2 = (DAY / "b4_slide_v2.html").read_text(encoding="utf-8")
B3 = (DAY.parent / "buoi_3" / "b3_slide_v3.html").read_text(encoding="utf-8")
NB = json.loads((DAY / "b4_thuchanh_trenlop_giangvien.ipynb").read_text(encoding="utf-8"))

CELL = {}
for c in NB["cells"]:
    if c["cell_type"] != "code":
        continue
    src = "".join(c["source"]).split("\n")
    so = int(re.match(r"# ▶ cell (\d+)", src[0]).group(1))
    CELL[so] = ("\n".join(src[2:]), "".join(c["outputs"][0]["text"]).rstrip("\n") if c["outputs"] else "")

e = lambda s: html.escape(s, quote=False)


def cu(title):
    return re.search(r'<section class="slide[^"]*"[^>]*data-title="' + re.escape(title) + r'".*?</section>', V2, re.S).group(0)


def badge(t):
    return f'  <div class="thbadge">{t}</div>\n'


def o_code(so, left, top, width, fs=30, out=True, buoc=1, code=None):
    code = code or CELL[so][0]
    ra = CELL[so][1]
    s = f'  <div class="cell" style="left:{left}px;top:{top}px;width:{width}px">\n    <div class="in"><i>[{so}]</i><pre class="py" style="font-size:{fs}px">\n{e(code)}\n</pre></div>\n'
    if out and ra:
        s += f'    <div class="out" data-s="{buoc}" style="font-size:{fs * .9:.1f}px">{e(ra)}</div>\n'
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


def loi_giai(part, ten, cells):
    code = "\n\n".join(CELL[c][0] for c in cells)
    ra = "\n".join(CELL[c][1] for c in cells if CELL[c][1])
    nc, no = code.count("\n") + 1, ra.count("\n") + 1
    fs = min(30, int(740 / (1.5 * nc + 1.31 * no)))
    body = (f'  <div class="cell" style="left:90px;top:220px;width:1740px">\n    <div class="in"><i>[{cells[0]}]</i><pre class="py" style="font-size:{fs}px">\n{e(code)}\n</pre></div>\n'
            f'    <div class="out" data-s="1" style="font-size:{fs * .9:.1f}px">{e(ra)}</div>\n  </div>\n')
    nhan = f"cell {cells[0]}" if len(cells) == 1 else f"cell {cells[0]}–{cells[-1]}"
    return slide(part, ten, ten, body + badge(nhan))


def dap_an(part, ten, c):
    """Slide đáp án đặt ngay sau slide đề: code hiện trước, bấm nữa mới hiện kết quả."""
    S.append((loi_giai(part, "Đáp án: " + ten, [c]), [c]))


def de(cau, y_dong, goi_y):
    """Đề bài ở nấc 0 của slide hoạt hình, biến mất khi bấm hiện code (khớp sauDe trong hoat_hinh.js)."""
    li = "".join(f'<li style="margin-bottom:16px">{x}</li>' for x in y_dong)
    return (f'  <div class="card" style="left:90px;top:250px;width:1120px" data-s="0" data-until="1">\n    <div class="lbl nhan">Đề bài · tự làm trước</div>\n'
            f'    <div style="font-size:40px;font-weight:700;line-height:1.4;margin:18px 0 22px">{cau}</div>\n    <ul style="font-size:32px;line-height:1.45">{li}</ul>\n  </div>\n'
            f'  <div class="note" style="left:1260px;top:250px;width:570px;font-size:29px;line-height:1.5" data-s="0" data-until="1"><b>Gợi ý</b><br>{goi_y}</div>\n')


P1, P2, P3, P4 = "Phần 1 · Vòng lặp while", "Phần 2 · Hàm", "Phần 3 · Phạm vi biến và luồng xử lý", "Phần 4 · Bài tổng hợp"
S = []   # (html, [các cell của slide])

# ---------------------------------------------------------------- mở đầu
bia = cu("Bìa: Buổi 4")
bia = bia.replace("Comprehension, hàm và lambda", "while, hàm và phạm vi biến")
bia = bia.replace("Đóng gói công thức thành hàm, rồi ráp thành một hệ thống nhỏ.", "Lặp đến khi đạt mục tiêu, đóng gói công thức thành hàm. Buổi cuối của Python cơ bản.")
S.append((bia, []))

muc = [("Khởi động", "ôn for với list of dict", "8 phút"), ("Vòng lặp while", "lặp đến khi đạt · break, continue", "30 phút"),
       ("Hàm", "def, tham số, return", "35 phút"), ("Phạm vi biến, luồng xử lý", "cục bộ, toàn cục, hàm gọi hàm", "25 phút"),
       ("2 bài tổng hợp", "hoa hồng bậc thang · xử lý đơn hàng", "37 phút")]
li = "".join(f'  <div class="num" style="left:90px;top:{246 + 116 * i}px" data-s="0" data-d="{100 * i}">{i + 1}</div>\n'
             f'  <div class="abs" style="left:180px;top:{240 + 116 * i}px" data-s="0" data-d="{100 * i}" data-a="left"><div style="font-size:38px;font-weight:800">{a} <span class="mo" style="font-size:26px;font-weight:600">· {t}</span></div><div class="mo" style="font-size:25px">{b}</div></div>\n'
             for i, (a, b, t) in enumerate(muc))
S.append((f'<section class="slide" data-title="Hôm nay học gì">\n<div class="h">Hôm nay học gì<small>2 giờ 30 phút, có 10 phút nghỉ</small></div>\n{li}'
          '  <div class="note" style="left:1320px;top:420px;width:510px" data-s="1">Buổi cuối của Python cơ bản. Mỗi slide có nhãn vàng <b>cell N</b>: mở notebook, làm đúng ô có dòng <span class="mono">▶ cell N</span>.</div>\n</section>\n', []))

kd_code = "\n".join(CELL[1][0].split("\n")[:7])
S.append((slide("Khởi động", "Khởi động: ôn for", "Khởi động: kho hàng là một list of dict",
                f'  <div class="cell" style="left:90px;top:250px;width:900px">\n    <div class="in"><i>[1]</i><pre class="py" style="font-size:28px">\n{e(kd_code)}\n</pre></div>\n  </div>\n'
                + bai([("a", "Sản phẩm sắp hết", 1, "In tên các sản phẩm tồn dưới 5 cái"),
                       ("b", "Tổng giá trị tồn kho", 1, "Cộng giá × tồn của mọi sản phẩm (mẫu cộng dồn)")], 250, 790, 1040)
                + ket_qua(CELL[1][1], 1040, 640, 790, 26, 3)
                + badge("Thực hành cell 1"), "8 phút · mỗi dict là một dòng, mỗi khóa là một cột"), [1]))
dap_an("Khởi động", "khởi động", 1)

# ---------------------------------------------------------------- Phần 1: while
S.append((chia("01", "Vòng lặp while", "Lặp khi điều kiện còn đúng.", "Phần 1"), []))
S.append((slide(P1, "while: hỏi, làm, hỏi lại", "while: hỏi, làm, hỏi lại", de("Mỗi tháng để dành 3 triệu. Bao lâu thì đủ 20 triệu?",
                   ["In ra số tiền đang có sau <b>từng tháng</b>", "Đủ tiền thì dừng, in tổng số tháng"],
                   "Chưa biết trước số vòng → dùng <span class='mono'>while</span><br>Cần 2 biến bắt đầu từ 0: tiền đang có, số tháng<br>Lặp khi tiền đang có còn <b>nhỏ hơn</b> mục tiêu")
                + hh("while", 9) + badge("Thử làm cell 2"), "Để dành 3 triệu mỗi tháng, bao lâu đủ 20 triệu?"), [2]))
loi3 = 'dem = 5\nwhile dem &gt; 0:\n    print(dem)\nprint("Bắt đầu khuyến mãi!")'
S.append((slide(P1, "for hay while? Lặp vô hạn", "for hay while?", f"""  <table class="tb" style="left:90px;top:250px;width:1740px;font-size:32px">
    <tr><th></th><th>for</th><th>while</th></tr>
    <tr data-s="1"><td>Lặp khi</td><td>còn phần tử trong list, dict…</td><td>điều kiện còn đúng</td></tr>
    <tr data-s="2"><td>Biết trước số vòng?</td><td><b class="xanh">Có</b> (bằng số phần tử)</td><td><b class="do">Không</b>, lặp đến khi đạt</td></tr>
    <tr data-s="3"><td>Ví dụ</td><td>cộng tiền 100 đơn hàng</td><td>bao lâu đủ tiền, hết ngân sách</td></tr>
  </table>
  <div class="cell" style="left:90px;top:680px;width:900px" data-s="4"><div class="in"><i>[3]</i><pre class="py" style="font-size:28px">
{loi3}
</pre></div></div>
  <div class="note" style="left:1030px;top:680px;width:800px;font-size:28px" data-s="4" data-until="5">Đếm ngược 5 → 1 rồi báo khuyến mãi. Code này chạy <b>mãi không dừng</b>. Vì sao? Đừng chạy, hãy tìm lỗi trước.</div>
  <div class="note do" style="left:1030px;top:680px;width:800px;font-size:28px" data-s="5" data-a="right">Đếm ngược mà <span class="mono">dem</span> không bao giờ giảm → điều kiện mãi đúng → <b>lặp vô hạn</b>. Lỡ chạy thì bấm <b>Interrupt</b>.</div>
""" + badge("Sửa lỗi cell 3")), [3]))
dap_an(P1, "sửa lỗi lặp vô hạn", 3)
S.append((slide(P1, "Thực hành: bài 1", "Thực hành: bài 1", bai([
    ("1", "Ngân sách quảng cáo", 4, "25 triệu, mỗi ngày tiêu 3 triệu · Không đủ 1 ngày thì dừng · In số ngày chạy và tiền dư")])
    + ket_qua(CELL[4][1], 90, 560, 900, 30, 2) + badge("Thực hành cell 4"), "khoảng 6 phút · sau khi sửa xong cell 3"), [4]))
dap_an(P1, "bài 1", 4)
S.append((slide(P1, "break và continue", "break và continue", hh("break-continue", 4) + badge("Làm theo cell 5"), "continue: bỏ qua vòng này · break: thoát hẳn"), [5]))
S.append((slide(P1, "while True + break", "while True: lặp mãi, thoát bằng break", de("Khách nhập mã giảm giá, được thử tối đa 3 lần.",
                   ["Mã đúng là <span class='mono'>SALE50</span>", "Đúng mã: báo giảm 50% rồi dừng ngay", "Sai mã: báo sai, cho nhập lại", "Sai đủ 3 lần: báo khóa mã rồi dừng"],
                   "Các lần khách gõ có sẵn trong list <span class='mono'>cac_lan_nhap</span><br>Dùng <span class='mono'>while True</span>, biến <span class='mono'>lan</span> đếm số lần<br>Có 2 chỗ cần <span class='mono'>break</span>")
                + hh("while-true", 5) + badge("Thử làm cell 6"), "Khách nhập mã giảm giá, sai 3 lần thì khóa"), [6]))
S.append((slide(P1, "Thực hành: bài 2", "Thực hành: bài 2", bai([
    ("2", "Lãi kép", 7, "Gửi 100 triệu, lãi 6%/năm · Lặp đến khi số dư từ 150 triệu · In số dư từng năm")])
    + ket_qua(CELL[7][1], 90, 520, 900, 26, 2) + badge("Thực hành cell 7"), "khoảng 6 phút"), [7]))
dap_an(P1, "bài 2", 7)

# ---------------------------------------------------------------- Phần 2: hàm
S.append((chia("02", "Hàm", "Viết một lần, gọi nhiều lần.", "Phần 2"), []))
S.append((slide(P2, "Hàm như một cái máy", "Hàm như một cái máy", hh("ham-may", 5), "Tham số là khe nhận nguyên liệu, return là cửa ra kết quả"), []))
S.append((slide(P2, "def lắp máy, gọi mới chạy", "def là lắp máy, gọi thì máy mới chạy", hh("def-goi", 8) + badge("Làm theo cell 8"), "Máy chào hỏi: bỏ tên vào khe, ra lời chào"), [8]))
S.append((slide(P2, "Đối số vào tham số", "Đối số đi vào tham số theo thứ tự", hh("tra-ve", 5) + badge("Làm theo cell 9"), "Lời gọi hàm được thay bằng giá trị return"), [9]))
S.append((slide(P2, "print khác return", "print khác return", hh("print-return", 4) + badge("Làm theo cell 10"), "print: nói cho người xem · return: đưa kết quả về cho code dùng tiếp"), [10]))
S.append((slide(P2, "return kết thúc hàm ngay", "return kết thúc hàm ngay", hh("return-dung", 4) + badge("Làm theo cell 11"), "Xét từ mức cao xuống thấp, gặp return là ra"), [11]))
S.append((slide(P2, "Tham số mặc định, trả nhiều giá trị", "Tham số mặc định · trả về nhiều giá trị", o_code(12, 90, 240, 1060, 25)
               + '  <div class="note" style="left:1190px;top:240px;width:640px;font-size:27px" data-s="2" data-a="right"><span class="mono">thue=8</span>: không truyền thì dùng 8. Tham số có mặc định đặt <b>sau</b> tham số thường.</div>\n'
               + '  <div class="note" style="left:1190px;top:470px;width:640px;font-size:27px" data-s="3" data-a="right"><span class="mono">return a, b, c</span> trả về một tuple. Nhận bằng nhiều biến: <span class="mono">tong, cao, thap = ...</span></div>\n'
               + badge("Làm theo cell 12"), "Hai cách dùng hàm sẽ gặp trong bài tổng hợp"), [12]))
S.append((slide(P2, "Đoán xem: vì sao ra None?", "Đoán xem: vì sao ra None?", hh("thieu-return", 5) + badge("Sửa lỗi cell 13"), "Lỗi hay gặp nhất khi mới viết hàm"), [13]))
S.append((slide(P2, "Thực hành: bài 3–4", "Thực hành: bài 3–4", bai([
    ("3", "Tỷ lệ chuyển đổi", 14, "Hàm <span class='mono'>ty_le_chuyen_doi(so_don, so_truy_cap)</span> trả về %, làm tròn 2 chữ số · Truy cập bằng 0 thì trả về 0"),
    ("4", "Phí ship", 15, "Hàm <span class='mono'>phi_ship(tien_don)</span>: từ 500k → 0, từ 200k → 20k, còn lại 35k · Dùng for in phí ship cả danh sách")])
    + badge("Thực hành cell 14–15"), "khoảng 11 phút"), [14, 15]))
dap_an(P2, "bài 3", 14)
dap_an(P2, "bài 4", 15)
S.append(('<section class="slide glow" data-part="Nghỉ" data-title="Nghỉ giải lao">\n  <div class="abs" style="left:90px;top:360px;font-size:110px;font-weight:800">☕ Nghỉ 10 phút</div>\n'
          '  <div class="abs mo" style="left:90px;top:540px;font-size:36px;width:1500px;line-height:1.5">Sau giờ nghỉ: biến trong hàm sống ở đâu, và chương trình chạy theo thứ tự nào khi gọi hàm.</div>\n</section>\n', []))

# ---------------------------------------------------------------- Phần 3: phạm vi biến
S.append((chia("03", "Phạm vi biến và luồng xử lý", "Mỗi lần gọi, hàm có một phòng riêng.", "Phần 3"), []))
S.append((slide(P3, "Biến cục bộ sống trong hàm", "Biến cục bộ: sống trong hàm", hh("pham-vi", 5) + badge("Làm theo cell 16"), "Hàm chạy xong, phòng đóng, biến trong phòng mất"), [16]))
S.append((slide(P3, "Gán trong hàm tạo biến mới", "Gán trong hàm: tạo biến mới, trùng tên", hh("gan-trong-ham", 5) + badge("Làm theo cell 17"), "Biến bên ngoài không bị đổi"), [17]))
S.append((slide(P3, "Vào qua tham số, ra qua return", "Muốn đổi giá trị: return rồi gán lại", hh("tang-gia", 6) + badge("Làm theo cell 18"), "Vào qua tham số, ra qua return"), [18]))
S.append((slide(P3, "Luồng xử lý: đoán thứ tự in", "Luồng xử lý: đoán thứ tự in", hh("luong", 6) + badge("Đoán rồi chạy cell 19"), "Gọi hàm: nhảy vào, chạy hết, quay về đúng chỗ gọi"), [19]))
S.append((slide(P3, "Hàm gọi hàm", "Hàm gọi hàm", hh("goi-ham", 5) + badge("Làm theo cell 20"), "Chia bài tính đơn hàng thành 3 hàm nhỏ"), [20]))
S.append((slide(P3, "Thực hành: bài 5", "Thực hành: bài 5", bai([
    ("5", "Báo cáo sản phẩm", 21, "<span class='mono'>doanh_thu(gia, sl)</span> · <span class='mono'>loi_nhuan(gia, gia_von, sl)</span> dùng lại doanh_thu · <span class='mono'>bao_cao(ten, gia, gia_von, sl)</span> in 1 dòng")])
    + ket_qua(CELL[21][1], 90, 600, 1400, 30, 2) + badge("Thực hành cell 21"), "khoảng 8 phút · làm giống slide hàm gọi hàm"), [21]))
dap_an(P3, "bài 5", 21)

# ---------------------------------------------------------------- Phần 4: tổng hợp
S.append((chia("04", "Hai bài tổng hợp", "Dùng hết: if, list, dict, for, while, hàm.", "Phần 4"), []))
hh_bt = cu("Hoa hồng bậc thang").replace('data-part="Dự án 1 · Hoa hồng"', f'data-part="{P4}"').replace("Dự án 1: hoa hồng lũy tiến", "Bài tổng hợp 1: hoa hồng bậc thang")
S.append((hh_bt, []))
h2 = CELL[24][1].split("\n")
S.append((slide(P4, "Bài tổng hợp 1: yêu cầu", "Bài tổng hợp 1: yêu cầu", bai([
    ("H1", "Hàm tính hoa hồng", 23, "<span class='mono'>tinh_hoa_hong(doanh_thu)</span> · if/elif theo bậc · thử 80tr, 150tr, 520tr"),
    ("H2", "Bảng cả 10 người", 24, "for in từng người · cộng dồn tổng quỹ · tìm người cao nhất, không dùng max()"),
    ("H3 ⭐", "Bao lâu đạt 10 triệu?", 25, "Bình có 80tr, mỗi tuần thêm 15tr · while gọi hàm H1")], 250, 900)
    + ket_qua("\n".join(h2[-2:]) + "\n" + CELL[25][1].replace(", hoa hồng", ",\nhoa hồng"), 1030, 250, 800, 24, 4)
    + badge("Bài tổng hợp cell 22–25"), "17 phút · chạy cell 22 (dữ liệu) trước"), [22, 23, 24, 25]))
S.append((loi_giai(P4, "Lời giải H1", [23]), [23]))
S.append((loi_giai(P4, "Lời giải H2", [24]), [24]))
S.append((loi_giai(P4, "Lời giải H3", [25]), [25]))
dc = cu("Dự án 2: bốn hàm nối nhau").replace('data-part="Dự án 2 · Xử lý đơn hàng"', f'data-part="{P4}"').replace('data-title="Dự án 2: bốn hàm nối nhau"', 'data-title="Bài tổng hợp 2: bốn hàm nối nhau"').replace("Dự án 2: dây chuyền xử lý đơn hàng", "Bài tổng hợp 2: dây chuyền xử lý đơn hàng")
S.append((dc, []))
S.append((slide(P4, "Bài tổng hợp 2: yêu cầu", "Bài tổng hợp 2: yêu cầu", bai([
    ("Q1", "Đọc một dòng", 27, "<span class='mono'>doc_don(dong)</span> → dict đã làm sạch, đúng kiểu · thiếu trường → None"),
    ("Q2", "Tính tiền", 28, "<span class='mono'>tinh_tien(don)</span> = đơn giá × số lượng × (100 − giảm) / 100"),
    ("Q3", "Tách hợp lệ / lỗi", 29, "<span class='mono'>xu_ly(du_lieu)</span> trả về 2 list · gặp lỗi thì continue"),
    ("Q4 ⭐", "Báo cáo", 30, "<span class='mono'>in_bao_cao(hop_le, loi)</span> · doanh thu theo ngành, xếp cao → thấp")], 250, 900)
    + ket_qua(CELL[30][1], 1030, 250, 800, 24, 5)
    + badge("Bài tổng hợp cell 26–30"), "20 phút · chạy cell 26 (dữ liệu) trước"), [26, 27, 28, 29, 30]))
S.append((loi_giai(P4, "Lời giải Q1", [27]), [27]))
S.append((loi_giai(P4, "Lời giải Q2", [28]), [28]))
S.append((loi_giai(P4, "Lời giải Q3", [29]), [29]))
S.append((loi_giai(P4, "Lời giải Q4", [30]), [30]))

# ---------------------------------------------------------------- tổng kết
S.append(("""<section class="slide" data-part="Tổng kết" data-title="Tổng kết">
<div class="h">Tổng kết Python cơ bản</div>
  <table class="tb" style="left:90px;top:220px;width:1100px;font-size:27px">
    <tr><th>Chủ đề</th><th>Nhớ</th></tr>
    <tr><td>Chuỗi, kiểu</td><td class="mono">strip · split · replace · int · f-string</td></tr>
    <tr><td>Điều kiện</td><td class="mono">if / elif / else · and / or</td></tr>
    <tr><td>Cấu trúc</td><td class="mono">list · tuple · set · dict · list of dict</td></tr>
    <tr><td>Lặp</td><td class="mono">for · while · break · continue</td></tr>
    <tr><td>Hàm</td><td class="mono">def · tham số · return</td></tr>
    <tr><td>Phạm vi</td><td>cục bộ, toàn cục · hàm gọi hàm</td></tr>
  </table>
  <div class="card" style="left:1250px;top:220px;width:580px;height:700px;border-color:var(--nhan)" data-s="1" data-a="right">
    <div class="lbl nhan">3 điều nhớ nhất hôm nay</div>
    <ul style="margin-top:14px"><li data-s="1"><span class='mono'>while</span> phải có dòng làm điều kiện thành sai</li><li data-s="2">Muốn dùng kết quả → <span class='mono'>return</span>, không phải <span class='mono'>print</span></li><li data-s="3">Vào qua <b>tham số</b>, ra qua <b>return</b></li></ul>
    <div class="mo" style="font-size:24px;margin-top:24px" data-s="4">Đã xong phần Python cơ bản. Buổi sau: Pandas.</div>
  </div>
</section>
""", []))
S.append(("""<section class="slide" data-part="Tổng kết" data-title="Bài tập về nhà">
<div class="h">Bài tập về nhà<small>File <span class="mono">B4_BTVN_TenHocVien.ipynb</span> · nộp trước Buổi 5</small></div>
  <div class="abs" style="left:90px;top:250px;width:1740px;font-size:40px;font-weight:800">Một bài, khoảng 1 tiếng: theo dõi công nợ khách hàng</div>
  <div class="abs mo" style="left:90px;top:312px;width:1740px;font-size:29px">Sổ công nợ có 15 khách. Sếp cần biết thu về bao nhiêu, ai phụ trách và hôm nay gọi ai trước.</div>
  <ol class="steps gon" style="left:90px;top:380px;width:1740px">
    <li class="on"><b>1</b>Viết 2 hàm theo quy định công ty<small>Tính phí trễ hạn 0%, 1%, 3%, 5% (khách VIP giảm một nửa) · xếp mức nhắc nợ</small></li>
    <li class="on"><b>2</b>Lập báo cáo bằng một vòng for<small>Bỏ qua khách đã trả đủ · phí và số phải thu từng khách · tổng phải thu</small></li>
    <li class="on"><b>3</b>Chia việc cho nhân viên<small>Tổng phải thu theo từng nhân viên · danh sách gọi điện xếp từ cao xuống thấp</small></li>
    <li class="on"><b>4</b>Phương án trả góp<small>Hàm dùng while đếm số tháng để trả hết</small></li>
  </ol>
  <div class="note" style="left:90px;top:820px;width:1740px;font-size:29px"><b>Bắt buộc:</b> comment từng <b>khối code</b> và từng <b>dòng code</b> bạn viết (mẫu ở đầu file). Chữa bài đầu giờ Buổi 5.</div>
</section>
""", []))
kt = cu("Kết thúc").replace("Pandas: vòng lặp cộng dồn theo ngành bạn vừa viết sẽ thành <b>một dòng</b>.", "Pandas: những vòng lặp cộng dồn, lọc, gom nhóm bạn đã viết sẽ chỉ còn vài dòng.")
S.append((kt, []))

# ---------------------------------------------------------------- ghép
dau = B3[:B3.index("<body")]
dau = re.sub(r"<title>.*?</title>", "<title>Python LV1 · Buổi 4 · while, hàm và phạm vi biến · bản hoạt hình</title>", dau)
duoi = """</div>
<script src="../../../_chung/slide_engine/hoat_hinh.js"></script>
<script src="b4_slide_files/hoat_hinh.js"></script>
<script src="../../../_chung/slide_engine/code.js"></script>
<script src="../../../_chung/slide_engine/engine.js"></script>
</body></html>
"""
noi = dau + '<body data-label="Python LV1 · Buổi 4 · GV: Văn Đức Ngọ">\n<div id="stage">\n\n' + "\n".join(s for s, _ in S) + duoi
(DAY / "b4_slide_v3.html").write_text(noi, encoding="utf-8")

ban_do = {}
for i, (_, cells) in enumerate(S, 1):
    for c in cells:
        ban_do.setdefault(str(c), i)
(Path(__file__).parent / "b4_cell_slide.json").write_text(json.dumps(ban_do, indent=1), encoding="utf-8")
print("Đã ghi b4_slide_v3.html:", len(S), "slide")
