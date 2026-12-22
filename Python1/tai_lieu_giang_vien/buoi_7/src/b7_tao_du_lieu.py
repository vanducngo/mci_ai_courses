"""Sinh hoa_don_uk.csv cho Buổi 7 (22/12/2026).

Gom online_retails_II_clean.csv của dự án gốc (~1 triệu dòng sản phẩm, ~98MB, KHÔNG chép vào repo)
thành mỗi hóa đơn một dòng: 40.077 hóa đơn, 12/2009 → 09/12/2011, khoảng 2MB.
Giữ nguyên giờ thật của hóa đơn nên thấy được giờ vàng, ngày vàng (SmartTech có giờ đặt rải đều, không dùng được).
Cột: invoice, invoice_date, customer_id, country, so_mat_hang, total_amount (bảng Anh).

Chạy:  python b7_tao_du_lieu.py   (cần pandas)
"""
from pathlib import Path

import pandas as pd

NGUON = Path("D:/GiangDay/MCI/Python1/Python1_GiaoTrinhGiangDay/giaotrinh/online_retails_II_clean.csv")
GOC = Path(__file__).resolve().parents[3]          # Python1/
DICH = [GOC / "tai_lieu_giang_vien/buoi_7/hoa_don_uk.csv", GOC / "tai_lieu_hoc_vien/buoi_7/hoa_don_uk.csv"]

df = pd.read_csv(NGUON, low_memory=False)
hd = (df.groupby("invoice")
        .agg(invoice_date=("invoice_date", "first"), customer_id=("customer_id", "first"),
             country=("country", "first"), so_mat_hang=("stock_code", "count"),
             total_amount=("total_amount", "sum"))
        .reset_index()
        .sort_values(["invoice_date", "invoice"]))
hd["customer_id"] = hd["customer_id"].astype("Int64")
hd["total_amount"] = hd["total_amount"].round(2)
for f in DICH:
    hd.to_csv(f, index=False)
    print("Đã ghi", f, hd.shape)
