"""Dựng b3_slide_v3.html: lấy các slide tĩnh từ b3_slide_v2.html, thay phần lý thuyết bằng slide hoạt hình
(b3_slide_files/hoat_hinh.js), gắn nhãn "cell N" khớp notebook do b3_tao_notebook.py sinh ra.

Chạy:  python b3_tao_slide_v3.py
"""
import html
import json
import re
from pathlib import Path

DAY = Path(__file__).resolve().parents[1]
V2 = (DAY / "b3_slide_v2.html").read_text(encoding="utf-8")
NB = json.loads((DAY / "b3_thuchanh_trenlop_giangvien.ipynb").read_text(encoding="utf-8"))

# code + output theo số cell
CELL = {}
for c in NB["cells"]:
    if c["cell_type"] != "code":
        continue
    src = "".join(c["source"]).split("\n")
    so = int(re.match(r"# ▶ cell (\d+)", src[0]).group(1))
    CELL[so] = ("\n".join(src[2:]), "".join(c["outputs"][0]["text"]).rstrip("\n") if c["outputs"] else "")


def cu(title):
    m = re.search(r'<section class="slide[^"]*"[^>]*data-title="' + re.escape(title) + r'".*?</section>', V2, re.S)
    return m.group(0)


def badge(t):
    return f'  <div class="thbadge">{t}</div>\n'


def o_code(so, left, top, width, fs=30, out=True, buoc=1):
    code, ra = CELL[so]
    s = f'  <div class="cell" style="left:{left}px;top:{top}px;width:{width}px">\n    <div class="in"><i>[{so}]</i><pre class="py" style="font-size:{fs}px">\n{html.escape(code, quote=False)}\n</pre></div>\n'
    if out and ra:
        s += f'    <div class="out" data-s="{buoc}" style="font-size:{fs * .9:.1f}px">{html.escape(ra, quote=False)}</div>\n'
    return s + "  </div>\n"


def slide(part, title, h, body, small=""):
    sm = f"<small>{small}</small>" if small else ""
    return f'<section class="slide" data-part="{part}" data-title="{title}">\n<div class="h">{h}{sm}</div>\n{body}</section>\n'


def hh(ten, so_buoc, top=230, height=780):
    return f'  <div class="hh" data-hh="{ten}" style="left:90px;top:{top}px;width:1740px;height:{height}px"></div>\n  <i data-s="{so_buoc}"></i>\n'


def chia(so, ten, phu, part):
    return f'<section class="slide chiaphan glow" data-part="{part}" data-title="{part}: {ten}">\n  <div class="so">{so}</div>\n  <div class="ten">{ten}</div>\n  <div class="phu">{phu}</div>\n</section>\n'


def bai(items, top=270, width=1740, left=90):
    li = "".join(f'    <li data-s="{i + 1}" style="font-size:34px"><b>{b}</b>{t}<span class="cid">cell {c}</span><small style="font-size:26px">{m}</small></li>\n'
                 for i, (b, t, c, m) in enumerate(items))
    return f'  <ol class="steps dan" style="left:{left}px;top:{top}px;width:{width}px">\n{li}  </ol>\n'


P1, P2, P3 = "Phần 1 · Cấu trúc dữ liệu có sẵn", "Phần 2 · Vòng lặp for", "Phần 3 · Vòng lặp while"
S = []

# 1–2
S.append(cu("Bìa: Buổi 3"))
S.append("""<section class="slide" data-title="Hôm nay học gì">
<div class="h">Hôm nay học gì</div>
  <div class="num" style="left:90px;top:246px" data-s="0">1</div>
  <div class="abs" style="left:180px;top:240px" data-s="0" data-a="left"><div style="font-size:38px;font-weight:800">Khởi động: xét duyệt vay</div><div class="mo" style="font-size:25px">ôn if lồng nhau</div></div>
  <div class="num" style="left:90px;top:386px" data-s="0" data-d="100">2</div>
  <div class="abs" style="left:180px;top:380px" data-s="0" data-d="100" data-a="left"><div style="font-size:38px;font-weight:800">list, tuple, set, dict</div><div class="mo" style="font-size:25px">xem từng thao tác chạy thế nào</div></div>
  <div class="num" style="left:90px;top:526px" data-s="0" data-d="200">3</div>
  <div class="abs" style="left:180px;top:520px" data-s="0" data-d="200" data-a="left"><div style="font-size:38px;font-weight:800">Vòng lặp for</div><div class="mo" style="font-size:25px">3 mẫu: cộng dồn, lọc, đếm theo nhóm</div></div>
  <div class="num" style="left:90px;top:666px" data-s="0" data-d="300">4</div>
  <div class="abs" style="left:180px;top:660px" data-s="0" data-d="300" data-a="left"><div style="font-size:38px;font-weight:800">Vòng lặp while</div><div class="mo" style="font-size:25px">lặp đến khi đạt điều kiện · break, continue</div></div>
  <div class="num" style="left:90px;top:806px" data-s="0" data-d="400">5</div>
  <div class="abs" style="left:180px;top:800px" data-s="0" data-d="400" data-a="left"><div style="font-size:38px;font-weight:800">Lab: báo cáo ca bán hàng</div><div class="mo" style="font-size:25px">12 đơn SmartTech</div></div>
  <div class="note" style="left:1320px;top:420px;width:510px" data-s="1">Mỗi slide có nhãn vàng <b>cell N</b>: mở notebook, làm đúng ô có dòng <span class="mono">▶ cell N</span>.</div>
</section>
""")

# 3–4 khởi động
S.append(slide("Khởi động", "Khởi động: đề bài vay", "Khởi động: xét duyệt vay ngân hàng", """  <div class="abs" style="left:90px;top:250px;width:820px;font-size:32px;line-height:1.5">Cho 2 biến <span class="mono nhan">tuoi</span> và <span class="mono nhan">thu_nhap</span> (triệu đồng/tháng).<br><br><b class="do">Dưới 18 tuổi</b> → không được vay, khỏi xét thu nhập.<br><b class="xanh">Từ 18 tuổi</b> → xét thu nhập theo bảng bên phải, từ mức <b>cao xuống thấp</b>.</div>
  <table class="tb" style="left:960px;top:250px;width:870px;font-size:30px">
    <tr><th>Thu nhập / tháng</th><th>In ra</th></tr>
    <tr><td>từ 50 triệu</td><td class="mono">Duyệt vay 1 tỷ</td></tr>
    <tr><td>từ 30 triệu</td><td class="mono">Duyệt vay 500 triệu</td></tr>
    <tr><td>từ 20 triệu</td><td class="mono">Duyệt vay 200 triệu</td></tr>
    <tr><td>dưới 20 triệu</td><td class="mono">Không duyệt vay</td></tr>
  </table>
  <table class="tb" style="left:90px;top:700px;width:1740px;font-size:28px" data-s="1">
    <tr><th>Hồ sơ</th><th>tuoi</th><th>thu_nhap</th><th>Kết quả cần ra</th></tr>
    <tr><td>A</td><td class="mono">25</td><td class="mono">35</td><td class="mono">Duyệt vay 500 triệu</td></tr>
    <tr><td>B</td><td class="mono">16</td><td class="mono">60</td><td class="mono">Dưới 18 tuổi: không được vay</td></tr>
    <tr><td>C</td><td class="mono">40</td><td class="mono">15</td><td class="mono">Không duyệt vay</td></tr>
  </table>
""" + badge("Thực hành cell 1"), "7 phút · làm trong notebook · gợi ý: if nằm trong if"))
S.append(slide("Khởi động", "Khởi động: lời giải", "Lời giải: if lồng trong if", hh("vay", 3) + badge("cell 1"), "Bấm để chạy 3 hồ sơ, xem đường đi qua từng điều kiện"))

# Phần 1
S.append(chia("01", "Cấu trúc dữ liệu có sẵn", "Một biến chứa được nhiều giá trị.", "Phần 1"))
S.append(cu("Vì sao cần list"))
S.append(cu("4 cấu trúc"))
S.append(slide(P1, "list: vị trí và cắt", "list: dãy ngăn có đánh số", hh("list-vitri", 5) + badge("Làm theo cell 2"), "Lấy theo vị trí, cắt một đoạn"))
S.append(slide(P1, "list: thêm, chèn, sửa, xóa", "list: thêm, chèn, sửa, xóa", hh("list-sua", 6) + badge("Làm theo cell 3"), "Mỗi lệnh làm gì với các ngăn"))
S.append(slide(P1, "Thực hành: bài 1–2", "Thực hành: bài 1–2", o_code(4, 90, 250, 760, 26, buoc=0)
               + bai([("1", "Doanh thu theo tháng", 5, "In tháng 2 · Thêm tháng 4 là 250 · Sửa tháng 1 thành 160 · In list, tổng, trung bình"),
                      ("2", "Hàng đợi đơn hàng", 6, "Thêm ORD105 · Chèn ORD-VIP lên đầu · <span class='mono'>pop(0)</span> lấy đơn đầu · Xóa ORD102 · In hàng đợi, số đơn còn lại")], 250, 940, 890)
               + '  <div class="abs mo" style="left:90px;top:680px;width:760px;font-size:26px">Cell 4: gõ theo trước, bài 1 cần <span class="mono">sum</span> và <span class="mono">len</span>.</div>\n'
               + badge("Thực hành cell 4–6"), "khoảng 12 phút"))
t = cu("tuple: danh sách khóa cứng")
S.append(t.replace("</section>", badge("Làm theo cell 7") + "</section>"))
S.append(slide(P1, "set: bỏ trùng, so hai tập", "set: tự bỏ trùng", hh("set", 11) + badge("Làm theo cell 8"), "Ai mua cả hai tháng? Ai là khách mới?"))
S.append(slide(P1, "Thực hành: bài 3", "Thực hành: bài 3", bai([("3", "Đếm khách thật", 9, "Tổng số đơn · Số khách khác nhau (dùng set) · Danh sách mã khách không trùng, đã sắp xếp")]) + badge("Thực hành cell 9"), "khoảng 5 phút"))
S.append(slide(P1, "dict: khóa → giá trị", "dict: tra theo khóa, không theo số", hh("dict", 6) + badge("Làm theo cell 10"), "Giống danh bạ: tìm tên, ra số"))
S.append(slide(P1, "Thực hành: bài 4–5", "Thực hành: bài 4–5", bai([("4", "Hồ sơ nhân sự", 11, "In phòng ban · Tăng lương thêm 2 triệu · Thêm khóa <span class='mono'>thuong</span> · In thu nhập tháng"),
                                                              ("5", "Tính tiền giỏ hàng", 12, "Thêm “Balo” giá 450 vào bảng giá · Lấy giá từng món trong giỏ từ bảng giá · In tổng")]) + badge("Thực hành cell 11–12"), "khoảng 11 phút"))

# Phần 2
S.append(chia("02", "Vòng lặp for", "Làm cùng một việc cho từng phần tử.", "Phần 2"))
S.append(slide(P2, "for chạy từng vòng", "for: mỗi vòng lấy một phần tử", hh("for", 5) + badge("Làm theo cell 13"), "Bấm từng lần: mon trỏ vào phần tử tiếp theo"))
S.append(slide(P2, "Mẫu 1: cộng dồn", "Mẫu 1: cộng dồn", hh("cong-don", 6) + badge("Làm theo cell 14"), "tong = 0 đặt TRƯỚC vòng lặp, mỗi vòng cộng thêm"))
S.append(slide(P2, "Mẫu 2: lọc", "Mẫu 2: lọc", hh("loc", 6) + badge("Làm theo cell 15"), "List rỗng trước, đạt điều kiện thì append"))
S.append(slide(P2, "Mẫu 3: đếm theo nhóm", "Mẫu 3: đếm theo nhóm bằng dict", hh("dem-nhom", 5) + badge("Làm theo cell 16"), "Chưa có khóa: tạo = 1 · Có rồi: cộng 1"))
S.append(slide(P2, "Duyệt dict bằng .items()", "Duyệt dict bằng .items()", hh("for-dict", 4) + badge("Làm theo cell 17"), "Mỗi vòng lấy ra một cặp khóa, giá trị"))
S.append(slide(P2, "Đoán xem: vì sao tổng ra sai?", "Đoán xem: vì sao tổng ra sai?", hh("tong-sai", 5) + badge("Sửa lỗi cell 18"), "Code không báo lỗi nhưng kết quả sai: loại lỗi nguy hiểm nhất"))
S.append(slide(P2, "range và sorted", "range và sorted", o_code(19, 90, 250, 1100, 28)
               + '  <div class="note" style="left:1230px;top:250px;width:600px;font-size:26px" data-s="2" data-a="right"><span class="mono">range(1, 4)</span> → 1, 2, 3: dừng <b>trước</b> 4. Dùng khi cần lặp N lần.</div>\n'
               + '  <div class="note" style="left:1230px;top:450px;width:600px;font-size:26px" data-s="3" data-a="right"><span class="mono">sorted()</span> trả về list <b>mới</b>, list gốc giữ nguyên.</div>\n'
               + '  <div class="note" style="left:1230px;top:650px;width:600px;font-size:24px" data-s="4" data-a="right">🔎 Đọc thêm ở <b>cell 20</b>, không bắt buộc: <span class="mono">enumerate</span> (số thứ tự), <span class="mono">zip</span> (ghép 2 list), <span class="mono">pass</span> (giữ chỗ).</div>\n'
               + badge("Làm theo cell 19"), "Hai công cụ hay đi cùng vòng lặp"))
S.append(slide(P2, "Thực hành: bài 6–9", "Thực hành: bài 6–9", bai([
    ("6", "Đơn ca sáng", 21, "Cộng dồn vào <span class='mono'>tong_tien</span> · Đơn từ 300,000: in “Đơn lớn … cần đóng gói kỹ” · In tổng (mẫu 1 + mẫu 2)"),
    ("7", "Cao nhất, thấp nhất", 22, "<b>Không</b> dùng max(), min() · Giả sử phần tử đầu là cao nhất và thấp nhất · Gặp số tốt hơn thì thay"),
    ("8", "Đếm đơn theo kênh", 23, "Làm sạch tên kênh bằng strip, lower · rồi đếm theo mẫu 3"),
    ("9", "Bảng cửu chương 7", 24, "for + <span class='mono'>range</span> · In từ 7 x 1 đến 7 x 10")], 250) + badge("Thực hành cell 21–24"), "khoảng 23 phút"))

# Phần 3
S.append(chia("03", "Vòng lặp while", "Lặp khi điều kiện còn đúng.", "Phần 3"))
S.append(slide(P3, "while: hỏi, làm, hỏi lại", "while: hỏi, làm, hỏi lại", hh("while", 8) + badge("Làm theo cell 25"), "Để dành 3 triệu mỗi tháng, bao lâu đủ 20 triệu?"))
S.append(slide(P3, "for hay while?", "for hay while?", """  <table class="tb" style="left:90px;top:250px;width:1740px;font-size:32px">
    <tr><th></th><th>for</th><th>while</th></tr>
    <tr data-s="1"><td>Lặp khi</td><td>còn phần tử trong list, dict…</td><td>điều kiện còn đúng</td></tr>
    <tr data-s="2"><td>Biết trước số vòng?</td><td><b class="xanh">Có</b> (bằng số phần tử)</td><td><b class="do">Không</b>, lặp đến khi đạt</td></tr>
    <tr data-s="3"><td>Ví dụ</td><td>cộng tiền 100 đơn hàng</td><td>bao lâu đủ tiền, hết ngân sách</td></tr>
  </table>
  <div class="cell" style="left:90px;top:690px;width:1040px" data-s="4"><div class="in"><i>[?]</i><pre class="py" style="font-size:28px">
da_co = 0
while da_co &lt; 20:
    print("Đang để dành...")   # quên da_co += 3
</pre></div></div>
  <div class="note do" style="left:1170px;top:690px;width:660px;font-size:28px" data-s="4" data-a="right"><span class="mono">da_co</span> mãi bằng 0 → điều kiện mãi đúng → <b>lặp vô hạn</b>. Gặp thì bấm <b>Interrupt</b> trên notebook.</div>
"""))
S.append(slide(P3, "break và continue", "break và continue", hh("break-continue", 4) + badge("Làm theo cell 26"), "continue: bỏ qua vòng này · break: thoát hẳn"))
S.append(slide(P3, "Thực hành: bài 10–11", "Thực hành: bài 10–11", bai([
    ("10", "Ngân sách quảng cáo", 27, "25 triệu, mỗi ngày tiêu 3 triệu · Không đủ 1 ngày thì dừng · In số ngày chạy và tiền dư"),
    ("11", "Lãi kép", 28, "Gửi 100 triệu, lãi 6%/năm · Lặp đến khi số dư từ 150 triệu · In số dư từng năm")]) + badge("Thực hành cell 27–28"), "khoảng 13 phút"))

# Lab
lab = cu("Lab: đề bài").replace("</section>", badge("Lab cell 29–35") + "</section>")
lab = lab.replace('<li class="on"><b>1</b>', '<li class="on"><b>1</b>').replace("30 phút</small>", "30 phút · chạy cell 29 trước</small>")
for i, c in zip(range(1, 7), range(30, 36)):
    lab = re.sub(rf'(<li class="on"><b>{i}</b>[^<]*(?:<[^l/][^>]*>[^<]*)*)</li>', rf'\1<span class="cid">cell {c}</span></li>', lab, count=1)
S.append(lab)
for ten, a, b in (("Lab: lời giải (1/3) L1–L2", 30, 31), ("Lab: lời giải (2/3) L3–L4", 32, 33), ("Lab: lời giải (3/3) L5–L6", 34, 35)):
    code = CELL[a][0] + "\n\n" + CELL[b][0]
    ra = CELL[a][1] + "\n" + CELL[b][1]
    n = code.count("\n") + 1
    fs = 30 if n <= 12 else 20
    body = (f'  <div class="cell" style="left:90px;top:220px;width:1740px">\n    <div class="in"><i>[{a}]</i><pre class="py" style="font-size:{fs}px">\n{html.escape(code, quote=False)}\n</pre></div>\n'
            f'    <div class="out" data-s="1" style="font-size:{fs * .9:.1f}px">{html.escape(ra, quote=False)}</div>\n  </div>\n')
    S.append(slide("Lab tổng hợp", ten, ten, body + badge(f"cell {a}–{b}")))

tk = cu("Tổng kết")
tk = tk.replace("<tr><td>Điều khiển</td><td class=\"mono\">break · continue · pass</td></tr>", "<tr><td>Điều khiển</td><td class=\"mono\">break · continue</td></tr>")
tk = tk.replace("<tr><td>Đi kèm</td><td class=\"mono\">range · enumerate · zip · sorted</td></tr>", "<tr><td>3 mẫu for</td><td>cộng dồn · lọc · đếm theo nhóm</td></tr>")
S.append(tk)
bt = cu("Bài tập về nhà").replace("Hai list san_pham, ton_kho (ít nhất 5 phần tử): dùng zip, lọc tồn dưới 10", "Dict ton_kho (ít nhất 5 sản phẩm): dùng for + .items(), lọc tồn dưới 10")
bt = bt.replace("Cho một câu bất kỳ, đếm số lần xuất hiện mỗi từ bằng dict", "Cho một câu bất kỳ, đếm số lần xuất hiện mỗi từ bằng dict (mẫu 3)")
S.append(bt)
S.append(cu("Kết thúc"))

dau = V2[:V2.index("<body")]
dau = dau.replace("bản rút gọn", "bản hoạt hình")
dau = dau.replace('<link rel="stylesheet" href="../../../_chung/slide_engine/nen_sang.css">',
                  '<link rel="stylesheet" href="../../../_chung/slide_engine/hoat_hinh.css">\n<link rel="stylesheet" href="../../../_chung/slide_engine/nen_sang.css">')
dau = dau.replace("</style>", """.thbadge{position:absolute;right:90px;top:52px;z-index:6;background:#ffd43b;color:#1c2033;font-weight:800;font-size:28px;line-height:1;padding:11px 24px;border-radius:999px;box-shadow:0 2px 10px #0003}
.cid{display:inline-block;margin-left:14px;background:#ffd43b;color:#1c2033;font-weight:800;font-size:24px;line-height:1;padding:5px 16px;border-radius:999px;vertical-align:3px}
</style>""")
duoi = """</div>
<script src="../../../_chung/slide_engine/hoat_hinh.js"></script>
<script src="b3_slide_files/hoat_hinh.js"></script>
<script src="../../../_chung/slide_engine/code.js"></script>
<script src="../../../_chung/slide_engine/engine.js"></script>
</body></html>
"""
noi = dau + '<body data-label="Python LV1 · Buổi 3 · GV: Văn Đức Ngọ">\n<div id="stage">\n\n' + "\n".join(S) + duoi
(DAY / "b3_slide_v3.html").write_text(noi, encoding="utf-8")
print("Đã ghi b3_slide_v3.html:", len(S), "slide")
