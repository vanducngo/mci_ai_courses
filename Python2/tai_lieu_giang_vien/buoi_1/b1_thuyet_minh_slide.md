# Python LV2 · Buổi 1: kịch bản giảng theo slide HTML

Đi kèm `b1_slide.html` (cùng thư mục), 40 slide. Đang chiếu slide, bấm phím **N** để mở lời giảng ở cửa sổ riêng (cho phép popup nếu trình duyệt chặn). Mỗi mục `### Slide` ứng với một slide; các gạch đầu dòng theo thứ tự các lần bấm ▶. Gõ `#số` sau tên file để mở thẳng slide đó, ví dụ `b1_slide.html#28`. Sửa file này xong thì chạy `python b1_slide_files/tao_thuyet_minh.py` để cập nhật cửa sổ phím N.

- Giọng nói với lớp: "mình" và "các bạn".
- **Chốt:** câu nên nói nguyên văn. **Hỏi lớp:** câu hỏi để kéo lớp tham gia. *GV hiểu:* giải thích thêm để GV nắm chắc, không cần nói ra.
- ⚠ là điểm dễ sai hoặc cần kiểm trước giờ dạy.
- Số liệu **minh họa** (không phải kết quả chạy thật): hoạt hình vặn núm (slide 10), chia train/test 11/12 (slide 15), K-Means, KNN, sơ đồ 16 hàng ở slide 29. Mọi con số trong ô code và ở slide 28, 36 là **số thật** (scikit-learn 1.10.0).

| Phần | Slide | Mốc | Ước lượng |
|---|---|---|---|
| Mở đầu | 1–5 | 00:00 | 15 phút |
| Phần 1: Machine Learning là gì | 6–15 | 00:15 | 33 phút |
| Phần 2: Phân loại bài toán | 16–23 | 00:48 | 27 phút |
| Giải lao | 24 | 01:15 | 10 phút |
| Phần 3: Scikit-Learn và dữ liệu | 25–30 | 01:25 | 35 phút |
| Phần 4: Chữ số viết tay | 31–36 | 02:00 | 22 phút |
| Tổng kết | 37–40 | 02:22 | 8 phút |

Nếu trễ giờ: rút ngắn slide 11, 12, 20, 22 (chỉ đọc ý chính), không cắt slide 28–30 vì đó là cầu nối từ khái niệm sang code.

## Trước giờ dạy

1. Đọc và nói thử thành tiếng `b1_kich_ban_giang.md` (lời thoại đầy đủ và kiến thức nền). Mở `b1_slide.html` bằng Edge hoặc Chrome, bấm thử phím N (cho phép popup), F (toàn màn hình), M (mục lục).
2. Trên máy mình, chạy thử ô `[1]` đến `[7]` trong một notebook trống để chắc kết quả khớp slide: `0.9736842105263158` và `0.8333333333333334`.
3. Nhắn lớp trước buổi: cài sẵn `python -m pip install scikit-learn pandas numpy matplotlib jupyter`. Ai cài trước thì đầu giờ đỡ mất thời gian.
4. Đọc mục **Những chỗ người mới hay vấp** ở cuối file.

Mục tiêu buổi này không phải là thuật toán. Hết buổi, học viên phải trả lời được ba câu: *máy học là gì*, *bài này thuộc loại nào*, và *X, y, fit, predict là gì*. Cả buổi xoay quanh một hình ảnh: **mô hình là công thức có núm vặn; học là vặn núm cho khớp dữ liệu có đáp án**.

---

## Mở đầu

### Slide 1: Bìa
- Chào lớp, giới thiệu: LV1 các bạn đã biết dùng Python để *đọc và vẽ* dữ liệu. LV2 là bước tiếp: dùng dữ liệu để *dự đoán*.
- Chỉ vào ô code: "Hết buổi hôm nay các bạn tự viết được 5 dòng này. Máy sẽ đoán đúng loài của 37 trên 38 bông hoa mà nó chưa từng thấy."
- Không giải thích code lúc này. Chỉ gieo tò mò.

### Slide 2: Hôm nay học gì
- Đọc lướt 4 phần. **Chốt:** "Hai phần đầu là hiểu, hai phần sau là làm."
- ▶ Thẻ "Bạn đã có từ LV1": nhắc lại cho yên tâm, pandas và notebook là đủ.
- ▶ **Chốt:** "Hôm nay gần như không có công thức toán. Mình cần hiểu bức tranh chung và chạy được mô hình đầu tiên."

### Slide 3: Lộ trình 10 buổi
- Buổi 1 là bản đồ cả khóa. Đi một lượt cả 10 buổi, mỗi buổi một câu, kèm câu hỏi đời thường mà buổi đó trả lời (lời thoại đầy đủ ở `b1_kich_ban_giang.md`).
- Giai đoạn 1: Buổi 2 EDA, "nhìn dữ liệu trước khi tin nó". Buổi 3 chuẩn bị đặc trưng, A/B testing: "thay đổi này có hiệu quả thật hay do may?"
- ▶ Giai đoạn 2, các mô hình: Buổi 4 hồi quy, phân loại, đánh giá. Buổi 5 Ridge, Lasso, cây quyết định, Random Forest, SVM. Buổi 6 máy vặn núm thế nào (Gradient Descent). Buổi 7 phân cụm và PCA.
- ▶ Giai đoạn 3: Buổi 8 mạng nơ-ron. Buổi 9–10 xử lý văn bản: biến chữ thành số, phân loại đánh giá phim khen / chê.
- **Chốt:** "Cả khóa làm với dữ liệu dạng bảng và văn bản ngắn, trên máy tính cá nhân. Hết khóa các bạn tự làm được một dự án dự đoán nhỏ từ đầu đến cuối."

### Slide 4: LV2 học gì, và không học gì
- **Hỏi lớp** trước khi bấm: "Nghe Machine Learning, bạn nghĩ khóa này dạy gì?" Thường sẽ có người nói "dạy dùng ChatGPT" hoặc "dạy làm ChatGPT".
- ▶ Việc 1, dùng ChatGPT, Claude: các bạn đã làm rồi. Khóa này **không** dạy viết prompt.
- ▶ Việc 2, tự làm ra một ChatGPT: việc của vài công ty lớn, dữ liệu hàng nghìn tỷ chữ, hàng chục nghìn chip, chi phí hàng chục triệu USD trở lên. Ngoài tầm một khóa học (và ngoài tầm cả nhiều công ty).
- ▶ Việc 3, khóa này: tự dạy máy từ **bảng dữ liệu của mình**, trên laptop, vài giây. Ví dụ đoán doanh số, chia nhóm khách, đọc chữ số, lọc đánh giá khen / chê.
- ▶ Buổi 8–10 mở nắp xem nguyên lý bên trong ChatGPT ở bản thu nhỏ.
- **Chốt:** "ChatGPT là chiếc xe hơi các bạn đang lái. Khóa này không dạy lái xe, cũng không dạy xây nhà máy ô tô. Khóa này dạy các bạn tự làm một chiếc xe đạp chạy tốt, và hiểu vì sao xe chạy được."
- ⚠ Đừng chê ChatGPT. Ý là: hai công cụ cho hai việc khác nhau. Câu hỏi về số liệu công ty (dự báo, phân nhóm từ bảng Excel) thường cần mô hình ML riêng, nhỏ, rẻ, giải thích được.

### Slide 5: Chuẩn bị: cài scikit-learn
- Cho cả lớp làm **ngay**, trong lúc mình giảng Phần 1 thì máy cài.
- ▶ 1 mở Terminal trong VS Code. ▶ 2 gõ lệnh cài. Mac gõ `python3`. ▶ 3 tạo file `b1_thuchanh.ipynb`, chọn kernel đúng Python đã cài. ▶ 4 chạy ô kiểm tra.
- **Chốt:** "Tên lúc cài là `scikit-learn`, tên lúc import là `sklearn`. Đừng gõ `import scikit-learn`."
- ⚠ Lỗi hay gặp: cài xong vẫn báo `No module named 'sklearn'`. Nguyên nhân: kernel của notebook là một Python khác. Cách nhanh nhất: chạy ô `%pip install scikit-learn` ngay trong notebook, rồi Restart kernel.
- Phiên bản khác `1.10.0` vẫn được, miễn chạy ra số.

## Phần 1: Machine Learning là gì

### Slide 6: Phần 1: Machine Learning là gì
- Đọc câu dưới tiêu đề. **Chốt:** "Thay vì tự viết luật, ta đưa ví dụ cho máy và để máy tìm ra luật." Đây là câu quan trọng nhất của Phần 1.

### Slide 7: Lọc thư rác: viết luật bằng tay
- Chỉ đoạn code bên trái: "Với kiến thức LV1, bạn sẽ lọc thư rác bằng if/elif như thế này."
- ▶ Thư "trúng thưởng" vào thùng rác: luật đúng. ▶ Thư họp vào hộp thư: luật đúng.
- ▶ Thư viết lách "tr.úng th.ưởng": lọt vào hộp thư. **Hỏi lớp:** "Vậy mình thêm luật gì?" Lớp sẽ gợi ý thêm `elif`. Trả lời: "Kẻ gửi rác lại đổi cách viết khác. Mình không bao giờ viết đủ luật."
- ▶ **Chốt:** "Máy học làm ngược lại: đưa 10.000 lá thư đã đánh dấu rác hoặc không rác, để máy tự rút ra luật."

### Slide 8: Lập trình thường và Machine Learning
- Hàng trên: lập trình thường. Mình đưa dữ liệu và luật, máy tính ra kết quả. Đây là cái các bạn làm ở LV1.
- ▶ Hàng dưới: Machine Learning. Mình đưa dữ liệu **và đáp án**.
- ▶ Máy trả ra **luật**. Luật máy tìm ra gọi là **mô hình**.
- ▶ Có mô hình rồi thì đem dùng như một hàm: đưa dữ liệu mới vào, nhận dự đoán.
- **Chốt:** "Lập trình thường: người viết luật. Máy học: máy tìm luật từ ví dụ có đáp án."

### Slide 9: Định nghĩa
- Đọc định nghĩa, nhấn vào hai mục đích: *hiểu* dữ liệu, hoặc *dự đoán* dữ liệu mới.
- ▶ Mô hình là một công thức có "núm vặn". Ví dụ quen từ cấp 2: `y = a*x + b`.
- ▶ Học là máy tự vặn `a`, `b` cho khớp dữ liệu nhất.
- ▶ Dự đoán là đem `a`, `b` đã vặn xong ra dùng với `x` mới.
- ▶ ML là chỗ gặp nhau của thống kê và lập trình. Đó là lý do LV1 học pandas trước.

### Slide 10: Học là vặn núm
- Slide có thanh trượt **kéo được bằng chuột**. Nên kéo thật trước lớp.
- Trục ngang: chi quảng cáo; trục dọc: doanh thu. Chấm xanh là dữ liệu thật đã có. Đường vàng là "đường đoán" của mô hình. Vạch đỏ đứt là chỗ đoán lệch.
- Lúc đầu: núm vặn bừa, đường lệch nhiều, thanh "mức sai" dài và đỏ.
- ▶ Thử bộ núm khác: vẫn sai, theo kiểu khác.
- ▶ Bộ núm tốt nhất: vạch đỏ ngắn nhất, thanh chuyển xanh, "khớp nhất rồi!".
- **Chốt:** "Máy học chỉ là thế này: thử, đo xem sai bao nhiêu, vặn lại, lặp đến khi ít sai nhất. Khác ở chỗ máy làm việc này với hàng nghìn núm, trong vài giây."
- **Hỏi lớp:** mời 1 bạn nói "kéo núm a lên thì đường thay đổi thế nào?"
- ⚠ Số liệu 8 điểm là minh họa. *GV hiểu:* "mức sai" ở đây là RMSE (căn trung bình bình phương sai số); chưa cần nói tên với lớp.

### Slide 11: AI · Machine Learning · Deep Learning
- Vòng lớn: AI, mọi cách làm máy "khôn", kể cả viết luật bằng tay như máy chơi cờ đời đầu.
- ▶ ML nằm trong AI: cách làm máy khôn **bằng dữ liệu**.
- ▶ Deep Learning nằm trong ML: dùng mạng nơ-ron nhiều lớp, mạnh với ảnh, tiếng nói, văn bản. ChatGPT, Claude thuộc vòng này.
- ▶ Khóa này tập trung vòng giữa; Buổi 8 mới bước vào vòng trong cùng.
- Nếu trễ giờ: nói 1 câu cho cả slide và qua.

### Slide 12: Bạn gặp ML hằng ngày
- Mỗi ▶ hiện một dòng. Với mỗi dòng, đọc theo khuôn "đưa vào… máy trả ra…".
- Dừng ở dòng gọi xe: "Ở đây máy trả ra **một con số**, khác với dòng Gmail trả ra **một nhóm**. Nhớ sự khác nhau này, Phần 2 sẽ dùng."
- ▶ **Hỏi lớp:** mỗi bạn gõ vào chat 1 ứng dụng nữa, nói rõ đưa gì vào, nhận gì ra. Đọc 2–3 câu trả lời hay. Câu trả lời mơ hồ ("AI của Facebook") thì hỏi lại: "Đưa vào cái gì?"

### Slide 13: Máy học từ ví dụ như thế nào
- Đây là quy trình học có giám sát, nói chậm. Hoạt hình bên phải chạy cùng danh sách.
- ▶ 1 Chuẩn bị ví dụ **có đáp án**: chồng thư mẫu đã dán nhãn Rác / Không rác.
- ▶ 2 Đưa thư mẫu vào mô hình.
- ▶ 3 Mô hình đoán "Không rác", đáp án là "Rác": sai.
- ▶ 4 Vặn núm (các núm trên mô hình xoay), lần sau đoán đúng.
- ▶ 5 Thư mới, chưa có đáp án: mô hình đã học đoán "Rác".
- ▶ **Chốt:** "Giống học sinh ôn thi: làm đúng đề đã ôn thì chưa nói lên gì. Phải thử bằng đề mới." Câu này sẽ quay lại ở slide 15 và slide 29.

### Slide 14: Toàn cảnh một dự án ML
- Đọc từng mũi tên theo ▶, chỉ chip "Buổi…" để học viên thấy mỗi khâu học ở đâu.
- ▶ (cuối) **Chốt:** "Trong thực tế phần lớn thời gian nằm ở hai ô đầu: lấy và làm sạch dữ liệu. Dữ liệu bẩn thì mô hình giỏi mấy cũng sai." Đó là lý do Buổi 2–3 học EDA và chuẩn bị dữ liệu trước khi học thuật toán.

### Slide 15: Chia dữ liệu: phần để học, phần để thi
- Mỗi chấm là một bông hoa đã biết loài (màu là loài).
- ▶ Xáo trộn. **Hỏi lớp:** "Vì sao phải xáo?" Nếu dữ liệu xếp theo loài mà cắt thẳng, tập thi có thể toàn một loài.
- ▶ Chia 36 bông để học (train), 12 bông để thi (test). Tỉ lệ thường dùng là 3/4 và 1/4.
- ▶ Mô hình chỉ học từ 36 bông.
- ▶ Đem 12 bông chưa thấy bao giờ ra thi: đúng 11/12. Con số này mới đáng tin.
- ▶ **Chốt:** "Không bao giờ cho mô hình học trên tập test. Giống lộ đề: điểm cao mà vô nghĩa."
- ⚠ 11/12 là số minh họa.

## Phần 2: Phân loại bài toán

### Slide 16: Phần 2: Phân loại bài toán
- Hai câu hỏi để phân loại mọi bài: *có đáp án để học không?* và *muốn máy trả ra cái gì?*

### Slide 17: Hai nhánh chính
- ▶ Có giám sát: dữ liệu có đáp án (thư đã dán nhãn).
- ▶ Không giám sát: dữ liệu không có đáp án, máy tự tìm cấu trúc.
- ▶ Có giám sát chia hai: đoán **nhóm** (classification) hay đoán **số** (regression).
- ▶ Không giám sát có ba bài hay gặp: phân cụm, giảm chiều, luật kết hợp.
- Học viên non-IT dễ rối vì tên tiếng Anh. Nói rõ: "Tên tiếng Anh các bạn sẽ gặp trong tài liệu, nên ghi cả hai."

### Slide 18: Có giám sát: đoán nhóm hay đoán số?
- Bên trái, phân loại: chấm vàng một nhóm, chấm xanh một nhóm.
- ▶ Mô hình học ra một đường ranh giới giữa hai nhóm.
- ▶ Bên phải, hồi quy: các điểm nằm dọc một xu hướng, mô hình học ra một đường đi xuyên qua chúng.
- ▶ Quay lại bên trái: một điểm mới (dấu ?) đến. ▶ Nó nằm phía nhóm xanh, vậy đoán là nhóm xanh.
- ▶ Bên phải: có x mới, dóng lên đường, dóng sang ngang ra y. Câu trả lời là một con số.
- **Chốt:** "Mẹo phân biệt: câu trả lời đếm được trên đầu ngón tay (rác/không rác, số 0–9) là phân loại. Câu trả lời là số đo liên tục (giá nhà, nhiệt độ) là hồi quy."
- ⚠ Bẫy hay gặp: "đoán số 0–9 của chữ viết tay" là **phân loại**, dù đáp án là con số, vì chỉ có 10 nhóm và số 7 không "lớn hơn" số 3 theo nghĩa nào.

### Slide 19: Phân loại: xem hàng xóm là ai
- Ví dụ một thuật toán phân loại cụ thể, dễ hiểu nhất: KNN, "nhìn hàng xóm".
- ▶ 1 Đặt bông hoa mới lên biểu đồ theo số đo của nó.
- ▶ 2 Khoanh 5 bông gần nhất (K = 5).
- ▶ 3 Đếm phiếu: 2 vàng, 3 xanh.
- ▶ 4 Xanh thắng. Bông mới được đoán là loài xanh.
- **Chốt:** "Gần mực thì đen, gần đèn thì rạng. KNN đoán bạn là ai bằng cách xem bạn đứng gần ai."
- Hôm nay chỉ minh họa, chưa code KNN. Bài tập về nhà câu 4 (thử thách) sẽ cho các bạn tự thử.

### Slide 20: Không giám sát: tự tìm cấu trúc
- Clustering: gom khách hàng giống nhau thành nhóm. ▶ Các vòng nét đứt là các nhóm máy tìm ra.
- ▶ Giảm chiều: 100 cột nén còn 2 cột để vẽ được. Slide 22 sẽ nói kỹ.
- ▶ Luật kết hợp: phân tích giỏ hàng. Ví dụ quen: mua điện thoại thì hay mua ốp lưng.
- **Hỏi lớp:** "Siêu thị gần nhà bạn xếp gì cạnh mì gói?"

### Slide 21: Phân cụm: máy tự chia nhóm
- Không ai cho biết trước nhóm nào. Máy chỉ biết: chia thành 3 nhóm.
- ▶ 1 Thả 3 tâm (ngôi sao) vào chỗ bất kỳ, cố ý đặt sai.
- ▶ 2 Mỗi điểm theo tâm gần nhất (các đường nối).
- ▶ 3 Mỗi tâm dời về giữa nhóm của nó.
- ▶ 4 Chia lại: vài điểm đổi phe.
- ▶ 5 Lặp đến khi không ai đổi nữa: ba nhóm hiện rõ.
- **Chốt:** "Máy không biết đây là 'khách sinh viên' hay 'khách văn phòng'. Đặt tên nhóm là việc của con người." Thuật toán này học kỹ ở Buổi 7.

### Slide 22: Giảm chiều giống như chụp bóng
- Ví dụ đời thường: chiếu đèn vào một vật để lấy bóng trên tường. Bóng là bản 2 chiều của vật 3 chiều; chọn góc đèn đúng thì bóng vẫn nhận ra vật.
- Lúc đầu: dữ liệu 2 cột là một đám điểm.
- ▶ Chiếu xuống trục đỏ đặt sai hướng: bóng dồn cục, các điểm chồng lên nhau, mất thông tin.
- ▶ Đổi trục theo hướng dữ liệu trải dài: bóng trải rộng, các điểm vẫn phân biệt được.
- ▶ Chỉ giữ lại bóng: 2 cột đã nén thành 1 cột.
- *GV hiểu:* đây là trực giác của PCA: tìm hướng mà dữ liệu trải rộng nhất. Không cần nói tên PCA nếu lớp không hỏi.

### Slide 23: Bài này thuộc loại nào?
- Cho lớp 1 phút gõ đáp án vào chat cho cả 5 câu, rồi mới bấm.
- ▶ 1 Giá điện thoại cũ: B hồi quy (một con số).
- ▶ 2 X-quang có bệnh không: A phân loại (có/không).
- ▶ 3 Chia khách khi chưa có nhóm sẵn: C phân cụm. Từ khóa là "chưa có nhóm sẵn".
- ▶ 4 60 câu hỏi vẽ thành 2 chiều: D giảm chiều.
- ▶ 5 Có vỡ nợ không: A phân loại. **Hỏi lớp:** "Nếu đổi câu hỏi thành 'khả năng vỡ nợ bao nhiêu phần trăm' thì sao?" Gợi ý: vẫn thường xem là phân loại, vì mô hình phân loại có thể trả xác suất. Buổi 4 sẽ gặp lại.
- Khen các bạn đúng câu 3 và 4, hai câu khó nhất.

### Slide 24: Nghỉ 10 phút
- Trong giờ nghỉ, đi một vòng xem ai chưa chạy được ô kiểm tra `sklearn.__version__`. Sau giờ nghỉ toàn bộ là code.

## Phần 3: Scikit-Learn và dữ liệu

### Slide 25: Phần 3: Scikit-Learn và dữ liệu
- **Chốt:** "Phần này chỉ có hai ý: dữ liệu phải đúng **hình dạng**, và mô hình nào cũng gọi theo **một cách**."

### Slide 26: Scikit-Learn
- Thư viện học máy phổ biến nhất của Python; miễn phí, dùng trong cả công ty lớn.
- ▶ Tài liệu: scikit-learn.org, mỗi thuật toán có ví dụ chạy được. ▶ Có sẵn dữ liệu mẫu, không cần tải file.
- ▶ Ba dòng import: mỗi thứ nằm ở một ngăn riêng (`datasets` là dữ liệu, `linear_model` là mô hình, `metrics` là chấm điểm). Không cần nhớ, khi dùng sẽ tra.

### Slide 27: Bộ dữ liệu hoa iris
- Cho lớp gõ ô `[2]` theo. Bộ iris là "Hello World" của Machine Learning: 150 bông, 3 loài, mỗi bông đo 4 số.
- ▶ `(150, 5)`: 150 hàng, 5 cột. `head()` hiện 5 hàng đầu.
- ▶ sepal = đài hoa (lá xanh bên ngoài), petal = cánh hoa. `target` = loài, đã mã hóa thành 0, 1, 2 (setosa, versicolor, virginica).
- **Hỏi lớp:** "Vì sao loài lại thành số 0, 1, 2 mà không để chữ?" Ý đúng: máy chỉ tính được với số.

### Slide 28: Bông hoa biến thành bảng số như thế nào
- Đây là slide **quan trọng nhất** cho người mới. Đi chậm. Mục tiêu: học viên hiểu "dữ liệu cho máy học" nghĩa là một bảng số, mỗi hàng là một vật thật.
- Lúc đầu: một bông hoa. Hỏi: "Máy có nhìn thấy bông hoa này không?" Không, máy chỉ thấy số.
- ▶ Lấy thước đo 4 chỗ: đài dài, đài rộng (vạch vàng), cánh dài, cánh rộng (vạch đỏ). Thêm nhãn loài setosa, mã hóa thành 0.
- ▶ 5 con số bay vào bảng thành **một hàng**: `5.1  3.5  1.4  0.2  0`. Đây đúng là hàng đầu tiên trong `df.head()` ở slide trước.
- ▶ Đo 150 bông, được 150 hàng. Ba hàng đầu là setosa (loài 0), hai hàng giữa là loài 1, hai hàng cuối loài 2. Cho lớp nhìn: loài 2 có cánh dài hơn hẳn (6.0, 5.1 so với 1.4). Máy sẽ dựa vào chênh lệch kiểu này để phân biệt.
- ▶ Khung xanh lá: **1 hàng = 1 mẫu** (sample), một bông hoa. Khung tím: **1 cột = 1 đặc trưng** (feature), một loại số đo.
- ▶ Tách bảng làm hai: khối vàng là **X** (4 cột số đo: đề bài), cột xanh là **y** (loài: đáp án). Đọc hai dòng code dưới khung: đây là hai dòng các bạn sẽ gõ ở slide 30.
- **Chốt:** "X là đề, y là đáp án. X luôn là bảng hai chiều: hàng là mẫu, cột là đặc trưng. y là một cột, mỗi mẫu một đáp án. Số hàng của hai bên phải bằng nhau."
- **Hỏi lớp:** "Nếu bài toán là đoán giá nhà, thì một hàng là gì? Cột X là gì? y là gì?" (Một căn nhà; diện tích, số phòng, quận…; giá nhà.)
- *GV hiểu:* tên `n_samples`, `n_features` là cách tài liệu Scikit-Learn gọi số hàng, số cột. Hình dạng X là `(n_samples, n_features)` = `(150, 4)`, y là `(150,)`.

### Slide 29: Bốn hàm thường dùng, theo đúng thứ tự
- Slide thứ hai **quan trọng nhất**. Người mới hay rối vì 4 biến `X_train, X_test, y_train, y_test`. Hoạt hình cho thấy mỗi biến từ đâu ra. Dải đen phía trên luôn hiện dòng code của bước đang chiếu.
- Lúc đầu: X (khối vàng, đề) và y (cột màu, đáp án). Sơ đồ chỉ vẽ 16 hàng thay cho 150.
- ▶ `train_test_split(X, y)`: xáo rồi cắt. 3/4 để học thành `X_train`, `y_train`; 1/4 cất đi làm đề thi thành `X_test`, `y_test` (khung đỏ nét đứt). Một lần cắt ra **4 mảnh**, vì vừa tách hàng (học / thi) vừa tách cột (đề / đáp án).
- ▶ `model = GaussianNB()`: tạo một mô hình trống, núm vặn còn bừa, chưa biết gì.
- ▶ `model.fit(X_train, y_train)`: **ôn bài**. Đưa cả đề lẫn đáp án vào, các núm xoay. "fit" nghĩa là "cho khớp", đúng như vặn núm ở slide 10.
- ▶ `model.predict(X_test)`: **làm bài thi**. Chỉ đưa đề `X_test`, không đưa đáp án. Máy tự điền ra `y_du_doan`.
- ▶ `accuracy_score(y_test, y_du_doan)`: **chấm điểm**. Đặt đáp án thật cạnh bài làm, so từng ô: đúng 3, sai 1, điểm là 3/4 = 0.75.
- **Chốt:** "Ôn bài thì có đáp án, `fit(X_train, y_train)`. Đi thi thì không có đáp án, `predict(X_test)`. Chấm bài thì lôi đáp án đã cất ra, `accuracy_score(y_test, …)`."
- **Hỏi lớp:** "Ở bước predict, vì sao mình không đưa `y_test` vào?" (Đưa vào là lộ đề.)
- Note cuối: mọi mô hình trong Scikit-Learn đều dùng `fit` / `predict`. `transform()` dùng để biến đổi dữ liệu, gặp ở Buổi 3; hôm nay chỉ cần biết tên.
- ⚠ Số 3/4 là minh họa của sơ đồ, không phải kết quả iris thật (kết quả thật ở slide 30).

### Slide 30: Làm theo: mô hình đầu tiên
- Cả lớp gõ ô `[3]` theo. Code hiện dần từng khối theo ▶, mỗi khối khớp một bước của slide 29.
- Lúc đầu chỉ có 3 dòng import. ▶ Tách X, y rồi chia 4 mảnh. `random_state=1` để cả lớp xáo giống nhau và ra cùng một con số. ▶ Tạo, học, đoán. ▶ Chấm điểm.
- ▶ Kết quả `0.9736842105263158`: đúng 37 trên 38 bông.
- **Hỏi lớp:** "Vì sao là 38 bông?" 150 × 1/4 ≈ 38: tập thi mặc định là 25%.
- ▶ Mời mọi người gửi con số vào chat. Ai ra số khác: kiểm tra `random_state=1` và đã chạy ô `[2]` chưa.
- *GV hiểu:* GaussianNB (Naive Bayes) là mô hình phân loại dựa trên xác suất, học nhanh, không cần chỉnh gì. Chọn nó vì đơn giản, không phải vì nó tốt nhất. Nếu lớp hỏi: "Tên mô hình không cần nhớ hôm nay, Buổi 4 sẽ học kỹ. Hôm nay mình học cái **khung** fit / predict, khung này dùng cho mọi mô hình."
- ⚠ Lỗi hay gặp: `NameError: name 'df' is not defined` vì chưa chạy ô `[2]` (hoặc đã Restart kernel). Chạy lại từ trên xuống.

## Phần 4: Chữ số viết tay

### Slide 31: Phần 4: Chữ số viết tay
- Đây là bài thực tế: máy đọc mã bưu chính trên phong bì, đọc số tiền trên séc. Mình áp dụng **đúng khung code vừa học** cho dữ liệu ảnh.

### Slide 32: 1.797 ảnh chữ số viết tay
- Gõ ô `[4]`. ▶ `(1797, 8, 8)`: 1797 ảnh, mỗi ảnh 8 × 8 ô.
- ▶ 10 ảnh đầu. Ảnh rất mờ, rất nhỏ, nhưng mắt người vẫn đọc được.
- ▶ **Hỏi lớp:** "Máy có đọc được ảnh mờ thế này không?" Để lớp đoán, 10 phút nữa sẽ có câu trả lời.

### Slide 33: Máy không thấy hình, máy thấy số
- Bên trái: ảnh số 0 như mắt mình thấy.
- ▶ Bên phải: cùng ảnh đó như máy thấy, mỗi ô là một số từ 0 (trắng) đến 16 (đen nhất).
- ▶ Gõ ô `[5]`: `so.data`, `so.target`. ▶ `(1797, 64)`: mỗi ảnh thành một hàng 64 số.
- ▶ **Chốt:** "Lại đúng khuôn X của slide 28: hàng là mẫu (một ảnh), cột là đặc trưng (một ô pixel). Vậy dùng được mô hình vừa học."

### Slide 34: Làm phẳng: cắt ảnh thành 8 dải rồi nối lại
- Lúc đầu: ảnh 8 × 8.
- ▶ Tách 8 hàng ra. ▶ Nối 8 hàng thành một dải dài 64 ô. Giống cắt một tờ giấy thành 8 dải rồi dán nối đuôi nhau.
- ▶ Đặt tên: 64 cột là 64 đặc trưng; cuối hàng là đáp án y (số 0).
- ▶ Các ảnh khác cũng làm phẳng, xếp chồng lên: được bảng X kích thước 1797 × 64.
- **Hỏi lớp:** "Vậy mỗi bông hoa có 4 đặc trưng, mỗi ảnh có bao nhiêu đặc trưng?" (64.)

### Slide 35: Huấn luyện mô hình đọc số
- Gõ ô `[6]`. **Chốt:** "Y hệt code hoa iris, chỉ đổi tên dữ liệu." Code hiện dần theo ▶: chia, tạo mô hình, học và đoán, chấm.
- ▶ `0.8333…`, ▶ tức 83% trên 450 ảnh mới (1797 × 1/4 ≈ 450).
- ▶ **Hỏi lớp:** "83% là tốt hay tệ?" Đoán bừa giữa 10 chữ số chỉ đúng khoảng 10%, nên 83% là khá. Nhưng mình muốn biết: **sai ở đâu?**
- ⚠ Ô này dùng `random_state=0` (khác ô iris dùng 1). Không sao, chỉ cần gõ đúng như slide để ra cùng số.

### Slide 36: Ma trận nhầm lẫn (confusion matrix)
- Gõ ô `[7]`.
- ▶ Hình hiện ra. Cách đọc: **hàng** là số thật, **cột** là số máy đoán. Ô trên đường chéo (hàng 3, cột 3…) là đoán đúng, tô xanh. Ô ngoài đường chéo là nhầm, tô đỏ.
- ▶ Làm mẫu đọc **một hàng**: hàng số 2. Có 44 ảnh thật là số 2. Máy đọc đúng 20, đọc thành số 1 bảy lần, thành số 3 hai lần, thành số 8 tới 15 lần.
- ▶ Ô khoanh: nhầm nhiều nhất là 2 → 8. **Hỏi lớp:** "Vì sao số 2 hay bị nhầm thành 8?" Gợi ý: ảnh 8 × 8 quá mờ, nét cong của số 2 viết vội trông giống số 8.
- **Chốt:** "Con số 83% không cho biết điều này. Ma trận nhầm lẫn cho biết mô hình yếu ở đâu, để sửa đúng chỗ."
- Nếu còn giờ, cho lớp tự đọc hàng số 9: 30 đúng, nhầm sang 8 bảy lần.
- *GV hiểu:* số trong ô đếm theo 450 ảnh test, không phải toàn bộ 1797 ảnh. Cộng cả bảng ra 450, cộng đường chéo ra 375, và 375/450 = 0.8333, khớp accuracy ở slide 35.

## Tổng kết

### Slide 37: Từ điển nhỏ
- 7 từ tiếng Anh gặp suốt khóa. Đọc từng dòng, chỉ cột "Trong bài hoa iris" để học viên nối từ với thứ vừa làm tay.
- Khuyên học viên chụp màn hình slide này.

### Slide 38: Hôm nay học được gì
- Cột Khái niệm. ▶ Cột Dữ liệu. ▶ Cột Code.
- **Hỏi lớp:** gọi 1 bạn nói lại bằng lời của mình: "fit và predict khác nhau thế nào?"

### Slide 39: Bài tập về nhà
- Câu 1 quan trọng nhất: ai cũng làm được, không cần code, giúp nối ML với công việc thật.
- Câu 4 là thử thách: đổi `GaussianNB` thành `KNeighborsClassifier` (chính là KNN ở slide 19). Chỉ cần đổi 2 chỗ: dòng import và dòng tạo model. Đây là cách chứng minh "học một mô hình là dùng được các mô hình còn lại".
- Đáp án câu 4 (iris, `random_state=1`, KNN mặc định K = 5): `1.0`, đúng cả 38/38 bông, cao hơn GaussianNB (37/38). Nói với lớp: mô hình này thắng trên bộ này, không có nghĩa là thắng mọi bộ.

### Slide 40: Kết thúc
- Mời lớp gõ vào chat: 1 điều thích nhất, 1 điều còn mơ hồ. Ghi lại các điều mơ hồ để giải đáp đầu Buổi 2.
- Giới thiệu Buổi 2: EDA, hiểu dữ liệu trước khi đưa cho máy học.

---

## Những chỗ người mới hay vấp

| Hiểu nhầm | Cách gỡ |
|---|---|
| "Máy học là máy tự suy nghĩ như người" | Máy chỉ vặn núm cho ít sai nhất (slide 10). Không có dữ liệu có đáp án thì không học được gì. |
| Đáp án là con số thì là hồi quy | Nhìn xem đáp án có thứ tự, đo được không. Số 0–9 trên ảnh là nhãn, nên là phân loại (slide 18). |
| Tưởng X là một cột, y là một cột | X là cả bảng nhiều cột (đề), y chỉ một cột (đáp án) (slide 28). |
| Lẫn `X_test` với `y_test` | `X_` là đề, `y_` là đáp án; `_train` là phần ôn, `_test` là phần thi (slide 29). |
| Đưa `y_test` vào `predict` | `predict` chỉ nhận đề. Đáp án chỉ dùng lúc chấm điểm. |
| Điểm cao trên tập train là mô hình giỏi | Phải chấm trên tập test, dữ liệu mô hình chưa thấy (slide 15). |
| Accuracy cao là đủ | Xem ma trận nhầm lẫn để biết sai ở đâu (slide 36). |
| Phải nhớ tên thuật toán | Hôm nay chỉ cần nhớ khung: tạo, `fit`, `predict`, chấm điểm. Tên thuật toán học dần từ Buổi 4. |

## Câu hỏi hay gặp

- **"Máy em ra 0.97 nhưng số lẻ phía sau khác?"** Có thể do phiên bản scikit-learn khác. Hai chữ số đầu giống là được.
- **"random_state là gì, bỏ đi được không?"** Là "hạt giống" của lần xáo bài. Bỏ đi vẫn chạy, nhưng mỗi lần chạy xáo khác nhau nên ra số hơi khác; giữ lại để cả lớp so được với nhau.
- **"Vì sao không cho máy học hết 150 bông cho giỏi hơn?"** Thì không còn đề thi để biết nó giỏi thật hay chỉ học thuộc. Khi đã chọn xong mô hình, người ta mới cho học hết dữ liệu.
- **"Machine Learning khác ChatGPT thế nào?"** ChatGPT là Deep Learning, nằm trong ML (slide 11), học từ lượng văn bản khổng lồ. Nguyên tắc vẫn vậy: học từ dữ liệu, vặn núm cho ít sai. Khác ở số núm: hàng trăm tỷ.
- **"Học ML có cần giỏi toán không?"** Để dùng thì không: Scikit-Learn lo phần toán. Hiểu trực giác (như các hoạt hình hôm nay) là đủ để làm đúng và tránh sai.
