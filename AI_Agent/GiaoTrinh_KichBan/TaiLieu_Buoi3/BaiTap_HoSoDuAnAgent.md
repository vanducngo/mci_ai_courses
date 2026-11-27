# Bài tập về nhà: Hồ sơ dự án Agent của bạn

Từ Buổi 3 đến hết khóa, mỗi bạn làm **một Agent cho việc thật của mình**, song song với bài thực hành trên lớp.

Mỗi bạn giữ **một file duy nhất** là **Hồ sơ dự án Agent**. Sau mỗi buổi, bạn bổ sung vào file đó, ghi tiến độ, rồi **nộp lại cả file** trên website học viên. Giảng viên đọc, góp ý và chỉnh hướng nếu cần.

---

## 1. Cách nộp

| Mục | Quy định |
|---|---|
| File | Google Docs hoặc Word. Cả khóa chỉ dùng **một file**, mỗi buổi bổ sung thêm |
| Tên file | `HoSoAgent_HoTen_B3`, rồi `..._B4`, `..._B5` |
| Nơi nộp | Website học viên, mục bài tập của buổi đó |
| Hạn nộp | **Trước buổi kế tiếp ít nhất 24 giờ**, để giảng viên kịp xem |
| Nộp kèm | file app (.ifpkg) của Agent (Studio → ⋯ → **Xuất file app (.ifpkg)**) và ảnh chụp canvas |
| Khi sửa nội dung cũ | **Không xóa**. Thêm chữ `[SỬA B4]` ở đầu đoạn đã sửa, rồi ghi lý do sửa vào phần **Nhật ký tiến độ** |

---

## 2. Quy tắc bảo mật (bắt buộc)

Agent trên lớp là **bản demo**. Giảng viên và các bạn trong lớp sẽ xem link, xem file của bạn. Vì vậy:

- **Chỉ dùng một phần nhỏ tài liệu**, 1–3 trang là đủ để thử. Phần kiến thức có thể thay bất cứ lúc nào, nên khi đưa vào dùng thật, bạn chỉ cần thay tài liệu.
- **Làm sạch trước khi tải lên:**

  | Loại thông tin | Cách xử lý |
  |---|---|
  | Tên khách hàng, số điện thoại, email, địa chỉ | Thay bằng tên giả: `Khách A`, `090x xxx xxx` |
  | Doanh thu, giá vốn, lương, công nợ | Thay bằng số giả, nhưng giữ cùng mức độ lớn |
  | Hợp đồng, mã số thuế, số tài khoản, mật khẩu nội bộ | Bỏ hẳn |
  | Tên đối tác, nhà cung cấp | Thay bằng `Đối tác 1`, `NCC A` |

- **Không bao giờ** dán khóa API, token bot hay mật khẩu vào Hồ sơ, vào ảnh chụp màn hình hay lên khung chat. Token phải lưu trong biến ENV kiểu **Secret**. Khi xuất file app (.ifpkg), Dify không xuất các biến này.

---

## 3. Mẫu Hồ sơ (sao chép vào file của bạn)

### A. Agent của tôi làm gì

> Nguyên tắc: **1 Agent = 1 việc + 1 nhóm người dùng**. Nếu bạn muốn làm nhiều việc, hãy chọn một việc làm trước.

| Câu hỏi | Trả lời |
|---|---|
| Tên Agent | |
| Loại | ☐ Chatbot (trả lời hỏi đáp) · ☐ Quy trình (tự làm một việc) |
| Việc Agent làm (1 câu) | Ví dụ: "Mỗi sáng thứ Hai tổng hợp doanh thu tuần và gửi cho quản lý" |
| Ai dùng | Ví dụ: khách hàng trên Fanpage, nhân viên kinh doanh, quản lý |
| **Đầu vào**: Agent nhận gì | Ví dụ: câu hỏi của khách, file Excel, email mới |
| **Đầu ra**: Agent trả ra gì | Ví dụ: câu trả lời, báo cáo, bài viết nháp, tin nhắn nhắc việc |
| **Kênh**: dùng ở đâu | ☐ Website · ☐ Telegram · ☐ Zalo · ☐ Fanpage · ☐ Email · ☐ Google Sheet · ☐ Khác: … |
| **Khi nào chạy** (Quy trình) | ☐ Khi người dùng nhắn hoặc tải file · ☐ Theo lịch (giờ nào?) · ☐ Khi có email mới · ☐ Khi có lịch hẹn mới · ☐ Khác: … |
| Ai duyệt trước khi gửi đi | Ví dụ: "Quản lý duyệt bài trước khi đăng" hoặc "Không cần" |
| Hiện nay việc này tốn bao lâu | Ví dụ: "2 giờ mỗi tuần" |

### B. Persona và prompt

- **Chatbot:** dán Persona (vai trò, giọng văn, điều được nói và không được nói, cách xử lý khi không biết).
- **Quy trình:** dán prompt SYSTEM của từng ô LLM, ghi kèm tên ô. Ví dụ: `Ô "Viết bài": …`

### C. Tài liệu kiến thức mẫu (đã làm sạch)

- Danh sách file đã tải vào Kiến thức (tên file, số trang).
- Dán **một đoạn mẫu** khoảng nửa trang để giảng viên thấy tài liệu trông thế nào.
- Đánh dấu ☐ "Tôi đã làm sạch thông tin nhạy cảm theo mục 2".

### D. Sơ đồ quy trình

Vẽ theo **5 chặng**, mỗi chặng ghi một dòng:

```
① Kích hoạt:  …  →  ② Đầu vào:  …  →  ③ Xử lý:  …  →  ④ Kiểm tra:  …  →  ⑤ Đầu ra:  …
```

Dán thêm **ảnh chụp canvas** Dify của bạn.

### E. Bộ câu thử

Ghi 5–10 câu hoặc tình huống thử, gồm cả câu khó và câu "bẫy". Bảng này sẽ dùng để chấm điểm Agent ở Buổi 5.

| # | Câu hoặc tình huống thử | Kết quả mong đợi | Kết quả thực tế | Đạt? |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |

### F. Nhật ký tiến độ (mỗi buổi thêm một dòng)

| Buổi | Đã làm được | Chưa làm được, đang vướng | Câu hỏi cho giảng viên |
|---|---|---|---|
| B3 | | | |
| B4 | | | |
| B5 | | | |

### G. Giới hạn an toàn (thêm sau Buổi 4)

Liệt kê ít nhất 3 việc Agent **không được tự làm**, và cách chặn.

| # | Việc Agent không được tự làm | Cách chặn (không cấp công cụ / người duyệt / giới hạn số vòng / quyền chỉ đọc) |
|---|---|---|
| 1 | Ví dụ: gửi email cho khách | Agent chỉ tạo bản nháp, quản lý bấm Duyệt mới gửi |
| 2 | | |
| 3 | | |

---

## 4. Mỗi buổi cần nộp gì

| Lần nộp | Điền hoặc cập nhật | Bằng chứng nộp kèm |
|---|---|---|
| **Sau Buổi 3** | Mục **A, B, C, D** (bản đầu tiên) · Mục **E**: ít nhất 5 câu thử · Mục **F**: dòng B3 · Ghi **3 lần AI làm sai** và ô kiểm tra có bắt được không | File app (.ifpkg) bản đầu tiên (Chatbot: thêm ô Phân loại câu hỏi; Quy trình: nhân bản Bài 1 hoặc Bài 2 rồi sửa cho việc của mình) · ảnh chụp canvas |
| **Sau Buổi 4** | Mục **A**: chốt kênh và lúc chạy · Mục **D**: thêm công cụ (ô Mã tính số, tìm web, API phần mềm…) và chỗ người duyệt · Mục **G (mới)**: các **giới hạn an toàn**, tức những việc Agent không được tự làm và cách chặn · Mục **F**: dòng B4 | File app (.ifpkg) bản mới · ảnh **nhật ký Agent** có lần gọi công cụ, hoặc ảnh đầu ra ô Mã kèm **3 số neo** · **các yêu cầu đã gửi ChatGPT** (không có khóa) |
| **Sau Buổi 5** | Mục **D**: nếu cần nhiều Agent thì ghi rõ vai (Phân công / Thực thi / Kiểm duyệt) · Mục **E**: điền cột **Kết quả thực tế** và **Đạt?**, tính tỉ lệ đạt · Mục **F**: dòng B5, kèm việc tiếp theo sau khóa học | File app (.ifpkg) bản hoàn chỉnh · link dùng thử (nếu có) |

---

## 5. Giảng viên sẽ xem gì

- Việc của Agent có **đủ nhỏ và rõ** không, đúng nguyên tắc 1 việc + 1 nhóm người dùng.
- Đầu vào và đầu ra có **khớp với sơ đồ quy trình** không.
- Tài liệu đã được **làm sạch** chưa.
- Có **ô kiểm tra** hoặc **người duyệt** ở những chỗ dễ sai không.
- Bộ câu thử có **câu khó** không, và kết quả thực tế có được ghi trung thực không.

Giảng viên ghi góp ý trực tiếp vào file của bạn. Bạn sửa theo góp ý, rồi ghi lại việc đã sửa ở dòng của buổi sau trong **Nhật ký tiến độ**.
