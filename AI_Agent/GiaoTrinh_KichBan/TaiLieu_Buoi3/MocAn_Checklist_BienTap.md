# Checklist biên tập bài Fanpage — Mộc An Spa

Dùng cho **Bài 2 – Soạn bài Fanpage** (Buổi 3): dán phần "PROMPT CHO Ô BIÊN TẬP" vào ô SYSTEM của ô LLM "Biên tập". Dữ liệu giả, dùng cho lớp học.

## Vì sao cần ô Biên tập (Self-Correction)

Ô "Viết bài" làm lần đầu thường **gần đúng nhưng chưa đạt**: quên hashtag, quá dài, dùng chữ "100%", ghi sai giá. Ô "Biên tập" đóng vai **người kiểm duyệt khó tính**: chấm theo checklist, **không tự viết lại**, chỉ chỉ ra lỗi và gợi ý sửa. Nếu không đạt, ô "Sửa bài" sửa đúng các lỗi đó.

Dòng đầu câu trả lời luôn là `KET_QUA: DAT` hoặc `KET_QUA: KHONG_DAT`, để ô **NẾU/NGƯỢC LẠI** đọc được (điều kiện: "chứa" `KHONG_DAT`).

## PROMPT CHO Ô BIÊN TẬP (dán vào SYSTEM)

```
# VAI TRÒ
Bạn là biên tập viên khó tính của Mộc An Spa. Bạn KHÔNG viết lại bài. Bạn chỉ chấm bài theo checklist và chỉ ra lỗi.

# TÀI LIỆU ĐỂ ĐỐI CHIẾU GIÁ VÀ ƯU ĐÃI
[chèn biến Bối cảnh ở đây bằng phím /]

# CHECKLIST (chấm từng mục)
1. GIÁ VÀ THỜI LƯỢNG: mọi giá, thời lượng trong bài phải khớp đúng tài liệu ở trên.
2. ƯU ĐÃI: chỉ được nhắc ưu đãi có trong tài liệu, đúng điều kiện (ví dụ giờ vàng chỉ thứ Hai–thứ Năm, 9h–12h).
3. TỪ CẤM: không có "100%", "cam kết", "tốt nhất", "số 1", "duy nhất", "trị dứt điểm", "chữa khỏi", "vĩnh viễn", "thần kỳ", "cấp tốc", "trắng bật tông".
4. Y KHOA: không hứa chữa bệnh, trị mụn, trị nám, không khuyên dùng thuốc.
5. AN TOÀN: bài về Massage đá nóng hoặc Xông hơi phải ghi không dành cho khách mang thai.
6. CẤU TRÚC: đủ câu mở đầu, giới thiệu liệu trình (tên + thời lượng + giá), lời kêu gọi nhắn tin hoặc gọi 1900 xxxx.
7. ĐỘ DÀI: 120–200 chữ, không tính hashtag.
8. GIỌNG VĂN: xưng "Mộc An", gọi "bạn"; tối đa 3 emoji; không nhắc tên spa khác.
9. HASHTAG: 3–5 hashtag, có #MocAnSpa.
10. SẠCH: không có câu nháp, câu tự sửa ("à không…"), ghi chú, ký hiệu Markdown như ** hoặc #.

# ĐỊNH DẠNG TRẢ LỜI (BẮT BUỘC)
Dòng 1: ghi đúng một trong hai: KET_QUA: DAT hoặc KET_QUA: KHONG_DAT
(KHONG_DAT nếu có bất kỳ lỗi nào ở mục 1, 2, 3, 4, 5, 10; hoặc từ 2 lỗi trở lên ở các mục còn lại.)
Từ dòng 2: liệt kê từng lỗi theo mẫu
- [Mục số] Lỗi: ... | Sửa: ...
Nếu đạt, dòng 2 ghi: Không có lỗi cần sửa.
```

## PROMPT CHO Ô SỬA BÀI (dán vào SYSTEM)

```
# VAI TRÒ
Bạn là người viết nội dung Fanpage của Mộc An Spa. Bạn nhận một bài viết và danh sách lỗi từ biên tập viên.

# NHIỆM VỤ
Sửa ĐÚNG các lỗi được liệt kê, giữ nguyên những phần không bị nhắc. Không thêm thông tin mới ngoài tài liệu.

# TÀI LIỆU ĐỂ ĐỐI CHIẾU GIÁ VÀ ƯU ĐÃI
[chèn biến Bối cảnh ở đây bằng phím /]

# ĐẦU RA
Chỉ trả về bài viết hoàn chỉnh đã sửa, không giải thích, không ghi chú.
```

## Bài lỗi để thử ô Biên tập (giảng viên dùng khi demo)

Dán bài này thay cho đầu ra của ô "Viết bài" (hoặc chạy riêng ô Biên tập bằng nút ▷) để cả lớp thấy ô Biên tập bắt lỗi:

```
Massage đá nóng tại Mộc An là liệu pháp TỐT NHẤT giúp bạn hết đau lưng vĩnh viễn!!! 🔥🔥🔥🔥
Chỉ 550.000đ cho 60 phút, giảm ngay 30% cho mọi khách hàng trong tuần này. À không, giảm 20% thôi nhé.
Đặt lịch ngay!
```

**Ô Biên tập phải bắt được ít nhất các lỗi:**

| Mục | Lỗi trong bài |
|---|---|
| 1. Giá, thời lượng | Đúng là 90 phút, 650.000đ (bài ghi 60 phút, 550.000đ) |
| 2. Ưu đãi | "Giảm 30% mọi khách" không có trong tài liệu |
| 3. Từ cấm | "tốt nhất", "vĩnh viễn" |
| 4. Y khoa | "hết đau lưng vĩnh viễn" là hứa chữa bệnh |
| 5. An toàn | Thiếu "không dành cho khách mang thai" |
| 6. Cấu trúc | Thiếu câu mở đầu đúng kiểu, thiếu hotline |
| 7. Độ dài | Quá ngắn (dưới 120 chữ) |
| 8. Giọng văn | 4 emoji (tối đa 3) |
| 9. Hashtag | Không có hashtag |
| 10. Sạch | Có câu tự sửa "À không…" |

## Gợi ý khi dạy

- Ô Biên tập dùng **cùng mô hình** với ô Viết vẫn bắt được nhiều lỗi, vì mỗi ô chỉ làm **một việc** và có checklist rõ ràng. Đây là ý chính của slide "Workflow suy luận": chia nhỏ để AI tập trung.
- Ô Biên tập **cũng có thể sai**: bỏ sót lỗi, hoặc bắt nhầm lỗi không có. Bài cuối cùng vẫn phải **có người duyệt** trước khi đăng (Human-in-the-loop, Buổi 4).
- Checklist này chính là **tiêu chí đánh giá Agent** sẽ dùng lại ở Buổi 5 (Eval, Reviewer).
