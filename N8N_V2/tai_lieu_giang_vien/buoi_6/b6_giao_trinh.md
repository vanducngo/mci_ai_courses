<!-- PDF: B6_GiaoTrinh_GiangVien | Giáo trình giảng viên · Buổi 6 | Lời giảng, giải thích chi tiết từng slide, hỏi đáp và hướng dẫn demo -->
> **Dùng để:** ôn lại trước giờ dạy, và tra cứu khi học viên hỏi. Đi cùng `b6_slide.html` (29 slide). Lời giảng ngắn theo từng lần bấm nằm ở `b6_thuyet_minh_slide.md` (phím N khi chiếu); tài liệu này là bản **đầy đủ**: lời thoại, giải thích sâu, câu học viên hay hỏi.
>
> **File demo:** `N8N_V2/tai_lieu_hoc_vien/buoi_6/06_DangBai.json` và `99_BaoLoi.json` (sinh bởi `N8N/DuAn_CuaHang/WorkflowMau/tao_06_BaoLoi.js`). Hướng dẫn từng bước ở **Phụ lục A**.
>
> **Build PDF** (chạy từ `AI_Course/`): `PDF_UPDATED=17/12/2026 node N8N/TaiLieu_HocVien/nguon/build_phuluc_b2.js N8N_V2/tai_lieu_giang_vien/buoi_6/b6_giao_trinh.md N8N_V2/tai_lieu_giang_vien/buoi_6 <thư mục html tạm> "6 · Nhìn lại và xử lý lỗi"` (node nằm trong thư mục fnm, không có trên PATH).
>
> **Quy ước:** giọng nói với lớp là "mình" và "các bạn". ⚠ là điểm **chưa kiểm trên n8n Cloud**, xem lại trước giờ dạy. **Chốt** là câu nên nói nguyên văn.

## 0. Tổng quan buổi

**Mục tiêu:** cuối buổi học viên (1) gọi tên và mô tả được việc của từng node đã học, (2) biết những lớp "nâng cao" còn thiếu của các node ấy để biết đường tự học, (3) làm được ba lớp phòng vệ cho workflow chạy tự động: Retry On Fail, On Error, Error Workflow, cộng lịch chạy và nguyên tắc chạy đúng một lần, (4) có checklist bàn giao.

**Bảng giờ (150 phút):**

| Phần | Slide | Phút | Ghi chú |
|---|---|---|---|
| Mở đầu | 1–2 | 5 | Bảng giờ, bản đồ |
| 1 · Nhìn lại các node | 3–11 | 45 | Phần dài nhất, mỗi node một animation |
| 2 · Chưa học tới | 12–16 | 20 | Bản đồ, Webhook xác thực, HTTP, node chưa gặp |
| Giải lao | | 10 | Sau slide 16 |
| 3 · Kiến thức Buổi 6 | 17–25 | 35 | Có demo lỗi ở slide 24 (khoảng 10 phút) |
| Tổng kết khóa | 26 | 5 | |
| 4 · Hỏi đáp | 27–29 | 30 | Không có đồng hồ trên slide, GV tự canh |

**Nếu chậm giờ:** bớt ở Phần 2 (slide 15 và 16 chỉ nói lướt), không bớt hỏi đáp. **Nếu dư giờ:** mở lại animation của node mà lớp thấy mơ hồ ở slide 11.

**Chuẩn bị trước giờ dạy (30 phút):**
1. Import hai file JSON vào n8n Cloud của GV, gắn credential Telegram, **chạy thử đủ vòng một lần** (Phụ lục A). Đây là việc quan trọng nhất.
2. Mở sẵn `b6_slide.html` trên trình duyệt, kiểm phím N (cửa sổ lời giảng) và toàn màn hình (phím F).
3. Mở sẵn hai tab n8n: `06_DangBai`, `99_BaoLoi`, và Telegram trên điện thoại hoặc máy để cả lớp thấy tin đến.
4. Kiểm credits/lượt chạy của gói Cloud còn đủ cho demo (mỗi lần chạy Schedule tính một execution).

**Cách xem animation trên slide:** các ô vuông nhỏ là **item** (một dòng dữ liệu). Item đi từ trái vào node, node sáng viền khi đang làm việc, rồi item đi ra bên phải. Mỗi thẻ lặp lại liên tục, nên hiện thẻ xong cứ để chạy hai ba vòng, vừa chỉ vừa nói. Đừng đọc chữ trên thẻ.

---

## PHẦN MỞ ĐẦU

## Slide 1: Bìa

**Trên slide:** tên buổi "Nhìn lại và giữ workflow chạy bền"; bốn ô bên phải là bốn phần của buổi (bấm ▶ mỗi lần hiện một ô).

**Lời thoại:**
"Chào các bạn, đây là buổi cuối của khóa n8n. Hôm nay mình không học thêm một node nặng nào cả. Mình làm bốn việc. Một: nhìn lại toàn bộ các node đã học, mỗi node có một animation ngắn để các bạn nhớ nó làm gì. Hai: chỉ ra phần nâng cao mà khóa này chưa kịp học, để các bạn biết đường tự học tiếp. Ba: học cách giữ cho workflow chạy bền, không chết âm thầm. Bốn: 30 phút cuối là hỏi đáp, hỏi bất cứ điều gì."

**Giải thích sâu:** buổi này là "dọn nhà": củng cố trước, mở rộng sau, rồi mới thêm kiến thức mới (lỗi và lịch). Học viên người đi làm nên cần thấy bức tranh toàn cảnh trước khi rời khóa.

**Học viên có thể hỏi:**
- *"Buổi này có bài tập không?"* → Không bắt buộc. Có checklist bàn giao (slide 25) để tự kiểm các flow của mình.

## Slide 2: Hôm nay đi thế nào (bảng giờ)

**Trên slide:** bảng 3 cột: Phần, Nội dung, Phút; mỗi lần bấm hiện một dòng.

**Lời thoại:**
"Tổng 150 phút. Phần 1 dài nhất, 45 phút, vì mỗi node có animation riêng. Phần 2, 20 phút, là những thứ chưa học. Sau đó giải lao 10 phút. Phần 3, 35 phút, là kiến thức mới của buổi 6: lỗi và lịch chạy. Năm phút tổng kết, và 30 phút hỏi đáp. Mình để dành đủ 30 phút cho hỏi đáp thật, nên nếu phần nào chậm thì mình sẽ nói lướt, chứ không cắt giờ hỏi đáp."

**Giải thích sâu:** bảng giờ không ghi mốc giờ cụ thể (00:00, 01:10…) vì giờ bắt đầu mỗi lớp khác nhau; GV tự cộng dồn. Mốc tham khảo cho GV: mở đầu 0:00, Phần 1 0:05, Phần 2 0:50, giải lao 1:10, Phần 3 1:20, tổng kết 1:55, hỏi đáp 2:00.

---

## PHẦN 1 · NHÌN LẠI CÁC NODE (45 phút)

## Slide 3: Chia phần 1

**Trên slide:** số lớn 01 và tiêu đề "Nhìn lại các node đã học".

**Lời thoại:**
"Cách xem animation: ô vuông nhỏ là một **item**. Item đi từ trái sang, vào node, node sáng lên là đang làm việc, rồi item đi ra. Các bạn nhớ giúp mình: item là một dòng dữ liệu, có nhiều trường. Ai nhắc lại giúp mình item là gì?" (chờ lớp trả lời)

**Giải thích sâu:** khái niệm item đã dạy từ Buổi 1 và là nền của mọi node: node nhận danh sách item, xử lý **từng item** (trừ Aggregate, Summarize, Code ở chế độ cả lô), rồi trả danh sách item mới. Nếu lớp quên, giải thích bằng bảng Excel: mỗi dòng là một item, mỗi cột là một trường.

**Học viên có thể hỏi:**
- *"Item khác gì với execution?"* → Execution là **một lần chạy** của cả workflow. Trong một execution có thể có nhiều item chạy qua (ví dụ form một người là 1 item; đọc Google Sheets 50 dòng là 50 item).

## Slide 4: Năm buổi, bốn nhóm node

**Trên slide:** bốn thẻ: **Kích hoạt** (Manual, Form, Webhook, Telegram Trigger, Chat Trigger), **Biến đổi** (Edit Fields, Code, Split Out, Aggregate, Summarize), **Điều khiển** (IF, Switch, Loop Over Items, Wait), **Hành động & AI** (Google Sheets, Telegram/Gmail/Discord, HTTP Request, Respond to Webhook, AI Chain/Agent). Chip cuối: "Gần 20 node, nhưng chỉ có 4 việc".

**Lời thoại:**
"Năm buổi mình học gần hai mươi node, nghe nhiều, nhưng thật ra chỉ có bốn việc. Kích hoạt: khi nào flow chạy. Biến đổi: dữ liệu đổi hình dạng. Điều khiển: đi đường nào, đi lúc nào. Hành động và AI: tác động ra thế giới bên ngoài, gửi tin, ghi bảng, gọi AI. Khi các bạn gặp một node lạ, đừng sợ: hỏi 'nó thuộc nhóm nào?' là đã hiểu một nửa."

**Giải thích sâu:** đây là khung để học mọi node mới. Mọi workflow đều đi theo đường Kích hoạt → Biến đổi → Điều khiển → Hành động. AI Chain/Agent xếp chung nhóm "Hành động" vì chúng tác động tới dịch vụ AI bên ngoài (và có thể gọi công cụ).

**Chốt:** "Mọi workflow là: nhận, biến đổi, điều khiển, hành động."

**Học viên có thể hỏi:**
- *"Respond to Webhook thuộc nhóm nào?"* → Hành động: nó "hành động" là trả lời cho bên gọi.
- *"Node Sticky Note có tính không?"* → Không, nó chỉ là ghi chú trên canvas, không chạy.

## Slide 5: Nhóm Kích hoạt (Form, Webhook, Telegram Trigger)

**Trên slide:** ba thẻ có animation. Chip dưới: còn Manual Trigger, Chat Trigger và Schedule Trigger (hôm nay).

**Animation:**
- *Form Trigger:* ô "Gửi form" đi vào, ra item "tên · sđt".
- *Webhook:* **Người gọi** gửi ô `POST` sang Webhook; Webhook phát ra item sang node **Respond**; ô xanh `200 + JSON` chạy đường vòng nét đứt phía dưới về lại Người gọi, và Người gọi sáng xanh khi nhận kết quả.
- *Telegram Trigger:* ô "tin nhắn" vào, ra `{ text }`.

**Lời thoại:**
"Mọi workflow bắt đầu bằng một Trigger. Form Trigger là một trang form có link riêng, ai bấm Gửi là sinh ra một item. Ngoài đời nó giống Google Form hoặc form trên website của bạn.

Webhook thì khác một chút. Webhook là một địa chỉ URL để hệ thống khác gọi vào. Nhìn animation: bên trái là người gọi, có thể là website hay ứng dụng. Họ gửi một yêu cầu POST tới Webhook. Webhook sinh ra item, flow chạy, rồi node Respond to Webhook **trả lời** về cho người gọi, đường nét đứt phía dưới. Người gọi chờ đúng câu trả lời đó. Đó là ví dụ tra đơn ở Buổi 4: web gửi mã đơn, flow trả về thông tin đơn.

Telegram Trigger: khách nhắn tin cho bot, flow chạy ngay. Bên dưới, nó thực chất là một webhook mà Telegram gọi vào n8n mỗi khi có tin."

**Giải thích sâu:**
- *Form Trigger:* tạo ra **trang web form do n8n lưu trữ**. Có hai URL, Test và Production, như Webhook. Dữ liệu điền vào thành các trường của item (tên trường = nhãn ô nhập).
- *Webhook:* chọn phương thức (GET, POST…), có **Test URL** (chạy khi bạn bấm "Listen for test event", thấy dữ liệu ngay trong editor) và **Production URL** (chỉ chạy khi workflow đã **Publish**). Ô **Respond** quyết định khi nào trả lời: ngay lập tức; khi node cuối chạy xong; hoặc dùng node Respond to Webhook (như demo tra đơn). Dữ liệu gửi kèm nằm trong `body`, `query` (sau dấu ?), `headers`.
- *Telegram Trigger:* khi Publish, n8n đăng ký webhook với Telegram; mỗi tin gửi cho bot là một lần chạy. Lấy được `message.text` và `message.chat.id`.
- *Chip dưới:* Manual Trigger (bấm tay để thử, Buổi 1), Chat Trigger (khung chat thử của AI Agent, Buổi 4), Schedule Trigger (slide 22 hôm nay).

**Học viên có thể hỏi:**
- *"Webhook và HTTP Request khác nhau thế nào?"* → Ngược chiều nhau. Webhook là **nhận** (người ngoài gọi vào n8n). HTTP Request là **gọi** (n8n gọi ra ngoài).
- *"Tại sao Test URL chạy được mà Production URL báo lỗi?"* → Production URL chỉ chạy khi workflow đã Publish.
- *"Telegram Trigger có cần Publish không?"* → Có, nếu muốn bot trả lời liên tục. Khi thử trong editor thì bấm lắng nghe sự kiện.
- *"Một workflow có thể có hai Trigger không?"* → Có (ví dụ Form và Webhook cùng chạy chung phần xử lý), mỗi lần chỉ một Trigger kích hoạt.

## Slide 6: Nhóm Biến đổi (Edit Fields, Code, Wait)

**Trên slide:** ba thẻ: Edit Fields, Code, Wait.

**Animation:**
- *Edit Fields:* ô "tên · sđt · rác" vào, ra "ten · sdt" (xanh): rác bị bỏ, tên trường gọn lại.
- *Code:* ô "email dài" vào, ra "đã sạch".
- *Wait:* item vào, thanh vàng chạy đầy ("đợi 5 giây"), rồi item mới đi tiếp.

**Lời thoại:**
"Edit Fields là node mình dùng nhiều nhất. Nó đổi tên trường, thêm trường mới, bỏ trường thừa. Nhìn animation: vào ba thứ, trong đó có rác, ra hai thứ gọn gàng. Giá trị mới tạo bằng biểu thức trong hai ngoặc nhọn.

Code dùng khi node có sẵn không đủ. Ví dụ ở Buổi 4, email khiếu nại dài 3.795 ký tự, mình dùng Code làm sạch còn 1.526 ký tự trước khi gửi cho AI, vừa rẻ vừa chính xác hơn.

Wait là tạm dừng. Thanh vàng chạy đầy rồi item mới đi tiếp. Dùng khi gửi hàng loạt, để giãn nhịp, không bị dịch vụ chặn vì gửi quá nhanh."

**Giải thích sâu:**
- *Edit Fields (Set):* hai chế độ: Manual Mapping (thêm từng trường) và JSON. Tùy chọn "Include Other Input Fields" quyết định giữ hay bỏ các trường cũ.
- *Code:* hai chế độ: chạy cho từng item hoặc **một lần cho cả lô** (Run Once for All Items). Viết JavaScript; trả về mảng item `[{ json: {...} }]`. Nên bọc try/catch khi dữ liệu không chắc đúng.
- *Wait:* chờ một khoảng thời gian cố định, đến một ngày giờ, hoặc đến khi nhận một webhook. Với chờ dài, n8n lưu trạng thái và giải phóng bộ nhớ.
- Số neo Buổi 4: 11 email 3.795 → 1.526 ký tự (nhắc lại cho lớp thấy kết quả đo được).

**Học viên có thể hỏi:**
- *"Tôi không biết lập trình, có bắt buộc dùng Code không?"* → Không. Làm được nhiều việc chỉ bằng Edit Fields, IF, Switch. Khi cần Code, nhờ Assistant hoặc Claude viết (Buổi 5) rồi nhờ giải thích từng dòng.
- *"Wait bao lâu thì hợp lý?"* → Theo giới hạn của dịch vụ đích. Ví dụ Telegram cho khoảng 1 tin mỗi giây mỗi cuộc chat; gửi nhóm giới hạn thấp hơn. ⚠ Số cụ thể có thể thay đổi, xem tài liệu của dịch vụ.
- *"Edit Fields khác Code chỗ nào?"* → Edit Fields làm việc đơn giản bằng bấm chọn, an toàn, dễ đọc. Code linh hoạt nhưng dễ sai và khó bàn giao. Ưu tiên Edit Fields, hết đường mới dùng Code.

## Slide 7: Nhóm Điều khiển (IF, Switch, Loop Over Items)

**Trên slide:** ba thẻ.

**Animation:**
- *IF:* ô "đơn 2tr" đi nhánh **true** (xanh) lên trên; ô "đơn 90k" đi nhánh **false** (đỏ) xuống dưới.
- *Switch:* ba ô ("chờ CK", "đã giao", "hủy") đi ra ba cổng khác nhau.
- *Loop Over Items:* ba ô A, B, C đi lần lượt từng cái qua node "Gửi tin" rồi **quay lại** (đường nét đứt) về Loop; hết vòng ra nhánh **Done**.

**Lời thoại:**
"IF chia hai nhánh theo một điều kiện: đúng hoặc sai. Ví dụ đơn từ hai triệu thì đi nhánh VIP, báo Discord. Switch là nhiều nhánh: các quy tắc được xét **từ trên xuống**, khớp quy tắc nào đi nhánh đó. Các bạn còn nhớ câu đố '7 hay 6 VIP' ở Buổi 3 chứ? Đơn DH0015 vào nhầm nhánh vì thứ tự quy tắc. Đó là bài học: thứ tự quy tắc của Switch quyết định kết quả.

Loop Over Items xử lý từng nhóm item một. Nhìn đường nét đứt: item đi qua 'Gửi tin' xong thì quay lại Loop để lấy item kế tiếp. Hết item thì ra nhánh Done, và bạn nối tiếp phần việc sau vòng lặp ở đó."

**Giải thích sâu:**
- *IF:* so sánh chuỗi, số, ngày, boolean; có thể kết hợp nhiều điều kiện bằng AND/OR. Item đi theo **một** trong hai cổng.
- *Switch:* chế độ Rules (nhiều quy tắc) hoặc Expression. Có thể bật "Fallback Output" để bắt mọi trường hợp không khớp. Mặc định item khớp quy tắc **đầu tiên** rồi dừng (tùy chọn "Send data to all matching outputs" thay đổi điều này).
- *Loop Over Items:* tham số Batch Size (mặc định 1). Nếu **không** nối đường quay lại, vòng lặp chỉ chạy một lượt. Node phía sau vòng lặp phải nối vào nhánh **Done**.
- *Lưu ý:* với nhiều node, n8n **đã tự lặp từng item** mà không cần Loop. Chỉ cần Loop khi muốn xử lý theo từng nhóm/từng vòng có kiểm soát (ví dụ kèm Wait).

**Học viên có thể hỏi:**
- *"Khi nào dùng Loop, khi nào để n8n tự lặp?"* → Mặc định n8n tự chạy node cho từng item. Dùng Loop khi cần **kiểm soát nhịp** (gửi từng tin, chờ giữa các lần) hoặc cần chia lô.
- *"Switch hay nhiều IF lồng nhau?"* → Từ 3 nhánh trở lên dùng Switch cho gọn, dễ đọc.
- *"Sao item của tôi đi cả hai nhánh?"* → Nếu IF: không thể. Nếu Switch: kiểm tra tùy chọn gửi tới mọi output khớp. Nếu có hai nhánh mà thấy chạy hai lần: kiểm tra có 2 đường nối ra từ cùng một cổng không.

## Slide 8: Tách và gộp (Split Out, Aggregate, Summarize)

**Trên slide:** ba thẻ.

**Animation:** Split Out: một ô "3 món" thành ba ô "món 1, món 2, món 3". Aggregate: ba ô A, B, C gộp thành một ô `[A, B, C]`. Summarize: ba ô số "500k, 300k, 200k" thành một ô "tổng 1tr".

**Lời thoại:**
"Ba node này giải quyết cùng một chuyện: dữ liệu đang sai 'số lượng'. Split Out: một đơn hàng có ba món bên trong, tách thành ba dòng, mỗi dòng một món. Aggregate làm ngược lại: nhiều dòng gom thành một cục chứa danh sách, ví dụ gom mười khách thành một tin báo cáo. Summarize không giữ lại các phần, mà **tính ra con số**: tổng, đếm, trung bình, giống bảng Pivot trong Excel. Câu hỏi: gửi sếp báo cáo mười khách trong một tin thì dùng cái nào? Aggregate. Còn muốn biết tổng doanh thu? Summarize."

**Giải thích sâu:**
- *Split Out:* chọn trường chứa mảng; tùy chọn "Include: All Other Fields" để giữ các trường khác của item gốc (lưu ý Buổi 3: món nằm trong `items`, ví dụ `$json.items.sl`).
- *Aggregate:* "Individual Fields" (gom một trường) hoặc "All Item Data" (gom cả item). Kết quả là **một** item.
- *Summarize:* chọn hàm (Count, Sum, Average, Min, Max, Concatenate…) và có thể "Split by" một trường để nhóm.

**Học viên có thể hỏi:**
- *"Tôi gom xong mà tin nhắn có dấu ngoặc [ ] xấu quá?"* → Dùng Code hoặc biểu thức `.join('\n')` để nối thành văn bản trước khi gửi.
- *"Summarize khác Aggregate chỗ nào?"* → Aggregate giữ nguyên các phần tử; Summarize **tính ra** số.

## Slide 9: Nhóm Hành động (Sheets, gửi tin, HTTP Request)

**Trên slide:** ba thẻ: Google Sheets, "Gửi tin, gửi thư" (Telegram · Gmail · Discord), HTTP Request.

**Animation:**
- *Google Sheets:* ba ô item rơi vào bảng, thành ba dòng mới.
- *Gửi tin, gửi thư:* ba hàng chạy lần lượt: Telegram → "tin nhắn"; Gmail → "thư"; Discord → "kênh chat", vào khung "Người nhận".
- *HTTP Request:* node gửi `GET` tới API, API trả `{ json }` về, node sinh ra "dữ liệu".

**Lời thoại:**
"Đây là nhóm tác động ra thế giới thật nên cần credential. Google Sheets: đọc, thêm dòng, cập nhật dòng. Mẹo Buổi 2: 'Append or Update' so khớp theo một cột khóa như email, nên không bị trùng.

Telegram, Gmail, Discord cùng một kiểu: item vào, tin hoặc thư ra. Khác nhau ở credential và ứng dụng đích.

HTTP Request là cánh cửa tới mọi dịch vụ chưa có node riêng. Nó gửi yêu cầu, chờ API trả lời, rồi biến câu trả lời thành dữ liệu. Ở Buổi 3 mình dùng nó gọi Zalo Bot. Nhớ: token Zalo nằm trong URL, nên file JSON có token. Đừng chia sẻ."

**Giải thích sâu:**
- *Sheets:* thao tác chính: Append (thêm cuối), Update (sửa theo cột khớp), Append or Update, Get Row(s), Delete. Mỗi dòng đọc ra là một item; ghi một item là một dòng.
- *Telegram/Gmail/Discord:* cần credential (token bot, OAuth, webhook URL). Telegram cần **Chat ID**. Gmail gửi bằng tài khoản đã đăng nhập.
- *HTTP Request:* GET lấy, POST gửi; header, query, body. Nhiều API bắt buộc xác thực (slide 15).

**Học viên có thể hỏi:**
- *"Dữ liệu ghi vào Sheets bị trùng mỗi lần chạy lại?"* → Dùng Append or Update với cột khóa (slide 23 nói thêm).
- *"Có gửi Zalo, Messenger không?"* → Có qua HTTP Request hoặc dịch vụ trung gian; Zalo Bot đã demo Buổi 3. Zalo OA/ZNS có phí và quy trình riêng.
- *"Token/khóa của tôi để ở đâu cho an toàn?"* → Trong **Credentials**, không dán thẳng vào ô node hay URL, vì sẽ lộ khi chia sẻ file hay chụp ảnh.

## Slide 10: Nhóm AI (Chain, Agent, phụ kiện)

**Trên slide:** ba thẻ: Basic LLM Chain, AI Agent, Phụ kiện của Agent.

**Animation:**
- *Chain:* ô "prompt" vào, hỏi Gemini ("hỏi"/"đáp"), ra `{ JSON }`.
- *Agent:* câu hỏi vào; Agent gọi **Tra đơn** (công cụ) và đọc **Nhớ chat** (trí nhớ), lặp, rồi mới "trả lời".
- *Phụ kiện:* AI Agent ở giữa, lần lượt sáng ba ổ: Model, Memory, Tool.

**Lời thoại:**
"Basic LLM Chain là một lượt hỏi đáp theo khuôn: bạn đưa prompt, model trả lời, xong. Muốn kết quả là JSON có cấu trúc thì thêm Output Parser. Ở Buổi 4, Phan_Tich_AI phân loại khiếu nại thành cảm xúc, mức gấp, nhóm vấn đề, tóm tắt.

AI Agent khác ở chỗ nó **tự quyết định** gọi công cụ nào. Nhìn animation: có câu hỏi, Agent gọi công cụ tra đơn, đọc kết quả, xem lại trí nhớ cuộc trò chuyện, có thể gọi nhiều lần, rồi mới trả lời. Tro_Ly_Shop gọi Tra_Don_Hang khi khách hỏi đơn.

Ba ổ phụ kiện của Agent: Chat Model là bộ não, mình dùng Gemini. Memory là trí nhớ hội thoại. Tool là tay chân. Ổ thứ tư, Output Parser, không có sẵn: muốn ép đầu ra đúng khuôn thì bật Require Specific Output Format trong Options, lúc đó ổ mới hiện ra. Một model hay một tool có thể dùng chung cho nhiều Agent."

**Giải thích sâu:**
- *Chain vs Agent:* Chain là dây chuyền cố định, rẻ, dễ đoán. Agent linh hoạt, nhưng tốn nhiều lượt gọi model, khó đoán hơn, cần mô tả công cụ và rào chắn rõ.
- *Memory:* Window Buffer Memory nhớ N lượt gần nhất theo sessionId. Khi n8n khởi động lại, memory dạng đơn giản có thể mất ⚠.
- *Chi phí:* mỗi lượt gọi model tốn token/credits; Agent gọi công cụ nhiều vòng nên tốn hơn Chain.
- Tên thật trong flow: `Phan_Tich_AI` (Chain), `Tro_Ly_Shop` (Agent), `Gemini_Chat` (model dùng chung), `Nho_Hoi_Thoai` (memory), `Tra_Don_Hang` (tool).

**Chốt:** "Chain là dây chuyền cố định, Agent là nhân viên tự xoay xở."

**Học viên có thể hỏi:**
- *"Khi nào dùng Chain, khi nào dùng Agent?"* → Việc có các bước cố định (phân loại, tóm tắt, trích thông tin): Chain. Việc cần **chọn hành động** theo tình huống (trả lời khách, tra cứu nhiều nguồn): Agent.
- *"AI có thể làm sai không?"* → Có. Luôn có bước kiểm đầu ra (ví dụ Kiem_Tra_AI ở Buổi 4) và không cho AI quyền làm việc không rút lại được.
- *"Dùng model nào khác Gemini được không?"* → Được, chỉ cần thay node Chat Model (OpenAI, Claude…) và credential tương ứng.

## Slide 11: Ghép lại, mỗi buổi một workflow

**Trên slide:** bảng Buổi, Workflow, Node mới. Dòng 6 (cam) là hôm nay.

**Lời thoại:**
"Nhìn lại cả khóa. Buổi 1: 01_ThongBao, Manual Trigger, Edit Fields, IF, Telegram. Buổi 2: 02_DangKy, Form Trigger, Google Sheets, Gmail, nhóm Telegram. Buổi 3: 03_DonHang, một loạt node điều khiển và gộp, cộng HTTP Request và Discord. Buổi 4: 04_KhieuNai, Webhook, Telegram Trigger, Chain, Agent, Code. Buổi 5 không thêm node mới: mình nhờ Assistant và Claude dựng chính những node đó. Hôm nay: Schedule Trigger, Error Trigger, Retry On Fail, Stop and Error.

Câu mình muốn các bạn mang về: học node mới thật ra là hiểu ba thứ, đầu vào, việc nó làm, đầu ra."

**Giải thích sâu:** slide chuyển từ "nhìn lại" sang "cái mới". Nếu còn giờ, hỏi lớp "node nào còn mơ hồ nhất?" rồi mở lại animation của node đó (phím M để nhảy slide).

---

## PHẦN 2 · CHƯA HỌC TỚI (20 phút)

## Slide 12: Chia phần 2

**Lời thoại:**
"Nói thật với các bạn: các flow trong khóa chạy trên máy mình, tài khoản mình, dữ liệu giả. Khi đưa ra ngoài đời, mỗi node có thêm một lớp nữa: khóa cửa, giới hạn và quy mô. Không phải để các bạn học hết hôm nay, mà để biết chỗ nào còn chưa biết."

## Slide 13: Mỗi node còn gì chưa học

**Trên slide:** bảng 4 cột: Node · Đã học · Chưa học (nâng cao) · Khi nào gặp; mỗi lần bấm một hàng (Webhook, HTTP Request, Google Sheets, Code, Loop·Wait, AI Chain·Agent).

**Lời thoại:** đi từng hàng, mỗi hàng khoảng 30 giây. "Webhook: đã học nhận và trả JSON, chưa học xác thực, và bạn sẽ cần khi mở ra internet thật." Rồi tương tự cho các hàng còn lại. Nhấn hai hàng đầu vì có slide riêng (14, 15).

**Giải thích sâu từng hàng:**
- *Webhook:* xác thực (Header, Basic, JWT), kiểm **chữ ký** nội dung (HMAC), giới hạn IP. Cần khi URL webhook công khai trên mạng.
- *HTTP Request:* OAuth2, phân trang (API trả nhiều trang), timeout, Import cURL. Cần khi gọi API thật của đối tác.
- *Google Sheets:* đọc có lọc theo điều kiện, **hạn mức API** của Google (số lần đọc/ghi mỗi phút), khi dữ liệu lớn nên chuyển sang database. Cần khi dữ liệu lớn hoặc nhiều flow cùng ghi một bảng.
- *Code:* chạy một lần cho cả lô, bắt lỗi try/catch. Cần khi xử lý phức tạp.
- *Loop · Wait:* giới hạn tốc độ (**rate limit**: dịch vụ chỉ cho gọi N lần mỗi phút), chia việc lớn thành workflow con (Sub-workflow). Cần khi gửi hàng nghìn tin.
- *AI Chain · Agent:* RAG (để AI đọc tài liệu của bạn qua Vector Store), kiểm soát chi phí, rào chắn (guardrails), đánh giá chất lượng. Cần khi AI trả lời khách thật.

**Học viên có thể hỏi:**
- *"RAG là gì?"* → Cho AI **tra cứu tài liệu của bạn** (bảng giá, chính sách…) trước khi trả lời, thay vì chỉ dựa vào kiến thức sẵn có. Khóa Dify đã nhắc; trong n8n có các node Vector Store.
- *"Rate limit là gì?"* → Dịch vụ giới hạn số lần gọi trong một khoảng thời gian; vượt thì trả lỗi 429 (Too Many Requests). Cách xử lý: Wait/Loop giãn nhịp, Retry On Fail chờ rồi thử lại.

## Slide 14: Webhook, ai biết URL là gọi được

**Trên slide:** animation lớn bên trái, khung "Các cách khóa cửa" bên phải, hai ghi chú dưới.

**Animation:** hai người gọi: **Người lạ** gửi `POST (không khóa)` vào Webhook (Header Auth): viền đỏ sáng, hiện "401/403 · từ chối". **App của bạn** gửi `POST + khóa bí mật`: viền xanh, hiện "xác thực đúng", rồi mới tới "Chạy flow".

**Lời thoại:**
"Webhook mà không khóa thì **ai biết URL cũng chạy được flow của bạn**. Giả sử flow của bạn gửi tin Telegram bằng tài khoản của bạn, hoặc ghi vào Google Sheets của bạn. Người lạ chỉ cần biết URL là có thể kích hoạt, spam hàng nghìn lần. Nhìn animation: người lạ gửi yêu cầu không có khóa, bị chặn ngay ở cửa. App của bạn gửi kèm khóa bí mật, đúng khóa mới được vào.

Cách đơn giản nhất là **Header Auth**: bạn tạo một khóa bí mật, đặt trong credential, node Webhook kiểm header đó. Bên gọi phải gửi đúng header. Ngoài ra còn Basic Auth là tên và mật khẩu, JWT là token có chữ ký và hết hạn, giới hạn IP chỉ nhận từ địa chỉ cho phép, và chữ ký HMAC thì bên gửi ký nội dung, flow dùng Code kiểm lại.

Hai lưu ý: khóa bí mật **không dán vào ảnh chụp, không để trong file JSON chia sẻ**. Và nhớ Test URL khác Production URL."

**Giải thích sâu:**
- *Header Auth trong n8n:* ở node Webhook, ô **Authentication** chọn Header Auth, tạo credential: **Name** là tên header (ví dụ `X-API-Key`), **Value** là chuỗi khóa bí mật. Bên gọi gửi header đó; sai hoặc thiếu thì n8n từ chối (mã 401 hoặc 403 ⚠ chưa thử mã chính xác, nói "bị từ chối").
- *Cách thử nhanh (nếu muốn demo):* mở trình duyệt gõ Production URL: thấy bị từ chối. Dùng Postman hoặc curl gửi kèm header đúng: chạy được.
- *Basic Auth / JWT Auth:* cũng chọn ở ô Authentication. JWT dùng khi hệ thống bên kia đã phát token (ví dụ ứng dụng đăng nhập của bạn).
- *IP(s) Whitelist:* ở mục Options của node Webhook; chỉ nhận từ IP liệt kê. Phù hợp khi bên gọi có IP cố định.
- *HMAC:* ví dụ cổng thanh toán gửi kèm một chữ ký tính từ nội dung và khóa chung; flow tính lại bằng node Crypto/Code và so sánh. Node Webhook **không** có sẵn tùy chọn này. Chỉ nhắc để biết tồn tại.
- *Ngoài đời:* website bán hàng, cổng thanh toán, form ngoài gọi vào webhook của bạn.

**Học viên có thể hỏi:**
- *"Webhook của tôi đã lỡ lộ URL thì sao?"* → Đổi **path** của webhook (URL mới), thêm xác thực, kiểm lại Executions xem có lần chạy lạ không.
- *"Telegram Trigger có cần khóa không?"* → n8n tự đăng ký URL ngẫu nhiên với Telegram; mức bảo vệ khác. Nhưng vẫn nên giới hạn ai được nhắn (kiểm Chat ID) nếu bot làm việc nhạy cảm.
- *"Header Auth có an toàn tuyệt đối không?"* → Không, nhưng đủ chặn người lạ chỉ biết URL. Dùng HTTPS (n8n Cloud mặc định có) và không chia sẻ khóa.

## Slide 15: HTTP Request, bốn điều chưa học

**Trên slide:** animation phân trang, khung "Cần biết" 4 mục, ghi chú mẹo Import cURL.

**Animation:** API có ba trang. Node gọi lần lượt, mỗi trang trả 100 dòng; bộ đếm tăng 100 → 200 → 300 dòng.

**Lời thoại:**
"Gọi API thật luôn gặp bốn chuyện. Một: **xác thực**. Nhiều API đòi khóa. Chọn Predefined, tức credential có sẵn của dịch vụ đó, hoặc loại chung: Header, Basic, OAuth2. Hai: **phân trang**. API thường chỉ trả 100 dòng mỗi lần, node phân trang tự gọi trang kế tiếp cho đến hết, nhìn animation đếm 100, 200, 300. Ba: **timeout và retry**, API chậm hay trả 429 thì chờ và thử lại. Bốn, mẹo hay nhất: **Import cURL**. Tài liệu API nào cũng có ví dụ lệnh curl. Bạn dán vào, node tự điền hết."

**Giải thích sâu:**
- *Authentication:* trong node, mục Authentication có None, Predefined Credential Type, Generic Credential Type (Basic, Bearer, Header, Query, OAuth1/2, Digest…).
- *Pagination:* trong mục Options → Pagination; cần biết cách API báo "còn trang" (tham số `page`, con trỏ `next`…). ⚠ Cấu hình phụ thuộc từng API, nên mở tài liệu API.
- *Timeout, Retry:* Options → Timeout; tab Settings của node → Retry On Fail (slide 19).
- *Import cURL:* nút ở đầu node HTTP Request (Import cURL). Dán lệnh, bấm Import, n8n điền URL, phương thức, header, body. Kiểm lại thông tin nhạy cảm trước khi lưu.
- Nếu có mạng, demo 30 giây: lấy một lệnh curl công khai (ví dụ API thời tiết miễn phí), dán vào, bấm Execute. ⚠ Chuẩn bị sẵn một lệnh curl đã thử.

**Học viên có thể hỏi:**
- *"cURL là gì?"* → Một công cụ gửi yêu cầu web bằng dòng lệnh. Tài liệu API thường cho ví dụ dạng curl vì ngắn gọn.
- *"429 là gì?"* → Gọi quá nhanh/quá nhiều (Too Many Requests). Chờ rồi thử lại, giãn nhịp bằng Wait.
- *"401 và 403 khác nhau?"* → 401: chưa xác thực hoặc sai khóa. 403: đã xác thực nhưng **không có quyền**.

## Slide 16: Những node chưa gặp

**Trên slide:** tám ô: **Merge, Filter, Remove Duplicates, Sort·Limit** (hàng 1) và **Date & Time, Execute Sub-workflow, Stop and Error, Data Table·Database** (hàng 2); ghi chú "cách tự học một node mới"; chip "Không cần thuộc hết".

**Lời thoại:**
"Còn những node có sẵn mà khóa chưa dùng. Merge ghép hai luồng dữ liệu. Filter chỉ cho item đạt điều kiện đi tiếp, gọn hơn IF khi bạn không cần nhánh sai. Remove Duplicates bỏ item trùng, kể cả trùng với lần chạy trước. Sort và Limit sắp xếp, lấy N dòng đầu. Date & Time cộng trừ ngày, đổi định dạng, đổi múi giờ. Execute Sub-workflow gọi workflow khác như một hàm, để tách flow lớn thành khối nhỏ. Stop and Error cố ý báo lỗi, hôm nay mình dùng nó để thử Error Workflow. Data Table hay database lưu dữ liệu ngay trong n8n hoặc trong Postgres, thay Google Sheets khi dữ liệu lớn.

Cách tự học node mới: mở node, đọc mô tả từng ô; tìm Template cùng việc trên trang n8n; hỏi Assistant hoặc Claude như Buổi 5, rồi chạy thử với dữ liệu giả. Không cần thuộc hết, cần biết nó tồn tại để biết đi tìm."

**Giải thích sâu:**
- *Merge:* chế độ Append (nối), Combine (ghép theo vị trí hoặc theo trường khớp, giống VLOOKUP), Choose Branch.
- *Remove Duplicates:* hai kiểu: bỏ trùng trong lần chạy hiện tại; hoặc bỏ item đã xử lý ở **các lần chạy trước** (dùng cho slide 23).
- *Execute Sub-workflow:* workflow con có trigger "When Executed by Another Workflow".
- *Data Table:* bảng dữ liệu lưu trong chính n8n (có thể không có ở mọi phiên bản/gói) ⚠ kiểm trên tài khoản của lớp.
- *Giải lao 10 phút sau slide này.*

**Học viên có thể hỏi:**
- *"Filter khác IF thế nào?"* → IF luôn có hai nhánh. Filter chỉ giữ item đạt điều kiện, item không đạt bị bỏ.
- *"Template là gì?"* → Workflow mẫu cộng đồng và n8n chia sẻ, bấm là nhập vào workspace.

---

## PHẦN 3 · KIẾN THỨC BUỔI 6 (35 phút)

## Slide 17: Chia phần 3

**Lời thoại:**
"Câu hỏi để các bạn nghĩ: workflow đang chạy mà một ngày không ai ngồi đó, chuyện gì xảy ra? Workflow chạy được hôm nay chưa chắc chạy được tuần sau. Phần này học bốn việc: tự thử lại, tự báo lỗi, chạy đúng giờ, và không làm hai lần."

## Slide 18: Lỗi nguy hiểm nhất là lỗi không ai biết

**Trên slide:** animation 7 ô T2…CN; khung "Ba lớp phòng vệ"; chip "Lỗi không tránh được. Lỗi không ai biết thì tránh được".

**Animation:** T2, T3 xanh "ổn"; từ T4 chuyển đỏ "lỗi" lần lượt; rồi hiện hai dòng: "Từ thứ Tư flow đã lỗi mà không ai báo. Đến thứ Bảy khách mới hỏi: bài đăng đâu rồi?"

**Lời thoại:**
"Nhìn bảy ngày này. Thứ Hai, thứ Ba bình thường. Thứ Tư flow bắt đầu lỗi, và **không ai biết**, vì flow chạy tự động lúc không ai ngồi nhìn. Đến thứ Bảy khách nhắn hỏi sao không thấy bài đăng, lúc đó mình mới biết. Lỗi thì khó tránh: mạng đứt, API đổi, token hết hạn. Nhưng lỗi **không ai biết** thì tránh được. Mình có ba lớp phòng vệ. Lớp một: Retry On Fail, lỗi vặt thì tự thử lại. Lớp hai: On Error, vẫn lỗi thì chọn cách xử lý. Lớp ba: Error Workflow, không cứu được thì báo cho người."

**Giải thích sâu:**
- Trong n8n, workflow tự chạy (Schedule, Webhook) lỗi sẽ **chỉ ghi vào tab Executions** (đỏ), không ai nhận thông báo nếu không cài lớp 3.
- Lỗi thường gặp: mạng/dịch vụ tạm thời (retry giải quyết được), hết hạn credential/OAuth (cần người xử lý), dữ liệu đầu vào bất thường (cần kiểm hoặc nhánh lỗi), hết quota hoặc hết lượt chạy.
- Ba lớp đi từ **tự động nhất** đến **nhờ người**.

**Học viên có thể hỏi:**
- *"Tôi xem lỗi ở đâu?"* → Tab **Executions** của workflow (hoặc mục Executions toàn cục): lần chạy đỏ, mở ra thấy node đỏ và nội dung lỗi.
- *"Ai báo lỗi cho tôi nếu tôi không cài gì?"* → Không ai cả; đó là lý do cần lớp 3.

## Slide 19: Lớp 1, Retry On Fail

**Trên slide:** animation Retry; bảng 3 ô Settings; ghi chú "Nên bật…/Cẩn thận…"; chip "Thử lại 3 lần mà vẫn lỗi thì sang lớp 2".

**Animation:** item vào node "Gửi Telegram": lần 1 ✗ (đỏ), lần 2 ✗ (đỏ), lần 3 ✓ (xanh), item đi ra.

**Lời thoại:**
"Lớp một: Retry On Fail. Mở node, sang tab Settings, bật Retry On Fail. Nhiều lỗi chỉ là tạm thời: mạng chập chờn, dịch vụ quá tải vài giây. Thử lại là hết. Nhìn animation: lần một lỗi, lần hai lỗi, lần ba thành công, flow chạy tiếp, không ai phải biết. Có hai ô chính: Max Tries, thử tối đa mấy lần, mặc định 3; và Wait Between Tries, chờ bao nhiêu mili giây giữa hai lần.

Nên bật cho các node gọi ra ngoài: HTTP Request, Telegram, Sheets, AI. Nhưng cẩn thận với node làm việc **không rút lại được**, như gửi tin hoặc đăng bài. Có trường hợp node đã gửi được thật nhưng báo lỗi nhầm, ví dụ mạng đứt đúng lúc nhận xác nhận. Lúc đó thử lại sẽ gửi lần nữa, khách nhận hai tin. Chuyện này mình giải quyết ở slide 23."

**Giải thích sâu:**
- Vị trí: mở node → tab **Settings** → bật **Retry On Fail** → hiện Max Tries (mặc định 3) và Wait Between Tries (mặc định 1000 ms). ⚠ Giới hạn tối đa của hai ô (thường là 5 lần và 5000 ms) kiểm trên giao diện Cloud.
- Retry chỉ xử lý lỗi **của chính node đó**; sau khi hết số lần mà vẫn lỗi, node mới được coi là lỗi và chuyển sang lớp 2.
- Lỗi **không nên retry:** sai mật khẩu/credential, sai dữ liệu đầu vào (thử lại 3 lần vẫn sai).
- File demo `06_DangBai.json` đã bật Retry cho `Dang_Bai` (3 lần, chờ 3 giây).

**Học viên có thể hỏi:**
- *"Retry có tốn credits/lượt chạy không?"* → Retry **trong cùng một node** thường không tính thêm execution, nhưng tốn thời gian và (với AI) tốn token ⚠ kiểm theo gói.
- *"Đặt Wait Between Tries bao nhiêu?"* → 2–5 giây cho lỗi mạng; dịch vụ có rate limit thì đặt dài hơn.
- *"Câu 'gửi hai lần' nghĩa là gì?"* → Ví dụ: Telegram đã nhận tin và gửi cho khách, nhưng phản hồi 'OK' về n8n bị mất. n8n tưởng gửi thất bại nên gửi lại. Kết quả: hai tin giống nhau.

## Slide 20: Lớp 2, On Error

**Trên slide:** ba thẻ có animation: **Stop Workflow** (mặc định), **Continue**, **Continue (error output)**.

**Animation:** chuỗi 3 node Lấy → Gửi tin → Lưu, node giữa lỗi:
- *Stop:* item đỏ "lỗi" dừng ở "Gửi tin", ô "Lưu" không sáng. "Cả flow dừng".
- *Continue:* item vàng vẫn đi tiếp tới "Lưu". "Bỏ qua lỗi, đi tiếp (dữ liệu có thể thiếu)".
- *Error output:* node có cổng riêng cho lỗi, item đi nhánh "Báo lỗi".

**Lời thoại:**
"Node đã thử lại hết mà vẫn lỗi, giờ làm sao? Vào Settings, mục On Error, có ba lựa chọn. Mặc định là Stop Workflow: dừng cả flow, execution báo đỏ, ô Lưu không chạy. Hợp khi bước này hỏng thì các bước sau vô nghĩa. Continue: bỏ qua lỗi, item vẫn đi tiếp. Hợp khi bước phụ hỏng cũng không sao, nhưng cẩn thận, dữ liệu phía sau có thể thiếu. Continue với error output: node mọc thêm một cổng riêng cho lỗi, mình nối cổng đó vào nhánh xử lý: ghi nhật ký, báo Telegram, hoặc thử đường khác. Câu hỏi: node lưu Sheets lỗi, các bạn chọn gì? Thường là Stop, hoặc cổng lỗi để báo; không nên Continue vì sẽ tưởng đã lưu mà thật ra chưa."

**Giải thích sâu:**
- Tên đúng trong giao diện: **Stop Workflow** · **Continue** · **Continue (using error output)**. Vị trí: tab Settings → **On Error**.
- *Continue:* node lỗi trả lại **dữ liệu đầu vào** (kèm thông tin lỗi tùy phiên bản) để chạy tiếp. ⚠ Xem output thực tế khi demo.
- *Error output:* chỉ có ở node hỗ trợ; xuất hiện cổng thứ hai "Error". Item lỗi ra cổng đó, kèm nội dung lỗi để dùng trong tin báo.
- Chọn theo hệ quả: bước **bắt buộc** thì Stop; bước **phụ** (gửi thêm email cảm ơn) thì Continue; bước muốn **tự xử lý** thì error output.

**Học viên có thể hỏi:**
- *"Mặc định là gì nếu tôi không chọn?"* → Stop Workflow.
- *"Continue có làm tôi mất dấu lỗi không?"* → Execution có thể vẫn xanh dù có node lỗi bị bỏ qua: đó là rủi ro. Nếu dùng Continue, nên kiểm kết quả ở bước sau.

## Slide 21: Lớp 3, Error Workflow

**Trên slide:** animation lớn; ba ô hướng dẫn ① ② ③; ghi chú "Một Error Workflow dùng chung".

**Animation:** workflow `06_DangBai` (Soạn bài → Đăng bài): "Đăng bài" đỏ; một item "lỗi!" đi xuống **Error Trigger** của workflow `99_BaoLoi` → **Telegram** → tin "Lỗi 06_DangBai · Đăng bài" hiện trên điện thoại.

**Lời thoại:**
"Lớp ba: Error Workflow. Đây là một workflow **riêng**, chuyên 'nghe' lỗi của các workflow khác. Nhìn animation: flow đăng bài lỗi ở node Đăng bài. n8n tự gửi thông tin lỗi sang workflow 99_BaoLoi, bắt đầu bằng Error Trigger, rồi Telegram gửi tin về điện thoại bạn, ghi tên workflow, node lỗi, nội dung lỗi, link mở execution.

Làm ba bước. Một: dựng 99_BaoLoi, chỉ cần hai node, Error Trigger nối Telegram, rồi Publish. Hai: ở từng workflow cần canh, vào Settings, ô Error workflow, chọn 99_BaoLoi. Ba, và đây là chỗ nhiều bạn vấp: Error Workflow **chỉ chạy khi flow tự chạy**, tức theo lịch hoặc webhook. Bạn bấm chạy tay trong editor thì nó không báo. Một workflow 99_BaoLoi dùng chung được cho mọi workflow."

**Giải thích sâu:**
- *Error Trigger* cho ra dữ liệu gồm `workflow.name`, `workflow.id`, `execution.id`, `execution.url` (link mở execution), `execution.error.message`, `execution.lastNodeExecuted` (tên node cuối cùng chạy), `execution.mode`. Đây chính là các trường dùng trong tin Telegram của file `99_BaoLoi.json`.
- *Gắn:* mở workflow cần canh → **Settings** (biểu tượng ⋯ hoặc nút cài đặt của workflow) → **Error workflow** → chọn `99_BaoLoi` → Save. ⚠ Tên menu có thể khác một chút theo phiên bản Cloud.
- *Điều kiện:* workflow chứa Error Trigger phải **Publish** thì mới nhận lỗi. Workflow cần canh cũng phải chạy **tự động** (Publish với lịch/webhook).
- *Lỗi của chính 99_BaoLoi:* nếu Telegram trong 99_BaoLoi hỏng (token hết hạn) thì không ai được báo. Thỉnh thoảng thử lại.
- *Mẹo:* ngoài Telegram có thể báo qua Gmail, Slack, Discord, ghi vào Sheets "nhật ký lỗi".

**Học viên có thể hỏi:**
- *"Tôi bấm Execute mà không thấy tin báo lỗi?"* → Đúng, vì chạy tay không kích hoạt Error Workflow. Phải để lịch/webhook tự chạy.
- *"Một 99_BaoLoi cho nhiều workflow được không?"* → Được và nên làm vậy, dùng chung.
- *"Workflow nào cũng cần Error Workflow không?"* → Workflow tự chạy và quan trọng thì cần. Workflow bấm tay thử nghiệm thì không.

## Slide 22: Schedule Trigger, chạy theo lịch

**Trên slide:** animation đồng hồ; bảng 4 mẫu cron; ghi chú "Cron là gì"; ghi chú đỏ "hai bẫy".

**Animation:** kim đồng hồ quay tới 9 giờ, node Schedule sáng, phát item; nhãn "9 giờ sáng mỗi ngày" và `0 0 9 * * *`.

**Lời thoại:**
"Schedule Trigger là Trigger thứ năm của chúng ta: lần này không có ai bấm, đồng hồ bấm thay. Nhìn animation: kim chạy tới 9 giờ, node Schedule phát một item, flow chạy.

Có hai cách đặt lịch. Cách dễ: chọn Interval, ví dụ mỗi ngày lúc 9 giờ, mỗi 15 phút. Cách mạnh: **Cron**. Cron là cách viết lịch ngắn gọn bằng sáu ô, trong n8n theo thứ tự: giây, phút, giờ, ngày, tháng, thứ. Dấu sao nghĩa là 'mọi'. Ví dụ `0 0 9 * * *` nghĩa là giây 0, phút 0, giờ 9, mọi ngày: 9 giờ sáng mỗi ngày. `0 0 8 * * 1` là 8 giờ thứ Hai. `0 */15 * * * *` là mỗi 15 phút. Không cần nhớ, có thể nhờ AI viết.

Hai cái bẫy. Một: workflow phải **Publish** thì lịch mới chạy. Hai: **múi giờ**. Lịch chạy theo múi giờ của workflow. Vào Settings kiểm múi giờ cho đúng Asia/Ho_Chi_Minh, nếu không '9 giờ sáng' có thể thành 2 giờ sáng hoặc 16 giờ."

**Giải thích sâu:**
- *Cron 6 ô của n8n:* `giây phút giờ ngày-trong-tháng tháng thứ-trong-tuần`. Cron Linux gốc chỉ có 5 ô (không có giây); gặp mẫu 5 ô trên mạng thì **thêm `0 ` ở đầu**. Thứ: 0 hoặc 7 là Chủ nhật, 1 là thứ Hai.
- *Giải thích mẫu:* `0 0 9 1 * *` = 9:00 ngày 1 mỗi tháng. `*/15` = "mỗi 15 đơn vị".
- *Múi giờ:* đặt ở Settings của workflow (Timezone); nếu không đặt thì lấy theo mặc định của tài khoản/instance. ⚠ Kiểm múi giờ mặc định của Cloud của GV trước giờ dạy.
- *Publish:* nếu chỉ lưu mà không Publish, lịch **không chạy**. Ngược lại, workflow Publish với lịch dày (mỗi vài phút) sẽ ăn hết lượt chạy của gói dùng thử (1.000 lượt/14 ngày): nhớ Unpublish sau khi thử.
- *Thử lịch nhanh:* đặt "mỗi 2 phút", Publish, đợi, rồi trả về lịch thật.

**Học viên có thể hỏi:**
- *"Cron là gì? Tôi không biết lập trình có dùng được không?"* → Là cách viết lịch bằng các số. Không cần nhớ: dùng chế độ Interval bấm chọn; hoặc nhờ AI "viết cron cho 8 giờ sáng thứ Hai mỗi tuần theo định dạng n8n 6 ô".
- *"Sao lịch của tôi không chạy?"* → Kiểm: đã Publish chưa; múi giờ; cron có đúng 6 ô không; xem tab Executions.
- *"Máy tôi tắt thì lịch có chạy không?"* → Trên **n8n Cloud**: có, vì chạy trên máy chủ của n8n. Trên n8n cài ở máy cá nhân: **không**, máy phải bật.

## Slide 23: Chạy đúng một lần (idempotent)

**Trên slide:** animation hai dòng; ba ô giải pháp; chip "Idempotent = chạy lại bao nhiêu lần, kết quả vẫn như chạy một lần".

**Animation:** dòng trên "Không kiểm tra": hai lần "bài 1" qua "Đăng bài" → hai bài đăng ("đăng lần 1", "đăng LẦN 2 ✗" đỏ). Dòng dưới "Có kiểm tra": lần một qua "Đã đăng chưa?" → "đăng 1 lần" (xanh); lần hai bị "chặn: đã đăng".

**Lời thoại:**
"Retry, chạy lại bằng tay, hai lịch trùng giờ: những thứ đó đều có thể làm flow chạy **hai lần** cho cùng một việc. Nhìn dòng trên: không kiểm tra, bài một bị đăng hai lần. Dòng dưới: trước khi đăng, flow hỏi 'đã đăng chưa?'. Lần đầu chưa, đăng. Lần hai rồi, chặn.

Có ba cách. Một: **hỏi trước khi làm**: Google Sheets có cột da_dang; chưa đánh dấu thì đăng, đăng xong thì đánh dấu. Hai: node **Remove Duplicates**, tự nhớ item đã thấy và bỏ item trùng. Ba: **Append or Update** theo cột khóa, có rồi thì cập nhật, không tạo dòng mới.

Tên gọi của tính chất này là **idempotent**: chạy lại bao nhiêu lần, kết quả vẫn như chạy một lần. Ví dụ bấm nút 'tắt đèn' hai lần, đèn vẫn tắt, nên idempotent. Bấm nút 'đổi trạng thái đèn' hai lần thì đèn lại sáng, không idempotent."

**Giải thích sâu:**
- *Vì sao quan trọng:* retry và chạy lại là tính năng tốt, nhưng chỉ an toàn nếu thao tác idempotent. Thao tác **đọc** thì luôn an toàn. Thao tác **ghi/gửi** cần kiểm.
- *Cách 1 (cột đánh dấu):* sau khi đăng thành công, ghi `da_dang = TRUE` vào dòng bài; lần sau lọc bỏ các dòng đã đánh dấu. Dùng **mã bài/mã đơn** làm khóa duy nhất.
- *Cách 2 (Remove Duplicates):* chế độ "Remove items processed in previous executions" nhớ giá trị khóa giữa các lần chạy. ⚠ Chưa kiểm khi chạy tay nhiều lần.
- *Cách 3 (Append or Update):* cột khớp là khóa (email, mã). Tránh dòng trùng trong Sheets, nhưng **không ngăn gửi tin hai lần**.
- *Phát âm:* "ai-đem-pô-tần" (idempotent). Học viên không cần nhớ từ này, nhớ ý "chạy lại không hại".

**Học viên có thể hỏi:**
- *"Idempotent là gì?"* → xem lời thoại: chạy một lần hay nhiều lần, kết quả cuối vẫn như nhau.
- *"Gửi tin Telegram thì làm sao idempotent?"* → Ghi lại "đã gửi" (Sheets/Data Table) cùng mã duy nhất, kiểm trước khi gửi.
- *"Retry có làm gửi 2 lần không?"* → Có thể, hiếm (khi node đã gửi nhưng báo lỗi nhầm). Nên với việc quan trọng, thêm kiểm trùng.

## Slide 24: Demo, cố ý làm lỗi và xem tin báo về

**Trên slide:** 5 bước bên trái; khung tin Telegram mẫu và cảnh báo bên phải.

**Lời thoại và thao tác:** xem **Phụ lục A** (hướng dẫn chi tiết từng thao tác, kèm điều cần thấy ở mỗi bước và cách xử lý nếu không như mong đợi).

**Thông điệp chốt khi làm xong:** "Bây giờ có người canh. Lỗi xảy ra, trong vài giây các bạn nhận tin, bấm link thấy đúng node đỏ. Từ chết âm thầm thành biết ngay."

## Slide 25: Checklist trước khi bàn giao

**Trên slide:** 8 ô ✓ (mỗi lần bấm một mục), chip "Đủ tám dấu tích mới gọi là xong".

**Lời thoại:** "Đây là tám câu hỏi cho mỗi workflow trước khi mình rời tay. Cho các bạn chụp ảnh slide này." Rồi đọc từng mục và nói một câu lý do:

| # | Mục | Vì sao |
|---|---|---|
| 1 | Tên workflow và node dễ hiểu: 01_ThongBao, Gui_Zalo | Người sau (hoặc chính bạn sau 3 tháng) đọc là hiểu |
| 2 | Khóa nằm trong Credentials, không dán vào node hay URL | Lộ khi chia sẻ file hoặc chụp ảnh |
| 3 | Node gọi ra ngoài đã bật Retry On Fail | Lỗi vặt tự khỏi |
| 4 | Error Workflow đã gắn và **đã thử một lần** | Gắn rồi mà chưa thử thì chưa biết có chạy |
| 5 | Lịch chạy và múi giờ đã kiểm | Tránh chạy sai giờ |
| 6 | Chạy hai lần liền không làm hai việc | Idempotent (slide 23) |
| 7 | Sticky Note mô tả: flow làm gì, ai quản, khi lỗi gọi ai | Bàn giao |
| 8 | Chỉ Publish bản thật, Unpublish bản thử, đã tải JSON sao lưu | Tránh flow thử chạy ngầm, và bản dùng thử có hạn |

**Giải thích sâu:** mục 8: bản n8n Cloud dùng thử có thời hạn 14 ngày; hết hạn mà chưa tải JSON thì mất workflow. Tải: menu ⋯ của workflow → Download.

**Học viên có thể hỏi:**
- *"Credential có lộ trong file JSON không?"* → File JSON xuất ra **không chứa** giá trị khóa của credential (chỉ tên/ID). Nhưng **khóa dán thẳng vào ô node hoặc URL thì có**, như token Zalo ở Buổi 3.

---

## TỔNG KẾT VÀ HỎI ĐÁP

## Slide 26: Sáu buổi, một đường đi

**Trên slide:** 6 ô theo buổi; hai thẻ "Bạn làm được" và "Đi tiếp thế nào".

**Lời thoại:**
"Sáu buổi. Buổi 1: Trigger, node, dữ liệu là item. Buổi 2: Form, Sheets, Telegram, Gmail. Buổi 3: rẽ nhánh, lặp, gộp, HTTP. Buổi 4: Webhook, Telegram, AI Agent. Buổi 5: nhờ AI dựng và sửa workflow. Buổi 6: thử lại, lịch, báo lỗi, bàn giao. Sau khóa, các bạn làm được: dựng workflow từ nhận dữ liệu đến hành động; nối Sheets, Telegram, Gmail, API, AI; nhờ AI dựng và sửa rồi tự nghiệm thu; làm cho flow tự thử lại và tự báo lỗi.

Đi tiếp thế nào: quan trọng nhất là **làm một việc thật của chính các bạn**, nhỏ thôi. Rồi học thêm theo nhu cầu."

**Chốt:** "Cái còn lại sau khóa là các workflow các bạn tự dựng."

**Gợi ý trả lời nếu hỏi "học gì tiếp sau khóa này":**
1. Làm một việc thật ở chỗ làm: báo cáo tự động, nhắc việc, gom dữ liệu. Cách học nhanh nhất.
2. Học thêm theo nhu cầu: Sub-workflow và Merge khi flow lớn; database khi dữ liệu nhiều; RAG khi cần AI đọc tài liệu của mình.
3. Tự cài n8n trên máy hoặc máy chủ riêng nếu muốn không giới hạn lượt chạy.
4. Tự học bằng tài liệu và Template của n8n; kẹt thì hỏi Assistant hoặc Claude như Buổi 5.

## Slide 27: Chia phần 4, Hỏi đáp

**Lời thoại:** "Bây giờ là 30 phút hỏi đáp. Các bạn hỏi bất cứ điều gì: workflow đang kẹt, ý tưởng muốn làm, hay chuyện đi tiếp sau khóa."

## Slide 28: Hỏi đáp (gợi ý để hỏi)

**Trên slide:** danh sách gợi ý và một ghi chú; **không có đồng hồ**.

**Cách điều hành 30 phút:**
- 0–3 phút: mời những câu hỏi tồn đọng từ các buổi trước. Mời các bạn hay hỏi trước để phá băng.
- 3–25 phút: trả lời tự do. **Nếu có flow đang lỗi:** chiếu lên cùng sửa; lỗi của một người thường là lỗi của nhiều người.
- 25–30 phút: nhắc dọn dẹp tài khoản dùng thử, chốt lời cảm ơn.
- Ghi lại câu hỏi hay để cập nhật tài liệu cho lớp sau.

**Câu hỏi hay gặp và hướng trả lời:**

| Câu hỏi | Hướng trả lời |
|---|---|
| Nên dùng n8n Cloud hay tự cài? | Cloud: không phải lo máy chủ, trả phí theo lượt chạy. Tự cài: không giới hạn lượt nhưng phải tự vận hành (bản n8n dùng giấy phép fair-code, không gọi là "mã nguồn mở"). Giá Cloud đã kiểm 23/11/2026: dùng thử 14 ngày/1.000 lượt; Starter 20€/tháng, Pro 50€/tháng (trả theo năm). ⚠ Kiểm lại giá trước khi nói. |
| n8n khác Zapier/Make thế nào? | n8n linh hoạt hơn (Code, tự cài, node AI), phù hợp người muốn kiểm soát. Zapier/Make dễ bắt đầu hơn. Chọn theo việc và ngân sách. |
| Việc ở chỗ làm của tôi có tự động hóa được không? | Hỏi lại: việc đó lặp lại không, có quy tắc rõ không, dữ liệu nằm ở đâu, kết quả đi đâu? Có đủ 4 điều thì tự động hóa được; hướng dẫn vẽ ra giấy theo 4 nhóm node (slide 4). |
| An toàn khóa API, dữ liệu khách hàng? | Credentials; không dán khóa vào node/URL/ảnh; khóa Webhook (slide 14); đừng đưa dữ liệu khách thật vào AI khi chưa rõ chính sách; dữ liệu giả khi thử. |
| Chi phí AI thế nào? | Tính theo token mỗi lượt gọi; Agent tốn hơn Chain; đặt giới hạn, theo dõi mức dùng. |
| Học gì tiếp? | Xem gợi ý ở slide 26. |

## Slide 29: Cảm ơn

**Trên slide:** "Cảm ơn các bạn", ô "Dọn dẹp tài khoản thử", ô tên giảng viên.

**Lời thoại:**
"Trước khi về, các bạn dọn dẹp giúp mình: Unpublish mọi workflow vừa Publish để thử, đặc biệt flow chạy mỗi 2 phút. Nếu đã nối Claude qua MCP ở Buổi 5 thì thu hồi quyền (Revoke access) và tắt MCP. Tải JSON các workflow quan trọng về máy, vì bản dùng thử sắp hết hạn. Cảm ơn cả lớp đã đi cùng mình sáu buổi."

---

## PHỤ LỤC A · HƯỚNG DẪN DEMO CHI TIẾT: CỐ Ý LÀM LỖI VÀ NHẬN TIN BÁO (slide 24)

## A.1. Mục tiêu và kết quả cần thấy

Cho lớp thấy trọn vòng: **flow tự chạy theo lịch → có node lỗi → n8n gọi workflow canh lỗi → tin báo đến Telegram → bấm link mở đúng execution lỗi.** Thời lượng: 10–12 phút trên lớp, nếu đã chuẩn bị sẵn.

## A.2. File JSON có sẵn

Có ba file (hai file chính cho demo slide 24, file thứ ba là ví dụ lỗi thật ở A.9), thư mục `N8N_V2/tai_lieu_hoc_vien/buoi_6/`:

| File | Chứa | Credential cần gắn |
|---|---|---|
| `06_DangBai.json` | `Lich_Chay` (Schedule Trigger, mỗi 2 phút) → `Soan_Bai` (Edit Fields: tạo `maBai`, `noiDung`) → `Dang_Bai` (Telegram, **đã bật Retry On Fail**: 3 lần, chờ 3 giây) → `Co_Y_Gay_Loi` (Stop and Error, **đang tắt**) + ghi chú | Telegram (node `Dang_Bai`) |
| `99_BaoLoi.json` | `Nghe_Loi` (Error Trigger) → `Bao_Loi_Telegram` (Telegram) + ghi chú | Telegram (node `Bao_Loi_Telegram`) |
| `06_VD_LoiThat.json` | `Nhan_Yeu_Cau` (Webhook GET `/thu-loi`) → `Goi_API_Doi_Tac` (HTTP Request tới tên miền không tồn tại, Retry 3 lần) | Không cần. Xem **A.9** |

- **Chưa nối sẵn Error Workflow trong JSON** (vì cần ID của workflow trên máy mỗi người): bước 2 ở A.5 làm tay.
- **Chat ID** trong cả hai node Telegram đang là chữ `DAN_CHAT_ID_CUA_BAN`: phải thay bằng Chat ID thật (A.4).
- Sinh lại file: `node N8N/DuAn_CuaHang/WorkflowMau/tao_06_BaoLoi.js` (từ `AI_Course/`).
- **Tình trạng kiểm:** cấu hình hai file đã được **kiểm hợp lệ bằng công cụ kiểm node của n8n** (tên tham số, phiên bản node, cron 6 ô). ⚠ **Chưa chạy thử trọn vòng trên n8n Cloud.** GV chạy thử một lần trước giờ dạy (A.7).

## A.3. Chuẩn bị (làm trước buổi học)

1. Có tài khoản n8n Cloud còn hạn (dùng thử hoặc trả phí), còn đủ lượt chạy (demo tốn khoảng vài lượt; **nhớ Unpublish** để flow khỏi chạy mỗi 2 phút).
2. Có **Telegram Bot** (tạo từ BotFather, Buổi 1) và **Chat ID** của bạn. Cách lấy Chat ID nhanh: nhắn một tin cho bot của bạn, rồi mở `https://api.telegram.org/bot<TOKEN>/getUpdates` trong trình duyệt, tìm `"chat":{"id": ...}`. (Hoặc nhắn bot @userinfobot để biết ID.) ⚠ Đừng chiếu token lên màn hình.
3. Mở Telegram (điện thoại hoặc máy tính) cạnh màn hình để cả lớp thấy tin đến. Nhắn bot một lần để bot được phép nhắn lại cho bạn (Telegram không cho bot nhắn người chưa từng nhắn bot).
4. Tải hai file JSON về máy GV.

## A.4. Nhập (Import) hai file và gắn credential

**Với từng file (làm 99_BaoLoi trước, 06_DangBai sau):**

1. Trong n8n Cloud, tạo workflow mới (**Create workflow**).
2. Nhập JSON bằng một trong hai cách:
- Cách 1: menu **⋯** (góc trên bên phải) → **Import from file…** → chọn file `.json`.
- Cách 2: mở file JSON bằng Notepad, **Ctrl+A, Ctrl+C**, quay lại canvas n8n bấm vào vùng trống rồi **Ctrl+V**.
⚠ Chưa kiểm cách nào chạy được trên Cloud; nếu Cách 1 không có thì dùng Cách 2.
3. Workflow xuất hiện với các node và một ô ghi chú vàng. **Chỉ node Telegram có dấu đỏ/chấm than** vì chưa có credential.
4. Mở node Telegram (nháy đúp):
- Ô **Credential to connect with**: chọn credential Telegram của bạn (đã tạo ở Buổi 1/4) hoặc **Create new credential** (dán Access Token của bot, Save).
- Ô **Chat ID**: **xóa** `DAN_CHAT_ID_CUA_BAN`, gõ Chat ID thật của bạn (số, ví dụ `123456789`; nhóm thì số âm).
- Đóng node.
5. Bấm **Save** (Ctrl+S).
6. Với `99_BaoLoi`: bấm **Publish** (nút ở góc trên). **Phải Publish** thì mới nhận được lỗi. ⚠ Ở bản n8n mới, nút này tên **Publish** (trước đây là Activate).
7. Với `06_DangBai`: **chưa Publish**, làm A.5 trước.

**Kiểm sau bước 4:** các node Telegram hết dấu đỏ. Nếu còn đỏ: credential chưa chọn hoặc Chat ID trống.

## A.5. Các bước demo (khớp slide 24)

### Bước 0: Chạy thử bình thường (không lỗi)
1. Mở `06_DangBai`. Bấm **Execute workflow** (nút cam ở dưới canvas).
2. **Kết quả cần thấy:** các node `Lich_Chay`, `Soan_Bai`, `Dang_Bai` xanh; node `Co_Y_Gay_Loi` xám/mờ (đang tắt). **Telegram nhận 1 tin** "🌿 Ưu đãi hôm nay của Lá Nhỏ Store: giảm 10%… Bài số 2026…".
3. Mở node `Soan_Bai` xem output: có `maBai` và `noiDung`. Nói: "Đây là một bài đăng. Ở đây mình đăng vào Telegram cho dễ thử; ngoài đời đây là Fanpage hoặc Zalo."
4. Nếu **không thấy tin**: kiểm Chat ID, credential, và đã nhắn bot ít nhất một lần chưa.

### Bước 1: Cố ý gây lỗi (slide: "thêm Stop and Error")
1. Trong `06_DangBai` đã có sẵn node `Co_Y_Gay_Loi` (Stop and Error) nối sau `Dang_Bai`, nhưng đang **tắt** (hiện mờ, gạch chéo).
2. Chọn node đó, nhấn phím **D** (bật/tắt node) để **bật**. Node sáng bình thường. (Hoặc chuột phải vào node chọn Activate.)
3. Nói: "Node Stop and Error là node **cố ý báo lỗi**, tin báo lỗi mình đặt là 'Cố ý lỗi để thử'. Ngoài đời lỗi tự đến; hôm nay mình tự tạo."
4. (Tùy chọn, để lớp thấy Execute tay không kích hoạt Error Workflow): bấm Execute workflow. **Thấy:** `Dang_Bai` xanh (Telegram nhận tin), `Co_Y_Gay_Loi` **đỏ** với lỗi "Cố ý lỗi để thử". **Không có** tin báo lỗi nào về (vì chạy tay). Hỏi lớp: "Sao không có tin báo?" (đáp án: chạy tay không kích hoạt Error Workflow). Đây là điểm dạy rất tốt.

### Bước 2: Gắn Error Workflow (slide: "Settings, Error workflow = 99_BaoLoi")
1. Trong `06_DangBai`, mở **Settings** của workflow (menu **⋯** → **Settings**).
2. Tìm ô **Error workflow** (mô tả "Workflow to run if execution fails" hoặc tương tự). Chọn **99_BaoLoi**.
3. Bấm **Save**.
4. ⚠ Nếu **không thấy `99_BaoLoi` trong danh sách**: kiểm `99_BaoLoi` đã **Save** và có node **Error Trigger** (workflow chứa Error Trigger thì mới hiện trong danh sách).

### Bước 3: Đặt lịch, Publish (slide: "lịch mỗi 2 phút, bấm Publish")
1. Mở node `Lich_Chay`. File mẫu đã đặt sẵn **mỗi 2 phút** (Trigger Interval: Minutes, Between Triggers: 2). Không cần sửa.
2. Bấm **Publish**. ⚠ Nếu hỏi xác nhận, đồng ý.
3. Nói: "Từ giờ flow tự chạy mỗi 2 phút. Mình để đồng hồ chạy và nói chuyện khác."
4. Cảnh báo cho lớp: **chỉ để chạy 2 phút thử, sau đó Unpublish** (bước 5).

### Bước 4: Đợi và xem tin báo lỗi (slide: "Telegram nhận tin báo lỗi")
1. Đợi tối đa 2 phút (đúng lần lịch kế tiếp). Trong lúc chờ, mở tab **Executions** của `06_DangBai`.
2. **Kết quả cần thấy:**
- Tab **Executions** của `06_DangBai`: xuất hiện một lần chạy **đỏ (Error)**, chế độ **Schedule/trigger**.
- Tab **Executions** của `99_BaoLoi`: xuất hiện một lần chạy **xanh (Success)**.
- **Telegram nhận 2 tin:** (1) bài đăng bình thường từ `Dang_Bai` (vì node này chạy trước node lỗi), (2) tin báo lỗi:
```
⚠️ Lỗi workflow: 06_DangBai
Node lỗi: Co_Y_Gay_Loi
Nội dung: Cố ý lỗi để thử
Xem: https://<tên-instance>.app.n8n.cloud/workflow/.../executions/...
```
3. Bấm link trong tin báo: mở thẳng execution lỗi, **node `Co_Y_Gay_Loi` đỏ**. Nói: "Từ chết âm thầm thành biết ngay trong vài giây, và biết chính xác node nào."
4. Nếu **không thấy tin báo lỗi** sau 3 phút: xem A.6.

### Bước 5: Dọn dẹp (rất quan trọng)
1. Mở `06_DangBai`, bấm **Unpublish** (hoặc chuyển công tắc Publish sang tắt). **Nếu quên, flow chạy mỗi 2 phút cả đêm**: tốn lượt chạy của gói và Telegram nhận tin liên tục.
2. Tắt lại node `Co_Y_Gay_Loi` (nhấn D) hoặc xóa nó. Đặt lại lịch thật (ví dụ mỗi ngày 9 giờ) nếu muốn giữ flow.
3. Giữ `99_BaoLoi` đã Publish nếu muốn tiếp tục canh các flow khác, hoặc Unpublish nếu không dùng.

## A.6. Nếu không như mong đợi (xử lý nhanh)

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| Execute workflow chạy nhưng không có tin về Telegram | Chat ID sai/để nguyên `DAN_CHAT_ID_CUA_BAN`; chưa nhắn bot lần nào; token sai | Điền lại Chat ID; nhắn bot một tin; kiểm credential |
| Execute tay lỗi đỏ ở `Co_Y_Gay_Loi` mà không có tin báo | **Bình thường**: chạy tay không kích hoạt Error Workflow | Để lịch tự chạy (Publish) |
| Publish xong chờ lâu vẫn không có execution mới | Lịch chưa chạy (còn dưới 2 phút); chưa Publish thật; lỗi múi giờ không ảnh hưởng với "mỗi 2 phút" | Đợi đủ 2 phút; kiểm nút Publish; xem tab Executions |
| Có execution đỏ nhưng không có tin báo lỗi | Chưa gắn Error workflow ở Settings; `99_BaoLoi` chưa Publish; Telegram trong `99_BaoLoi` chưa có credential hoặc Chat ID sai | Làm lại Bước 2; Publish `99_BaoLoi`; mở tab Executions của `99_BaoLoi` xem có lần chạy lỗi không |
| Ô Error workflow không có `99_BaoLoi` | `99_BaoLoi` chưa Save, hoặc chưa có Error Trigger | Save; kiểm node `Nghe_Loi` |
| Node `Bao_Loi_Telegram` đỏ: "Bad request: can't parse entities: Can't find end of the entity" | Telegram đọc tin theo **Markdown**; tên có dấu gạch dưới (`06_VD_LoiThat`, `Goi_API_Doi_Tac`) bị hiểu là dấu in nghiêng chưa đóng. **Đã gặp thật khi chạy thử 18/12/2026** (Error Trigger vẫn chạy đúng, chỉ bước gửi tin lỗi) | Mở node → **Add Field** → **Parse Mode** → **HTML**, Save, chạy lại. File JSON bản mới đã đặt sẵn HTML và escape nội dung lỗi |
| Tin báo lỗi hiện `undefined` hoặc trống ở "Node lỗi"/"Nội dung" | Lần chạy thử trực tiếp `99_BaoLoi` (không phải do lỗi thật) nên Error Trigger dùng dữ liệu mẫu | Không sao: kiểm bằng lỗi thật từ `06_DangBai` |
| Tin Telegram bị chèn "This message was sent automatically with n8n" | Tùy chọn Append n8n attribution | File mẫu đã tắt (`appendAttribution: false`); nếu vẫn thấy, tắt trong Additional Fields |
| Hết lượt chạy của gói | Quên Unpublish flow mỗi 2 phút | Unpublish ngay; kiểm Usage trong cài đặt tài khoản |
| Cả lớp hỏi "cho em file" | | Gửi hai file JSON trong `tai_lieu_hoc_vien/buoi_6/` |

## A.7. GV chạy thử trước giờ dạy (checklist 20 phút)

- [ ] Import `99_BaoLoi`, gắn Telegram + Chat ID, Save, **Publish**.
- [ ] Import `06_DangBai`, gắn Telegram + Chat ID, Save.
- [ ] Execute tay: nhận 1 tin bài đăng.
- [ ] Bật `Co_Y_Gay_Loi` (phím D), Execute tay: node đỏ, **không** có tin báo.
- [ ] Settings → Error workflow = `99_BaoLoi`, Save, Publish `06_DangBai`.
- [ ] Đợi ≤ 2 phút: nhận bài đăng + tin báo lỗi; bấm link mở được execution.
- [ ] **Unpublish** `06_DangBai`. Tắt lại `Co_Y_Gay_Loi`.
- [ ] Ghi lại ở mục A.8 những chỗ giao diện Cloud khác với hướng dẫn trên.

## A.8. Ghi chú sau khi chạy thử (GV điền)

| Điểm | Kết quả thực tế trên Cloud |
|---|---|
| Cách import nào chạy được (Import from file / dán Ctrl+V) | |
| Tên menu Settings → ô Error workflow | |
| Phím D bật/tắt node | |
| Nút Publish/Unpublish đúng tên | |
| Tin báo lỗi có đủ 4 dòng (workflow, node, nội dung, link) | |
| Thời gian từ lúc lỗi đến lúc nhận tin | |
| Múi giờ mặc định của tài khoản | |

---

## A.9. Ví dụ lỗi thật, bấm link là lỗi ngay (`06_VD_LoiThat.json`)

**Dùng khi:** muốn lớp thấy `99_BaoLoi` chạy **ngay**, không phải đợi lịch 2 phút; hoặc muốn một lỗi "thật" (không phải do Stop and Error cố ý). Không cần credential, không cần Telegram cho workflow này (Telegram chỉ nằm ở `99_BaoLoi`).

**Workflow gồm hai node:** `Nhan_Yeu_Cau` (Webhook, GET, đường dẫn `thu-loi`) nối `Goi_API_Doi_Tac` (HTTP Request gọi `https://api-doi-tac-khong-ton-tai.invalid/don-hang`, một tên miền **không tồn tại**, nên chắc chắn lỗi). Node HTTP đã bật **Retry On Fail: 3 lần, chờ 2 giây**, nên lớp thấy đủ cả hai lớp: thử lại rồi mới báo lỗi.

**Các bước:**
1. Nhập `06_VD_LoiThat.json` như A.4 (không cần gắn credential nào). Save.
2. Mở **Settings** của workflow này → ô **Error workflow** → chọn `99_BaoLoi` → Save. (`99_BaoLoi` phải đã Publish.)
3. Bấm **Publish**.
4. Mở node `Nhan_Yeu_Cau`, tab **Production URL**, chép đường link (dạng `https://<tên-instance>.app.n8n.cloud/webhook/thu-loi`). **Không dùng Test URL** (Test URL chạy kiểu thử, không tính là chạy tự động).
5. Dán link vào thanh địa chỉ trình duyệt, Enter.

**Kết quả cần thấy:**
- Trình duyệt **quay khoảng 6 giây** (3 lần thử, mỗi lần cách 2 giây), rồi hiện thông báo lỗi dạng JSON (ví dụ có chữ "Workflow could not be started" hoặc mã 500). Đó là lỗi mong đợi.
- Tab **Executions** của `06_VD_LoiThat`: một lần chạy **đỏ**, node `Goi_API_Doi_Tac` đỏ, nội dung lỗi nói không tìm thấy máy chủ (dạng "ENOTFOUND" hoặc "The service refused the connection").
- **Telegram nhận tin ngay** từ `99_BaoLoi`: tên workflow `06_VD_LoiThat`, node lỗi `Goi_API_Doi_Tac`, nội dung lỗi, link execution.
- Mỗi lần F5 trình duyệt là thêm một lỗi và một tin báo.

**Lời thoại gợi ý:** "Mình vừa mở một đường link, flow gọi sang một đối tác không tồn tại, thử lại ba lần rồi thất bại. Các bạn để ý: không ai bấm gì trong n8n, vậy mà điện thoại nhận được tin báo, nói đúng node nào lỗi. Đó là Error Workflow."

**Dọn dẹp:** **Unpublish** `06_VD_LoiThat` khi xong, vì link vẫn còn hiệu lực: ai có link là kích hoạt được (nối lại chủ đề xác thực Webhook ở slide 14).

**Nếu không thấy tin báo:** làm theo bảng A.6 (chưa gắn Error workflow, `99_BaoLoi` chưa Publish, Telegram trong `99_BaoLoi` chưa có credential hoặc Chat ID). Nếu trình duyệt không quay mà báo lỗi 404: workflow chưa Publish hoặc đang dùng Test URL.

⚠ **Chưa kiểm trên Cloud:** thông báo chính xác trình duyệt hiện ra, và thời gian (vài giây) tùy bản n8n. Nội dung lỗi trong tin Telegram cũng nên xem thử một lần.

## PHỤ LỤC B · HỎI ĐÁP TỔNG HỢP (câu học viên hay hỏi)

| Câu hỏi | Trả lời |
|---|---|
| Khác nhau giữa Test URL và Production URL? | Test URL chạy khi bạn bấm "Listen for test event" trong editor, thấy dữ liệu ngay. Production URL chỉ chạy khi workflow đã **Publish**, kết quả xem ở tab Executions. |
| Workflow Publish là gì? | Bật cho workflow chạy tự động (Trigger hoạt động). Chưa Publish thì chỉ chạy khi bạn bấm tay. Trước đây gọi là Activate. |
| Executions xem ở đâu? | Là **tab trong từng workflow**; cũng có mục Executions tổng. Lần chạy đỏ là lỗi, mở ra thấy node đỏ. |
| Retry On Fail khác Error Workflow? | Retry: node **tự thử lại** khi lỗi. Error Workflow: **báo cho người** khi flow đã lỗi hẳn. Dùng cả hai. |
| Lỗi nào nên retry, lỗi nào không? | Nên: mạng chập chờn, quá tải tạm thời, 429. Không: sai mật khẩu/token, dữ liệu sai (thử lại vẫn sai). |
| Cron 5 ô hay 6 ô? | n8n dùng **6 ô** (thêm ô giây ở đầu). Mẫu 5 ô trên mạng thì thêm `0 ` vào đầu. |
| Lịch của tôi chạy sai giờ? | Kiểm múi giờ của workflow (Settings → Timezone) và của tài khoản. |
| Làm sao biết workflow đã bị Retry? | Mở execution, node có biểu tượng thử lại/ghi số lần thử. ⚠ Kiểm hiển thị thực tế. |
| Có thể chạy lại một execution lỗi không? | Có, từ trang execution: Retry / "Retry with currently saved workflow" ⚠ Tên nút xem trên giao diện. Chú ý idempotent trước khi chạy lại. |
| Hết hạn dùng thử thì sao? | Tải JSON các workflow về máy trước khi hết hạn (menu ⋯ → Download). Credential phải tạo lại khi nhập vào chỗ mới. |
| Có thể dùng n8n miễn phí mãi không? | Cloud dùng thử 14 ngày. Tự cài (self-host) không phí bản quyền nhưng tự lo máy chủ; giấy phép fair-code (không gọi "mã nguồn mở"). |
| Dữ liệu khách hàng có gửi cho AI được không? | Chỉ khi hiểu chính sách của nhà cung cấp AI và được phép. Khi học, dùng dữ liệu giả. Làm sạch dữ liệu nhạy cảm (che số thẻ, CCCD) trước khi gửi, nhưng nhớ mẫu che đơn giản có thể bỏ lọt số viết cách. |

---

## PHỤ LỤC C · THUẬT NGỮ

| Thuật ngữ | Nghĩa ngắn gọn |
|---|---|
| Item | Một dòng dữ liệu đi qua node, gồm nhiều trường |
| Execution | Một lần chạy của cả workflow |
| Trigger | Node bắt đầu workflow (khi nào chạy) |
| Credential | Nơi lưu khóa/mật khẩu để nối dịch vụ |
| Webhook | Địa chỉ URL để hệ thống ngoài gọi vào n8n |
| Test URL / Production URL | Hai địa chỉ của webhook: khi thử, khi workflow đã Publish |
| Header Auth | Xác thực bằng khóa bí mật đặt trong header yêu cầu |
| HMAC | Chữ ký tính từ nội dung và khóa chung để kiểm nội dung không bị sửa |
| Rate limit | Giới hạn số lần gọi dịch vụ trong một khoảng thời gian (lỗi 429) |
| Phân trang (pagination) | API trả dữ liệu theo từng trang, gọi nhiều lần để lấy đủ |
| cURL | Công cụ gửi yêu cầu web bằng dòng lệnh; tài liệu API hay cho ví dụ dạng này |
| RAG | AI tra cứu tài liệu của bạn trước khi trả lời |
| Retry On Fail | Node tự thử lại khi lỗi (Settings của node) |
| On Error | Cách xử lý khi node lỗi hẳn: Stop / Continue / Continue (using error output) |
| Error Workflow | Workflow riêng nhận thông tin lỗi của workflow khác (bắt đầu bằng Error Trigger) |
| Error Trigger | Trigger chạy khi một workflow khác (tự chạy) bị lỗi |
| Stop and Error | Node cố ý báo lỗi, dùng để thử |
| Schedule Trigger | Trigger chạy theo lịch (Interval hoặc Cron) |
| Cron | Cách viết lịch bằng các ô số; n8n dùng 6 ô: giây phút giờ ngày tháng thứ |
| Publish / Unpublish | Bật / tắt workflow chạy tự động |
| Idempotent | Chạy lại bao nhiêu lần, kết quả vẫn như chạy một lần |

---

## PHỤ LỤC D · CHƯA KIỂM TRÊN n8n CLOUD (GV xem trước giờ dạy)

1. Cả vòng demo ở Phụ lục A (import, gắn Error workflow, Publish, nhận tin báo) **chưa chạy thật**; cấu hình node đã qua công cụ kiểm của n8n.
2. Cách Import trên Cloud (Import from file hay dán Ctrl+V).
3. Tên menu và ô **Error workflow** trong Settings; phím D bật/tắt node.
4. Mã trả về khi Webhook sai khóa (slide 14 chỉ nói "bị từ chối").
5. Giới hạn tối đa của Max Tries / Wait Between Tries (slide 19).
6. Kết quả của "Continue" (output có kèm thông tin lỗi không) (slide 20).
7. Múi giờ mặc định của tài khoản Cloud (slide 22).
8. "Remove Duplicates" nhớ giữa các lần chạy tay (slide 23).
9. Tên và vị trí nút Data Table trên gói đang dùng (slide 16).
10. Retry trong cùng node có tính thêm execution không (slide 19).

<!-- /PDF -->
