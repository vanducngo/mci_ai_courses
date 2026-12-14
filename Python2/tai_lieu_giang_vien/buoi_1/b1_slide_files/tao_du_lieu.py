"""Chạy lại đúng code trên slide Buổi 1, in kết quả để đối chiếu và ghi du_lieu.js cho ve.js vẽ.

Chạy:  python tao_du_lieu.py     (cần scikit-learn, pandas, numpy)
"""
import json
from pathlib import Path

import numpy as np
from sklearn.cluster import KMeans
from sklearn.datasets import load_digits, load_iris, load_wine
from sklearn.decomposition import PCA
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.manifold import Isomap
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB
from sklearn.neighbors import KNeighborsClassifier


def tron(a, n=2):
    return np.round(np.asarray(a, dtype=float), n).tolist()


du_lieu = {}

print("== iris")
iris = load_iris(as_frame=True)
df = iris.frame
print(df.shape)
print(df.head().to_string())
X = df.drop(columns="target")
y = df["target"]
print(X.shape, y.shape)
print(list(iris.target_names))
du_lieu["iris"] = {"x": tron(X["petal length (cm)"]), "y": tron(X["petal width (cm)"]), "nhom": y.tolist()}

print("== hồi quy")
rng = np.random.RandomState(42)
x = 10 * rng.rand(50)
yy = 2 * x - 1 + rng.randn(50)
XX = x[:, np.newaxis]
print(x.shape, XX.shape)
try:
    LinearRegression().fit(x, yy)
except ValueError as e:
    print("LỖI 1D:", str(e)[:200])
model = LinearRegression(fit_intercept=True)
model.fit(XX, yy)
print("coef_", model.coef_, "intercept_", model.intercept_)
x_moi = np.array([[0], [5], [12]])
print(model.predict(x_moi))
du_lieu["hoiquy"] = {"x": tron(x), "y": tron(yy), "a": float(model.coef_[0]), "b": float(model.intercept_)}

print("== lỗi hay gặp")
for ten, f in {
    "chưa fit": lambda: LinearRegression().predict(XX),
    "sai số cột": lambda: model.predict([[1, 2]]),
    "lệch số dòng": lambda: LinearRegression().fit(XX, yy[:40]),
    "nhãn liên tục": lambda: GaussianNB().fit(XX, yy),
}.items():
    try:
        f()
    except Exception as e:
        print(ten, "->", type(e).__name__, str(e)[:160])

print("== phân loại iris")
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=1)
print(X_train.shape, X_test.shape)
m = GaussianNB()
m.fit(X_train, y_train)
y_du_doan = m.predict(X_test)
print(y_du_doan[:10], y_test[:10].tolist())
print("acc", accuracy_score(y_test, y_du_doan), (y_test == y_du_doan).sum(), len(y_test))

print("== PCA / KMeans")
pca = PCA(n_components=2)
X2 = pca.fit_transform(X)
print(X2.shape, pca.explained_variance_ratio_, pca.explained_variance_ratio_.sum())
km = KMeans(n_clusters=3, random_state=1, n_init=10)
cum = km.fit_predict(X)
import pandas as pd

print(pd.crosstab(y, cum))
du_lieu["pca"] = {"x": tron(X2[:, 0]), "y": tron(X2[:, 1]), "nhom": y.tolist(), "cum": cum.tolist()}

print("== digits")
so = load_digits()
print(so.images.shape, so.data.shape, so.target.shape)
print(so.images[0].astype(int))
du_lieu["so"] = {
    "mau": [so.images[i].astype(int).tolist() for i in range(20)],
    "nhan": so.target[:20].tolist(),
}
iso = Isomap(n_components=2)
p = iso.fit_transform(so.data)
print(p.shape)
du_lieu["isomap"] = {"x": tron(p[:, 0], 1), "y": tron(p[:, 1], 1), "nhom": so.target.tolist()}

Xs, ys = so.data, so.target
Xtr, Xte, ytr, yte = train_test_split(Xs, ys, random_state=0)
print(Xtr.shape, Xte.shape)
nb = GaussianNB().fit(Xtr, ytr)
dd = nb.predict(Xte)
print("NB", accuracy_score(yte, dd))
mt = confusion_matrix(yte, dd)
print(mt)
du_lieu["mt"] = mt.tolist()
sai = np.where(dd != yte)[0][:6]
idx_test = train_test_split(np.arange(len(ys)), random_state=0)[1]
du_lieu["sai"] = [{"anh": so.images[idx_test[i]].astype(int).tolist(), "that": int(yte[i]), "doan": int(dd[i])} for i in sai]
for ten, mo_hinh in [("logistic", LogisticRegression(max_iter=5000)), ("knn", KNeighborsClassifier())]:
    mo_hinh.fit(Xtr, ytr)
    print(ten, accuracy_score(yte, mo_hinh.predict(Xte)))

print("== wine (bài tập)")
w = load_wine(as_frame=True)
print(w.data.shape, list(w.target_names), list(w.data.columns)[:4])
Xtr, Xte, ytr, yte = train_test_split(w.data, w.target, random_state=1)
for mo_hinh in [GaussianNB(), KNeighborsClassifier(), LogisticRegression(max_iter=10000)]:
    mo_hinh.fit(Xtr, ytr)
    print(type(mo_hinh).__name__, accuracy_score(yte, mo_hinh.predict(Xte)), Xtr.shape, Xte.shape)

(Path(__file__).parent / "du_lieu.js").write_text(
    "// File sinh bởi tao_du_lieu.py, không sửa tay.\nwindow.DU_LIEU=" + json.dumps(du_lieu, separators=(",", ":")) + ";\n",
    encoding="utf-8",
)
