# Python LV2 (Python2), theo khuôn chung của repo

Khóa Machine Learning 10 buổi, học viên đã học Python LV1 (`../Python1/`). Slide PowerPoint gốc của MCI (`PYTHON LV2 BUỔI N.pptx`) đang nằm ngay trong thư mục này, chỉ đọc.

```
Python2/
  tai_lieu_giang_vien/buoi_N/    bản giảng viên, tên file bắt đầu bằng bN_
  tai_lieu_hoc_vien/buoi_N/      file phát cho học viên (chưa có)
```

## Slide HTML

| File | Nội dung |
|---|---|
| `tai_lieu_giang_vien/buoi_1/b1_slide.html` | 54 slide (14/12/2026): Machine Learning là gì, phân loại bài toán, X và y, Estimator API (hồi quy, Naive Bayes, PCA, K-Means), chữ số viết tay, lab rượu vang, BTVN. Bỏ các slide giới thiệu MCI trong bản pptx |
| `tai_lieu_giang_vien/buoi_1/b1_slide_v2.html` | **Bản dùng dạy**, 38 slide cho 2,5 giờ. Phần 2 có hoạt hình KNN, K-Means, chụp bóng, không code; Phần 3 chỉ một ví dụ iris. `b1_slide.html` là bản đầy đủ, giữ để tham khảo |
| `b1_slide_files/tao_du_lieu.py` | Chạy lại code trên slide (scikit-learn 1.10.0), in kết quả và sinh `du_lieu.js` |
| `b1_slide_files/hoat_hinh.js` | Hoạt hình giải thích khái niệm (thư rác, vặn núm có thanh trượt, học có giám sát, train/test, chụp bóng, K-Means, KNN, làm phẳng ảnh) |
| `b1_slide_files/nen_sang.css` | Nền sáng (mặc định), ô code giữ tối. Phím **B** đổi sáng/tối, `?toi` ép nền tối |
| `b1_slide_files/ve.js` | Vẽ biểu đồ, ảnh pixel, ma trận nhầm lẫn từ `du_lieu.js` |

- Bộ máy chung `../_chung/slide_engine/`, dùng theme `theme_python.css`. Xem README ở đó.
- Sửa code hay số liệu trên slide thì chạy lại `tao_du_lieu.py` để đối chiếu.
- GV yêu cầu (14/12/2026): lớp non-IT, ưu tiên giải thích bằng hoạt hình từng nấc bấm, không trang trí suông.
- GV chốt phạm vi Buổi 1 (2,5 giờ): làm quen ML, phân loại ML, tổng quan và hàm thường dùng của Scikit-Learn, biểu diễn dữ liệu, Estimator, chữ số viết tay. Không đi sâu code thuật toán.
- Buổi 1 chưa có notebook thực hành và thuyết minh.
