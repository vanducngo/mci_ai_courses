"""Sinh du_lieu.js cho Buổi 4 và in kết quả các ô code của slide.
Chạy:  python tao_du_lieu.py   (cwd = thư mục buoi_4)
Dữ liệu nhà và đường cong là SỐ LIỆU GIẢ LẬP (seed cố định) để minh họa; ung thư vú là bộ có sẵn của sklearn."""
import json
import numpy as np
from sklearn.datasets import load_breast_cancer, load_iris
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.model_selection import train_test_split, cross_val_score, validation_curve
from sklearn.metrics import mean_squared_error, r2_score, confusion_matrix, classification_report, roc_auc_score, roc_curve, accuracy_score
from sklearn.naive_bayes import GaussianNB

# ---- [1] hồi quy tuyến tính, dữ liệu nhà giả lập
rng = np.random.default_rng(1)
dien_tich = rng.uniform(30, 120, 40)
gia = 0.06 * dien_tich + 0.5 + rng.normal(0, 0.35, 40)
X = dien_tich.reshape(-1, 1)
mo = LinearRegression().fit(X, gia)
print("[1]", mo.coef_, mo.intercept_, mo.predict([[80]]))
print("[1b] mse", mean_squared_error(gia, mo.predict(X)), "r2", r2_score(gia, mo.predict(X)))

# ---- [2] nhiều đặc trưng
so_phong = rng.integers(1, 5, 40)
gia2 = 0.05 * dien_tich + 0.3 * so_phong + 0.2 + rng.normal(0, 0.3, 40)
X2 = np.c_[dien_tich, so_phong]
mo2 = LinearRegression().fit(X2, gia2)
print("[2]", mo2.coef_.round(3), round(mo2.intercept_, 3), mo2.predict([[80, 3]]).round(2), round(mo2.score(X2, gia2), 3))

# ---- [3] đa thức: under/over fit
rng = np.random.default_rng(3)
x = rng.uniform(0, 1, 30); y = np.sin(2 * np.pi * x) + rng.normal(0, 0.25, 30)
xt, xe, yt, ye = train_test_split(x.reshape(-1, 1), y, test_size=0.5, random_state=0)
luoi = np.linspace(0, 1, 60).reshape(-1, 1); duong = {}; kq3 = []
for bac in [1, 4, 15]:
    m = make_pipeline(PolynomialFeatures(bac), StandardScaler(), LinearRegression()).fit(xt, yt)
    duong[bac] = m.predict(luoi).round(3).tolist()
    kq3.append((bac, round(m.score(xt, yt), 2), round(m.score(xe, ye), 2)))
print("[3]", kq3)
# ---- [4] cross validation (ung thư vú)
Xc, yc = load_breast_cancer(return_X_y=True)
mo4 = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
cv = cross_val_score(mo4, Xc, yc, cv=5)
print("[4]", cv.round(3), cv.mean().round(3))

# ---- [5] chọn bậc bằng validation_curve (cross-val 5 phần) trên dữ liệu đa thức
m5 = make_pipeline(PolynomialFeatures(), StandardScaler(), LinearRegression())
ts, vs = validation_curve(m5, x.reshape(-1, 1), y, param_name="polynomialfeatures__degree", param_range=range(1, 11), cv=5, scoring="neg_mean_squared_error")
tr, va = (-ts.mean(axis=1)), (-vs.mean(axis=1))
print("[5] train", tr.round(3), "val", va.round(3), "best", int(np.argmin(va)) + 1)

# ---- [6] logistic
Xtr, Xte, ytr, yte = train_test_split(Xc, yc, test_size=0.3, random_state=42, stratify=yc)
lg = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(Xtr, ytr)
print("[6]", lg.score(Xte, yte), Xc.shape, load_breast_cancer().target_names)
pred = lg.predict(Xte)
print("[7]", confusion_matrix(yte, pred).tolist())
print(classification_report(yte, pred, target_names=load_breast_cancer().target_names, digits=2))
pr = lg.predict_proba(Xte)[:, 1]
print("[8] auc", roc_auc_score(yte, pr))
fpr, tpr, th = roc_curve(yte, pr)

# ---- [9] softmax iris
Xi, yi = load_iris(return_X_y=True)
Xi_tr, Xi_te, yi_tr, yi_te = train_test_split(Xi, yi, test_size=0.3, random_state=42, stratify=yi)
so = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(Xi_tr, yi_tr)
print("[9]", so.score(Xi_te, yi_te), so.predict_proba(Xi_te[:1]).round(3))
# ---- [10] naive bayes
nb = GaussianNB().fit(Xtr, ytr)
print("[10]", nb.score(Xte, yte), "auc", roc_auc_score(yte, nb.predict_proba(Xte)[:, 1]))

D = {"nha": {"x": dien_tich.round(1).tolist(), "y": gia.round(3).tolist(), "a": float(mo.coef_[0]), "b": float(mo.intercept_)},
     "da": {"xt": xt.ravel().round(3).tolist(), "yt": yt.round(3).tolist(), "xe": xe.ravel().round(3).tolist(), "ye": ye.round(3).tolist(),
            "luoi": luoi.ravel().round(3).tolist(), "duong": {str(k): v for k, v in duong.items()}},
     "vc": {"tr": np.round(tr, 4).tolist(), "va": np.round(va, 4).tolist()},
     "roc": {"fpr": fpr.round(4).tolist(), "tpr": tpr.round(4).tolist(), "th": np.clip(th, 0, 1).round(4).tolist(), "auc": float(roc_auc_score(yte, pr))},
     "tn_fp_fn_tp": confusion_matrix(yte, pred).ravel().tolist()}
open("b4_slide_files/du_lieu.js", "w", encoding="utf-8").write("window.DU_LIEU = " + json.dumps(D) + ";\n")
