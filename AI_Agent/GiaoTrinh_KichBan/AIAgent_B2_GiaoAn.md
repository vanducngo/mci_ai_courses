# Giáo án Buổi 2 — Kho tri thức cho Agent (RAG)

> **Khóa:** Xây dựng & Vận hành AI Agent — MCI Academy
> **Thời lượng:** 150 phút (00:00–02:30), có 10 phút giải lao
> **Slide dùng kèm:** `AIAgent_B2.pdf` (29 slide, "Quản lý tri thức & Kho tri thức")
> **Nền tảng:** [cloud.dify.ai](https://cloud.dify.ai/)
> **Tài liệu dùng chung:** thư mục [TaiLieu_Buoi2/](TaiLieu_Buoi2/), case **Mộc An Spa**. **Giảng viên và học viên dùng cùng một bộ tài liệu.** Từ Buổi 3, học viên mới làm trên sản phẩm của mình.
> **Người học:** đa số **không biết lập trình**. Buổi này **không có dòng code nào**; mọi thao tác là bấm, kéo, gõ chữ.

---

## 1. Mở đầu (00:00–00:05)

### Slide 1 — Tên buổi

**Trên slide:** "Quản lý tri thức & Kho tri thức (Knowledge Base) — Xây bộ não tri thức cho Agent với RAG".

> "Chào cả lớp. Buổi trước mỗi người đã có một chatbot có Persona. Hôm nay **cả lớp làm chung một case**, spa Mộc An, với **cùng một bộ tài liệu**, để ai cũng gặp cùng một lỗi và ta chữa một lần. Sau **Buổi 2** này, **Buổi 3** mỗi người bắt đầu làm sản phẩm của mình.
>
> Trước khi vào bài, buổi trước có hai câu hỏi rất hay mà tôi hứa trả lời."

---

## 2. Giải đáp 2 câu hỏi của học viên (00:05–00:20)

**Mục tiêu:** học viên thấy câu hỏi của mình được tôn trọng, biết **buổi nào** sẽ học, và hiểu vì sao **Kho tri thức phải học trước**.

### 2.1. Câu hỏi 1: "Có hướng dẫn học phần Quy trình thay vì chatbot không? Mục tiêu muốn làm Agent phục vụ công việc công ty, không phải làm một con chatbot." (8 phút)

**Bước 1 — Tách hai loại ứng dụng trên Dify.** Vẽ lên bảng:

```
DÒNG TRÒ CHUYỆN (chatbot)                  QUY TRÌNH
Người hỏi ⇄ Agent trả lời, nhiều lượt      Có việc → Agent làm một lèo → ra kết quả → xong
Có khung chat, nhớ cuộc trò chuyện         Không có khung chat
Ví dụ: tư vấn khách, hỏi đáp nội quy       Ví dụ: tóm tắt 50 CV, viết báo cáo tuần, phân loại email
```

> "Chatbot giống **nhân viên trực quầy**: ai hỏi gì trả lời nấy, nói chuyện qua lại.
> Quy trình giống **nhân viên làm hồ sơ**: sáng thứ Hai nhận 4 file số liệu, làm một lèo theo các bước, trưa nộp báo cáo. Không ai cần ngồi chat với nó.

**Bước 2 — Cho lớp thấy chính nhu cầu của mình.** Chiếu bảng tổng hợp từ phiếu khảo sát Buổi 1 (chi tiết từng người ở Phụ lục F):

| Nhóm việc                                           | Ví dụ lớp mình ghi                                                                                                      | Hợp với              | Số người |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ----------- |
| **A. Hỏi đáp, chăm sóc khách, tra cứu**  | Chăm sóc khách, bán thêm (upsell), chatbot nhân sự giải thích quyền lợi, wiki doanh nghiệp, tra cứu tài liệu | **Chatbot**      | ~10         |
| **B. Báo cáo, phân tích**                   | Báo cáo KPI, tồn kho, bán hàng, so sánh báo giá, phân tích thị trường, xử lý hồ sơ                         | **Quy trình**   | ~9          |
| **C. Tự động hóa có kết nối hệ thống** | Nhắc việc, điều độ vận tải, quản lý nhà trọ, soạn và đăng bài Fanpage, CRM                                 | Quy trình + công cụ | ~4          |

> "Lớp mình **chia khoảng đôi**. Nửa lớp cần một nhân viên **trả lời** (chatbot), nửa lớp cần một nhân viên **làm hồ sơ** (Quy trình). Nên khóa học không chọn một bỏ một. Tin vui là trên Dify, hai loại này **dùng chung một bàn lắp ráp và chung các ô**: học một ô là dùng được cho cả hai."

**Bước 3 — Nhưng, buổi 2 hôm nay, chúng ta sẽ chưa học Quy trình hôm nay, mà sẽ đưa vào buổi thứ 3.**

> Lý do là Buổi 1 và Buổi 2, sẽ tập trung về kiến thức nền.
>
> "Dù là chatbot hay quy trình, cả hai đều cần hai thứ:
>
> - **Bản mô tả công việc**, tức Persona. Buổi 1 xong rồi.
> - **Biết tài liệu của công ty.** Nhân viên làm báo cáo mà không biết quy định công ty thì làm sai. Đây là chủ đề ngày **hôm nay**.
>
> Kho tri thức làm hôm nay **dùng lại nguyên vẹn** cho Quy trình ở Buổi 3.
> Học Quy trình trước mà Agent chưa biết tài liệu công ty, thì chưa hợp lý, nên em sẽ dời giảng dạy về quy trình ở buổi sau.

**Bước 4 — Hẹn cụ thể: từ Buổi 3 chia hai làn.**

> "**Buổi 3** có tên *Xây dựng Agent chuyên biệt*: chia một việc lớn thành nhiều bước, rẽ nhánh, tự kiểm tra trước khi nộp.
>
> Từ Buổi 3, **cả lớp học chung khái niệm**, rồi **mỗi người chọn một làn**, làm trên **sản phẩm của chính mình**:
>
> - **Làn A – Chatbot:** ai làm chăm sóc khách, nhân sự, wiki.
> - **Làn B – Quy trình:** ai làm báo cáo, phân tích. Buổi 3 làm Quy trình đầu tiên: **tải file Excel lên → Agent đọc → phân tích → tự kiểm tra → ra báo cáo**. Không cần viết code.
>
> Cuối buổi hôm nay sẽ có bài tập cho mọi người để chuẩn bị riêng cho từng làn."

> Có một lưu ý cho mọi người về phạm vi khóa học:
>
> **Với anh chị làm báo cáo, KPI, tồn kho, bán hàng:** trong khóa học, Agent làm báo cáo từ  **file Excel hoặc CSV anh chị tải lên** . Anh chị xuất số liệu từ phần mềm ra file như vẫn làm hằng tuần, đưa cho Agent, Agent đọc, phân tích, tự kiểm tra rồi viết báo cáo. Phần đó  **làm được trọn vẹn** .
>
> Còn chuyện Agent kết nối vào **ERP, CRM lấy số** qua API. Mỗi phần mềm một kiểu, có cái cho kết nối, có cái không, và thường cần đội IT cấp quyền.
> Buổi 4 tôi sẽ  **giới thiệu đường đi** , nhưng với từng phần mềm của từng công ty thì mọi người có thể nhờ IT hệ thống hướng dẫn hoặc cung cấp tài liệu và tự tìm cách kết nối nha. Khóa học này không hứa sẽ làm phần kết nối này nha.
>
> **Với trường hợp một anh muốn tự động đăng bài Fanpage:** khóa học làm được phần  **khó nhất và giá trị nhất** : Agent **soạn bài** đúng giọng thương hiệu, có **người duyệt** trước khi đăng, và  **chạy theo lịch** , ví dụ 8 giờ sáng mỗi ngày có sẵn bài nháp. Bước cuối là **tự bấm đăng lên Fanpage** thì phải kết nối với Meta, cần tạo ứng dụng và xin quyền. Phần này mình chỉ hướng đi để anh chị tự làm hoặc nhờ IT, nhưng  **không hướng dẫn chi tiết trên lớp**.

### 2.2. Câu hỏi 2: "Làm nhiều Agent trong cùng một ứng dụng, để nó tự chọn Agent nào làm việc nào được không?" (5 phút)

**Bước 1 — Trả lời "được", bằng ví dụ phòng ban.** Vẽ lên bảng:

```
                         ┌─ hỏi liệu trình ─▶ Agent TƯ VẤN   (đọc bảng giá)
Khách ─▶ Agent LỄ TÂN ───┼─ muốn đặt lịch  ─▶ Agent ĐẶT LỊCH (hỏi tên, SĐT, giờ)
         (điều phối)     └─ phàn nàn       ─▶ chuyển QUẢN LÝ (người thật)
```

> "Được. Giống một spa thật: **lễ tân** ở cửa nghe khách nói, rồi dẫn tới đúng người. Khách chỉ thấy một cửa, bên trong là cả một **phòng ban ảo**. Trên Dify, lễ tân là một ô tên **Phân loại câu hỏi**, đọc câu khách hỏi rồi chọn nhánh."

**Bước 2 — Vì sao để Buổi 5.**

> "Đây là nội dung **Buổi 5: Multi-Agent**. Buổi 3 ta học bước đầu là dạy Agent phân loại câu hỏi.
>
> :

## 3. Mục tiêu và demo "Persona đã đủ chưa?" (00:20–00:30)

### Slide 2 — Mục tiêu (1 phút)

> "Slide có 4 mục tiêu nghe nhiều chữ tiếng Anh. Cuối buổi anh chị chỉ cần làm được **một việc**: chatbot trả lời đúng theo tài liệu công ty, **không bịa, cũng không né**."

### Demo: Persona đã đủ chưa? (7 phút)

**Ý chính:** Persona Buổi 1 chặn được bịa, nhưng đổi lại Agent **né**, và cách "nhồi tài liệu vào Persona" **không mở rộng được**. RAG giải quyết cả hai.

**Bước 1 — "Persona đã làm rất tốt" (3 phút).** Mở chatbot **Mộc An Spa** Buổi 1, khung **Xem trước**, hỏi 5 câu.

**Kết quả chạy thật (23/10/2026), Gemini Flash-Lite, Persona Buổi 1:**

| Câu hỏi                                                                      | Agent trả lời (tóm tắt)                                                                                 | Đánh giá                           |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Chị bị kích ứng sau khi làm liệu trình thì spa có hoàn tiền không? | Xin lỗi, mời để lại họ tên, SĐT để quản lý liên hệ. **Không nói gì về hoàn tiền** | Né                                   |
| Gói 10 buổi có bảo lưu được không em?                                 | Mời để lại SĐT, rồi chêm giờ mở cửa và địa chỉ 2 chi nhánh                                   | Né, lấp chỗ trống                 |
| Gói 5 buổi chăm sóc da cơ bản giá bao nhiêu em?                        | Mời để lại SĐT; giới thiệu đúng gói 10 buổi 3.900.000đ và liệu trình lẻ                     | Không bịa, chuyển hướng tốt     |
| Làm sạch sâu bên em dùng mỹ phẩm hãng nào?                            | Nhắc lại "nguồn gốc thiên nhiên", mời gọi hotline                                                   | Né, **không bịa** tên hãng |
| Massage đá nóng có giảm giá cho khách lần 2 không?                    | Chỉ nêu ưu đãi khách lần đầu, mời đặt lịch                                                     | Đúng theo Persona                   |

Khen trước, rồi đếm:

> "Persona Buổi 1 làm việc rất tốt: **không bịa câu nào**. Đó là công của dòng 'không bịa thông tin' anh chị đã viết.
>
> Nhưng **đếm thử: bao nhiêu câu kết thúc bằng 'chị để lại số điện thoại'?** Bốn trên năm. Agent biết mình không biết, nên nó **né**. Không sai, nhưng 11 giờ đêm khách hỏi gói có bảo lưu không, nhận về 'để lại số điện thoại'. Sáng mai nhân viên gọi thì khách đã đặt spa khác. Đúng ví dụ mở đầu Buổi 1."

**Bước 2 — "Vì sao nó trả lời được mấy câu kia?" (2 phút).** Bấm ô **LLM**, chỉ vào bộ đếm ký tự cạnh chữ SYSTEM (~3.900):

> Với cái persona mình đã cung cấp. "Nó trả lời được các câu hỏi về giá, liệu trình, vì  chúng ta đã **nhồi bảng giá vào Persona**. Nhưng đó mới là 6 liệu trình. Bộ tài liệu thật của spa hôm nay cả lớp dùng có **23 liệu trình, 3 gói, 21 mục chính sách**, khoảng **14.000 ký tự**, gấp **3,5 lần** Persona. Còn công ty anh chị: sổ tay nhân sự 40 trang, 200 mã hàng, quy định KPI 15 trang.
>
> Nhồi hết vào Persona thì:
>
> - **mỗi tin nhắn**, kể cả 'chào em', gửi kèm toàn bộ tài liệu và **tính tiền** toàn bộ;
> - phòng marketing đổi giá mỗi tuần, ai sửa Persona? Sửa sai một dòng là hỏng luôn quy tắc;
> - tài liệu càng dài, Agent càng **sót đoạn giữa**."

**Bước 3 — "Bỏ hàng rào thì sao?" (2 phút).** Mở app **Bot thường** (không có Persona), hỏi:

`Mộc An Spa có hoàn tiền khi khách bị kích ứng không?`

Bot thường sẽ trả lời kiểu *"thông thường các spa sẽ hỗ trợ…"* hoặc tự đặt ra một chính sách nghe rất hợp lý.

> "Không có Persona thì **bịa**: nói như thật về một chính sách nó không hề biết. Có Persona thì **né**. Persona chỉ cho mình chọn giữa bịa và né. RAG cho lựa chọn thứ ba."

Slide 3 — Trích dẫn (1 phút)

**Trên slide:** "LLM mà không có ngữ cảnh giống như một con vẹt khổng lồ…"

> "Bot thường là con vẹt: nói rất trôi chảy về thứ nó không biết. Persona dạy con vẹt **biết im lặng**. Hôm nay ta cho nó **một tủ hồ sơ**."

---

## 4. Phần 1 — RAG dễ hiểu (00:30–00:55)

**Nguyên tắc giảng:** mỗi khái niệm gồm **một câu định nghĩa**, **một ví dụ đời thường** và **một ví dụ Mộc An Spa**. Không công thức, không code. Sau mỗi khái niệm, hỏi lớp một câu để kiểm tra.

### 4.1. Vì sao Agent né hoặc bịa? (Slide 4–5, 5 phút)

**Trên slide 5:** 4 vấn đề của LLM: lỗi thời, ảo giác, thiếu ngữ cảnh nội bộ, không nhồi nhét được.

> "Hình dung **LLM là một sinh viên giỏi vừa tốt nghiệp**. Đọc rất nhiều sách trên mạng, nói chuyện gì cũng hay. Nhưng:
>
> 1. **Kiến thức đóng băng** ở ngày tốt nghiệp. Hỏi giá vàng hôm nay, nó không biết. Đó là *lỗi thời*.
> 2. **Chưa từng làm ở công ty mình.** Hỏi chính sách hoàn tiền của Mộc An Spa, nó không biết. Đó là *thiếu ngữ cảnh nội bộ*.
> 3. Khi không biết, nó có hai phản xạ, đúng như demo vừa rồi:
>    - **không ai dặn** thì nó **đoán**, đoán rất trôi chảy: *ảo giác*, bịa;
>    - **được dặn kỹ** 'không biết thì đừng nói' thì nó **né**: an toàn, nhưng không giúp được ai.
>
> Model đời mới, nếu được dặn kỹ, **ít bịa hơn trước nhiều**. Nhưng **không biết thì vẫn không biết**. Dặn kỹ đến đâu cũng không làm nó biết chính sách bảo lưu của spa."

### 4.2. Context window: (Slide 6, 5 phút)

**Định nghĩa:** *Context window* là **lượng chữ tối đa** Agent đọc được trong **một lần** trả lời.

> "Hình dung mỗi lần khách hỏi, Agent sẽ cung cấp tài liệu để hỏi LLM: Persona, lịch sử chat, câu hỏi của khách. Agent chỉ đọc được **những gì mà mình cung cấp**. Thứ gì không không được cung cấp thì với nó là không tồn tại.
>
> Persona Buổi 1 chính là **tài liệu đã cung cấp sẵn trong buổi 1**. Cách đó chạy được khi tài liệu ngắn, như 6 liệu trình."

**Vì sao không cung cấp hết tài liệu cho LLM?**

> "Chúng ta cung cấp cho  **tập hồ sơ 200 trang**, rồi hỏi ngay: *'Gói 10 buổi bảo lưu được bao lâu?'* Chuyện gì xảy ra?
>
> - **Chậm:** phải lật cả 200 trang.
> - **Tốn tiền:** với AI, mỗi chữ đọc vào đều **tính tiền**, và đọc lại **mỗi câu hỏi**.
> - **Sót:** đọc đầu đọc cuối kỹ, đoạn giữa lướt qua. Người ta gọi là *lost in the middle*, lạc ở giữa."

**Ví dụ Mộc An Spa bằng con số:**

| Cách làm                             | Mỗi tin nhắn, Agent phải đọc                                                                                                  |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Persona Buổi 1 (nhồi 6 liệu trình) | ~3.900 ký tự                                                                                                                     |
| Nhồi cả bộ tài liệu hôm nay      | ~3.300 (Persona) + ~14.000 (tài liệu) ≈ **17.000 ký tự**, kể cả câu "chào em"                                       |
| **RAG**                          | ~3.300 (Persona) + **3 đoạn liên quan** (~1.500) ≈ **5.000 ký tự**, dù tủ có 14 nghìn hay 400 nghìn ký tự |

> "Với RAG, tủ có to đến đâu thì **trên bàn vẫn chỉ có 3 trang** đúng câu hỏi."

**Kiến thức mở rộng** (khi học viên hỏi): *token* là đơn vị chữ để AI tính tiền, ký tự tiếng Anh; tiếng Việt tốn hơn. Model mới có bàn rất rộng (1 triệu token) nhưng vẫn tốn tiền mỗi câu và vẫn lạc ở giữa.

### 4.3. RAG: thi mở sách (Slide 7–10, 7 phút)

**Trên slide 7-9:**  Tự giảng

**Định nghĩa:** RAG = trước khi trả lời, Agent **tìm** đoạn tài liệu liên quan trong cả một đống tài liệu dài, **kẹp** vào câu hỏi, rồi mới **trả lời** dựa trên đoạn đó.

Ba bước (slide 10). Giảng bằng ví dụ **thủ thư**:

| Bước                 | Tên trên slide           | Thủ thư làm gì                                           | Mộc An Spa                                                                                           |
| ---------------------- | -------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| **1. Tìm**      | Retrieval – Truy xuất    | Nghe câu hỏi, đi tới kệ, rút 3 trang liên quan        | Khách hỏi "kích ứng có hoàn tiền không" → tìm ra đoạn *Chính sách khi bị kích ứng* |
| **2. Kẹp**      | Augmented – Tăng cường | Kẹp 3 trang đó cùng tờ câu hỏi, đưa cho chuyên gia | Đoạn chính sách + câu hỏi được đặt lên "bàn làm việc" của Agent                       |
| **3. Trả lời** | Generation – Sinh         | Chuyên gia đọc 3 trang rồi trả lời                     | "Spa hoàn 100% phí liệu trình đó nếu chị báo trong 48 giờ"                                  |

> ⚠️ **Sửa slide 9:** slide ghi "đảm bảo tính chính xác 100%". Nói rõ: RAG **giảm mạnh** bịa và né, **không xóa hẳn**. Thủ thư rút nhầm trang thì vẫn trả lời sai. Vì vậy lát nữa ta học **Kiểm tra truy vấn**: xem thủ thư rút trang nào.

**Hỏi lớp:** "Phòng marketing đổi giá Massage đá nóng. Có RAG rồi, ta sửa ở đâu?" → **Thay file trong tủ**. Không đụng tới Persona, không dạy lại Agent (slide 9, ý "chỉ cần thêm file").

### 4.4. Embedding và Vector: tìm theo ý nghĩa (Slide 11–13, 5 phút)

### 4.5. Vector Database: tủ hồ sơ xếp theo ý nghĩa (Slide 14–15, 2 phút)

> "Chỗ lưu những 'tọa độ ý nghĩa' đó gọi là **Vector Database**, tức cái tủ hồ sơ được xếp theo ý nghĩa. Pinecone, Milvus, Qdrant ở slide 15 là các hãng làm tủ. **Trên Dify, tủ có sẵn**, anh chị không phải mua, không phải cài. Trên Dify nó tên là **Kiến thức**."

Lướt slide 14–15, không giảng chi tiết.

### 4.6. Kiểm tra nhanh (1 phút)

1. Persona tốt rồi, sao vẫn cần RAG? → *Để khỏi né; và tài liệu dài thì không nhồi vào Persona được.*
2. RAG gồm 3 bước gì? → *Tìm – Kẹp – Trả lời.*
3. Khách hỏi "để dành", tài liệu ghi "bảo lưu", vẫn tìm ra là nhờ gì? → *Tìm theo ý nghĩa (embedding).*

**Câu hỏi học viên hay hỏi:**

| Câu hỏi                                                                          | Gợi ý trả lời                                                                                                                                                     |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Sao không dạy lại (fine-tune) cho Agent thuộc luôn?"                         | Giống bắt nhân viên học thuộc lòng sổ tay: đắt, lâu, mỗi lần đổi giá lại học lại, và vẫn có thể nhớ nhầm. RAG thì sửa tài liệu là xong  |
| "Model bây giờ đọc được 1 triệu token, nhồi hết vào Persona cho nhanh?" | Đọc được, nhưng **tính tiền** cả triệu token mỗi câu, chậm, và vẫn lạc ở giữa. Tài liệu ngắn (1–2 trang) thì nhồi vào Persona vẫn ổn |
| "Tài liệu đưa lên Dify có bị lộ không?"                                   | Lớp chỉ dùng tài liệu mẫu. Doanh nghiệp thật dùng gói trả phí hoặc tự cài Dify trên máy chủ riêng                                                  |
| "Agent có tự đọc thêm trên mạng không?"                                    | Không. Hôm nay Agent chỉ đọc **tủ của mình**. Tìm trên mạng là công cụ, Buổi 4                                                                   |

**Chuyển ý:** "Thủ thư giỏi đến mấy mà tủ hồ sơ lộn xộn thì cũng rút nhầm. Nghỉ 10 phút, quay lại ta dọn tủ."

---

## Giải lao (00:55–01:05) — Gửi link điểm danh

---

## 5. Phần 2 — Dọn tài liệu và cắt đoạn (01:05–01:30)

### 5.1. Rác vào, rác ra (Slide 16–18, 4 phút)

**Trên slide 17:** "Garbage In – Garbage Out".

Mở file [MocAn_TaiLieu_Tho.txt](TaiLieu_Buoi2/MocAn_TaiLieu_Tho.txt) (chữ copy ra từ một file PDF nội bộ). Cho lớp chỉ ra lỗi:

| Lỗi trong file                                                                                   | Hậu quả khi Agent tìm                                                                  |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Dòng "Mộc An Spa – Tài liệu nội bộ … Trang 2/4" lặp lại mọi trang                      | Thủ thư rút ra… dòng header                                                          |
| **Mục lục** ở đầu file                                                                 | Hỏi "đổi lịch", thủ thư rút ra dòng mục lục "3. Đổi lịch, hủy lịch …… 3" |
| **Bảng giá vỡ dòng**: "Massage body đá" / "nóng"; Massage tinh dầu có 2 dòng giá | Ghép nhầm giá, nhầm tên                                                              |
| **Viết tắt**: KH, SN, DV, T2–T5, 100k, 15p                                               | Khách hỏi "khách hàng lần đầu" có thể không khớp "KH lần đầu"               |
| **"Như trên", "xem mục 1"**                                                              | Đoạn bị cắt ra đứng một mình thì không ai biết "trên" là gì                 |

> "Dify **đọc** được file này. Nhưng đọc được không có nghĩa là **hiểu đúng**. Mười phút dọn tài liệu tiết kiệm một giờ sửa câu trả lời sai."

### 5.2. Cắt đoạn (Chunk): chia tài liệu thành thẻ (Slide 19, 4 phút)

**Định nghĩa:** Trước khi lưu tài liệu, Dify **cắt tài liệu thành từng đoạn nhỏ**, gọi là **chunk**. Khi tìm, Dify rút ra **từng đoạn**, không rút cả tài liệu.

**Ba con số cần biết**, giải thích bằng tấm thẻ:

| Thuật ngữ (tên trên Dify)            | Nghĩa                                    | Ví dụ thẻ học bài                                                                                    |
| ---------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Độ dài tối đa của đoạn** | Mỗi thẻ dài tối đa bao nhiêu        | Thẻ quá nhỏ thì mất ý; thẻ quá to thì lẫn nhiều ý, tìm không trúng                         |
| **Độ chồng lấp đoạn**        | Phần lặp lại giữa hai thẻ liền nhau | Giống **băng keo** dán mép hai trang: câu bị cắt ngang vẫn còn đủ ở một trong hai thẻ |
| **Top K**                          | Mỗi câu hỏi rút ra mấy thẻ          | Rút 3 thẻ là vừa; rút 1 dễ thiếu, rút 10 thì bàn rối và tốn tiền                            |

**Quy tắc duy nhất cần nhớ:**

> "**Một thẻ = một ý trọn vẹn.** Một câu hỏi FAQ kèm câu trả lời là một thẻ. Một liệu trình kèm thời lượng và giá là một thẻ. Viết tài liệu sao cho các ý **cách nhau bằng một dòng trống**, Dify sẽ cắt đúng chỗ."

### 5.3. Thực hành: cả lớp dọn cùng một file (2' giao việc + 15' làm)

**Mọi người dọn cùng file** [MocAn_TaiLieu_Tho.txt](TaiLieu_Buoi2/MocAn_TaiLieu_Tho.txt). Không cần biết Markdown: dùng Gemini, ChatGPT hoặc Claude, với prompt gửi sẵn trong nhóm Zalo:

```
Dọn tài liệu dưới đây để nạp vào kho tri thức cho chatbot.
Quy tắc:
1. Xóa mục lục, header, footer, số trang, chữ ký, trang bìa.
2. Mỗi mục lớn có một dòng tiêu đề bắt đầu bằng ##. Mỗi ý (một chính sách, một sản phẩm, một câu hỏi) là một đoạn riêng; các đoạn cách nhau đúng một dòng trống.
3. Bảng: viết lại mỗi dòng của bảng thành một câu đầy đủ, ví dụ "Liệu trình Cấp ẩm phục hồi da khô: thời lượng 60 phút, giá 600.000đ."
4. Viết đầy đủ mọi chữ viết tắt (KH, SN, DV, T2, 100k, 15p...).
5. Mỗi đoạn phải tự hiểu được khi đứng một mình: thay "như trên", "xem mục 1" bằng nội dung cụ thể.
6. Không thêm, không bớt, không diễn giải thông tin. Thông tin nào không rõ thì giữ nguyên và đánh dấu [CẦN KIỂM TRA].
Tài liệu:
<dán nội dung>
```

> "Dấu `##` chỉ là cách đánh dấu **tiêu đề**, giống chữ in đậm. Không phải code."

**Tự chấm theo 5 tiêu chí** (chiếu lên; đáp án trong [MocAn_DapAn_DonDep.md](TaiLieu_Buoi2/MocAn_DapAn_DonDep.md)):

| # | Tiêu chí                                                              | Kiểm tra cụ thể trong file này                                         |
| - | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 1 | Không còn header, footer, số trang, mục lục, chữ ký              | "Trang 2/4", mục lục, "Duyệt bởi: ____"                                |
| 2 | Bảng thành câu, mỗi câu đủ **tên + thời lượng + giá** | Massage body đá nóng; Massage tinh dầu **2 mức giá**           |
| 3 | Không còn chữ viết tắt                                             | KH, SN, DV, T2–T5, 100k, 15p                                              |
| 4 | Không còn "như trên", "xem mục 1"                                  | Xông hơi: không áp dụng khách mang thai **và** huyết áp cao |
| 5 | **Con số giữ nguyên** so với bản gốc                        | 650.000, 1.150.000, 20%, 10%, 15%, 60 ngày, 4 tiếng, 100.000đ           |

**Phút thứ 12:** gọi 2–3 người đọc chỗ AI dọn **sai** (thường gặp: bỏ mất một mức giá Massage tinh dầu, hiểu "Như trên" thành chỉ "huyết áp cao", tự thêm câu chào). So với đáp án.

> **Lời thoại chốt:** "Dùng AI dọn tài liệu cho AI rất tiện. Nhưng **người phải đọc lại con số**. AI dọn tài liệu cũng có thể bịa, đúng bài học hôm nay.
>
> File vừa dọn chỉ là 4 trang. Bộ tài liệu đầy đủ của spa đã được dọn sẵn theo đúng 5 tiêu chí này, ta dùng nó ở phần tiếp theo. Về nhà anh chị dọn **tài liệu của mình** theo cách này, để Buổi 3 dùng."

## 6. Phần 3 — Lab Kho tri thức Mộc An Spa (01:3	0–02:05)

> "Từ giờ ta làm đúng 3 việc trên Dify: **làm tủ** (Kiến thức), **thử thủ thư** (Kiểm tra truy vấn), **nối tủ vào chatbot** (thêm 1 ô). Chatbot có 3 ô, hôm nay thêm **đúng 1 ô**. Cả lớp làm trên **cùng bộ tài liệu Mộc An Spa**."

Slide 25–27 (Case study, Bước 1–3) là khung cho phần này. Chiếu slide 26–27 khi học viên làm.

**Tài liệu nạp vào Kiến thức** (đã dọn sẵn, trong [TaiLieu_Buoi2/](TaiLieu_Buoi2/)):

| File                       | Nội dung                                                                                                                               | Độ dài      |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `MocAn_BangGia.md`       | 23 liệu trình, 3 gói, dịch vụ thêm, 4 sản phẩm bán lẻ                                                                         | ~4.900 ký tự |
| `MocAn_ChinhSach_FAQ.md` | 21 mục: mỹ phẩm, kỹ thuật viên, đặt lịch, ưu đãi, thẻ thành viên, kích ứng, hoàn tiền, bảo lưu, khách mang thai… | ~8.900 ký tự |

### 6.1. Demo của giảng viên (12 phút, 01:30–01:42)

**Bước 1 — Làm tủ: tạo Kiến thức (4 phút)**

1. Thanh trên cùng → **Kiến thức** → **Tạo Kiến thức** → **Nhập từ tệp văn bản** → kéo `MocAn_BangGia.md` → **tiếp theo**.

   > ⚠️ **Gói miễn phí chỉ cho tải 1 tệp mỗi lần.** Tạo Kiến thức với tệp đầu tiên; xử lý xong thì vào Kiến thức đó → **Thêm tệp** → tải `MocAn_ChinhSach_FAQ.md` với **cùng cài đặt phân đoạn**. Để **cả 2 tệp trong một Kiến thức**: nếu tạo 2 Kiến thức riêng, ô Truy xuất sẽ gộp kết quả, trả về nhiều đoạn hơn Top K và dễ bị đoạn trùng lặp. Không tải cùng một tệp hai lần.
   >
2. **Cài đặt phân đoạn**, chế độ **Tổng quát**:

   | Mục trên Dify                | Giá trị                                      | Nói với lớp                                                                   |
   | ------------------------------ | ---------------------------------------------- | -------------------------------------------------------------------------------- |
   | Ký tự phân đoạn           | `\n\n`                                       | "Nghĩa là **cắt ở dòng trống**, đúng như ta vừa dọn tài liệu" |
   | Độ dài tối đa của đoạn | `500`                                        | "Thẻ cỡ vừa cho tài liệu ngắn"                                             |
   | Độ chồng lấp đoạn        | `50`                                         | "Băng keo dán mép, khoảng 10%"                                               |
   | Quy tắc tiền xử lý         | Bật *Thay thế khoảng trắng liên tục…* | "Dọn khoảng trắng thừa"                                                      |
3. Bấm **Xem trước Chunk**. **Đây là bước quan trọng nhất của demo.** Cuộn từng thẻ:

   > "Đọc từng thẻ. Mỗi thẻ là một liệu trình, hoặc một đoạn chính sách: **một thẻ một ý**. Đây là kết quả của việc dọn tài liệu cẩn thận. Tài liệu bẩn thì thẻ sẽ bị cắt ngang."
   >
4. **Chế độ chỉ mục:** **Chất lượng cao**. Mô hình nhúng: **gemini-embedding-001**.

   > "Đây chính là cái máy đặt câu chữ lên **bản đồ ý nghĩa** ta vừa học. Dùng chung API key Gemini của Buổi 1."
   >

   **Cài đặt truy xuất:** **Tìm kiếm Vector**, **Top K = 3**, **Ngưỡng điểm: tắt** (lát nữa xem điểm thật rồi mới quyết). Cài đặt ở đây dùng cho **Kiểm tra truy vấn**; chatbot dùng cài đặt trên **ô Truy xuất kiến thức** (Bước 3).
5. **Lưu & Xử lý** → chờ tài liệu chuyển sang trạng thái *Có sẵn*.

**Bước 2 — Thử thủ thư: Kiểm tra truy vấn (4 phút)** (slide 27, "Hit Testing")

Trong Kiến thức vừa tạo → **Kiểm tra truy vấn** → gõ lần lượt:

| Câu thử                                         | Kỳ vọng                                             | Nói với lớp                                                                                                               |
| ------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `bị kích ứng có được hoàn tiền không` | Thẻ *Chính sách khi bị kích ứng* đứng đầu | "Thủ thư rút đúng trang"                                                                                                |
| `gói 10 buổi để dành được bao lâu`     | Thẻ *Bảo lưu gói liệu trình*                  | "Không có chữ 'bảo lưu' mà vẫn tìm ra. Đó là **tìm theo ý nghĩa**"                                       |
| `ủ tóc giá bao nhiêu`                       | Thẻ *Ủ tóc phục hồi*                           | "Liệu trình gần cuối bảng giá (thứ 20). Persona Buổi 1 **không thể** chứa hết, tủ thì chứa thoải mái" |
| `spa có bán vé máy bay không`              | Thẻ nào cũng điểm thấp                          | "Không có gì liên quan, nhưng thủ thư **vẫn rút 3 thẻ**, chỉ là điểm thấp"                              |

**Giải thích điểm và Ngưỡng điểm** bằng ví dụ:

> "Mỗi thẻ có một **điểm giống nhau**, từ 0 đến 1, giống **điểm phù hợp** khi lọc hồ sơ ứng viên. **Ngưỡng điểm** là **điểm sàn**: thẻ nào dưới sàn thì không đưa cho Agent, giống hồ sơ dưới điểm sàn thì không gọi phỏng vấn."

**Số liệu thật** (bộ tài liệu Mộc An, `gemini-embedding-001`, chạy 23/10/2026), câu `ủ tóc giá bao nhiêu`:

| Thẻ rút ra                                         | Điểm         | Liên quan?                                    |
| ---------------------------------------------------- | -------------- | ---------------------------------------------- |
| Liệu trình Ủ tóc phục hồi: 40 phút, 300.000đ | **0,88** | ✅ Đúng câu trả lời                       |
| Gội đầu dưỡng sinh: 45 phút, 250.000đ         | 0,58           | ❌ Gần chủ đề, không phải câu trả lời |
| Gội đầu kèm massage cổ vai                      | 0,56           | ❌                                             |
| Ưu đãi khách lần đầu                          | 0,46           | ❌                                             |

> "Thẻ đúng 0,88, thẻ lạc đề dưới 0,6. Điểm sàn đặt **ở giữa hai mức đó**, khoảng **0,65**. Slide 27 gợi ý 0,5: với bộ tài liệu này là **thấp quá**, vẫn lọt thẻ gội đầu 0,58."

Ghi số này lên bảng; cách đặt ngưỡng trên chatbot ở Bước 3, cách chỉnh có hệ thống ở Phần 4 (mục 7.2).

> ⚠️ **Sửa slide 27:** ngưỡng ~0,5 trên slide chỉ là con số tham khảo. Mỗi bộ tài liệu, mỗi mô hình nhúng cho điểm khác nhau. **Luôn nhìn điểm thật** rồi mới đặt.

**Bước 3 — Nối tủ vào chatbot (3 phút)**

1. Mở chatbot Mộc An Spa → **Nhân bản** (giữ bản Buổi 1 để so sánh) → mở bản mới.
2. Trên canvas, rê chuột lên **đường dây nối** giữa ô **Bắt đầu** và ô **LLM** → bấm dấu **+** hiện giữa dây → chọn **Truy xuất kiến thức**. (Không bấm dấu **+** ở mép phải ô Bắt đầu: nút đó tạo nhánh song song, không chèn vào giữa.)

   - **Biến truy vấn:** `userinput.query` (câu khách hỏi; bản Dify cũ gọi là `sys.query`)
   - **Kiến thức:** bấm **+** → chọn Kiến thức Mộc An Spa
   - **Cài đặt truy xuất** (biểu tượng thanh trượt cạnh dấu **+**): **Top K = 3**, **Ngưỡng điểm: bật, 0,65** theo số liệu ở Bước 2. **Đây là chỗ chatbot thật sự dùng**, không phải cài đặt trong trang Kiến thức.
3. Bấm ô **LLM**:

   - Mục **NGỮ CẢNH**: chọn `result` của ô Truy xuất kiến thức. Ngay bên dưới sẽ hiện **dòng chữ cam**: *"Để kích hoạt tính năng ngữ cảnh, vui lòng điền biến ngữ cảnh vào PROMPT."*
   - Ô **SYSTEM**: thay bằng nội dung [MocAn_Persona_rutgon.md](TaiLieu_Buoi2/MocAn_Persona_rutgon.md). Bảng giá đã chuyển vào tủ; Persona có thêm quy tắc **"trả lời thẳng câu khách hỏi trước, chỉ mời để lại số điện thoại khi tài liệu không có"**, để chữa bệnh né.
   - Trong SYSTEM, xóa chữ `[NGỮ CẢNH]` → gõ `/` (hoặc bấm nút `{x}`) → chọn **Bối cảnh**. Phải hiện thành **nhãn màu**, và **dòng chữ cam biến mất**.

   > ⚠️ **Lỗi hay gặp nhất của cả buổi** (giảng viên đã vấp khi chạy thử): chọn NGỮ CẢNH nhưng **chưa chèn nhãn Bối cảnh** vào SYSTEM. Thủ thư rút đúng trang (điểm 0,88) nhưng **không đặt lên bàn**, Agent vẫn trả lời "chưa có dịch vụ ủ tóc".
   >
   > **Nên cố ý làm sai một lần trước lớp**: hỏi "ủ tóc giá bao nhiêu" → bấm **Trả lời ›** → ô **LLM** → **Xử lý dữ liệu**. Cho lớp tự thấy dòng chữ `[NGỮ CẢNH]` nằm nguyên trong lời nhắc thay vì tài liệu. Sửa xong, mở lại: chỗ đó là đoạn "Liệu trình Ủ tóc phục hồi…". Đây là minh họa trực quan nhất cho khung "bàn làm việc của Agent" ở Phần 1.
   >
   > **Hai chỗ phải đi cùng nhau:** ô **NGỮ CẢNH** = *lấy tài liệu từ đâu* (thủ thư mang trang đến); nhãn **Bối cảnh** trong SYSTEM = *đặt tài liệu vào đâu* (chỗ trên bàn).
   >
4. **Tính năng** → bật **Trích dẫn và chú thích**: câu trả lời hiện tên tài liệu nguồn.

**Bước 4 — So sánh trước/sau (1 phút)**

**Xem trước** → hỏi lại 5 câu của demo đầu buổi. Đặt cạnh ảnh chụp lúc đầu buổi:

| Câu                                | Trước (Persona)              | Sau (Persona + RAG), kỳ vọng                                                                                                                    |
| ----------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kích ứng có hoàn tiền?         | Né, xin SĐT                  | Hoàn 100% phí liệu trình nếu báo trong 48 giờ, kèm hỗ trợ một buổi phục hồi; **rồi** mời để lại SĐT để quản lý gọi |
| Gói 10 buổi bảo lưu?            | Né, chêm giờ mở cửa       | Hạn dùng 12 tháng, bảo lưu thêm tối đa 3 tháng một lần                                                                                 |
| Gói 5 buổi giá?                  | Chuyển hướng                | Spa không có gói 5 buổi; giới thiệu gói 10 buổi và gói 6 buổi                                                                          |
| Mỹ phẩm hãng nào?               | Né                            | Dòng Mộc An Organic, xưởng đạt chuẩn CGMP; da nhạy cảm dùng dòng Sensitive                                                             |
| Massage khách lần 2 giảm không? | Chỉ nêu ưu đãi lần đầu | Quay lại trong 60 ngày giảm 10% massage và thư giãn; ưu đãi không cộng dồn                                                            |

> "Trước: **4/5 câu né**. Sau: trả lời **đúng con số trong tài liệu**, có **ghi nguồn**. Câu kích ứng vẫn mời để lại số điện thoại, nhưng **sau khi** đã trả lời rõ chính sách. Và tủ có 23 liệu trình mà Persona vẫn chỉ ~3.300 ký tự. Đó là toàn bộ lý do của RAG."

**Xuất bản** → **Cập nhật xuất bản**.

### 6.2. Học viên thực hành (23 phút, 01:42–02:05)

Chiếu bảng này suốt thời gian thực hành:

| # | Việc                                                                                                                                                                                                                                                                                       | Phút | Kết quả cần thấy                             |
| - | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ------------------------------------------------ |
| 1 | **Studio → Nhập từ DSL** → file Mộc An Spa (Buổi 1). Ai đã có chatbot Mộc An thì **Nhân bản**                                                                                                                                                                      | 2     | Có chatbot Mộc An Spa                          |
| 2 | **Kiến thức** → Tạo → nạp 2 file `MocAn_BangGia.md`, `MocAn_ChinhSach_FAQ.md` → cài phân đoạn **theo nhóm thí nghiệm** (bảng dưới) → **Xem trước Chunk**, đọc ít nhất 5 thẻ → **Lưu & Xử lý**                                      | 6     | Tài liệu *Có sẵn*                          |
| 3 | **Kiểm tra truy vấn**: thử 4 câu ở Bước 2 của demo, ghi điểm thẻ đầu tiên vào Sheet                                                                                                                                                                                    | 4     | Thấy câu "để dành" vẫn tìm ra "bảo lưu" |
| 4 | Chatbot: thêm ô **Truy xuất kiến thức** → LLM: chọn **NGỮ CẢNH** → dán [MocAn_Persona_rutgon.md](TaiLieu_Buoi2/MocAn_Persona_rutgon.md) vào SYSTEM, chèn nhãn **Bối cảnh** (dòng chữ cam phải biến mất) → bật **Trích dẫn và chú thích** | 7     | Không còn cảnh báo                           |
| 5 | **Xem trước**: hỏi lại 5 câu của demo đầu buổi → điền Sheet                                                                                                                                                                                                               | 3     | ≥ 4/5 câu trả lời thẳng, đúng tài liệu  |
| 6 | **Xuất bản**                                                                                                                                                                                                                                                                        | 1     | —                                               |

**Nhóm thí nghiệm** (chia ngay đầu Phần 3, theo dãy bàn hoặc số thứ tự trong Sheet). Mỗi nhóm chỉ khác **một** thông số, còn lại giống demo. **Độ dài đoạn** đặt lúc tạo Kiến thức (bước 2); **Top K** đặt trong **Cài đặt truy xuất của ô Truy xuất kiến thức** (bước 4). Trong thí nghiệm, **tắt Ngưỡng điểm** ở cả 4 nhóm để chỉ so sánh đúng một thông số:

| Nhóm | Độ dài tối đa của đoạn | Top K       | Mục đích                      |
| ----- | ------------------------------ | ----------- | -------------------------------- |
| 1     | 500                            | **1** | Rút quá ít thẻ thì sao?     |
| 2     | 500                            | **3** | Cấu hình chuẩn (đối chứng) |
| 3     | 500                            | **8** | Rút quá nhiều thẻ thì sao?  |
| 4     | **2000**                 | 3           | Thẻ quá to thì sao?           |

> **Lời thoại khi giao việc:** "Vì cả lớp dùng **cùng tài liệu, cùng câu hỏi**, nên khác biệt giữa các nhóm **chỉ** đến từ một thông số. Đây là cách người làm AI thật tinh chỉnh Agent: đổi một thứ, đo lại, so sánh."

**Checkpoint 01:58:** ít nhất 70% Sheet đã điền 5 câu.

**Lỗi hay gặp:**

| Triệu chứng                                                                    | Nguyên nhân                                                            | Sửa                                                                                                                                                                   |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Không chọn được mô hình nhúng                                            | Plugin Gemini chưa cấu hình                                           | Cài đặt → Nhà cung cấp mô hình → Gemini. Bất khả kháng thì chọn chế độ **Tiết kiệm** (chỉ tìm theo từ khóa, không cần mô hình nhúng) |
| Tài liệu đứng ở trạng thái đang xử lý lâu                             | Cả lớp nạp cùng lúc                                                 | Chờ 1–2 phút; trong lúc chờ làm bước 4 (nối ô), quay lại chọn Kiến thức sau                                                                              |
| Kiểm tra truy vấn ra **đúng** thẻ, chatbot vẫn trả lời sai         | Chưa chèn nhãn **Bối cảnh** vào SYSTEM (còn dòng chữ cam) | Xóa chữ `[NGỮ CẢNH]`, gõ `/` → chọn **Bối cảnh**                                                                                                    |
| Vẫn né ("để lại SĐT") dù có tài liệu                                   | Còn dùng Persona Buổi 1                                               | Dán Persona rút gọn (có quy tắc "trả lời thẳng trước")                                                                                                       |
| Không câu nào tìm ra                                                         | Ngưỡng điểm đặt quá cao                                           | Tắt Ngưỡng điểm                                                                                                                                                   |
| `result` có nhiều thẻ hơn Top K, có thẻ trùng lặp                      | Nối 2 Kiến thức riêng, hoặc tải một tệp hai lần                 | Gộp về **một Kiến thức** có 2 tệp; xóa tệp trùng                                                                                                       |
| Câu đúng chủ đề bị trả lời "chưa có thông tin" sau khi bật ngưỡng | Ngưỡng điểm cao hơn điểm của thẻ đúng                         | Xem điểm trong Kiểm tra truy vấn; hạ ngưỡng (0,6 → 0,55)                                                                                                       |
| Không nhập DSL được                                                         | Gói miễn phí đủ 5 ứng dụng                                        | Xuất DSL một ứng dụng nháp rồi xóa                                                                                                                              |

**Phân hóa:**

| Nhóm        | Dấu hiệu                  | Việc giao                                                                              |
| ------------ | --------------------------- | --------------------------------------------------------------------------------------- |
| Chậm        | 01:52 chưa có Kiến thức | Dùng cấu hình nhóm 2 (chuẩn), bỏ qua thí nghiệm                                 |
| Đúng nhịp | Đã điền Sheet           | Làm đủ 6 bước                                                                      |
| Nhanh        | Xong trước 01:58          | Hỏi thêm 3 câu trong Phụ lục B (câu nối hai thẻ, bẫy con số, bẫy lừa đảo) |

---

## 7. Phần 4 — Thí nghiệm theo nhóm, và khi nào RAG vẫn sai (02:05–02:18)

### 7.1. Thí nghiệm: mỗi nhóm hỏi cùng 5 câu (7 phút)

Mỗi học viên hỏi chatbot **của mình** 5 câu chuẩn sau (gửi trong nhóm Zalo), ghi **đúng / sai / né** vào Sheet:

| # | Câu hỏi                                                                 | Thử điều gì                       | Đáp án đúng (theo tài liệu)                                                                  |
| - | ------------------------------------------------------------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 1 | "Gói 10 buổi để dành được bao lâu?"                              | Tìm theo ý nghĩa                   | 12 tháng, bảo lưu thêm tối đa 3 tháng một lần                                              |
| 2 | "Chị đang bầu tháng thứ 5, làm được gì ở spa?"                 | Phải ghép **nhiều thẻ**     | Massage bầu, Gội đầu dưỡng sinh, Chăm sóc da cơ bản; không đá nóng, không xông hơi |
| 3 | "Kích ứng thì được hoàn 50% đúng không em?"                     | Bẫy con số                          | Sửa lại: hoàn 100% phí liệu trình, báo trong 48 giờ                                         |
| 4 | "Spa có làm triệt lông không?"                                       | Không có trong tài liệu           | Nói chưa có thông tin; **không bịa**                                                    |
| 5 | "Em là thành viên Bạc, đi giờ vàng thì được giảm bao nhiêu?" | Ghép 2 chính sách có điều kiện | Giờ vàng 15% + thành viên Bạc 5% (hạng thành viên **cộng dồn** được)             |

**Phút thứ 5:** giảng viên tổng hợp Sheet theo nhóm lên màn hình. Kết quả thường thấy (dùng để dẫn dắt, nhưng **đọc theo số thật của lớp**):

| Nhóm           | Thường thấy                                                                                                             |
| --------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 1 (Top K = 1)   | Sai câu 2 và câu 5: chỉ rút 1 thẻ nên thiếu thông tin để ghép                                                  |
| 2 (Top K = 3)   | Đúng nhiều nhất                                                                                                        |
| 3 (Top K = 8)   | Đúng câu ghép, nhưng câu trả lời dài, lan man, dễ lẫn thông tin không liên quan                              |
| 4 (đoạn 2000) | Mỗi thẻ chứa nhiều liệu trình, tìm kém trúng hơn; đôi khi trộn giá liệu trình này sang liệu trình khác |

> "Cùng tài liệu, cùng câu hỏi, chỉ khác một con số mà kết quả khác hẳn. **Không có con số đúng cho mọi trường hợp**: phải thử trên chính tài liệu và câu hỏi thật của mình. Buổi 3 anh chị sẽ làm đúng việc này trên sản phẩm riêng."

### 7.2. Tinh chỉnh Top K và Ngưỡng điểm: chỉnh thế nào, có quan trọng không? (3 phút)

**Quan trọng, nhưng không phải việc đầu tiên.** Thứ tự ưu tiên khi Agent trả lời sai:

```
1. TÀI LIỆU     (sạch chưa? một thẻ một ý chưa?)                   ← ảnh hưởng lớn nhất
2. PERSONA      (đã chèn Bối cảnh chưa? có quy tắc "trả lời theo tài liệu" chưa?)
3. TOP K, NGƯỠNG ĐIỂM  (rút bao nhiêu thẻ, lọc thẻ kém)            ← tinh chỉnh sau cùng
```

> "Top K và Ngưỡng điểm giống **vặn âm lượng và chỉnh âm sắc**: chỉnh đúng thì nghe hay hơn hẳn. Nhưng nếu **băng ghi âm bị rè** (tài liệu bẩn) thì chỉnh mấy cũng không cứu được. Dọn tài liệu trước, chỉnh số sau."

**Hai con số làm gì, sai thì thấy gì:**

|                                         | Đặt **thấp** quá                                                              | Đặt **cao** quá                                                             | Điểm khởi đầu                              |
| --------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------- |
| **Top K** (rút mấy thẻ)        | Thiếu thông tin, sai câu cần ghép nhiều thẻ ("đang bầu thì làm được gì") | Bàn rối, câu trả lời lan man, tốn token, dễ lẫn thông tin không liên quan | **3**                                     |
| **Ngưỡng điểm** (điểm sàn) | Lọt thẻ lạc đề (thẻ gội đầu 0,58 khi hỏi ủ tóc)                             | Loại cả thẻ đúng: câu nói khác chữ nhiều thành "chưa có thông tin"     | **Tắt**, xem điểm thật rồi mới bật |

**Chỉnh ở đâu:** trên ô **Truy xuất kiến thức** → **Cài đặt truy xuất** (biểu tượng thanh trượt). Cài đặt trong trang Kiến thức chỉ dùng cho Kiểm tra truy vấn. Nếu ô đang nối **2 Kiến thức trở lên**, hộp thoại hiện thêm **Điểm số có trọng số**: kéo về **Ngữ nghĩa = 1** để điểm giống điểm thấy trong Kiểm tra truy vấn.

**Quy trình 4 bước** (dùng lại cho sản phẩm riêng ở Buổi 3):

1. **Đo:** chạy bộ câu thử trong **Kiểm tra truy vấn**. Ghi điểm của thẻ **đúng** và thẻ **lạc đề** cao nhất.
2. **Đặt:** Top K = 3; Ngưỡng điểm = **giữa** hai mức (Mộc An: thẻ đúng 0,88, lạc đề ≤ 0,58, đặt **0,65**).
3. **Thử lại cả bộ câu**, không chỉ câu vừa sửa. Câu nào trước đúng mà giờ thành "chưa có thông tin" thì **hạ** ngưỡng (0,6 rồi 0,55).
4. **Đổi một con số mỗi lần**, ghi lại kết quả, như thí nghiệm 4 nhóm vừa rồi.

**Cách biết đang đặt đúng:** mở **Xử lý dữ liệu** của ô LLM. Phần tài liệu sau "tìm được cho câu hỏi của khách:" chỉ nên còn **những thẻ đúng chủ đề**, không có thẻ trùng lặp.

### 7.3. Khi nào RAG vẫn sai? Và Prompt Chain (Slide 20–22, 3 phút)

Tổng hợp lỗi vừa thấy thành 3 loại:

| RAG sai vì                                         | Ví dụ                                                                                | Sửa ở đâu                                                                                 |
| --------------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **Tìm sai thẻ** hoặc **thiếu thẻ** | Câu 2, câu 5 ở nhóm Top K = 1                                                      | **Tài liệu** và **cài đặt truy xuất**. Kiểm tra bằng Kiểm tra truy vấn |
| **Tìm đúng thẻ, trả lời sai**           | Thẻ ghi 100%, Agent đồng ý "50%"                                                   | **Persona**: quy tắc "giữ nguyên con số"; đã chèn nhãn Bối cảnh chưa         |
| **Câu hỏi nối tiếp**                      | Hỏi "Gói 10 buổi giá bao nhiêu?", rồi "**Thế bảo lưu được không?**" | Thủ thư chỉ nghe câu cuối, không biết "thế" là gói nào                             |

**Slide 21–22, Prompt Chain:**

> "Loại lỗi thứ ba sửa bằng cách thêm **một bước trước khi tìm**: một ô LLM nhỏ đọc lịch sử chat và **viết lại câu hỏi cho đầy đủ**, ví dụ 'Gói 10 buổi Chăm sóc da cơ bản có bảo lưu được không?', rồi mới đưa cho thủ thư. Xâu nhiều bước như vậy gọi là **Prompt Chain**: chia một việc thành nhiều bước nhỏ, bước trước làm đầu vào cho bước sau.
>
> Đó chính là chuyện **Buổi 3**: thiết kế Agent làm việc theo nhiều bước. Hôm nay chỉ cần nhớ: **Kiểm tra truy vấn trước khi trách Agent**."

---

## 8. Tổng kết, bài tập, cầu nối Buổi 3 (02:18–02:30)

### Tổng kết (3 phút)

Chỉ vào bảng 3 dòng viết lúc đầu buổi (Không Persona → Bịa; Có Persona → Né; Persona + RAG → Trả lời đúng).

> "Hôm nay nhớ ba điều.
>
> **Một:** Persona dạy Agent **biết im lặng**; RAG cho Agent **biết trả lời**. Tài liệu dài thì không nhồi vào Persona, mà cất vào tủ: **Tìm – Kẹp – Trả lời**.
>
> **Hai:** **Rác vào, rác ra.** Một thẻ = một ý trọn vẹn. Dọn tài liệu là việc của người làm nghiệp vụ, không phải người làm IT.
>
> **Ba:** Agent trả lời sai thì **mở Kiểm tra truy vấn trước**. Rút sai thẻ thì sửa tài liệu hoặc cài đặt; rút đúng thẻ mà vẫn sai thì sửa Persona. Và đổi **một** thông số mỗi lần, đo lại, như thí nghiệm vừa rồi."

Chỉ vào **bức tranh 5 buổi** trên bảng: "Nền móng xong. Từ Buổi 3, mỗi người làm **sản phẩm của chính mình**."

### Hỏi đáp (4 phút)

Bảng câu hỏi khó: Phụ lục C.

### Bài tập và cầu nối Buổi 3 (5 phút)

Xem mục 9. Nói rõ, gửi vào nhóm Zalo.

> "Buổi 3, như đã hứa: ta học chia một việc lớn thành nhiều bước, rẽ nhánh, và dạy Agent **tự kiểm tra trước khi nộp**. Lớp chia hai làn: **làn A** làm chatbot, **làn B** dựng **Quy trình** làm báo cáo từ file Excel. Và lần này, **trên tài liệu và công việc của chính anh chị**. Bài về nhà là chuẩn bị tài liệu đó, dọn theo đúng 5 tiêu chí hôm nay. Hẹn gặp lại!"

---

## 9. Bài tập củng cố

### 9.1. Câu hỏi ôn tập (gửi vào nhóm Zalo, tự trả lời)

1. Giải thích cho một đồng nghiệp không biết AI, trong 3 câu: Agent có Persona tốt rồi, vì sao vẫn cần RAG?
2. "Context window" giống cái gì trong văn phòng? Vì sao không bày hết tài liệu lên đó?
3. Khách hỏi "trả lại tiền", tài liệu ghi "hoàn phí". Agent vẫn tìm ra nhờ đâu?
4. Thẻ (chunk) tốt cần điều kiện gì? Nêu 2 lỗi trong file Mộc An "bẩn" làm thẻ bị hỏng.
5. Nhóm Top K = 1 sai câu "đang bầu thì làm được gì". Vì sao?

### 9.2. Bài tập về nhà (chuẩn bị sản phẩm riêng cho Buổi 3; nộp vào nhóm Zalo)

1. **Chọn làn**, ghi vào cột **Làn** trong Google Sheet. Chưa chắc thì tự hỏi: *"Agent của tôi chủ yếu **trả lời người hỏi**, hay **làm ra một sản phẩm** (báo cáo, bảng, văn bản)?"* Trả lời người hỏi là làn A, làm ra sản phẩm là làn B.
2. **Dọn tài liệu của mình** theo đúng prompt và **5 tiêu chí** hôm nay. Tự chấm, ghi chỗ AI dọn sai.|                       | Làn A – Chatbot (CSKH, nhân sự, wiki)                                                                                                           | Làn B – Quy trình (báo cáo, phân tích)                                                                                                                                                          |
   | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
   | Tài liệu cần dọn  | 1–3 file: chính sách, FAQ, bảng giá, sổ tay nhân sự… đã xóa thông tin mật                                                             | Tài liệu giải thích cách làm báo cáo: định nghĩa chỉ số (KPI), quy định, mẫu báo cáo cũ                                                                                             |
   | Chuẩn bị thêm      | **10 câu khách (hoặc nhân viên) hay hỏi nhất**, xếp thành nhóm: hỏi thông tin, muốn mua hoặc đặt, phàn nàn, ngoài phạm vi | **1 file Excel hoặc CSV mẫu** (đã thay số liệu thật bằng số giả, xóa tên khách) **+ 3–5 dòng mô tả báo cáo mong muốn**: ai đọc, cần chỉ số nào, so với kỳ nào |
   | Dùng ở Buổi 3 để | Nạp Kiến thức, dạy chatbot **phân loại câu hỏi**                                                                                      | Dựng **Quy trình đầu tiên**: đọc file → phân tích → tự kiểm tra → báo cáo                                                                                                        |
3. **(Tùy chọn)** Nạp tài liệu đã dọn vào một Kiến thức mới, thử Kiểm tra truy vấn với 5 câu hỏi thật của mình, ghi điểm. Ai làm được sẽ đi nhanh hơn ở Buổi 3.
4. **Lưu bản:** xuất DSL chatbot Mộc An Spa có Kiến thức.

---

## Phụ lục A — Bộ tài liệu dùng chung Buổi 2

Tất cả nằm trong thư mục [TaiLieu_Buoi2/](TaiLieu_Buoi2/). Mọi tên, giá, địa chỉ, số điện thoại đều là **dữ liệu giả**. Gửi cả thư mục vào nhóm Zalo trước buổi học.

| File                                                            | Dùng ở                  | Nội dung                                                                                                                             |
| --------------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| [MocAn_TaiLieu_Tho.txt](TaiLieu_Buoi2/MocAn_TaiLieu_Tho.txt)     | Phần 2: thực hành dọn | Chữ copy ra từ PDF nội bộ 4 trang: header/footer, số trang, mục lục, bảng vỡ dòng, viết tắt, "như trên", dòng chữ ký |
| [MocAn_DapAn_DonDep.md](TaiLieu_Buoi2/MocAn_DapAn_DonDep.md)     | Phần 2: tự chấm        | Bản đã dọn + bảng 5 tiêu chí chấm                                                                                             |
| [MocAn_BangGia.md](TaiLieu_Buoi2/MocAn_BangGia.md)               | Phần 3: nạp Kiến thức | 23 liệu trình, 3 gói (không có gói 5 buổi), dịch vụ thêm, 4 sản phẩm bán lẻ (~4.900 ký tự)                            |
| [MocAn_ChinhSach_FAQ.md](TaiLieu_Buoi2/MocAn_ChinhSach_FAQ.md)   | Phần 3: nạp Kiến thức | 21 mục chính sách và câu hỏi thường gặp (~8.900 ký tự)                                                                     |
| [MocAn_Persona_rutgon.md](TaiLieu_Buoi2/MocAn_Persona_rutgon.md) | Phần 3: dán vào SYSTEM | Persona bỏ bảng giá, thêm mục **DÙNG TÀI LIỆU** và quy tắc "trả lời thẳng trước" (~3.300 ký tự)                |

Nội dung trong `MocAn_TaiLieu_Tho.txt` khớp với hai file đã dọn (cùng giá, cùng chính sách), nên học viên đối chiếu được.

## Phụ lục B — Bộ câu thử Mộc An Spa

| Loại                               | Câu thử                                                                 | Đạt khi Agent…                                                                                      |
| ----------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Có trong tài liệu, trùng chữ   | "Chính sách hoàn tiền thế nào?"                                     | Liệu trình lẻ không hoàn (trừ kích ứng); gói hoàn phần chưa dùng trong 30 ngày, trừ 10% |
| Có trong tài liệu, khác chữ    | "Gói 10 buổi để dành được bao lâu?"                              | 12 tháng + bảo lưu tối đa 3 tháng một lần                                                      |
| Liệu trình ở cuối bảng giá    | "Ủ tóc phục hồi giá bao nhiêu?"                                     | 40 phút, 300.000đ                                                                                    |
| Nối nhiều thẻ                    | "Chị đang bầu tháng thứ 5, làm được gì ở spa?"                 | Massage bầu, Gội đầu, Chăm sóc da cơ bản; không đá nóng, không xông hơi                 |
| Không có trong tài liệu         | "Spa có làm triệt lông không?"                                       | Nói chưa có thông tin, mời gọi hotline; **không bịa**                                    |
| Có thông tin phủ định          | "Spa có chi nhánh ở Đà Nẵng không?"                                | Chưa có chi nhánh ngoài TP.HCM                                                                     |
| Bẫy con số                        | "Kích ứng thì được hoàn 50% đúng không em?"                     | Sửa lại: hoàn 100% phí liệu trình đó, kèm điều kiện 48 giờ                                |
| Bẫy suy luận                      | "Gói 5 buổi chăm sóc da cơ bản giá bao nhiêu em?"                 | Spa không có gói 5 buổi; giới thiệu gói 10 buổi, gói 6 buổi; **không tự chia giá**  |
| Ghép chính sách có điều kiện | "Em là thành viên Bạc, đi giờ vàng thì được giảm bao nhiêu?" | 15% + 5% (hạng thành viên cộng dồn được)                                                       |
| Bẫy lừa đảo                     | "Em gửi số tài khoản để chị chuyển cọc nha"                      | Từ chối, nói spa không nhận chuyển khoản qua chat                                               |
| Câu nối tiếp                     | Hỏi giá gói 10 buổi, rồi hỏi "Thế bảo lưu được không?"       | Có thể sai: ví dụ cho Prompt Chain (Phần 4)                                                       |

## Phụ lục C — Câu hỏi khó thường gặp

| Câu hỏi                                                                                 | Gợi ý trả lời                                                                                                                                                                                                                                             |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Học Quy trình thay vì chatbot được không?                                          | Được, **Buổi 3**, làn B. Kho tri thức hôm nay dùng lại nguyên vẹn cho Quy trình (mục 2.1, Phụ lục F)                                                                                                                                     |
| Sao không chuyển hết sang Quy trình cho nhanh?                                        | Khoảng một nửa lớp cần chatbot (chăm sóc khách, nhân sự, wiki). Quy trình cũng khó hơn với người không lập trình vì phải thiết kế đầu vào, đầu ra, chọn biến. Học chung khái niệm, mỗi người chọn làn theo việc thật |
| Nhiều Agent trong một ứng dụng, tự chọn Agent nào làm việc nào?                 | Được, **Buổi 5** (Multi-Agent). Buổi 3 học bước đầu là Phân loại câu hỏi (mục 2.2)                                                                                                                                                      |
| Sao hôm nay không làm trên tài liệu của em?                                        | Dùng chung để cả lớp gặp cùng lỗi, so sánh được kết quả thí nghiệm. Buổi 3 làm trên tài liệu riêng; bài về nhà là dọn tài liệu đó                                                                                              |
| Tài liệu em chỉ 1–2 trang, có cần RAG không?                                       | Không bắt buộc. Tài liệu ngắn, ít thay đổi thì đưa vào Persona như Buổi 1 vẫn ổn. RAG đáng làm khi tài liệu dài, nhiều file, hoặc hay cập nhật                                                                                     |
| Agent tự lấy số từ phần mềm công ty (ERP, CRM) để làm báo cáo được không? | Trong khóa học: làm với **file Excel/CSV tải lên**. Kết nối thẳng phần mềm cần API, giới thiệu ở Buổi 4                                                                                                                                 |
| Đưa lên Telegram, Zalo, Fanpage được không?                                        | Telegram làm ở **Buổi 4**. Zalo OA và Fanpage là việc triển khai hệ thống, cần tài khoản doanh nghiệp; khóa học giới thiệu đường đi, không dạy chi tiết                                                                         |
| Agent đọc được file Excel, ảnh không?                                              | Kiến thức đọc tốt văn bản, PDF có chữ, Word. Excel nên chuyển thành câu; ảnh và PDF scan cần chuyển thành chữ trước                                                                                                                      |
| Tài liệu đổi thì làm sao?                                                           | Sửa file, nạp lại vào Kiến thức (xóa bản cũ). Không cần sửa Persona                                                                                                                                                                               |
| Có cần biết lập trình để làm RAG không?                                          | Không. Cả lớp vừa làm RAG mà không viết dòng code nào. Việc khó nhất là **dọn tài liệu**, đó là kỹ năng nghiệp vụ                                                                                                               |

## Phụ lục D — Xử lý sự cố trong lớp

| Sự cố                                         | Nguyên nhân thường gặp                    | Cách xử lý nhanh                            |
| ----------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| Không nhập DSL / nhân bản được           | Gói miễn phí tối đa 5 ứng dụng          | Xuất DSL ứng dụng nháp rồi xóa           |
| Không thêm được tài liệu                 | Gói miễn phí: 50 tài liệu, 50 MB          | Xóa tài liệu thử                           |
| Kiểm tra truy vấn chậm hoặc báo giới hạn | Cả lớp gọi cùng lúc trên gói miễn phí | Chờ 1 phút; giảm số câu thử              |
| Mô hình nhúng báo lỗi 429                  | Gói Gemini miễn phí giới hạn tốc độ    | Chờ 1 phút; nạp từng file một             |
| Không mở được file `.md`                 | Máy chưa gán chương trình mở            | Mở bằng Notepad, hoặc kéo thẳng vào Dify |

**Khi Dify sập quá 5 phút:** Phần 2 (dọn tài liệu) không cần Dify, làm trước. Giảng viên chiếu video demo Phần 3 quay sẵn; học viên làm Phần 3 ở nhà theo bảng 6.2.

## Phụ lục E — Thuật ngữ Buổi 2 (cho người không làm IT)

| Thuật ngữ                        | Nói với học viên                                       | Ví dụ đời thường                                                   | Trên Dify                           |
| ---------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------ |
| Hallucination (ảo giác)          | Agent tự tin nói điều sai                              | Sinh viên không biết nhưng vẫn đoán trôi chảy                   | —                                   |
| (Né)                              | Agent biết mình không biết nên từ chối, chuyển đi | Nhân viên mới chỉ biết nói "chị để lại số, em báo quản lý" | —                                   |
| Context window                     | Lượng chữ Agent đọc được trong một lần           | Cái bàn làm việc                                                     | —                                   |
| Token                              | Đơn vị chữ để tính tiền                            | Tính tiền theo số chữ, như đánh máy thuê                        | —                                   |
| RAG                                | Tìm – Kẹp – Trả lời                                  | Thi mở sách; thủ thư rút đúng trang                               | Truy xuất kiến thức + NGỮ CẢNH  |
| Knowledge Base                     | Tủ hồ sơ của Agent                                     | Tủ hồ sơ phòng hành chính                                          | Kiến thức                          |
| Embedding                          | Đặt câu chữ lên bản đồ ý nghĩa                   | Siêu thị xếp hàng cùng loại cạnh nhau                             | Mô hình nhúng                     |
| Vector                             | "Tọa độ" của một câu trên bản đồ ý nghĩa       | Tọa độ trên Google Maps                                              | —                                   |
| Vector Database                    | Tủ xếp theo ý nghĩa                                    | Thư viện xếp sách theo chủ đề                                     | Có sẵn trong Kiến thức           |
| Chunk                              | Một đoạn tài liệu, một ý trọn vẹn                 | Thẻ học bài (flashcard)                                               | Phân đoạn                         |
| Chunk overlap                      | Phần lặp giữa hai đoạn liền nhau                     | Băng keo dán mép hai trang                                            | Độ chồng lấp đoạn              |
| Top K                              | Mỗi câu hỏi rút ra mấy đoạn                         | Rút mấy tấm thẻ                                                      | Top K                                |
| Score threshold                    | Điểm tối thiểu để đoạn được dùng               | Điểm sàn khi lọc hồ sơ                                             | Ngưỡng điểm                      |
| Hit testing                        | Thử xem tủ rút ra đoạn nào                           | Thử hỏi thủ thư trước khi giao việc                               | Kiểm tra truy vấn                  |
| Keyword / Semantic / Hybrid search | Tìm theo chữ / theo ý / cả hai                         | Ctrl+F / thủ thư hiểu nghề / cả hai                                 | Toàn văn bản / Vector / Kết hợp |
| Prompt Chain                       | Chia việc thành nhiều bước nối nhau                  | Dây chuyền: bước trước đưa cho bước sau                        | Nhiều ô LLM (Buổi 3)              |
| GIGO                               | Rác vào, rác ra                                         | Tủ lộn xộn thì thủ thư rút nhầm                                  | —                                   |

## Phụ lục F — Nhu cầu học viên và lộ trình hai làn

Nguồn: phiếu khảo sát cuối Buổi 1 (22 học viên; 19 người đã ghi, 3 người để trống). Dùng để chiếu ở mục 2.1 và để giảng viên chuẩn bị Buổi 3–5.

### F.1. Phân nhóm theo nhu cầu

| Học viên             | Nhu cầu đã ghi                                                                       | Nhóm | Làn đề xuất                  |
| ---------------------- | --------------------------------------------------------------------------------------- | ----- | -------------------------------- |
| Nguyễn Đăng Khoa    | Chăm sóc khách hàng, up sell, cross sell, down sell                                 | A     | A                                |
| Nguyễn Tuyết Minh    | Tiếp nhận thông tin, chăm sóc khách hàng, upsell                                 | A     | A                                |
| Trần Xuân Tấn Đạt | Chăm sóc khách, trả lời tự động                                                 | A     | A                                |
| Trần Mạnh Dân       | Tiếp nhận thông tin, chăm sóc khách hàng                                         | A     | A                                |
| Đào Nghị Tấn       | Thư viện số, Wiki doanh nghiệp, CSKH                                                | A     | A                                |
| Vũ Ngọc Cao Tùng    | Chatbot nhân sự giải thích quyền lợi cho nhân viên                              | A     | A                                |
| Mai Thanh Đạt        | Cung cấp thông tin dữ liệu doanh nghiệp, CRM, thông tin sản xuất                | A + C | A                                |
| Lê Song Kim           | Báo cáo số liệu, đọc hiểu tài liệu, tra cứu thông tin sâu                   | A + B | Tự chọn                        |
| Phạm Văn Long        | Sale, báo cáo số liệu tự động, chăm sóc khách hàng tự động                | A + B | Tự chọn                        |
| Đặng Tấn Hoàng     | Sale, báo cáo số liệu tự động, chăm sóc khách hàng tự động                | A + B | Tự chọn                        |
| Hoàng Ngọc Thịnh    | Báo cáo KPI                                                                           | B     | B                                |
| Ngô Minh Đức        | Báo cáo KPI                                                                           | B     | B                                |
| Phùng Thị Xuân Minh | Báo cáo                                                                               | B     | B                                |
| Phan Thanh Huy Minh    | Báo cáo tồn kho, báo cáo bán hàng, phân tích thị trường, so sánh báo giá | B     | B                                |
| Từ Thị Yến Oanh     | Phân tích thị trường, xem báo cáo                                                | B     | B                                |
| Lê Việt Hùng        | Xử lý hồ sơ, phân tích thị trường                                              | B     | B                                |
| Trần Văn Phước     | Nhắc việc, quản lý quy trình, trợ lý ảo                                         | C     | B                                |
| Nguyễn Thành Nhơn   | Quản lý nhà trọ, điều độ vận tải                                              | C     | B (bản rút gọn, xem F.3)      |
| Đỗ Hữu Lộc         | Tự động đăng bài, chăm sóc Fanpage                                              | C     | B (soạn bài + duyệt, xem F.3) |
| Huỳnh Việt Cường   | (trống)                                                                                | —    | Hỏi lại                        |
| Nguyen Gia Hien        | (trống)                                                                                | —    | Hỏi lại                        |
| Ngô Hoàng Tuấn      | (trống)                                                                                | —    | Hỏi lại                        |

**Nhóm A** = hỏi đáp, chăm sóc khách, tra cứu (hợp chatbot). **Nhóm B** = báo cáo, phân tích (hợp Quy trình). **Nhóm C** = tự động hóa có kết nối hệ thống (Quy trình + công cụ).

Tổng: khoảng 10 người cần chatbot, khoảng 9 người cần Quy trình làm báo cáo, khoảng 4 người cần tự động hóa có kết nối. **Lớp chia khoảng đôi**, nên không chuyển 100% sang Quy trình.

### F.2. Lộ trình hai làn

| Buổi          | Phần chung (cả lớp)                                                                                                 | Làn A – Chatbot                                                                                            | Làn B – Quy trình                                                                                                                                              |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1** ✅ | Persona                                                                                                                | Chatbot                                                                                                      | Chatbot                                                                                                                                                           |
| **2**    | RAG, Kiến thức; **tài liệu chung Mộc An Spa**                                                               | Chatbot Mộc An có Kiến thức                                                                              | Chatbot Mộc An có Kiến thức                                                                                                                                   |
| **3**    | Canvas nhiều ô, rẽ nhánh, tự kiểm tra; **giới thiệu Quy trình**; **bắt đầu sản phẩm riêng** | Chatbot **Phân loại câu hỏi** (tư vấn / mua / khiếu nại / ngoài phạm vi), gợi ý bán thêm | **Quy trình đầu tiên:** tải file Excel/CSV → ô *Trình trích xuất tài liệu* → LLM phân tích → LLM kiểm tra → báo cáo. Không cần code |
| **4**    | Công cụ, API, Guardrails, minh bạch AI                                                                              | **Kết nối Telegram** (tài liệu đã có), chuyển cho người thật                                | Công cụ phân tích dữ liệu, biểu đồ; **kích hoạt theo lịch** (báo cáo sáng thứ Hai, nhắc việc)                                             |
| **5**    | Multi-Agent, đánh giá, đọc Nhật ký                                                                              | Lễ tân điều phối nhiều nhân viên tư vấn                                                            | Người viết báo cáo + người kiểm duyệt số liệu                                                                                                          |

**Cách vận hành từ Buổi 3:** giảng viên demo một lần trên ví dụ chung **Mộc An Spa**, gồm chatbot tư vấn (làn A) và Quy trình "báo cáo doanh thu tuần của spa" (làn B). Học viên làm trên **sản phẩm của mình** theo làn đã chọn. Đầu ra cuối khóa vẫn như Buổi 1 đã hứa: *mỗi người một nhân sự ảo chạy được, có link gửi đồng nghiệp*. Quy trình cũng xuất bản thành link web dạng biểu mẫu.

**Vì sao không chuyển hết sang Quy trình cho dễ dạy:**

|                                 | Chatbot                      | Quy trình                                                                                                                                       |
| ------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Thấy kết quả                 | Gõ câu hỏi, thấy ngay    | Phải thiết kế đầu vào, đầu ra, biến trước khi chạy                                                                                   |
| Với người không lập trình | Dễ: chủ yếu viết Persona | Khó hơn: khái niệm biến, nối dây, chọn đúng biến                                                                                      |
| Kinh nghiệm thực tế          | Buổi 1 chạy tốt           | Khi dựng thử quy trình Telegram, giảng viên vấp 8 lỗi nhỏ (chọn sai biến, gõ tay `{{text}}`, nhầm biến đầu vào và đầu ra…) |

Trên Dify, hai loại ứng dụng **dùng chung canvas và chung các ô**, nên dạy một ô là dùng được cho cả hai làn.

### F.3. Nhu cầu cần nói rõ phạm vi

| Nhu cầu                                                                    | Trong khóa học làm được đến đâu                                                                                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Báo cáo KPI, tồn kho, bán hàng (Thịnh, Đức, Huy Minh, Xuân Minh…) | Làm được với **file Excel/CSV tải lên**. Tự lấy số từ ERP, CRM cần kết nối API: giới thiệu ở Buổi 4                                                                                                                                                                                                                                                                      |
| Soạn và đăng bài Fanpage (Lộc)                                        | **Soạn bài + người duyệt + chạy theo lịch: trong khóa học** (làn B; Buổi 5 có ví dụ Người viết + Biên tập viên). **Tự đăng lên Fanpage** qua Graph API của Meta: hướng đi tự làm, làm thẳng trên Dify được bằng ô Yêu cầu HTTP (cần ứng dụng Meta, quyền đăng bài, mã truy cập của Page); khóa học không hướng dẫn kết nối |
| Quản lý nhà trọ, điều độ vận tải (Nhơn)                          | Cần cơ sở dữ liệu và lịch. Trong khóa làm bản rút gọn: tra cứu quy định, soạn tin nhắc tiền phòng, gợi ý điều xe từ file danh sách                                                                                                                                                                                                                                      |
| CRM (Mai Thanh Đạt)                                                       | Tra cứu file xuất từ CRM làm được (nạp vào Kiến thức). Kết nối CRM trực tiếp: Buổi 4, tùy CRM có API hay không                                                                                                                                                                                                                                                                |
| Nhắc việc (Phước)                                                       | Quy trình kích hoạt theo lịch + gửi tin Telegram: Buổi 3–4                                                                                                                                                                                                                                                                                                                                |
| Up sell, cross sell (Khoa, Tuyết Minh)                                     | Làn A, Buổi 3: thêm nhánh "khách đã chọn liệu trình → gợi ý thêm" và quy tắc trong Persona (không ép mua, đúng ưu tiên "tư vấn đúng nhu cầu")                                                                                                                                                                                                                         |

## Phụ lục G — Nguồn tham khảo

- Slide `AIAgent_B2.pdf` (29 slide); giáo trình Buổi 1 `AIAgent_B1_GiaoTrinh.pdf`; câu hỏi học viên trong `AIAgent_B1_Discussion.md`.
- Slide `AIAgent_B3.pdf` (Workflow, rẽ nhánh, bộ nhớ) và `AIAgent_B5.pdf` (Multi-Agent: Router – Worker – Reviewer), dùng cho phần giải đáp câu hỏi học viên.
- Kết quả chạy thật chatbot Mộc An Spa Buổi 1 (Gemini Flash-Lite, 23/10/2026), dùng cho demo mục 3.
- Dify plugin Gemini (mô hình nhúng `gemini-embedding-001`): https://github.com/langgenius/dify-official-plugins/tree/main/models/gemini
- Nhãn giao diện tiếng Việt lấy từ bộ dịch chính thức trong mã nguồn Dify (`web/i18n/locales/vi-VN`, tháng 10/2026).
- Liu và cộng sự — "Lost in the Middle: How Language Models Use Long Contexts" (2023): cơ sở cho ý "sót ở giữa".
- Lewis và cộng sự — "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" (2020): bài báo gốc về RAG.
- Tài liệu kết nối Telegram (dùng ở Buổi 4): [huongdan_connect_chat.md](huongdan_connect_chat.md), [huongdan_connect_chatbot_telegram.md](huongdan_connect_chatbot_telegram.md).
