# Python LV2 · Buổi 1 · Kịch bản giảng đầy đủ (để luyện tập)

File này dành cho giảng viên **đọc to, tập nói** trước buổi dạy. Đi kèm `b1_slide.html` (40 slide).

- `b1_thuyet_minh_slide.md` là bản **gạch đầu dòng** để liếc khi đang dạy (phím **N**).
- File này là bản **lời thoại đầy đủ**: nói gì, nói lúc nào, làm gì trên màn hình, thêm phần kiến thức nền để thầy tự tin trả lời câu hỏi ngoài lề.

Cách đọc:

- `▶` = bấm chuyển một nấc trên slide.
- *[chữ nghiêng trong ngoặc vuông]* = hành động của giảng viên, không đọc ra.
- Đoạn trong khung `>` = lời nói với lớp. Không cần thuộc từng chữ: nắm ý, nói bằng giọng của mình. Câu **in đậm** trong lời thoại là câu chốt, nên nói gần như nguyên văn.
- Thời lượng ghi cạnh tên phần là ước lượng, chưa dạy thử.

Tinh thần cả buổi: học viên **lần đầu nghe tới Machine Learning**, trước đó chỉ quen dùng ChatGPT, Claude. Họ không cần thấy mình giỏi toán; họ cần thấy **"à, hóa ra là vậy, mình làm được"**. Nói chậm, ví dụ đời thường trước, thuật ngữ sau.

| Phần | Slide | Mốc | Thời lượng |
|---|---|---|---|
| Mở đầu: làm quen, bản đồ 10 buổi, LV2 không phải ChatGPT | 1–5 | 00:00 | 15 phút |
| Phần 1: Machine Learning là gì | 6–15 | 00:15 | 33 phút |
| Phần 2: Phân loại bài toán | 16–23 | 00:48 | 27 phút |
| Giải lao | 24 | 01:15 | 10 phút |
| Phần 3: Scikit-Learn và dữ liệu | 25–30 | 01:25 | 35 phút |
| Phần 4: Chữ số viết tay | 31–36 | 02:00 | 22 phút |
| Tổng kết | 37–40 | 02:22 | 8 phút |

---

# Phần A · Lời thoại từng slide

## Mở đầu (15 phút)

### Slide 1 · Bìa (1 phút)

*[Mở slide trước giờ học 5 phút. Khi lớp đủ, đứng dậy, cười.]*

> Chào cả lớp! Chào mừng các bạn đến với Python Level 2.
>
> Ở Level 1, các bạn đã dùng Python để **đọc** dữ liệu, **lọc** dữ liệu, **vẽ** biểu đồ. Tức là nhìn vào quá khứ: tháng trước bán được bao nhiêu, khách nào mua nhiều nhất.
>
> Level 2 đi thêm một bước: dùng dữ liệu quá khứ để **đoán tương lai**. Tháng sau bán được bao nhiêu? Khách này có sắp bỏ đi không? Lá thư này có phải lừa đảo không?

*[Chỉ vào ô code bên phải.]*

> Nhìn góc phải nhé. Năm dòng code này, giờ chắc các bạn đọc chưa hiểu. **Hết buổi hôm nay, các bạn sẽ tự gõ được năm dòng này**, và máy sẽ đoán đúng loài của 37 trên 38 bông hoa mà nó chưa từng nhìn thấy. Mình giữ lời hứa đó tới cuối buổi nha.

### Slide 2 · Hôm nay học gì (1,5 phút)

> Buổi hôm nay có 4 phần.
>
> Phần 1: Machine Learning là gì, nó khác cách lập trình các bạn học ở Level 1 chỗ nào.
> Phần 2: các loại bài toán. Gặp một bài toán, mình biết nó thuộc loại nào.
> Phần 3: thư viện Scikit-Learn, và cách đưa dữ liệu vào cho máy học.
> Phần 4: một bài trọn vẹn, dạy máy đọc chữ số viết tay.
>
> **Hai phần đầu là để hiểu, hai phần sau là để làm.**

▶ *[Thẻ "Bạn đã có từ LV1" hiện ra.]*

> Đồ nghề cần mang theo từ Level 1 chỉ có chừng này: Python cơ bản, pandas, vẽ biểu đồ, notebook trong VS Code. Ai quên chút ít cũng không sao, gặp tới đâu mình nhắc tới đó.

▶

> Và tin vui: **hôm nay gần như không có công thức toán.** Mục tiêu là hiểu bức tranh chung và chạy được mô hình đầu tiên. Toán, nếu có, để các buổi sau và cũng chỉ ở mức trực giác.

### Slide 3 · Lộ trình 10 buổi (4 phút)

*[Slide này là "bản đồ". Đi chậm, mỗi buổi một câu, gắn với một câu hỏi đời thường.]*

> Trước khi vào bài, mình đi một vòng cả khóa để các bạn biết 10 buổi tới mình sẽ đi đâu, và **dừng ở đâu**.
>
> Khóa chia làm 3 giai đoạn.
>
> **Giai đoạn 1 là Dữ liệu.** Buổi 1 hôm nay: làm quen Machine Learning.
> Buổi 2 là EDA, khám phá dữ liệu. Câu hỏi của Buổi 2 là: *"Dữ liệu này trông thế nào, có gì bất thường, có đáng tin không?"* Giống bác sĩ khám tổng quát trước khi kê đơn.
> Buổi 3 là chuẩn bị dữ liệu cho máy học, và A/B testing. Câu hỏi của Buổi 3: *"Đổi màu nút Mua hàng, doanh số tăng thật, hay chỉ do may mắn?"*

▶ *[Giai đoạn 2 hiện ra.]*

> **Giai đoạn 2 là các mô hình học máy.** Đây là phần chính của khóa.
> Buổi 4: hồi quy và phân loại. Đoán một con số, đoán một nhóm, và chấm điểm xem mô hình tốt cỡ nào.
> Buổi 5: thêm các mô hình mạnh hơn: Ridge, Lasso, cây quyết định, rừng cây (Random Forest), SVM. Nghe tên lạ, nhưng sẽ có hình minh họa hết.
> Buổi 6: mở nắp xem máy "vặn núm" như thế nào, cái tên là Gradient Descent. Lát nữa các bạn sẽ hiểu chữ "vặn núm" là gì.
> Buổi 7: phân cụm, tức máy tự chia khách hàng thành nhóm, và giảm chiều dữ liệu.

▶ *[Giai đoạn 3 hiện ra.]*

> **Giai đoạn 3 là nâng cao.**
> Buổi 8: mạng nơ-ron, nền móng của Deep Learning.
> Buổi 9 và 10: xử lý văn bản. Máy không đọc được chữ, vậy làm sao biến câu chữ thành con số? Bài cuối khóa là dạy máy đọc đánh giá phim và đoán người viết đang **khen** hay **chê**.
>
> **Cả khóa làm với dữ liệu dạng bảng và văn bản ngắn, trên chính máy tính của các bạn. Hết khóa, các bạn tự làm được một dự án dự đoán nhỏ từ đầu đến cuối.**

### Slide 4 · LV2 học gì, và không học gì (4 phút)

*[Đây là slide gỡ hiểu lầm lớn nhất của người mới. Hỏi trước, bấm sau.]*

> Mình hỏi thật nhé, các bạn gõ vào chat một câu thôi: **nghe "Machine Learning", bạn nghĩ khóa này sẽ dạy gì?**

*[Đợi 20–30 giây, đọc vài câu. Thường sẽ có "dạy dùng ChatGPT", "dạy làm chatbot", "làm AI". Cảm ơn từng câu, không chê.]*

> Hay quá. Cùng chữ "AI" nhưng thật ra có ba việc rất khác nhau. Mình xem từng việc.

▶ *[Thẻ Việc 1.]*

> **Việc 1: dùng ChatGPT, Claude.** Gõ câu hỏi, nhận câu trả lời. Mô hình có sẵn, do công ty khác làm, mình là người dùng. Việc này các bạn làm rồi, làm giỏi nữa là khác. **Khóa này không dạy cách viết prompt cho ChatGPT.**

▶ *[Thẻ Việc 2.]*

> **Việc 2: tự làm ra một con ChatGPT.** Để làm ra một mô hình như vậy, công ty phải cho máy đọc hàng nghìn tỷ chữ, chạy hàng chục nghìn con chip trong nhiều tháng, tốn hàng chục triệu đô trở lên, với cả đội kỹ sư hàng trăm người. Việc này ngoài tầm một khóa học, nói thật là ngoài tầm cả hầu hết các công ty. **Khóa này cũng không dạy làm ChatGPT.**

▶ *[Thẻ Việc 3, có viền vàng.]*

> **Việc 3, đây mới là khóa của mình: tự dạy máy từ dữ liệu của chính mình.** Dữ liệu là bảng Excel, file CSV ở công ty các bạn. Máy học ngay trên laptop, vài giây là xong. Làm ra được những thứ như: đoán doanh số tháng sau, chia khách hàng thành nhóm, đọc chữ số viết tay, lọc đánh giá khen hay chê.
>
> Một hình ảnh cho dễ nhớ: **ChatGPT là chiếc ô tô các bạn đang lái. Khóa này không dạy lái ô tô, cũng không dạy xây nhà máy ô tô. Khóa này dạy các bạn tự làm một chiếc xe đạp chạy tốt, và hiểu vì sao xe chạy được.**

▶ *[Ghi chú cuối hiện ra.]*

> Nhưng mình biết các bạn tò mò ChatGPT bên trong thế nào. Buổi 8 đến 10, mình sẽ mở nắp xem nguyên lý ở bản thu nhỏ: mạng nơ-ron là gì, máy biến chữ thành số ra sao. Hiểu nguyên lý, chứ không dựng lại ChatGPT.
>
> Thêm một ý: hai thứ này không đánh nhau. Hỏi ChatGPT "tháng sau cửa hàng em bán được bao nhiêu" thì nó không biết, vì nó chưa từng thấy số liệu của cửa hàng em. Muốn trả lời câu đó, phải có một mô hình học từ chính số liệu đó. Và khi viết code, các bạn hoàn toàn có thể nhờ ChatGPT giúp. Nhưng phải hiểu thì mới biết nó viết đúng hay sai. Khóa này cho các bạn cái hiểu đó.

### Slide 5 · Chuẩn bị: cài thư viện (4 phút)

> Giờ mình chuẩn bị đồ nghề luôn. Cài thư viện mất vài phút, cứ để máy cài trong lúc mình nói lý thuyết.

▶

> Bước 1: mở VS Code, vào menu **Terminal**, chọn **New Terminal**.

▶

> Bước 2: gõ đúng lệnh trên màn hình. Bạn nào dùng Mac thì gõ `python3` thay cho `python`. Enter, rồi cứ để nó chạy.

▶

> Bước 3: tạo một file mới tên `b1_thuchanh.ipynb`. Nhớ chọn kernel, tức là chọn Python mà mình vừa cài thư viện vào.

▶

> Bước 4: gõ ô kiểm tra này rồi chạy. Thấy hiện ra một số phiên bản, như `1.10.0`, là xong. Số khác một chút cũng được.
>
> Lưu ý nhỏ mà ai cũng vấp: **lúc cài thì gõ `scikit-learn`, lúc import thì gõ `sklearn`.** Hai cái tên khác nhau, đừng gõ `import scikit-learn` nha.

*[Nếu ai báo lỗi `No module named 'sklearn'`: bảo họ gõ `%pip install scikit-learn` vào một ô trong notebook, chạy, rồi Restart kernel. Ai chưa xong cứ để máy chạy, giờ nghỉ mình xử lý tiếp.]*

## Phần 1 · Machine Learning là gì (33 phút)

### Slide 6 · Trang chia phần (0,5 phút)

> Phần 1. Nếu cả buổi hôm nay các bạn chỉ nhớ được một câu, mình mong là câu này: **thay vì tự viết luật, ta đưa ví dụ cho máy và để máy tự tìm ra luật.** Mình sẽ giải thích câu này bằng một ví dụ.

### Slide 7 · Lọc thư rác: viết luật bằng tay (4 phút)

> Giả sử sếp giao: viết chương trình lọc thư rác. Với kiến thức Level 1, các bạn sẽ làm thế nào?

*[Chỉ đoạn code bên trái.]*

> Chắc là thế này: nếu thư có chữ "trúng thưởng" thì là rác. Nếu có "vay vốn" và "lãi suất" thì là rác. Nếu có hơn 5 dấu chấm than mà người gửi lạ thì là rác. Toàn `if`, `elif`, các bạn học rồi.

▶ *[Thư "trúng thưởng" rơi vào thùng rác.]*

> Thử nhé. Thư "Bạn đã trúng thưởng 1 tỷ" vào thùng rác. Đúng!

▶

> Thư "Họp lúc 9 giờ sáng mai" vào hộp thư. Đúng luôn!

▶ *[Thư viết lách lọt vào hộp thư, hiện dấu X đỏ.]*

> Nhưng kẻ gửi rác đâu có ngồi yên. Họ viết "tr.úng th.ưởng", chèn dấu chấm vào giữa. Luật của mình tìm đúng cụm chữ "trúng thưởng", nên không bắt được. Thư rác lọt vào hộp thư.
>
> Các bạn tính thêm luật gì? *[Đợi vài câu trả lời.]* Thêm luật bắt dấu chấm à? Họ lại đổi sang dấu gạch. Thêm tiếp? Họ lại đổi tiếp. **Mình chạy theo mãi, không bao giờ viết đủ luật.**

▶

> Machine Learning làm ngược lại. Mình không viết luật nữa. Mình gom **10.000 lá thư đã được đánh dấu sẵn**: thư này rác, thư này không rác. Đưa hết cho máy, để **máy tự rút ra luật**. Kẻ gửi rác đổi chiêu? Gom thêm thư mới, cho máy học lại. Xong.

### Slide 8 · Lập trình thường và Machine Learning (3 phút)

> Mình tóm lại bằng hình này.
>
> Hàng trên là lập trình thường, cái các bạn làm ở Level 1. Mình đưa vào **dữ liệu** và **luật do mình viết**. Máy tính chạy, ra **kết quả**.

▶ *[Hàng dưới hiện ra.]*

> Hàng dưới là Machine Learning. Mình đưa vào **dữ liệu** và **kết quả đúng**, tức đáp án.

▶

> Máy trả ra cái gì? Trả ra **luật**. Và cái luật mà máy tìm ra ấy, người ta gọi là **mô hình**. Chữ "mô hình" các bạn sẽ nghe suốt khóa học, nó chỉ có nghĩa vậy thôi: luật do máy tự tìm ra.

▶

> Có mô hình rồi thì dùng như một cái hàm: đưa dữ liệu mới vào, nó đưa ra dự đoán.
>
> **Lập trình thường: người viết luật. Machine Learning: máy tìm luật từ các ví dụ có đáp án.**

### Slide 9 · Định nghĩa (3 phút)

> Định nghĩa cho chuẩn chỉnh một chút. Machine Learning, tiếng Việt là học máy, là cách xây dựng mô hình toán học từ dữ liệu, để **hiểu dữ liệu**, hoặc để **dự đoán dữ liệu mới**.
>
> Nghe chữ "mô hình toán học" đừng sợ nha. Xem ba thẻ dưới đây.

▶

> Mô hình là **một công thức có núm vặn**. Ví dụ công thức các bạn học từ cấp 2: `y = a*x + b`. Ở đây `a` và `b` là hai cái núm. Vặn `a`, đường thẳng dốc hơn hay thoải hơn. Vặn `b`, đường thẳng lên hay xuống.

▶

> **Học** là gì? Là máy tự vặn `a`, `b` sao cho công thức khớp với dữ liệu nhất, sai ít nhất.

▶

> **Dự đoán** là gì? Là đem `a`, `b` đã vặn xong ra dùng: đưa vào một `x` mới, tính ra `y`.

▶

> Vì vậy Machine Learning là chỗ gặp nhau của hai thứ: tư duy thống kê, tức suy luận từ dữ liệu, và kỹ năng lập trình, để làm được trên hàng triệu dòng. Đó là lý do Level 1 các bạn học pandas trước.

### Slide 10 · Học là vặn núm (4 phút)

*[Slide tương tác: kéo được hai thanh trượt bằng chuột. Nên kéo thật cho lớp xem.]*

> Slide này mình nghịch được. Trục ngang là tiền chi quảng cáo, trục dọc là doanh thu. Mỗi chấm xanh là một tháng có thật. Đường vàng là cái mô hình đang đoán. Mấy vạch đỏ đứt là chỗ đoán bị lệch so với thực tế.
>
> Lúc đầu núm đang vặn bừa. Các bạn thấy đường vàng lệch hẳn, vạch đỏ dài, thanh "mức sai" bên phải dài và đỏ.

*[Kéo thử thanh "a" lên xuống vài lần.]*

> Mình kéo núm a, đường dốc lên. Kéo núm b, đường nâng lên. Các bạn để ý thanh mức sai thay đổi theo.

▶

> Thử một bộ núm khác: vẫn sai, theo kiểu khác.

▶ *[Đường tự trượt về vị trí khớp nhất, thanh chuyển xanh.]*

> Và đây là bộ núm tốt nhất: vạch đỏ ngắn nhất, thanh chuyển xanh, "khớp nhất rồi!".
>
> **Máy học chỉ là thế này thôi: thử, đo xem sai bao nhiêu, vặn lại, lặp đi lặp lại cho tới khi ít sai nhất.** Khác ở chỗ: ở đây có hai núm, mình vặn bằng tay. Mô hình thật có hàng nghìn, hàng triệu núm, và máy vặn trong vài giây.
>
> Còn ChatGPT? Nó có cỡ hàng trăm tỷ núm. Cùng một ý tưởng, chỉ to hơn rất, rất nhiều. Đó là lý do làm ra nó tốn kém như mình nói ở slide 4.

*[Mời một bạn nói: "Kéo núm a lên thì đường thay đổi thế nào?"]*

### Slide 11 · AI · Machine Learning · Deep Learning (2 phút)

> Mấy chữ AI, Machine Learning, Deep Learning hay bị dùng lẫn lộn. Nhìn ba cái vòng lồng nhau này là phân biệt được.
>
> Vòng to nhất là AI, trí tuệ nhân tạo: mọi cách làm cho máy làm được việc cần "trí khôn". Kể cả viết luật bằng tay, như mấy chương trình chơi cờ từ thập niên 1950.

▶

> Bên trong là Machine Learning: làm máy khôn **bằng cách cho nó học từ dữ liệu**. Bùng lên từ thập niên 1990, ứng dụng nổi tiếng đầu tiên chính là lọc thư rác.

▶

> Bên trong nữa là Deep Learning: một kiểu Machine Learning dùng mạng nơ-ron nhiều lớp, rất mạnh với ảnh, giọng nói, văn bản. Bùng nổ từ khoảng năm 2012. ChatGPT, Claude nằm ở vòng trong cùng này.

▶

> Khóa của mình đi qua vòng giữa là chính, từ Buổi 1 tới Buổi 7, rồi Buổi 8 đến 10 bước vào vòng trong cùng.

### Slide 12 · Bạn gặp ML hằng ngày (3 phút)

> Thật ra ngày nào các bạn cũng dùng Machine Learning mà không để ý. Mình đọc theo khuôn "đưa vào cái gì, máy trả ra cái gì" nhé.

▶

> Gmail lọc thư rác: đưa vào nội dung thư, người gửi. Máy trả ra: rác hay không rác.

▶

> Ứng dụng gọi xe báo giá: đưa vào quãng đường, giờ, thời tiết. Máy trả ra một **con số**, giá cước. Các bạn để ý: dòng trên trả ra một **nhóm**, dòng này trả ra một **con số**. Nhớ sự khác nhau này, Phần 2 sẽ dùng tới.

▶

> Sàn thương mại điện tử gợi ý hàng: đưa vào lịch sử xem, mua. Trả ra danh sách sản phẩm bạn có thể thích.

▶

> Ngân hàng chặn giao dịch lạ: đưa vào số tiền, địa điểm, thói quen. Trả ra bình thường hay nghi ngờ. Ai từng bị ngân hàng gọi hỏi "chị có vừa chuyển khoản lúc 2 giờ sáng không" là đã gặp mô hình này.

▶

> Mở khóa điện thoại bằng mặt: đưa vào ảnh khuôn mặt, trả ra đúng chủ hay không.

▶

> Đến lượt các bạn: **mỗi bạn gõ vào chat một ứng dụng nữa, nói rõ đưa gì vào, nhận gì ra.**

*[Đọc 2–3 câu hay. Câu nào mơ hồ, như "AI của Facebook", thì hỏi lại nhẹ nhàng: "Facebook đưa vào cái gì, trả ra cái gì nhỉ?"]*

### Slide 13 · Máy học từ ví dụ như thế nào (4 phút)

> Giờ mình xem kỹ máy học từ ví dụ ra sao. Kiểu học có đáp án này gọi là **học có giám sát**: giống như có thầy giáo chấm bài.

▶

> Bước 1: chuẩn bị ví dụ **có đáp án**. Một chồng thư mẫu, thư nào cũng đã dán nhãn "Rác" hoặc "Không rác".

▶

> Bước 2: đưa thư mẫu vào mô hình. Mô hình đọc thư, và biết luôn đáp án đúng.

▶

> Bước 3: mô hình thử đoán. Nó đoán "Không rác", nhưng đáp án là "Rác". Sai rồi.

▶ *[Các núm trên mô hình xoay.]*

> Bước 4: sửa. Mô hình vặn lại các núm, giống slide vặn núm lúc nãy. Lần sau gặp thư kiểu này, nó đoán đúng.

▶

> Bước 5: học xong, đem ra dùng với **thư mới chưa có đáp án**. Mô hình đoán: Rác.

▶

> **Giống học sinh ôn thi: làm đúng đề đã ôn thì chưa nói lên gì. Phải thử bằng đề mới.** Câu này mình sẽ quay lại hai lần nữa trong buổi.

### Slide 14 · Toàn cảnh một dự án ML (3 phút)

> Một dự án Machine Learning thật thì có những bước nào?

*[Bấm từng mũi tên, mỗi mũi tên một câu.]*

> Đầu tiên là dữ liệu thô: file CSV, Excel, cơ sở dữ liệu.
> ▶ Làm sạch, tạo đặc trưng: biến nó thành một bảng số sạch sẽ, gọn gàng. Học ở Buổi 2–3.
> ▶ Huấn luyện mô hình: chọn thuật toán, cho máy học. Buổi 4, 6, 7.
> ▶ Tinh chỉnh: thử nhiều cấu hình, chọn cái tốt nhất. Buổi 5.
> ▶ Đánh giá: đúng bao nhiêu trên dữ liệu mới? Buổi nào cũng làm.

▶

> Điều mà người mới hay bất ngờ: **trong thực tế, phần lớn thời gian nằm ở hai ô đầu**, tức lấy và làm sạch dữ liệu. Mô hình hay đến mấy mà dữ liệu bẩn thì kết quả vẫn sai. Người trong nghề hay nói "rác vào thì rác ra".

### Slide 15 · Chia dữ liệu: phần để học, phần để thi (4 phút)

> Nhớ câu "phải thử bằng đề mới" chứ? Slide này cho thấy làm điều đó như thế nào. Mỗi chấm là một bông hoa đã biết loài, màu là loài.

▶ *[Các chấm xáo trộn.]*

> Đầu tiên, xáo trộn. Các bạn đoán xem vì sao phải xáo? *[Đợi.]* Vì nếu dữ liệu đang xếp theo loài, cắt thẳng một nhát thì phần thi có thể toàn một loài, thi vậy không công bằng.

▶

> Rồi chia: 36 bông để **học**, gọi là tập train. 12 bông để **thi**, gọi là tập test. Tỉ lệ hay dùng là ba phần tư học, một phần tư thi.

▶

> Mô hình chỉ được học từ 36 bông bên trái. 12 bông bên phải cất đi, nó không được nhìn.

▶

> Học xong, đem 12 bông nó **chưa thấy bao giờ** ra thi. Đúng 11 trên 12. Con số này mới đáng tin, vì đây là đề mới.

▶

> Và luật bất di bất dịch: **không bao giờ cho mô hình học trên tập test. Giống như lộ đề: điểm cao mà vô nghĩa.**

## Phần 2 · Phân loại bài toán (27 phút)

### Slide 16 · Trang chia phần (0,5 phút)

> Phần 2. Gặp bất kỳ bài toán nào, mình hỏi đúng hai câu là biết nó thuộc loại gì: **Có đáp án để học không? Và mình muốn máy trả ra cái gì?**

### Slide 17 · Hai nhánh chính (3 phút)

> Machine Learning có hai nhánh lớn.

▶

> Nhánh có giám sát, tiếng Anh là supervised: dữ liệu **có đáp án**. Giống thư đã dán nhãn rác hay không rác.

▶

> Nhánh không giám sát, unsupervised: dữ liệu **không có đáp án**. Máy phải tự tìm ra cấu trúc bên trong.

▶

> Nhánh có giám sát lại chia đôi: đoán **nhóm**, gọi là classification, phân loại. Hoặc đoán **con số**, gọi là regression, hồi quy.

▶

> Nhánh không giám sát có ba bài hay gặp: phân cụm, giảm chiều, và luật kết hợp. Mình sẽ xem từng cái.
>
> Tên tiếng Anh nghe hơi nhiều, các bạn ghi cả hai cách gọi nhé, vì tài liệu trên mạng toàn dùng tiếng Anh. Cuối buổi có slide từ điển nhỏ để tổng hợp.

### Slide 18 · Đoán nhóm hay đoán số? (4 phút)

> Bên trái là phân loại. Chấm vàng một nhóm, chấm xanh một nhóm.

▶

> Mô hình học xong sẽ vẽ ra một đường ranh giới giữa hai nhóm.

▶ *[Thẻ bên phải hiện.]*

> Bên phải là hồi quy. Các điểm đi theo một xu hướng, mô hình học ra một đường đi xuyên qua chúng.

▶ *[Dấu ? xuất hiện bên trái.]*

> Quay lại bên trái: có một điểm mới tới, chưa biết thuộc nhóm nào.

▶

> Nó nằm phía bên nhóm xanh của đường ranh giới, vậy mô hình đoán: nhóm xanh. **Câu trả lời là một nhãn.**

▶

> Bên phải: có một `x` mới, mình dóng thẳng lên đường, rồi dóng ngang sang trục dọc, đọc ra `y`. **Câu trả lời là một con số.**
>
> Mẹo phân biệt nhanh: **câu trả lời đếm được trên đầu ngón tay, như rác hay không rác, chó hay mèo, thì là phân loại. Câu trả lời là số đo liên tục, như giá nhà, nhiệt độ, thì là hồi quy.**
>
> Bẫy nhỏ: đọc chữ số viết tay, đáp án là số 0 đến 9, là phân loại hay hồi quy? *[Đợi.]* Là **phân loại**! Vì chỉ có 10 nhóm, và số 7 không "lớn hơn" số 3 theo kiểu giá nhà lớn hơn. Đó chỉ là 10 cái nhãn.

### Slide 19 · KNN: xem hàng xóm là ai (3,5 phút)

> Mình xem một cách phân loại cụ thể, dễ hiểu nhất: KNN, nghĩa là "hỏi K người hàng xóm gần nhất". Một bông hoa mới đến, nó thuộc loài nào?

▶

> Bước 1: đặt bông mới lên biểu đồ theo số đo cánh hoa của nó.

▶

> Bước 2: khoanh 5 bông gần nó nhất. Số 5 này chính là chữ K.

▶

> Bước 3: đếm phiếu. 2 phiếu vàng, 3 phiếu xanh.

▶

> Bước 4: xanh nhiều phiếu hơn, vậy bông mới được đoán là loài xanh.
>
> Ông bà mình có câu **"gần mực thì đen, gần đèn thì rạng".** KNN đúng là vậy: đoán bạn là ai bằng cách xem bạn đứng gần ai.
>
> Hôm nay mình chỉ minh họa thôi. Bài tập về nhà có câu thử thách để các bạn tự chạy KNN.

### Slide 20 · Không giám sát: tự tìm cấu trúc (3 phút)

> Sang nhánh không giám sát, không ai cho đáp án.
>
> Bài thứ nhất: phân cụm. Gom những cái giống nhau lại. Ví dụ chia khách hàng thành vài nhóm theo thói quen mua.

▶

> Mấy vòng nét đứt là các nhóm máy tự tìm ra.

▶

> Bài thứ hai: giảm chiều. Bảng có 100 cột, nén còn 2 cột mà vẫn giữ được phần lớn thông tin, để vẽ được lên màn hình. Lát nữa có hình minh họa.

▶

> Bài thứ ba: luật kết hợp. Cái gì hay đi cùng nhau. Mua điện thoại thì hay mua ốp lưng. Mua laptop thì mua chuột. Mua mì gói thì mua trứng.
>
> Các bạn để ý thử: siêu thị gần nhà mình xếp gì cạnh quầy mì gói? Đó là luật kết hợp ngoài đời đó.

### Slide 21 · Phân cụm: máy tự chia nhóm (3,5 phút)

> Xem máy tự chia nhóm như thế nào. Thuật toán tên K-Means. Mình nhờ máy chia khách hàng thành 3 nhóm, và không ai nói trước nhóm nào là nhóm nào.

▶

> Bước 1: thả 3 "tâm nhóm", mấy ngôi sao này, vào chỗ bất kỳ. Mình cố ý thả sai để các bạn thấy máy tự sửa.

▶

> Bước 2: mỗi điểm đi theo ngôi sao gần nó nhất.

▶

> Bước 3: mỗi ngôi sao dời về giữa nhóm của nó.

▶

> Bước 4: chia lại. Vài điểm đổi phe vì giờ nó gần ngôi sao khác hơn.

▶

> Bước 5: lặp bước 3 và 4 tới khi không còn ai đổi phe. Ba nhóm hiện ra rõ ràng.
>
> Lưu ý: **máy không biết đây là nhóm "khách sinh viên" hay "khách văn phòng". Đặt tên nhóm là việc của con người.** Thuật toán này học kỹ ở Buổi 7.

### Slide 22 · Giảm chiều giống như chụp bóng (3 phút)

> Giảm chiều nghe rất trừu tượng, nên mình dùng ví dụ chụp bóng. Các bạn chiếu đèn pin vào bàn tay, hắt bóng lên tường. Bàn tay thì 3 chiều, cái bóng thì 2 chiều. Chọn đúng góc đèn, nhìn bóng vẫn biết là con chó hay con chim.
>
> Ở đây mình có dữ liệu 2 cột, là một đám điểm trên mặt phẳng.

▶

> Chiếu bóng các điểm lên cái trục đỏ này. Trục đặt sai hướng, bóng dồn cục một chỗ, các điểm chồng lên nhau. Mất thông tin.

▶

> Xoay trục theo hướng dữ liệu trải dài. Giờ bóng trải rộng, các điểm vẫn phân biệt được với nhau.

▶

> Chỉ giữ lại cái bóng: 2 cột đã được nén thành 1 cột, mà vẫn giữ được sự khác biệt giữa các điểm. Đó là giảm chiều.

### Slide 23 · Quiz: bài này thuộc loại nào? (5 phút)

> Kiểm tra nhanh xem mình đã phân biệt được chưa. Có 5 tình huống, mỗi tình huống chọn A, B, C hoặc D. **Các bạn gõ cả 5 đáp án vào chat**, ví dụ "B A C D A", rồi mình mới mở đáp án nhé. Một phút.

*[Đợi 1 phút. Đọc to vài đáp án.]*

▶

> Câu 1: đoán giá một chiếc điện thoại cũ. Đáp án là một con số, vậy là **B, hồi quy**.

▶

> Câu 2: ảnh X-quang có dấu hiệu bệnh không. Câu trả lời là có hoặc không, **A, phân loại**.

▶

> Câu 3: chia 50.000 khách thành nhóm để gửi khuyến mãi, chưa có nhóm sẵn. Từ khóa là "chưa có nhóm sẵn", không có đáp án, vậy là **C, phân cụm**.

▶

> Câu 4: khảo sát 60 câu hỏi, muốn vẽ thành biểu đồ 2 chiều. 60 cột nén còn 2 cột, **D, giảm chiều**.

▶

> Câu 5: hồ sơ vay này có khả năng vỡ nợ không. Có hoặc không, **A, phân loại**.
>
> Câu hỏi thêm cho ai thích suy nghĩ: nếu mình hỏi "khả năng vỡ nợ bao nhiêu phần trăm" thì sao? Người ta vẫn thường xem là phân loại, vì mô hình phân loại có thể trả ra cả xác suất. Buổi 4 mình gặp lại.
>
> Ai đúng câu 3 và câu 4 thì giỏi lắm, đó là hai câu khó nhất.

### Slide 24 · Nghỉ 10 phút (10 phút)

> Mình nghỉ 10 phút nhé. Quay lại là mở VS Code, huấn luyện mô hình thật luôn. Bạn nào chưa cài được scikit-learn thì nhắn mình ngay trong giờ nghỉ, mình xử lý cho.

*[Đi một vòng, kiểm tra ai chưa chạy được ô `sklearn.__version__`.]*

## Phần 3 · Scikit-Learn và dữ liệu (35 phút)

### Slide 25 · Trang chia phần (0,5 phút)

> Chào mừng quay lại! Phần này toàn làm tay. Chỉ có hai ý: **dữ liệu phải đúng hình dạng, và mô hình nào cũng được gọi theo một cách.**

### Slide 26 · Scikit-Learn là gì (2 phút)

> Scikit-Learn là thư viện học máy phổ biến nhất của Python. Miễn phí, công ty lớn nhỏ đều dùng. Điểm mạnh số một: **cách dùng thống nhất**. Học cách dùng một mô hình là dùng được hầu hết các mô hình còn lại.

▶

> Thứ hai, tài liệu rất đầy đủ, ở trang scikit-learn.org. Thuật toán nào cũng có giải thích và ví dụ chạy được.

▶

> Thứ ba, có sẵn dữ liệu mẫu để tập: hoa iris, chữ số viết tay, rượu vang... không cần đi tải file.

▶

> Ba dòng import này để các bạn thấy: mỗi thứ nằm ở một ngăn riêng. Ngăn `datasets` là dữ liệu, `linear_model` là mô hình, `metrics` là chấm điểm. Không cần nhớ, khi nào dùng mình tra.

### Slide 27 · Bộ dữ liệu hoa iris (4 phút)

> Mình gõ ô thứ hai nhé. Các bạn gõ theo.

*[Gõ chậm, đọc từng dòng.]*

> Dòng 1: lấy hàm `load_iris` từ ngăn `datasets`.
> Dòng 2: gọi hàm, thêm `as_frame=True` để nhận về DataFrame của pandas, thứ các bạn đã quen ở Level 1.
> Rồi in kích thước và 5 dòng đầu.

▶

> `(150, 5)`: 150 hàng, 5 cột. Bộ hoa iris là bộ dữ liệu kinh điển, được dùng từ năm 1936, gần như ai học Machine Learning cũng bắt đầu từ nó. Có 150 bông hoa thuộc 3 loài, mỗi bông được đo 4 con số.

▶

> Giải nghĩa tên cột: sepal là đài hoa, cái lá xanh ôm bên ngoài bông. Petal là cánh hoa. Length là chiều dài, width là chiều rộng. Cột target là loài hoa, đã được đổi thành số: 0, 1, 2.
>
> Các bạn đoán xem, sao lại đổi tên loài thành số mà không để chữ? *[Đợi.]* Đúng rồi: **máy chỉ tính toán được với số.**

### Slide 28 · Bông hoa biến thành bảng số như thế nào (7 phút)

*[Slide quan trọng nhất cho người mới. Đi chậm, mỗi nấc dừng lại một chút.]*

> Slide này rất quan trọng, mình đi chậm nha. Câu hỏi là: dữ liệu mà máy học thật ra trông như thế nào?
>
> Đây là một bông hoa iris. Các bạn nghĩ máy có nhìn thấy bông hoa này không? *[Đợi.]* Không. **Máy không nhìn thấy hoa, máy chỉ thấy những con số mình đo được.**

▶ *[Thước đo và chip số hiện ra.]*

> Vậy mình lấy thước ra đo 4 chỗ: đài hoa dài bao nhiêu, rộng bao nhiêu (vạch vàng), cánh hoa dài bao nhiêu, rộng bao nhiêu (vạch đỏ). Được 4 con số: 5.1, 3.5, 1.4, 0.2. Thêm một thông tin: bông này là loài setosa, mình ghi là số 0.

▶ *[Các con số bay vào bảng.]*

> Năm con số này bay vào bảng, thành **một hàng**: 5.1, 3.5, 1.4, 0.2, 0. Các bạn so lên slide trước: đúng hàng đầu tiên của `df.head()` luôn!

▶ *[Các hàng khác hiện ra.]*

> Đo 150 bông thì được 150 hàng. Các bạn để ý thử: ba hàng đầu là loài 0, cánh hoa dài chỉ 1.3, 1.4. Hai hàng cuối là loài 2, cánh hoa dài tới 6.0, 5.1. Thấy chênh lệch không? Máy sẽ dựa vào những chênh lệch kiểu này để phân biệt các loài.

▶ *[Khung xanh lá và khung tím.]*

> Hai từ quan trọng: **một hàng là một mẫu**, tiếng Anh là sample, ở đây là một bông hoa. **Một cột là một đặc trưng**, tiếng Anh là feature, ở đây là một loại số đo.

▶ *[Khối vàng X và cột xanh y.]*

> Giờ mình tách bảng làm hai. Khối vàng gồm 4 cột số đo, gọi là **X**: đây là đề bài. Cột xanh là loài, gọi là **y**: đây là đáp án. Hai dòng code bên dưới là cách tách bằng pandas, lát nữa các bạn sẽ gõ đúng hai dòng này.
>
> **X là đề, y là đáp án. X luôn là một bảng hai chiều: hàng là mẫu, cột là đặc trưng. y là một cột, mỗi mẫu một đáp án. Số hàng hai bên phải bằng nhau.** Hàng thứ 5 của X đi đôi với đáp án thứ 5 của y.
>
> Thử áp dụng nhé: **nếu bài toán là đoán giá nhà, thì một hàng là gì? X gồm những cột gì? y là gì?**

*[Đợi lớp trả lời: một hàng là một căn nhà; X là diện tích, số phòng, quận, năm xây...; y là giá nhà. Khen nhiệt tình.]*

### Slide 29 · Bốn hàm thường dùng, theo đúng thứ tự (8 phút)

*[Slide quan trọng thứ hai. Người mới hay rối vì 4 biến X_train, X_test, y_train, y_test. Dải đen phía trên hiện dòng code của bước đang chiếu, chỉ vào đó mỗi lần bấm.]*

> Có X, có y rồi. Giờ mình xem 4 hàm của Scikit-Learn mà các bạn sẽ dùng suốt khóa học. Dải đen phía trên luôn hiện dòng code tương ứng với bước đang chiếu.
>
> Bên trái: khối vàng là X, đề bài. Cột màu là y, đáp án. Mình vẽ 16 hàng cho gọn, thay cho 150 bông.

▶ *[Các hàng xáo và chia đôi.]*

> Hàm thứ nhất: `train_test_split`, chia dữ liệu. Nó xáo trộn rồi cắt: ba phần tư phía trên để học, gọi là `X_train` và `y_train`. Một phần tư phía dưới cất đi làm đề thi, gọi là `X_test` và `y_test`, khung đỏ nét đứt nghĩa là "cất đi, chưa được đụng".
>
> Vì sao một lần cắt mà ra tới **4 mảnh**? Vì mình cắt hai chiều: cắt ngang để tách phần học với phần thi, và tách dọc để tách đề với đáp án. Tên biến đọc là hiểu: **chữ X là đề, chữ y là đáp án; đuôi train là phần ôn, đuôi test là phần thi.**

▶ *[Hộp model xuất hiện.]*

> Hàm thứ hai: tạo mô hình. `model = GaussianNB()`. Tên mô hình hơi lạ, các bạn chưa cần nhớ. Lúc này nó là một mô hình trống, các núm còn vặn bừa, chưa biết gì cả.

▶ *[Dữ liệu train bay vào, núm xoay.]*

> Hàm thứ ba: `model.fit(X_train, y_train)`. Đây là **ôn bài**: đưa vào cả đề lẫn đáp án. Các bạn thấy các núm xoay không? Chữ "fit" nghĩa là "làm cho khớp", đúng như vặn núm cho khớp dữ liệu lúc nãy.

▶ *[X_test bay vào, ra cột y_du_doan.]*

> Hàm thứ tư: `model.predict(X_test)`. Đây là **làm bài thi**: mình chỉ đưa **đề** `X_test`, không đưa đáp án. Máy tự điền đáp án, mình gọi kết quả là `y_du_doan`.

▶ *[y_test bay sang, hiện dấu ✓ ✗.]*

> Cuối cùng là chấm điểm: `accuracy_score(y_test, y_du_doan)`. Lôi đáp án thật đã cất từ đầu ra, đặt cạnh bài làm của máy, so từng ô. Ở đây đúng 3, sai 1, vậy điểm là 3 phần 4, tức 0.75.
>
> Tóm lại một câu: **ôn bài thì có đáp án, `fit(X_train, y_train)`. Đi thi thì không có đáp án, `predict(X_test)`. Chấm bài thì lấy đáp án đã cất ra, `accuracy_score(y_test, y_du_doan)`.**
>
> Câu hỏi nhỏ: ở bước predict, vì sao mình không đưa `y_test` vào? *[Đợi.]* Đúng rồi, đưa vào là lộ đề!
>
> Thêm một ý: mô hình nào trong Scikit-Learn cũng dùng đúng `fit` và `predict` như vậy. Còn một hàm nữa tên `transform` để biến đổi dữ liệu, Buổi 3 mình mới dùng, hôm nay chỉ cần biết tên.

### Slide 30 · Làm theo: mô hình đầu tiên (8 phút)

> Giờ làm thật! Các bạn gõ ô thứ ba theo mình, từng khối một, gõ xong khối nào chạy được thì mình mới sang khối sau.

*[Lúc đầu chỉ hiện 3 dòng import.]*

> Ba dòng đầu: lấy hàm chia dữ liệu, lấy mô hình, lấy hàm chấm điểm.

▶

> Khối 2: tách X và y, rồi chia 4 mảnh, đúng như hình lúc nãy. `X = df.drop(columns="target")`: bỏ cột loài đi, còn lại 4 cột số đo là X. `y = df["target"]`: lấy riêng cột loài.
>
> Chỗ `random_state=1` là gì? Hàm chia dữ liệu xáo ngẫu nhiên. Ghi `random_state=1` để cả lớp xáo **giống hệt nhau**, nhờ vậy ai cũng ra cùng một con số để so.

▶

> Khối 3: tạo mô hình, cho học, cho làm bài thi. Ba dòng, ba việc.

▶

> Khối 4: chấm điểm.

▶ *[Kết quả hiện ra.]*

> Kết quả: 0.9736... Tức là **97%**, đúng 37 trên 38 bông.
>
> Ủa, sao lại là 38 bông? *[Đợi.]* Vì 150 bông, chia một phần tư làm đề thi, ra khoảng 38 bông. Máy học từ 112 bông, rồi đoán đúng 37 trên 38 bông nó chưa từng thấy.

▶

> Ai chạy ra rồi thì gửi con số của bạn vào chat nhé!

*[Ai ra số khác: kiểm tra có `random_state=1` chưa, và đã chạy ô số 2 chưa. Lỗi `name 'df' is not defined` nghĩa là chưa chạy ô số 2 hoặc vừa restart kernel: chạy lại từ trên xuống.]*

> Các bạn vừa huấn luyện mô hình Machine Learning đầu tiên trong đời. Nhớ lời hứa đầu buổi không? Năm dòng code ở trang bìa, giờ các bạn đã tự gõ được rồi đó. Cho mình xin một tràng emoji vỗ tay vào chat nào!

## Phần 4 · Chữ số viết tay (22 phút)

### Slide 31 · Trang chia phần (0,5 phút)

> Phần cuối, một bài thực tế hơn: dạy máy đọc chữ số viết tay. Đây chính là bài toán đằng sau máy đọc mã bưu chính trên phong bì, máy đọc số tiền trên tấm séc. Và mình sẽ dùng **đúng cái khung code vừa học**.

### Slide 32 · 1.797 ảnh chữ số viết tay (3 phút)

> Gõ ô thứ tư. Dòng đầu import thư viện vẽ, dòng hai lấy bộ chữ số. Đoạn vòng lặp vẽ 10 ảnh đầu, các bạn gõ theo, không cần hiểu hết từng dòng vẽ.

▶

> `(1797, 8, 8)`: có 1797 tấm ảnh, mỗi ảnh là 8 nhân 8 ô vuông.

▶

> Mười ảnh đầu đây. Mờ, nhòe, bé xíu, nhưng mắt mình vẫn đọc được: 0, 1, 2, 3...

▶

> Câu hỏi: **máy có đọc được những tấm ảnh mờ thế này không?** Các bạn đoán trong đầu, khoảng 10 phút nữa có đáp án.

### Slide 33 · Máy không thấy hình, máy thấy số (4 phút)

> Bên trái là ảnh số 0, như mắt mình nhìn thấy.

▶

> Bên phải là cùng tấm ảnh đó, nhưng như máy nhìn thấy. Mỗi ô là một con số từ 0 đến 16: 0 là trắng tinh, 16 là đen đậm nhất. Nhìn kỹ các số lớn là thấy hình số 0 hiện ra.
>
> Giống hệt bông hoa lúc nãy: **máy không thấy hình, máy chỉ thấy số.**

▶

> Gõ ô thứ năm: `so.data` là bảng đặc trưng, `so.target` là đáp án.

▶

> `(1797, 64)`: mỗi ảnh biến thành một hàng 64 con số.

▶

> **Lại đúng khuôn X quen thuộc: mỗi hàng là một mẫu, ở đây là một tấm ảnh. Mỗi cột là một đặc trưng, ở đây là một ô pixel.** Đúng khuôn thì dùng được ngay mô hình vừa học.

### Slide 34 · Làm phẳng ảnh thành một hàng (3 phút)

> Từ ảnh vuông 8 nhân 8, làm sao ra một hàng 64 số? Gọi là **làm phẳng**.

▶

> Tách 8 hàng của ảnh ra.

▶

> Rồi nối đuôi nhau thành một dải dài 64 ô. Giống như cắt một tờ giấy thành 8 dải, rồi dán nối lại thành một dải dài.

▶

> 64 cột này là 64 đặc trưng. Cuối hàng là đáp án y: số 0.

▶

> Làm vậy với tất cả các ảnh, xếp chồng lên nhau, ta được bảng X 1797 hàng, 64 cột.
>
> Hỏi nhanh: mỗi bông hoa có 4 đặc trưng. Mỗi tấm ảnh có bao nhiêu đặc trưng? *[Đợi: 64.]*

### Slide 35 · Huấn luyện mô hình đọc số (4 phút)

> Giờ huấn luyện. Các bạn nhìn kỹ nhé: **y hệt đoạn code hoa iris, chỉ đổi tên dữ liệu.**

*[Code hiện dần theo từng nấc: chia dữ liệu, tạo mô hình, học và đoán, chấm điểm. Gõ cùng lớp.]*

▶ ▶ ▶ *[ba nấc: tạo mô hình, học và đoán, chấm điểm]*

▶ *[kết quả hiện ra]*

> 0.8333...

▶ *[chữ 83% hiện to]*

> Tức là **83%**, trên 450 ảnh mới mà mô hình chưa thấy bao giờ.

▶ *[ghi chú hiện ra]*

> 83% là tốt hay tệ? *[Đợi vài ý kiến.]* Đoán bừa giữa 10 chữ số thì chỉ đúng khoảng 10%. Vậy 83% là khá rồi, nhất là với ảnh mờ thế này. Câu trả lời cho câu hỏi lúc nãy: máy đọc được, khá tốt!
>
> Nhưng 17% còn lại sai ở đâu? Máy hay nhầm số nào với số nào?

*[Lưu ý: ô này dùng `random_state=0`, khác ô hoa iris. Học viên gõ đúng như slide là ra cùng số.]*

### Slide 36 · Ma trận nhầm lẫn (6 phút)

> Gõ ô cuối cùng của buổi: vẽ ma trận nhầm lẫn.

▶

> Cách đọc bảng này: **hàng là số thật, cột là số máy đoán.** Ô nằm trên đường chéo, ví dụ hàng 3 cột 3, là đoán đúng, tô xanh. Ô nằm ngoài đường chéo là nhầm, tô đỏ.

▶ *[Hàng số 2 được tô sáng.]*

> Mình đọc mẫu một hàng nhé: hàng số 2. Có tất cả 44 ảnh thật là số 2. Máy đọc đúng 20. Đọc nhầm thành số 1 bảy lần, thành số 3 hai lần, và thành số 8 tới **15 lần**.

▶ *[Ô 2 → 8 được khoanh.]*

> Đây là chỗ nhầm nhiều nhất: số 2 bị đọc thành số 8. Các bạn đoán vì sao? *[Đợi.]* Ảnh 8 nhân 8 quá mờ, nét cong của số 2 viết vội nhìn rất giống số 8.
>
> **Con số 83% không cho mình biết điều này. Ma trận nhầm lẫn cho biết mô hình yếu ở đâu, để sửa đúng chỗ.**

*[Nếu còn giờ: cho lớp tự đọc hàng số 9. Đáp án: đúng 30, nhầm sang số 8 bảy lần.]*

## Tổng kết (8 phút)

### Slide 37 · Từ điển nhỏ (2 phút)

> Trước khi tổng kết, mình gom lại 7 từ tiếng Anh các bạn sẽ gặp suốt khóa. Cột cuối nối mỗi từ với cái các bạn vừa làm.
>
> Sample là mẫu, một bông hoa, một hàng. Feature là đặc trưng, một số đo, một cột của X. Target hay label là nhãn, đáp án, chính là y. Model là mô hình. Train hay fit là huấn luyện. Predict là dự đoán. Accuracy là độ chính xác.
>
> Các bạn chụp màn hình slide này lại nhé, hữu ích cho cả khóa.

### Slide 38 · Hôm nay học được gì (2 phút)

> Hôm nay mình học được ba nhóm thứ.
>
> Khái niệm: máy học là rút ra luật từ dữ liệu. Có giám sát thì đoán nhóm hoặc đoán số. Không giám sát thì phân cụm, giảm chiều. Học trên train, chấm điểm trên test.

▶

> Dữ liệu: X là bảng hai chiều, mỗi hàng một mẫu. y là đáp án, một chiều. Và ảnh cũng chỉ là một bảng số.

▶

> Code: bốn hàm `train_test_split`, `fit`, `predict`, `accuracy_score`.
>
> Mình mời một bạn nói lại bằng lời của mình: **`fit` và `predict` khác nhau chỗ nào?**

### Slide 39 · Bài tập về nhà (2 phút)

> Bài tập về nhà, làm trong một notebook mới, nộp trước Buổi 2.
>
> Câu 1 quan trọng nhất, và không cần code: nêu 3 bài toán Machine Learning trong chính công việc của bạn. Đưa gì vào, nhận gì ra, thuộc loại nào. Câu này giúp các bạn thấy Machine Learning dùng được ở đâu trong công việc thật.
> Câu 2: chạy lại đoạn code hoa iris từ trên xuống, không lỗi.
> Câu 3: viết bằng lời của bạn, X là gì, y là gì trong bài hoa iris.
> Câu 4, thử thách, không bắt buộc: đổi `GaussianNB` thành `KNeighborsClassifier`, chính là KNN "hỏi hàng xóm" lúc nãy. Chỉ cần sửa dòng import và dòng tạo mô hình. Xem điểm số thay đổi ra sao.

### Slide 40 · Kết thúc (2 phút)

> Cảm ơn cả lớp vì một buổi học rất nhiệt tình!
>
> Trước khi về, mỗi bạn gõ vào chat hai thứ: **một điều bạn thích nhất hôm nay, và một điều còn mơ hồ.** Điều mơ hồ, mình sẽ giải đáp ngay đầu Buổi 2.
>
> Buổi sau là EDA, khám phá dữ liệu. Vì như mình nói hôm nay: rác vào thì rác ra. **Phải hiểu dữ liệu trước, rồi mới đưa cho máy học.** Hẹn gặp lại cả lớp!

---

# Phần B · Kiến thức nền cho giảng viên

Phần này **không** để giảng trên lớp. Đọc để nắm chắc, trả lời được câu hỏi ngoài lề, và nói đúng khi ví dụ.

## B1. AI, ML, Deep Learning, mô hình ngôn ngữ lớn: phân biệt cho chắc

| Khái niệm | Là gì | Ví dụ |
|---|---|---|
| AI (trí tuệ nhân tạo) | Mọi cách làm máy làm được việc cần trí khôn, kể cả luật viết tay | Chương trình cờ đời đầu, hệ chuyên gia |
| Machine Learning | Máy tự rút ra quy luật từ dữ liệu | Lọc thư rác, dự báo doanh số, chấm điểm tín dụng |
| Deep Learning | ML dùng mạng nơ-ron nhiều lớp, cần nhiều dữ liệu và tính toán | Nhận diện khuôn mặt, dịch máy, nhận dạng giọng nói |
| Mô hình ngôn ngữ lớn (LLM) | Deep Learning học từ lượng văn bản khổng lồ để đoán chữ tiếp theo | ChatGPT, Claude, Gemini |
| AI tạo sinh (Generative AI) | Mô hình tạo ra nội dung mới: chữ, ảnh, âm thanh | ChatGPT, công cụ vẽ tranh bằng AI |

**ChatGPT hoạt động thế nào, ở mức nói được cho học viên:**

1. Giai đoạn 1: cho mô hình đọc một lượng văn bản khổng lồ, tập đoán **chữ tiếp theo** trong câu. Bản chất vẫn là "đoán, so đáp án, vặn núm", chỉ là đáp án có sẵn ngay trong văn bản (chữ thật sự đứng sau).
2. Giai đoạn 2: tinh chỉnh bằng các đoạn hội thoại mẫu và đánh giá của con người, để nó trả lời hữu ích, lịch sự, an toàn.
3. Khi chat: mô hình không "tra cứu" câu trả lời có sẵn, mà sinh ra từng chữ một, mỗi chữ là chữ có khả năng cao nhất (có chút ngẫu nhiên).

Vì vậy nối được với buổi học: **ChatGPT cũng là học có giám sát + vặn núm**, nhưng với cỡ hàng trăm tỷ núm và dữ liệu cả internet. Không cần đưa con số chính xác: các công ty không công bố đầy đủ, và con số thay đổi theo từng thế hệ mô hình.

## B2. Vì sao doanh nghiệp vẫn cần ML "truyền thống" khi đã có ChatGPT

Câu hỏi này gần như chắc chắn sẽ có. Các ý trả lời:

- **Dữ liệu riêng**: ChatGPT không biết số liệu bán hàng, khách hàng của công ty bạn. Muốn dự báo, phải học từ chính dữ liệu đó.
- **Dữ liệu dạng bảng**: với bảng số (Excel, CSV), các mô hình như hồi quy, cây quyết định, Random Forest thường chính xác hơn và rẻ hơn nhiều so với hỏi một chatbot.
- **Chi phí và tốc độ**: một mô hình scikit-learn dự đoán hàng triệu dòng trong vài giây trên laptop, không tốn phí mỗi lần gọi.
- **Giải thích được**: ngân hàng phải giải thích vì sao từ chối hồ sơ vay; mô hình đơn giản giải thích được, chatbot thì khó.
- **Ổn định**: cùng đầu vào cho cùng kết quả. Chatbot có thể trả lời khác nhau mỗi lần.
- **Bảo mật**: dữ liệu khách hàng không phải gửi ra ngoài công ty.

Hai thứ bổ sung cho nhau: dùng ChatGPT để hỏi cách làm, nhờ viết code nháp, giải thích lỗi; dùng ML để ra con số dự báo từ dữ liệu của mình.

## B3. Các kiểu học máy (để trả lời nếu có hỏi)

- **Có giám sát** (supervised): có đáp án. Phân loại, hồi quy. Phần lớn khóa học.
- **Không giám sát** (unsupervised): không có đáp án. Phân cụm, giảm chiều, luật kết hợp. Buổi 7.
- **Bán giám sát** (semi-supervised): chỉ một phần dữ liệu có đáp án. Không học trong khóa.
- **Học tăng cường** (reinforcement learning): máy học qua thử và nhận thưởng/phạt, như dạy máy chơi game, robot tập đi. Không học trong khóa. Nếu có ai hỏi về AlphaGo: dùng học tăng cường kết hợp Deep Learning.

## B4. "Núm vặn" là gì, nói theo thuật ngữ chuẩn

| Trong bài giảng | Thuật ngữ | Ghi chú |
|---|---|---|
| Núm vặn (`a`, `b`) | Tham số (parameter), trọng số (weight) | Máy tự tìm khi `fit` |
| Mức sai | Hàm mất mát (loss function), ví dụ sai số bình phương trung bình | Slide 10 dùng RMSE |
| Vặn núm cho ít sai nhất | Tối ưu hóa (optimization), ví dụ Gradient Descent | Buổi 6 |
| Các lựa chọn mình đặt trước khi học, như K = 5 trong KNN | Siêu tham số (hyperparameter) | Mình chọn, máy không tự tìm. Buổi 4–5 |

Phân biệt hay bị hỏi: **tham số** máy tự học (a, b); **siêu tham số** người chọn (K trong KNN, số cụm trong K-Means).

## B5. Train/test, học thuộc lòng và học quá ít

- **Overfitting (học thuộc lòng)**: mô hình khớp quá kỹ dữ liệu train, kể cả các chi tiết ngẫu nhiên, nên điểm train rất cao mà điểm test thấp. Ví dụ đời thường: học sinh thuộc lòng đáp án đề cũ, gặp đề mới thì sai.
- **Underfitting (học quá ít)**: mô hình quá đơn giản, cả train lẫn test đều thấp. Ví dụ: dùng đường thẳng để mô tả dữ liệu cong.
- Vì vậy luôn chấm trên test. Buổi 4–5 sẽ học kỹ (kiểm tra chéo, chính quy hóa Ridge/Lasso). Hôm nay chỉ cần nói "giống lộ đề".
- `train_test_split` mặc định: xáo trộn (`shuffle=True`), tập test chiếm 25% (`test_size=0.25`). Iris: 112 train, 38 test. Chữ số: 1347 train, 450 test.
- `random_state` là "hạt giống" cho phép xáo ngẫu nhiên lặp lại được. Bỏ đi vẫn chạy, nhưng mỗi lần chạy ra số hơi khác.
- Khi lớp ít mẫu hoặc lệch, người ta thêm `stratify=y` để tỉ lệ các loài trong train và test giống nhau. Không cần nói hôm nay.

## B6. Accuracy không phải lúc nào cũng đủ

- Accuracy = số đoán đúng / tổng số. Iris: 37/38 = 0.974. Chữ số: 375/450 = 0.833 (cộng đường chéo ma trận nhầm lẫn ra đúng 375).
- Ví dụ để hiểu vì sao không đủ: 1.000 giao dịch có 10 giao dịch gian lận. Một mô hình "lười" đoán tất cả là bình thường vẫn đạt 99% accuracy, nhưng không bắt được giao dịch gian lận nào. Vì vậy cần ma trận nhầm lẫn, và Buổi 4 sẽ học precision, recall.

## B7. Các thuật toán nhắc tới trong buổi (hiểu trực giác)

- **KNN** (K-Nearest Neighbors): không "học" gì nhiều, chỉ nhớ toàn bộ dữ liệu; khi có điểm mới thì tìm K điểm gần nhất và cho bỏ phiếu. Nhạy với thang đo: cột có số lớn (như thu nhập) lấn át cột số nhỏ, nên cần chuẩn hóa dữ liệu (Buổi 3). Với iris, `random_state=1`, K = 5: đúng 38/38 (đáp án bài tập câu 4).
- **Gaussian Naive Bayes** (mô hình dùng trong buổi): với mỗi loài, tính trung bình và độ phân tán của từng số đo (giả định có dạng hình chuông). Gặp bông mới, xem các số đo của nó "hợp" với hình chuông của loài nào nhất. "Naive" (ngây thơ) vì giả định các số đo độc lập với nhau, dù thực tế không hẳn vậy, nhưng vẫn chạy tốt. Chọn mô hình này cho Buổi 1 vì học nhanh, không cần chỉnh gì. Học kỹ ở Buổi 4.
- **Hồi quy tuyến tính**: tìm đường thẳng (hoặc mặt phẳng) khớp nhất, chính là hoạt hình vặn núm ở slide 10. Buổi 4 và 6.
- **K-Means**: các bước đúng như hoạt hình slide 21. Phải chọn trước số cụm K; kết quả phụ thuộc vị trí thả tâm ban đầu (scikit-learn tự chạy nhiều lần và chọn kết quả tốt nhất). Buổi 7 học cách chọn K bằng phương pháp "khuỷu tay" (elbow).
- **PCA** (phân tích thành phần chính): tìm hướng mà dữ liệu trải rộng nhất để chiếu lên, đúng trực giác "chụp bóng" ở slide 22. Buổi 7.

## B8. Scikit-Learn: những điều nên biết

- Mọi mô hình là một **Estimator**: tạo ra (`GaussianNB()`), học (`fit`), dùng (`predict`). Bộ biến đổi dữ liệu có `fit` và `transform` (hoặc gộp là `fit_transform`). Nhiều mô hình có thêm `score` để chấm điểm nhanh.
- Quy ước tên biến: `X` viết hoa vì là ma trận (bảng 2 chiều), `y` viết thường vì là vectơ (1 chiều). Học viên hay hỏi chuyện này.
- Tên cài `scikit-learn`, tên import `sklearn`. Cài gói `sklearn` (không có chữ scikit) là sai, pip sẽ báo lỗi.
- Bộ dữ liệu có sẵn hay dùng: `load_iris` (hoa), `load_digits` (chữ số), `load_wine` (rượu vang), `load_breast_cancer` (ung thư vú, dùng ở Buổi 4).

## B9. Hai bộ dữ liệu của buổi

- **Iris**: nhà thống kê Ronald Fisher công bố năm 1936; số đo do nhà thực vật học Edgar Anderson thu thập. 150 bông, 3 loài (setosa, versicolor, virginica), 50 bông mỗi loài. Setosa tách biệt rất rõ; versicolor và virginica hơi chồng lấn, nên bông sai duy nhất ở slide 30 là một bông versicolor (loài 1) bị đoán thành virginica (loài 2).
- **Digits** (chữ số của scikit-learn): ảnh 8 × 8, giá trị 0–16, 1797 ảnh, trích từ một bộ dữ liệu chữ viết tay của kho UCI. **Không phải MNIST**: MNIST là bộ nổi tiếng hơn, ảnh 28 × 28, 70.000 ảnh, hay dùng với Deep Learning. Nếu học viên tra mạng thấy MNIST thì giải thích đây là "anh lớn" của bộ digits.

## B10. Mốc lịch sử (để kể chuyện, không cần đưa lên slide)

- 1950s: các chương trình chơi cờ đầu tiên. Arthur Samuel (IBM) làm chương trình cờ đam tự cải thiện qua mỗi ván; cụm từ "machine learning" thường được gắn với ông (khoảng 1959).
- 1990s – đầu 2000s: ML thống kê phổ biến; lọc thư rác bằng Naive Bayes lan rộng khoảng năm 2002.
- 1997: máy Deep Blue của IBM thắng nhà vô địch cờ vua Kasparov (chủ yếu nhờ tìm kiếm và luật, chưa phải ML hiện đại).
- 2012: mạng nơ-ron sâu thắng áp đảo cuộc thi nhận dạng ảnh ImageNet, mở đầu làn sóng Deep Learning.
- 2016: AlphaGo thắng kỳ thủ cờ vây hàng đầu.
- 11/2022: ChatGPT ra mắt, AI tạo sinh đến với đại chúng.

## B11. Từ vựng mở rộng (ngoài 7 từ trên slide)

| Tiếng Anh | Tiếng Việt | Gặp ở |
|---|---|---|
| dataset | bộ dữ liệu | mọi buổi |
| label / labeled data | nhãn / dữ liệu có nhãn | Buổi 1 |
| training set / test set | tập huấn luyện / tập kiểm tra | Buổi 1 |
| parameter / hyperparameter | tham số / siêu tham số | Buổi 4–5 |
| overfitting / underfitting | học thuộc lòng / học quá ít | Buổi 4–5 |
| loss function | hàm mất mát | Buổi 6 |
| confusion matrix | ma trận nhầm lẫn | Buổi 1, 4 |
| cluster / centroid | cụm / tâm cụm | Buổi 7 |
| neural network | mạng nơ-ron | Buổi 8 |
| token, embedding | đơn vị chữ, vectơ biểu diễn chữ | Buổi 9–10 |

---

# Phần C · Câu hỏi học viên hay hỏi (và cách trả lời thân thiện)

**"ChatGPT làm được hết rồi, học Machine Learning làm gì nữa thầy?"**
> Câu hỏi hay! ChatGPT giỏi chữ nghĩa, nhưng không biết số liệu của công ty bạn. Muốn đoán doanh số tháng sau của cửa hàng bạn thì phải có mô hình học từ chính dữ liệu cửa hàng. Mô hình đó nhỏ, rẻ, chạy trên laptop, và giải thích được. ChatGPT là trợ lý viết code rất tốt, còn hiểu Machine Learning giúp bạn biết code nó viết đúng hay sai.

**"Em dùng ChatGPT viết code bài tập được không?"**
> Được, mình khuyến khích dùng như một người trợ giảng. Nhưng có một điều kiện: bạn phải đọc hiểu từng dòng và giải thích lại được. Mục tiêu là bạn hiểu, không phải là có file nộp.

**"Học xong khóa này em làm ra chatbot được không?"**
> Khóa này không dạy làm chatbot. Nhưng Buổi 9–10 bạn sẽ hiểu máy biến chữ thành số thế nào và tự làm một mô hình đọc đánh giá phim để đoán khen hay chê. Đó là viên gạch nền của các ứng dụng xử lý văn bản.

**"Có cần giỏi toán không thầy?"**
> Để dùng thì không cần. Scikit-Learn lo phần tính toán. Cần hiểu trực giác, như vặn núm, hỏi hàng xóm, chụp bóng, để chọn đúng mô hình và đọc đúng kết quả. Phần đó mình sẽ có hình minh họa ở mỗi buổi.

**"Có cần máy tính mạnh không?"**
> Không. Mọi bài trong khóa chạy được trên laptop văn phòng bình thường. Chỉ Deep Learning cỡ lớn mới cần máy mạnh, và mình chỉ làm bản nhỏ.

**"Máy em ra 0.97 nhưng mấy số lẻ phía sau khác?"**
> Có thể do phiên bản thư viện khác. Hai chữ số đầu giống là được.

**"Vì sao không cho máy học hết 150 bông cho giỏi hơn?"**
> Vì vậy thì không còn đề thi để biết nó giỏi thật hay chỉ thuộc bài. Khi đã chọn được mô hình tốt, người ta mới cho học hết dữ liệu trước khi đem đi dùng thật.

**"AI có thay thế công việc của em không?"**
> Mình không đoán được tương lai, nhưng có một điều chắc chắn: người hiểu cách máy học và biết dùng nó cho công việc của mình sẽ có lợi thế hơn. Đó cũng là lý do các bạn ngồi đây hôm nay.

**"Máy học có hiểu như người không?"**
> Không theo nghĩa của người. Mô hình chỉ tìm quy luật trong số liệu, vặn núm cho ít sai nhất. Nó không biết bông hoa là gì, chỉ biết bốn con số. Vì vậy dữ liệu sai lệch thì mô hình cũng học theo cái sai lệch đó.

---

# Phần D · Tự kiểm tra trước giờ dạy

Tự trả lời thành tiếng, không nhìn đáp án. Trả lời trôi chảy hết là sẵn sàng đứng lớp.

1. Giải thích Machine Learning cho một người chưa biết gì, trong 2 câu, không dùng thuật ngữ.
   *Gợi ý: thay vì viết luật, ta cho máy xem nhiều ví dụ có đáp án để nó tự tìm ra luật; rồi dùng luật đó đoán cho trường hợp mới.*
2. Ba việc "dùng ChatGPT", "làm ra ChatGPT", "Python LV2" khác nhau thế nào?
   *Người dùng mô hình có sẵn / công ty lớn huấn luyện mô hình khổng lồ / tự huấn luyện mô hình nhỏ từ dữ liệu của mình.*
3. Phân loại khác hồi quy thế nào? Cho mỗi loại một ví dụ trong ngành bán lẻ.
   *Đoán nhóm (khách có quay lại không) / đoán số (doanh số tuần sau).*
4. Vì sao phải chia train/test? Nói bằng ví dụ ôn thi.
5. Một bông hoa trong bảng X tương ứng với cái gì? Một cột là gì?
   *Một hàng, một mẫu / một đặc trưng, một loại số đo.*
6. Vì sao `train_test_split` trả ra 4 biến?
   *Tách hàng (học / thi) và tách cột (đề X / đáp án y).*
7. `fit` nhận những gì? `predict` nhận những gì? Vì sao `predict` không nhận `y_test`?
8. Accuracy 0.97 của iris tính thế nào? 0.83 của chữ số tính thế nào?
   *37/38; 375/450.*
9. Đọc hàng số 2 của ma trận nhầm lẫn và nêu chỗ nhầm nhiều nhất.
   *44 ảnh; đúng 20; nhầm thành 1 bảy lần, 3 hai lần, 8 mười lăm lần.*
10. Trả lời câu "ChatGPT làm được hết rồi, học ML làm gì?" trong 30 giây.
