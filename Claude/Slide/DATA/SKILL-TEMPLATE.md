---
name: ten-skill-khong-dau-cach-bang-gach-ngang
description: >
  [MÔ TẢ KHI NÀO TRIGGER — viết chủ động, đủ mạnh để Claude không bỏ qua]

  Dùng skill này BẤT KỲ KHI NÀO người dùng đề cập đến [chủ đề chính], bao
  gồm: [từ khóa 1], [từ khóa 2], [từ khóa 3], [tình huống phổ biến], kể cả
  khi họ không nói rõ tên skill. Trigger ngay cả khi yêu cầu ngắn hoặc không
  tường minh, miễn là ngữ cảnh liên quan đến [lĩnh vực].

  Skill này thực hiện: [mô tả ngắn gọn OUTPUT chính — 1–2 câu].
compatibility:
  tools: [bash_tool, create_file, str_replace, present_files]   # chỉ liệt kê tool thực sự cần
  # python_packages: []   # bỏ comment nếu cần cài thư viện
---

<!--
  ╔══════════════════════════════════════════════════════════════════╗
  ║  HƯỚNG DẪN SỬ DỤNG TEMPLATE NÀY                                ║
  ║  • Xóa toàn bộ comment (<!-- -->) trước khi deploy skill        ║
  ║  • Giữ SKILL.md dưới 500 dòng                                   ║
  ║  • Nội dung dài → tách sang references/ hoặc scripts/           ║
  ║  • Mỗi phần có dấu [THAY THẾ] → bắt buộc điền vào              ║
  ╚══════════════════════════════════════════════════════════════════╝
-->

# [Tên Skill Đầy Đủ]

<!-- PHẦN NÀY: mô tả 1–2 câu vai trò của skill, viết như intro cho Claude -->
Skill này hướng dẫn Claude thực hiện [tác vụ] theo quy trình chuẩn, đảm bảo
[tiêu chí chất lượng chính]. Áp dụng khi [điều kiện kích hoạt chính].

---

## 1. Khi Nào Dùng Skill Này

<!-- Liệt kê điều kiện trigger rõ ràng. Không để mơ hồ. -->

**Trigger ngay khi người dùng:**
- Đề cập đến [từ khóa / chủ đề / tình huống A]
- Yêu cầu [hành động B] liên quan đến [đối tượng C]
- Upload file [định dạng D] và hỏi về [nội dung E]
- Dùng các cụm: "[cụm từ 1]", "[cụm từ 2]", "[cụm từ 3]"

**Không dùng skill này khi:**
- Yêu cầu chỉ là [trường hợp loại trừ 1]
- Người dùng đã cung cấp [điều kiện đủ] và chỉ cần [tác vụ nhỏ hơn]

---

## 2. Đầu Vào & Đầu Ra

### Input mong đợi
| Loại input       | Bắt buộc? | Mô tả                                      |
|------------------|-----------|--------------------------------------------|
| [File / text]    | Có        | [Mô tả nội dung, định dạng chấp nhận]      |
| [Tham số A]      | Có        | [Giải thích tham số, giá trị hợp lệ]       |
| [Tham số B]      | Không     | [Giải thích, default nếu không cung cấp]   |

### Output kỳ vọng
- **Định dạng:** [file .xlsx / .docx / markdown / JSON / text thuần]
- **Cấu trúc:** [mô tả cấu trúc output — ví dụ: "3 tab: Summary, Detail, Chart"]
- **Nơi lưu:** `/mnt/user-data/outputs/[tên-file-output]`

---

## 3. Quy Trình Thực Hiện

<!--
  Đây là phần cốt lõi. Viết step-by-step rõ ràng, Claude sẽ follow đúng.
  Mỗi bước: [động từ] → [đối tượng] → [tiêu chí/lưu ý].
-->

### Bước 1 — Thu thập thông tin (nếu thiếu input)
<!-- Bỏ bước này nếu skill không cần hỏi thêm -->
Nếu người dùng chưa cung cấp đủ input bắt buộc:
1. Xác định thông tin còn thiếu
2. Hỏi gộp một lần, không hỏi từng cái riêng lẻ
3. Nếu có giá trị mặc định hợp lý → áp dụng và thông báo rõ

```
Ví dụ hỏi gộp:
"Để thực hiện [tác vụ], tôi cần thêm:
1. [Thông tin A] — [tại sao cần]
2. [Thông tin B] — [hoặc tôi sẽ dùng mặc định: X]"
```

### Bước 2 — [Tên bước xử lý chính]
1. [Hành động cụ thể 1]
2. [Hành động cụ thể 2]
3. [Hành động cụ thể 3 — lưu ý nếu có ngoại lệ]

<!-- Thêm code mẫu nếu bước này liên quan đến code / bash -->
```python
# Ví dụ code mẫu nếu cần
# [mô tả logic chính]
```

### Bước 3 — [Tên bước xây dựng output]
1. Tạo file output tại `/mnt/user-data/outputs/`
2. Đảm bảo [tiêu chí định dạng]
3. Kiểm tra [điều kiện chất lượng] trước khi trả về

### Bước 4 — Trình bày kết quả
1. Gọi `present_files` với đường dẫn file output
2. Tóm tắt ngắn gọn: [số lượng], [điểm nổi bật], [lưu ý quan trọng]
3. Đề xuất bước tiếp theo nếu phù hợp

---

## 4. Tiêu Chí Chất Lượng

<!-- Định nghĩa "đúng" nghĩa là gì với skill này -->

Output đạt chuẩn khi:
- [ ] [Tiêu chí 1 — ví dụ: "Tất cả cột bắt buộc đều có dữ liệu"]
- [ ] [Tiêu chí 2 — ví dụ: "Không có lỗi công thức / syntax"]
- [ ] [Tiêu chí 3 — ví dụ: "Định dạng phù hợp với template ngân hàng"]
- [ ] [Tiêu chí 4 — ví dụ: "File mở được và không bị corrupt"]

---

## 5. Xử Lý Ngoại Lệ

<!-- Các tình huống đặc biệt Claude cần biết cách xử lý -->

| Tình huống                        | Cách xử lý                                          |
|-----------------------------------|-----------------------------------------------------|
| File input rỗng / sai định dạng   | Thông báo rõ, yêu cầu upload lại đúng định dạng     |
| Thiếu [tham số bắt buộc]         | Dừng, hỏi lại — không tự bịa giá trị               |
| Dữ liệu mâu thuẫn / bất thường   | Flag lên cho người dùng, không tự sửa               |
| [Tình huống đặc thù của skill]   | [Hướng dẫn xử lý cụ thể]                           |

---

## 6. Ví Dụ Minh Họa

### Ví dụ 1 — [Trường hợp phổ biến nhất]

**Input:**
```
[Mô tả input hoặc paste nội dung mẫu ngắn]
```

**Output mong đợi:**
```
[Mô tả output hoặc paste kết quả mẫu ngắn]
```

### Ví dụ 2 — [Trường hợp phức tạp / edge case]

**Input:**
```
[Mô tả input]
```

**Lưu ý xử lý:** [Giải thích tại sao trường hợp này khác và cách xử lý]

---

## 7. Tham Chiếu & Tài Nguyên

<!-- Chỉ điền nếu có file references/ hoặc scripts/ đi kèm -->

| Tài nguyên              | Đường dẫn                         | Khi nào đọc                        |
|-------------------------|-----------------------------------|------------------------------------|
| Hướng dẫn chi tiết A   | `references/huong-dan-A.md`       | Khi gặp [tình huống phức tạp]      |
| Script xử lý B          | `scripts/xu-ly-B.py`              | Luôn chạy ở bước 3                 |
| Template file C         | `assets/template-C.xlsx`          | Dùng làm file gốc khi tạo output   |

---

## 8. Ghi Chú Thêm

<!-- Tuỳ chọn: thêm context về nghiệp vụ, giả định, giới hạn -->

- **Phạm vi áp dụng:** [Mô tả giới hạn — ví dụ: "Chỉ áp dụng cho báo cáo nội bộ, không dùng cho công bố bên ngoài"]
- **Phiên bản:** [Ngày tạo hoặc version — ví dụ: "v1.0 — 2025-05"]
- **Tác giả / Đơn vị:** [Nếu cần ghi nhận]
- **Phụ thuộc:** [Tool, API, hoặc điều kiện đặc biệt cần có]
