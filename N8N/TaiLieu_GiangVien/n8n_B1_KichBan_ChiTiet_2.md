# n8n · Buổi 1: Kịch bản giảng dạy chi tiết (bản mở rộng)

> **Học Viện Đào Tạo Công Nghệ MCI Việt Nam** · Giảng viên: **Văn Đức Ngọ**
> **Slide:** `n8n - Buổi 1.pdf` (20 slide) · **Thời lượng:** 150 phút (có giải lao 10 phút) · **Hình thức:** thực hành là chính
> **Project xuyên suốt:** "Lá Nhỏ Store" (cửa hàng online giả). Xem `n8n_DuAn_LaNhoStore.md`.
> **Thay cho:** `n8n_B1_GiaoAn.md` (giáo án cũ viết cho Cloud xuyên suốt và case Mộc An).
> **Bản gọn để note khi dạy online:** `n8n_B1_KichBan_Note.md`.
> **Độ tin cậy:** giao diện n8n trong tài liệu này đã **thấy tận mắt trên bản local 2.48.7**. Phần đăng ký n8n Cloud và các điểm ghi `[chưa kiểm chứng]` cần giảng viên xem lại trước khi dạy. Mọi mốc thời gian là **ước lượng**, cần chạy thử bấm giờ.

---

## Phần mở rộng bắt buộc trước khi đi vào slide

### n8n là gì, nói cho người hoàn toàn mới

n8n là một nền tảng **tự động hóa quy trình và kết nối ứng dụng bằng luồng kéo thả**. Tên n8n đọc là “n-eight-n”, bắt nguồn từ ý tưởng **node automation**: ghép các khối làm việc thành một quy trình.

Mỗi khối gọi là một **node**. Một node có thể nhận dữ liệu, đọc email, ghi Google Sheets, gọi AI, lọc dữ liệu, tính toán hoặc gửi tin nhắn. Nhiều node nối lại thành một **workflow**. Khi một điều kiện kích hoạt xảy ra, dữ liệu đi qua workflow và tạo ra đầu ra.

Cách dễ hiểu nhất là dùng ba câu:

1. **Nó nhận việc khi có “điều gì đó” xảy ra.** Việc đó gọi là Trigger: bấm nút, đúng giờ, có form mới, có tin nhắn, có email hoặc có một hệ thống gọi vào.
2. **Nó xử lý dữ liệu ở giữa.** n8n chuẩn hóa tên, bỏ khoảng trắng, tính tiền, lọc đơn, rẽ nhánh, gọi AI hoặc đọc dữ liệu trong nhiều dòng.
3. **Nó thực hiện hành động ở cuối.** Ghi sổ, gửi Telegram, gửi email, đăng bài, gọi API hoặc báo lỗi.

Mô hình cốt lõi của khóa học:

```text
Điều kích hoạt       Xử lý / rẽ nhánh       Ứng dụng nhận kết quả
      │                        │                        │
[Trigger] ─────────► [Node dữ liệu / AI] ─────────► [Action]
```

Ví dụ Lá Nhỏ Store:

```text
Sáng 8:00
  → n8n đọc danh sách bài viết đang Pending
  → chọn bài đầu tiên
  → gửi Telegram hoặc Discord
  → đổi trạng thái bài thành Posted
```

Học viên cần nhớ: n8n **không thay thế** chatbot, Excel, CRM, Google Sheets, Telegram hoặc phần mềm bán hàng. n8n là **người làm việc ở giữa** để những hệ thống đó nói chuyện với nhau. Nếu hệ thống đã có dữ liệu, n8n lấy dữ liệu đó; nếu dữ liệu cần xử lý, n8n biến đổi nó; nếu cần hành động, n8n gọi ứng dụng bên kia.

### Vì sao cần n8n

Doanh nghiệp có rất nhiều việc lặp lại nhưng không đủ lớn để tự viết phần mềm, và các nhân viên lại phải làm tay. n8n phù hợp khi cùng một quy tắc lặp lại mỗi ngày, mỗi giờ hoặc theo từng đơn hàng.

| Không dùng n8n | Sau khi dùng n8n |
|---|---|
| Nhân viên mở form rồi chép sang bảng | Form bắn dữ liệu vào workflow, dữ liệu lưu tự động |
| Nhân viên đọc email rồi đoán mức khẩn | AI tóm tắt, chấm mức, workflow báo đúng người |
| Nhân viên lọc 50 đơn thủ công | n8n chạy từng đơn, tính ship và hoa hồng |
| Nhân viên đăng bài đúng giờ bằng tay | Schedule kích hoạt luồng theo lịch |
| Hệ thống A đổi dữ liệu, hệ thống B không biết | n8n đồng bộ và thông báo hai bên |
| Khi lỗi, không ai biết luồng đã dừng | Error Workflow gửi Telegram hoặc email cảnh báo |

n8n thường đáng dùng khi câu hỏi của anh/chị là:

- “Việc nào lặp lại?”
- “Dữ liệu vào từ đâu?”
- “Dữ liệu cần tính, lọc hay đổi dạng thế nào?”
- “Kết quả gửi tới ai hoặc lưu ở đâu?”
- “Nếu có lỗi thì ai sẽ biết?”

n8n không nên là đáp án đầu tiên cho mọi bài. Không dùng n8n chỉ để làm một phép tính hoặc một trang web tĩnh. Không dùng n8n thay cho cơ sở dữ liệu, hệ thống kế toán chính, hoặc thuật toán chuyên sâu. Không để n8n trở thành luồng dài, mơ hồ mà không ai chịu trách nhiệm.

### n8n làm được gì và không làm được gì

| n8n làm được | n8n không thay thế |
|---|---|
| Kết nối Telegram, Discord, Gmail, Sheets, Airtable | Không thay thế giao diện CRM hoặc phần mềm bán hàng |
| Nhận form, webhook và tin nhắn thời gian thực | Không thay SQL hoặc database chuyên dụng |
| Xử lý nhiều item, JSON, mảng và rẽ nhánh | Không thay thuật toán machine learning phức tạp |
| Gọi API, HTTP và khóa API của mô hình AI | Không thay LLM; n8n cần một mô hình để suy luận |
| Chạy theo lịch, retry và báo lỗi | Không tự bảo đảm dữ liệu đúng nếu quy tắc nhập dữ liệu sai |
| Nhận tin, gọi Dify chatbot, trả lời người dùng | Không thay Persona, RAG hoặc luồng hội thoại của Dify |

### n8n khác Dify, Make và Zapier thế nào

Ba công cụ dễ bị nhầm vì đều giúp tự động hóa, nhưng chúng giải quyết ba lớp khác nhau.

| Công cụ | Vai trò chính | Cách hình dung | Học viên làm gì |
|---|---|---|---|
| **Dify** | Xây ứng dụng AI, chatbot, Agent, RAG | Phòng họp của “bộ não” | Viết Persona, nạp tài liệu, tạo chatbot, gọi công cụ |
| **n8n** | Điều phối workflow, kết nối ứng dụng, chạy theo sự kiện hoặc lịch | Đường ống và người đưa thư | Kết nối webhook/API, xử lý dữ liệu, rẽ nhánh, gửi kết quả |
| **Make** | Tự động hóa SaaS bằng sơ đồ trực quan | Dây chuyền thuê sẵn, trực quan | Nối module, thao tác, mapping dữ liệu |
| **Zapier** | Tự động hóa ứng dụng đơn giản, nhanh | Đường cao tốc cho “vài bước” | Tạo Zap bằng Trigger và Action đơn giản |

**So sánh n8n và Dify**

🗣 *“Khóa Dify dạy các bạn làm bộ não: chatbot có vai trò, hiểu tài liệu công ty, nhớ hội thoại và biết dùng công cụ. n8n dạy các bạn làm đường ống: nhận tin từ bên ngoài, đưa tin tới đúng chỗ, chạy đúng lịch, ghi dữ liệu và bảo vệ luồng khỏi lỗi.”*

Ví dụ một cuộc trò chuyện khách hàng:

```text
Khách nhắn Telegram
  → n8n nhận tin bằng webhook
  → n8n kiểm tra người gửi và lấy sessionId
  → n8n gọi chatbot Dify đã có RAG
  → Dify đọc tài liệu, suy luận câu trả lời
  → n8n gửi câu trả lời về Telegram
```

Trong ví dụ này:

- Dify không nhận tin Telegram trực tiếp được; nó cần một cửa dẫn vào.
- n8n không cần tái tạo kho tri thức; nó gọi chatbot Dify.
- n8n có thể lọc tin spam, che dữ liệu nhạy cảm, retry, lưu nhật ký và gửi cảnh báo.

**So sánh n8n và Make**

Make có giao diện trực quan, trực quan về số operation và phù hợp với quy trình SaaS trung bình. n8n mạnh hơn khi cần code, tự lưu trữ, xử lý dữ liệu phức tạp hoặc kiểm soát chi phí theo số lần chạy. Make không cần tự quản máy chủ như self-host n8n, nhưng dữ liệu vẫn đi qua hạ tầng Make.

**So sánh n8n và Zapier**

Zapier thường là công cụ dễ vào nhất: chọn Trigger, chọn Action, ghép một vài trường dữ liệu. n8n có nhiều khái niệm cần học hơn nhưng linh hoạt hơn ở luồng dài, rẽ nhánh, code và self-host. Nếu quy trình 2–3 bước, Zapier có thể nhanh hơn n8n để bắt đầu. Nếu quy trình dài, xử lý hàng loạt hoặc tự quản dữ liệu, n8n thường phù hợp hơn.

**Bảng quyết định nhanh**

| Tình huống | Nên cân nhắc |
|---|---|
| Làm chatbot có RAG, Persona, bộ nhớ hội thoại | Dify |
| Nối chatbot Dify vào Telegram, Zalo, Fanpage hoặc lịch chạy | n8n |
| Hai hoặc ba ứng dụng SaaS, quy trình ngắn, cần triển khai trong phút | Zapier |
| Nhiều module, branch và automation trực quan | Make |
| Tự quản dữ liệu, chạy code hoặc xử lý hàng loạt | n8n |
| Doanh nghiệp muốn mỗi workflow chạy được nhiều nhánh và nhiều item | n8n |
| Không biết bắt đầu, cần đơn giản nhất | Zapier; sau đó học n8n nếu quy trình dài |

### n8n và API trong đời thường

API giống “quầy tiếp nhận” của một phần mềm. n8n không tự ghi thẳng vào kho máy chủ của Telegram hay Google; nó gọi API của ứng dụng đó.

Ví dụ:

```text
n8n: “Gửi tin sau đây tới Chat ID 123456”
Telegram API: nhận yêu cầu và tạo tin nhắn
Telegram: hiển thị tin cho người dùng
```

Node Telegram trong n8n đã viết sẵn phần gọi API. Học viên chỉ cần cung cấp credential, Chat ID và nội dung. HTTP Request dùng khi ứng dụng không có node sẵn hoặc API có đặc thù riêng.

### Cấu trúc học của cả khóa

| Buổi | Học viên làm được | Kiến thức gắn kết |
|---|---|---|
| 1 | Chạy workflow đầu tiên; gửi Telegram/Discord; hiểu node, item, JSON | Tư duy Trigger → Transform → Action |
| 2 | Form → chuẩn hóa dữ liệu → lưu bảng → gửi xác nhận | Data mapping và CRUD |
| 3 | Xử lý 50 đơn; tính ship; hoa hồng; IF/Switch; Code | Dữ liệu hàng loạt và rẽ nhánh |
| 4 | Làm sạch email khiếu nại; gọi AI; chấm mức khẩn | Tích hợp LLM và kiểm soát đầu ra |
| 5 | Nhận webhook; gọi chatbot Dify/n8n; trả lời đa kênh | Cửa ngõ thời gian thực |
| 6 | Chạy theo lịch; retry; bắt lỗi; bàn giao | Vận hành và không chết âm thầm |

Chốt lộ trình:

> Buổi 1 không phải học để biết nhiều node. Buổi 1 phải giúp người học nhìn thấy một dòng dữ liệu đi qua một luồng. Khi nhìn rõ dòng dữ liệu, Buổi 2–6 mới có nền tảng.

**Ký hiệu**

| Ký | Nghĩa |
|---|---|
| ⏱ | Mốc thời gian và thời lượng |
| 🗣 | **Thoại giảng viên** (nói gần như nguyên văn; "mình" là giảng viên, "các bạn" là học viên) |
| 📚 | Kiến thức giải thích thêm cho giảng viên (nói vừa đủ, hoặc nói khi đang thực hành) |
| 🖥 | Thao tác trên màn hình |
| ❓ | Câu hỏi cho lớp |
| ⚠ | Lưu ý, chỗ slide lệch thực tế, lỗi hay gặp |
| ✅ | Điểm kiểm tra: ai chưa đạt thì dừng lại hỗ trợ |

---

## 1. Mục tiêu buổi 1 và nơi đạt được

| Mục tiêu | Đạt ở đâu | Học viên làm được gì |
|---|---|---|
| Biết n8n là gì, bản chất | Slide 2, 4, 7, 17 | Nói được bằng lời của mình: "n8n là nền tảng nối các ứng dụng và xử lý dữ liệu bằng luồng kéo thả" |
| Phân biệt n8n với Zapier và Make | Slide 4, 5, 6 | Nêu được 3 khác biệt: cách tính phí, khả năng tự cài, khả năng viết code |
| Hiểu Cloud và self-host: lợi ích, khó khăn, phạm vi lớp | Slide 9, 10, 11 và phần demo lịch | Chọn được cách dùng phù hợp; biết vì sao lớp dùng local (B1–B4) rồi Cloud (B5–B6) |
| Cài và chạy được n8n | Slide 10 (học viên đã cài trước, kiểm tra tại lớp) | Mở được `localhost:5678`, tạo tài khoản owner |
| Biết project của lớp và n8n làm được gì | Slide 2 và Phụ lục A | Kể được 6 workflow sẽ làm và đầu ra của mỗi cái |
| Quản trị workspace, credential | Slide 13, 14, 15 | Chỉ ra được các vùng giao diện; tạo credential và nêu quy tắc bảo mật |
| Xây workflow đầu tiên | Slide 17, 18, 19 | Chạy được `01_ThongBao`: Trigger → Edit Fields → Telegram + Discord |

## 2. Nguyên tắc: thực hành là chính

- Lớp chỉ có **6 buổi**, nên lý thuyết nói **vừa đủ**, và nói **khi tay đang làm**. Ví dụ: giải thích Credentials ngay lúc tạo credential; giải thích JSON ngay lúc xem OUTPUT.
- Phân bổ (ước lượng): lý thuyết thuần khoảng **25 phút**; phần còn lại (khoảng 115 phút) là mở máy làm cùng.
- Quy tắc nhịp: **giảng viên làm một bước, học viên làm theo, giảng viên kiểm tra ✅ rồi mới sang bước tiếp.** Đừng demo cả lab rồi bảo học viên tự làm.
- Dạy online: bắt học viên **bật camera hoặc chat "XONG"** sau mỗi ✅; ai gõ "KẸT" thì giảng viên (hoặc trợ giảng) vào hỗ trợ riêng.

## 3. Chuẩn bị

**Giảng viên (làm trước 1–2 ngày):**

| Việc | Ghi chú |
|---|---|
| n8n local chạy được; **bật trước giờ học ít nhất 10 phút** | Khởi động có thể mất vài phút (đo trên máy giảng viên khoảng 4 phút) |
| Workflow mẫu `01_ThongBao` đã chạy thử và **Export JSON** | Làm bản "cứu hộ" cho ai kẹt |
| Bot Telegram riêng cho khóa học, đã biết Chat ID | Không dùng bot đang gắn Dify |
| Server Discord và webhook URL | URL là bí mật, không chiếu lên màn hình |
| Tài khoản **n8n Cloud dùng thử của giảng viên** đã đăng ký, đã **chụp màn hình từng bước** | Để demo (xem slide 11). Cloud dùng thử chỉ 14 ngày, nên đăng ký sát ngày dạy |
| Slide mở sẵn; n8n mở sẵn ở màn hình thứ hai (hoặc cửa sổ riêng) | |
| Một slide "Dify ↔ n8n" (6 dòng) cho học viên cũ của khóa Dify | Bắt đầu ↔ Trigger · Mã ↔ Code · NẾU ↔ IF · Biến ENV ↔ Credentials · Xuất bản ↔ Publish · Nhật ký ↔ Executions |
| Danh sách học viên đã gửi ảnh `localhost:5678` | Ai chưa có: chuẩn bị phương án dự phòng (mục 8) |

**Học viên (gửi trước 2–3 ngày):** file PDF *Hướng dẫn cài đặt n8n*; có Telegram trên điện thoại; có Discord và một server riêng; Chrome.

## 4. Bảng thời gian

| Mốc | Thời lượng | Nội dung | Slide | Loại |
|---|---|---|---|---|
| 00:00 | 12' | Mở đầu, demo "wow", giới thiệu project Lá Nhỏ Store | 1–2 | Giới thiệu |
| 00:12 | 13' | n8n là gì, so sánh Zapier và Make | 3–7 | Lý thuyết ngắn |
| 00:25 | 13' | Cloud và self-host, kiểm tra cài đặt, demo đăng ký Cloud | 8–11 | Thực hành + lý thuyết |
| 00:38 | 17' | Tour giao diện thật, quản trị, Credentials | 12–15 | **Thực hành** |
| 00:55 | 10' | ☕ Giải lao | | |
| 01:05 | 7' | Trigger → Transform → Action, item và JSON | 16–17 | Lý thuyết ngắn |
| 01:12 | 25' | **Lab 01**: Hello World | 18 | **Thực hành** |
| 01:37 | 28' | **Lab 02**: Telegram và Discord | 19 | **Thực hành** |
| 02:05 | 15' | Lịch chạy, Publish, giới hạn của local, Export | (bài về nhà) | **Thực hành (demo)** |
| 02:20 | 10' | Tổng kết, bài về nhà, hỏi đáp | 20 | Tổng kết |
| 02:30 | | Kết thúc | | |

**Nếu trễ giờ (ưu tiên cắt theo thứ tự):** (1) phần demo lịch ở 02:05 rút còn 8 phút, chỉ demo, học viên làm ở nhà; (2) Discord giao về nhà; (3) rút slide 5–7 thành 8 phút.

---

## 5. Kịch bản theo từng slide

### SLIDE 1 · Trang bìa: "Nhập môn n8n: Mở khóa tự động hóa mã nguồn mở"
⏱ 00:00–00:03

**Mục tiêu:** tạo không khí, đặt quy tắc lớp, cho học viên thấy kết quả cuối ngay từ phút đầu.

🗣 *"Chào các bạn, mình là Văn Đức Ngọ. Khóa này có 6 buổi, mỗi buổi 2 tiếng rưỡi. Có một điều mình muốn nói trước: lớp này **làm nhiều hơn nghe**. Mình sẽ nói vừa đủ, còn lại các bạn mở máy làm cùng mình."*

🗣 *"Ba quy ước của lớp. Một: **hỏi ngay**, đừng chờ cuối buổi. Hai: mình làm một bước, các bạn làm một bước. Kẹt thì gõ chữ KẸT vào khung chat. Ba: **không chụp màn hình có token hay địa chỉ webhook**. Lát nữa mình sẽ nói vì sao."*

🖥 **Demo "wow" (2 phút).** Mở n8n, mở workflow `01_ThongBao` đã làm sẵn. Mở sẵn Telegram và Discord ở bên cạnh. Bấm **Execute workflow**. Chỉ cho lớp thấy tin nhắn xuất hiện ở cả hai nơi.

🗣 *"Vừa rồi mình bấm một nút, và một tin nhắn tự bay tới Telegram và Discord. Cuối buổi hôm nay **mỗi bạn sẽ tự làm được đúng cái này**, và còn làm cho nó tự chạy theo giờ."*

⚠ **Hiệu chỉnh slide:** tiêu đề ghi "mã nguồn mở". Phần slide 5 và 6 sẽ nói chính xác hơn: n8n là **fair-code**, không phải mã nguồn mở theo định nghĩa chuẩn. Ở đây chưa cần nói.

---

### SLIDE 2 · Mục tiêu đào tạo: "4 kết quả đạt được sau Buổi 1"
⏱ 00:03–00:12 (gồm giới thiệu project)

**Mục tiêu:** học viên biết hôm nay làm gì, và cả khóa làm gì.

🖥 Chiếu slide 2. Đọc nhanh 4 thẻ:

| Thẻ trên slide | Nói gì |
|---|---|
| Hiểu bản chất n8n | "Phân biệt được n8n với Zapier và Make" |
| Làm chủ cài đặt | "Cloud và self-host: biết cái nào dùng khi nào" |
| Quản trị workspace | "Phân quyền, bảo mật, khóa API" |
| Xây dựng workflow | "Chạy được workflow tự động đầu tiên" |

🗣 *"Bốn mục tiêu này nghe hơi dài. Mình tóm lại thành một câu: **hôm nay các bạn sẽ hiểu n8n là gì, chạy được nó trên máy mình, và làm ra workflow đầu tiên gửi tin nhắn tự động**."*

**Giới thiệu project (5 phút). Quan trọng: đừng bỏ.** Học viên cần biết mình đang đi đâu.

🖥 Chiếu hoặc vẽ sơ đồ (xem Phụ lục A, có thể đưa vào một slide phụ):

```
   NHẬN                    XỬ LÝ                       BÁO / LƯU
 (Trigger)          (các node ở giữa)                (Action)
  Có việc mới  ──►  Làm sạch, tính, phân loại  ──►  Telegram, Discord, lưu lại
```

🗣 *"Xuyên suốt 6 buổi, chúng ta làm cho **một cửa hàng online giả tên là Lá Nhỏ Store**. Cửa hàng này có những việc lặp lại hằng ngày mà nhân viên thường làm tay. Mỗi buổi mình dùng n8n để tự động hóa một việc. Hết khóa, các bạn có cả một 'văn phòng tự động'."*

🖥 Chiếu bảng (Phụ lục A.1). Đọc từng dòng, mỗi dòng 20–30 giây:

| Buổi | Việc của shop | n8n làm thay |
|---|---|---|
| **1 (hôm nay)** | Gửi thông báo cho nhóm | Tự gửi lên Telegram và Discord |
| 2 | Khách điền form đăng ký ưu đãi | Chuẩn hóa tên, số điện thoại, báo "có khách mới" |
| 3 | Cuối ngày có 50 đơn hàng | Tính ship và hoa hồng, đơn lớn báo quản lý, đơn lỗi báo kỹ thuật |
| 4 | Email khiếu nại đổ về | AI đọc và chấm mức khẩn, ca nặng báo ngay |
| 5 | Khách nhắn hỏi sản phẩm | Chatbot trả lời tự động |
| 6 | Đăng bài khuyến mãi mỗi sáng | Tự đăng đúng giờ, có lỗi thì báo về Telegram |

🗣 *"Để mình nói rõ n8n **làm được gì**: nó nhận việc (từ form, tin nhắn, email, lịch), xử lý dữ liệu (tính, lọc, đổi định dạng), nối với hàng trăm ứng dụng, đưa AI vào, và báo lại cho các bạn. Nó **không phải** là chatbot, cũng không thay Excel hay phần mềm bán hàng. Nó là **đường ống nối những thứ đó lại với nhau**."*

🗣 *(Nối với khóa Dify, nếu lớp có học viên cũ)* *"Ở khóa Dify, các bạn làm **bộ não**: chatbot biết trả lời. Khóa này làm **đường ống**: nối bộ não đó vào mọi thứ và giữ cho nó chạy 24/7. **AI chỉ xuất hiện từ Buổi 4.** Ba buổi đầu hoàn toàn là đường ống."*

❓ *"Ai từng dùng Zapier, Make, hay viết macro trong Excel?"* Đếm tay để biết trình độ. Điều chỉnh tốc độ phần sau theo kết quả.

⚠ Nếu lớp có người chưa biết gì về "API", xem giải thích ở slide 4.

---

### SLIDE 3 · Phần 01: "Tổng quan và lợi thế tự động hóa mã nguồn mở"
⏱ 00:12–00:12:30 (chuyển phần)

🗣 *"Phần đầu: 12 phút để hiểu n8n là gì và khác gì các công cụ bạn có thể đã nghe nói. Sau đó mình mở máy làm ngay."*

---

### SLIDE 4 · Bối cảnh nền tảng: "Thách thức của nền tảng đóng" và "Giải pháp n8n"
⏱ 00:12:30–00:16

**Nội dung slide:** hai cột đối chiếu. Zapier/Make (SaaS): chi phí leo thang vì tính theo từng tác vụ, rủi ro dữ liệu vì lưu ở máy chủ bên thứ ba, khó mở rộng code. n8n (fair-code): không giới hạn khi tự lưu trữ, toàn quyền dữ liệu, lập trình linh hoạt (JavaScript, Python).

🗣 *"Trước khi so sánh, mình hỏi: **tự động hóa là gì**? Ví dụ: mỗi khi có khách điền form, bạn phải mở Excel chép tên, rồi mở email gõ một thư xác nhận. Tự động hóa là để máy làm hai việc đó thay bạn. Công cụ để làm việc đó gọi là **nền tảng tự động hóa quy trình**."*

📚 **Bản chất của n8n (nói trong 1 phút):**
- Mỗi ứng dụng (Telegram, Gmail, Google Sheets…) có một "cửa giao dịch" dành cho máy móc, gọi là **API**. Ví dụ để nói: nhà hàng có **bồi bàn**; bạn không vào bếp, bạn nói với bồi bàn, bồi bàn mang yêu cầu vào bếp rồi mang món ra. API là bồi bàn của một phần mềm.
- Mỗi **node** trong n8n là một "bồi bàn" đã được dựng sẵn cho một ứng dụng: bạn chỉ cần điền thông tin, không cần viết lệnh gọi API.
- **Workflow** là chuỗi các node nối nhau. **Trigger** là node đầu tiên, quyết định khi nào luồng chạy.
- Vậy bản chất n8n là: **một bộ máy chạy luồng**, biết gọi hàng trăm ứng dụng, và biết xử lý dữ liệu ở giữa.

🗣 *"Hình dung **dây chuyền nhà máy**. Nguyên liệu, tức dữ liệu, vào từ cổng, tức trigger. Nó đi qua các máy, tức node: cắt, ghép, kiểm tra. Ra cuối là thành phẩm: một tin nhắn, một dòng trong bảng tính. n8n là người **dựng dây chuyền**, không phải người đứng máy."*

🗣 *"Zapier và Make cũng làm dây chuyền, nhưng họ **cho bạn thuê dây chuyền của họ**: tiện, nhưng tiền thuê leo thang theo mức dùng, và dữ liệu chạy qua nhà họ. n8n cho phép bạn **tự dựng dây chuyền trong nhà mình**: tốn công hơn, nhưng toàn quyền."*

📚 Ba điểm slide nêu, giải thích thêm:
1. **Chi phí leo thang:** nền tảng tính theo từng bước hoặc từng thao tác, nên luồng càng dài, càng nhiều dữ liệu thì càng đắt. (Số liệu cụ thể xem slide 5.)
2. **Rủi ro dữ liệu:** dữ liệu khách hàng đi qua máy chủ của bên thứ ba. Doanh nghiệp có quy định nội bộ (ngân hàng, y tế) thường không chấp nhận.
3. **Khó mở rộng bằng code:** các nền tảng đóng hỗ trợ code ở mức hạn chế. n8n có node Code chạy JavaScript và Python (Buổi 3).

⚠ **Hiệu chỉnh:** "Không giới hạn" trên slide đúng với **bản tự cài**, nhưng không có nghĩa là miễn phí hoàn toàn (xem slide 6).

---

### SLIDE 5 · Phân tích đối chiếu: "So sánh n8n với Zapier và Make"
⏱ 00:16–00:20

🖥 Chiếu bảng. Đọc **cột "Đánh giá thực thi / cách tính phí"** trước, vì đó là khác biệt quan trọng nhất.

| Tiêu chí | n8n | Zapier | Make |
|---|---|---|---|
| Mô hình | Fair-code, tự cài được | SaaS đóng | SaaS đóng |
| Tự cài trên máy chủ riêng | **Có** | Không | Không |
| Cách tính phí (Cloud) | Theo **lần chạy cả workflow** | Theo **từng task** | Theo **từng operation** |
| Viết code | JavaScript, Python trong node | Hạn chế | Hạn chế |
| Dữ liệu nằm ở đâu | Tự chọn | Máy chủ hãng | Máy chủ hãng |
| AI | Node AI Agent, kết nối nhiều mô hình | Có, mức cơ bản | Có |
| Độ dễ cho người mới | Trung bình | **Dễ nhất** | Dễ |

🗣 *"Mình hỏi một câu để thấy khác biệt. Giả sử một workflow xử lý **50 đơn hàng**, mỗi đơn qua **10 bước**. Nền tảng tính theo bước sẽ tính vài trăm đơn vị. n8n Cloud tính là **một lần chạy**. Càng nhiều bước, càng nhiều dữ liệu, n8n càng rẻ."*

📚 **Kiến thức mở rộng:**
- Trên trang giá chính thức, n8n ghi gói tính theo "workflow executions with unlimited steps": **số bước không bị tính**. (Đã kiểm tra trang giá ngày 23/11/2026.)
- **Fair-code** (giấy phép Sustainable Use License): mã nguồn công khai, tự cài và dùng cho công việc nội bộ doanh nghiệp là **miễn phí**; nhưng **không phải mã nguồn mở theo định nghĩa OSI** và có hạn chế khi bán lại n8n như một sản phẩm. Câu nói gọn: *"xem được mã nguồn, tự cài được, dùng nội bộ thì miễn phí; bán lại làm dịch vụ thì phải đọc kỹ giấy phép."*
- Zapier **dễ nhất** cho người mới. Đây không phải nhược điểm của Zapier; nên nói công bằng: *"Làm nhanh, ít kỹ thuật: Zapier. Cần linh hoạt, dữ liệu nhạy cảm, khối lượng lớn: n8n."*

⚠ **Kiểm tra trước khi giảng:** cách Zapier và Make gọi đơn vị tính phí (task, operation, hoặc tên mới) có thể đã đổi. Mở trang giá của họ, đừng đọc con số từ trí nhớ. Slide ghi "Zapier: đóng hoàn toàn" và "Make: đóng hoàn toàn" là cách nói gọn (có API và tích hợp, nhưng không tự cài được).

❓ *"Công ty bạn có 300 đơn hàng mỗi ngày, mỗi đơn qua 8 bước. Nền tảng tính theo bước hay theo lần chạy rẻ hơn?"* (Đáp: theo lần chạy, vì 1 lần chạy xử lý cả 300 đơn.)

---

### SLIDE 6 · Kinh nghiệm thực chiến: "0 ĐỒNG: phí thực thi khi triển khai trên máy chủ riêng"
⏱ 00:20–00:23

**Slide nói gì:** "0 đồng" phí thực thi khi triển khai trên máy chủ riêng, không lo giới hạn số lần chạy mỗi tháng.

⚠ **Đây là chỗ slide dễ gây hiểu nhầm, phải hiệu chỉnh.** 🗣 *"Con số '0 đồng' trên slide đúng với **một thứ**: phí **phần mềm**. Còn máy chủ, công quản trị, bảo mật, sao lưu, cập nhật thì vẫn tốn. Đừng để mình hiểu là 'miễn phí hoàn toàn'."*

🖥 Chiếu hoặc vẽ bảng chi phí (số liệu từ trang giá n8n, 23/11/2026; **luôn kiểm tra lại**):

| Cách dùng | Chi phí | Ghi chú |
|---|---|---|
| Cloud, dùng thử | Miễn phí, không cần thẻ | **14 ngày**; 1.000 lần chạy; 180 giây mỗi lần chạy |
| Cloud Starter | 20€/tháng, **trả theo năm** | 2.500 lần chạy mỗi tháng; lịch sử chạy giữ 7 ngày |
| Cloud Pro | 50€/tháng, trả theo năm | 10.000 lần chạy mỗi tháng |
| Self-host bản Community | Miễn phí phần mềm | Tốn máy chủ và công quản trị |
| Business | 667€/tháng | Trang giá ghi **chỉ dành cho self-host** |

🗣 *"Nên: dùng thử để học thì miễn phí. Chạy cho doanh nghiệp thật: tính theo nhu cầu. Tự cài thì tiền bỏ ra là máy chủ và thời gian của người quản trị."*

📚 Khi một workflow vượt hạn mức lần chạy trong tháng, các lần chạy sau **báo lỗi ngay**, không xếp hàng (theo trang hỗ trợ của n8n). Vì vậy đừng bật một lịch chạy mỗi phút rồi quên tắt (chính chúng ta sẽ làm thử trong bài về nhà).

---

### SLIDE 7 · Sức mạnh công nghệ: "4 trụ cột khiến n8n khác biệt"
⏱ 00:23–00:25

🖥 Đọc nhanh 4 thẻ, **gắn mỗi thẻ vào project**:

| Trụ cột | Nghĩa | Gắn vào project |
|---|---|---|
| Bảo mật nội bộ | Dữ liệu lưu ở máy mình (khi tự cài) | Bản local của lớp: dữ liệu nằm trên máy mỗi người |
| Viết code linh hoạt | JavaScript, Python trong luồng | Buổi 3: tính ship và hoa hồng bằng code |
| Hàng trăm tích hợp | Kết nối ứng dụng có sẵn | Hôm nay: Telegram, Discord. Buổi 2+: Google Sheets, Gmail… |
| AI Agent sẵn sàng | Node AI, bộ nhớ, công cụ | Buổi 4 và 5 |

⚠ **Hiệu chỉnh:** slide ghi "**400+** tích hợp": con số thay đổi theo thời gian, nên nói **"hàng trăm"**. "AI Agent sẵn sàng" nghĩa là có node AI Agent; chất lượng của agent do **người thiết kế** quyết định.

🗣 *"Hôm nay mình sẽ chỉ dùng hai trụ cột đầu: dữ liệu ở máy mình, và tích hợp. Code và AI để các buổi sau."*

**Chốt phần lý thuyết (30 giây):** 🗣 *"Dify mạnh truy xuất dữ liệu và chatbot. n8n mạnh kết nối hệ thống. Làm bộ não ở Dify, làm đường ống ở n8n. Giờ chúng ta cài và chạy."*

---

### SLIDE 8 · Phần 02: "Cài đặt và triển khai môi trường n8n"
⏱ 00:25–00:25:30

🗣 *"Có hai cách dùng n8n: **Cloud** (n8n chạy giúp bạn trên mạng) và **self-host** (bạn tự chạy). Mình nói vừa đủ, rồi kiểm tra máy các bạn."*

---

### SLIDE 9 · Kiến trúc triển khai: "Lựa chọn bản Cloud hay Self-host?"
⏱ 00:25:30–00:30:30

🖥 Chiếu slide. Dựng thêm bảng chi tiết (**đây là một trong các mục tiêu của buổi**):

| | **n8n Cloud** | **Self-host (máy mình)** |
|---|---|---|
| Bắt đầu | Đăng ký là dùng (slide ghi dưới 2 phút) | Phải cài đặt |
| Máy chủ | Hãng lo | **Bạn lo**: cập nhật, sao lưu, bảo mật |
| Webhook từ ngoài vào (Buổi 5) | **Có URL công khai sẵn** | Không; cần tunnel hoặc tên miền và HTTPS |
| Chạy 24/7 | Có | **Chỉ khi máy bật** và n8n đang chạy |
| Chi phí | Dùng thử 14 ngày, sau đó trả theo gói | Phần mềm miễn phí; tốn máy chủ và công quản trị |
| Giới hạn | Số lần chạy theo gói | Không giới hạn số lần chạy |
| Hợp với | Người mới, nhóm nhỏ | Doanh nghiệp có kỹ thuật, dữ liệu nhạy cảm, khối lượng lớn |

🗣 *"Cloud giống **thuê nhà có người quản lý**: dọn vào ở ngay, nhưng trả tiền hằng tháng. Self-host giống **tự xây nhà**: tốn công, nhưng không ai tính tiền thuê, và mọi thứ nằm trong tay bạn."*

🗣 **Phạm vi lớp học (nói rõ, vì học viên sẽ hỏi):**
*"Lớp mình dùng **kết hợp**. Từ Buổi 1 đến Buổi 4, các bạn dùng n8n **chạy ngay trên máy mình**, miễn phí, không hết hạn. Đến Buổi 5, khi cần nhận tin từ bên ngoài vào, mình dùng **Cloud dùng thử**. Bản dùng thử chỉ có 14 ngày. Nếu đăng ký từ Buổi 1 thì khóa mới đến giữa đã hết hạn. Vì vậy các bạn **đăng ký Cloud sát Buổi 5**, đừng đăng ký sớm."*

📚 **Giải thích sâu hơn (cho giảng viên):**
- Vì sao local không nhận được tin từ bên ngoài? Máy bạn nằm sau modem và không có địa chỉ công khai. Facebook, Telegram… gọi vào một địa chỉ công khai, mà `localhost` chỉ có máy bạn thấy. Đây là lý do Buổi 5 cần Cloud.
- **Khó khăn của self-host** (nói thật): tắt máy là dừng; không có địa chỉ công khai; phải tự lo sao lưu thư mục dữ liệu; phải tự cập nhật; lần đầu tải khoảng 2 GB và khởi động chậm.
- **Cảnh báo từ tài liệu chính thức:** cài n8n bằng `npm` được n8n đánh dấu là **deprecated từ n8n 3.0**. Với doanh nghiệp, hướng chạy thật là **Docker trên máy chủ (VPS)**. Với lớp học, npm vẫn dùng được cho khóa này.
- **n8n Assistant** (trợ lý AI trong n8n) **không có khi cài bằng npm**. Học viên sẽ thấy trang `/assistant` và nút "Ask n8n Assistant" nhưng chúng không hoạt động trên bản local.

❓ *"Nếu công ty bạn xử lý dữ liệu khách hàng nhạy cảm, bạn chọn Cloud hay self-host? Vì sao?"*

---

### SLIDE 10 · Thực thi cài đặt: "3 bước cài n8n local siêu tốc"
⏱ 00:30:30–00:35:30

**Slide nói:** (1) Chuẩn bị Node.js, (2) chạy lệnh `npx n8n`, (3) mở trình duyệt `localhost:5678`.

⚠ **Lớp mình làm hơi khác slide một chút** (nói rõ để không gây hoang mang): 🗣 *"Slide ghi `npx n8n`. Mình dùng cách cài **chắc chắn hơn**: cài Node.js 24 bằng công cụ fnm, rồi cài n8n **ghim đúng một phiên bản**, để cả lớp dùng giống nhau. Các bạn đã làm theo file PDF hướng dẫn rồi."*

📚 **Giải thích ba bước theo lớp:**

| Bước | Là gì | Ví dụ để nói |
|---|---|---|
| Node.js | Phần mềm nền để n8n chạy (n8n viết bằng JavaScript) | Giống Java Runtime cho phần mềm Java |
| fnm | Công cụ cài nhiều phiên bản Node.js song song | Một "kệ" đựng nhiều phiên bản Node, chọn cái cần dùng |
| `n8n start` | Chạy "máy chủ" n8n trên máy bạn | Bật máy phát điện |
| `localhost:5678` | Địa chỉ của n8n **trên chính máy bạn**; 5678 là cổng | `localhost` nghĩa là "chính máy này" |

🗣 *"Điểm quan trọng nhất: **n8n bản local không phải phần mềm có biểu tượng để bấm**. Nó là một chương trình chạy trong cửa sổ PowerShell, và giao diện là **một trang web** mà các bạn mở bằng Chrome. Đóng cửa sổ PowerShell là n8n tắt."*

📚 **Vì sao phải ghim Node 24?** Theo tài liệu chính thức, n8n yêu cầu Node.js **từ 20.19 đến 24.x**. Node 26 (bản mới nhất khi cài "latest") **không nằm trong khoảng này**.

🖥 **Kiểm tra cả lớp (3 phút).** 🗣 *"Ai đã mở được `localhost:5678` và thấy giao diện n8n? Giơ tay hoặc gõ 'XONG'."* Ghi danh sách ai chưa vào được.

🖥 **Demo nhanh trên máy giảng viên (2 phút):** chỉ cho học viên **cửa sổ PowerShell đang chạy n8n** và trang web n8n cạnh nhau. Gõ Ctrl + C ở PowerShell, tải lại trang, trang báo không kết nối được. Bật lại n8n (đã chuẩn bị trước, **đừng chờ**; chỉ nói "mình bật lại, mất vài phút, mình làm tiếp bằng bản đã chạy sẵn").

⚠ **Nếu học viên chưa cài được:** xem Mục 8 (cứu nhanh). Đừng để cả lớp chờ: giao một người hỗ trợ riêng hoặc cho xem chung màn hình với bạn bên cạnh.

⚠ **Nói thật về khởi động chậm:** *"Khởi động n8n lần đầu có thể mất vài phút. Đó là bình thường. Đừng nhấn Ctrl + C giữa chừng."*

---

### SLIDE 11 · Khởi tạo đám mây: "Thiết lập tài khoản n8n Cloud"
⏱ 00:35:30–00:38

**Slide nói:** 3 bước: đăng ký tài khoản, chọn tên miền, vào workspace.

🗣 *"Đây là cách đăng ký n8n Cloud. Mình **làm mẫu** cho các bạn xem, nhưng **chưa ai đăng ký hôm nay**. Lý do mình đã nói: bản dùng thử có 14 ngày."*

🖥 **Demo (2 phút).** Cách tốt nhất: mở **ảnh chụp từng bước** đã chuẩn bị (hoặc đăng nhập tài khoản Cloud dùng thử của giảng viên) và chỉ ra:
1. Trang đăng ký: không yêu cầu thẻ tín dụng (theo trang giá).
2. Đặt tên instance, địa chỉ có dạng `ten-cua-ban.app.n8n.cloud`.
3. Màn hình sau khi vào: **Overview**, giống bản local.
4. Chỗ hiển thị **số ngày dùng thử còn lại** và số lần chạy còn lại `[chưa kiểm chứng: giảng viên xác nhận vị trí trên màn hình thật]`.

📚 Giới hạn của bản dùng thử (theo trang giá, 23/11/2026): **1.000 lần chạy**, **5 lần chạy đồng thời**, **180 giây tối đa mỗi lần chạy**, 1 dự án. Trang giá **không ghi số ngày**; dòng "Free 14-day trial, no credit card required" hiện trên trang đăng ký Cloud.

⚠ **Hiệu chỉnh:** slide ghi "sẵn sàng dùng dưới 2 phút". Thời gian thực tế có thể khác; đừng hứa con số này.

🗣 *"Nhắc lại: các bạn **đăng ký Cloud sát Buổi 5**, và dặn nhớ tên instance của mình. Đừng chạy vòng lặp vô tận, vì bản dùng thử chỉ có 1.000 lần chạy."*

---

### SLIDE 12 · Phần 03: "Giao diện Workspace và quản trị hệ thống"
⏱ 00:38–00:38:30

🗣 *"Bây giờ chúng ta chuyển sang **thực hành**. Mở n8n của các bạn lên, mình đi một vòng giao diện, vừa đi vừa làm."*

---

### SLIDE 13 · Trải nghiệm giao diện: "3 vùng không gian làm việc chính"
⏱ 00:38:30–00:46:30 (8 phút, **tour trực tiếp, học viên làm theo**)

**Slide nói:** thanh điều hướng (Workflows, Executions), vùng Canvas, lịch sử chạy.

⚠ **Hiệu chỉnh quan trọng:** giao diện bản 2.48.7 **khác slide**. Khi dạy, nói: *"Slide ghi X, màn hình mình ghi Y"*. Dưới đây là giao diện thật đã thấy:

🖥 **Làm theo kiểu "đi tìm kho báu": giảng viên nêu, học viên tìm và gõ XONG.**

| # | Tìm | Ở đâu | Dùng để |
|---|---|---|---|
| 1 | **Overview** | Thanh bên trái | Trang chủ: danh sách workflow |
| 2 | Nút **Build a workflow** | Giữa trang Overview (khi chưa có workflow) | Tạo workflow |
| 3 | Mục **Templates** | Thanh bên trái | Kho workflow mẫu để copy |
| 4 | Mục **Insights** | Thanh bên trái | Thống kê các lần chạy |
| 5 | Mục **Settings** | Thanh bên trái | Cài đặt chung |
| 6 | **Canvas** (vùng chấm chấm) | Sau khi bấm Build a workflow | Nơi kéo node |
| 7 | Ba tab **Editor / Executions / Evaluations** | Giữa phía trên canvas | **Executions** là lịch sử chạy của workflow này |
| 8 | Nút **Publish** | Góc phải trên | Bật workflow chạy thật (slide gọi là "Activate") |
| 9 | Menu **`...`** cạnh tên workflow | Góc trên trái | Rename, Duplicate, **Export JSON**, Import, Version history, **Settings**, Archive |

🗣 *"Tên **Executions** trên slide là một mục ở thanh bên. Trên bản của mình, nó là một **tab bên trong từng workflow**. Cái nào đúng thì tin màn hình của bạn."*

🖥 Giảng viên bấm **Build a workflow**. 🗣 *"Đặt tên workflow ngay đi. Bấm vào chữ 'My workflow', gõ `01_ThongBao`. **Đặt tên có nghĩa từ đầu.** Buổi 6 mình sẽ nói vì sao tên rõ ràng cứu bạn khi có 20 workflow."*

📚 **Nút "Build an agent":** hai nút ở trang Overview là "Build an agent" và "Build a workflow". Agent là tính năng mới, độc lập, đang ở bản xem trước, **ngoài phạm vi khóa**. Khóa dạy **workflow** và node AI Agent bên trong workflow. 🗣 *"Các bạn cứ bấm Build a workflow, không phải Build an agent."*

⚠ **Nếu học viên thắc mắc "New chat" hay trang Assistant:** đó là trợ lý AI của n8n, **không dùng được khi cài bằng npm**. Bỏ qua.

✅ **Kiểm tra:** mọi người đang ở canvas trống với workflow tên `01_ThongBao`.

---

### SLIDE 14 · Bảo mật và vận hành: "Cơ chế phân quyền người dùng"
⏱ 00:46:30–00:49:30

**Slide nói:** Owner và Admin: quản trị toàn diện, thêm thành viên, cài biến môi trường. Member: xây dựng và chạy workflow, chỉ thao tác trong workspace được cấp.

🗣 *"Trong công ty, một hệ thống có nhiều người dùng với **quyền khác nhau**: người quản trị thêm thành viên và chỉnh cài đặt; người dùng thường chỉ làm việc trong phạm vi được cấp. n8n cũng vậy: **Owner** có quyền cao nhất, **Admin** quản trị, **Member** xây và chạy workflow."*

⚠ **Nói thật về phạm vi lớp:** 🗣 *"Bản của chúng ta chỉ có **một người dùng**, là các bạn (owner). Chia sẻ workflow giữa nhiều người, phân quyền chi tiết và các dự án chung là **tính năng của gói trả phí**. Mình nói để các bạn hiểu doanh nghiệp làm thế nào. Các bạn sẽ không thấy nút để thao tác trên bản local."* (Trên menu của workflow, "Push to git" bị mờ vì cùng lý do.)

🖥 (Tùy chọn, 1 phút) Mở **Settings** và chỉ xem có những mục nào `[chưa kiểm chứng: xem trước các mục trong Settings của bản 2.48.7]`.

---

### SLIDE 15 · Kết nối bảo mật: "Quản trị Credentials và API Keys"
⏱ 00:49:30–00:55 (5 phút, **gắn với thao tác tạo credential ở Lab 02**)

**Slide nói:** mã hóa AES-256; tách biệt: khóa API không nằm trong mã code. Nguyên tắc tái sử dụng: tạo một lần dùng chung trên hàng trăm workflow; cập nhật tập trung: đổi key không làm gián đoạn hệ thống.

🗣 *"Credential là **tủ khóa** của công ty. Chìa khóa, tức token hay mật khẩu, để trong tủ. Workflow chỉ ghi 'lấy chìa số 3'. Ai xem workflow cũng **không thấy chìa**."*

📚 **Ba lợi ích, giải thích bằng ví dụ:**

| Lợi ích | Ví dụ ở Lá Nhỏ Store |
|---|---|
| Tạo một lần dùng nhiều nơi | 6 workflow đều gửi Telegram, cùng một credential `Telegram_LaNho` |
| Đổi một chỗ | Token lộ: vào BotFather đổi token, vào Credentials sửa **một chỗ**, cả 6 workflow chạy tiếp |
| Xuất workflow không lộ khóa | Export JSON chỉ có **tên** credential, không có giá trị. Các bạn nộp bài mà không lộ token |

📚 **Kiến thức mở rộng (cho giảng viên):**
- n8n lưu credential **được mã hóa** trong cơ sở dữ liệu. Khóa giải mã (encryption key) nằm trong file `config` của thư mục `.n8n`. Hệ quả: **sao lưu cả thư mục `.n8n`**; mất file `config` thì credential vô dụng. `[kiến thức chung, chưa kiểm chứng trên máy]`
- Nối khóa Dify: credential giống **biến ENV kiểu Secret**.
- Đặt tên credential rõ ràng: `Telegram_LaNho`, `Discord_LaNho`, không để `Telegram account 1`.

🗣 **Ba quy tắc bảo mật (nói to, viết lên bảng):**
1. *"**Không dán token vào ô thường.** Luôn dùng Credentials."*
2. *"**Không chụp màn hình có token hoặc địa chỉ webhook.** Khi chụp cửa sổ node, kiểm tra trước."*
3. *"**Lỡ lộ thì đổi ngay.** Telegram: nhắn BotFather `/revoke`. Discord: xóa webhook rồi tạo cái mới."*

⚠ Màn hình n8n cũng hiện thông tin cá nhân (Chat ID, tên, username) trong cột INPUT sau khi gửi Telegram. Dặn học viên che khi chia sẻ ảnh.

---

### ☕ GIẢI LAO
⏱ 00:55–01:05

Trong lúc nghỉ: kiểm tra ai chưa vào được workflow `01_ThongBao`; ai đang kẹt cài đặt thì hỗ trợ riêng. Chuẩn bị: mở sẵn Telegram và Discord để chiếu.

---

### SLIDE 16 · Phần 04: "Cấu trúc cốt lõi của một workflow"
⏱ 01:05–01:06

🗣 *"Giờ chúng ta làm **workflow đầu tiên**. Trước đó mình vẽ một hình, và bạn phải nhớ hình này cả khóa."*

---

### SLIDE 17 · Giải phẫu luồng dữ liệu: "3 mắt xích tạo nên một workflow"
⏱ 01:06–01:12 (6 phút)

**Slide nói:** Trigger Node (kích hoạt tự động hoặc thủ công), Transform Node (biến đổi và lọc dữ liệu JSON), Action Node (gửi kết quả đến đích cuối).

🖥 **Vẽ lên bảng, không đọc slide:**

```
 [Trigger]  ───►  [Transform]  ───►  [Action]
  khi nào           biến đổi            làm gì
  chạy?             dữ liệu             (gửi, lưu)

 hôm nay:           Edit Fields        Telegram + Discord
 Bấm nút
```

🗣 *"Mọi workflow, dù đơn giản hay phức tạp, đều có **dáng này**: một thứ khởi động, một chỗ xử lý, một nơi đưa kết quả. Cả 6 workflow của Lá Nhỏ Store đều như vậy."*

**Khái niệm quan trọng nhất của cả khóa: ITEM và JSON** (4 phút).

🗣 *"Dữ liệu chạy trong n8n là **một danh sách các dòng**, giống bảng Excel. Mỗi dòng gọi là một **item**. Có một điều làm nhiều người ngạc nhiên: **một node nhận 10 item thì tự chạy 10 lần**. Bạn không phải viết vòng lặp."*

🖥 Gõ lên bảng:

```json
{ "ten": "Lan", "san_pham": "Bình gốm", "gia": 250000 }
```

🗣 *"Đây là **JSON**: các cặp 'tên: giá trị'. Giống một dòng bảng tính: tên cột và giá trị trong ô. `ten` là tên cột, `Lan` là giá trị."*

📚 **Giải thích thêm (nói khi làm Lab 01):**
- **Biểu thức (expression):** cách "dán" dữ liệu của node trước vào ô của node sau, viết trong `{{ }}`. Ví dụ `{{ $json.ten }}` nghĩa là "trường `ten` của dòng hiện tại, lấy từ node **ngay trước**".
- **Fixed và Expression:** mỗi ô nhập có hai chế độ. **Fixed** là chữ cố định. **Expression** là có `{{ }}` (chữ đổi màu xanh). Gõ `{{ ... }}` vào ô Fixed thì n8n gửi nguyên chuỗi đó đi. Đây là lỗi **số 1** của người mới.
- **Ba cách xem dữ liệu:** **Schema** (danh sách tên trường), **Table** (giống Excel), **JSON** (dữ liệu gốc). Cùng một dữ liệu, ba cách nhìn.

🗣 *Các loại trigger (chỉ nói tên):* "Hôm nay mình dùng **bấm tay** (Manual). Cuối buổi dùng **theo lịch**. Buổi 2 dùng **form**. Buổi 5 dùng **webhook**."

❓ *"Trong khóa Dify, ô nào đóng vai Trigger?"* (Đáp: ô **Bắt đầu**, hoặc Kích hoạt theo lịch/Webhook.)

---

### SLIDE 18 · Thực hành cơ bản: "Lab 01: Workflow Hello World"
⏱ 01:12–01:37 (25 phút, **làm cùng từng bước**)

**Slide nói:** Bước 1 Manual Trigger; Bước 2 Edit Fields (Set); Bước 3 Test Step Run, kiểm tra cấu trúc JSON trả về.

**Mục tiêu:** thấy dữ liệu chảy từ node này sang node kia; đọc được INPUT và OUTPUT; phân biệt Fixed và Expression.

> **Nhịp làm:** giảng viên làm một bước → học viên làm theo → ✅ kiểm tra → bước tiếp. Dưới đây là từng bước, kèm lời thoại và lỗi đã gặp thực tế.

**Bước A · Tạo workflow (đã làm ở slide 13).** 🖥 Workflow tên `01_ThongBao`, canvas trống.

**Bước B · Thêm trigger (2')**
🖥 Bấm **Add first step…** → chọn **Trigger manually**.
🗣 *"Bảng này hỏi: 'cái gì khởi động workflow?'. Có nhiều lựa chọn: theo lịch, khi có form, khi có webhook… Hôm nay chọn **Trigger manually**: chỉ chạy khi mình bấm nút."*
📚 Node mới có tên **"When clicking 'Execute workflow'"** (tên cũ trong slide là Manual Trigger; hai tên là một).
✅ Canvas có một node hình bàn tay.

**Bước C · Thêm Edit Fields và trường thứ nhất (5')**
🖥 Bấm dấu `+` bên phải node → tìm **Edit Fields (Set)** (nhóm *Data transformation*) → bấm vào. **Mode: Manual Mapping.** Bấm **Add Field**:
- Name: `loi_chao` · Type: String · Value: `Xin chào Lá Nhỏ Store!` (chế độ Fixed).

🗣 *"Cửa sổ này có **ba vùng**: trái là INPUT, tức dữ liệu vào; giữa là Parameters, tức cài đặt; phải là OUTPUT, tức dữ liệu ra. Các bạn sẽ ở đây 80% thời gian."*
📚 Cột INPUT đang trống ("No input data") vì trigger bấm tay **không mang dữ liệu**. Bình thường.
✅ Có một trường `loi_chao` trong Fields to Set.

**Bước D · Trường thứ hai bằng Expression (5')**
🖥 **Add Field**:
- Name: `gio` · Type: String · Value: gõ **đúng**
```
{{ $now.toFormat('HH:mm dd/MM/yyyy') }}
```
🗣 *"Ô này mình muốn **giờ hiện tại**, không phải chữ cố định, nên dùng **Expression**. Dấu hiệu nhận biết: chữ **đổi sang màu xanh** và dòng nhỏ bên dưới hiện kết quả xem trước."*
📚 `$now` là giờ hiện tại. `toFormat('HH:mm dd/MM/yyyy')` là cách hiển thị: giờ:phút ngày/tháng/năm. (Bản 2.48.7: cả `format(...)` và `toFormat(...)` đều chạy.)
⚠ **Lỗi số 1:** ô vẫn ở **Fixed**, in nguyên chuỗi `{{ $now... }}`. Sửa: rê chuột lên ô, bấm **Expression**.
⚠ **Lỗi kéo thả nhầm ô:** nếu kéo trường từ INPUT thả vào một ô cấu hình khác (không phải ô Value), n8n biến ô đó thành Expression và báo lỗi kiểu *"The include option '...' is not known"*. Sửa: rê chuột lên ô đó, bấm **Fixed**, chọn lại. Dạy học viên đọc thông báo lỗi: **ô nào có tam giác đỏ thì sai ở ô đó**.
✅ Ô `gio` có chữ xanh và dòng xem trước hiện giờ.

**Bước E · Execute step và ba cách xem dữ liệu (4')**
🖥 Bấm **Execute step**. Cột OUTPUT hiện `1 item` (dấu tích xanh). Bấm lần lượt **Schema**, **Table**, **JSON**.
🗣 *"Kết quả: **1 item** gồm hai trường. Vì trigger sinh ra một item. Ba nút này là ba cách nhìn cùng dữ liệu: **Schema** như phiếu thông tin; **Table** như Excel; **JSON** là cách máy lưu thật."*
✅ Học viên thấy `loi_chao` và `gio` ở OUTPUT.

**Bước F · Execute workflow (2')**
🖥 Đóng cửa sổ node (dấu X). Ngoài canvas bấm **Execute workflow**.
🗣 *"Hai node cùng **viền xanh**, và trên đường nối có chữ **1 item**. Đây là dữ liệu chảy từ node này sang node kia."*
📚 **Phân biệt (học viên sẽ gặp lỗi này ở Lab 02):** **Execute step** chạy **một node**, dùng dữ liệu đã có từ lần trước. **Execute workflow** chạy **cả luồng** từ trigger, tính lại mọi thứ. Nếu đổi dữ liệu ở node trước mà chỉ bấm Execute step ở node sau, kết quả là dữ liệu **cũ**.

**Bước G · Thử nghiệm "Include Other Input Fields" (4')** (làm nếu còn thời gian; **đây là điểm dạy thứ tư của Lab 01**)
🖥 Thêm node **Edit Fields** thứ hai, nối sau node thứ nhất. Add Field `ghi_chu` = `Thử nghiệm`. Thử hai trường hợp: công tắc **Include Other Input Fields** **tắt** → OUTPUT chỉ có `ghi_chu`; **bật** → OUTPUT có cả `loi_chao`, `gio`, `ghi_chu`.
🗣 *"Công tắc này hỏi: 'giữ lại các trường cũ không?'. Tắt là chỉ giữ cái mới thêm. Bật là giữ hết. Rất hay gặp khi các bạn thấy dữ liệu 'biến mất'."*
📚 Khi bật công tắc, xuất hiện ô **Input Fields to Include** với lựa chọn All (giữ tất cả) và Selected (chọn một số trường). Mặc định **All** là đủ cho khóa học. (Chưa xem hết các lựa chọn của ô này.)
⚠ Nhớ quay về **cấu hình đơn giản** trước Lab 02 (có thể xóa node `Edit Fields1` nếu rối).

**Chốt Lab 01 (1')**
🗣 *"Các bạn vừa làm xong workflow đầu tiên: **trigger bắn ra 1 item, node Edit Fields thêm dữ liệu**. Mọi workflow sau này chỉ là thêm node vào chuỗi này."* Nhắc **Ctrl + S** để lưu.

---

### SLIDE 19 · Thực hành mở rộng: "Lab 02: Bắn thông báo tự động ra ứng dụng ngoài"
⏱ 01:37–02:05 (28 phút, **làm cùng từng bước**)

**Slide nói:** kênh Telegram Bot (BotFather lấy Access Token bảo mật; Chat ID định tuyến đích đến tin nhắn); kênh Discord Webhook (Webhook URL kết nối thẳng vào channel; Rich Format tùy biến nội dung).

**Mục tiêu:** tạo credential an toàn; đưa dữ liệu ra một ứng dụng thật; so sánh hai kênh.

**Phần Telegram**

**Bước A · Tạo bot (8')** (học viên làm trên Telegram, giảng viên chiếu của mình)
🖥 1. Telegram → tìm **@BotFather** (có dấu tích xanh) → gõ `/newbot`. 2. Đặt **tên hiển thị**. 3. Đặt **username**, **phải kết thúc bằng `bot`**. 4. BotFather trả về **token** dạng `1234567890:AAH...`. 5. **Nhắn một tin bất kỳ cho bot vừa tạo** (ví dụ `hi`).
🗣 *"Token là **chìa khóa** của bot. Ai có token là điều khiển được bot. **Không chụp màn hình bước này.** Mình sẽ làm trên máy mình, nhưng che đi."*
⚠ **Bắt buộc nhắn bot trước.** Bot không chủ động nhắn người chưa từng nhắn nó, nếu không sẽ báo `chat not found`.
⚠ **Dùng bot mới** cho n8n, không dùng bot đang gắn Dify (một bot chỉ có một webhook).
✅ Học viên có token (giữ riêng) và đã nhắn tin cho bot.

**Bước B · Lấy Chat ID (3')**
🖥 Tìm **@userinfobot**, nhắn `/start`, bot trả về `Id: 123456789`. Đó là Chat ID của bạn.
🗣 *"**Chat ID** là 'địa chỉ nhà' của bạn trên Telegram. Token cho biết **bot nào gửi**; Chat ID cho biết **gửi cho ai**."*
⚠ Có cách khác là mở URL `api.telegram.org/bot<TOKEN>/getUpdates`, nhưng URL đó **chứa token**, nên ưu tiên @userinfobot.
✅ Mỗi học viên có một dãy số Chat ID.

**Bước C · Tạo credential và node Telegram (7')**
🖥 Trong n8n: bấm `+` sau node Edit Fields cuối cùng → tìm **Telegram** → chọn **Send a text message**.
- **Credential to connect with:** chọn **Create new credential** → dán **Access Token** (token) → **Save**.
- **Chat ID:** dán dãy số.
- **Text:** chuyển sang **Expression**, gõ: `{{ $json.loi_chao }} ({{ $json.gio }})`.
Bấm **Execute step**.

🗣 *"Đây là lúc **Credentials** ở slide 15 xuất hiện thật. Các bạn vừa cất chìa khóa vào tủ. Từ giờ, node Telegram chỉ ghi 'dùng credential này'. Token không hiện ở đâu trong workflow nữa."*
⚠ Tìm kiếm trong node Telegram với từ `send` có thể chỉ ra **Send a video** (tìm kiếm không khớp hết). Nếu vậy: xóa chữ tìm kiếm, hoặc gõ `text`, hoặc xem toàn bộ nhóm **Actions**.
⚠ **Lỗi thường gặp:**

| Lỗi | Nguyên nhân | Sửa |
|---|---|---|
| `chat not found` | Chưa nhắn bot, hoặc Chat ID sai | Nhắn bot một tin, kiểm tra lại số |
| `Unauthorized` (401) | Token sai hoặc thừa khoảng trắng | Dán lại token |
| Tin có chữ `{{ $json... }}` nguyên văn | Ô Text đang ở **Fixed** | Chuyển sang **Expression** |

✅ **Điện thoại rung, tin nhắn đến.** Tin có dòng "This message was sent automatically with n8n" (n8n tự gắn chữ ký; có thể tắt trong Options `[chưa kiểm chứng tên tùy chọn]`).

📚 **Chuyện giờ trong tin lệch:** nếu giờ trong tin là giờ **cũ**, nguyên nhân thường là bạn chỉ bấm **Execute step** ở node Telegram (dùng dữ liệu cũ của Edit Fields). Bấm **Execute workflow** để chạy lại từ đầu. (Đã gặp thực tế: tin gửi lúc 00:40 mang giờ 00:34.)

**Phần Discord**

**Bước D · Tạo webhook Discord (4')**
🖥 Discord → server của bạn → **Server Settings → Integrations → Webhooks → New Webhook**. Đặt tên (ví dụ `n8n-test`), chọn kênh `#general`, bấm **Copy Webhook URL**.
🗣 *"Webhook URL là một địa chỉ bí mật: ai có địa chỉ này là gửi được tin vào kênh của bạn. Coi nó như token."*
⚠ Discord tự đặt tên ngẫu nhiên khi tạo webhook, nên bạn có thể thấy hai webhook nếu bấm hai lần. Một cái là đủ.
✅ Học viên có URL trong clipboard.

**Bước E · Node Discord (4')**
🖥 Bấm `+` sau Edit Fields cuối → tìm **Discord** → hành động gửi tin (tên có thể là **Send a Message**).
- **Connection Type:** chuyển từ **Bot Token** sang **Webhook** (mặc định có thể là Bot Token).
- Credential: tạo mới, dán **Webhook URL**, Save.
- **Message** (Expression): `Thông báo từ n8n: {{ $json.loi_chao }}`.
Bấm **Execute step**, xem kênh Discord.

⚠ **Bẫy `$json` (đã gặp thực tế, dạy trực tiếp):** nếu nối node Discord **sau node Telegram**, `{{ $json.loi_chao }}` ra **rỗng**, vì `$json` là dữ liệu của node **ngay trước** (kết quả Telegram không có trường `loi_chao`). Tin Discord sẽ chỉ có chữ `Thông báo từ n8n:`.
🗣 *"Có hai cách sửa. **Một:** nối Discord song song, từ Edit Fields. **Hai:** nói rõ 'lấy từ node tên Edit Fields': `{{ $('Edit Fields').item.json.loi_chao }}`. Quy tắc: **`$json` là node ngay trước.** Muốn lấy từ chỗ xa thì gọi tên node."*
✅ Kênh Discord có dòng `Thông báo từ n8n: Xin chào Lá Nhỏ Store!`.

**Bước F · So sánh hai kênh (2')**
🗣 *"Bạn vừa dùng hai kiểu kết nối."*

| | Telegram | Discord Webhook |
|---|---|---|
| Cần gì | Bot + token + Chat ID | Chỉ một URL |
| Gửi tới | Một người hoặc một nhóm cụ thể | Một kênh |
| Nhận được tin trả lời? | **Có** (dùng Trigger) | **Không** (một chiều) |
| Độ khó | Trung bình | **Dễ nhất** |
| Dùng khi | Báo riêng cho người; cần hai chiều | Báo vào kênh chung của nhóm |

**Chốt Lab 02 (1')**
🗣 *"Hai node cuối: dữ liệu đã ra khỏi n8n và đến một ứng dụng thật. Từ nay, mỗi buổi chỉ thêm các node ở giữa. **Node cuối luôn là báo cho ai đó.**"*

**Nếu trễ giờ:** cắt phần Discord (giao về nhà); không cắt Telegram.

---

### BÀI VỀ NHÀ (DEMO): Lịch chạy, Publish, giới hạn của local
⏱ 02:05–02:20 (15 phút, **giảng viên làm, học viên xem và làm cùng nếu kịp**)

**Mục tiêu:** thấy workflow chạy **tự động** (không bấm tay); thấy **giới hạn của local** bằng chứng thật; biết Export JSON.

🖥 **Bước 1 · Thay trigger (4')**
Bấm `+` thêm một trigger mới → chọn **On a schedule** → **Trigger Interval: Minutes**, **Minutes Between Triggers: 1**. Nối nó vào node Edit Fields đầu tiên; xóa trigger bấm tay cũ.
🗣 *"Trên lớp mình đặt **mỗi phút** để thấy ngay. Thực tế các bạn sẽ đặt mỗi ngày lúc 8 giờ sáng. Điểm cần nhớ: **trigger đổi, các node sau y nguyên.** Đó là sức mạnh của việc tách trigger khỏi phần xử lý."*
⚠ Múi giờ: vào menu `...` → **Settings** → **Timezone** chọn `Asia/Ho_Chi_Minh` (Buổi 6 sẽ nói kỹ). `[chưa kiểm chứng: lịch có dùng múi giờ này]`.

🖥 **Bước 2 · Publish (4')**
Bấm **Publish** (góc phải; slide gọi là "Activate"). Chờ 2–3 phút, chiếu điện thoại cho lớp thấy tin đến **mỗi phút**.
🗣 *"Mình không bấm gì cả, tin vẫn tự đến. Đây là **workflow chạy thật**."*

🖥 **Bước 3 · Executions (2')**
Chuyển sang tab **Executions** trong workflow: thấy danh sách các lần chạy tự động. 🗣 *"Nhật ký. Mỗi lần chạy có một dòng, bấm vào xem dữ liệu từng node."*

🖥 **Bước 4 · TẮT NGAY (1')**
Bấm lại nút Publish để tắt (có thể tên là **Unpublish**). ⚠ **Nhắc mạnh:** *"Nếu không tắt, nó gửi **mỗi phút** cho đến khi các bạn tắt. Bản dùng thử Cloud chỉ có 1.000 lần chạy; vòng lặp này ăn hết trong 17 tiếng."*

🖥 **Bước 5 · Giới hạn của local (2')** (**bằng chứng thật cho câu hỏi "vì sao dùng Cloud ở Buổi 5"**)
Publish lại, xác nhận tin đến. Rồi nhấn **Ctrl + C** ở cửa sổ PowerShell chạy n8n. Chờ 1–2 phút: **không còn tin nào đến.**
🗣 *"Đây là **giới hạn lớn nhất của bản local**: n8n tắt thì lịch cũng dừng. Muốn chạy 24/7 cần một máy luôn bật: Cloud, hoặc một máy chủ. Đó là lý do Buổi 5 và 6 chúng ta dùng Cloud."*
(Nếu sợ mất thời gian bật lại n8n: **chỉ nói**, hoặc làm sẵn bằng một cửa sổ khác. Nhớ rằng khởi động mất vài phút.)

🖥 **Bước 6 · Export JSON (2')**
Menu `...` → **Export JSON**. 🗣 *"Đây là cách các bạn **nộp bài và sao lưu**. File này **không chứa token**. Mỗi cuối buổi các bạn export một file."*

---

### SLIDE 20 · Tổng kết Buổi 01
⏱ 02:20–02:30 (10 phút)

**Slide nói:** bài tập về nhà: hoàn thành cài đặt n8n môi trường cá nhân và tự cấu hình bot gửi thông báo lời chào hằng ngày. Hỏi đáp (Q&A) và đánh giá.

🖥 **Điểm cần nhớ** (viết hoặc hiện lên, đọc nhanh, 2 phút):

1. **n8n** là nền tảng nối các **ứng dụng** bằng luồng kéo thả. (Dify xây **ứng dụng AI**.)
2. Mọi workflow: **Trigger → Transform → Action**. Dữ liệu là **JSON**, đi theo **item**.
3. **`$json`** là dữ liệu của node **ngay trước**; muốn lấy xa thì gọi tên node.
4. **Credentials** giữ khóa. **Không chụp token, không dán token vào ô thường.**
5. **Local** để học, miễn phí nhưng tắt là dừng. **Cloud** có URL công khai và chạy 24/7. **Self-host chạy thật:** Docker trên máy chủ.

❓ **Kiểm tra nhanh cuối buổi (exit ticket), 3 phút.** Hỏi miệng hoặc gõ vào khung chat:
1. *"Trigger là gì? Nêu một ví dụ."*
2. *"Vì sao đặt token vào Credentials thay vì dán vào node?"*
3. *"Execute step khác Execute workflow thế nào?"*
4. *"Một lý do n8n local không nhận được tin nhắn từ Messenger?"*

🗣 **Bài về nhà:**
1. **Làm lại Lab 01 và Lab 02 một mình**, không nhìn tài liệu, nếu được. Nếu kẹt, ghi lại chỗ kẹt.
2. **Hoàn thiện workflow `01_ThongBao`** với trigger **On a schedule**, mỗi ngày 8:00, múi giờ `Asia/Ho_Chi_Minh`. Thử Publish, **rồi tắt**.
3. **Export JSON** và gửi cho giảng viên.
4. Tạo một **tài khoản Google riêng cho khóa học** (dùng ở Buổi 2 mức đầy đủ).

🗣 *"Chưa học kỹ về lịch. Ai làm được thì làm, không thì chạy tay. Buổi 6 mình sẽ học lịch đàng hoàng."*

**Xem trước Buổi 2:** 🗣 *"Buổi sau, khách điền **form** và n8n tự xử lý: chuẩn hóa tên, số điện thoại, báo cho các bạn. Đó là việc 'nhận và chuẩn hóa dữ liệu', cốt lõi của tự động hóa."*

**Nhắc lần nữa:** *"**Đăng ký n8n Cloud sát Buổi 5**, đừng đăng ký sớm."*

---

## 6. Phụ lục A · Project Lá Nhỏ Store (tài liệu để chiếu và phát cho học viên)

### A.1. Một ngày của Lá Nhỏ Store

Lá Nhỏ Store là một cửa hàng online giả, bán đồ gốm thủ công, trà và quà tặng, nhận đơn qua Fanpage, Website và Zalo. Dưới đây là những việc lặp lại mà nhân viên phải làm tay, và n8n làm thay thế nào.

| Chuyện trong ngày | Trước đây (làm tay) | Với n8n | Buổi |
|---|---|---|---|
| Sáng, nhóm cần nhận thông báo | Nhắn tay từng người | Workflow tự gửi lên Telegram và Discord đúng giờ | **1** |
| Khách điền form đăng ký ưu đãi | Chép từng người vào sổ, gõ lại tên, số điện thoại | Form → n8n chuẩn hóa → báo Telegram "Có khách mới" | **2** |
| Cuối ngày có 50 đơn hàng | Kế toán mở Excel tính ship, hoa hồng khoảng một giờ; tự lọc đơn lớn | n8n tính hết; **đơn lớn báo quản lý, đơn thường báo nhóm sale, đơn lỗi báo kỹ thuật** | **3** |
| Email khiếu nại đổ về | Người đọc từng email, đoán cái nào gấp | n8n làm sạch, AI chấm mức khẩn 1–10; **từ 8 điểm trở lên báo ngay** | **4** |
| Khách nhắn hỏi sản phẩm ngoài giờ | Nhân viên trả lời khi rảnh | Chatbot trả lời ngay | 5 |
| Đăng bài khuyến mãi mỗi sáng; hệ thống lỗi | Có người nhớ đăng; lỗi thì không ai biết | n8n tự đăng đúng giờ; **lỗi thì báo về Telegram** | 6 |

### A.2. Sơ đồ toàn bộ hệ thống

```
                         ┌────────────────────── n8n (máy của bạn / Cloud) ──────────────────────┐
  Bạn bấm / đúng giờ ───►│ [B1] 01_ThongBao    → Telegram + Discord                              │
  Khách điền form    ───►│ [B2] 02_DangKy      → chuẩn hóa tên, SĐT → Telegram "khách mới"       │
  50 đơn hàng        ───►│ [B3] 03_DonHang     → tính ship + hoa hồng → chia 4 nhánh             │
  Email khiếu nại    ───►│ [B4] 04_KhieuNai    → làm sạch → AI chấm điểm → báo khẩn              │
  Tin nhắn khách     ───►│ [B5] 05_Chatbot     → AI trả lời                                      │
  Đúng 9:00 sáng     ───►│ [B6] 06_DangBai     → đăng bài          99_BaoLoi → báo lỗi           │
                         └────────────────────────────────────────────────────────────────────────┘
                                                        │
                                                        ▼
                                      Điện thoại bạn (Telegram) + kênh Discord
```

### A.3. Học viên sẽ thấy gì khi xong từng buổi (ví dụ đầu ra)

| Buổi | Đầu ra mẫu |
|---|---|
| 1 | Telegram nhận: `Xin chào Lá Nhỏ Store! (09:30 24/11/2026)` |
| 2 | Telegram nhận: `Có khách mới: Nguyễn Văn An, 0901234567` |
| 3 | Telegram quản lý: một đơn VIP kèm tiền hoa hồng. Discord nhóm sale: các đơn thường. Telegram kỹ thuật: 2 dòng dữ liệu lỗi (cố ý cài sẵn). **Tổng hoa hồng khớp số neo** |
| 4 | `KHẨN (9/10): KN08, "Shop lừa đảo", dọa trình báo`. Email cảm ơn chỉ được lưu, không báo |
| 5 | Gửi một câu hỏi bằng `curl`, nhận câu trả lời tư vấn từ chatbot |
| 6 | Cố ý gây lỗi, nhận tin `Lỗi workflow 06_DangBai, node ...` trong vài giây |

### A.4. Mỗi buổi dạy một nhóm kỹ năng (project chỉ là phương tiện)

| Buổi | Kỹ năng cốt lõi |
|---|---|
| 1 | Trigger, node, JSON, credential |
| 2 | Chuyển dữ liệu từ nơi này sang nơi khác (data mapping) |
| 3 | Xử lý hàng loạt, rẽ nhánh, viết code nhỏ |
| 4 | Đưa AI vào luồng và kiểm soát nó |
| 5 | Nhận tin theo thời gian thực (webhook) |
| 6 | Chạy ổn định, báo lỗi khi hỏng |

---

## 7. Phụ lục B · Câu hỏi học viên hay hỏi (và trả lời)

| Hỏi | Trả lời |
|---|---|
| "n8n miễn phí không?" | Phần mềm tự cài, dùng nội bộ thì không tốn phí. Cloud trả theo gói (từ 20€/tháng, trả theo năm), có bản dùng thử 14 ngày. Tự cài vẫn tốn máy chủ và công quản trị |
| "Khác Zapier và Make ở đâu?" | Ba điểm: tính phí theo **lần chạy cả workflow** (không theo bước); **tự cài được**; **viết code** JavaScript/Python trong luồng. Zapier dễ nhất cho người mới |
| "Khác Dify ở đâu?" | Dify làm bộ não AI (chatbot, RAG). n8n nối hệ thống và tự động hóa. Khóa này AI chỉ từ Buổi 4 |
| "Có cần biết lập trình không?" | Không cần cho Buổi 1–2. Buổi 3 có code nhỏ, giảng viên cung cấp mẫu |
| "Dữ liệu có an toàn?" | Cloud: dữ liệu nằm ở máy chủ của n8n. Local: nằm trên máy bạn. Dù chọn cách nào, **che dữ liệu nhạy cảm trước khi gửi cho AI** (Buổi 4) |
| "Vì sao không dùng Cloud ngay từ đầu?" | Bản dùng thử chỉ 14 ngày, khóa kéo dài 6 tuần. Local miễn phí và không hết hạn. Buổi 5 cần Cloud vì webhook cần địa chỉ công khai |
| "Vì sao không dùng local cho cả khóa?" | Local không có địa chỉ công khai, nên Facebook hay Telegram không gọi vào được. Local cũng tắt là lịch dừng |
| "Tắt máy thì workflow chạy tiếp không?" | **Không** với local. Muốn chạy 24/7 cần máy luôn bật: Cloud hoặc máy chủ |
| "Tôi mất workflow thì sao?" | Dữ liệu ở thư mục `.n8n` trong thư mục người dùng. **Export JSON** mỗi buổi; sao lưu thư mục `.n8n` |
| "Có dùng ChatGPT/Gemini trong n8n không?" | Có, từ Buổi 4. Cần khóa API của hãng đó |
| "Tôi có thể bán dịch vụ n8n cho khách không?" | Đọc kỹ giấy phép (Sustainable Use License) trên trang GitHub của n8n; bán lại n8n như một sản phẩm có hạn chế |

## 8. Phụ lục C · Cứu nhanh khi lớp gặp sự cố

| Sự cố | Cách xử lý |
|---|---|
| Học viên chưa cài được n8n local | Xem chung màn hình với bạn bên cạnh, hoặc giảng viên chiếu; hỗ trợ cài sau giờ. Phương án cuối: cho dùng Cloud dùng thử **chỉ riêng người đó** |
| `ERR_CONNECTION_REFUSED` | n8n chưa khởi động xong; chờ dòng "Editor is now accessible"; đừng Ctrl + C |
| Telegram báo `chat not found` | Đã nhắn bot chưa? Chat ID đúng chưa? |
| Biểu thức in nguyên chuỗi | Bấm **Expression** |
| Lỗi "include option is not known" | Kéo nhầm ô; rê chuột lên ô đó, bấm **Fixed** |
| Tin Discord rỗng | Dùng `$json` sau node Telegram; nối từ Edit Fields hoặc gọi tên node |
| Giờ trong tin bị cũ | Dùng Execute **workflow**, không phải Execute step |
| Lỡ lộ token | Telegram: `/revoke` với BotFather. Discord: xóa webhook, tạo lại |
| Trễ giờ | Cắt Discord; rút phần demo lịch xuống 8 phút (xem mục 4) |

## 9. Phụ lục D · Thuật ngữ Buổi 1

| Thuật ngữ | Nghĩa ngắn |
|---|---|
| Workflow | Một luồng hoàn chỉnh gồm nhiều node |
| Node | Một khối làm một việc |
| Trigger | Node đầu tiên, quyết định khi nào luồng chạy |
| Execution | Một lần chạy của workflow, có lưu dữ liệu từng node |
| Item | Một "dòng" dữ liệu |
| JSON | Cách ghi dữ liệu dạng "tên: giá trị" |
| Expression | Đoạn `{{ ... }}` lấy dữ liệu động |
| `$json` | Dữ liệu của node ngay trước |
| Credential | Kho khóa (token, mật khẩu) dùng chung |
| API | "Cửa giao dịch" của một phần mềm dành cho máy móc |
| Webhook | Địa chỉ để hệ thống khác gọi vào n8n |
| Publish | Bật workflow chạy thật (slide gọi là Activate) |
| Self-host | Tự chạy n8n trên máy của mình |
| Fair-code | Giấy phép: xem được mã nguồn, dùng nội bộ miễn phí, hạn chế bán lại |

## 10. Những điều chưa kiểm chứng (cần xác nhận trước khi dạy)

| Điều | Cách xác nhận |
|---|---|
| Các màn hình đăng ký n8n Cloud và vị trí hiển thị số ngày dùng thử | Tự đăng ký tài khoản dùng thử và chụp màn hình |
| Lịch có dùng múi giờ đặt ở Settings của workflow | Thử với giờ cụ thể |
| Tên tùy chọn tắt chữ ký "sent automatically with n8n" của Telegram | Xem mục Options của node |
| Các mục trong Settings của bản local | Mở Settings xem |
| Tên node Discord: "Send a Message" | Xem khi làm Lab 02 |
| Khóa mã hóa credential nằm ở file `config` | Kiến thức chung, xác nhận trong tài liệu n8n |
| Cách Zapier và Make gọi đơn vị tính phí hiện nay | Mở trang giá của họ ngay trước khi giảng |
| Toàn bộ mốc thời gian | Chạy thử bấm giờ |
| Quy trình cài đặt trên máy học viên sạch (`npm install -g n8n@2.48.7`, `n8n start`) | Làm đúng theo PDF trên một máy mới |
