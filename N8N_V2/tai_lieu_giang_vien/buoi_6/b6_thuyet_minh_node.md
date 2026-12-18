# Buổi 6: thuyết minh từng node (Phần 1, Nhìn lại các node)

Dùng khi chiếu slide 5–10. Mỗi node có cùng một khung để bạn nhìn là nói được:

- **Là gì** · **Mục đích** · **Đầu vào** · **Đầu ra** · **Cách hoạt động** · **Ví dụ Lá Nhỏ Store** · **Nói khi animation chạy** · **Dễ nhầm / hay bị hỏi**.
- Ô vuông nhỏ trên animation là **item** (một dòng dữ liệu gồm nhiều trường).
- ⚠ là chi tiết mình chưa kiểm trên n8n Cloud của lớp, xem lại trước giờ dạy.
- Câu mở mỗi node nên theo đúng ba nhịp: **vào gì, làm gì, ra gì**. Đây cũng là cách học node mới (chốt ở slide 11).

| Slide | Nhóm | Node |
|---|---|---|
| 5 | Kích hoạt | Form Trigger · Webhook · Telegram Trigger (+ Manual, Chat Trigger, Respond to Webhook) |
| 6 | Biến đổi | Edit Fields · Code · Wait |
| 7 | Điều khiển | IF · Switch · Loop Over Items |
| 8 | Tách và gộp | Split Out · Aggregate · Summarize |
| 9 | Hành động | Google Sheets · Telegram/Gmail/Discord · HTTP Request |
| 10 | AI | Basic LLM Chain · AI Agent · Phụ kiện |

---

## Slide 5: Nhóm Kích hoạt

Quy tắc chung của nhóm: **Trigger không có đầu vào**. Nó đứng đầu flow, chờ một sự kiện, sự kiện xảy ra thì **sinh ra item** và đẩy xuống node sau. Một workflow phải có Trigger mới tự chạy được.

### Form Trigger (Buổi 2)
- **Là gì:** node tạo sẵn một trang form có link riêng. Không cần dựng web.
- **Mục đích:** thu dữ liệu từ người dùng (khách, nhân viên) vào flow bằng một đường link.
- **Đầu vào:** không có. Người dùng điền form rồi bấm Gửi.
- **Đầu ra:** **một item cho mỗi lần gửi**. Mỗi ô trong form là một trường của item (ví dụ `ten`, `soDienThoai`). Thường kèm thời điểm gửi, xem ở tab Output. ⚠
- **Cách hoạt động:**
  - Bạn khai báo các ô trong node: chữ, số, email, ngày, danh sách chọn, ô nhập dài...
  - n8n cấp hai link: **Test URL** (chỉ sống khi bạn bấm lắng nghe trong editor) và **Production URL** (sống khi workflow đã Publish).
  - Mỗi lần có người bấm Gửi, flow chạy một lần.
- **Ví dụ Lá Nhỏ Store:** form đăng ký ưu đãi: tên + số điện thoại, rồi `Luu_Sheets` lưu vào Google Sheets.
- **Nói khi animation chạy:** "Ô *Gửi form* đi vào, ra một item có tên và số điện thoại. Một người gửi là một item."
- **Dễ nhầm:** form Test URL gửi được nhưng chỉ chạy trong editor. Đưa link cho khách phải là Production URL và phải Publish.

### Webhook (Buổi 4)
- **Là gì:** một **địa chỉ URL** của workflow, để hệ thống khác (web, app, dịch vụ khác) **gọi vào** workflow.
- **Mục đích:** nhận dữ liệu từ bên ngoài ngay lúc nó xảy ra, và nếu cần thì trả lời lại cho người gọi.
- **Đầu vào:** một HTTP request từ bên ngoài (GET hoặc POST...), có thể kèm tham số trên link (query) hoặc nội dung JSON (body).
- **Đầu ra:** một item chứa các phần của request: `headers`, `params`, `query`, `body`. Dữ liệu người gọi gửi thường nằm trong `body` (POST) hoặc `query` (GET).
- **Cách hoạt động:**
  1. Chọn method (GET/POST) và Path, n8n sinh URL.
  2. Có request tới thì flow chạy, item đi xuống.
  3. Ô **Respond** chọn khi nào trả lời: ngay lập tức, khi node cuối chạy xong, hoặc dùng node **Respond to Webhook** để tự soạn nội dung trả về (JSON, mã trạng thái).
  4. Người gọi **chờ** trong lúc flow chạy rồi nhận kết quả. Đó là đường nét đứt đi vòng về "Người gọi" trên animation.
- **Ví dụ Lá Nhỏ Store:** flow tra đơn `04_TraDon_Webhook`: web gửi mã đơn, flow tra rồi trả JSON về.
- **Nói khi animation chạy:** "Người gọi gửi yêu cầu vào Webhook, ra một item, chạy tới node Respond. Ô xanh đi đường nét đứt về lại người gọi: gửi yêu cầu, nhận kết quả về."
- **Dễ nhầm / hay hỏi:**
  - **Test URL khác Production URL:** Test chỉ nhận một lần khi bạn đang bấm lắng nghe; Production nhận liên tục sau khi Publish.
  - "Ai biết link cũng gọi được à?" Đúng, mặc định không khóa. Cách khóa ở slide 14 (Phần 2).
  - Webhook là cửa vào; **Respond to Webhook** là cửa ra (không phải trigger).

### Telegram Trigger (Buổi 4)
- **Là gì:** Trigger lắng nghe bot Telegram: có tin nhắn gửi cho bot là flow chạy.
- **Mục đích:** cho khách nói chuyện với flow ngay trên Telegram.
- **Đầu vào:** một tin nhắn (hoặc sự kiện khác như bấm nút) gửi tới bot.
- **Đầu ra:** một item chứa nội dung tin và thông tin người gửi: văn bản (`message.text`), **Chat ID** (`message.chat.id`), tên người gửi. Chat ID là thứ cần để trả lời đúng người.
- **Cách hoạt động:** cần credential token bot (lấy từ BotFather). n8n đăng ký với Telegram một webhook; khi có tin mới, Telegram **gọi vào** n8n. Bên dưới nó thực chất là một Webhook.
- **Ví dụ Lá Nhỏ Store:** khách nhắn bot, `Tro_Ly_Telegram` (Agent) trả lời.
- **Nói khi animation chạy:** "Tin nhắn bay vào, ra item có nội dung và Chat ID."
- **Dễ nhầm:**
  - Telegram Trigger **chỉ nhận**. Muốn gửi trả lời cần thêm node Telegram ở nhóm Hành động.
  - Một bot chỉ gắn được một webhook: hai workflow cùng dùng một bot có thể tranh nhau. ⚠

### Các Trigger còn lại (nói trong chip cuối slide)
- **Manual Trigger** (Buổi 1): bấm tay để chạy thử, không có dữ liệu đến từ ngoài. Dùng lúc học và test.
- **Chat Trigger** (Buổi 4): khung chat ngay trong n8n để thử Agent, không cần Telegram.
- **Schedule Trigger** (hôm nay, slide 22): chạy theo lịch.
- **Respond to Webhook:** không phải Trigger mà là node **trả lời** người đã gọi Webhook. Nhắc ở đây vì nó đi cặp với Webhook.

---

## Slide 6: Nhóm Biến đổi

Quy tắc chung: dữ liệu **vào một hình, ra một hình khác**. Node không tác động ra ngoài thế giới, chỉ làm lại dữ liệu cho node sau dùng được.

### Edit Fields (Buổi 1–3)
- **Là gì:** node chỉnh trường của item. Tên cũ là Set. Node dùng nhiều nhất khóa này.
- **Mục đích:** giữ lại trường cần, bỏ trường thừa, đổi tên, tạo trường mới (ví dụ ghép chuỗi, tính cờ true/false).
- **Đầu vào:** N item.
- **Đầu ra:** **cũng N item** (một vào một ra), nhưng mỗi item đã đổi hình.
- **Cách hoạt động:**
  - Mỗi trường: tên + kiểu + giá trị. Giá trị có thể là chữ cố định hoặc **biểu thức** `{{ $json.ten }}` lấy từ item vào.
  - Có tùy chọn giữ hay bỏ các trường không khai báo (include other fields). Muốn "bỏ cột rác" thì chỉ giữ trường đã khai báo.
- **Ví dụ Lá Nhỏ Store:** `Chuan_Hoa`: giữ tên và số điện thoại sạch, bỏ cột rác trước khi lưu Sheets.
- **Nói khi animation chạy:** "Vào ba trường kèm rác, ra hai trường sạch."
- **Hay hỏi:** "Khác Code ở đâu?" Edit Fields đủ cho việc đổi tên và ghép giá trị đơn giản, không cần viết code. Việc phức tạp hơn mới dùng Code.

### Code (Buổi 3–4)
- **Là gì:** node cho bạn viết **JavaScript** (có cả Python) để xử lý dữ liệu.
- **Mục đích:** việc node có sẵn không làm được hoặc làm dài dòng: làm sạch văn bản, tính toán, ghép nhiều bước.
- **Đầu vào:** các item từ node trước, đọc bằng `$input` hoặc `$json` tùy chế độ.
- **Đầu ra:** mảng item mới do code `return`. Mỗi phần tử phải có dạng `{ json: {...} }`.
- **Cách hoạt động:** hai chế độ:
  - **Run Once for All Items:** chạy một lần, thấy toàn bộ item (hợp với gộp, đếm, sắp xếp).
  - **Run Once for Each Item:** chạy lặp cho từng item (hợp với xử lý riêng từng dòng).
- **Ví dụ Lá Nhỏ Store:** `Lam_Sach`: email khiếu nại 3.795 ký tự rút còn 1.526 trước khi gửi AI (đỡ tốn token, đỡ nhiễu).
- **Nói khi animation chạy:** "Vào là dữ liệu bẩn, ra là dữ liệu sạch. Dùng khi node có sẵn không đủ."
- **Dễ nhầm:** quên `return` hoặc trả sai hình dạng thì node sau không nhận được item. Không biết viết thì nhờ AI viết (Buổi 5).

### Wait (Buổi 3)
- **Là gì:** node **tạm dừng** flow rồi chạy tiếp.
- **Mục đích:** giãn nhịp để không bị dịch vụ chặn vì gửi quá nhanh; hoặc chờ một sự kiện.
- **Đầu vào:** item từ node trước.
- **Đầu ra:** **đúng các item đó, không đổi**, sau khi hết thời gian chờ.
- **Cách hoạt động:** chọn cách tiếp tục: sau một khoảng thời gian (giây/phút/giờ), tới một thời điểm cụ thể, hoặc khi có một lời gọi/form gửi tới. ⚠ (các lựa chọn khác ngoài "sau một khoảng thời gian" chưa nhắc ở Buổi 3)
- **Ví dụ Lá Nhỏ Store:** chờ giữa các tin nhắn khi gửi hàng loạt, đi cùng Loop Over Items.
- **Nói khi animation chạy:** "Thanh tiến độ chạy đầy rồi item mới đi tiếp. Dữ liệu không đổi, chỉ chậm lại."
- **Hay hỏi:** "Wait có tốn lượt chạy không?" Với n8n Cloud, thời gian chờ vẫn nằm trong một lần chạy. ⚠ chưa kiểm cách tính.

---

## Slide 7: Nhóm Điều khiển

Quy tắc chung: không đổi dữ liệu, chỉ quyết định **item đi đường nào** và **đi mấy item một lượt**.

### IF (Buổi 1–3)
- **Là gì:** node rẽ **hai nhánh**: `true` (đúng) và `false` (sai).
- **Mục đích:** làm việc khác nhau tùy điều kiện.
- **Đầu vào:** N item.
- **Đầu ra:** hai cổng. **Mỗi item được xét riêng**: item đúng ra cổng `true`, item sai ra cổng `false`. Tổng hai cổng bằng đầu vào.
- **Cách hoạt động:** đặt điều kiện: vế trái (thường là biểu thức) + phép so sánh (bằng, lớn hơn, chứa...) + vế phải. Có thể nối nhiều điều kiện bằng AND/OR.
- **Ví dụ Lá Nhỏ Store:** đơn giá trị cao (`isHighValue`) thì báo Discord, còn lại đi đường thường.
- **Nói khi animation chạy:** "Đơn 2 triệu đi nhánh true, đơn 90 nghìn đi nhánh false."
- **Dễ nhầm:** so sánh số với chữ (`"2000000"` khác `2000000`) làm điều kiện sai. Nhớ chọn đúng kiểu (số, chữ, đúng/sai).

### Switch (Buổi 3)
- **Là gì:** IF nhiều nhánh. Mỗi quy tắc là một cổng ra.
- **Mục đích:** chia item vào nhiều đường theo giá trị (trạng thái, loại, mức độ).
- **Đầu vào:** N item.
- **Đầu ra:** nhiều cổng, mỗi cổng ứng một quy tắc. Có thể thêm cổng dự phòng (**Fallback**) cho item không khớp quy tắc nào.
- **Cách hoạt động:** xét quy tắc **từ trên xuống dưới**. Mặc định item đi theo **quy tắc khớp đầu tiên** rồi dừng. ⚠ (tùy chọn gửi tới mọi cổng khớp có tồn tại, chưa dùng trên lớp)
- **Ví dụ Lá Nhỏ Store:** chia đơn theo trạng thái. Câu đố **"7 hay 6 VIP"**: số đơn bị xếp đường nào phụ thuộc **thứ tự quy tắc**, quy tắc nào đứng trước khớp trước thì đi trước.
- **Nói khi animation chạy:** "Ba item đi ba cổng khác nhau."
- **Hay hỏi:** "Dùng IF lồng IF được không?" Được, nhưng 3 nhánh trở lên Switch gọn hơn.

### Loop Over Items (Buổi 3)
- **Là gì:** node lặp, đưa item xuống từng nhóm nhỏ (mặc định **mỗi lần 1 item**).
- **Mục đích:** xử lý lần lượt từng phần tử khi mỗi phần tử cần một lần gọi riêng (gửi từng tin, gọi API từng lần), hay cần chờ giữa các lần.
- **Đầu vào:** N item.
- **Đầu ra:** hai cổng:
  - **Loop:** đưa nhóm hiện tại đi xử lý, đi qua các node rồi **quay về** Loop.
  - **Done:** khi hết vòng, trả **toàn bộ kết quả** đã gom.
- **Cách hoạt động:** Batch Size = số item mỗi vòng. Node cuối của thân vòng phải nối lại về Loop, nếu không vòng đứt.
- **Ví dụ Lá Nhỏ Store:** gửi tin từng khách một, kèm Wait để không bị chặn.
- **Nói khi animation chạy:** "A, B, C đi từng cái một qua node gửi tin rồi quay về. Hết vòng ra nhánh Done."
- **Dễ nhầm:** hầu hết node n8n **tự chạy cho từng item**, không cần Loop. Chỉ thêm Loop khi cần giãn nhịp hoặc cần chia lô.

---

## Slide 8: Nhóm Tách và gộp

Quy tắc chung: đổi **số lượng item**. Phân biệt bằng một câu: Split Out **một ra nhiều**, Aggregate **nhiều thành một**, Summarize **nhiều thành một con số**.

### Split Out (Buổi 3)
- **Là gì:** tách một trường dạng **danh sách** (mảng) thành nhiều item.
- **Mục đích:** xử lý từng phần tử trong danh sách riêng lẻ.
- **Đầu vào:** một item có trường chứa danh sách (ví dụ `monHang: [A, B, C]`).
- **Đầu ra:** **mỗi phần tử một item**. Ba món thành ba item.
- **Cách hoạt động:** chọn tên trường chứa danh sách, node sinh ra từng item cho mỗi phần tử.
- **Ví dụ Lá Nhỏ Store:** đơn có 3 món thành 3 dòng, mỗi dòng một món.
- **Nói khi animation chạy:** "Một đơn 3 món vào, ra 3 item."
- **Hay hỏi:** "Khi nào cần?" Khi dữ liệu từ API trả về một cục có danh sách bên trong mà ta muốn mỗi phần tử là một dòng.

### Aggregate (Buổi 3)
- **Là gì:** gộp nhiều item thành **một item chứa danh sách**. Làm ngược lại Split Out.
- **Mục đích:** gom kết quả để gửi một lần (một tin báo cáo thay vì nhiều tin lẻ).
- **Đầu vào:** N item.
- **Đầu ra:** **một item** có một trường là danh sách các giá trị đã gom.
- **Cách hoạt động:** chọn trường cần gom (hoặc gom toàn bộ item). Danh sách giữ nguyên từng phần, chưa tính toán gì.
- **Ví dụ Lá Nhỏ Store:** gom 10 khách thành một tin báo cáo duy nhất.
- **Nói khi animation chạy:** "Ba item vào, một item chứa danh sách ra."
- **Câu hỏi nhanh cho lớp:** "Gửi một báo cáo 10 khách cho sếp thì dùng cái nào?" Đáp: Aggregate.

### Summarize (Buổi 3)
- **Là gì:** node **tính tổng hợp**: tổng, đếm, trung bình, nhỏ nhất, lớn nhất. Giống bảng Pivot trong Excel.
- **Mục đích:** biến nhiều dòng thành vài con số (và có thể nhóm theo một cột).
- **Đầu vào:** N item.
- **Đầu ra:** một item chứa kết quả tính (hoặc mỗi nhóm một item nếu có nhóm theo cột).
- **Cách hoạt động:** chọn trường + phép tính. Muốn kết quả theo từng nhóm (từng ngày, từng loại) thì thêm Group By.
- **Ví dụ Lá Nhỏ Store:** tổng doanh thu và số đơn của ngày. Ba số 500k, 300k, 200k thành một tổng 1 triệu.
- **Nói khi animation chạy:** "Ba con số vào, một tổng ra."
- **Dễ nhầm:** **Aggregate giữ nguyên các phần, Summarize tính ra số.** Cần liệt kê thì Aggregate, cần con số thì Summarize.

---

## Slide 9: Nhóm Hành động

Quy tắc chung: đây là chỗ flow **tác động ra thế giới thật** (ghi bảng, gửi tin, gọi dịch vụ), nên thường cần **credential** (chìa khóa đăng nhập đã lưu trong n8n). Làm sai ở đây thì hậu quả thật (gửi nhầm, gửi hai lần), liên quan đến phần Retry sau.

### Google Sheets (Buổi 2–4)
- **Là gì:** node đọc và ghi bảng tính Google Sheets.
- **Mục đích:** dùng Sheets làm nơi lưu dữ liệu đơn giản của flow.
- **Đầu vào:** item cần ghi (hoặc không có, nếu chỉ đọc).
- **Đầu ra:** các dòng vừa đọc, hoặc dòng vừa ghi.
- **Cách hoạt động:** chọn thao tác (đọc dòng, thêm dòng, cập nhật dòng, xóa...), chọn file và sheet, ánh xạ trường item vào cột.
  - **Append or Update:** so khớp theo một **cột khóa**. Dòng có khóa đó rồi thì cập nhật, chưa có thì thêm. Nhờ vậy không bị trùng.
- **Ví dụ Lá Nhỏ Store:** `Luu_Sheets` (đăng ký ưu đãi) và `Luu_KhieuNai` (khiếu nại đã phân tích).
- **Nói khi animation chạy:** "Item rơi vào bảng thành dòng mới."
- **Hay hỏi:** "Chạy lại có bị trùng không?" Nếu dùng Append thì có; dùng Append or Update với cột khóa thì không. Đây là ý "idempotent" ở slide 23.

### Gửi tin, gửi thư: Telegram, Gmail, Discord (Buổi 1–3)
- **Là gì:** ba node cùng kiểu, mỗi node gắn một ứng dụng: Telegram (tin nhắn), Gmail (thư), Discord (kênh chat).
- **Mục đích:** báo cho người hoặc nhóm khi có việc.
- **Đầu vào:** item chứa nội dung cần báo.
- **Đầu ra:** thường là kết quả phản hồi của dịch vụ (ví dụ mã tin nhắn). Với node gửi, thường dùng đầu ra ít.
- **Cách hoạt động:** chọn thao tác (gửi tin, gửi thư), chọn người nhận (Chat ID, email, kênh), soạn nội dung có thể chèn biểu thức `{{ }}`. **Mỗi ứng dụng một credential riêng.**
- **Ví dụ Lá Nhỏ Store:** `Bao_Telegram`, `Bao_Nhom_Telegram`, `Gui_Email`, báo Discord cho đơn giá trị cao.
- **Nói khi animation chạy:** "Ba hàng chạy lần lượt: một ứng dụng ra một kiểu tin. Cùng một kiểu làm việc, khác credential."
- **Dễ nhầm:**
  - **Telegram có Parse Mode:** gửi tên có dấu gạch dưới (`06_DangBai`, `Goi_API_Doi_Tac`) với Markdown mặc định thì lỗi "can't parse entities". Đặt Parse Mode **HTML** (đã gặp thật 18/12, xem Phụ lục giáo trình).
  - Dùng gửi tin ở bước giữa flow rồi để flow chạy lại: tin gửi hai lần.

### HTTP Request (Buổi 3)
- **Là gì:** node **gọi bất kỳ API nào** qua HTTP. Cửa ngõ tới dịch vụ chưa có node riêng.
- **Mục đích:** lấy dữ liệu từ API, hoặc gửi dữ liệu tới API.
- **Đầu vào:** item (để đưa vào URL, header, body bằng biểu thức).
- **Đầu ra:** phản hồi của API, thường là JSON, nằm trong item. Lỗi 4xx/5xx thì node báo lỗi.
- **Cách hoạt động:** chọn method (GET lấy, POST gửi), URL, header (xác thực...), query hoặc body, và credential nếu cần.
- **Ví dụ Lá Nhỏ Store:** `Gui_Zalo`: gọi `sendMessage` của Zalo Bot.
- **Nói khi animation chạy:** "Gửi yêu cầu GET ra ngoài, API trả JSON về."
- **Dễ nhầm / ⚠:**
  - **Token Zalo nằm ngay trong URL**: file JSON xuất ra có token, **đừng chia sẻ file**.
  - Đây là node hay lỗi nhất khi chạy thật (mạng, hết hạn, sai khóa), cũng là node dùng làm ví dụ lỗi ở Phần 3 (`06_VD_LoiThat`).

---

## Slide 10: Nhóm AI

Quy tắc chung: **node chính điều phối**, còn **Model, Memory, Tool** là các node nhỏ **cắm vào ổ bên dưới** (đường nối đi lên). AI Agent mặc định chỉ có **ba ổ** này; ổ **Output Parser** chỉ hiện khi bật *Require Specific Output Format* trong Options (Chain cũng vậy). Chain là dây chuyền cố định, Agent là nhân viên tự xoay xở.

### Basic LLM Chain (Buổi 4)
- **Là gì:** một lượt **hỏi AI một lần** theo khuôn bạn soạn, nhận một lượt đáp.
- **Mục đích:** việc AI làm đúng một bước: phân loại, tóm tắt, dịch, trích thông tin.
- **Đầu vào:** item chứa văn bản cần xử lý + một khuôn prompt (chỉ dẫn và chỗ chèn dữ liệu).
- **Đầu ra:** câu trả lời của AI (chữ). Muốn ra **JSON có cấu trúc** thì thêm **Output Parser**.
- **Cách hoạt động:** gắn một **Chat Model** (ở lớp là Gemini). Chain ghép prompt + dữ liệu, gửi cho model, nhận kết quả. Không tự chọn công cụ, không lặp.
- **Ví dụ Lá Nhỏ Store:** `Phan_Tich_AI`: phân loại khiếu nại thành cảm xúc, mức gấp, nhóm vấn đề, tóm tắt (JSON), rồi lưu Sheets.
- **Nói khi animation chạy:** "Một lượt hỏi, một lượt đáp, đi qua Gemini rồi ra JSON."
- **Hay hỏi:** "Chain khác Agent?" Chain đi đúng một đường định sẵn. Agent tự quyết (xem bên dưới).

### AI Agent (Buổi 4)
- **Là gì:** AI có thể **tự chọn công cụ**, gọi, đọc kết quả, **lặp** cho đến khi đủ thông tin để trả lời.
- **Mục đích:** những việc không biết trước cần mấy bước (hỏi đơn hàng, tra cứu, hỏi lại khách).
- **Đầu vào:** câu của người dùng (từ Telegram, Chat Trigger...) + hướng dẫn hệ thống (System Message).
- **Đầu ra:** câu trả lời cuối cùng của AI, sau khi đã dùng công cụ.
- **Cách hoạt động:**
  1. AI đọc câu hỏi, quyết định cần công cụ nào (nếu cần).
  2. Gọi công cụ (Tool), nhận kết quả.
  3. Đọc **Memory** để nhớ cuộc trò chuyện trước.
  4. Lặp bước 1–3 cho tới khi đủ rồi trả lời.
- **Ví dụ Lá Nhỏ Store:** `Tro_Ly_Shop`: khách hỏi đơn, Agent tự gọi `Tra_Don_Hang`, nhớ chat qua `Nho_Hoi_Thoai`.
- **Nói khi animation chạy:** "Agent tự gọi công cụ Tra đơn hàng, đọc trí nhớ Nhớ chat, có thể nhiều vòng rồi mới trả lời."
- **Dễ nhầm:** Agent linh hoạt nhưng **khó đoán hơn và tốn token hơn** Chain. Việc cố định thì dùng Chain.

### Phụ kiện của Agent (Buổi 4)
- **Là gì:** các node nhỏ cắm vào ổ bên dưới Chain hoặc Agent.
- **Ba ổ có sẵn trên Agent** (Chat Model, Memory, Tool) **và một ổ chỉ hiện khi bật tùy chọn** (Output Parser):
  - **Chat Model:** bộ não (ở lớp là **Gemini**, node `Gemini_Chat`).
  - **Memory:** trí nhớ hội thoại (`Nho_Hoi_Thoai`), để Agent nhớ câu trước.
  - **Tool:** tay chân, công cụ Agent được phép gọi (`Tra_Don_Hang`).
  - **Output Parser:** ép đầu ra theo khuôn (JSON đúng trường). Không có sẵn: vào Options của Chain/Agent, bật *Require Specific Output Format* thì ổ này mới hiện. ⚠ tên tùy chọn theo phiên bản.
- **Đầu vào / đầu ra:** không nối theo đường ngang như node thường. Chúng **cắm lên** node chính và được node chính gọi khi cần.
- **Cách hoạt động:** một Chat Model hay một Tool có thể **dùng chung** cho nhiều node chính.
- **Ví dụ Lá Nhỏ Store:** `Gemini_Chat` và `Tra_Don_Hang` dùng chung cho cả hai Agent.
- **Nói khi animation chạy:** "Ba ổ cắm: não, nhớ, tay chân. Khuôn đầu ra (Output Parser) chỉ hiện khi mình bật nó."
- **Chốt slide:** "Chain là dây chuyền cố định, Agent là nhân viên tự xoay xở."

---

## Câu dẫn chuyển slide (gợi ý)

- Từ slide 5 sang 6: "Có dữ liệu vào rồi, giờ làm sạch nó."
- Từ 6 sang 7: "Dữ liệu sạch rồi, giờ quyết định đi đường nào."
- Từ 7 sang 8: "Đi đúng đường rồi, đôi khi cần đổi số lượng item: tách hoặc gộp."
- Từ 8 sang 9: "Dữ liệu xong rồi, giờ làm việc thật ngoài đời: ghi, gửi, gọi."
- Từ 9 sang 10: "Và nếu cần AI suy nghĩ thay con người ở một bước."
- Sang slide 11: "Mỗi buổi một workflow, ghép lại thành cả dự án Lá Nhỏ Store."

## Câu hỏi kiểm tra nhanh cho lớp (nếu còn giờ)

- Trigger khác node thường chỗ nào? (Không có đầu vào, sinh item khi có sự kiện.)
- Item đi qua Edit Fields: vào 5 ra mấy? (5.)
- IF nhận 10 item, 3 đúng: cổng false có mấy item? (7.)
- Split Out và Aggregate khác nhau thế nào? (Ngược nhau.)
- Aggregate và Summarize khác nhau thế nào? (Giữ danh sách hay tính ra số.)
- Khi nào cần Loop Over Items? (Cần giãn nhịp hoặc chia lô.)
- Chain và Agent khác nhau chỗ nào? (Agent tự chọn công cụ và lặp.)
