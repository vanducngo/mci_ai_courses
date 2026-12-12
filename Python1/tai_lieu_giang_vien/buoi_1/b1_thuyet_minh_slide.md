# Buổi 1 · Thuyết minh slide (`b1_slide.html`, 50 slide)

Lời giảng gom từ notebook giảng viên `b1_thuchanhtren_lop_giangvien.ipynb`. Mỗi gạch đầu dòng là một lần bấm (→). Code demo trên slide trùng với notebook: khi tới slide có code thì chuyển share sang VS Code, chạy ô tương ứng trong notebook rồi quay lại slide.

**Chuẩn bị:** gửi hướng dẫn cài Python (python.org, Python install manager, lệnh `py install 3.14`) + VS Code (extension Python, Jupyter) 3 ngày trước buổi. Gửi `b1_thuchanhtren_lop.ipynb` vào chat. Phóng to chữ VS Code, chỉ share cửa sổ.

| Giờ | Slide |
|---|---|
| 0:00–0:15 | 1–5 mở đầu, lộ trình |
| 0:15–0:35 | 6–10 phân tích dữ liệu |
| 0:35–0:50 | 11–15 cài Python, thư viện |
| 0:50–1:20 | 16–22 notebook, Markdown |
| 1:20–1:30 | 23 nghỉ |
| 1:30–2:15 | 24–37 cú pháp cơ bản, biến |
| 2:15–2:40 | 38–45 kiểu dữ liệu |
| 2:40–3:00 | 46–50 lab, tổng kết, BTVN |

## Mở đầu

**1. Bìa.** Chào lớp. Mời gõ vào chat: công việc hiện tại + một điều muốn làm được sau khóa. Đọc to 5–6 câu. Hứa: không cần biết lập trình trước, hết buổi tự viết được và hiểu những dòng code trên bìa: `print`, biến, kiểu dữ liệu. Nhắc chia đôi màn hình: Zoom một bên, VS Code một bên.

**2. Demo mồi.** (GV chạy ô demo trong notebook, học viên chỉ xem)
- → Bấm 1: bảng doanh thu từng ngành, Điện thoại hơn 91 tỷ.
- → Bấm 2: biểu đồ cột ngang hiện ra từ cùng dữ liệu. “Vài dòng lệnh, chưa đến 1 giây.”
- → Bấm 3: “Pandas học Buổi 5–6, vẽ biểu đồ Buổi 8.”
- → “Đích đến của khóa: tự viết được đoạn này và hiểu từng chữ.”

**3. Hôm nay học gì.** 4 phần. → Phần 1–3 là công cụ, phần 4 viết code. → Phần 4 lấy trước một phần Buổi 2 để được viết code ngay.

**4. Lộ trình.** Giai đoạn 1 = học dùng dao thớt. → Giai đoạn 2 = nấu ăn thật: tổng hợp, biểu đồ, tìm bất thường, đồ án đưa vào CV.

**5. Học hiệu quả.** Đọc nhanh 5 ý. → Quy tắc lớp: học code giống học bơi; tự gõ, không copy; gặp lỗi là bình thường.

## Phần 1 · Phân tích dữ liệu

**6. Chia phần.**

**7. Phân tích dữ liệu là gì.** Đọc định nghĩa, nhấn “giúp ra quyết định”.
- → Dữ liệu → Phân tích → Quyết định. Phân tích không dẫn tới hành động thì mới là báo cáo số.
- → Sếp hỏi vì sao doanh thu giảm; trả lời “chắc do trời mưa” là đoán.
- → Mở dữ liệu, lọc, so sánh, chỉ ra đơn Online giảm ở Laptop: đó là phân tích.

**8. 4 kiểu.** Mỗi lần bấm một dòng, kể theo ví dụ đi khám bệnh. → Khóa này tập trung Mô tả + Chẩn đoán.

**9. Quy trình 5 bước.**
- → Giống nấu cơm: hỏi ăn gì, đi chợ, nhặt rửa, nấu, bày mâm.
- → Nhặt rửa (làm sạch) tốn thời gian nhất.

**10. Kỹ năng.** → Kiến thức ngành học viên đang có là lợi thế. Python chỉ là con dao. Chuyển ý: giờ đi lấy dao, cài Python.

## Phần 2 · Cài Python

**11. Chia phần.** Lớp cài Python thẳng từ python.org bằng Python install manager, không dùng Anaconda: nhẹ hơn, cài nhanh hơn.

**12. Cài Python từ python.org.** Share trình duyệt, làm cùng lớp.
- → Vào `python.org/downloads`.
- → Windows: bấm nút vàng **Download Python install manager**. macOS: bấm Download, chạy file `.pkg` (bỏ qua 2 ý sau).
- → Mở file vừa tải, bấm **Install**. Nhấn mạnh: đây mới là bộ quản lý, chưa phải Python.
- → Mở terminal, gõ `py install 3.14`, hỏi gì thì gõ `y`, chờ 1–2 phút. Chọn 3.14 cho chắc vì đã có đủ thư viện của khóa. Không còn bước tick PATH.

**13. Làm theo: kiểm tra và cài thư viện.** Mở terminal ngay trong VS Code.
- → `python --version` ra `Python 3.14.x` là xong bước cài.
- → `python -m pip install jupyter pandas numpy matplotlib seaborn`, chờ 2–5 phút: trong lúc chờ nói slide 14. Luôn gõ cả cụm `python -m pip`: Windows **không có lệnh `pip3`**, và cách này chắc chắn cài vào đúng Python. macOS gõ `python3`.
- → Cài 2 extension Python và Jupyter.
- → Checkpoint chat: 1 nếu thấy Python 3.14, 2 nếu lỗi kèm ảnh.

**14. Lỗi hay gặp.** Mỗi lần bấm một lỗi. Cài xong phải mở terminal **mới**. Dòng `pip3 not recognized`: nhắc lại phải gõ `python -m pip install ...`. Ai mạng yếu cứ để cài chạy, lớp đi tiếp. Nếu pip báo lỗi khi cài một thư viện (bản Python mới quá, thư viện chưa có bản hỗ trợ): gõ `py install 3.14`.

**15. Notebook đang chạy Python nào.** Chạy ô `sys` trong notebook (sau slide 18 cũng được). → Dòng 2 phải là Python vừa cài (`...\Python\pythoncore-3.14-64\python.exe`). Thiếu thư viện thì chạy ô này đầu tiên, rồi `%pip install tên_thư_viện` trong một ô.

## Phần 3 · Notebook và Markdown

**16. Chia phần.** Lớp mình chỉ cần mở file `.ipynb` trong VS Code, không mở Jupyter trên trình duyệt.

**17. Notebook là gì.** Cuốn sổ biết tính toán. → ô Markdown → ô code → kết quả ngay dưới ô.

**18. Mở notebook, chọn kernel.** Làm trực tiếp trong VS Code cùng lớp, 4 bước. → Checkpoint chat 1 / 2. Chạy ô bằng `Shift+Enter`.

**19. Thứ tự chạy, Restart.** Làm song song trên VS Code:
- → Chạy ô 1, ô 2.
- → Bấm Restart: notebook quên sạch.
- → Chạy riêng ô 2: `NameError`.
- → Chạy lại ô 1, rồi ô 2: hết lỗi.
- → Lỗi số 1 của người mới.

**20. Markdown.** Sếp không đọc code, sếp đọc chữ.
- → Gõ live: bấm nút **+ Markdown**, gõ, `Shift+Enter`, ra kết quả bên phải.
- → Bảng: dòng `|---|---|` ngăn tiêu đề với dữ liệu.
- → Bấm đúp để xem lại cú pháp gốc.

**21. Cú pháp.** Mỗi lần bấm một dòng: tiêu đề, đậm/nghiêng, danh sách, code, liên kết + ảnh, bảng. → Lỗi hay gặp: thiếu dấu cách sau `#`; quên đổi ô sang Markdown.

**22. Bài tập nhanh 5 phút.** Thêm liên kết và ảnh so với bản cũ. → Hiện cú pháp mẫu liên kết + ảnh (ảnh dùng link trên mạng cho khỏi lo đường dẫn file). → Xong chụp màn hình gửi chat.

**23. Nghỉ 10 phút.** Ai chưa cài xong Python nhắn GV trong giờ nghỉ.

## Phần 4 · Python đầu tiên

**24. Chia phần.** Nội dung lấy từ slide MCI Buổi 2 (`python1_buoi_2_3.pdf` trang 3–6).

**25. Vì sao Python.** Xử lý hàng triệu dòng, tự động hóa việc lặp lại. → Cú pháp gần tiếng Anh, đọc thành câu.

**26. print().** → mỗi lần bấm một dòng → kết quả → dừng 30 giây cho lớp tự gõ.

**27. Đọc lỗi.** “Chữ đỏ là máy chỉ đường.” → Đọc dòng cuối trước. → Dấu `^` chỉ chỗ sai. → Sửa, chạy lại.

**28. Comment.** → kết quả → `Ctrl+/` → 3 tháng sau người cảm ơn bạn là chính bạn.

**29. Biến: tên = giá trị.** Slide quan trọng nhất buổi, đi chậm. Dòng `doanh_thu = 500` phóng to.
- → Vế trái là **tên biến**: cái nhãn dán ngoài hộp.
- → Vế phải là **giá trị**: đồ cất trong hộp.
- → Dấu `=` là **gán**: mũi tên đi từ phải sang trái. Đọc thành câu: “cất 500 vào hộp tên doanh_thu”.
- → Hộp hiện ra, số 500 bay từ dòng code vào hộp.
- → `print(doanh_thu)` ra 500: gọi tên hộp là Python mở hộp lấy giá trị.
- → Dấu `=` không phải “bằng” như trong toán.

**30. Lấy hộp này tính ra hộp khác.** Mỗi lần bấm một dòng code và một hộp hiện ra.
- → `loi_nhuan = doanh_thu - chi_phi`: Python mở 2 hộp, tính 500 − 350 = 150, rồi mới cất vào hộp `loi_nhuan`.
- → In kết quả. → Tóm lại 3 bước: mở hộp, tính vế phải, cất vào hộp trái.

**31. Đổi doanh thu, lợi nhuận có tự đổi?** Hỏi chat trước khi chạy. Bên phải là bộ nhớ đang có 500 / 350 / 150.
- → Chạy: hộp `doanh_thu` đổi thành 800, nhưng `loi_nhuan` vẫn 150. Không!
- → Chạy dòng tính lại: `loi_nhuan` thành 450.
- → Python chỉ tính đúng lúc dòng đó chạy.

**32. f-string.** → kết quả → giải phẫu `f"…{bien}…"` → dùng suốt khóa.

**33. Đặt tên.** Mỗi lần bấm một tên. Python cho phép tên có dấu tiếng Việt, nhưng quy ước lớp là không dấu.

**34. Lỗi đặt tên.** → `SyntaxError` → ô hoa-thường → `NameError` = “tôi không biết tên này”: 90% do gõ sai hoặc chưa chạy ô khai báo. Gõ 3 chữ rồi `Tab`.

**35. Thụt lề.** → kết quả 3 dòng → dấu `:` → dòng đầu đổi thành `doanh_thu = 300` (tô xanh), kết quả chỉ còn dòng cuối: điều kiện sai nên khối `if` bị bỏ qua. Làm thật trên VS Code: sửa số, chạy lại.

**36. Lỗi thụt lề.** Thiếu thụt và thừa thụt đều lỗi.

**37. Bài tập 1 (5 phút).** → Lời giải.

**38. 5 kiểu dữ liệu.** → 5 thẻ → `type()` → cùng là “100” nhưng số cộng được, chữ thì không.

**39. int, float.** → kết quả → `10 / 2` ra `5.0`; số thập phân dùng dấu chấm.

**40. Lỗi âm thầm.** → `(7, 5)` → không báo lỗi mới nguy hiểm → dấu `_` đọc số lớn.

**41. str.** → Hỏi chat đoán `"100" + "200"` → `100200` → lỗi kinh điển khi đọc file.

**42. TypeError.** → lỗi = sai kiểu → hai cách sửa, khuyên dùng f-string.

**43. bool.** → kết quả → `=` gán, `==` so sánh → `true` viết thường thì `NameError`.

**44. None.** → kết quả → 0 điểm khác chưa thi → ô trống trong Pandas là họ hàng của None.

**45. Bài tập 2 (5 phút).** Học viên đoán kiểu 7 giá trị, chạy `type()` kiểm tra. → Đáp án. → Có nháy là chữ.

**46. Lab (12 phút).** Dữ liệu thật: dòng 2 của `smarttech_sales.csv`. → Yêu cầu → chụp màn hình gửi chat.

**47. Lời giải Lab.** → kết quả → 6830.5 khớp cột `Total_Amount_k`: bạn vừa tự tính lại con số của hệ thống bán hàng.

## Tổng kết

**48. Tổng kết.** Bảng 6 khái niệm. → 3 điều quan trọng nhất (mỗi lần bấm một điều) → 4 lỗi đã gặp.

**49. Bài tập về nhà.** Nộp `b1_btvn_ho_ten.ipynb` trước Buổi 2. → Thang điểm.

**50. Kết thúc.** Mời gõ chat 1 điều thích nhất, 1 điều còn mơ hồ; giải đáp đầu Buổi 2. Buổi sau: chuỗi, toán tử, list, dict.

### Câu hỏi thường gặp
- Máy yếu có học được không? Được, buổi này chỉ cần VS Code và Python (khoảng 30 MB, nhẹ hơn Anaconda nhiều).
- Nháy đơn hay nháy kép? Như nhau, mở nháy nào đóng nháy đó.
- Sao gõ đúng mà vẫn `NameError`? Chưa chạy ô khai báo, hoặc vừa Restart.
- Có phải thuộc lòng không? Không. Làm nhiều sẽ nhớ, quên thì tra.
