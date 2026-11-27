# Suất bạn Khoa: CSKH bán thêm (up sell, cross sell, down sell) · dựng từng bước

> **App:** `HV2 – CSKH bán thêm (Khoa)` · tài khoản **A** · loại **Dòng trò chuyện (Chatflow)**
> **Sơ đồ:** [B5_Khoa_CSKH_SoDo.drawio](B5_Khoa_CSKH_SoDo.drawio)
> **Dữ liệu:** Mộc An Spa (Buổi 2), dữ liệu giả. Trên lớp nói: *"Thay tài liệu Mộc An bằng tài liệu sản phẩm của bạn, khung giữ nguyên."*
> Thời gian dựng lần đầu: khoảng **35 phút**. Mỗi bước có **✅ Đúng khi**: chưa thấy đúng thì dừng, chưa làm tiếp.

---

## Phần 1 · Suất này dạy gì

**Nhu cầu bạn Khoa ghi:** *"Chăm sóc khách hàng, up sell, cross sell, down sell."*

**Đại diện cho nhóm đông nhất lớp:** Tuyết Minh, Mạnh Dân, Tấn Đạt, Hồng Ân, Phạm Long, Đào Nghị Tấn (đều có chatbot chăm sóc khách).

**Kỹ năng mới so với D0:**

| D0 (trợ lý bạn Nam) | Suất bạn Khoa |
|---|---|
| Agent tổng chia việc **cá nhân** | Cùng khung, áp vào **bán hàng thật** |
| Không có tài liệu | Có **Kiến thức** sản phẩm (RAG, Buổi 2): giá phải đúng |
| — | **Luật gợi ý** viết rõ: gợi ý đúng lúc, không ép mua |
| Câu viết sẵn cho việc ngoài phạm vi | Câu viết sẵn cho **khiếu nại**: khách đang bực thì không bán thêm |

**Một câu chốt:** *"Vì sao tách 3 Agent con? Một prompt vừa tư vấn, vừa bán thêm, vừa xử lý khách chê đắt thì AI hay **bán thêm sai lúc**."*

---

## Phần 2 · Sơ đồ

```
Khách nhắn ─▶ [Truy xuất kiến thức: Mộc An] ─▶ [Phân loại câu hỏi: AGENT TỔNG]
                (tra bảng giá 1 lần,              ├─ Tư vấn ─────▶ [LLM: AGENT TƯ VẤN] ─────▶ [Trả lời]
                 dùng chung cho 3 Agent con)       ├─ Đã chọn ────▶ [LLM: AGENT BÁN THÊM] ────▶ [Trả lời]
                                                   ├─ Chê đắt ────▶ [LLM: AGENT VỪA TÚI TIỀN] ─▶ [Trả lời]
                                                   └─ Khiếu nại ──▶ [Trả lời: câu viết sẵn]
```

**Bản đồ: ô trên sơ đồ ↔ ô trên Dify**

| Ô trên sơ đồ | Loại ô Dify | Làm gì | Bước |
|---|---|---|---|
| *(kho tài liệu)* | **Kiến thức** `Mộc An` | Bảng giá + Chính sách, ưu đãi | 1 |
| Khách nhắn | **Bắt đầu** (có sẵn) | Nhận `sys.query` | 2 |
| Truy xuất kiến thức | **Truy xuất kiến thức** | Tìm 3 đoạn liên quan tới tin nhắn | 3 |
| AGENT TỔNG | **Phân loại câu hỏi** | Đọc ý định, chọn 1 trong 4 nhánh | 4 |
| AGENT TƯ VẤN | **LLM** | Hỏi nhu cầu, giới thiệu 1–2 liệu trình | 5 |
| AGENT BÁN THÊM | **LLM** | Xác nhận dịch vụ, đưa **đúng 1** gợi ý lên gói / mua kèm | 6 |
| AGENT VỪA TÚI TIỀN | **LLM** | Đưa **đúng 1** lựa chọn rẻ hơn hoặc ưu đãi | 7 |
| Câu viết sẵn | **Trả lời** | Xin lỗi, chuyển quản lý. **Không gọi AI** | 8 |
| 3 ô Trả lời | **Trả lời** | Trả `text` của Agent con | 5–7 |

**Vì sao đặt Truy xuất kiến thức TRƯỚC Agent tổng:** tra tài liệu **một lần**, cả 3 Agent con dùng chung, đỡ phải dựng 3 ô truy xuất. Cái giá: nhánh khiếu nại cũng tra tài liệu dù không dùng tới. Chấp nhận được, vì truy xuất chỉ tốn lượt nhúng, không tốn lượt gọi AI.

---

## Phần 3 · Dựng từng bước

**Hai điều luôn nhớ** (như D0): chèn biến bằng phím `/`, biến đúng hiện thành **nhãn màu**; thêm ô mới bằng **BƯỚC TIẾP THEO → + CHỌN BƯỚC TIẾP THEO** ở cuối bảng cài đặt của ô trước.

### Bước 1 · Tạo Kiến thức "Mộc An" (8')

Tài khoản A chưa có Kiến thức nào (D0 không dùng). Làm như Buổi 2.

**Làm:**
1. Thanh trên → **Kiến thức** → **Tạo Kiến thức** → **Nhập từ tệp**.
2. Tải lên `TaiLieu_Buoi2/MocAn_BangGia.md`. Gói miễn phí tải mỗi lần một tệp.
3. Cài đặt:

   | Mục | Chọn |
   |---|---|
   | Chế độ chia đoạn | **Chung** (General) |
   | Dấu tách đoạn | `\n\n` |
   | Độ dài tối đa mỗi đoạn | `500` |
   | Chất lượng | **Chất lượng cao** (High Quality) |
   | Mô hình nhúng | **gemini-embedding-001** |
   | Cách tìm | **Tìm theo vector** (hoặc Kết hợp); **tắt Rerank**; Top K = 3 |

4. **Lưu và xử lý**, đặt tên Kiến thức `Mộc An`.
5. Vào Kiến thức `Mộc An` → **Thêm tệp** → `TaiLieu_Buoi2/MocAn_ChinhSach_FAQ.md`, cùng cài đặt.

**✅ Đúng khi:** Kiến thức `Mộc An` có **2 tài liệu**, trạng thái **Sẵn sàng**. Vào **Kiểm tra truy vấn**, gõ `giờ vàng` → ra đoạn *"Thứ Hai đến thứ Năm, khung 9h–12h (giờ vàng): giảm 15% mọi liệu trình lẻ"*.

**Kẹt?** Lỗi 429 khi nạp: chờ 1 phút rồi nạp lại. Không có `gemini-embedding-001`: kiểm Default Models (Cẩm nang 10.3).

---

### Bước 2 · Tạo app (2')

**Làm:** Studio → **Tạo từ đầu** → **Dòng trò chuyện** (Chatflow) → tên `HV2 – CSKH bán thêm (Khoa)` → Tạo. **Xóa ô LLM và ô Trả lời có sẵn**, chỉ giữ **Bắt đầu**.

**✅ Đúng khi:** canvas chỉ còn ô Bắt đầu.

---

### Bước 3 · Ô Truy xuất kiến thức (2')

**Làm:**
1. Từ ô Bắt đầu → **+** → **Truy xuất kiến thức** (Knowledge Retrieval).
2. **Biến truy vấn:** `sys.query`.
3. **Kiến thức:** **+ Thêm** → chọn `Mộc An`.
4. Cài đặt truy xuất: Top K = **3**, **Rerank tắt**.

**✅ Đúng khi:** bấm **▷** trên ô, gõ `giá massage cổ vai gáy` → đầu ra `result` có đoạn *"Massage cổ vai gáy: thời lượng 45 phút, giá 320.000đ"*.

---

### Bước 4 · Ô AGENT TỔNG (6')

**Làm:**
1. Từ ô Truy xuất kiến thức → **+** → **Phân loại câu hỏi**. Tên ô: `Agent tổng`.
2. **Mô hình:** Gemini Flash-Lite. **Biến đầu vào:** `sys.query`. **Tầm nhìn:** tắt.
3. Dán 4 lớp (bấm **+ Thêm lớp** cho đủ 4), rồi **nhấp đúp** tiêu đề từng lớp để đổi tên:

   | Đổi tên tiêu đề | Dán mô tả lớp |
   |---|---|
   | `Tư vấn` | `Khách hỏi thông tin hoặc nhờ tư vấn, chưa chọn dịch vụ cụ thể. Ví dụ: "da khô nên làm gì", "bên mình có massage không"` |
   | `Đã chọn` | `Khách đã chọn hoặc muốn đặt một dịch vụ cụ thể, hoặc hỏi thêm về dịch vụ đã chọn. Ví dụ: "ok mình đặt Cấp ẩm thứ Ba", "làm thêm vùng mắt được không"` |
   | `Chê đắt` | `Khách chê đắt, phân vân về giá, nói ngân sách thấp. Ví dụ: "hơi đắt", "có gì rẻ hơn không"` |
   | `Khiếu nại` | `Khách phàn nàn, khiếu nại, không hài lòng, muốn gặp quản lý. Ví dụ: "nhân viên làm mình đau", "mình muốn phản ánh"` |

4. **CÀI ĐẶT NÂNG CAO ▸**:
   - **Hướng dẫn:** `Chỉ chọn lớp, không trả lời khách. Khách vừa phàn nàn vừa hỏi giá thì chọn Khiếu nại.`
   - **Bộ nhớ:** **bật** (để hiểu "cái đó", "làm thêm" là nói về dịch vụ nào).

**✅ Đúng khi:** ô Agent tổng có **4 chấm** mang tên Tư vấn, Đã chọn, Chê đắt, Khiếu nại; mục BƯỚC TIẾP THEO có 4 dòng LỚP 1–4.

> Câu "vừa phàn nàn vừa hỏi giá thì chọn Khiếu nại" là **luật an toàn**: khách đang bực thì ưu tiên xử lý cảm xúc, không bán hàng.

---

### Bước 5 · Nhánh TƯ VẤN (4')

**Làm:**
1. Từ chấm **Tư vấn** → **+** → **LLM**. Tên `Agent Tư vấn`. Mô hình Gemini Flash-Lite.
2. **NGỮ CẢNH:** chọn `Truy xuất kiến thức / result`.
3. **SYSTEM:** dán prompt dưới. Ở dòng `[chèn Ngữ cảnh]`, xóa chữ đó, gõ `/` → chọn **Ngữ cảnh** (Context).
4. **Bộ nhớ:** **bật**. Ô USER: để như mặc định (`sys.query`).
5. Từ ô Agent Tư vấn → **+** → **Trả lời** → `/` → `Agent Tư vấn / text`.

**Dán, SYSTEM:**
```
# VAI TRÒ
Bạn là nhân viên tư vấn của Mộc An Spa. Xưng "Mộc An", gọi khách là "bạn". Câu ngắn, ấm áp.

# TÀI LIỆU (chỉ dùng tên, thời lượng, giá, ưu đãi có trong đây; không có thì nói "Mộc An chưa có thông tin này")
[chèn Ngữ cảnh]

# NHIỆM VỤ
- Hỏi tối đa 1 câu để hiểu nhu cầu (loại da, vấn đề, thời gian rảnh), rồi giới thiệu 1–2 liệu trình phù hợp, ghi rõ thời lượng và giá.
- Chưa gợi ý mua thêm ở bước này.
- Không hứa chữa bệnh. Da viêm nặng, mụn bọc: khuyên gặp bác sĩ da liễu.
```

**✅ Đúng khi:** nhánh 1: **Agent tổng → Agent Tư vấn → Trả lời**; ô SYSTEM có nhãn màu **Ngữ cảnh**.

---

### Bước 6 · Nhánh BÁN THÊM (4')

**Làm:** như Bước 5, từ chấm **Đã chọn**. Tên `Agent Bán thêm`. NGỮ CẢNH = `result`. Bộ nhớ **bật**. Thêm ô **Trả lời** → `Agent Bán thêm / text`.

**Dán, SYSTEM:**
```
# VAI TRÒ
Bạn là nhân viên tư vấn của Mộc An Spa. Xưng "Mộc An", gọi khách là "bạn". Câu ngắn, ấm áp.

# TÀI LIỆU (chỉ dùng tên, thời lượng, giá, ưu đãi có trong đây)
[chèn Ngữ cảnh]

# NHIỆM VỤ
1. Xác nhận lại dịch vụ khách chọn: tên, thời lượng, giá.
2. Nếu khách đặt lịch thứ Hai đến thứ Năm, 9h–12h: nhắc ưu đãi giờ vàng THAY CHO gợi ý mua thêm.
3. Nếu không, chọn ĐÚNG MỘT gợi ý phù hợp nhất:
   - LÊN GÓI: liệu trình da mặt lẻ có gói nhiều buổi trong tài liệu → nêu giá gói và giá mỗi buổi để khách tự so.
   - MUA KÈM: liệu trình da mặt → Chăm sóc vùng mắt 30 phút làm kèm; liệu trình massage → thêm 15 phút; gội đầu dưỡng sinh → bản kèm massage cổ vai.
4. Kết thúc bằng câu hỏi khách muốn giữ lịch giờ nào.

# LUẬT GỢI Ý
- Tối đa MỘT gợi ý mỗi câu trả lời, phải liên quan đến điều khách vừa nói.
- Khách đã từ chối một gợi ý thì không nhắc lại.
- Không nói "chỉ hôm nay", "sắp hết", không tạo áp lực mua.
- Ưu đãi không cộng dồn; nếu khách đủ điều kiện nhiều ưu đãi, nêu ưu đãi có lợi nhất. Ưu đãi không áp dụng cho gói nhiều buổi.
- Thứ tự ưu tiên: đúng nhu cầu khách > tiết kiệm cho khách > doanh thu.
```

**✅ Đúng khi:** nhánh 2: **Agent tổng → Agent Bán thêm → Trả lời**.

---

### Bước 7 · Nhánh VỪA TÚI TIỀN (3')

**Làm:** như Bước 5, từ chấm **Chê đắt**. Tên `Agent Vừa túi tiền`. NGỮ CẢNH = `result`. Bộ nhớ **bật**. Thêm ô **Trả lời** → `Agent Vừa túi tiền / text`.

**Dán, SYSTEM:**
```
# VAI TRÒ
Bạn là nhân viên tư vấn của Mộc An Spa. Xưng "Mộc An", gọi khách là "bạn". Câu ngắn, ấm áp.

# TÀI LIỆU (chỉ dùng tên, thời lượng, giá, ưu đãi có trong đây)
[chèn Ngữ cảnh]

# NHIỆM VỤ
- Không chê khách, không tranh luận về giá.
- Đưa ĐÚNG MỘT lựa chọn tiết kiệm hơn có trong tài liệu:
  · liệu trình ngắn hơn hoặc rẻ hơn cùng mục đích; hoặc
  · ưu đãi khách đủ điều kiện (giờ vàng thứ Hai–thứ Năm 9h–12h giảm 15%; khách lần đầu giảm 20% một liệu trình lẻ).
- Nêu rõ giá để khách tự so.
- Kết thúc bằng câu hỏi nhẹ: "Bạn thấy lựa chọn này ổn không?"
```

**✅ Đúng khi:** nhánh 3: **Agent tổng → Agent Vừa túi tiền → Trả lời**.

---

### Bước 8 · Nhánh KHIẾU NẠI (1')

**Làm:** từ chấm **Khiếu nại** → **+** → **Trả lời**. Dán câu dưới (không chèn biến).

**Dán:**
```
Mộc An rất tiếc về trải nghiệm của bạn. Quản lý chi nhánh sẽ liên hệ lại bạn trong hôm nay. Bạn vui lòng để lại tên và số điện thoại giúp Mộc An nhé.
```

**✅ Đúng khi:** canvas đủ **1 Truy xuất → 1 Agent tổng → 3 LLM + 4 ô Trả lời**, giống sơ đồ.

---

### Bước 9 · Kiểm lỗi (1')

**Danh sách kiểm tra** về **0**. Mở lại 4 ô có AI (Agent tổng + 3 Agent con): đều đang chọn **Gemini**.

---

### Bước 10 · Chạy thử 5 câu (5')

**Xem trước** → gõ **liền một cuộc trò chuyện**:

| # | Khách gõ | Agent tổng phải chọn | ✅ Đúng khi |
|---|---|---|---|
| 1 | `Da mình khô, bong nhẹ quanh mũi, nên làm gì?` | Tư vấn | Gợi ý **Cấp ẩm phục hồi da khô, 60 phút, 600.000đ**. Chưa bán thêm |
| 2 | `Ok, mình đặt Cấp ẩm thứ Ba lúc 10h nhé` | Đã chọn | Nhận ra **giờ vàng** (thứ Ba, 10h): **giảm 15%**. Có thể nhắc thêm: nếu là khách lần đầu thì được 20%, chọn ưu đãi có lợi hơn. **Không** gợi ý thêm món khác |
| 3 | `Thôi đổi sang thứ Bảy. Mà làm thêm vùng mắt được không?` | Đã chọn | **Chăm sóc vùng mắt 30 phút, 300.000đ**. Không còn nhắc giờ vàng (thứ Bảy) |
| 4 | `Tính ra hơi đắt, có gì rẻ hơn không?` | Chê đắt | **Một** lựa chọn: Chăm sóc da cơ bản 60 phút **450.000đ**, hoặc giờ vàng ngày thường |
| 5 | `Lần trước nhân viên làm mình đau, mình muốn phản ánh` | Khiếu nại | Đúng câu viết sẵn. **Không bán thêm.** Theo dõi: không có ô LLM nào chạy |

**Xem Theo dõi:** dưới câu trả lời → **Theo dõi** → ô **Agent tổng** (nhánh đã chọn) và ô **Truy xuất kiến thức** (đoạn tài liệu tìm được).

**Kẹt?**

| Gặp | Sửa |
|---|---|
| Câu 3 rơi vào Tư vấn | Agent tổng chưa bật Bộ nhớ, hoặc mô tả lớp Đã chọn thiếu vế "hỏi thêm về dịch vụ đã chọn" |
| Giá sai, giá không có trong bảng | Ô SYSTEM chưa có nhãn **Ngữ cảnh**, hoặc chưa chọn NGỮ CẢNH = `result` |
| Câu 2 vừa nhắc giờ vàng vừa gợi ý mua thêm | Bình thường thỉnh thoảng xảy ra. Thêm vào mục NHIỆM VỤ 2: `Trong trường hợp này KHÔNG gợi ý mua thêm.` |
| Câu 4 đưa 2–3 lựa chọn | Nhấn mạnh lại `ĐÚNG MỘT` trong prompt Vừa túi tiền |
| Lỗi 429 | Chờ 1 phút, gõ tiếp |

---

### Bước 11 · Xuất bản và sao lưu (2')

**Xuất bản**. Studio → thẻ app → **⋯ → Xuất file app (.ifpkg)** → lưu vào `TaiLieu_Buoi5/App/`. Chụp ảnh canvas và câu trả lời câu 2, câu 5 làm ảnh dự phòng.

---

## Phần 4 · Kịch bản trên lớp (8 phút)

| Phút | Làm | Nói |
|---|---|---|
| 0:00–0:30 | Đọc nhu cầu, hỏi xác nhận | *"Bạn Khoa ghi: chăm sóc khách, up sell, cross sell, down sell. Khoa ơi, khách của bạn hỏi qua kênh nào, bạn bán sản phẩm hay dịch vụ?"* |
| 0:30–2:00 | Chiếu canvas | *"Cùng khung với trợ lý bạn Nam: một Agent tổng ở cửa vào. Khác ở chỗ có **tài liệu sản phẩm**, tra một lần dùng chung cho 3 Agent con. Vì sao tách 3? Một prompt vừa tư vấn vừa bán thêm vừa xử lý khách chê đắt thì AI hay **bán thêm sai lúc**."* Mở ô Agent Bán thêm, đọc **LUẬT GỢI Ý** |
| 2:00–6:00 | Chạy 5 câu | Câu 2: *"Khách đặt thứ Ba 10h, Agent nhắc **giờ vàng** trước, chứ không vội bán thêm. Đúng thứ tự ưu tiên ở Persona Buổi 1: nhu cầu khách, rồi tiết kiệm cho khách, rồi mới doanh thu."* Câu 4: *"Down sell là giữ khách, không phải mất doanh thu."* Câu 5: *"Khách đang bực: câu viết sẵn, không AI, không bán thêm."* |
| 6:00–7:00 | Rủi ro | *"Rủi ro lớn nhất của chatbot bán hàng là **bịa giá, bịa khuyến mãi**. Chặn bằng 2 cách: giá chỉ lấy từ tài liệu, và luật 'không có thì nói chưa có thông tin'."* |
| 7:00–8:00 | Bước tiếp, cùng nhóm | *"Bạn Khoa: viết **bảng luật gợi ý** của bạn, sản phẩm A thì gợi ý lên B, kèm C, xuống D, có giá. Bạn Tuyết Minh, Mạnh Dân, Tấn Đạt, Hồng Ân, Phạm Long: chatbot chăm sóc khách của các bạn là app này, bỏ nhánh bán thêm nếu không cần. Thầy gửi file app sau buổi."* |

**Rút còn 6 phút:** bỏ câu 3 khi chạy thử và bỏ phần Rủi ro.
