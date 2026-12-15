"""Sinh du_lieu.js cho slide Buổi 2 (EDA) từ smarttech_sales.csv. Các con số in ra phải khớp với slide.

Chạy:  python tao_du_lieu.py     (cần pandas, numpy)
"""
import json
from pathlib import Path

import numpy as np
import pandas as pd

goc = Path(__file__).parent
df = pd.read_csv(goc.parent / "smarttech_sales.csv")
t = df["Total_Amount_k"]
q1, q3 = t.quantile([.25, .75])
iqr = q3 - q1
rao_tren = q3 + 1.5 * iqr
tong = {"n": len(df), "mean": t.mean(), "median": t.median(), "mode": float(t.mode()[0]), "std": t.std(), "skew": t.skew(), "kurt": t.kurt(),
        "q1": q1, "q3": q3, "iqr": iqr, "raoTren": rao_tren, "ngoaiLai": int((t > rao_tren).sum()), "max": t.max(), "min": t.min(),
        "whiskerTren": float(t[t <= rao_tren].max())}
print({k: round(v, 1) for k, v in tong.items()})

canh = np.arange(0, 210000, 10000)
dem = np.histogram(t.clip(upper=209999), bins=canh.tolist() + [210000])[0]   # ô cuối gom mọi đơn từ 200.000 trở lên
print("hist", dem.tolist())
mau = t.sample(300, random_state=3).clip(upper=209999).round(0).astype(int).tolist()

loai = df["Category"].value_counts()
print(loai.to_dict())
cheo = pd.crosstab(df["Channel"], df["Customer_Segment"])
print(cheo)
print((cheo.div(cheo.sum(axis=0), axis=1) * 100).round(1))
tuong_quan = df.corr(numeric_only=True).round(2)
print(tuong_quan)

hop = {}
for ten, nhom in df.groupby("Category")["Price_k"]:
    a, b, c = nhom.quantile([.25, .5, .75])
    i = c - a
    hop[ten] = {"q1": a, "med": b, "q3": c, "lo": float(nhom[nhom >= a - 1.5 * i].min()), "hi": float(nhom[nhom <= c + 1.5 * i].max()), "n": int(len(nhom))}
print({k: [round(v) for v in x.values()] for k, x in hop.items()})

h2, _, _ = np.histogram2d(df["Price_k"], df["Total_Amount_k"].clip(upper=199999), bins=[14, 14], range=[[0, 35000], [0, 200000]])
diem = df.sample(1200, random_state=1)

du_lieu = {
    "tong": tong, "canh": canh.tolist(), "hist": dem.tolist(), "mau": mau,
    "loai": {"ten": loai.index.tolist(), "so": loai.tolist()},
    "cheo": {"hang": cheo.index.tolist(), "cot": cheo.columns.tolist(), "so": cheo.values.tolist()},
    "tq": {"ten": tuong_quan.columns.tolist(), "v": tuong_quan.values.tolist()},
    "ngoai": sorted(t[t > rao_tren].sample(90, random_state=2).clip(upper=255000).round(0).astype(int).tolist()),
    "hop": hop, "hex": h2.astype(int).tolist(),
    "diem": {"x": diem["Price_k"].tolist(), "y": diem["Total_Amount_k"].clip(upper=199999).round(0).astype(int).tolist()},
}
(goc / "du_lieu.js").write_text("// File sinh bởi tao_du_lieu.py, không sửa tay.\nwindow.DU_LIEU=" + json.dumps(du_lieu, ensure_ascii=False, separators=(",", ":"), default=float) + ";\n", encoding="utf-8")
