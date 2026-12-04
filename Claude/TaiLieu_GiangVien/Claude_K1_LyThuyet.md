# K1 · Hệ sinh thái và giao diện Claude — lý thuyết chi tiết (Buổi 1)

> Tài liệu cho giảng viên, **không gửi học viên**. Soạn 02/12/2026, dựa trên [`00_BanDo_LyThuyet.md`](00_BanDo_LyThuyet.md) (mục K1, Phần 3 slide 5–6) và kịch bản [`Claude_B1_KichBan_DayDu.md`](Claude_B1_KichBan_DayDu.md) (slide 5–6).
> Mức độ: **★★★** (giảng bằng lời của mình, trả lời câu vặn, demo được).
> `[chưa kiểm chứng]` = chưa xác nhận từ trang chính thức hoặc chưa thử trên tài khoản thật. Phần giá và tên nút **phải mở lại sáng 08/12**.
> Phạm vi: K1 chỉ nói **Claude có những cửa nào, gói nào, giao diện có gì**. Cách model hoạt động là K0; viết prompt là K2; Project là K3; kiểm chứng là K4; Skill là K7; Cowork là K9. K1 chỉ giới thiệu tên các thứ đó để học viên biết chúng nằm ở đâu.

---

## 1. Mục tiêu của khối

Sau K1, giảng viên (và học viên sau slide 5–6) phải làm được:

1. Nói được **bốn cửa vào** Claude và ai dùng cửa nào: Web, Desktop, Mobile (người dùng) và API (phần mềm).
2. Phân biệt **gói thuê bao** với **API**: hai khoản tiền khác nhau.
3. Biết **Free thiếu gì** so với bản trả phí, và việc nào của khóa cần gói trả phí (Cowork, Buổi 6).
4. Chỉ đúng **4 chỗ sẽ dùng hôm nay** trên giao diện: chat mới, đính kèm file, Projects, cài đặt quyền riêng tư (thêm Artifacts nếu có sẵn).
5. Nêu được **nguyên tắc chọn model** mà không cần thuộc số phiên bản.
6. Nói đúng câu về **dữ liệu và quyền riêng tư** trước khi học viên đưa gì lên.

**Không** làm trong K1: đọc bảng giá, giới thiệu mọi nút, dạy kỹ thuật API, so sánh Claude với ChatGPT/Gemini.

---

## 2. Bản đồ hệ sinh thái

### 2.1. Hai nhóm cửa vào

| Nhóm | Cửa | Ai dùng | Tính tiền |
|---|---|---|---|
| **Người dùng** (có giao diện) | Web (claude.ai trên trình duyệt) | Mọi người | Gói thuê bao |
| | Desktop (ứng dụng Windows/macOS) | Mọi người; **cần cho Cowork và thao tác với file trên máy** | Gói thuê bao |
| | Mobile (iOS/Android) | Dùng khi di chuyển: hỏi nhanh, chụp ảnh gửi vào chat | Gói thuê bao |
| | Tiện ích Chrome `[chưa kiểm chứng: có dạy hay không]` | Làm việc trên trang web đang mở | Theo gói |
| **Phần mềm** | API (Claude Developer Platform) | Lập trình viên; công cụ như n8n, ứng dụng tự xây gọi Claude | **Theo lượng dùng (token), tính riêng** |

Cách nhớ: **người** dùng giao diện, **phần mềm** dùng API.

### 2.2. Câu chốt (đã có ở slide 5 của kịch bản)

> *"Gói thuê bao là để người dùng. API là để phần mềm dùng. Hai khoản tiền khác nhau."*

Hệ quả cần nói rõ, vì học viên n8n/Dify rất hay hỏi:
- Mua Pro **không** được gọi API miễn phí hay thoải mái. API có tài khoản, khóa (API key) và hóa đơn riêng, trả theo lượng token vào/ra.
- Ngược lại, trả tiền API **không** mở khóa Cowork hay Projects trên giao diện.
- Học viên từng nối n8n/Dify với model: đó là con đường API. Khóa này dạy con đường **giao diện** (claude.ai, Cowork), nơi model quyết định bước làm theo hướng dẫn bằng lời, không đi theo sơ đồ node cố định.

### 2.3. Các "sản phẩm" hay bị nhầm là một

| Tên | Là gì | Có trong khóa này? |
|---|---|---|
| **Claude (claude.ai)** | Giao diện chat: chat, Projects, Artifacts, file, tìm web, Skills | Có: Buổi 1–5 |
| **Cowork** | Chế độ để Claude làm việc nhiều bước với file/thư mục, chạy tác vụ dài | Có: **Buổi 6**, cần gói trả phí |
| **Claude Code** | Công cụ dòng lệnh/IDE cho lập trình | **Không dạy.** Giảng viên đã dùng nên dễ lấy làm chuẩn: tránh, vì tên nút và quyền khác |
| **API / Developer Platform** | Cửa cho phần mềm | Chỉ nhắc để phân biệt |
| **Connector** | Đường để Claude đọc dữ liệu ở ứng dụng khác (ví dụ Google Drive) | Nhắc tên ở K1, nói kỹ ở K7 (B4): phụ thuộc quyền và gói |

> Cowork đang **gộp vào giao diện Chat** (xem K9 trong bản đồ): học viên có thể thấy hai kiểu giao diện, một kiểu còn nút "Cowork", một kiểu không còn chọn Chat/Cowork. Đừng hứa chính xác màn hình nào học viên sẽ thấy ở Buổi 6.

---

## 3. Họ model và nguyên tắc chọn

### 3.1. Điều cần biết

- Claude là **một họ model**, không phải một model. Trên trang giá hiện có các họ: **Haiku, Sonnet, Opus, Fable**.
- Mỗi họ có nhiều **phiên bản** (số đi kèm tên). Phiên bản đổi liên tục, **không bắt học viên thuộc số**.
- Danh sách trong ô chọn model của từng tài khoản **khác nhau theo gói** `[chưa kiểm chứng: xem trong T1 sáng 02/12]`. Free thường **không có Opus** (theo bản đồ).

### 3.2. Nguyên tắc chọn (nói bằng lời, không bằng tên)

| Nhu cầu | Hướng chọn |
|---|---|
| Việc đơn giản, lặp, cần nhanh (sửa chính tả, phân loại, rút gọn ngắn) | Model nhẹ, nhanh, **tiết kiệm lượt** |
| Việc hằng ngày cân bằng (tóm tắt họp, soạn email, phân tích vừa) | Model cân bằng (mặc định) |
| Việc khó, nhiều bước, suy luận dài, tài liệu phức tạp | Model mạnh hơn, chấp nhận **chậm hơn và tốn lượt hơn** |

Nói với lớp: *"Để mặc định là được. Khi việc khó mà kết quả chưa đạt, thử model mạnh hơn trước khi viết lại prompt cả chục lần. Việc dễ thì đừng dùng model nặng."*

### 3.3. Hai điểm hay bị hỏi

- **"Model mạnh hơn thì khỏi cần prompt tốt?"** Không. Model mạnh hơn làm tốt hơn khi hiểu đúng việc; prompt thiếu dữ liệu và tiêu chí vẫn ra kết quả chung chung (nối sang K2).
- **"Claude có mới hơn/giỏi hơn công cụ X không?"** Không so sánh trên lớp. Nói: *"Mình dạy cách giao việc có tiêu chuẩn, áp dụng cho công cụ nào cũng được; nhưng giao diện và tên nút thì mình chỉ dạy trên Claude."*

---

## 4. Các gói sử dụng

### 4.1. Bảng gói (đọc claude.com/pricing ngày 01/12/2026, chưa gồm thuế; **mở lại sáng 08/12**)

| Gói | Giá (USD) | Gì quan trọng với khóa |
|---|---|---|
| **Free** | 0 | Chat, tìm web, tạo file, chạy mã, Skills, tối đa 5 Projects. **Không Cowork, không Opus.** Có giới hạn lượt dùng |
| **Pro** | 20/tháng (17/tháng khi trả năm) | **Có Cowork**, hạn mức cao hơn Free |
| **Max / Ultra** | 100 / 200 mỗi tháng | Hạn mức cao hơn nhiều; dành cho người dùng nặng. Tên bậc có thể đổi (Max 5x/20x, Ultra) |
| **Team** | Ghế Standard 20 (trả năm) / 25 (trả tháng); có ghế Premium giá cao hơn | Chia sẻ Project, Skill trong tổ chức; quản trị |
| **Enterprise** | 20/ghế + phí theo mức dùng, tối thiểu 20 ghế | Quản trị, đăng nhập một lần (SSO), thanh toán tập trung |

> Kết quả tìm kiếm thứ cấp ngày 02/12/2026 khớp với bảng trên về Pro, Max, Team, Enterprise; riêng tên bậc Max/Ultra và giá ghế Premium khác nhau giữa các bản chụp trang. Vì vậy: **chỉ nói số khi bị hỏi, và luôn kèm "xem lại trang giá chính thức"**. Slide không có giá.

### 4.2. Khóa này cần gói nào

| Buổi | Làm được trên Free? | Ghi chú |
|---|---|---|
| 1–5 | **Có** | Hạn mức có thể hết giữa buổi `[chưa kiểm chứng: T4 05/12]` |
| 6 (Cowork) | **Không** | **Cần gói trả phí.** Ai trả phí là câu hỏi gửi MCI (Phần 8 bản đồ) |

Việc cần làm: **không khuyên cả lớp mua ngay hôm nay**. Thông báo Buổi 6 theo quyết định của MCI.

### 4.3. "Hạn mức" nghĩa là gì

- Gói không bán "số tin nhắn cố định" mà bán **hạn mức dùng**, thường đặt theo phiên và theo tuần. Tin dài, file lớn, model mạnh, chat dài **tiêu hao nhanh hơn**.
- Chi tiết con số `[chưa kiểm chứng]`, thay đổi theo thời điểm. Đừng cam kết số tin/giờ.
- Hết lượt: chờ mở lại; trong lớp ghép cặp. Mẹo tiết kiệm (đã có ở kịch bản): **soạn prompt kỹ rồi mới gửi**, mở chat mới khi chuyển việc, bỏ file không cần.

---

## 5. Giao diện claude.ai: những thành phần cần biết

Nguyên tắc: học viên chỉ cần **tìm được 4 chỗ**. Không giới thiệu hết nút.

### 5.1. Bản đồ thành phần

| # | Thành phần | Là gì | Dùng khi nào | Liên kết khối |
|---|---|---|---|---|
| ① | **New chat** (chat mới) | Một cuộc trò chuyện độc lập, có "bối cảnh" riêng | **Đổi việc thì mở chat mới** để bối cảnh không lẫn | K0, K3 |
| ② | **Ô nhập + nút thêm file** | Nơi gõ prompt và đính kèm tài liệu | Đưa dữ liệu cho **một** chat | K2, K5 |
| ③ | **Ô chọn model; mục công cụ** (tìm web, nghiên cứu sâu, connector…) | Chọn model; bật/tắt công cụ cho chat | Mặc định là được; chỉ chỉ cho lớp thấy | K0, §3 |
| ④ | **Projects** | Không gian cho việc lặp lại, có **Instructions** (cách làm) và **Knowledge** (tài liệu nền) | Sau giải lao tạo thật | **K3** |
| ⑤ | **Settings**: quyền riêng tư, memory, tính năng | Chỗ chỉnh tài khoản | Một lần đầu | K10 |
| ⑥ | **Artifacts** (khung bên cạnh) | Sản phẩm dài (tài liệu, bảng, trang) hiện ở khung riêng để sửa tiếp | Khi Claude tạo nội dung dài; chỉ xem nếu có sẵn | K2 |
| (⑦) | **Styles** | Chỉnh cách viết | ⚠ **Kiểm tra còn không** | Xem 5.3 |

### 5.2. Hiểu đúng từng thành phần (giảng viên cần nắm, học viên chỉ cần dùng)

**Chat mới và bối cảnh.** Mỗi chat là một "bàn làm việc" riêng. Claude chỉ thấy những gì trong chat đó (cộng hướng dẫn, memory, tài liệu Project nếu có). Chat dài làm bối cảnh lẫn và tốn lượt. → Đổi việc thì mở chat mới. *(Cơ chế ngữ cảnh: K0.)*

**Đính kèm file.** Là cách duy nhất để Claude "thấy" tài liệu công ty bạn (K0: *"Claude không tự biết dữ liệu công ty bạn"*). Giới hạn file xem K5 (500 MB, 20 file/chat; 30 MB/file trong Project; PDF ≤1.000 trang, từ 101 trang chỉ đọc chữ; trang trợ giúp có chỗ lệch nhau). **Tải được chưa chắc vừa ngữ cảnh.**

**Công cụ.** Tìm web, tạo file, chạy mã là **khả năng bổ sung**; bật hay không ảnh hưởng kết quả. Giải thích cho slide 3 đã hiệu chỉnh: Claude *có* tìm web/memory/connector khi được bật, không phải "không bao giờ truy cập internet". Muốn tính bảng: bật chạy mã và tạo file (cần cả cho Skills ở B4).

**Projects.** Chat cho việc ngắn; Project cho việc lặp lại có tài liệu nền. **Instructions** = cách làm; **Knowledge** = tài liệu. Các chat trong cùng Project dùng chung hai thứ đó, **không** chung lịch sử chat (bản cổ điển). Bản "Projects mới (beta)" có thể khác `[chưa kiểm chứng; thử 02/12, kiểm lại 09/12 nếu dùng Team]`. Giảng chi tiết ở slide 17–20.

**Artifacts.** Hai nghĩa dễ nhầm:
- Tính năng **Artifacts** của giao diện (khung bên cạnh, mục này).
- Từ "Artifact" ở **Buổi 2** = *loại sản phẩm đầu ra* (Executive Brief, Action Register…).
Nói rõ khi tới B2.

**Settings và quyền riêng tư.** Xem mục 6.

**Memory và hướng dẫn cá nhân.** Có thể có memory và hướng dẫn cấp tài khoản (personal preferences) `[chưa kiểm chứng: tên mục]`. Trong K3, "năm lớp": hướng dẫn tài khoản · Project instructions · prompt · Skill · memory. **Dặn học viên:** memory có thể làm kết quả khác giữa người này với người kia. Để so sánh công bằng trong lớp, ai thấy khác lạ thì kiểm tra memory.

### 5.3. ⚠ "Styles" (nhắc lại hiệu chỉnh)

- Slide 6 và 18 ghi Styles. Một số nguồn bên thứ ba nói Styles đã chuyển sang **Skills**; trang chính thức đã đọc không nhắc `[chưa kiểm chứng]`.
- **Việc cần làm ngay hôm nay (T1, 02/12):** mở **cả hai tài khoản** (Free + trả phí), tìm Styles, chụp màn hình.
- Câu nói nếu **không còn**: *"Slide ghi Styles. Trên tài khoản mình hiện không thấy mục này; muốn chỉnh văn phong thì dùng hướng dẫn cá nhân, hướng dẫn của Project, hoặc Skill."*
- Nếu **còn**: *"Styles chỉnh cách viết, không thêm kiến thức."*

### 5.4. Khác biệt Web / Desktop / Mobile cần thể hiện

| | Web | Desktop | Mobile |
|---|---|---|---|
| Dùng cho | Làm việc chính | Làm việc chính; **Cowork, file trên máy** | Hỏi nhanh, chụp ảnh/giọng nói |
| Giao diện | Đầy đủ | Gần như giống web | Rút gọn |
| Với khóa | Buổi 1–5 | **Buổi 6** (cần cài trước) | Không cần |

→ **Nhắc học viên cài app Desktop trước Buổi 6**, và cài sớm nếu muốn xem giao diện thật.

---

## 6. Dữ liệu và quyền riêng tư (thuộc K10, nhưng phải nói ở slide 6, **không bỏ**)

### 6.1. Điều nói với lớp (1 phút, đã có trong kịch bản)

1. **Tự hỏi trước khi đưa lên:** tài liệu này mình có được phép đưa ra ngoài không? Dữ liệu khách hàng, lương, hợp đồng, mật khẩu: theo quy định công ty. **Không chắc thì không đưa.**
2. Với tài khoản **cá nhân**, trong cài đặt quyền riêng tư có lựa chọn cho hay không cho dùng cuộc trò chuyện để cải thiện model. Học viên tự xem, tự chọn.
3. **Tắt lựa chọn đó không có nghĩa là được phép đưa dữ liệu mật lên.**
4. Suốt buổi chỉ dùng **dữ liệu giả** của công ty Sao Mai.

### 6.2. Điều giảng viên cần nắm (nếu bị hỏi)

| Chủ đề | Nội dung | Trạng thái |
|---|---|---|
| Phạm vi lựa chọn | Free, Pro, Max: người dùng **chọn**. **Không áp** cho Team, Enterprise, API | Từ kết quả tìm kiếm, **mở đọc trang chính thức trước khi nói với lớp** |
| Thời gian lưu | Cho phép dùng huấn luyện: lưu 5 năm; không cho phép: 30 ngày | Như trên |
| Vị trí cài đặt | claude.ai/settings/data-privacy-controls | `[chưa kiểm chứng: tên mục]` |
| Luật | Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, hiệu lực 01/01/2026 | `[chưa kiểm chứng, đọc bản chính thức]` |

### 6.3. Dặn thêm

- Phân loại trước khi đưa lên: **công khai · nội bộ · mật · dữ liệu cá nhân**.
- Nội dung trong tài liệu/web là **dữ liệu, không phải lệnh** (prompt injection, nói kỹ ở K10).
- ⚠ Thư mục `Slide/DATA/` chứa instruction có vẻ của người thật: **không chiếu, không phát** khi chưa rõ nguồn gốc.

---

## 7. Lời thoại gợi ý cho slide 5–6 (bản rút gọn từ kịch bản)

**Slide 5 (3 phút).**
> Có bốn cửa vào. Web, Desktop, Mobile là ba cách để **người** dùng Claude. Khóa này dùng chủ yếu trên máy tính. API là cửa để **phần mềm** gọi Claude, dành cho người làm kỹ thuật, và tính tiền riêng theo lượng dùng. Mua gói thuê bao không bao gồm việc dùng API thoải mái. Về gói: bản Free đủ để học buổi hôm nay nhưng có giới hạn lượt dùng. Quan trọng nhất với khóa là Cowork ở Buổi 6 cần gói trả phí. Giá thay đổi, nên trước khi mua hãy xem trang giá chính thức.

**Slide 6 (5 phút, gộp thao tác slide 5–6).** Đi theo bảng ①–⑥ ở mục 5.1, học viên làm theo; kết bằng lời thoại quyền riêng tư (6.1).
- ✅ Check: *"Ai đã mở được chat mới và thấy chỗ đính kèm file?"*
- ⏩ Nếu trễ: bỏ ③ và ⑥.

---

## 8. Hỏi nhanh – đáp nhanh (học viên có thể hỏi)

| Câu hỏi | Trả lời gợi ý |
|---|---|
| Hết lượt thì sao? | Chờ lượt mở lại; ghép cặp. Soạn kỹ rồi mới gửi, mở chat mới khi chuyển việc |
| Free và Pro khác gì cho khóa này? | Pro có Cowork (Buổi 6), hạn mức cao hơn, thêm model. Buổi 1–5 làm được trên Free |
| Mua Pro rồi gọi API miễn phí được không? | Không. API tính tiền riêng theo lượng dùng |
| Claude có học từ chat của tôi không? | Không "học ngay" theo nghĩa cập nhật model. Có ba thứ khác nhau: **ngữ cảnh** trong chat, **memory** (nếu bật), **dữ liệu huấn luyện** (lựa chọn quyền riêng tư). Nối sang K0 |
| Dùng trên điện thoại được không? | Được cho việc nhanh. Việc có file và Cowork dùng máy tính |
| Công ty tôi cấm dùng AI ngoài thì sao? | Theo quy định công ty. Dùng dữ liệu giả để học, hỏi bộ phận CNTT/pháp chế về gói Team/Enterprise |
| Chọn model nào? | §3.2: mặc định, việc khó mới nâng |
| Slide ghi Styles mà tôi không thấy? | §5.3 |
| Nên mua gói nào? | Chưa cần mua; chờ thông báo Buổi 6 |

---

## 9. Lỗi, vênh và điểm dễ bị vặn

| Mức | Chỗ | Nội dung |
|---|---|---|
| Vừa | Slide 6, 18 | **Styles** có còn không: kiểm tra tài khoản thật |
| Vừa | Slide 5 | Không có giá; giá và tên bậc (Max/Ultra, ghế Premium) khác nhau giữa các bản chụp trang |
| Vừa | Cowork | Đang gộp vào Chat: màn hình học viên thấy có thể khác nhau |
| Nhẹ | Giao diện | Tên và vị trí nút `[chưa kiểm chứng]`; đi thử sáng 08/12 |
| Nhẹ | Free | Hạn mức có hết giữa buổi không `[chưa kiểm chứng]` |

---

## 10. Tự kiểm tra (giảng viên)

1. Mua Pro có được gọi API miễn phí không? Vì sao?
2. Học viên Free kẹt ở bước nào của khóa? (Gợi ý: Buổi 6, và hạn mức lượt.)
3. Vì sao "Tắt dùng dữ liệu huấn luyện" không có nghĩa là đưa được tài liệu mật?
4. Nói trong 30 giây: Web, Desktop, Mobile, API khác nhau thế nào?
5. Khi nào chọn model nhẹ, khi nào chọn model mạnh? Nêu một ví dụ lấy từ công ty Sao Mai.
6. "Artifact" ở giao diện và "Artifact" ở Buổi 2 khác nhau thế nào?
7. Memory và Project instructions khác nhau ở đâu? Vì sao hai học viên cùng prompt có thể ra khác nhau?

Trả lời được 1–4 là đạt K1 trước Buổi 1.

---

## 11. Thực hành giảng viên T1 (02/12) — lượt đi giao diện bằng 2 tài khoản

Làm trên **Free** và **trả phí**, chụp màn hình từng bước. Ghi kết quả vào bảng dưới.

| # | Việc | Free | Trả phí | Ghi chú |
|---|---|---|---|---|
| 1 | Tìm nút chat mới | | | |
| 2 | Đính kèm một file, rồi gỡ | | | Ghi giới hạn thấy được |
| 3 | Mở ô chọn model, chụp danh sách | | | Free có Opus không? |
| 4 | Mở mục công cụ, ghi mục nào bật mặc định | | | Tìm web, chạy mã, tạo file |
| 5 | Mở Projects, đếm giới hạn | | | Free tối đa 5? Bản cổ điển hay bản mới (beta)? |
| 6 | Mở Settings → quyền riêng tư | | | Tên mục, tùy chọn huấn luyện |
| 7 | Tìm **Styles** | | | Có / không |
| 8 | Tìm Skills (Customize), Memory | | | Tên mục |
| 9 | Có mục Cowork không (web, desktop) | | | Giao diện cũ hay gộp Chat? |
| 10 | Cài Desktop, ghi bước | | | Windows/Mac |
| 11 | Mở trang claude.com/pricing, chụp lại giá | | | Đối chiếu bảng §4.1 |

**Xong khi:** trả lời được câu tự kiểm tra 1–4 và có ảnh dự phòng (kịch bản 0.3) cho slide 5–6.

---

## 12. Nguồn

- [Bảng giá](https://claude.com/pricing) · [Gói Max](https://claude.com/pricing/max) · [Gói Team](https://claude.com/pricing/team) (đọc 01/12/2026, tra lại 02/12/2026 qua tìm kiếm; các bản chụp trang không hoàn toàn khớp, **mở trang gốc trước khi nói số**).
- [Projects](https://support.claude.com/en/articles/9517075-what-are-projects) · [Cowork gộp Chat](https://support.claude.com/en/articles/16761823) · [Cowork web, desktop, mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile) · [Chính sách dữ liệu](https://www.anthropic.com/news/updates-to-our-consumer-terms) (chỉ qua tìm kiếm).
- Từ kiến thức chung, không tra lại: ngôn ngữ về "gói thuê bao khác API", cách mô tả hạn mức, nguyên tắc chọn model.
