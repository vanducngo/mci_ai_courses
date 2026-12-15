"""Sinh du_lieu.js cho Buổi 3 và in kết quả các ô code (số liệu thật trên slide).
Chạy:  python tao_du_lieu.py   (cwd = thư mục buoi_3)
A/B là số liệu GIẢ LẬP để minh họa, seed cố định."""
import json
import numpy as np, pandas as pd
from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

df = pd.read_csv("smarttech_sales.csv")
print(pd.get_dummies(df["Channel"]).head(3).astype(int))
print(pd.get_dummies(df[["Category"]]).head(3).astype(int).to_string())
d = pd.to_datetime(df["Order_Date"])
df["Thang"] = d.dt.month; df["Thu"] = d.dt.day_of_week; df["Gio"] = d.dt.hour
print(df[["Order_Date","Thang","Thu","Gio"]].head(3).to_string())
print(df.groupby("Thu")["Total_Amount_k"].mean().round(0).to_dict())
print(df.groupby("Gio")["Total_Amount_k"].mean().round(0).head(3).to_dict())

X, y = load_wine(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=42, stratify=y)
a = KNeighborsClassifier().fit(Xtr, ytr).score(Xte, yte)
p = make_pipeline(StandardScaler(), KNeighborsClassifier()).fit(Xtr, ytr).score(Xte, yte)
print("wine knn", a, "pipeline", p, X.shape)
print(load_wine().data[:, [0, 12]].min(0), load_wine().data[:, [0, 12]].max(0))

# A/B giả lập
rng = np.random.default_rng(7)
A = np.r_[np.ones(100), np.zeros(900)]; B = np.r_[np.ones(128), np.zeros(872)]
obs = B.mean() - A.mean()
allv = np.r_[A, B]; hieu = []
for _ in range(5000):
    rng.shuffle(allv); hieu.append(allv[1000:].mean() - allv[:1000].mean())
hieu = np.array(hieu); pv = (hieu >= obs).mean()
print("obs", obs, "p", pv, "two-sided", (np.abs(hieu) >= abs(obs)).mean())
boot = []
for _ in range(5000):
    boot.append(rng.choice(B, 1000).mean() - rng.choice(A, 1000).mean())
print("ci", np.percentile(boot, [2.5, 97.5]))
from scipy import stats
print(stats.ttest_ind(B, A, equal_var=False))
# 40 người cho hoạt hình xáo nhãn: 10 người bên A (mua 2), 10 bên B (mua 5) ... dùng 20 người
h = np.histogram(hieu, bins=np.arange(-0.05, 0.0501, 0.005))
json.dump({"obs": obs, "p": pv, "hieu": np.round(hieu[:600], 4).tolist(),
           "bin": h[0].tolist(), "bien": [round(x, 4) for x in h[1]]},
          open("b3_slide_files/du_lieu.js", "w"))
s = open("b3_slide_files/du_lieu.js").read()
open("b3_slide_files/du_lieu.js", "w", encoding="utf-8").write("window.DU_LIEU = " + s + ";\n")
