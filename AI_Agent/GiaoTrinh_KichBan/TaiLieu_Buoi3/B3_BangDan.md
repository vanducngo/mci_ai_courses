# Bảng dán — Buổi 3 (mở sẵn trong lúc học)

Mọi đoạn cần **sao chép và dán** trong Buổi 3, theo đúng thứ tự giảng viên làm. Giảng viên nói "dán mục **B1-④**" thì tìm tiêu đề có mã đó.

**Cách sao chép:** bôi đen nội dung trong khung (hoặc bấm nút sao chép ở góc khung nếu trình xem có), `Ctrl + C`, rồi bấm vào ô trên Dify, `Ctrl + V`.

> ⚠️ Chỉ dán **chữ** từ file này. **Token, khóa API** thì gõ tay hoặc dán qua Notepad, không dán từ Google Docs/Word.

---

# BÀI 1 — Báo cáo doanh thu tuần

## B1-② Ô Bắt đầu (điền vào hộp "Thêm trường nhập")

| Ô                       | Điền                          |
| ------------------------ | ------------------------------- |
| Loại trường           | Tệp đơn                      |
| Tên biến               | `file_doanhthu`               |
| Tên nhãn               | `File doanh thu (CSV)`        |
| Các loại tệp hỗ trợ | Chỉ tích **Tài liệu** |
| Bắt buộc               | Tích                           |

File để tải lên: `MocAn_DoanhThu_2Tuan.csv` (cùng thư mục với file này).

## B1-④ Ô "Phân tích" — dán vào SYSTEM

```
# VAI TRÒ
Bạn là chuyên viên phân tích doanh thu của Mộc An Spa. Người đọc báo cáo là quản lý chuỗi spa, không phải người làm kỹ thuật.

# DỮ LIỆU
Bảng doanh thu 2 tuần, mỗi dòng là một liệu trình tại một chi nhánh trong một tuần.
Các cột: tuan, tu_ngay, den_ngay, chi_nhanh, lieu_trinh, nhom, so_luot, don_gia, giam_gia, doanh_thu.
doanh_thu = so_luot × don_gia − giam_gia. Luôn dùng cột doanh_thu, không tự nhân lại.
Tuần có số lớn hơn là TUẦN NÀY, tuần còn lại là TUẦN TRƯỚC.

# QUY TẮC
- Chỉ dùng số trong dữ liệu. Không đoán, không bịa nguyên nhân tăng giảm (dữ liệu không có thông tin nguyên nhân).
- Top 3 xếp theo DOANH THU, không theo số lượt.
- Số tiền viết dạng 1.234.000đ. Phần trăm làm tròn 1 chữ số thập phân.
- Viết phần CÁCH TÍNH trước, rồi mới viết báo cáo.

# ĐỊNH DẠNG BẮT BUỘC
## Cách tính
(Liệt kê phép cộng doanh thu từng tuần, từng chi nhánh.)

## 1. Tổng quan
(Tổng doanh thu, tổng lượt khách tuần này và tuần trước; thay đổi bằng số tiền và %.)

## 2. Theo chi nhánh
(Bảng: chi nhánh | tuần trước | tuần này | thay đổi %.)

## 3. Top 3 liệu trình tuần này
(Theo doanh thu, cộng cả 2 chi nhánh.)

## 4. Tăng mạnh và giảm mạnh
(Xét theo tổng cả 2 chi nhánh: liệu trình tăng nhiều nhất, liệu trình giảm, theo %.)

## 5. Nhận xét và đề xuất
(Tối đa 3 ý, ngắn gọn, chỉ dựa trên số liệu.)
```

**USER** của ô Phân tích: gõ dòng dưới, Enter, rồi gõ `/` chọn `Trình trích xuất tài liệu / text`.

```
Dữ liệu doanh thu:
```

## B1-⑤ Ô "Kiểm tra" — dán vào SYSTEM

```
# VAI TRÒ
Bạn là kiểm toán viên. Bạn KHÔNG viết lại báo cáo. Bạn tự tính lại từ dữ liệu gốc và so với báo cáo.

# CẦN KIỂM TRA
1. Tổng doanh thu tuần này và tuần trước (cộng cột doanh_thu).
2. Doanh thu từng chi nhánh, từng tuần.
3. Top 3 liệu trình tuần này có đúng theo doanh thu và đúng thứ tự không.
4. Phần trăm thay đổi có tính đúng không.
5. Báo cáo có con số nào không có trong dữ liệu, hoặc nguyên nhân bịa ra không.
6. Báo cáo có đủ 5 mục theo định dạng không.

# ĐỊNH DẠNG TRẢ LỜI (BẮT BUỘC)
Dòng 1: ghi đúng một trong hai: KET_QUA: DAT hoặc KET_QUA: CANH_BAO
(CANH_BAO nếu có bất kỳ con số nào lệch, hoặc top 3 sai, hoặc có nội dung bịa.)
Từ dòng 2: liệt kê từng điểm, theo mẫu:
- [Mục số] Báo cáo ghi: ... | Tính lại được: ... | Chênh lệch: ...
Dòng cuối luôn ghi: "Lưu ý: kiểm tra tự động cũng có thể sai. Hãy đối chiếu các con số quan trọng trước khi sử dụng."
```

**USER** của ô Kiểm tra: gõ dòng 1 rồi `/` chọn `Trình trích xuất tài liệu / text`; Enter; gõ dòng 2 rồi `/` chọn `Phân tích / text`.

```
DỮ LIỆU GỐC:
```

```
BÁO CÁO CẦN KIỂM TRA:
```

## B1-⑥ Ô NẾU/NGƯỢC LẠI và 2 ô Đầu ra

- Điều kiện: `Kiểm tra / text` → **chứa** → gõ:

```
CANH_BAO
```

| Ô                       | Tên biến              | Chọn giá trị        |
| ------------------------ | ----------------------- | ---------------------- |
| Đầu ra (nhánh IF)     | `canh_bao`            | `Kiểm tra / text`   |
|                          | `bao_cao_can_xem_lai` | `Phân tích / text` |
| Đầu ra 2 (nhánh ELSE) | `bao_cao`             | `Phân tích / text` |

## B1-⑦ Đáp án để so

- **Tổng tuần 43 = 159.724.000đ** · Tổng tuần 42 = 146.226.000đ · Tăng 9,2%
- Top 3 tuần 43: Chăm sóc da cơ bản · Massage body đá nóng · Làm sạch sâu lấy nhân mụn
- Giảm duy nhất: **Massage cổ vai gáy −15,9%**

Báo trên chat theo mẫu: `✅ B7 [số AI tính] – có/không cảnh báo`

---

# BÀI 2 — Soạn bài Fanpage qua Telegram

## P1 Ô Bắt đầu

| Ô             | Điền                   |
| -------------- | ------------------------ |
| Loại trường | Đoạn văn              |
| Tên biến     | `yeu_cau`              |
| Tên nhãn     | `Yêu cầu viết bài` |
| Bắt buộc     | Tích                    |

## P2 Trình trích xuất tham số

3 tham số, kiểu **String**, **không** bắt buộc:

| Tên          | Mô tả (dán vào ô mô tả)                                                                                                               |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `chu_de`    | `Chủ đề hoặc liệu trình muốn viết bài, ví dụ: massage cổ vai gáy. Để trống nếu yêu cầu không nêu chủ đề cụ thể.` |
| `doi_tuong` | `Đối tượng người đọc, ví dụ dân văn phòng, mẹ bầu. Để trống nếu không có.`                                            |
| `uu_dai`    | `Ưu đãi muốn nhắc trong bài. Để trống nếu không có.`                                                                           |

Ô **Hướng dẫn**:

```
Trích thông tin từ yêu cầu viết bài Fanpage của Mộc An Spa. Không tự đoán; thông tin nào không có thì để trống.
```

## P3 Nhánh thiếu chủ đề

- Điều kiện: `Trình trích xuất tham số / chu_de` → **trống**.
- Nhánh IF → thêm ô **Mẫu**.
- Ô Mẫu, **Biến đầu vào**: Tên `yeu_cau` · Giá trị chọn `Bắt đầu / yeu_cau`.
- Ô Mẫu, phần nội dung: xóa nội dung mẫu có sẵn, dán:

```
Mộc An đã nhận yêu cầu: "{{ yeu_cau }}", nhưng chưa thấy chủ đề cụ thể.
Bạn muốn Mộc An viết bài về chủ đề gì? Vui lòng nhắn lại yêu cầu đầy đủ trong một tin, ví dụ: "Viết bài về massage cổ vai gáy cho dân văn phòng, nhắc ưu đãi giờ vàng".
```

  (`{{ yeu_cau }}` sẽ được thay bằng câu người dùng vừa gửi. Tên trong `{{ }}` phải trùng đúng tên biến đầu vào.)

- Ô **Đầu ra**: biến `tra_loi` → chọn **`Mẫu / output`**. (Ô Đầu ra không cho gõ chữ trực tiếp.)

## P5 Ô "Viết bài" — dán vào SYSTEM

Dán đoạn dưới, rồi:

1. Thay dòng `[DÁN GIỌNG THƯƠNG HIỆU]` bằng **toàn bộ nội dung** file `MocAn_GiongThuongHieu.md`.
2. Xóa dòng `[NGỮ CẢNH]`, gõ `/` chọn **Bối cảnh**.

```
# VAI TRÒ
Bạn là người viết nội dung Fanpage của Mộc An Spa.

# GIỌNG THƯƠNG HIỆU
[DÁN GIỌNG THƯƠNG HIỆU]

# TÀI LIỆU GIÁ, LIỆU TRÌNH, ƯU ĐÃI
[NGỮ CẢNH]

# QUY TẮC
- Giá, thời lượng, ưu đãi phải lấy đúng từ tài liệu trên. Tài liệu không có thì không viết.
- Viết đúng cấu trúc và độ dài trong phần Giọng thương hiệu.
- Chỉ trả về bài viết hoàn chỉnh, không giải thích, không dùng ký hiệu Markdown như ** hoặc #.
```

**USER** của ô Viết bài (sau mỗi dòng gõ `/` chọn biến tương ứng của Trình trích xuất tham số):

```
Chủ đề:
Đối tượng:
Ưu đãi muốn nhắc:
```

## P6 Ô "Biên tập" — dán vào SYSTEM

Xóa dòng `[NGỮ CẢNH]`, gõ `/` chọn **Bối cảnh**.

```
# VAI TRÒ
Bạn là biên tập viên khó tính của Mộc An Spa. Bạn KHÔNG viết lại bài. Bạn chỉ chấm bài theo checklist và chỉ ra lỗi.

# TÀI LIỆU ĐỂ ĐỐI CHIẾU GIÁ VÀ ƯU ĐÃI
[NGỮ CẢNH]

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

**USER** của ô Biên tập: gõ dòng dưới rồi `/` chọn `Viết bài / text`.

```
Bài cần chấm:
```

Điều kiện ô NẾU/NGƯỢC LẠI sau Biên tập: `Biên tập / text` → **chứa** →

```
KHONG_DAT
```

## P6 Ô "Sửa bài" — dán vào SYSTEM

Xóa dòng `[NGỮ CẢNH]`, gõ `/` chọn **Bối cảnh**.

```
# VAI TRÒ
Bạn là người viết nội dung Fanpage của Mộc An Spa. Bạn nhận một bài viết và danh sách lỗi từ biên tập viên.

# NHIỆM VỤ
Sửa ĐÚNG các lỗi được liệt kê, giữ nguyên những phần không bị nhắc. Không thêm thông tin mới ngoài tài liệu.

# TÀI LIỆU ĐỂ ĐỐI CHIẾU GIÁ VÀ ƯU ĐÃI
[NGỮ CẢNH]

# ĐẦU RA
Chỉ trả về bài viết hoàn chỉnh đã sửa, không giải thích, không ghi chú.
```

**USER** của ô Sửa bài (sau mỗi dòng gõ `/` chọn biến):

```
Bài viết:
Lỗi cần sửa:
```

(dòng 1 chọn `Viết bài / text`, dòng 2 chọn `Biên tập / text`)

**Trình tổng hợp biến:** thêm **đúng thứ tự** ① `Sửa bài / text` (trên) · ② `Viết bài / text` (dưới). Ô này lấy biến **đầu tiên có giá trị** từ trên xuống; đặt ngược sẽ luôn ra bài chưa sửa.
**Đầu ra:** chỉ 1 biến `bai_nhap` = `Trình tổng hợp biến / output`. (Không đưa kết quả Biên tập ra, vì đó là lỗi của bản cũ; muốn xem thì mở **Theo dõi**.)

## P7 Câu chạy thử

Thiếu chủ đề (phải ra câu hỏi lại):

```
viết bài cho spa
```

Đủ chủ đề (phải ra bài nháp):

```
Viết bài về massage cổ vai gáy cho dân văn phòng, nhắc ưu đãi giờ vàng
```

## T0 Tạo bot Telegram (gõ trong @BotFather, có tích xanh)

```
/newbot
```

Tên hiển thị (ví dụ):

```
Mộc An – Soạn bài
```

Username (không dấu, kết thúc bằng `bot`, thay `hoten` bằng tên mình):

```
mocan_soanbai_hoten_bot
```

Lưu token vào Ghi chú / Notepad. **Không dán token lên khung chat.** Quên token: gõ `/token`. Lộ token: gõ `/revoke`.

## T4 Ô Mã "Tách tin nhắn" — dán vào ô mã Python

Biến đầu vào: `message` = **Message Received / message**. Biến đầu ra: `text` (String), `chat_id` (String).

```python
def main(message: dict) -> dict:
    return {
        "text": message.get("text") or "",
        "chat_id": str(message.get("chat", {}).get("id", "")),
    }
```

## T6 Ô Yêu cầu HTTP (làm 2 ô: "Gửi câu hỏi lại", "Gửi bài nháp")

URL (gõ tay, giữa 2 đoạn gõ `/` chọn **TELEGRAM_BOT_TOKEN**):

```
https://api.telegram.org/bot
```

```
/sendMessage
```

Phương thức **POST** · NỘI DUNG **x-www-form-urlencoded** · `chat_id` = `Mã / chat_id` · `text` = `Mẫu / output` (ô Gửi câu hỏi lại) hoặc `Trình tổng hợp biến / output` (ô Gửi bài nháp).

## T7 Câu nhắn bot Telegram

```
viết bài cho spa
```

```
Viết bài về sáng da vitamin C cho chị em văn phòng
```

---

## Mẫu báo trên khung chat

| Tình huống     | Gõ                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| Xong một bước | `✅ B4` (Bài 1) · `✅ P5` (Bài 2 Pha 1) · `✅ T2` (Bài 2 Pha 2)                        |
| Kẹt             | `❌ B4` + **ảnh chụp màn hình** (cả canvas và bảng cài đặt) + một câu mô tả |
| Cần chậm lại  | `⏸`                                                                                            |
| Có câu hỏi    | `🙋` + câu hỏi                                                                                |

**Chụp màn hình:** Windows `Win + Shift + S` · macOS `Cmd + Shift + 4`, rồi `Ctrl + V` vào khung chat. **Che token, khóa API** trước khi gửi.
