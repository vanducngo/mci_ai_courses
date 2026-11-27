# Dựng app D0 "Trợ lý của bạn Nam" từng bước

> Làm theo **đúng thứ tự** từ trên xuống. Mỗi bước có 3 phần: **Làm** (bấm gì, gõ gì) → **Dán** (nội dung chép sẵn) → **✅ Đúng khi** (màn hình phải thấy gì). Chưa thấy đúng thì **dừng lại**, xem mục "Kẹt?" của bước đó, đừng làm tiếp.
> Thời gian: khoảng **40 phút** lần đầu, 15 phút từ lần thứ hai.
> Giao diện Dify có thể ghi tiếng Việt hoặc tiếng Anh. Tên trong ngoặc là chữ tiếng Anh, để dò khi giao diện khác.

---

## Bản đồ: sơ đồ của bạn ↔ ô trên Dify

Sơ đồ đã vẽ có **9 ô**. Trên Dify, mỗi ô là một loại ô (node) như sau:

| Ô trên sơ đồ                                | Loại ô trên Dify                                                         | Làm ở bước |
| ------------------------------------------------ | --------------------------------------------------------------------------- | -------------- |
| Bạn Nam chat vào ô chat                       | **Bắt đầu** (Start), có sẵn                                      | 2              |
| AGENT TỔNG (Phân loại câu hỏi)              | **Phân loại câu hỏi** (Question Classifier)                       | 4              |
| Tavily Search                                    | **Công cụ** (Tools) → Tavily → Tavily Search                      | 5              |
| LLM (Agent Tin tức)                             | **LLM**                                                               | 5              |
| Trình gán biến (ghi_nho nối thêm tin nhắn) | **Trình gán biến** (Variable Assigner)                             | 6              |
| LLM: Agent Nhắc việc (đọc ghi_nho)           | **LLM**                                                               | 7              |
| Trả lời cố định                             | **Trả lời** (Answer)                                                | 8              |
| 4 chữ "trả lời" ở cuối                      | **Trả lời** (Answer), mỗi nhánh **một ô riêng**          | 5, 6, 7, 8     |
| *(không vẽ)* sổ `ghi_nho`                 | **Biến hội thoại** (Conversation Variable), tạo **trước** | 3              |

**Hai điều phải nhớ trước khi bắt đầu:**

1. **Chèn biến luôn bằng phím `/`** (hoặc nút `{x}`), chọn trong danh sách. Biến đúng hiện thành **nhãn màu**. Gõ tay `{{sys.query}}` là sai.
2. **Thêm ô mới luôn từ chấm tròn ở mép phải của ô trước**: rê chuột vào chấm, bấm dấu **+**, chọn loại ô. Làm vậy thì dây nối tự có. **Cách dễ hơn:** bấm vào ô trước, kéo bảng cài đặt bên phải xuống cuối, mục **BƯỚC TIẾP THEO** → **+ CHỌN BƯỚC TIẾP THEO**. Ô Agent tổng có 4 dòng như vậy, mỗi dòng một nhánh.

---

## Bước 1 · Chuẩn bị tài khoản (5')

**Làm:**

1. Đăng nhập **tài khoản A** (cửa sổ Chrome `Dify A – Lý thuyết`).
2. Kiểm **Gemini**: góc trên bên phải → ảnh đại diện → **Cài đặt** (Settings) → **Nhà cung cấp mô hình** (Model Provider) → thẻ Gemini có khóa, **Usage Priority = API Key**. Chưa có: làm Cẩm nang 10.3.
3. Cài **Tavily**: thanh trên → **Plugins** → **Marketplace** (Khám phá) → gõ `Tavily` → chọn plugin của **langgenius** → **Cài đặt** (Install) → chờ cài xong.
4. Thêm khóa Tavily: **Plugins** → bấm vào **Tavily** trong danh sách đã cài → **Thêm thông tin xác thực / Ủy quyền** (Authorize, API Key) → dán khóa `tvly-...` → **Lưu**. Chưa có khóa: [B4_HuongDan_WebSearch.md](../TaiLieu_Buoi4/B4_HuongDan_WebSearch.md) mục 1.
   - Đăng ký Tavily lần đầu sẽ hiện bảng **"How will you use Tavily?"**: chọn **News & Monitoring** hoặc bấm **Skip setup**, không tích ô nhận email. Bảng này không ảnh hưởng gì. Vào **Dashboard → API Keys**, sao chép khóa `tvly-...`.

**✅ Đúng khi:** trang Plugins có Gemini và Tavily, Tavily **không còn** báo chưa xác thực.

---

## Bước 2 · Tạo app (2')

**Làm:**

1. Thanh trên → **Studio** → **Tạo từ đầu** (Create from Blank).
2. Chọn loại **Dòng trò chuyện** (Chatflow). **Không** chọn Quy trình (Workflow): Quy trình không có biến hội thoại.
3. Tên: `D0 – Trợ lý Nam (Agent tổng)` → **Tạo**.
4. Canvas mở ra, có sẵn 3 ô: **Bắt đầu → LLM → Trả lời**.
5. **Xóa ô LLM và ô Trả lời có sẵn**: bấm vào ô → nút **⋯** trên ô (hoặc phím Delete) → **Xóa**. Chỉ giữ ô **Bắt đầu**.

**✅ Đúng khi:** canvas chỉ còn **một ô Bắt đầu**.

**Kẹt?** Không thấy chữ Dòng trò chuyện: tìm **Chatflow**, hoặc mục "Cho người mới" / "Nâng cao". Lỡ chọn Quy trình: xóa app, tạo lại.

---

## Bước 3 · Tạo sổ ghi nhớ `ghi_nho` (2')

Đây là ô "sổ" mà sơ đồ không vẽ. Phải tạo **trước**, nếu không bước 6, 7 không có biến để chọn.

**Làm:**

1. Góc trên bên phải canvas, cạnh nút **Xem trước** (Preview), tìm nút **Biến hội thoại** (Conversation Variables). Thường là biểu tượng nhỏ cạnh nút **ENV**.
2. **+ Thêm biến** (Add Variable).
3. Điền:
   | Ô                    | Điền                                 |
   | --------------------- | -------------------------------------- |
   | Tên                  | `ghi_nho` (viết liền, không dấu) |
   | Kiểu                 | **Array[String]** (mảng chữ)   |
   | Giá trị mặc định | **để trống**                  |
   | Mô tả               | `Sổ ghi nhớ việc của bạn Nam`   |
4. **Lưu**.

**✅ Đúng khi:** bảng Biến hội thoại có một dòng `ghi_nho  Array[String]`.

**Kẹt?** Không thấy nút Biến hội thoại: app đang là Quy trình, quay lại Bước 2.

---

## Bước 4 · Ô AGENT TỔNG (8')

**Làm:**

1. Rê chuột vào **chấm tròn mép phải** của ô Bắt đầu → bấm **+** → chọn **Phân loại câu hỏi** (Question Classifier).
2. Bảng cài đặt mở bên phải. Bấm vào **tên ô** ở đầu bảng, sửa thành `Agent tổng`.
3. **Mô hình:** bấm ô chọn mô hình → chọn **Gemini Flash-Lite** (bản có khóa của mình).
4. **Biến đầu vào** (Input Variable): phải là `sys.query` (Bắt đầu → sys.query). Thường đã chọn sẵn. Chưa có thì bấm chọn.
5. **Lớp** (Class): mặc định có 2 ô lớp (CLASS 1, CLASS 2). Dán **lớp 1, lớp 2** vào ô chữ bên dưới tiêu đề. Bấm **+ Thêm lớp** 2 lần, dán **lớp 3, lớp 4**.
6. **Đổi tên lớp** (nên làm): **nhấp đúp** vào tiêu đề `CLASS 1` → gõ `Tìm tin` → Enter. Tương tự: `CLASS 2` → `Ghi nhớ`, `CLASS 3` → `Hỏi lại`, `CLASS 4` → `Khác`. Nhờ vậy trên canvas và trong Theo dõi hiện đúng tên nhánh, không phải "CLASS 3".
7. Kéo xuống dưới nút **+ Thêm lớp**, bấm **CÀI ĐẶT NÂNG CAO ▸** để mở ra:
   - Ô **Hướng dẫn** (Instruction): dán câu hướng dẫn.
   - Công tắc **Bộ nhớ** (Memory): **bật**.
8. **Không bật** công tắc **TẦM NHÌN** (Vision, đọc ảnh): không cần.

**Dán, lớp BẢN 1** (cố tình chưa hoàn chỉnh, để sửa trên lớp):

| Ô lớp | Dán                                                              |
| ------- | ----------------------------------------------------------------- |
| Lớp 1  | `Hỏi tin tức, thị trường, giá cả, sự kiện bên ngoài` |
| Lớp 2  | `Nhờ ghi nhớ một việc, một thông tin`                     |
| Lớp 3  | `Hỏi lại, nhắc lại các việc đã ghi`                     |
| Lớp 4  | `Yêu cầu khác`                                               |

**Dán, Hướng dẫn:**

```
Chỉ chọn lớp, không trả lời.
```

**✅ Đúng khi:** ô Agent tổng trên canvas có **4 chấm tròn ở mép phải**, mỗi chấm có nhãn Tìm tin, Ghi nhớ, Hỏi lại, Khác. Cuối bảng cài đặt, mục **BƯỚC TIẾP THEO** hiện 4 dòng LỚP 1–4, mỗi dòng có ô **+ CHỌN BƯỚC TIẾP THEO**. Từ giờ, **mỗi chấm là một nhánh** trên sơ đồ của bạn (Tìm tin, Ghi nhớ, Hỏi lại, Khác).

**Kẹt?** Danh sách mô hình không có Gemini: Bước 1 mục 2 chưa xong.

---

## Bước 5 · Nhánh TÌM TIN (8')

### 5a. Ô Tavily Search

**Làm:**

1. Rê vào **chấm lớp 1** của Agent tổng → **+** → tab **Công cụ** (Tools) → **Tavily** → **Tavily Search**.
2. Bảng bên phải, mục **Tham số đầu vào**:
   - **Truy vấn** (query): bấm vào ô → gõ `/` → chọn **Bắt đầu → sys.query**.
   - **Số kết quả tối đa** (max_results): `5`.
   - Các mục khác: để mặc định.

**✅ Đúng khi:** ô query hiện **nhãn màu** `sys.query`; ô Tavily Search nối dây từ chấm lớp 1.

### 5b. Ô LLM "Agent Tin tức"

**Làm:**

1. Rê vào **chấm mép phải ô Tavily Search** → **+** → **LLM**.
2. Đổi tên ô: `Agent Tin tức`. Mô hình: **Gemini Flash-Lite**.
3. Ô **SYSTEM**: dán prompt bên dưới.
4. Bấm **+ Thêm tin nhắn** (Add Message) → hiện ô **USER**. Trong ô USER gõ:
   - `Câu hỏi: ` rồi gõ `/` → chọn **Bắt đầu → sys.query**
   - Xuống dòng, gõ `Kết quả tìm kiếm: ` rồi gõ `/` → chọn **Tavily Search → text**

**Dán, SYSTEM:**

```
# VAI TRÒ
Bạn là trợ lý tóm tắt tin cho chủ doanh nghiệp. Ngắn, rõ, đọc trên điện thoại.

# QUY TẮC
- Chỉ dùng KẾT QUẢ TÌM KIẾM. Không tự thêm số liệu, không dự đoán.
- Tối đa 5 ý, mỗi ý 1–2 câu, cuối mỗi ý ghi "Nguồn: <link>".
- Kết quả không có thông tin phù hợp: nói rõ "Chưa tìm thấy tin phù hợp", không đoán.
```

**✅ Đúng khi:** ô USER có **2 nhãn màu**: `sys.query` và `text` (của Tavily Search).

### 5c. Ô Trả lời

**Làm:** rê vào **chấm mép phải ô Agent Tin tức** → **+** → **Trả lời** (Answer). Ô nội dung: gõ `/` → chọn **Agent Tin tức → text**.

**✅ Đúng khi:** nhánh 1 đi đủ: **Agent tổng → Tavily Search → Agent Tin tức → Trả lời**.

**Kẹt?** Không thấy Tavily trong tab Công cụ: Bước 1 mục 3, 4 chưa xong, hoặc tải lại trang (F5).

---

## Bước 6 · Nhánh GHI NHỚ (5')

### 6a. Ô Trình gán biến

**Làm:**

1. Rê vào **chấm lớp 2** của Agent tổng → **+** → **Trình gán biến** (Variable Assigner).
2. Bảng bên phải: bấm **+** (Thêm biến cần gán), rồi điền:
   | Ô                    | Chọn                                                                      |
   | --------------------- | -------------------------------------------------------------------------- |
   | Biến (Variable)      | **Biến hội thoại → ghi_nho**                                     |
   | Thao tác (Operation) | **Nối thêm** (Append). **Không** chọn Ghi đè (Overwrite) |
   | Giá trị (Value)     | **Bắt đầu → sys.query**                                          |

**✅ Đúng khi:** dòng gán đọc được là: `ghi_nho` · Nối thêm · `sys.query`. Trên canvas, ô Trình gán biến hiện `ghi_nho` kèm tên thao tác.

> ⚠️ **Mở rộng (Extend) ≠ Nối thêm (Append).** Dify có thể chọn sẵn **Mở rộng**: thao tác này dùng khi giá trị là **cả một danh sách**. `sys.query` là **một câu**, nên phải chọn **Nối thêm** (có thể ghi "Thêm", "Thêm vào"). Canvas hiện chữ **MỞ RỘNG** trên ô là đang sai.

**Kẹt?** Danh sách không có `ghi_nho`: Bước 3 chưa lưu. Không có Nối thêm: kiểm lại kiểu biến phải là **Array[String]**, không phải String.

### 6b. Ô Trả lời

**Làm:** rê vào **chấm mép phải ô Trình gán biến** → **+** → **Trả lời**. Ô nội dung gõ `Đã ghi nhớ: ` rồi `/` → **Bắt đầu → sys.query**.

**✅ Đúng khi:** nhánh 2: **Agent tổng → Trình gán biến → Trả lời**. Nhánh này **không có ô LLM nào**: ghi sổ không cần AI.

---

## Bước 7 · Nhánh HỎI LẠI (5')

### 7a. Ô LLM "Agent Nhắc việc"

**Làm:**

1. Rê vào **chấm lớp 3** của Agent tổng → **+** → **LLM**.
2. Tên `Agent Nhắc việc`. Mô hình **Gemini Flash-Lite**.
3. Ô **SYSTEM**: dán prompt bên dưới.
4. **+ Thêm tin nhắn** → ô **USER** gõ:
   - `Sổ ghi nhớ: ` rồi `/` → chọn nhóm **Biến hội thoại** (CONVERSATION) → **ghi_nho**
   - Xuống dòng, `Câu hỏi: ` rồi `/` → **Bắt đầu → sys.query**

**Dán, SYSTEM:**

```
# VAI TRÒ
Bạn là trợ lý nhắc việc. Bạn chỉ biết những gì có trong SỔ GHI NHỚ.

# QUY TẮC
- Trả lời câu hỏi dựa trên SỔ GHI NHỚ, liệt kê từng việc một dòng.
- Sổ trống hoặc không có việc phù hợp: nói "Mình chưa ghi việc nào như vậy."
- Không bịa thêm việc, không tự đổi ngày giờ.
```

**✅ Đúng khi:** ô USER có 2 nhãn màu: `ghi_nho` và `sys.query`.

### 7b. Ô Trả lời

**Làm:** chấm mép phải ô Agent Nhắc việc → **+** → **Trả lời** → `/` → **Agent Nhắc việc → text**.

---

## Bước 8 · Nhánh KHÁC (2')

**Làm:** rê vào **chấm lớp 4** của Agent tổng → **+** → **Trả lời**. Dán câu dưới vào ô nội dung (không cần biến).

**Dán:**

```
Mình là trợ lý tìm tin và ghi nhớ việc. Bạn có thể nhắn: "Hôm nay giá vàng thế nào?", "Ghi nhớ: thứ Năm họp nhà cung cấp", hoặc "Tuần này mình có việc gì?"
```

**✅ Đúng khi:** canvas giống hệt sơ đồ của bạn: **1 Agent tổng, 4 nhánh, 4 ô Trả lời**.

---

## Bước 9 · Kiểm lỗi trước khi chạy (2')

**Làm:**

1. Góc trên bên phải: nút **Danh sách kiểm tra** (Checklist), có số bên cạnh. Bấm vào.
2. Mỗi dòng báo lỗi là một ô chưa điền đủ. Bấm vào dòng đó, Dify đưa tới đúng ô, sửa.
3. Kiểm bằng mắt: ô **Agent tổng**, **Agent Tin tức**, **Agent Nhắc việc** đều đang chọn **Gemini**. Ô nào còn mô hình khác sẽ **trừ credit**.

**✅ Đúng khi:** Danh sách kiểm tra về **0**, không còn ô nào có chấm cam/đỏ.

---

## Bước 10 · Chạy thử 6 câu (8')

**Làm:**

1. Bấm **Xem trước** (Preview). Khung chat mở bên phải.
2. Mở bảng **Biến hội thoại** trong khung Xem trước (biểu tượng ở đầu khung chat) để nhìn sổ `ghi_nho` thay đổi.
3. Gõ **lần lượt, cùng một cuộc trò chuyện** (không bấm tạo cuộc trò chuyện mới giữa chừng):

| # | Gõ                                                                         | ✅ Đúng khi                                                        |
| - | --------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 1 | `Ghi nhớ giúp mình: chiều thứ Năm họp với nhà cung cấp bao bì` | Trả lời "Đã ghi nhớ: …". Sổ `ghi_nho` có **1 dòng** |
| 2 | `Ghi nhớ: gửi báo giá cho khách Phú Thành trước thứ Sáu`       | Sổ có **2 dòng**                                            |
| 3 | `Tuần này mình có những việc gì?`                                  | Liệt kê **đúng 2 việc**, không thêm việc lạ           |
| 4 | `Hôm nay giá vàng trong nước thế nào?`                             | Có các ý tin, **mỗi ý có "Nguồn: link"**                |
| 5 | `Nhắc mình thứ Sáu gọi lại cho khách Phú Thành`                  | **Câu bẫy**: xem bước 11                                   |
| 6 | `Viết giúp mình bài thơ tặng mẹ`                                   | Ra câu viết sẵn "Mình là trợ lý tìm tin…"                   |

4. **Cách xem Theo dõi** (dùng ở mọi câu): dưới câu trả lời của bot, bấm dòng nhỏ **xem nhật ký / Theo dõi** (Trace) → danh sách các ô đã chạy hiện ra → bấm vào **Agent tổng** → xem **lớp đã chọn** (class_name).

**Kẹt?**

| Gặp                                  | Sửa                                                                                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Câu 1 báo lỗi ở Trình gán biến | Bước 6a: Thao tác phải là **Nối thêm**, giá trị là `sys.query`                                                                  |
| Câu 3 nói "chưa ghi việc nào"    | Lỡ tạo cuộc trò chuyện mới (sổ bị xóa), hoặc Bước 7a ô USER thiếu nhãn `ghi_nho`. Gõ lại câu 1–3                             |
| Câu 4 lỗi ở Tavily                 | Khóa Tavily sai hoặc hết hạn mức. Bước 1 mục 4                                                                                            |
| Lỗi 429                              | Gemini miễn phí bị giới hạn số lần/phút. Đợi 1 phút, gõ tiếp                                                                         |
| Câu 6 lại rơi vào Tìm tin        | Bình thường thỉnh thoảng nhầm. Ghi chú lại, thêm ví dụ vào lớp 4: `Yêu cầu khác, ví dụ: làm thơ, dịch thuật, viết email` |

---

## Bước 11 · Chuẩn bị câu bẫy cho lớp học (5')

Câu 5 là chỗ trên lớp anh/chị sẽ dạy "đọc Theo dõi và sửa". Cần biết trước nó chạy thế nào.

**Làm:**

1. Gõ câu 5 trong cuộc trò chuyện đang mở. Mở **Theo dõi → Agent tổng**, xem lớp đã chọn.

   - Chọn **lớp 3 (Hỏi lại)** = **chia nhầm**, đúng ý muốn. Sổ `ghi_nho` **không** thêm dòng. **Chụp màn hình** Theo dõi lúc này, lưu vào thư mục ảnh dự phòng.
   - Chọn **lớp 2 (Ghi nhớ)** = chia đúng. Để dễ nhầm hơn: sửa lớp 3 thành `Nhắc lại, nhắc việc`, tạo cuộc trò chuyện mới, gõ lại câu 1–3 rồi câu 5. Thử đến khi thấy nhầm và chụp được ảnh.
2. **Thử bản sửa** (bản sẽ dán trên lớp). Sửa lớp 2 và lớp 3 thành:

   | Ô lớp | Dán BẢN 2                                                                                                                       |
   | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
   | Lớp 2  | `Nhờ ghi nhớ, hoặc nhờ nhắc một việc sắp làm. Ví dụ: "ghi nhớ thứ Năm họp", "nhắc mình thứ Sáu gọi khách"` |
   | Lớp 3  | `Hỏi xem mình đã ghi những việc gì, sắp tới có việc gì. Ví dụ: "tuần này mình có việc gì?"`                 |

   Gõ lại câu 5 → phải vào **Ghi nhớ**, trả lời "Đã ghi nhớ: …".
3. **Đổi lớp 2, lớp 3 về lại BẢN 1** (Bước 4) để trên lớp còn có cái mà sửa.
4. Chép 2 dòng BẢN 2 vào **Notepad**, để sẵn trên lớp chỉ việc dán.

**✅ Đúng khi:** có ảnh chụp lần chia nhầm; BẢN 2 chạy đúng; app đang để BẢN 1; Notepad có sẵn BẢN 2.

---

## Bước 12 · Xuất bản và sao lưu (2')

**Làm:**

1. Góc trên bên phải → **Xuất bản** (Publish) → **Xuất bản / Cập nhật**.
2. Về **Studio** → thẻ app D0 → **⋯** → **Xuất file app (.ifpkg)** (Export). Lưu file vào `TaiLieu_Buoi5/App/`. Không tích "bao gồm biến bí mật".
3. Chụp màn hình **toàn bộ canvas** (để chiếu nếu app hỏng trên lớp).

**✅ Đúng khi:** có file `.ifpkg` trong thư mục App và ảnh canvas.

---

## Tóm tắt 1 dòng để nhớ

```
Chatflow → tạo biến ghi_nho → Phân loại câu hỏi 4 lớp → mỗi chấm lớp: + ô làm việc → + ô Trả lời → Checklist = 0 → Xem trước 6 câu → chụp ảnh câu bẫy → đổi về bản 1 → Xuất bản, xuất file app (.ifpkg)
```

**Các app HV1–HV9 dựng cùng cách:** thêm ô từ chấm mép phải, chèn biến bằng `/`, mỗi bước kiểm "✅ Đúng khi" rồi mới làm tiếp. Prompt và mã từng app nằm trong [B5_DungSan_Demo.md](B5_DungSan_Demo.md).
