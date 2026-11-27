# n8n · Buổi 1 · Kịch bản giảng slide-by-slide

> **Học Viện Đào Tạo Công Nghệ MCI Việt Nam**  
> **Giảng viên:** Văn Đức Ngọ  
> **Thời lượng:** 150 phút, gồm giải lao 10 phút  
> **Hình thức:** giảng slide kết hợp thực hành  
> **Slide:** `n8n - Buổi 1.pdf` · 20 slide  
> **Project:** Lá Nhỏ Store — cửa hàng online giả  
> **Phiên bản tham chiếu:** n8n local 2.48.7  

## Cách sử dụng tài liệu

- **Mỗi slide là một đơn vị giảng.** Giảng viên không chuyển sang slide tiếp theo cho đến khi hoàn thành phần thực hành hoặc điểm kiểm tra của slide hiện tại.
- Tất cả nội dung trong khung **LỜI THOẠI** có thể dùng gần như nguyên văn.
- Tất cả nội dung trong khung **HÀNH ĐỘNG** là thao tác giảng viên thực hiện.
- Tất cả nội dung trong khung **CHECK** là điều học viên phải tự làm và báo đã hoàn thành.
- Tất cả số liệu phiên bản, tên nút và giới hạn dịch vụ phải kiểm tra lại trên màn hình thực tế trước buổi dạy.

---

# Mục tiêu của buổi học

Sau buổi 1, học viên có thể:

1. Giải thích n8n bằng lời của mình.
2. Phân biệt n8n với Dify, Make và Zapier.
3. Chọn được Cloud hoặc self-host trong tình huống phù hợp.
4. Mở n8n, nhận biết Canvas, node, credential và lịch sử chạy.
5. Xây workflow `01_ThongBao`.
6. Gửi tin sang Telegram và Discord.
7. Hiểu Trigger → Transform → Action, item, JSON và biểu thức.

---

# SLIDE 1 · Trang bìa

**Thời gian:** 00:00–00:03  
**Tiêu đề:** Nhập môn n8n: Mở khóa tự động hóa mã nguồn mở

## Mục tiêu

Tạo không khí, đặt quy tắc lớp và cho học viên thấy kết quả thực tế ngay trong vài phút đầu.

## Lời thoại

> Chào các bạn. Mình là Văn Đức Ngọ. Chào mừng các bạn đến với khóa học n8n Mastery.
>
> Khóa này có 6 buổi, mỗi buổi khoảng 2 tiếng rưỡi. Một điểm mình muốn nói ngay: buổi học này làm nhiều hơn nghe. Khi mình nói lý thuyết, thường là để giải quyết vấn đề đang xuất hiện trên màn hình. Còn lại, chúng ta mở n8n, bấm nút, tạo node, chạy workflow và sửa lỗi cùng nhau.
>
> Có ba quy ước. Một là hỏi ngay khi chưa rõ, đừng chờ đến cuối buổi. Hai là chúng ta làm cùng nhịp: giảng viên làm một bước, các bạn làm theo, báo hoàn thành, rồi chúng ta sang bước tiếp theo. Nếu không làm kịp, gõ chữ **KẸT** vào khung chat. Ba là tuyệt đối không chụp hay chia sẻ màn hình đang chứa token, password hoặc webhook URL. Đây không phải quy tắc hình thức. Đây là quy tắc bảo mật bắt buộc.

## Hành động trên máy giảng viên

1. Mở n8n.
2. Mở workflow `01_ThongBao` đã chạy thử.
3. Mở Telegram và Discord ở hai cửa sổ cạnh nhau.
4. Bấm **Execute workflow**.
5. Chờ và chỉ cho học viên thấy tin xuất hiện ở Telegram và Discord.

## Lời thoại khi demo

> Các bạn vừa nhìn thấy điều gì? Mình chỉ bấm một nút. n8n nhận dữ liệu, xử lý dữ liệu và gửi tin tới Telegram và Discord.
>
> Tin này không do Telegram tự tạo. Nó không do Discord tự tạo. n8n là phần trung gian nối hai ứng dụng lại.
>
> Mục tiêu cuối buổi hôm nay là mỗi người trong lớp cũng tạo được một workflow tương tự. Các bạn sẽ tự lấy bot, lưu credential, chọn điểm gửi tin và chạy luồng.
>
> Trước khi thực hành, chúng ta cần hiểu ba câu: n8n là gì, nó giải quyết vấn đề nào và nó khác các công cụ đã biết như Dify, Zapier hay Make ở điểm nào.

## Lưu ý

Slide ghi “mã nguồn mở”. Giảng viên không nói n8n là mã nguồn mở theo nghĩa OSI. n8n sử dụng mô hình fair-code. Phần slide 5 và 6 sẽ giải thích chính xác.

---

# SLIDE 2 · Mục tiêu đào tạo và project xuyên suốt

**Thời gian:** 00:03–00:12  
**Tiêu đề:** 4 kết quả đạt được sau Buổi 1

## Mục tiêu

Học viên biết mục tiêu buổi học và hình dung lộ trình cả khóa thông qua project Lá Nhỏ Store.

## Hành động

Chiếu slide, đọc 4 kết quả:

| Kết quả | Ý nghĩa thực tế |
|---|---|
| Hiểu bản chất n8n | Biết n8n là nền tảng workflow, không phải chatbot |
| Làm chủ cài đặt | Biết Cloud và self-host, biết cách chọn |
| Quản trị workspace | Nhận diện giao diện, credential và lịch sử chạy |
| Xây workflow đầu tiên | Chạy được Telegram và Discord |

## Lời thoại

> Chúng ta nói gọn mục tiêu buổi hôm nay thành một câu: sau buổi 1, các bạn hiểu n8n là nền tảng nối ứng dụng bằng luồng, biết n8n chạy ở đâu, và tự làm được một workflow gửi thông báo.

## Lời thoại giới thiệu project

> Project xuyên suốt cả khóa là Lá Nhỏ Store. Đây là cửa hàng online giả, bán gốm, trà và quà tặng. Cửa hàng này nhận đơn qua website, Fanpage và Zalo. Nhân viên cửa hàng đang làm nhiều công việc lặp lại bằng tay.
>
> Mỗi buổi, chúng ta sẽ dùng n8n để thay một công đoạn trong hoạt động của cửa hàng.

Chiếu sơ đồ:

```text
NHẬN DỮ LIỆU / TRIGGER
        │
        ▼
TÍNH TOÁN / LỌC / CHUẨN HÓA
        │
        ▼
GỬI / LƯU / BÁO LỖI
```

> Đây là xương sống của n8n. Một luồng nhận thông tin, xử lý thông tin rồi đưa kết quả đến một hệ thống khác.

## Lộ trình 6 buổi

| Buổi | Việc của Lá Nhỏ Store | Kết quả n8n |
|---|---|---|
| 1 | Gửi thông báo cho nhóm | Trigger → Telegram + Discord |
| 2 | Khách điền form nhận ưu đãi | Chuẩn hóa tên, số điện thoại và lưu dữ liệu |
| 3 | Cuối ngày có 50 đơn hàng | Tính ship, hoa hồng, rẽ đơn VIP và đơn lỗi |
| 4 | Email khiếu nại đổ về | AI làm sạch và chấm mức khẩn |
| 5 | Khách nhắn hỏi sản phẩm | Webhook nhận tin và chatbot trả lời |
| 6 | Đăng bài khuyến mãi mỗi sáng | Chạy theo lịch, retry và báo lỗi |

## Giải thích project theo từng điểm

> Buổi 1 chỉ gửi thông báo. Điều đó có vẻ đơn giản, nhưng mục tiêu không phải là tin nhắn. Mục tiêu là học cách xây luồng dữ liệu.
>
> Buổi 2 sẽ dùng form thay cho nút bấm. Khi khách điền form, n8n nhận dữ liệu và chuẩn hóa dữ liệu.
>
> Buổi 3 sẽ xử lý 50 đơn hàng. Học viên không viết vòng lặp bằng tay. n8n nhận danh sách item và chạy từng dòng dữ liệu.
>
> Buổi 4 đưa AI vào luồng. n8n làm sạch email, gửi cho mô hình phân tích, nhận kết quả và quyết định có báo khẩn hay không.
>
> Buổi 5 nhận tin thời gian thực bằng webhook, gọi chatbot và trả lời khách. Nếu học viên đã học Dify, buổi này chính là lần chúng ta ghép Dify với n8n.
>
> Buổi 6 chạy theo lịch và xử lý lỗi. Đây là giai đoạn biến workflow thành một quy trình có thể vận hành thật.

## Liên hệ với khóa Dify

> Trong khóa Dify, chúng ta xây bộ não: có Persona, có kho tri thức RAG, có công cụ, có quy trình suy luận và có bộ nhớ hội thoại.
>
> Trong khóa n8n, chúng ta xây phần còn lại: đường ống, cửa ngõ và tay chân. n8n nhận tin, đưa dữ liệu vào bộ não AI, nhận câu trả lời và gửi câu trả lời về đúng kênh.

## Câu hỏi tương tác

> Ai từng dùng Zapier, Make hoặc viết macro trong Excel thì giơ tay.

Đếm tay để điều chỉnh tốc độ. Không dùng số liệu này để loại bỏ người mới.

## Lời thoại chốt

> Cả khóa không yêu cầu mỗi người phải biết lập trình ngay từ đầu. Buổi 1 đến Buổi 2 chủ yếu là dữ liệu, node và mapping. Buổi 3 mới bắt đầu có code nhỏ. Buổi 4 mới đưa AI vào.

---

# SLIDE 3 · Phần 01 — Tổng quan

**Thời gian:** 00:12–00:12:30  
**Tiêu đề:** Tổng quan và lợi thế tự động hóa mã nguồn mở

## Lời thoại

> Phần đầu này sẽ trả lời ba câu. n8n là gì? Vì sao doanh nghiệp cần tự động hóa? Và n8n khác Zapier, Make, Dify ở điểm nào?
>
> Mình sẽ nói ngắn rồi mở màn hình làm ngay. Mục tiêu không phải thuộc lý thuyết. Mục tiêu là các bạn nhìn thấy workflow chạy được.

---

# SLIDE 4 · Bối cảnh nền tảng

**Thời gian:** 00:12:30–00:16  
**Tiêu đề:** Thách thức của nền tảng đóng và giải pháp n8n

## Hành động

Chiếu hai cột:

- Bên trái: nền tảng SaaS đóng.
- Bên phải: n8n fair-code, self-host, code linh hoạt.

## Lời thoại khái niệm tự động hóa

> Tự động hóa là để máy làm những công việc lặp lại theo một quy tắc đã biết.
>
> Ví dụ, mỗi khi có khách điền form, nhân viên mở Excel, tìm dòng trống, chép họ tên, chép số điện thoại, mở Gmail, gõ thư xác nhận và gửi đi. Quy trình đó có năm hoặc sáu bước.
>
> n8n có thể thay nhân viên thực hiện các bước đó. Người đứng ngoài chỉ cần làm một việc: điền form.

## Giải thích API bằng ví dụ đời thường

> Mỗi ứng dụng có một cửa giao tiếp dành cho máy tính. Cửa đó gọi là API.
>
> Tại một nhà hàng, bồi bàn là người nhận yêu cầu của khách và chuyển vào bếp. Khách không chạy thẳng vào bếp. API cũng giống bồi bàn. n8n gửi yêu cầu tới API của Telegram, Google hoặc Discord, rồi nhận kết quả trở lại.
>
> Trong n8n, node là khối đã được dựng sẵn để nói chuyện với một ứng dụng. Ví dụ node Telegram đã biết cách gọi API Telegram. Chúng ta không cần viết toàn bộ lệnh gọi API. Chúng ta chỉ cấu hình credential, đích gửi và nội dung.

## Giải thích 4 khái niệm

> Workflow là toàn bộ luồng.
>
> Node là một khối làm một việc.
>
> Trigger là node đầu tiên, quyết định khi nào workflow chạy.
>
> Execution là một lần workflow thực sự chạy. n8n lưu dữ liệu của lần chạy đó để chúng ta xem lại.

## Giải thích dây chuyền

> Các bạn có thể hình dung n8n như một dây chuyền nhà máy. Nguyên liệu là dữ liệu. Cổng đầu dây chuyền là Trigger. Các máy ở giữa là node. Máy thứ nhất làm sạch dữ liệu. Máy thứ hai tính toán. Máy thứ ba lọc ra đơn VIP. Cuối dây chuyền là hành động gửi tin hoặc ghi dữ liệu.
>
> n8n không đứng thay nhân viên trong các node. n8n chỉ là người dựng và vận hành dây chuyền.

## Giải thích ba thách thức

> Nền tảng SaaS đóng thường trả tiền theo số lần thao tác. Khi quy trình dài và dữ liệu lớn, chi phí tăng.
>
> Dữ liệu đi qua máy chủ của nhà cung cấp. Với doanh nghiệp có dữ liệu nhạy cảm, điều này cần được xem xét theo chính sách bảo mật.
>
> Nhiều nền tảng đóng hỗ trợ code ở mức hạn chế. n8n cho phép dùng JavaScript và Python trong node Code, đồng thời cho phép tự lưu trữ.

## Lưu ý chính xác

> Khi thấy chữ “không giới hạn” trên slide, các bạn phải hiểu đó là bản tự lưu trữ. Nó không có nghĩa phần mềm tự cài không tốn chi phí máy chủ và công quản trị.

---

# SLIDE 5 · Phân tích đối chiếu

**Thời gian:** 00:16–00:20  
**Tiêu đề:** So sánh n8n với Zapier và Make

## Hành động

Hiện bảng so sánh. Đọc hàng cách tính phí trước, sau đó đọc tự cài, code và dữ liệu.

| Tiêu chí | n8n | Zapier | Make |
|---|---|---|---|
| Mô hình | Fair-code, tự cài | SaaS đóng | SaaS đóng |
| Tự cài | Có | Không | Không |
| Cách tính Cloud | Theo execution | Theo task | Theo operation |
| Code | JavaScript, Python | Hạn chế | Hạn chế |
| Dữ liệu | Tự chọn nơi lưu | Máy chủ hãng | Máy chủ hãng |
| AI | AI Agent, mô hình nhiều hãng | Có, mức cơ bản | Có |
| Người mới | Trung bình | Dễ nhất | Dễ |

## Lời thoại

> Ba công cụ này đều làm workflow. Điểm khác quan trọng nhất là cách tính phí, khả năng tự cài và độ linh hoạt.
>
> Một workflow xử lý 50 đơn hàng. Mỗi đơn đi qua 10 bước. Nền tảng tính theo task hoặc operation có thể tính hàng trăm đơn vị. n8n Cloud tính theo số lần chạy cả workflow. Các bước bên trong không làm cho một execution biến thành 10 execution.
>
> Zapier dễ nhất để bắt đầu. Nhiều người không muốn nhìn code. Họ cần ghép Trigger, chọn ứng dụng và chạy trong vài phút. Zapier phù hợp cho những quy trình ngắn.
>
> Make trực quan hơn khi cần nhiều module và rẽ nhánh. Make vẫn là SaaS. Nó không cho chúng ta chạy phần mềm Make trực tiếp trên máy chủ riêng của mình.
>
> n8n nặng hơn để học ban đầu, nhưng nó cho phép tự lưu trữ, tự quản dữ liệu, dùng code, xử lý danh sách item và ghép nhiều workflow phức tạp.

## Giải thích fair-code

> n8n không phải mã nguồn mở theo định nghĩa OSI. n8n công khai mã nguồn theo mô hình fair-code.
>
> Khi dùng n8n tự cài cho công việc nội bộ, phần mềm không tính phí giấy phép Community. Nhưng nếu một công ty đóng gói n8n thành sản phẩm để bán lại, phải đọc kỹ giấy phép Sustainable Use License.

## Câu hỏi

> Một công ty có 300 đơn hàng mỗi ngày và mỗi đơn đi qua 8 bước. Nếu nền tảng tính theo task, ta phải trả cho bao nhiêu nhiệm vụ? Nếu nền tảng tính theo execution, 300 đơn có thể nằm trong một lần chạy, không trừ 300 × 8.
>
> Câu hỏi chỉ cần trả lời: công ty có workflow dài, khối lượng lớn thì mô hình nào có khả năng rẻ hơn? Trả lời là n8n Cloud nếu phạm vi phù hợp.

## Lời thoại kết thúc slide

> Không có công cụ nào luôn tốt nhất. Nếu quy trình chỉ có hai hoặc ba bước và đội ngũ không biết lập trình, Zapier có thể là đáp án nhanh nhất. Nếu cần nhìn trực quan nhiều module, Make là một lựa chọn tốt. Nếu cần tự lưu trữ, code và kiểm soát quy trình, n8n là lựa chọn mạnh.

---

# SLIDE 6 · Chi phí self-host

**Thời gian:** 00:20–00:23  
**Tiêu đề:** 0 đồng phí thực thi khi triển khai trên máy chủ riêng

## Lời thoại bắt buộc hiệu chỉnh

> Con số 0 đồng trong tiêu đề chỉ nói phần mềm Community không tính phí thực thi. Nó không nghĩa là việc tự cài là hoàn toàn miễn phí.
>
> Tự cài vẫn có chi phí máy chủ, điện, Internet, cập nhật, sao lưu, giám sát, bảo mật và người quản trị. Nếu mất dữ liệu hoặc không cập nhật bản vá, chi phí có thể lớn hơn tiền thuê n8n Cloud.

## Hành động

Giới thiệu bảng chi phí ngắn:

| Cách dùng | Phí phần mềm | Cần lo |
|---|---|---|
| n8n Cloud dùng thử | Miễn phí trong thời gian dùng thử | Giới hạn lần chạy |
| n8n Cloud Starter | Trả theo gói | Chọn gói phù hợp nhu cầu |
| n8n Community self-host | Miễn phí phần mềm | Máy chủ, bảo mật, sao lưu |

## Lời thoại

> Buổi học của chúng ta dùng local để thử nghiệm. Khi cần nhận webhook hoặc chạy nhiều, chúng ta dùng Cloud.
>
> Lộ trình lớp sẽ là local từ Buổi 1 đến Buổi 4, rồi chuyển sang Cloud từ Buổi 5.

## Cảnh báo

> Không đặt một Schedule chạy mỗi phút mà quên tắt trong tài khoản Cloud. Lịch chạy tiêu thụ execution. Trong tài khoản dùng thử, nó có thể chạy hết hạn mức trước khi chúng ta nhận ra.

---

# SLIDE 7 · 4 trụ cột n8n

**Thời gian:** 00:23–00:25  
**Tiêu đề:** 4 trụ cột khiến n8n khác biệt

## Hành động

Đọc từng trụ cột và gắn vào Lá Nhỏ Store.

| Trụ cột | Ý nghĩa | Áp dụng trong khóa |
|---|---|---|
| Bảo mật nội bộ | Tự lưu trữ dữ liệu | Buổi 1 chạy local |
| Code linh hoạt | JavaScript, Python | Buổi 3 tính ship và hoa hồng |
| Hàng trăm tích hợp | Kết nối ứng dụng | Telegram, Discord, Sheets, Gmail |
| AI Agent | AI và công cụ trong workflow | Buổi 4 và 5 |

## Lời thoại

> Trụ cột đầu là bảo mật nội bộ. Khi chạy self-host, dữ liệu không nhất thiết đi qua máy chủ n8n. Doanh nghiệp có thể đặt dữ liệu trong mạng riêng.
>
> Trụ cột thứ hai là code. n8n không ép học viên viết code từ Buổi 1. Khi dữ liệu phức tạp, node Code cho phép dùng JavaScript hoặc Python.
>
> Trụ cột thứ ba là tích hợp. n8n có hàng trăm ứng dụng đã dựng sẵn. Buổi 1 dùng Telegram và Discord. Buổi 2 dùng Google Sheets và Airtable. Buổi 4 gọi mô hình AI.
>
> Trụ cột thứ tư là AI. n8n có node AI Agent, memory và tool. Tuy nhiên, AI Agent mạnh hay yếu còn phụ thuộc prompt, dữ liệu và quy tắc kiểm soát.

## Liên hệ Dify

> Dify mạnh trong xây ứng dụng AI, truy xuất tri thức và quản lý cuộc hội thoại. n8n mạnh trong kết nối hệ thống, xử lý dữ liệu và tự động vận hành.
>
> Trong khóa này, Dify là bộ não. n8n là đường ống. Hai công cụ kết hợp được với nhau.

---

# SLIDE 8 · Cài đặt và triển khai

**Thời gian:** 00:25–00:25:30  
**Tiêu đề:** Cài đặt và triển khai môi trường n8n

## Lời thoại

> Có hai cách dùng n8n. Một là n8n Cloud, n8n chạy trên máy chủ của nhà cung cấp. Hai là self-host, chúng ta tự cài n8n trên máy hoặc VPS.
>
> Phần này không bắt học viên quyết định vĩnh viễn. Chúng ta sẽ thử self-host để hiểu bản chất, sau đó dùng Cloud khi cần URL công khai.

---

# SLIDE 9 · Cloud hay self-host

**Thời gian:** 00:25:30–00:30:30  
**Tiêu đề:** Lựa chọn bản Cloud hay self-host

## Hành động

Hiện bảng:

| Nội dung | Cloud | Self-host |
|---|---|---|
| Bắt đầu | Đăng ký | Cài đặt |
| Máy chủ | Hãng quản lý | Tự quản lý |
| Webhook ngoài | Có URL công khai | Cần tunnel hoặc VPS |
| Chạy 24/7 | Có | Chỉ khi máy chủ bật |
| Chi phí | Theo gói | Máy chủ và công quản trị |
| Dữ liệu | Máy chủ hãng | Máy hoặc VPS tự chọn |

## Lời thoại

> n8n Cloud giống thuê nhà có người quản lý. Chúng ta chuyển đồ vào ngay, không lo cập nhật máy chủ. Khi dùng hết hoặc cần tính năng, trả tiền theo gói.
>
> Self-host giống xây nhà. Công việc cài đặt, sao lưu, bảo mật, cập nhật đều do chúng ta quản. Đổi lại, ta tự chọn nơi dữ liệu lưu và có thể không tốn phí phần mềm.

## Giải thích vì sao Buổi 1 dùng local

> Buổi 1 đến Buổi 4 chủ yếu xử lý dữ liệu và gửi tin. n8n local đã đủ.
>
> Local không nhận webhook từ bên ngoài. Máy của chúng ta nằm sau modem hoặc firewall. Telegram, Discord hoặc Facebook không thể tự gọi vào `localhost`.
>
> Buổi 5 cần nhận tin đến. Lúc đó cần URL công khai. Chúng ta dùng n8n Cloud hoặc VPS.

## Câu hỏi

> Công ty bạn xử lý dữ liệu khách hàng nhạy cảm. Bạn sẽ chọn Cloud hay self-host?

Gợi ý đáp:

> Không thể trả lời chỉ dựa trên cơn mưa hay nắng. Cần xem chính sách bảo mật, mức độ dữ liệu nhạy cảm, khả năng kỹ thuật và chi phí. Dữ liệu nhạy cảm chưa chắc bắt buộc dùng local, nhưng local cho doanh nghiệp thêm quyền kiểm soát.

---

# SLIDE 10 · Cài n8n local

**Thời gian:** 00:30:30–00:35:30  
**Tiêu đề:** 3 bước cài n8n local siêu tốc

## Lời thoại

> Slide ghi `npx n8n`. Trong lớp này, chúng ta ghim phiên bản n8n và Node.js để tất cả máy hoạt động gần giống nhau.

## Giải thích từng thành phần

| Thành phần | Công dụng |
|---|---|
| Node.js | Môi trường chạy JavaScript để n8n hoạt động |
| fnm | Quản lý nhiều phiên bản Node.js |
| n8n | Chương trình workflow |
| n8n start | Khởi động máy chủ n8n |
| localhost:5678 | Trang giao diện n8n trên máy hiện tại |

## Lời thoại

> Node.js giống môi trường chạy Java cho ứng dụng Java. n8n chạy trên nền Node.js.
>
> fnm là công cụ quản lý nhiều phiên bản Node. Mình ghim Node 24 vì phiên bản này tương thích với n8n đang dùng trong khóa.
>
> Lệnh `n8n start` khởi động một máy chủ nhỏ. Giao diện n8n không phải icon desktop. Giao diện là trang web mở tại `localhost:5678`.
>
> `localhost` nghĩa là chính máy của chúng ta. `5678` là cổng mà n8n phục vụ trang web.

## Hành động kiểm tra lớp

1. Yêu cầu học viên mở Chrome.
2. Truy cập `localhost:5678`.
3. Đếm số người đã vào được.
4. Ghi ai chưa có nền tảng.

## Lời thoại

> Ai đã thấy giao diện n8n thì gõ XONG. Ai chưa thấy hãy gõ KẸT kèm dòng lỗi.

## Demo bằng chứng

1. Mở cửa sổ PowerShell đang chạy n8n.
2. Mở trang `localhost:5678` cạnh cửa sổ.
3. Nhấn Ctrl+C trong PowerShell.
4. Tải lại trang Chrome.
5. Chỉ trang báo không kết nối.
6. Giải thích local dừng.

## Lời thoại

> Các bạn thấy cửa sổ PowerShell và trình duyệt. PowerShell không chỉ là cửa sổ lệnh. Nó đang chạy máy chủ n8n.
>
> Khi mình nhấn Ctrl+C, máy chủ dừng. Trình duyệt không kết nối được. Đây là khác biệt quan trọng giữa local và Cloud.

## CHECK

- Chrome mở được `localhost:5678`.
- Có giao diện tạo tài khoản owner.
- Học viên không phải bấm lại tài khoản Cloud.

---

# SLIDE 11 · Đăng ký n8n Cloud

**Thời gian:** 00:35:30–00:38  
**Tiêu đề:** Thiết lập tài khoản n8n Cloud

## Lời thoại

> Slide này hướng dẫn đăng ký n8n Cloud. Trong buổi 1, chúng ta không bắt các bạn đăng ký ngay nếu chưa cần.
>
> Khóa học kéo dài 6 buổi. Tài khoản dùng thử có thời hạn và giới hạn execution. Vì vậy, đăng ký sát Buổi 5 sẽ hợp lý hơn.

## Hành động demo

1. Mở trang n8n Cloud.
2. Chọn tạo tài khoản.
3. Chọn tên instance.
4. Hình thành địa chỉ `ten-cua-ban.app.n8n.cloud`.
5. Mở Overview.

## Lời thoại

> Instance giống một căn phòng n8n riêng. Tên instance tạo ra một URL công khai để nhận tin hoặc mở webhook.
>
> Hãy ghi lại URL instance. Khi Buổi 5 làm webhook, chúng ta cần địa chỉ này.

## Lưu ý chưa xác nhận

> Không cam kết vị trí hiển thị số ngày còn lại hoặc số execution còn lại. Giao diện thay đổi theo gói và theo thời gian.

---

# SLIDE 12 · Giao diện workspace

**Thời gian:** 00:38–00:38:30  
**Tiêu đề:** Giao diện Workspace và quản trị hệ thống

## Lời thoại

> Từ lúc này, chúng ta bắt đầu thực hành. Mỗi bạn mở n8n của mình.
>
> Không cần nhớ toàn bộ giao diện trong một lần. Chúng ta chỉ đi qua ba khu vực sẽ dùng suốt khóa: nơi quản lý workflow, nơi làm workflow và nơi xem lịch sử.

---

# SLIDE 13 · 3 vùng không gian làm việc

**Thời gian:** 00:38:30–00:46:30  
**Tiêu đề:** Trải nghiệm giao diện n8n

## Hành động

Học viên tìm lần lượt:

1. Overview.
2. Build a workflow.
3. Templates.
4. Credentials.
5. Settings.
6. Canvas.
7. Tab Editor.
8. Tab Executions.
9. Nút Publish.
10. Menu ba chấm.

## Lời thoại tour

> Mục Overview hiển thị danh sách workflow.
>
> Mục Credentials chứa credential. Đây là tủ khóa.
>
> Mục Settings chứa cấu hình workspace. Mỗi phiên bản giao diện có thể gọi tên khác.
>
> Canvas là vùng chấm chấm nơi chúng ta thêm và nối node.
>
> Tab Editor là nơi xây workflow.
>
> Tab Executions là lịch sử các lần workflow chạy. Trong bản local đã xem, Executions là tab trong workflow, không phải mục trong thanh trái như tài liệu slide cũ.
>
> Nút Publish làm workflow chạy thật theo Trigger. Trong tài liệu cũ nút này gọi là Activate.

## Lời thoại khi khác slide

> Nếu slide ghi Workflows còn màn hình ghi Overview, ta tin màn hình. n8n thay tên giao diện giữa các bản cập nhật. Chúng ta dạy theo khái niệm, không dạy thuộc tên nút.

## Hành động tạo workflow

1. Bấm **Build a workflow**.
2. Bấm tên My workflow.
3. Ghi tên `01_ThongBao`.
4. Nhấn Enter.

## Lời thoại

> Đặt tên workflow ngay trong bước đầu. Trong khóa 6 buổi, nếu bạn để tên mặc định là My workflow, buổi sau không biết workflow nào làm đơn hàng, workflow nào làm chatbot.
>
> Quy tắc đặt tên là số buổi cộng tên việc: `01_ThongBao`, `02_DangKy`, `03_DonHang`.

## CHECK

Tất cả học viên có Canvas trống và workflow tên `01_ThongBao`.

---

# SLIDE 14 · Phân quyền người dùng

**Thời gian:** 00:46:30–00:49:30  
**Tiêu đề:** Cơ chế phân quyền người dùng

## Lời thoại

> Trong doanh nghiệp, Owner quản trị toàn bộ workspace. Admin quản lý người dùng và cấu hình. Member làm workflow trong phạm vi được cấp.
>
> Trong bản học local hoặc Community, chúng ta thường chỉ có một người. Vì vậy không nhất thiết thấy đầy đủ phân quyền trên giao diện.
>
> Khi xây một workflow dùng cho công ty, credential không nên để một nhân viên biết toàn bộ token. Quyền truy cập cần tách rời theo vai trò.

## Hành động tùy chọn

Mở Settings và chỉ ra các mục có thật trong phiên bản đang dạy. Không thao tác thay đổi.

## Lưu ý

Không cam kết Owner, Admin và Member có đầy đủ trên gói Community. Chỉ giải thích để học viên hiểu mô hình vận hành.

---

# SLIDE 15 · Credentials

**Thời gian:** 00:49:30–00:55  
**Tiêu đề:** Quản trị credential và API key

## Lời thoại

> Credential là tủ khóa.
>
> Mỗi workflow cần được phép truy cập Telegram, Discord, Google hoặc mô hình AI. Nhưng workflow không nên chứa trực tiếp token trong ô text. Nếu token nằm trực tiếp trong node và workflow được chia sẻ, người nhận có thể xem được token.
>
> Credential giữ token ở một nơi. Workflow chỉ ghi rằng node này sử dụng credential nào.

## Ba lợi ích

> Thứ nhất, tạo credential một lần, dùng ở nhiều workflow.
>
> Thứ hai, khi token bị lộ, đổi token ở credential, không cần sửa hàng chục node.
>
> Thứ ba, khi export workflow thành JSON, file không chứa giá trị bí mật. Người nhận chỉ thấy tên credential.

## Quy tắc ghi bảng

1. Không dán token vào ô text thường.
2. Không chụp màn hình có credential.
3. Không đưa URL webhook ra chat công khai.
4. Lỡ lộ khóa thì revoke hoặc xóa credential ngay.

## Lời thoại liên hệ Dify

> Trong khóa Dify, biến môi trường Secret có vai trò tương tự. Nó giữ khóa API khỏi prompt hoặc nội dung workflow.

---

# GIẢI LAO

**Thời gian:** 00:55–01:05

Trong thời gian nghỉ:

1. Kiểm tra học viên đã mở `01_ThongBao`.
2. Hỗ trợ người chưa cài được.
3. Mở Telegram và Discord để chuẩn bị Lab 02.

---

# SLIDE 16 · Cấu trúc cốt lõi

**Thời gian:** 01:05–01:06  
**Tiêu đề:** Cấu trúc cốt lõi của một workflow

## Lời thoại

> Giờ chúng ta làm workflow đầu tiên. Trước đó mình vẽ một hình. Học viên phải nhớ hình này suốt khóa.

## Hành động

Vẽ:

```text
[Trigger]  →  [Transform]  →  [Action]
  Khi nào       Xử lý dữ liệu     Gửi / lưu
  chạy?
```

---

# SLIDE 17 · 3 mắt xích

**Thời gian:** 01:06–01:12  
**Tiêu đề:** Giải phẫu luồng dữ liệu

## Lời thoại

> Trigger quyết định khi nào workflow chạy.
>
> Transform là node ở giữa xử lý dữ liệu: lọc, chuẩn hóa, tính toán, ghép hoặc gọi AI.
>
> Action thực hiện đầu ra: gửi Telegram, ghi Google Sheets, gửi email hoặc đăng bài.
>
> Không phải workflow nào cũng có Transform. Workflow đơn giản có thể chỉ có Trigger và Action. Nhưng workflow phức tạp luôn có node xử lý ở giữa.

## Giải thích item

> Dữ liệu trong n8n giống một danh sách dòng trong Excel.
>
> Mỗi dòng gọi là một item. Một item có thể là một khách hàng, một đơn hàng hoặc một email.
>
> Khi node nhận 10 item, node thường chạy 10 lần. Học viên không cần viết vòng lặp cho trường hợp này.

## Ví dụ JSON

```json
{
  "ten": "Lan",
  "san_pham": "Bình gốm",
  "gia": 250000
}
```

> Đây là một item JSON. Tên trái là tên trường. Giá trị bên phải là dữ liệu. `ten` là tên trường, `Lan` là giá trị.

## Giải thích `$json`

> Biểu thức `{{ $json.ten }}` nghĩa là lấy trường `ten` từ dữ liệu của node ngay trước.
>
> Nếu muốn lấy dữ liệu từ một node xa hơn, gọi tên node cụ thể:
>
> `{{ $('Edit Fields').item.json.ten }}`

## Fixed và Expression

> Fixed dùng cho giá trị cố định.
>
> Expression dùng cho dữ liệu động hoặc công thức.
>
> Nếu gõ `{{ $json.ten }}` trong chế độ Fixed, n8n gửi nguyên ký hiệu `{{ $json.ten }}`. Đây là lỗi rất phổ biến.

## Câu hỏi

> Trong khóa Dify, ô nào tương ứng Trigger?

Trả lời:

> Ô Bắt đầu, Kích hoạt theo lịch hoặc Webhook, tùy loại app.

---

# SLIDE 18 · Lab 01 — Hello World

**Thời gian:** 01:12–01:37  
**Tiêu đề:** Workflow Hello World

## Mục tiêu

- Tạo trigger bằng tay.
- Tạo dữ liệu bằng Edit Fields.
- Đọc INPUT, PARAMETERS và OUTPUT.
- Phân biệt Fixed và Expression.
- Chạy từng node và chạy cả workflow.

## Bước 1 · Thêm Trigger manually

**Hành động**

1. Bấm **Add first step**.
2. Chọn **Trigger manually**.
3. Giữ workflow tên `01_ThongBao`.

**Lời thoại**

> Trigger manually nghĩa là workflow chỉ chạy khi chúng ta bấm nút Execute workflow.
>
> Buổi sau Trigger sẽ là Form. Buổi 5 Trigger là Webhook. Buổi 6 Trigger là Schedule. Các node sau có thể giữ nguyên.

**CHECK**

Canvas có node Trigger manual.

## Bước 2 · Thêm Edit Fields

**Hành động**

1. Bấm dấu cộng bên phải Trigger.
2. Tìm **Edit Fields**.
3. Chọn **Manual Mapping**.
4. Bấm **Add Field**.

**Cấu hình trường 1**

| Thuộc tính | Giá trị |
|---|---|
| Name | `loi_chao` |
| Type | String |
| Value | `Xin chào Lá Nhỏ Store!` |

**Lời thoại**

> Edit Fields tạo hoặc đổi dữ liệu. Cửa sổ node có ba vùng.
>
> INPUT là dữ liệu nhận vào.
>
> Parameters là cấu hình.
>
> OUTPUT là dữ liệu sau khi node xử lý.

**CHECK**

Học viên có trường `loi_chao`.

## Bước 3 · Tạo trường giờ bằng Expression

**Hành động**

Thêm:

| Thuộc tính | Giá trị |
|---|---|
| Name | `gio` |
| Type | String |
| Value | `{{ $now.toFormat('HH:mm dd/MM/yyyy') }}` |

Chuyển ô sang **Expression**.

**Lời thoại**

> Trường `loi_chao` là cố định. Trường `gio` phải lấy thời gian hiện tại. Vì vậy nó dùng Expression.
>
> `$now` là thời điểm hiện tại.
>
> `toFormat('HH:mm dd/MM/yyyy')` quy đổi sang giờ:phút, ngày/tháng/năm.

**CHECK**

Ô `gio` có dấu hiệu Expression và dòng xem trước hiển thị giờ.

## Bước 4 · Chạy Execute step

**Hành động**

1. Bấm **Execute step**.
2. Mở OUTPUT.
3. Bấm lần lượt Table, Schema và JSON.

**Lời thoại**

> Schema giống phiếu mô tả trường.
>
> Table giống bảng Excel.
>
> JSON là cấu trúc dữ liệu mà máy sử dụng.
>
> Cùng một dữ liệu, ba cách hiển thị.

**CHECK**

OUTPUT có `loi_chao` và `gio`, tổng cộng 1 item.

## Bước 5 · Chạy Execute workflow

**Hành động**

Đóng node, bấm **Execute workflow**.

**Lời thoại**

> Execute step chỉ chạy node đang mở.
>
> Execute workflow chạy toàn bộ từ Trigger. Khi thay dữ liệu ở Trigger hoặc node trước, cần chạy toàn workflow để lấy dữ liệu mới.

**CHECK**

Hai node viền xanh. Dây nối có số lượng item.

## Bước 6 · Thử Include Other Input Fields

Chỉ làm nếu còn thời gian.

**Hành động**

1. Thêm một Edit Fields thứ hai.
2. Tạo `ghi_chu = Thử nghiệm`.
3. Tắt Include Other Input Fields.
4. Chạy node.
5. Bật công tắc.
6. Chạy lại.

**Lời thoại**

> Công tắc này trả lời câu hỏi: có giữ dữ liệu cũ không?
>
> Tắt công tắc, workflow chỉ giữ trường mới.
>
> Bật công tắc, workflow giữ trường cũ và thêm trường mới.
>
> Đây là nguyên nhân phổ biến khi học viên bảo dữ liệu biến mất.

**CHECK**

Học viên hiểu OUT có bao nhiêu trường.

## Chốt Lab

> Workflow đầu tiên đã hoạt động. Trigger tạo 1 item. Edit Fields thêm dữ liệu. Mỗi node sau có thể đọc dữ liệu theo item.

Nhấn **Ctrl+S**.

---

# SLIDE 19 · Lab 02 — Telegram và Discord

**Thời gian:** 01:37–02:05  
**Tiêu đề:** Bắn thông báo ra ứng dụng ngoài

## Mục tiêu

- Tạo Telegram Bot.
- Tạo credential.
- Lấy Chat ID.
- Gửi tin.
- Tạo Discord webhook.
- Gửi tin Discord.
- So sánh hai cách gửi.

## PHẦN 1 · Telegram

### Bước 1 · Tạo bot

**Hành động**

1. Mở Telegram.
2. Tìm `@BotFather`.
3. Gõ `/newbot`.
4. Đặt tên hiển thị.
5. Đặt username kết thúc bằng `bot`.
6. Copy Access Token.
7. Gửi tin `Hi` cho bot.

**Lời thoại**

> BotFather là bot chính thức của Telegram dùng để tạo bot.
>
> Access Token là chìa khóa điều khiển bot. Ai lấy được token thì có thể điều khiển bot. Vì vậy không chụp màn hình token.
>
> Sau khi tạo bot, chúng ta gửi một tin cho bot. Telegram không cho bot chủ động nhắn người chưa từng bắt đầu cuộc trò chuyện.

**CHECK**

Bot đã có tin nhắn và token được lưu riêng.

### Bước 2 · Lấy Chat ID

**Hành động**

Tìm `@userinfobot`, gõ `/start`, copy số Id.

**Lời thoại**

> Access Token cho biết bot nào gửi.
>
> Chat ID cho biết gửi tới người hay nhóm nào.
>
> Khi node Telegram thiếu Chat ID, n8n không biết địa chỉ đích.

**CHECK**

Học viên có dãy số Chat ID.

### Bước 3 · Tạo credential

**Hành động**

1. Bấm dấu cộng sau Edit Fields.
2. Tìm **Telegram**.
3. Chọn **Send a text message**.
4. Chọn **Create new credential**.
5. Dán Access Token.
6. Đặt tên `Telegram_LaNho`.
7. Bấm Save.

**Lời thoại**

> Bây giờ Credential xuất hiện trong thực tế.
>
> Access Token nằm trong credential. Workflow chỉ tham chiếu credential.
>
> Nếu export workflow, file không chứa token. Nếu token bị lộ, chúng ta vào credential để thay token.

### Bước 4 · Cấu hình tin

**Hành động**

| Thuộc tính | Giá trị |
|---|---|
| Chat ID | Số Chat ID |
| Text | `{{ $json.loi_chao }} ({{ $json.gio }})` |

Chuyển Text sang Expression.

**Lời thoại**

> Text lấy `loi_chao` và `gio` từ node ngay trước.
>
> Nếu Text còn Fixed, tin chỉ có ký hiệu `{{ }}`.
>
> Nếu tin không nhận được, kiểm tra theo thứ tự: đã nhắn bot chưa, Chat ID đúng chưa, Access Token đúng chưa.

**CHECK**

Điện thoại nhận tin.

## PHẦN 2 · Discord

### Bước 5 · Tạo webhook

**Hành động**

1. Mở Discord Server Settings.
2. Mở Integrations.
3. Mở Webhooks.
4. Tạo New Webhook.
5. Chọn kênh.
6. Copy Webhook URL.

**Lời thoại**

> Webhook URL là địa chỉ bí mật để gửi dữ liệu vào kênh Discord.
>
> Ai có URL sẽ có thể gửi tin. Vì vậy URL cũng là credential.

### Bước 6 · Nối node Discord

**Hành động**

1. Bấm dấu cộng sau Edit Fields.
2. Tìm Discord.
3. Chọn Send a Message.
4. Chọn hoặc tạo credential kiểu Webhook.
5. Dán Webhook URL.
6. Text:

```text
Thông báo từ n8n: {{ $json.loi_chao }}
```

7. Chuyển Text sang Expression.
8. Bấm Execute step.

## Cảnh báo `$json`

> Không nối Discord sau Telegram rồi dùng `$json.loi_chao` nếu Telegram là node ngay trước. Node Telegram output không chứa trường `loi_chao`.
>
> Cách một: nối Discord trực tiếp sau Edit Fields.
>
> Cách hai: lấy dữ liệu từ node cụ thể:
>
> `{{ $('Edit Fields').item.json.loi_chao }}`

**CHECK**

Discord nhận tin có chữ Xin chào Lá Nhỏ Store.

## So sánh Telegram và Discord

| Tiêu chí | Telegram | Discord webhook |
|---|---|---|
| Cách xác thực | Bot token | Webhook URL |
| Cần biết đích | Chat ID | Channel trong webhook |
| Nhận trả lời | Có thể dùng Trigger | Phần lớn một chiều |
| Phù hợp | Báo người hoặc bot hai chiều | Báo nhóm |

## Chốt

> Hai node cuối đưa dữ liệu ra ứng dụng ngoài. Từ Buổi 2 đến Buổi 6, chúng ta giữ tư duy này. Dữ liệu đi vào, dữ liệu xử lý ở giữa, dữ liệu đi ra.

---

# SLIDE 20 · Tổng kết và bài về nhà

**Thời gian:** 02:20–02:30  
**Tiêu đề:** Tổng kết Buổi 1

## Hành động

Hiện lại 5 điểm:

1. n8n nối ứng dụng bằng workflow.
2. Trigger → Transform → Action.
3. Dữ liệu đi theo item và JSON.
4. Credential giữ khóa.
5. Local để học, Cloud để chạy công khai, Docker/VPS để self-host thật.

## Lời thoại

> n8n không thay Excel, CRM hay chatbot. n8n nối chúng lại.
>
> Trigger quyết định lúc chạy.
>
> Item là từng dòng dữ liệu.
>
> JSON là cách dữ liệu được lưu.
>
> Credential giữ khóa an toàn.
>
> Local dừng khi máy dừng. Cloud có URL công khai và chạy được theo schedule.

## Exit ticket

Hỏi lớp từng câu:

1. Trigger là gì? Cho một ví dụ.
2. `$json` nghĩa là gì?
3. Execute step khác Execute workflow thế nào?
4. Credential dùng để làm gì?
5. Vì sao n8n local không nhận tin từ Messenger hoặc Zalo?

## Bài về nhà

1. Làm lại Lab 01 không nhìn tài liệu.
2. Làm lại Lab 02 với bot riêng.
3. Thay Trigger bằng Schedule thử một lần mỗi ngày 8:00.
4. Publish rồi Unpublish.
5. Export JSON.
6. Chuẩn bị tài khoản Google cho Buổi 2.

## Lời thoại giao bài

> Ai làm được Schedule thì làm. Ai chưa tự tin thì chỉ cần chạy workflow bằng nút Execute. Buổi 6 sẽ dạy Schedule bài bản.
>
> Khi Export JSON, không dán token vào file. File n8n export workflow nhưng không chứa giá trị credential bí mật.

## Nhìn sang Buổi 2

> Buổi 2, khách điền form. n8n chuẩn hóa họ tên, số điện thoại, lưu vào Google Sheets hoặc Airtable và gửi thư xác nhận.
>
> Điều quan trọng là học viên đã hiểu item và JSON ở Buổi 1. Buổi 2 chỉ thêm nơi nhận dữ liệu và nơi lưu dữ liệu.

---

# Phụ lục giảng viên

## Demo cuối buổi nếu còn thời gian

### Schedule

1. Thay Manual Trigger bằng On a Schedule.
2. Chọn interval phù hợp.
3. Bấm Publish.
4. Chờ lần chạy đầu tiên.
5. Mở Executions.
6. Tắt workflow ngay sau demo.

### Lời thoại

> Publish không khiến workflow chạy ngược lại nếu không có Trigger. Nó chỉ làm workflow hoạt động theo trigger đã chọn.
>
> Local tắt thì schedule dừng. Đây là lý do bài về nhà yêu cầu tắt ngay nếu chỉ thử.

### Export JSON

1. Mở menu ba chấm.
2. Chọn Export.
3. Lưu file.

> Tải lại bằng Import nếu máy mất workflow.

## Lỗi hay gặp

| Lỗi | Nguyên nhân | Cách giải |
|---|---|---|
| Trạng thái đỏ ở node | Node chưa đúng cấu hình hoặc thiếu dữ liệu | Mở node, đọc thông báo |
| Expression hiện nguyên chuỗi | Đang ở Fixed | Chuyển Expression |
| `chat not found` | Chưa chat với bot hoặc Chat ID sai | Gửi tin, kiểm tra Chat ID |
| 401 Telegram | Token sai | Tạo hoặc sửa credential |
| Discord rỗng | Đang dùng `$json` sau node sai | Nối song song hoặc gọi tên node |
| Giờ cũ | Execute step chạy dữ liệu cũ | Execute workflow |
| `ERR_CONNECTION_REFUSED` | n8n local chưa chạy | Khởi động n8n, chờ Editor accessible |

## Hỏi đáp nhanh

| Câu hỏi học viên | Cách trả lời |
|---|---|
| n8n miễn phí không? | Community có thể tự cài miễn phí phần mềm, nhưng Cloud trả theo gói và self-host tốn máy chủ |
| n8n khác Zapier thế nào? | Zapier dễ hơn cho quy trình ngắn, n8n linh hoạt hơn và có thể self-host |
| n8n khác Make thế nào? | Make trực quan và là SaaS; n8n thêm code và tùy chọn self-host |
| n8n khác Dify thế nào? | Dify làm bộ não AI; n8n làm đường ống kết nối |
| Có cần biết lập trình không? | Buổi 1–2 không cần. Buổi 3 có code mẫu |
| Luồng chạy 24/7 thế nào? | Cloud hoặc VPS luôn bật |
| Workflow có an toàn không? | Dữ liệu local nằm trên máy; dữ liệu Cloud nằm trên máy chủ hãng; luôn bảo vệ credential |
