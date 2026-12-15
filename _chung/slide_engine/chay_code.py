"""Chạy lại mọi ô code trên một deck slide, theo thứ tự, để so với kết quả in trên slide.

Chạy:  python chay_code.py <deck.html> [ô_bắt_đầu]
- Thư mục làm việc là thư mục của deck (đọc được smarttech_sales.csv đặt cạnh).
- Ô nào cần bỏ qua: thêm thuộc tính data-khongchay vào thẻ <pre class="py" ...>.
- Dòng cuối là biểu thức thì in giá trị, giống Jupyter. Biểu đồ không hiện (matplotlib Agg).
"""
import ast
import contextlib
import html
import io
import os
import re
import sys
import warnings

import matplotlib

matplotlib.use("Agg")
warnings.filterwarnings("ignore")
sys.stdout.reconfigure(encoding="utf-8")


def doc_cac_o(duong_dan):
    s = open(duong_dan, encoding="utf-8").read()
    ket_qua = []
    for m in re.finditer(r'<div class="in"><i[^>]*>\[?(\d+)\]?</i><pre class="py"([^>]*)>\n?(.*?)</pre>', s, re.S):
        so, thuoc_tinh, ma = m.groups()
        if "data-khongchay" in thuoc_tinh:
            continue
        dong = html.unescape(re.sub(r"<[^>]+>", "", ma)).rstrip().split("\n")
        thut = min(len(d) - len(d.lstrip()) for d in dong if d.strip())
        ket_qua.append((int(so), "\n".join(d[thut:] for d in dong)))
    return ket_qua


def chay(ma, moi_truong):
    cay = ast.parse(ma)
    cuoi = None
    if cay.body and isinstance(cay.body[-1], ast.Expr):
        cuoi = ast.Expression(cay.body.pop().value)
    exec(compile(cay, "<o>", "exec"), moi_truong)
    if cuoi is not None:
        gia_tri = eval(compile(cuoi, "<o>", "eval"), moi_truong)
        if gia_tri is not None:
            print(gia_tri)


if __name__ == "__main__":
    deck = os.path.abspath(sys.argv[1])
    tu = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    os.chdir(os.path.dirname(deck))
    moi_truong = {}
    for so, ma in doc_cac_o(deck):
        if so < tu:
            continue
        print(f"--- ô [{so}]")
        try:
            chay(ma, moi_truong)
        except Exception as e:  # noqa: BLE001
            print(f"!!! LỖI {type(e).__name__}: {e}")
