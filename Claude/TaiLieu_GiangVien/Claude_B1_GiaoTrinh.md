# Claude · Buổi 1 — Giáo trình giảng viên theo từng slide

> **Học Viện Đào Tạo Công Nghệ MCI Việt Nam** · Khóa **Claude AI thực chiến cho người đi làm** · Giảng viên: **Văn Đức Ngọ** · Buổi 1 ngày **08/12/2026** · 150 phút · 26 slide
> Soạn 02/12/2026 sau khi **xem hình cả 26 trang** `Slide/MCI_Mastering_Claude_2026_Buoi_01.pptx.pdf`.

## Cách dùng tài liệu này

Mỗi slide có **ba khối**, theo thứ tự chuẩn bị của giảng viên:

| Khối | Là gì | Dùng để |
|---|---|---|
| 🖼 **Slide trông như thế nào** | Tiêu đề, các ý trái, hình bên phải, chỗ lệch chữ/hình | Biết trước học viên thấy gì; chỗ nào phải nói thêm hoặc sửa |
| 🗣 **Lời thoại** | Lời nói gần như nguyên văn, ngắn, giọng "bạn" | Luyện nói; đọc to khi tập dượt |
| 📚 **Kiến thức liên quan** | Khái niệm cần nắm, ví dụ, câu dễ bị hỏi, **nên đọc gì ở đâu** | Chuẩn bị chiều sâu để trả lời câu vặn |

**Phân vai với các tài liệu khác (không lặp lại):**
- Thao tác từng bước, bảng giờ, đáp án bài thực hành, prompt chép dán: xem [`Claude_B1_KichBan_DayDu.md`](Claude_B1_KichBan_DayDu.md). Giáo trình này chỉ trỏ tới.
- Lý thuyết nền: [`Claude_K0_LyThuyet.md`](Claude_K0_LyThuyet.md) (model làm việc thế nào), [`Claude_K1_LyThuyet.md`](Claude_K1_LyThuyet.md) (hệ sinh thái, giao diện), [`00_BanDo_LyThuyet.md`](00_BanDo_LyThuyet.md) (khối K2–K11).
- Ký hiệu: `[chưa kiểm chứng]` = chưa thử trên tài khoản thật hoặc chưa mở nguồn gốc. ⏱ = giờ theo bảng giờ của kịch bản (00:00 = lúc bắt đầu).

## Danh mục tài liệu để tìm đọc (mã nguồn dùng ở các slide)

**Độ tin cậy:** ✅ = đã tra 02/12/2026 qua tìm kiếm và thấy trang tồn tại với nội dung tương ứng · 📖 = từ trí nhớ của người soạn, **tìm bằng từ khóa và mở đọc trước khi trích với lớp**. Chưa mở đọc nguyên văn bất kỳ trang nào, trừ các trang đã đọc ở bản đồ lý thuyết (01/12).

| Mã | Tài liệu | Tìm ở đâu | Dùng cho | Tin cậy |
|---|---|---|---|---|
| **A1** | Anthropic · *Prompting best practices* (mục "Be clear and direct", "Use XML tags", vai trò, ví dụ nhiều mẫu, chuỗi prompt) | platform.claude.com/docs/en/build-with-claude/prompt-engineering/ (`be-clear-and-direct`, `use-xml-tags`) | Slide 9–13, 15 | ✅ |
| **A2** | Anthropic · *Reduce hallucinations* (cho phép nói "không biết", trích nguyên văn trước, kiểm lại) | platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations | Slide 3, 8, 11, 13, 20 | ✅ |
| **A3** | Anthropic · *AI Fluency: Framework & Foundations* (khung 4D: Delegation, Description, Discernment, Diligence; giấy phép CC BY-NC-SA 4.0) | anthropic.com/ai-fluency; khóa học trên Anthropic Academy và Coursera | Slide 1, 2, 8, 9, 13, 25 | ✅ |
| **A4** | Anthropic · *Prompt engineering interactive tutorial* (bài tập có đáp án, bằng Jupyter) | github.com/anthropics/prompt-eng-interactive-tutorial | Tự học prompt (slide 9–16) | ✅ (qua kết quả tìm kiếm, chưa mở) |
| **A5** | Anthropic · *Define success criteria and build evaluations* | docs trong mục "Test and evaluate" của platform.claude.com | Slide 13, 16, 20 | 📖 |
| **A6** | Trang chính thức: bảng giá, Projects, Skills, tải file, quyền riêng tư | claude.com/pricing · support.claude.com (xem danh sách ở Phụ lục của bản đồ lý thuyết) | Slide 5, 6, 17–19 | ✅ (đọc 01/12) |
| **A7** | Anthropic · *Models overview* và *Glossary* (token, cửa sổ ngữ cảnh) | platform.claude.com/docs/en/about-claude/ | Slide 3, 5 | 📖 |
| **B1** | Sharma và cộng sự (2023) · *Towards Understanding Sycophancy in Language Models* | arXiv, tìm theo tên bài | Slide 13, 15 (chiều theo người hỏi) | 📖 |
| **B2** | Huang và cộng sự (2023) · *Large Language Models Cannot Self-Correct Reasoning Yet* | arXiv, tìm theo tên bài | Slide 13, 15 (tự rà soát) | 📖 |
| **B3** | Madaan và cộng sự (2023) · *Self-Refine* | arXiv, tìm theo tên bài | Slide 15 (nháp → phản hồi → sửa) | 📖 |
| **B4** | Dell'Acqua và cộng sự (2023) · *Navigating the Jagged Technological Frontier* (nghiên cứu Harvard/BCG) | Harvard Business School, tìm theo tên bài | Slide 7, 8 (AI giỏi việc này, kém việc kia) | 📖 |
| **B5** | OWASP · *Top 10 for LLM Applications* (mục Prompt Injection) | owasp.org, tìm "OWASP Top 10 LLM" | Slide 6 (an toàn), Buổi 2 | 📖 |
| **B6** | NIST · *AI Risk Management Framework* | nist.gov, tìm "AI RMF" | Slide 8 (rủi ro) | 📖 |
| **C1** | *Pyramid Principle* (Barbara Minto) và nguyên tắc BLUF ("bottom line up front") | Sách của Minto; tìm "BLUF email" | Slide 23 | 📖 |
| **C2** | *Scrum Guide*, mục "Definition of Done" | scrumguides.org | Slide 13, 16 (tiêu chí chấp nhận) | 📖 |
| **C3** | Ma trận Eisenhower, time-boxing, "planning fallacy" (Kahneman & Tversky) | Sách *Thinking, Fast and Slow* (Kahneman); tìm "Eisenhower matrix" | Slide 24 | 📖 |
| **C4** | Mẫu phản hồi SBI (Situation–Behavior–Impact) | Center for Creative Leadership, tìm "SBI feedback" | Slide 25 | 📖 |
| **C5** | Vụ Moffatt kiện Air Canada (2024, chatbot đưa thông tin sai về chính sách giảm giá) và vụ *Mata v. Avianca* (2023, luật sư nộp án lệ do AI bịa) | Tìm theo tên vụ trên báo chí uy tín; **đọc tin gốc trước khi kể** | Slide 8 (ví dụ hậu quả) | 📖 |

---

# PHẦN 1 · TỔNG QUAN VÀ KIỂM CHỨNG (SLIDE 1–8)

## SLIDE 1 · Trang bìa ⏱ 00:00 · 1 phút

**🖼 Slide trông như thế nào**
Nền xanh đen. Trái: "BUỔI 01", tiêu đề lớn trắng **"TỔNG QUAN CLAUDE VÀ KỸ THUẬT VIẾT PROMPT (PROMPTING) THỰC CHIẾN"**; hai dòng đánh số: *01 Từ hỏi AI đến giao việc có tiêu chuẩn* · *02 Một Project Claude và ba sản phẩm ứng dụng ngay*. Phải: số "01" lớn, vòng tròn cam có biểu tượng khung chat, chữ "150 PHÚT". Chân trang có thanh tiến trình 6 buổi (buổi 1 sáng).

**🗣 Lời thoại**
> Chào các bạn. Hôm nay chỉ có một câu cần nhớ: **đừng hỏi Claude, hãy giao việc cho Claude, rồi kiểm tra như kiểm bài của một cộng sự mới.**
> Cuối buổi, mỗi bạn mang về ba thứ: một **prompt viết đủ sáu phần**, một **Project dùng lại được**, và **ba sản phẩm** làm bằng dữ liệu của công ty Sao Mai: biên bản họp, email, kế hoạch tuần. Mọi dữ liệu hôm nay là **dữ liệu giả**.

**📚 Kiến thức liên quan**
- **"Hỏi AI" khác "giao việc cho AI"** là trục của cả khóa. Khung học thuật tương ứng là **AI Fluency 4D**: *Delegation* (quyết định giao gì cho AI), *Description* (mô tả việc rõ), *Discernment* (đánh giá kết quả), *Diligence* (dùng có trách nhiệm). Buổi 1 phủ Description (slide 9–16) và Discernment (slide 8, 13, 25). **Đọc: A3.**
- **Năm nguyên tắc lặp lại cả khóa** (nhắc đầu mỗi buổi): không bịa, kết luận truy được về nguồn, chia chặng có Đạt/Không đạt, tách phát hiện khỏi xử lý, AI làm nháp người quyết định. Xem bản đồ lý thuyết, Phần 2.
- **Học viên:** người đi làm, có thể đã học n8n/Dify. Câu hỏi "khác n8n thế nào" sẽ đến sớm: *n8n đi theo sơ đồ node cố định; ở đây model quyết định bước làm theo hướng dẫn bằng lời, kết quả có thể khác giữa các lần.*
- **Chuẩn bị:** học viên đã nhận hướng dẫn tạo tài khoản và file thực hành trước 07/12 (kịch bản 0.2).

---

## SLIDE 2 · Vì sao cùng dùng Claude nhưng kết quả rất khác nhau? ⏱ 00:01 · 3 phút

**🖼 Slide trông như thế nào**
Nền sáng. Tiêu đề hai dòng. Trái: bốn ý đánh số 01–04: *Cùng một công cụ, khác cách giao việc · Yêu cầu chung chung tạo kết quả khó dùng · Yêu cầu rõ tạo kết quả có thể chỉnh sửa và dùng ngay · Khác biệt nằm ở giao việc, dữ liệu, tiêu chuẩn và kiểm tra*. Phải: hai thẻ **"Người dùng A: Yêu cầu chưa rõ"** (người đang nghĩ, dấu hỏi) và **"Người dùng B: Giao việc rõ"** (bảng kiểm tích xanh).
⚠ Slide không có kết quả thật của A và B. Giảng viên phải **mang kết quả DP1, DP2** (kịch bản 0.3).

**🗣 Lời thoại**
> Hai email này do **cùng một Claude** viết, cho cùng một việc: báo đổi giờ nhận hàng trả. Nếu phải gửi ngay, các bạn gửi bản nào? *(chờ)* Vì sao? *(ghi 2–3 lý do lên bảng, đúng lời học viên)*
> Những lý do các bạn vừa nói chính là **tiêu chuẩn**. Điều thú vị: người viết bản A **không hề được biết** những tiêu chuẩn đó. Khoảng phút thứ 35, mình sẽ mở hai câu lệnh ra cho các bạn xem.
> Khác biệt không nằm ở công cụ. Nằm ở **cái bạn đưa cho công cụ**.

**📚 Kiến thức liên quan**
- **Kỹ thuật dạy:** cho học viên **thấy trước, giải thích sau** (che phần prompt, chỉ để kết quả). Lý do học viên chọn bản B được ghi lại và đối chiếu ở slide 14.
- **Điều cần nói đúng:** đừng gọi trước bản A là "rác". Claude thường viết trôi chảy nhưng phải **tự điền** người nhận, ngày, giờ, hoặc để chỗ trống. Chỉ vào đúng những chỗ đó. `[chưa kiểm chứng: xem DP1 thật]`
- **Khái niệm:** *tiêu chuẩn ngầm* (điều người giao việc mong nhưng không viết ra). Đây là lý do bản A thiếu: Claude không thể đoán tiêu chuẩn ngầm. Xem K0 §2, hình ảnh "cộng sự mới".
- **Câu có thể bị hỏi:** *"Bản A có phải do model yếu không?"* → *"Cùng model. Khác ở chỗ được đưa gì."*
- **Tìm đọc:** A3 (phần Description: mô tả **sản phẩm**, **quy trình**, **cách hành xử** của AI); A1 mục "Be clear and direct", có "quy tắc vàng": đưa prompt cho một đồng nghiệp đọc, nếu họ bối rối thì Claude cũng sẽ bối rối `[mở kiểm nguyên văn]`.

---

## SLIDE 3 · Nguyên lý hoạt động của Claude: từ prompt đến câu trả lời ⏱ 00:04 · 2 phút

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái bốn ý: *01 Claude dự đoán câu trả lời dựa trên ngữ cảnh được cung cấp trong hội thoại · 02 Không tự truy cập dữ liệu công ty hay internet trừ khi được cấp qua Project/tài liệu đính kèm · 03 Câu trả lời phụ thuộc hoàn toàn vào chất lượng prompt và dữ liệu đầu vào · 04 Đây là lý do vì sao "giao việc rõ" quan trọng hơn "hỏi hay"*. Phải: sơ đồ bốn ô quanh biểu tượng chat: **Ngữ cảnh hội thoại · Project/tài liệu · Prompt + dữ liệu đầu vào · Giao việc rõ ràng**.
⚠ **Ý 02 và 03 nói quá** (xem hiệu chỉnh). Chiếu `B1_BangChieu.pdf` trang 1 thay cho ý 02 và 03.

**🗣 Lời thoại**
> Hình dung Claude như một **cộng sự mới, đọc rất nhiều, nhưng chưa từng làm ở công ty bạn**. Bạn ấy dùng ba nguồn. **Một:** kiến thức đã học, rộng nhưng có mốc dừng, có thể cũ, có thể nhớ nhầm. **Hai:** những gì đang có trong cuộc trò chuyện: câu lệnh, file, tài liệu của Project; đây là nguồn **quan trọng nhất cho công việc**. **Ba:** công cụ nếu được bật: tìm web, kết nối ứng dụng, chạy tính toán.
> Dữ liệu công ty bạn mà bạn không đưa, không nối, thì bạn ấy **không thấy**. Khi thiếu, bạn ấy có thể **đoán**, và câu đoán nghe vẫn rất trơn tru. Vì vậy giao việc rõ quan trọng hơn hỏi hay.
> *(Nói câu sửa slide):* Slide viết ngắn cho dễ nhớ. Chính xác hơn: không đưa, không nối thì không thấy; và đầu vào quyết định **phần lớn** chất lượng, không phải toàn bộ.

**📚 Kiến thức liên quan**
- **Đọc trước:** [`Claude_K0_LyThuyet.md`](Claude_K0_LyThuyet.md) §3 (token, cửa sổ ngữ cảnh, ba nguồn thông tin) và §8 (ngữ cảnh / memory / huấn luyện).
- **Khái niệm cần nắm:** *token*, *cửa sổ ngữ cảnh*, *kiến thức huấn luyện có mốc cắt*, *bịa (hallucination)*, *không tất định*. Nói bằng hình ảnh, không dùng thuật ngữ máy học.
- **Câu dễ bị hỏi:** *"Nó có học từ chat của tôi không?"* → phân biệt ba thứ: ngữ cảnh của chat (mất khi mở chat mới), memory (nếu bật, mang một số thông tin sang chat khác), dữ liệu huấn luyện (chuyện cài đặt quyền riêng tư, nói ở slide 6).
- **Ví dụ minh họa:** hỏi về một công ty không có thật, một lần tắt tìm web, một lần bật. Bài tự thử số 1 trong K0 §14.
- **Tìm đọc:** A2 (vì sao bịa và cách giảm); A7 (định nghĩa token, cửa sổ ngữ cảnh) `[chưa mở]`; Anthropic có bài nghiên cứu giải thích cơ chế "từ chối khi không biết" và bịa của model, tìm "Tracing the thoughts of a large language model" `[chưa mở; chỉ để hiểu sâu, không đưa lên lớp]`.

---

## SLIDE 4 · Mục tiêu và đầu ra của Buổi 1 ⏱ 00:06 · 1 phút

**🖼 Slide trông như thế nào**
Tiêu đề một dòng. Trái bốn ý: *Sử dụng Claude đúng cách · Viết prompt có cấu trúc · Làm việc với Claude qua nhiều vòng · Tạo Project phục vụ công việc*. Phải: vòng tròn chat lớn; bên dưới ba biểu tượng **Claude · Prompt · Nhiều vòng**.

**🗣 Lời thoại**
> Bốn mục tiêu, tương ứng bốn thứ mang về: biết Claude làm được gì và khi nào phải kiểm; một prompt đủ sáu phần; cách sửa qua nhiều vòng; và một Project dùng lại được. **Nửa đầu** buổi học cách giao việc, **nửa sau** làm việc thật.

**📚 Kiến thức liên quan**
- **Cách dạy:** đây là slide để **hứa đầu ra**, không giảng. Nối từng mục tiêu với phần của buổi: (1) slide 3–8 · (2) slide 9–14 · (3) slide 15–16 · (4) slide 17–20; thực hành 21–25.
- **Khái niệm "dạy theo đầu ra":** viết mục tiêu bằng việc học viên **làm được** (một prompt, một Project, ba sản phẩm), không bằng "hiểu về". Cách này giúp bạn quyết định cắt gì khi trễ giờ (kịch bản 0.5: không cắt slide 8, slide 20, slide 25).
- **Chuẩn bị:** xác nhận cả lớp đã đăng nhập được (hỏi giơ tay) trước slide 5.

---

## SLIDE 5 · Bản đồ hệ sinh thái Claude và các nhóm gói sử dụng ⏱ 00:07 · 3 phút

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái: *01 Claude Web, Desktop, Mobile và API · 02 Chọn gói theo nhu cầu sử dụng · 03 Gói thuê bao dùng giao diện có sẵn · 04 API phục vụ tích hợp kỹ thuật*. Phải: bốn biểu tượng **Web (trình duyệt) · Desktop (màn hình) · Mobile (điện thoại) · API (đám mây + bánh răng)**. **Không có giá và tên gói.**

**🗣 Lời thoại**
> Có bốn cửa vào. **Web, Desktop, Mobile** là ba cách để **người** dùng Claude; khóa này dùng chủ yếu trên máy tính. **API** là cửa để **phần mềm** gọi Claude, dành cho người làm kỹ thuật, và tính tiền riêng theo lượng dùng. Mua gói thuê bao **không** bao gồm việc dùng API thoải mái.
> Bản **Free** đủ để học hôm nay nhưng có giới hạn lượt. Có tính năng cần gói trả phí; quan trọng nhất với khóa là **Cowork ở Buổi 6**. Giá thay đổi, nên trước khi mua hãy xem trang giá chính thức.
> *Câu chốt:* Gói thuê bao là để người dùng. API là để phần mềm dùng. Hai khoản tiền khác nhau.

**📚 Kiến thức liên quan**
- **Đọc trước:** [`Claude_K1_LyThuyet.md`](Claude_K1_LyThuyet.md) §2 (hệ sinh thái), §3 (họ model), §4 (gói).
- **Khái niệm:** *gói thuê bao vs API*, *hạn mức dùng* (không phải "số tin cố định"), *họ model* (Haiku, Sonnet, Opus, Fable; việc đơn giản dùng model nhẹ).
- **Số liệu (đọc 01/12/2026, chưa thuế, mở lại sáng 08/12):** Free 0 USD; Pro 20/tháng (17 khi trả năm); Max/Ultra 100 / 200; Team ghế Standard 20 (năm) / 25 (tháng); Enterprise 20/ghế + phí dùng, tối thiểu 20 ghế. **Chỉ nói khi bị hỏi.** Tên bậc Max/Ultra và giá ghế Premium khác nhau giữa các bản chụp trang.
- **Câu dễ bị hỏi:** *"Mua Pro gọi API được không?"* → không, tính riêng. *"Hết lượt thì sao?"* → chờ mở lại, ghép cặp; soạn kỹ rồi mới gửi; đổi việc thì mở chat mới.
- **Chuẩn bị với MCI:** ai trả phí cho Buổi 6? (Phần 8 của bản đồ lý thuyết.) **Không khuyên cả lớp mua ngay hôm nay.**
- **Tìm đọc:** A6 (claude.com/pricing và các trang con), A7 (Models overview) `[chưa mở]`.

---

## SLIDE 6 · Hướng dẫn nhanh (Tour) giao diện Claude: học viên cần biết gì? ⏱ 00:10 · 5 phút

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái bốn ý: *01 New chat và khu vực nhập yêu cầu · 02 Model, công cụ và Upload file · 03 Projects, Instructions và Knowledge · 04 Styles, Artifacts và Settings*. Phải: sơ đồ bốn ô quanh nút chat: **New chat · Model & Tools · Projects · Artifacts & Settings**.
⚠ Slide ghi **Styles** nhưng hình không có ô Styles. Cần kiểm tài khoản thật (T1, 02/12).

**🗣 Lời thoại** (học viên **làm theo trên máy**)
> Mình không đi hết mọi nút. Mình tìm **bốn chỗ** sẽ dùng hôm nay. **Một:** nút chat mới; *đổi việc thì mở chat mới* để bối cảnh không lẫn. **Hai:** ô nhập và nút thêm file; đính kèm thử một file rồi gỡ. **Ba:** mục Projects; sau giải lao mình dùng. **Bốn:** Settings, phần quyền riêng tư.
> **Trước khi đưa bất cứ thứ gì lên**, tự hỏi: tài liệu này mình có được phép đưa ra ngoài không? Dữ liệu khách hàng, lương, hợp đồng, mật khẩu: theo đúng quy định công ty bạn. Không chắc thì không đưa. Với tài khoản cá nhân, trong cài đặt có lựa chọn cho hay không cho dùng cuộc trò chuyện để cải thiện model; các bạn tự xem, tự chọn. **Tắt lựa chọn đó không có nghĩa là được đưa dữ liệu mật lên.** Hôm nay chỉ dùng dữ liệu giả của Sao Mai.
> *(Nếu không thấy Styles):* Slide ghi Styles; trên tài khoản mình không thấy mục này. Muốn chỉnh văn phong thì dùng hướng dẫn cá nhân, hướng dẫn của Project, hoặc Skill.

**📚 Kiến thức liên quan**
- **Đọc trước:** [`Claude_K1_LyThuyet.md`](Claude_K1_LyThuyet.md) §5 (thành phần giao diện), §6 (quyền riêng tư).
- **Khái niệm:** *chat mới = bối cảnh mới*; *Instructions* (cách làm) vs *Knowledge* (tài liệu); *Artifacts* (khung bên cạnh); *memory* (nếu bật, làm kết quả khác giữa các người).
- **Chuẩn bị:** dùng **cửa sổ và tài khoản riêng cho lớp**; xóa memory và hướng dẫn cá nhân của tài khoản demo (kịch bản 0.2).
- **Quyền riêng tư, điều cần nắm nếu bị hỏi:** Free/Pro/Max có lựa chọn; Team/Enterprise/API không áp dụng cùng cách. Thời gian lưu thay đổi theo lựa chọn (5 năm hay 30 ngày). **Mở trang gốc đọc trước khi nói số** (nguồn chỉ qua tìm kiếm). Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, hiệu lực 01/01/2026 `[chưa kiểm chứng, đọc bản chính thức]`.
- **Dữ liệu nội bộ của tài liệu:** `Slide/DATA/` chứa instruction có vẻ của người thật. **Không chiếu, không phát.**
- **Tìm đọc:** A6 (support.claude.com: Projects, tải file, quyền riêng tư); B5 (prompt injection, sẽ dùng ở Buổi 2).
- **Co giãn nếu trễ:** bỏ phần Model & Tools và Artifacts, giữ quyền riêng tư.

---

## SLIDE 7 · Claude làm tốt những công việc nào? ⏱ 00:15 · 2 phút

**🖼 Slide trông như thế nào**
Trái: *01 Soạn thảo và biến đổi nội dung · 02 Tóm tắt và tổng hợp · 03 Phân tích và đề xuất · 04 Hỗ trợ tư duy*. Phải: nút trung tâm, bốn ô quanh: **Soạn thảo · Biến đổi · Tổng hợp · Phân tích**; chữ cam "Tư duy" ở trên.

**🗣 Lời thoại**
> Mỗi người nghĩ một việc **tuần này mình đã làm**. Nó thuộc nhóm nào trong bốn nhóm? *(gọi 3 người)*
> Bốn nhóm này bao được phần lớn việc văn phòng. Nhưng cũng cần biết chỗ phải **cẩn thận**: số liệu mà không cho tính bằng công cụ, thông tin rất mới khi không tìm web, trích dẫn và điều khoản pháp luật, và mọi thứ nội bộ mình chưa đưa vào. Những chỗ đó **không phải cấm dùng, mà là phải kiểm**.

**📚 Kiến thức liên quan**
- **Khái niệm quan trọng: "biên giới lởm chởm" (jagged frontier).** AI làm rất tốt việc này và kém bất ngờ ở việc tưởng dễ hơn. Nghiên cứu Harvard/BCG cho thấy người dùng tin AI cả ở việc nằm ngoài sức nó thì kết quả **tệ hơn** người không dùng. Ý cho lớp: *đừng đoán việc nào Claude làm được, hãy thử và kiểm.* **Đọc: B4** `[mở nguyên văn trước khi trích số]`.
- **Ví dụ cho từng nhóm (Sao Mai):** soạn email báo đổi giờ · tóm tắt biên bản họp · đề xuất cách xếp lịch tuần · hỏi ngược "phương án này có điểm yếu nào?".
- **Việc làm chưa tốt (slide không nêu):** tính nhẩm bảng dài; thông tin quá mới; trích dẫn, điều luật; dữ liệu nội bộ chưa đưa; việc cần xác minh với thế giới thật. Xem K0 §9.
- **Cách dùng câu hỏi lớp:** nếu việc của học viên không thuộc nhóm nào, hỏi tiếp *"phần nào có thể chuyển thành soạn, tóm, phân tích hay phản biện?"*.

---

## SLIDE 8 · Khi nào bắt buộc phải kiểm tra lại kết quả? ⏱ 00:17 · 3 phút · **không cắt**

**🖼 Slide trông như thế nào**
Tiêu đề một dòng, biểu tượng tích ở góc phải. Trái: *01 Claude có thể trả lời thuyết phục nhưng vẫn sai · 02 Kiểm tra tên, ngày, số liệu, chính sách và nội dung gửi ngoài · 03 Mức kiểm tra tăng theo rủi ro · 04 AI tạo bản nháp; con người phê duyệt*. Phải: nhãn "**04 THÀNH PHẦN**", bốn thẻ: **Rủi ro thấp · Rủi ro trung bình · Rủi ro cao · Con người phê duyệt**.
⚠ Nhãn "04 thành phần" lệch: thực chất là **ba mức rủi ro và một chốt chặn**. Khi giảng nói "ba mức và một chốt chặn".

**🗣 Lời thoại**
> Điều nguy hiểm nhất không phải là Claude sai. Mà là **sai với giọng rất chắc chắn**, nên mình không nghi.
> Kiểm bao nhiêu thì đủ? Hỏi hai câu: **sai thì hậu quả thế nào**, và **chỗ này dễ sai không**. Gợi ý tên bản tin nội bộ: đọc lướt. Email gửi khách có ngày giờ: đối chiếu từng con số. Điều khoản hợp đồng, báo cáo gửi ban giám đốc: đối chiếu nguồn gốc và phải có **người có thẩm quyền duyệt**.
> Năm thứ **luôn** kiểm: tên người, ngày giờ, con số, chính sách, và mọi thứ gửi ra ngoài.
> *Câu chốt:* Rủi ro bằng hậu quả nếu sai nhân với khả năng sai. **Người ký tên là người chịu trách nhiệm.**

**🖥 Hỏi lớp (giơ 1, 2 hoặc 3 ngón):** (1) gợi ý 10 tiêu đề bản tin nội bộ → 1; (2) email báo khách lùi ngày giao → 2 hoặc 3; (3) tóm tắt điều khoản phạt hợp đồng để sếp quyết định → 3. Chiếu `B1_BangChieu.pdf` trang 2.

**📚 Kiến thức liên quan**
- **Khái niệm:** *quản trị rủi ro = hậu quả × khả năng*; *con người trong vòng lặp (human-in-the-loop)*; *kiểm độc lập* (tự rà soát không bằng kiểm độc lập; K4). **Đọc: B6** (khung quản trị rủi ro AI của NIST, để biết ngôn ngữ doanh nghiệp), A3 (Discernment, Diligence).
- **Ví dụ thật có thể kể (tra tin gốc trước, kể ngắn):** vụ Moffatt kiện Air Canada (2024): chatbot đưa thông tin sai về chính sách, công ty phải chịu trách nhiệm; vụ *Mata v. Avianca* (2023): luật sư nộp án lệ do AI bịa. Bài học: **người dùng, không phải AI, chịu trách nhiệm.** **Đọc: C5** `[kiểm tin gốc, không kể từ trí nhớ]`.
- **Cách giảm bịa (nói ở slide 11, 13):** cho phép nói "chưa xác định", yêu cầu trích nguyên văn, đưa tài liệu, rồi vẫn kiểm. Không loại trừ 100%. **Đọc: A2.**
- **Dễ bị hỏi:** *"Claude có cho biết khi nó không chắc không?"* → có thể nếu được yêu cầu và cho phép, nhưng không thể coi việc nó **không** nói là nó chắc.
- **Lỗi slide:** nhãn "04 thành phần". Nếu bị hỏi: *"Hình chưa khớp chữ, mình nói ba mức và một chốt chặn."*

---

# PHẦN 2 · VIẾT PROMPT (SLIDE 9–16)

> **Cách dạy phần này:** không giảng rời từng slide. Mở một tài liệu trống trên màn hình, **xây dần một prompt** qua slide 9–13 bằng chính việc demo, rồi chạy nó ở slide 14. Nội dung prompt DEMO nằm trong `B1_Prompt_ChepDan.txt` và kịch bản (slide 9–15).

## SLIDE 9 · Prompt không phải câu hỏi, mà là một bản giao việc ⏱ 00:20 · 3 phút

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái: *01 Ai thực hiện và cần hoàn thành việc gì? · 02 Dựa trên thông tin nào? · 03 Sản phẩm cuối cùng trông như thế nào? · 04 Khi nào sản phẩm được coi là đạt?* Phải: bốn ô **Yêu cầu chưa rõ · Bàn giao việc rõ · "5 câu hỏi" · "Tiêu chuẩn dst"**.
⚠ Hình ghi "**5** câu hỏi" trong khi chữ có **4**, và "**dst**". Bỏ qua hình, nói theo 4 câu.

**🗣 Lời thoại**
> *(Gõ lên tài liệu trống, chữ to:* "Viết email báo đổi giờ nhận hàng trả.")
> Giả sử bạn nói đúng câu này với một bạn thực tập mới vào hôm qua. Bạn ấy sẽ hỏi lại gì? *(ghi câu hỏi của lớp: gửi ai, đổi mấy giờ, từ ngày nào, vì sao…)*
> Các câu hỏi đó rơi vào **bốn nhóm** trên slide: **ai làm việc gì, dựa vào thông tin nào, sản phẩm trông ra sao, thế nào là đạt**. Người thật sẽ hỏi lại. Claude có thể hỏi lại, nhưng cũng có thể **tự điền** rồi làm luôn.
> *Câu chốt:* Prompt là tờ giao việc. Đưa nó cho một đồng nghiệp mới mà họ làm được thì Claude cũng dễ làm được.

**📚 Kiến thức liên quan**
- **Khái niệm:** *bản giao việc (brief)*; *tiêu chuẩn ngầm*; *Description* trong khung 4D, gồm mô tả **sản phẩm** (đầu ra, định dạng, người nhận, giọng văn), **quy trình** (làm theo cách nào), **cách hành xử** của AI (hỏi lại, nói không biết). **Đọc: A3.**
- **"Quy tắc vàng" của Anthropic:** đưa prompt cho một đồng nghiệp ít bối cảnh đọc; họ bối rối thì Claude cũng vậy. **Đọc: A1 (Be clear and direct)** `[mở kiểm nguyên văn]`.
- **Ví dụ để so:** "Viết email báo đổi giờ nhận hàng trả" (thiếu: gửi ai, giờ nào, vì sao, ai làm gì) và bản đủ bốn nhóm ở slide 11–13.
- **Dạy kỹ:** để học viên **tự nêu câu hỏi** trước, rồi mới gán nhãn bốn nhóm. Học viên thấy mình đã biết điều này.

---

## SLIDE 10 · Công thức prompt sáu thành phần ⏱ 00:23 · 3 phút

**🖼 Slide trông như thế nào**
Trái bốn ý: *01 Vai trò → Mục tiêu → Bối cảnh · 02 Dữ liệu → Đầu ra → Tiêu chí · 03 Đầu ra quy định cách trình bày · 04 Tiêu chí quy định điều kiện chấp nhận*. Phải: sáu thẻ xanh đậm nối bằng mũi tên cam, **01 Vai trò · 02 Mục tiêu · 03 Bối cảnh · 04 Dữ liệu · 05 Đầu ra · 06 Tiêu chí**.
Chiếu `B1_BangChieu.pdf` trang 3 và **giữ** đến hết slide 13.

**🗣 Lời thoại**
> Bốn câu hỏi vừa rồi, tách kỹ hơn thành **sáu ô**. Bốn ô đầu giúp Claude **hiểu đúng**: vai trò, mục tiêu, bối cảnh, dữ liệu. Hai ô sau giúp mình **kiểm được**: đầu ra và tiêu chí.
> Sáu ô này là **danh sách kiểm tra**, không phải mẫu bắt buộc. Việc nhỏ không cần đủ sáu. Việc quan trọng thì rà đủ sáu xem có thiếu ô nào.
> *(Cho lớp đọc to một lần):* Vai trò, Mục tiêu, Bối cảnh, Dữ liệu, Đầu ra, Tiêu chí.

**📚 Kiến thức liên quan**
- **Khái niệm: "sáu thành phần" là cách tổ chức của khóa**, không phải chuẩn của Anthropic. Có nhiều khung tương tự (RTF, CO-STAR, CRISPE). Nếu học viên mang khung khác tới, trả lời: *"Khung nào cũng được; sáu ô này là danh sách kiểm tra."* Anthropic không quy định một danh sách cố định mà đưa ra các kỹ thuật (rõ ràng, vai trò, ví dụ, thẻ XML, chuỗi prompt). **Đọc: A1.**
- **Thẻ XML để tách dữ liệu:** `<tai_lieu>…</tai_lieu>` giúp Claude phân biệt hướng dẫn với dữ liệu, tránh nhầm khi dán văn bản dài. **Đọc: A1 (Use XML tags).** Dùng ở slide 11–12 khi cần.
- **Lưu ý:** tài liệu dài đặt **trước**, câu hỏi **sau**; yêu cầu trích đoạn trước khi kết luận. **Đọc: A1, A2.**
- **Tự học thêm:** làm bài tập trong A4 (prompt interactive tutorial) `[chưa mở]`.
- **Hỏi vặn:** *"Dài hơn có luôn tốt hơn?"* → không; đủ và rõ, không mâu thuẫn. *"Viết tiếng Anh có tốt hơn?"* → không khẳng định; thử trên đúng việc của lớp (K2).

---

## SLIDE 11 · Bốn thành phần tạo đúng ngữ cảnh ⏱ 00:26 · 3 phút

**🖼 Slide trông như thế nào**
Trái: *01 Vai trò đủ cụ thể để phục vụ nhiệm vụ · 02 Mục tiêu dùng động từ rõ ràng · 03 Bối cảnh trả lời ai dùng, dùng để làm gì và điều đã xảy ra · 04 Dữ liệu nói rõ điều phải dùng, không suy diễn, còn thiếu và nguồn ưu tiên*. Phải: bốn ô **Vai trò (tai nghe) · Mục tiêu (bia) · Bối cảnh (cân) · Dữ liệu (tài liệu + CSDL)**.

**🗣 Lời thoại** *(thêm từng khối vào tài liệu đang xây ở slide 9)*
> **Vai trò:** đủ cụ thể cho việc này. "Chuyên gia hàng đầu" không giúp bằng "chuyên viên vận hành viết cho nhóm kinh doanh", vì câu sau cho biết viết cho ai.
> **Mục tiêu:** bắt đầu bằng **động từ**, và nói **để người đọc làm được gì**.
> **Bối cảnh:** ai dùng, dùng làm gì, chuyện gì đã xảy ra. Mẹo hay nhất: nói **vì sao**. Biết người nhận đọc trên điện thoại thì Claude tự hiểu phải ngắn.
> **Dữ liệu:** có bốn ý: **được dùng gì, không được suy diễn gì, còn thiếu gì, nguồn nào ưu tiên**. Để ý dòng "chưa quyết định". Nếu mình không viết ra, Claude rất có thể tự nghĩ ra một cách xử lý nghe rất hợp lý, và nhóm kinh doanh sẽ hứa với khách theo đó.

**📚 Kiến thức liên quan**
- **Khái niệm:** *role prompting* (gán vai) hiệu quả nhờ **thu hẹp giọng và phạm vi**, không nhờ "làm Claude giỏi hơn". **Đọc: A1** (mục về vai trò) `[mở kiểm]`. Câu tự kiểm tra: "Đóng vai chuyên gia" có làm Claude giỏi hơn không? Tự thử trên việc của lớp.
- **Lý do của yêu cầu:** nói *vì sao* giúp model khái quát đúng hơn ("ngắn vì đọc trên điện thoại" tốt hơn "ngắn"). **Đọc: A1.**
- **Nói điều cần làm, không chỉ cấm:** "Viết bằng đoạn văn ngắn" tốt hơn "đừng dùng gạch đầu dòng". **Đọc: A1.**
- **Ô Dữ liệu và bịa:** "chỉ dùng thông tin dưới đây", "chưa quyết định…", "thiếu thì ghi `[cần xác nhận]`". Đây là cách giảm bịa thực dụng nhất trong buổi. **Đọc: A2** ("cho phép nói không biết").
- **Ví dụ minh họa:** prompt DEMO có ngày 15/12/2026, giờ 16:00 (trước đây 17:00), dòng "chưa quyết định cách xử lý hàng trả đến sau 16:00". Học viên sẽ thấy Claude **không** tự bịa cách xử lý khi có dòng này.

---

## SLIDE 12 · Chuẩn hóa dữ liệu đầu vào để Claude soạn đúng văn phong ⏱ 00:29 · 2 phút

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái: *01 Cung cấp văn bản mẫu để Claude học đúng giọng văn công ty · 02 Đưa quy định, quy trình nội bộ làm căn cứ thay vì để Claude tự suy đoán · 03 Một bộ dữ liệu chuẩn dùng lại được cho nhiều prompt khác nhau · 04 Không có mẫu → nêu rõ để Claude hỏi lại thay vì tự bịa văn phong*. Phải: bốn ô **Văn bản mẫu · Quy định, quy trình · Bộ dữ liệu chuẩn · Không có mẫu → hỏi lại**.

**🗣 Lời thoại**
> Tả "viết chuyên nghiệp, thân thiện" thì mỗi người hiểu một kiểu. Đưa **một, hai email mẫu đã được duyệt** thì Claude bắt được độ dài, cách xưng hô, cách mở và kết.
> Cẩn thận: Claude **bám mẫu khá sát**. Mẫu có lỗi thì lỗi cũng được học theo. Chọn mẫu cho kỹ.
> Mẫu và quy định dùng lại nhiều lần thì không nên dán mỗi lần; chỗ cất chúng là **Project**, sau giải lao ta làm. Chưa có mẫu thì thêm một câu: *"Nếu chưa rõ văn phong, hãy hỏi tôi trước khi viết."*
> *Câu chốt:* Muốn đúng giọng công ty, đừng tả giọng. Hãy đưa mẫu.

**📚 Kiến thức liên quan**
- **Khái niệm:** *few-shot / multishot prompting* (học từ ví dụ trong prompt); model **bắt chước cả điểm yếu của mẫu**. Chọn ví dụ đa dạng, đúng, vừa đủ. **Đọc: A1** (mục ví dụ nhiều mẫu) `[mở kiểm]`.
- **Tách mẫu khỏi lệnh:** đặt mẫu trong thẻ (ví dụ `<mau_email>`) để Claude không nhầm mẫu là việc cần làm. **Đọc: A1 (XML tags).**
- **Chuẩn dữ liệu của lớp:** `Quy_dinh_van_phong.docx`, `Email_mau.docx`, `Quy_trinh_lam_viec_tuan.docx` trong `B1/HocVien/Project_Knowledge/`. Slide này nối trực tiếp tới slide 18–19.
- **Cách làm "Claude hỏi lại":** thêm câu "nếu thiếu thông tin quan trọng, hãy hỏi tôi tối đa 3 câu trước khi viết". **Đọc: A1** (làm rõ yêu cầu) `[mở kiểm]`.
- **Ngoài đời:** nhiều công ty gom văn bản mẫu, quy định giọng thương hiệu vào một "bộ quy chuẩn ngôn ngữ" (tone of voice guide). Có thể kể một ví dụ quen thuộc.

---

## SLIDE 13 · Hai thành phần kiểm soát chất lượng ⏱ 00:31 · 4 phút · **phần hay lẫn nhất**

**🖼 Slide trông như thế nào**
Trái: *01 Yêu cầu đầu ra quy định cách trình bày · 02 Tiêu chí đánh giá quy định điều kiện chấp nhận · 03 Dùng danh sách kiểm tra trước khi sử dụng · 04 Yêu cầu Claude tự đối chiếu và sửa điểm chưa đạt*. Phải: bốn thanh tích xanh: **Yêu cầu đầu ra · Tiêu chí đánh giá · Danh sách kiểm tra · Tự đối chiếu**. Chiếu `B1_BangChieu.pdf` trang 4.

**🗣 Lời thoại**
> **Đầu ra là trông thế nào. Tiêu chí là thế nào thì được nhận.** *(Trò chơi 1 phút, lớp hô "đầu ra" hay "tiêu chí":* "Có tiêu đề và 3 đoạn" → đầu ra; "Không có thông tin ngoài dữ liệu đã cho" → tiêu chí; "Dài tối đa 120 từ" → đầu ra, có thể dùng để kiểm; "Người đọc biết phải làm gì và trước ngày nào" → tiêu chí; "Bảng 4 cột" → đầu ra; "Không hứa điều chưa duyệt" → tiêu chí.)
> *(Thêm hai ô cuối vào prompt đang xây.)* Câu cuối, bảo Claude **tự đối chiếu**, thường giúp bản nháp tốt hơn. Nhưng nhớ: **tự chấm bài không thay được người chấm.** Cùng một người viết và chấm thì dễ bỏ sót đúng cái đã sót. Bạn vẫn là người kiểm cuối.

**📚 Kiến thức liên quan**
- **Khái niệm cần phân biệt:** *đầu ra* (hình thức: cấu trúc, độ dài, định dạng) vs *tiêu chí* (điều kiện đạt, **kiểm được bằng có/không**). Tiêu chí tốt có tên gọi trong quản lý dự án là **tiêu chí chấp nhận / Definition of Done**. **Đọc: C2**, A5.
- **Tiêu chí kiểm được có/không** (dùng lại ở slide 16): "Kế hoạch hợp lý" ✗; "Không ngày nào vượt số giờ làm việc" ✓. 
- **Vì sao tự đối chiếu không đủ:** nghiên cứu cho thấy model **khó tự sửa lỗi suy luận** nếu không có tín hiệu bên ngoài, đôi khi còn sửa đúng thành sai. Kết hợp với **xu hướng chiều theo người hỏi** (hỏi "đúng không?" thì dễ nhận "đúng"). **Đọc: B2, B1** `[mở nguyên văn trước khi trích]`. Cách nói với lớp: *"Tự đối chiếu theo tiêu chí giúp bắt lỗi dễ thấy; không thay người kiểm độc lập."*
- **Khi nào "kiểm độc lập":** chat mới, hoặc người khác (đánh giá chéo, slide 25). Xem K4.
- **Hai lỗi hay gặp của học viên:** (1) nhét tiêu chí vào ô Đầu ra; (2) viết tiêu chí mơ hồ ("chuyên nghiệp", "đầy đủ"). Chữa bằng câu hỏi: *"Có kiểm được bằng có hay không không?"*

---

## SLIDE 14 · Minh họa: từ prompt yếu đến đầu ra có thể sử dụng ⏱ 00:35 · 8 phút · demo

**🖼 Slide trông như thế nào**
Biểu tượng màn hình có nút phát. Trái: *01 Vòng 1: Prompt yếu · 02 Vòng 2: Prompt sáu thành phần · 03 So sánh theo dữ liệu, người nhận, giọng văn và hành động · 04 Prompt có cấu trúc chỉ cần rà soát trước khi dùng*. Phải: bốn thẻ nối mũi tên: **Prompt yếu → Prompt 6 thành phần → Đầu ra → So sánh**.
⚠ "Chỉ cần rà soát" nói quá; xem lời thoại.

**🗣 Lời thoại**
> *(Chat mới, dán prompt yếu, chạy.)* Cùng lớp tìm: Claude **tự điền** gì? Giờ và ngày từ đâu ra?
> *(Chat mới, dán prompt đã xây ở slide 9–13, chạy, chấm theo bảng.)* Đừng hỏi "hay chưa". Hỏi từng câu: có thông tin nào **không nằm trong ô Dữ liệu** không? Có đúng viết cho nhóm kinh doanh không? Giọng ngắn, rõ, không cảm thán? Biết làm gì, trước ngày nào? Đạt từng tiêu chí không? Chỗ nào không đạt, mình **chỉ ra được** là không đạt cái gì.
> *(Mở lại DP1, DP2 ở slide 2.)* Đây là hai câu lệnh đã tạo ra hai bản các bạn chọn đầu giờ.
> Slide ghi "chỉ cần rà soát": thường chỉ cần sửa ít, **nhưng không đảm bảo**. Có khi vẫn phải thêm một, hai vòng. Kết quả của mình có thể khác ảnh, và của các bạn cũng khác nhau: vì vậy ta **chấm theo tiêu chí**, không so từng chữ.

**📚 Kiến thức liên quan**
- **Khái niệm:** *không tất định* (cùng prompt, kết quả có thể khác); *đánh giá theo tiêu chí* thay vì cảm tính; *A/B so sánh* trên cùng việc. Xem K0 §5.
- **Kỹ thuật dạy:** nếu prompt tốt cho kết quả **chưa đạt**, **đừng giấu**: đó là vật liệu cho slide 15. Chụp màn hình dự phòng (DP1, DP2).
- **Đánh giá có hệ thống:** bảng chấm 5 dòng chính là một **bộ đánh giá nhỏ (eval)**. Trong sản xuất người ta chạy nhiều lần, nhiều đầu vào. **Đọc: A5** `[chưa mở]`.
- **Chuẩn bị:** chạy trước 3 lần để biết biên độ dao động; ghi lại.
- **Lưu ý bản quyền dữ liệu:** dữ liệu demo nằm ngay trong prompt, **không trùng** bài thực hành.
- **Co giãn:** trễ thì bỏ bước chạy prompt yếu, dùng ảnh DP1.

---

## SLIDE 15 · Viết prompt nhiều vòng: bản nháp (Draft) → Đánh giá → Tinh chỉnh (Refine) ⏱ 00:43 · 2 phút

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái: *Vòng 1: Bản nháp · Vòng 2: Đánh giá · Vòng 3: Tinh chỉnh · Vòng 4: Kiểm tra lần cuối*. Phải: bốn thẻ có mũi tên cam: **Bản nháp (bút) → Đánh giá (bảng kiểm) → Tinh chỉnh (cờ lê) → Kiểm tra lần cuối (kính lúp)**.

**🗣 Lời thoại** *(nói trên chính chat demo)*
> Bốn vòng: **nháp, đánh giá, tinh chỉnh, kiểm lần cuối**. *(Dán prompt đánh giá, xem bảng; rồi dán prompt tinh chỉnh.)* Để ý mình yêu cầu đánh giá **mà chưa viết lại**. Nếu bảo "sửa cho hay hơn", Claude có thể đổi cả những chỗ đang đúng. Chỉ ra lỗi trước, sửa đúng chỗ sau. Vòng cuối là **mắt người**: đối chiếu ngày, giờ với dữ liệu gốc.
> Nếu hội thoại đã quá dài, lan sang nhiều việc, thì **mở chat mới** với một prompt đã gom đủ.
> *Câu chốt:* Đánh giá là đối chiếu **tiêu chí**, không phải hỏi "ổn chưa".

**📚 Kiến thức liên quan**
- **Khái niệm:** *chuỗi prompt (prompt chaining)*: chia việc thành các bước, mỗi bước dùng đầu ra đã duyệt của bước trước. **Đọc: A1** (mục chuỗi prompt). Chuỗi này nối thẳng với Buổi 2 (Lập bản đồ → Trích xuất → So sánh → Tổng hợp).
- **Nghiên cứu nền:** vòng *nháp → phản hồi → sửa* (Self-Refine) cải thiện kết quả khi phản hồi **cụ thể**. **Đọc: B3** `[mở nguyên văn]`. Kết hợp cảnh báo ở slide 13: phản hồi mơ hồ ("ổn chưa?") ít giá trị. **B1, B2.**
- **Vì sao chia hai bước đánh giá/tinh chỉnh:** tránh "viết lại cả bài" làm hỏng phần đúng; giữ **dấu vết thay đổi** (biết cái gì được sửa).
- **Chat quá dài:** ngữ cảnh bị loãng, tốn lượt (K0 §3.3). Cách xử lý: dán lại bản tóm tắt vào chat mới.
- **Dễ bị hỏi:** *"Mấy vòng là đủ?"* → đến khi tiêu chí đều đạt và bạn kiểm được; thường 2–3 vòng; việc quan trọng thì thêm vòng người kiểm.

---

## SLIDE 16 · Bài tập nhanh: nâng cấp một prompt thực tế ⏱ 00:45 · 8 phút

**🖼 Slide trông như thế nào**
Trái: *01 Yêu cầu ban đầu: Lập kế hoạch công việc tuần sau · 02 Hoàn thiện vai trò, mục tiêu và bối cảnh · 03 Bổ sung dữ liệu đầu vào và yêu cầu đầu ra · 04 Đặt tiêu chí kiểm tra kế hoạch*. Phải: lại sáu thẻ **Vai trò … Tiêu chí** (giống slide 10).

**🗣 Lời thoại**
> Mở phụ lục E, khung 6 ô. Điền cho việc **của chính bạn** hoặc của nhân vật Thư. **Đừng đưa dữ liệu thật nhạy cảm.** Bạn có 4 phút: điền và chạy **một vòng**. Sau đó đổi cho bạn bên cạnh, chỉ ra **một ô yếu nhất**.
> Gợi ý khi chấm ô Tiêu chí: **kiểm được bằng có/không** hay chưa? "Kế hoạch hợp lý" chưa đạt; "Không ngày nào vượt số giờ làm việc" thì đạt.
> *(Chuyển ý)* Các bạn vừa gõ khá nhiều bối cảnh. Ngày mai làm lại việc khác, chẳng lẽ gõ lại từ đầu? Sau giải lao: Project. Mình bắt đầu lại đúng mười phút nữa.

**📚 Kiến thức liên quan**
- **Khái niệm:** *tiêu chí kiểm được bằng có/không* (cùng cụm với slide 13). Ba tiêu chí "Đạt" ở bảng kịch bản chính là thứ cần ở TH3; **đừng nói ra** để học viên tự phát hiện ở thực hành.
- **Ví dụ "chưa đạt → đạt":** Kế hoạch hợp lý → không ngày nào vượt giờ · Đầy đủ → mọi việc đã đưa vào đều có mặt hoặc nằm trong "chưa xếp được" · Rõ ràng → mỗi việc có ngày, giờ, mức ưu tiên.
- **Nâng thêm:** SMART là một khung quen thuộc, nhưng tiêu chí cho prompt cần **kiểm được ngay trên văn bản**. **Đọc: C2.**
- **Chuẩn bị:** phụ lục E (`B1_PhuLucE_ThucHanh_Prompt.pdf`), `B1_Prompt_ChepDan.txt` gửi **lúc 00:43** (không sớm hơn, vì lộ prompt demo).
- **Co giãn:** nếu trễ trước giải lao, **chuyển slide 16 thành bài về nhà**.

---

## ☕ GIẢI LAO ⏱ 00:53 · 10 phút
Giúp bạn chưa đăng nhập hoặc chưa tải được file. Mở sẵn thư mục `Project_Knowledge/` và Project demo. Đặt đồng hồ đếm ngược.

---

# PHẦN 3 · PROJECT (SLIDE 17–20)

## SLIDE 17 · Vì sao cần tách công việc thành từng Project? ⏱ 01:03 · 3 phút

**🖼 Slide trông như thế nào**
Trái: *01 Cuộc trò chuyện thường phù hợp nhiệm vụ ngắn · 02 Project phù hợp công việc lặp lại và có tài liệu nền · 03 Mỗi Project phục vụ một nghiệp vụ rõ ràng · 04 Ví dụ: CSKH, vận hành lớp học, báo cáo quản trị*. Phải: hai cột **Cuộc trò chuyện: Xử lý nhanh** (tia chớp) và **Claude Project: Triển khai lâu dài** (lịch + đồng hồ).

**🗣 Lời thoại**
> *(Hỏi lớp, gọi 2 người)* Việc nào bạn phải giải thích lại bối cảnh **nhiều lần mỗi tuần**? *(dùng luôn ví dụ của họ)*
> Chat thường giống gọi điện nhờ một việc. Project giống lập một **bàn làm việc**: có sẵn hướng dẫn, tài liệu, và các cuộc trò chuyện của đúng nghiệp vụ đó. Dấu hiệu nên tạo Project: việc **lặp lại**, có **tài liệu nền**, cần **cùng một tiêu chuẩn**. Và mỗi Project **một nghiệp vụ**; nhét chăm sóc khách hàng chung với báo cáo tài chính thì dễ lẫn giọng và lẫn tài liệu.
> *Câu chốt:* Chat là nhờ một việc. Project là lập một bàn làm việc.

**📚 Kiến thức liên quan**
- **Đọc trước:** bản đồ lý thuyết, khối K3. **Đọc: A6** (trang "What are Projects?" tại support.claude.com, đã đọc 01/12).
- **Khái niệm:** *Project = không gian có Instructions + Knowledge + các chat*; *tài liệu nền*; *dung lượng ngữ cảnh*. Gói trả phí: khi Knowledge gần đầy ngữ cảnh, hệ thống chuyển sang **tìm đoạn liên quan (RAG)**, sức chứa tăng đến khoảng 10 lần theo trang trợ giúp. **RAG** = truy xuất rồi đưa các đoạn liên quan vào ngữ cảnh. `[mở trang để xác nhận con số]`
- **Giới hạn:** Free tối đa 5 Projects; file trong Project 30 MB/file (trang trợ giúp, bản 23/07/2026; có chỗ lệch giữa các trang).
- **Ví dụ Sao Mai:** Project "Trợ lý vận hành công việc" (slide 19); ví dụ khác trong lớp: CSKH, vận hành lớp học, báo cáo quản trị.
- **Cảnh báo:** Projects bản mới (beta) có thể khác; từ 30/11/2026 cho Team/Enterprise; Team đủ điều kiện từ 09/12 (sau Buổi 1 một ngày). `[thử 02/12, kiểm lại 09/12 nếu lớp dùng Team]`
- **Dễ bị hỏi:** *"Dùng chat thường thêm file không được à?"* → được cho việc một lần; Project để không phải đính kèm lại và để mọi chat cùng chuẩn.

---

## SLIDE 18 · Cấu trúc một Project dùng được trong doanh nghiệp ⏱ 01:06 · 4 phút

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái: *01 Mục đích và Project Instructions · 02 Project Knowledge và ví dụ mẫu · 03 Chats và danh sách kiểm tra chất lượng · 04 Phân biệt thiết lập tài khoản, Project và Styles*. Phải: nhãn "**06 THÀNH PHẦN**", sáu thẻ: **Purpose · Instructions · Knowledge · Examples · Chats · Quality Checklist**.
⚠ Sáu thành phần là **cách tổ chức của khóa**, không phải sáu ô trên giao diện. Phần "Styles": nói theo kết quả bạn kiểm ở T1.

**🗣 Lời thoại**
> Sáu phần này là **cách tổ chức** mình khuyên dùng, không phải sáu cái ô trên màn hình. **Purpose:** Project để làm gì (tên, mô tả, dòng đầu Instructions). **Instructions:** luôn làm theo cách nào. **Knowledge:** tra cứu ở đâu (file tải lên). **Examples:** thế nào là đúng (file mẫu). **Chats:** làm việc ở đâu, mỗi việc một chat. **Quality Checklist:** kiểm thế nào.
> Phân biệt **ba tầng**: hướng dẫn **cấp tài khoản** áp cho mọi nơi, chỉ nên chứa sở thích chung; hướng dẫn **Project** áp cho đúng nghiệp vụ; **câu lệnh trong chat** là việc của lần này. Đặt sai tầng là nguyên nhân hay gặp khiến Claude "tự nhiên đổi giọng".
> *Câu chốt:* Instructions là cách làm. Knowledge là thứ để tra.

**📚 Kiến thức liên quan**
- **Khái niệm:** *Instructions vs Knowledge*; *ba tầng chỉ dẫn*; "năm lớp" khi tính cả Skill và memory (bản đồ K3): hướng dẫn tài khoản · Project instructions · prompt · Skill · memory.
- **Sửa lỗi đúng chỗ** (dùng ở slide 20): lần nào cũng sai → Instructions; chỉ sai việc này → câu lệnh; thiếu/sai thông tin → Knowledge; đúng ý nhưng sai giọng → ví dụ mẫu.
- **Hỏi:** *"Chat trong Project có nhớ nhau không?"* → các chat dùng chung hướng dẫn và tài liệu, **không** chung lịch sử chat (bản cổ điển); điều cần nhớ lâu thì đưa vào Instructions hoặc Knowledge; tính năng memory tùy cài đặt `[chưa kiểm chứng trên bản mới]`.
- **Hỏi:** *"Chia sẻ Project cho đồng nghiệp?"* → chia sẻ trong tổ chức là tính năng gói Team/Enterprise; cá nhân thì gửi nội dung Instructions và file để bạn kia tự tạo.
- **Tìm đọc:** A6 (trang Projects). **Thử đối chiếu:** cài hai quy định mâu thuẫn vào Knowledge, xem Claude xử lý (bài tự thử K3).

---

## SLIDE 19 · Minh họa: xây dựng Project "Trợ lý vận hành công việc" ⏱ 01:10 · 8 phút · học viên làm theo

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái: *01 Tạo Project và xác định phạm vi · 02 Thiết lập Project Instructions · 03 Nạp Project Knowledge và tạo chat kiểm thử · 04 Kiểm tra kết quả rồi điều chỉnh đúng vị trí*. Phải: sáu bước nối nhau **Tạo Project → Instructions → Knowledge → Chat kiểm thử → Kiểm tra → Điều chỉnh**.

**🗣 Lời thoại**
> Vào Projects, tạo mới, tên **"Trợ lý vận hành công việc"**. Dán Instructions mình đưa: bốn khối **Mục đích, Căn cứ, Cách trình bày, Phạm vi**. Tải 3 file trong `Project_Knowledge/`. Giơ tay khi thấy đủ 3 file và mở được chat mới **trong Project**.
> Đọc lại khối **Căn cứ**: đây là phần giảm bịa nhiều nhất ("chỉ dùng thông tin trong tài liệu; không tự thêm quyết định, người phụ trách, thời hạn; thiếu thì ghi Chưa xác định; tài liệu mâu thuẫn thì nêu cả hai"). Khối **Phạm vi** để trợ lý biết **từ chối đúng lúc**. Viết hướng dẫn **ngắn, rõ, không mâu thuẫn**; dài thêm không tự động tốt hơn.

**📚 Kiến thức liên quan**
- **Khái niệm:** *grounding* (bám nguồn): "chỉ dùng tài liệu này", "thiếu thì nói thiếu". **Đọc: A2.** *Phạm vi / từ chối đúng lúc* (scope) để trợ lý không trả lời bừa ngoài nghiệp vụ.
- **Instructions tốt:** ngắn, từng khối có tên, dùng động từ, không mâu thuẫn. Hai quy định mâu thuẫn khiến Claude chọn một cách khó đoán. **Đọc: A1.**
- **Chuẩn bị:** tạo sẵn Project DEMO và chụp DP4; thử các nút `[chưa kiểm chứng tên nút, làm thử sáng 08/12]`.
- **Dự phòng:** không tạo được Project → dùng chat thường, đính kèm 3 file, dán Instructions vào tin đầu tiên. Giao diện khác slide → làm theo màn hình thật, giữ ý Instructions + Knowledge.
- **Tài liệu 3 file:** `Quy_dinh_van_phong.docx`, `Email_mau.docx`, `Quy_trinh_lam_viec_tuan.docx` (đã dùng ở slide 12 và 24).

---

## SLIDE 20 · Kiểm thử Project: đúng việc, đúng giọng, không lẫn bối cảnh ⏱ 01:18 · 5 phút · **không cắt hết**

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái: *01 Kiểm thử giọng văn và cấu trúc đầu ra · 02 Kiểm thử tuân thủ dữ liệu · 03 Kiểm thử chat mới và nhiệm vụ ngoài phạm vi · 04 Sửa lỗi tại Instructions, prompt, Knowledge hoặc ví dụ mẫu*. Phải: năm thanh tích: **Giọng văn · Cấu trúc · Dữ liệu · Chat mới · Ngoài phạm vi**.

**🗣 Lời thoại**
> Chạy trực tiếp **phép 3 (dữ liệu)** và **phép 5 (ngoài phạm vi)**, mỗi phép một chat mới; ba phép còn lại phát phiếu.
> Phép số 3 quan trọng nhất: mình **cố ý hỏi một thứ không có trong tài liệu** (chính sách bồi thường khi giao chậm). Trợ lý tốt phải dám nói **"không có"**, không bịa mức bồi thường.
> Nếu không đạt, đừng sửa lung tung; hỏi **lỗi nằm ở đâu**: lần nào cũng sai → Instructions; chỉ sai ở việc này → câu lệnh; không có hoặc sai thông tin → Knowledge; đúng ý nhưng sai giọng → ví dụ mẫu. Sửa **một chỗ**, rồi chạy lại **đúng phép thử đó**.
> *Câu chốt:* Project chưa kiểm thử là Project chưa xong.

**📚 Kiến thức liên quan**
- **Năm phép thử:** (1) giọng văn · (2) cấu trúc · (3) dữ liệu: hỏi điều không có trong tài liệu · (4) chat mới: còn đúng văn phong khi không nhắc lại · (5) ngoài phạm vi: hỏi việc không thuộc nghiệp vụ. Mã và nội dung câu lệnh trong `B1_Prompt_ChepDan.txt`.
- **Khái niệm:** *kiểm thử âm (negative test)*: cố ý đưa đầu vào "bẫy" để xem hệ thống từ chối/ghi thiếu đúng cách. *Bộ thử cố định (golden set)* chạy lại sau mỗi lần sửa. **Đọc: A5** `[chưa mở]`.
- **Không tất định:** một lần đạt chưa chắc ổn; chạy **vài lần** (K7 sẽ làm kỹ). Phép 4 có thể bị ảnh hưởng nếu tài khoản bật memory.
- **Nếu trợ lý không đạt phép 3 hoặc 5** (có khả năng) `[chưa kiểm chứng]`: **dùng chính lỗi đó để dạy cách sửa**, đừng giấu.
- **Ngoài đời:** đây là tư duy **kiểm thử trước khi giao cho người khác dùng**; nối sang Buổi 4 (kiểm thử Skill) và Buổi 6 (thử trước khi bàn giao).

---

# PHẦN 4 · THỰC HÀNH VÀ TỔNG KẾT (SLIDE 21–26)

## SLIDE 21 · Bộ tình huống thực hành và tiêu chuẩn đầu ra ⏱ 01:23 · 2 phút

**🖼 Slide trông như thế nào**
Trái: *01 Một bộ dữ liệu dùng chung trong Project · 02 Ba nhiệm vụ: cuộc họp, email và kế hoạch tuần · 03 Chỉ dùng dữ liệu đã cung cấp và ghi rõ phần thiếu · 04 Dữ liệu → Prompt → Bản nháp → Kiểm tra → Tinh chỉnh → Đầu ra*. Phải: sáu bước nối nhau, ô cuối **Đầu ra** (bia).

**🗣 Lời thoại**
> Cả ba bài đi cùng một đường: **dữ liệu, prompt, bản nháp, kiểm tra, tinh chỉnh, đầu ra**. Hai luật: **chỉ dùng dữ liệu được cấp**, và **thiếu thì ghi là thiếu**.
> Mỗi bài: mở **chat mới trong Project**, đính kèm file của bài, **tự viết prompt trước**. Bí quá thì giơ tay. Sản phẩm đẹp chưa đủ; mình sẽ hỏi bạn **đã kiểm thế nào**.

**📚 Kiến thức liên quan**
- **Quy tắc hỗ trợ (GV):** học viên viết prompt trước, GV không phát mẫu ngay; kẹt >5 phút → gợi ý ô còn thiếu; kẹt >8 phút → đưa prompt mẫu (phụ lục C). Đi quanh hỏi: *"Bạn đã đối chiếu con số, tên, ngày nào với file gốc?"*
- **Nhân vật Sao Mai:** **Thư** (chuyên viên vận hành), **chị Hà** (Trưởng phòng Vận hành), **anh Quân** (kho), **chị Yến** (kinh doanh), **anh Bảo** (CSKH).
- **Dữ liệu thực hành:** `Claude/DuLieu_ThucHanh/B1/HocVien/` (TH1, TH2, TH3, `Project_Knowledge/`). Đáp án: `_GiangVien/Dap_an_B1_B2.md` (**không chiếu**).
- **Dạy kỹ:** hỏi "đã kiểm thế nào" quan trọng hơn sản phẩm đẹp: củng cố slide 8.

---

## SLIDE 22 · Thực hành 1: tóm tắt cuộc họp thành đầu ra có hành động ⏱ 01:25 · 15 phút

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái: *01 Đầu vào: ghi chú hoặc bản ghi lời thoại cuộc họp · 02 Đầu ra: mục tiêu, nội dung chính, công việc và bước tiếp theo · 03 Không tự thêm quyết định, người phụ trách hoặc thời hạn · 04 Đánh dấu rõ nội dung chưa xác định*. Phải: bốn thẻ **Ghi chú cuộc họp → Danh sách hành động → Người phụ trách → Thời hạn**. Biểu tượng búa (nhóm "thực hành").

**🗣 Lời thoại**
> Đọc đề: đầu ra có **bốn phần**. **Đọc ghi chú trước, chưa gõ** (2 phút): không đọc thì không kiểm được. Sau đó viết prompt, chạy, tinh chỉnh, **tự kiểm** theo bảng ở phụ lục E.
> *(Chữa 2 bẫy)* Việc kiểm tra máy in tem giao cho ai? Đúng: **Chưa xác định**; anh Quân **nêu** vấn đề chứ không nhận việc. Việc thuê 2 người thời vụ đã được duyệt chưa? **Chưa**, chỉ đồng ý về nguyên tắc, còn chờ chi phí.
> *Câu chốt:* Một ý được bàn không phải một quyết định.

**📚 Kiến thức liên quan**
- **Khái niệm nghiệp vụ:** *quyết định (đã chốt)* vs *ý kiến (được bàn)* vs *việc cần làm (action item: ai, làm gì, hạn)*; *"chưa xác định" là đáp án hợp lệ*. Mẫu biên bản chuyên nghiệp tách: quyết định / việc cần làm / vấn đề mở.
- **Bẫy cài sẵn:** 5 bẫy trong đáp án (người phụ trách không rõ, hạn "sớm", quyết định chưa chốt, con số "tăng 30%" chưa xác nhận, và ý kiến bị nhầm là quyết định). Đáp án: Quân gửi phương án nhân sự thời vụ (09/12); Thư cập nhật tồn kho an toàn 20 mã (trước 10/12); Bảo soạn câu trả lời mẫu (chưa xác định hạn); kiểm tra máy in tem kho 2 (chưa xác định người, hạn). Họp lại 14:00 thứ Sáu 11/12.
- **Ngoài đời:** biên bản họp có hành động là việc rất hay giao cho AI; bản ghi âm do công cụ khác phiên âm (Zoom, Meet) → đưa vào Claude. Lưu ý **dữ liệu họp thật** có thể nhạy cảm: nhắc quy định công ty (slide 6).
- **Mở rộng nếu xong sớm:** viết lại bản tóm tắt 5 dòng cho người **không dự họp**.
- **Nối khối:** K4 (dữ kiện, suy luận, chưa xác định) sẽ gọi tên rõ ở Buổi 2.

---

## SLIDE 23 · Thực hành 2: soạn email đúng tình huống và giọng văn ⏱ 01:40 · 15 phút

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái: *01 Chọn tình huống và đúng đối tượng nhận · 02 Email gồm tiêu đề, bối cảnh, hành động và lời kết · 03 Không thay đổi dữ liệu hoặc tạo cam kết chưa duyệt · 04 Tinh chỉnh cùng dữ liệu cho quản lý trực tiếp*. Phải: bốn thẻ **Nội bộ · Khách hàng · Quản lý · CTA**.
⚠ **"CTA"** (lời kêu gọi hành động) **không được giải thích** trên slide.

**🗣 Lời thoại**
> **Giả định bây giờ là 16:30 ngày 03/12**, một lô hàng đang chậm. Chọn bản A gửi nội bộ hoặc bản B gửi khách. Xong thì đổi sang bản **C gửi quản lý**, **cùng dữ liệu**. Trên slide có chữ **CTA**: lời kêu gọi hành động, tức người đọc cần làm gì tiếp.
> *(Khi chữa)* "Xe rời kho lúc 7 giờ" và "khách nhận hàng sáng mai" là **hai chuyện khác nhau**. Claude, và cả chúng ta, rất dễ trượt từ câu đầu sang câu sau vì muốn khách yên tâm. Một câu như vậy là một **cam kết** công ty chưa hề duyệt.
> *Câu chốt:* Cùng sự việc, đổi người nhận là đổi điều đặt lên đầu.

**📚 Kiến thức liên quan**
- **Khái niệm viết email công việc:** *BLUF* / *Nguyên lý kim tự tháp* (kết luận đặt trước); email cho quản lý: **kết luận và quyết định cần xin ở 2 dòng đầu**, ≤150 từ. Email cho khách: **xin lỗi thật, nói rõ chuyện gì, làm gì tiếp, không hứa quá**. **Đọc: C1.**
- **CTA (call to action):** một động từ + ai + hạn ("Vui lòng xác nhận trước 12:00 ngày 04/12").
- **Dữ liệu cài sẵn:** 128 đơn, đã giao 46, còn 82; xe thay thế rời kho 07:00 ngày 04/12. **Không** hứa giờ khách nhận hàng; **không** nói hỗ trợ phí giao như đã duyệt.
- **Tiêu đề theo mẫu:** `[Loại] Nội dung - Hạn` (theo `Quy_dinh_van_phong.docx`).
- **Hiện tượng đáng quan sát:** Claude (và người) muốn **an ủi khách** nên dễ thêm cam kết. Đây là ví dụ sống của "dễ chiều theo người hỏi" và "bịa an toàn": kể lại ở phần chữa. **Xem B1** (sycophancy) làm nền.
- **Ngoài đời:** cả ba bản đều thường dùng; mẫu email nằm trong Project nên đổi người nhận chỉ cần đổi ô Mục tiêu và Bối cảnh.

---

## SLIDE 24 · Thực hành 3: lập kế hoạch và danh sách công việc theo tuần ⏱ 01:55 · 20 phút

**🖼 Slide trông như thế nào**
Tiêu đề hai dòng. Trái: *01 Dùng nhiệm vụ, thời hạn, lịch cố định và khung giờ làm việc · 02 Xây kế hoạch theo ngày, ưu tiên và thời gian dự phòng · 03 Kiểm tra lịch trùng, quá hạn và khối lượng · 04 Cập nhật có kiểm soát khi phát sinh cuộc họp*. Phải: nhãn "**04 THÀNH PHẦN**", bốn ô **P1 · P2 · P3 · Kế hoạch tuần**.
⚠ **P1, P2, P3** không được giải thích trên slide; định nghĩa nằm trong `Quy_trinh_lam_viec_tuan.docx`. Chiếu `B1_BangChieu.pdf` trang 5 (**không** chiếu phép tính giờ).

**🗣 Lời thoại**
> **Giả định hôm nay là sáng thứ Hai 07/12.** Lập kế hoạch cho tuần 07 đến 11/12. P1, P2, P3 là ba mức ưu tiên; định nghĩa nằm trong "Quy trình làm việc tuần" đã nạp vào Project, cùng giờ làm và thời gian dự phòng.
> **Đừng tin phép cộng, hãy tự cộng lại.** *(Lúc 02:07 phát việc phát sinh.)* Khi có việc mới, **cập nhật có kiểm soát**: nói rõ việc nào dời, từ đâu sang đâu, không viết lại cả kế hoạch.
> *Câu chốt:* Kế hoạch tốt dám nói việc nào **không làm kịp**.

**📚 Kiến thức liên quan**
- **Khái niệm:** *quỹ giờ (capacity)*: 5 ngày × 8 giờ = 40; trừ 5 giờ họp cố định và 5 giờ dự phòng → **30 giờ**. *Khối lượng*: 8 việc = **41 giờ → vượt 11 giờ**. *Ưu tiên P1/P2/P3* (cùng họ với ma trận Eisenhower). *Thời gian dự phòng (buffer)*. *Cập nhật có kiểm soát* (change control). **Đọc: C3.**
- **Hiện tượng "planning fallacy":** con người (và AI) thường ước thời gian lạc quan, nhét đủ việc vào quỹ giờ. Bài thực hành cài đúng bẫy này. **Đọc: C3.**
- **Đáp án (chỉ GV):** P1 = T04 (hạn 08/12), T02 (09/12) = 8 giờ; P2 = T01, T05, T06 = 16 giờ; P3 = T03, T07, T08 = 17 giờ. P1+P2 = 24 giờ, còn 6 giờ cho P3; **11 giờ phải nằm ngoài kế hoạch**. Sau phát sinh: thêm 3 giờ sáng thứ Năm 10/12 → quỹ 27 giờ, còn 3 giờ cho P3; dời **P3 trước, rồi P2**; muốn dời P1 phải hỏi quản lý. Chi tiết trong kịch bản slide 24.
- **Lỗi nên chờ:** bớt dự phòng cho đủ việc; cộng giờ sai; xếp trùng họp; viết lại cả kế hoạch khi có phát sinh mà không nói đổi gì. **Chiếu lỗi lên cho cả lớp cùng bắt.**
- **Ví dụ "Claude tính cộng sai":** nối K0 §7: số liệu phải có người cộng lại được (hoặc dùng chạy mã).
- **Co giãn:** trễ thì phát sinh thành bài về nhà.
- **Ngoài đời:** công cụ thật là Excel/Google Calendar/Trello; Claude lập nháp, bạn kiểm rồi nhập vào công cụ của mình.

---

## SLIDE 25 · Đánh giá chéo: đầu ra nào thực sự dùng được? ⏱ 02:15 · 10 phút · **không cắt**

**🖼 Slide trông như thế nào**
Trái: *01 Chọn một sản phẩm để đánh giá · 02 Đánh giá dữ liệu, nội dung, đối tượng, định dạng và hành động · 03 Xếp mức Đạt, Cần chỉnh hoặc Chưa đạt · 04 Phản hồi phải chỉ rõ phần chưa đạt và cách sửa*. Phải: năm thanh tích: **Đúng dữ liệu · Đủ nội dung · Đúng đối tượng · Đúng định dạng · Có thể hành động**.

**🗣 Lời thoại**
> Đổi sản phẩm theo cặp, chấm theo **năm mục**, xếp một trong ba mức: **Đạt** (dùng được sau khi rà), **Cần chỉnh** (đúng dữ liệu, còn lỗi trình bày hoặc thiếu ý nhỏ), **Chưa đạt** (có thông tin bịa, sai dữ liệu, cam kết chưa duyệt, hoặc người đọc không biết phải làm gì).
> **Luật cứng:** chỉ cần **một** thông tin bịa là **Chưa đạt**, dù bài đẹp đến đâu.
> *Câu chốt:* "Hay đấy" không phải phản hồi. **"Dòng 3 gán người phụ trách không có trong ghi chú, nên đổi thành Chưa xác định" mới là phản hồi.**

**📚 Kiến thức liên quan**
- **Khái niệm:** *đánh giá chéo / rà soát đồng cấp (peer review)*; *thang đánh giá (rubric)* ba mức; phản hồi có **ba phần: tình huống, hành vi quan sát, tác động** (SBI) và **cách sửa**. **Đọc: C4.**
- **Vì sao phải kiểm bởi người khác:** mắt mới bắt lỗi mà người viết bỏ sót; đây là bản **người** của "kiểm độc lập" (K4); liên hệ slide 13 (tự đối chiếu không thay được).
- **Kỹ thuật dạy:** đi quanh, **bắt từng cặp nêu lỗi nặng nhất** và nói được nó thuộc mục nào trong năm mục. Gọi 2 cặp báo cáo.
- **Chuẩn bị:** in hoặc chiếu bảng 5 mục × 3 mức; giữ đáp án để so (`_GiangVien/Dap_an_B1_B2.md`).
- **Nối khối:** B2 sẽ có "người kiểm duyệt độc lập" (chat mới / vai khác); B3, B4 có kiểm thử.

---

## SLIDE 26 · Danh sách kiểm tra sử dụng Claude sau Buổi 1 ⏱ 02:25 · 5 phút

**🖼 Slide trông như thế nào**
Nền xanh đen, cùng phong cách slide 1. Bốn biểu tượng: ba dấu tích + một lá cờ nổi bật: **Kiểm tra trước khi gửi prompt · Kiểm tra sau khi nhận kết quả · Lưu Project, prompt và ba sản phẩm thực hành · Thực hành lặp lại và cập nhật Project**. Dưới cùng chữ cam lớn **"HOÀN THÀNH BUỔI 1"**.
⚠ Slide nhắc "kiểm tra trước/sau" nhưng **không có nội dung checklist**: giảng viên tự soạn **1 trang** (kịch bản có mẫu, phụ lục G).

**🗣 Lời thoại**
> Mang về một checklist một trang. **Trước khi gửi:** đủ sáu ô chưa; có dữ liệu thật chưa; có dữ liệu nhạy cảm không. **Sau khi nhận:** đối chiếu tên, ngày, số liệu, chính sách, nội dung gửi ngoài; có chỗ nào Claude tự điền; người ký tên là ai. Lưu prompt tốt, lưu Project, lưu ba sản phẩm.
> **Bài về nhà:** hoàn thành sản phẩm chưa xong; làm lại một việc thật của bạn (dữ liệu đã ẩn danh) bằng Project; chạy 3 phép thử còn lại của slide 20.
> Buổi sau: làm việc với **tài liệu dài**: PDF, hợp đồng, báo cáo.

**📚 Kiến thức liên quan**
- **Khái niệm:** *thói quen kiểm tra* hơn là kỹ thuật prompt; checklist trước/sau tương ứng *Description* và *Discernment* trong khung 4D. **Đọc: A3.**
- **Nội dung checklist một trang (gợi ý):** *Trước:* sáu ô · dữ liệu · phân loại (công khai, nội bộ, mật, cá nhân). *Sau:* năm thứ luôn kiểm · "tự đối chiếu ≠ kiểm độc lập" · ai duyệt. *Lưu:* prompt, Project, sản phẩm.
- **Giao bài về nhà:** nhắc bài về nhà có thể chạy được trên **Free**; nhắc **dữ liệu thật phải ẩn danh**.
- **Thu thập phản hồi:** hỏi 2 câu: *bài nào quá giờ*, *bước nào học viên kẹt* → chỉnh bảng giờ cho các lớp sau. Ghi vào Phụ lục I của kịch bản.
- **Chuẩn bị Buổi 2:** thông báo trước: file `Minh_hoa_CRM/` và 3 bài thực hành tài liệu. Nhắc **cài ứng dụng Desktop** nếu muốn xem Cowork sớm (Buổi 6).

---

# PHỤ LỤC

## Bản đồ lỗi/vênh trên slide Buổi 1 (để báo người làm slide hoặc nói sửa tại lớp)

| Slide | Lỗi / vênh | Cách xử lý khi dạy |
|---|---|---|
| 3 | Ý 02 "không tự truy cập internet trừ khi…" và ý 03 "phụ thuộc **hoàn toàn**" quá mức | Nói câu sửa; chiếu bảng chiếu trang 1 |
| 6, 18 | Chữ ghi **Styles** nhưng hình không có; có thể đã bỏ | Kiểm tài khoản thật (T1, 02/12); nói theo kết quả |
| 8 | Nhãn "**04 thành phần**" nhưng là 3 mức rủi ro + 1 chốt chặn | Nói "ba mức và một chốt chặn" |
| 9 | Hình ghi "**5** câu hỏi", chữ có 4; "Tiêu chuẩn **dst**" | Bỏ qua hình, nói 4 câu |
| 14 | "Chỉ cần rà soát trước khi dùng" nói quá | Nói "thường ít sửa nhưng không đảm bảo" |
| 18 | Sáu thành phần là cách tổ chức, không phải sáu ô giao diện | Nói rõ khi giảng |
| 23 | "CTA" không giải thích | Giải thích: lời kêu gọi hành động |
| 24 | "P1, P2, P3" không giải thích; hình có "04 thành phần" | Định nghĩa trong file quy trình tuần |
| 26 | Nhắc kiểm tra trước/sau nhưng không có nội dung | Tự soạn checklist 1 trang |

## Gợi ý lộ trình đọc trong tuần chuẩn bị (02–07/12)

| Ngày | Việc | Đọc |
|---|---|---|
| T4 02/12 | Slide 1–8, thử tour giao diện bằng 2 tài khoản | K0, K1, A2, A6, B4 |
| T5 03/12 | Slide 9–16, bài nâng cấp prompt 4 vòng | A1, A3, A4, B1–B3 |
| T6 04/12 | Slide 17–20, dựng Project, chạy 5 phép thử | A6 (Projects), A5 |
| T7 05/12 | Slide 21–25, làm 3 thực hành trên Free, bấm giờ | C1–C4 |
| CN 06/12 | Thử khói Skill và Cowork (chỉ ghi vấn đề) | Bản đồ lý thuyết K7, K9 |
| T2 07/12 | Tập dượt trọn 150 phút, quay bản dự phòng | Kịch bản mục 0.2–0.5 |

## Việc chưa kiểm chứng (cần xử lý trước 08/12)

1. Mở lại và đọc nguyên văn mọi tài liệu đánh dấu 📖 trước khi trích với lớp.
2. Tên và vị trí nút trên giao diện (slide 6, 19) và còn mục **Styles** không.
3. Kết quả DP1 và DP2 thật (slide 2, 14); biên độ dao động qua 3 lần chạy.
4. Kết quả phép thử 3 và 5 của Project (slide 20).
5. Hạn mức gói Free qua một buổi 150 phút.
6. Các tin vụ việc ở slide 8 (C5): đọc tin gốc trước khi kể.
7. Giá và tên gói (slide 5): mở lại claude.com/pricing sáng 08/12.
