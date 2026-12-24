# Python LV2 (Python2), theo khuôn chung của repo

Đọc file này trước khi làm việc trong `Python2/`. Khóa **Machine Learning 10 buổi, mỗi buổi 2,5 giờ**. Học viên **non-IT**, đã học Python LV1 (`../Python1/`): pandas, vẽ biểu đồ, notebook trong VS Code (Python từ python.org, cài thư viện bằng `python -m pip`, không dùng Anaconda).

## Thư mục

```
Python2/
  tai_lieu_giang_vien/buoi_N/    bản giảng viên, tên file bắt đầu bằng bN_
  tai_lieu_hoc_vien/buoi_N/      file phát cho học viên (chưa có)
```

Slide gốc của MCI (`PYTHON LV2 BUỔI N.pptx`, N = 1..10, chỉ đọc) nằm **ngoài repo**: `D:\GiangDay\MCI\Python2\SlideTrungTamCungCap\`. Đọc chữ trong pptx: không có `python-pptx`, giải nén (file zip) rồi đọc XML trong `ppt/slides/`. Ảnh sơ đồ ở `ppt/media/`.

| Buổi | Chủ đề theo pptx |
|---|---|
| 1 | Giới thiệu Machine Learning, Scikit-Learn **(đã có slide HTML)** |
| 2 | EDA **(đã có slide HTML)** |
| 3 | Feature Engineering, kiểm định giả thuyết, A/B testing **(đã có slide HTML)** |
| 4 | Hồi quy (tuyến tính, đa thức, logistic, softmax), đánh giá mô hình, Naive Bayes **(đã có slide HTML)** |
| 5 | Ridge, Lasso, Elastic Net, cây quyết định, Random Forest, SVM |
| 6 | Hồi quy tuyến tính, Gradient Descent |
| 7 | K-Means (elbow), PCA, phân cụm phân cấp (dendrogram), GMM |
| 8 | Perceptron, MLP, hàm kích hoạt, huấn luyện MLP bằng TensorFlow |
| 9–10 | NLP: tiền xử lý, tách từ, Bag-of-Words, TF-IDF, Word2Vec; Buổi 10 phân loại cảm xúc đánh giá phim (`labeledTrainData.tsv`, khen / chê) |

## Chuẩn slide cho cả khóa (GV chốt 14/12/2026)

Mọi buổi dựng slide HTML theo kiểu Buổi 1 (bản 38 slide), **không dùng kiểu nền tối đơn giản** nữa. Mẫu: `tai_lieu_giang_vien/buoi_1/b1_slide.html`. Khuôn đầu file và cách viết hoạt hình: `../_chung/slide_engine/README.md`, mục "Nền sáng và hoạt hình".

- **Nền sáng** (mặc định), ô code giữ tối.
- **Trực quan trước**: khái niệm khó thì giải thích bằng hoạt hình từng nấc bấm, ví dụ đời thường; không trang trí suông. Thuật toán chỉ minh họa, chưa đưa code khi chưa tới buổi học nó.
- **Ít slide**: khoảng 35–40 slide cho 2,5 giờ (bản 54 slide bị GV chê quá tải). Chỉ dạy đúng phạm vi buổi trong pptx, không lấn sang buổi sau.
- Code ít, mỗi đoạn làm một việc; học viên gõ theo được. Phần MCI giới thiệu học viện thì bỏ.
- Code và kết quả trên slide phải chạy thật. Số liệu tự tạo để minh họa thì nhớ nói với GV.

Phạm vi Buổi 1 (GV chốt): làm quen ML, phân loại ML, tổng quan và hàm thường dùng của Scikit-Learn, biểu diễn dữ liệu, Estimator, chữ số viết tay.

## Buổi 1

| File (`tai_lieu_giang_vien/buoi_1/`) | Nội dung |
|---|---|
| `b1_slide.html` | **Bản dùng dạy**, 40 slide, 7 ô code. Phím **N** mở lời giảng |
| `b1_kich_ban_giang.md` | **Lời thoại đầy đủ** để GV luyện tập (từng slide, từng nấc bấm, giọng thân thiện), kiến thức nền, câu hỏi hay gặp, tự kiểm tra |
| `b1_thuyet_minh_slide.md` | Bản gạch đầu dòng (hiện ở phím N): từng slide, từng nấc bấm, mốc giờ, chỗ người mới hay vấp, câu hỏi hay gặp. Sửa xong chạy `b1_slide_files/tao_thuyet_minh.py` để sinh `thuyetminh.js` |
| `b1_slide_day_du.html` | Bản đầy đủ 54 slide (quá tải, giữ để lấy lại slide: hồi quy, PCA, K-Means bằng code, lab rượu vang...) |
| `b1_slide_files/hoat_hinh.js` | Hoạt hình của buổi (cả hai bản dùng chung). Từ 22/12/2026 thêm `hoa-thanh-so` (bông hoa → hàng số → X, y) và `bon-ham` (train_test_split → fit → predict → accuracy_score) |
| `b1_slide_files/ve.js`, `du_lieu.js` | Biểu đồ, ảnh chữ số, ma trận nhầm lẫn |
| `b1_slide_files/tao_du_lieu.py` | Chạy code của bản đầy đủ (gồm cả code bản v2 dùng), sinh `du_lieu.js` |

Bản 22/12/2026 (làm cho người mới dễ hiểu hơn): slide 28 thay lưới X/y trừu tượng bằng hoạt hình bông hoa (số iris thật), slide 29 thay bảng hàm bằng hoạt hình 4 hàm / 4 biến, slide 36 thêm nấc đọc theo hàng (`data-hang` trong `ve.js`), thêm slide 37 "Từ điển nhỏ". Bản 24/12/2026: thêm slide 4 "LV2 học gì, không học gì" (dùng ChatGPT / làm ra ChatGPT / tự dạy máy từ dữ liệu của mình), lộ trình slide 3 ghi đúng nội dung pptx từng buổi. Số slide ở trên là số hiện tại.

Số liệu trong hoạt hình vặn núm, train/test (11/12), K-Means, KNN, sơ đồ 16 hàng ở slide 29 (3/4 đúng) là minh họa. Kết quả trên slide lấy với scikit-learn 1.10.0.

Dự kiến thời lượng (chưa dạy thử): mở đầu 15', ML là gì 33', phân loại 27', nghỉ 10', Scikit-Learn 35', chữ số 22', tổng kết 8'.

**Chưa có:** notebook thực hành, bản PDF cho học viên (xuất bằng `?pdf`, xem README bộ máy).

## Buổi 2–4 (soạn 15/12/2026, chưa dạy thử, GV chưa duyệt phạm vi)

Cùng cấu trúc: `tai_lieu_giang_vien/buoi_N/bN_slide.html` + `bN_slide_files/{hoat_hinh.js, du_lieu.js, tao_du_lieu.py}`. Ô code đã chạy bằng `chay_code.py` với scikit-learn 1.10.0, pandas 3.1.2 (máy học viên có thể hiện dtype `object` thay vì `str`).

| Buổi | File | Số slide | Nội dung | Số liệu tự tạo (nói rõ với GV) |
|---|---|---|---|---|
| 2 | `b2_slide.html` | 36 | Loại dữ liệu, mean/median/mode, độ lệch chuẩn, histogram, lệch/nhọn, boxplot, bảng chéo, tương quan, matplotlib/seaborn. Dữ liệu: `smarttech_sales.csv` (cùng thư mục) | Dãy 7,3,4,1,7,6 và hai lớp điểm thi trong hoạt hình |
| 3 | `b3_slide.html` | 30 | One-hot, ngày giờ, ô trống, chuẩn hóa (KNN rượu vang 72% → 94%), pipeline, CountVectorizer; A/B testing, H0/H1, hoán vị, p-value, một/hai phía, lỗi loại 1/2, t-test, bootstrap | **A/B giả lập** (A 100/1000, B 128/1000, seed cố định); bảng ô trống 4×2; 3 câu CountVectorizer |
| 4 | `b4_slide.html` | 32 | Hồi quy tuyến tính, gradient descent (chỉ trực giác), đa thức, kiểm tra chéo, validation_curve, logistic, ma trận nhầm lẫn, precision/recall, ROC, softmax, Naive Bayes | **Nhà** (40 căn) và **đường cong sin + nhiễu** giả lập; ung thư vú, iris là bộ có sẵn của sklearn |

Quyết định lược bớt (GV có thể đổi): Buổi 2 bỏ ridge/contour/chi tiết hàm seaborn; Buổi 3 chưa có thí nghiệm hoán vị cho nhiều nhóm; Buổi 4 để Gradient Descent chi tiết cho Buổi 6 và Ridge/Lasso cho Buổi 5, Naive Bayes chỉ 1 slide. Buổi 3 và 4 hơi ít slide hơn mức 35–40 vì có nhiều slide code dài; cần dạy thử để chỉnh.

Buổi 3 cần `python -m pip install scipy` (ô t-test); Buổi 2 cần `seaborn`.

**Chưa có cho Buổi 2–4:** notebook thực hành, thuyết minh, bản PDF học viên.

## Kiểm slide

`.venv` của repo không có scikit-learn: tạo venv tạm ngoài repo, cài `scikit-learn pandas numpy matplotlib playwright pillow`, rồi chạy `../_chung/slide_engine/chup_slide.py`.
