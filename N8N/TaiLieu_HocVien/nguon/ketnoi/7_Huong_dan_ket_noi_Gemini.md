# Nguồn PDF: hướng dẫn kết nối Google Gemini

<!-- PDF: 7_Huong_dan_ket_noi_Gemini_MCI | Kết nối n8n với Google Gemini | Tạo khóa API, cất vào Credential, hỏi AI câu đầu tiên -->

### Bạn sẽ làm được gì

```text
 n8n  ──(API Key: "tôi là ai, tính vào hạn mức nào")──►  Gemini  ──►  câu trả lời quay về workflow
```

| Khái niệm | Là gì | Ví dụ đời thường |
| --- | --- | --- |
| **API** | Cửa để chương trình nói chuyện với dịch vụ | Quầy tiếp nhận |
| **API Key** | Chuỗi bí mật chứng minh bạn là ai | Thẻ ra vào kiêm thẻ tính tiền |
| **Google AI Studio** | Trang tạo và quản lý khóa Gemini | Phòng cấp thẻ |
| **Credential** | Chỗ n8n cất khóa | Tủ khóa |
| **Model** | Phiên bản AI bạn chọn | Nhân viên nào nhận việc |

### Đọc trước khi làm

| Điều | Nội dung |
| --- | --- |
| Độ tuổi | Điều khoản API Gemini yêu cầu người dùng **từ 18 tuổi** |
| Dữ liệu ở gói miễn phí | Google dùng nội dung gửi lên và câu trả lời để cải thiện sản phẩm; **người đánh giá có thể đọc** |
| Vì vậy | **Không gửi** thông tin nhạy cảm, bí mật, thông tin cá nhân của khách hàng vào gói miễn phí. Khi học chỉ dùng dữ liệu giả |
| Hạn mức | Gói miễn phí giới hạn số lượt gọi theo phút và theo ngày. Xem con số hiện tại trong Google AI Studio |

> Thông tin điều khoản đọc ngày 04/12/2026. Điều khoản có thể thay đổi, hãy đọc bản mới nhất.

### Phần 1 · Tạo khóa (khoảng 5 phút)

1. Mở `https://aistudio.google.com/apikey`, đăng nhập tài khoản Google.
2. Lần đầu: đọc và đồng ý điều khoản.
3. Bấm **Create API key**. Nếu được hỏi project, chọn project mặc định.
4. Bấm biểu tượng **copy** để chép khóa, dán tạm vào Notepad.

> Khóa mới tạo trong AI Studio được giới hạn sẵn cho Gemini API. Nếu bạn dùng khóa cũ mà trang báo **Unrestricted** hoặc **Blocked**, hãy tạo khóa mới.

> Tài khoản công ty hoặc trường học có thể bị quản trị viên chặn. Khi đó dùng tài khoản Gmail cá nhân.

### Phần 2 · Cất khóa vào Credential trong n8n

1. n8n → **Overview** → tab **Credentials** → **Create credential**.
2. Gõ `gemini`, chọn **Google Gemini(PaLM) Api**.
3. Ô **Host** giữ nguyên `https://generativelanguage.googleapis.com`.
4. Ô **API Key**: dán khóa.
5. Đổi tên credential (góc trên) thành `Gemini_LaNho`.
6. Bấm **Save**. n8n kiểm tra và báo kết nối thành công.
7. Xóa dòng khóa trong Notepad.

### Phần 3 · Hỏi AI câu đầu tiên

1. Tạo workflow mới → **Add first step** → **Trigger manually**.
2. Bấm `+` → tìm **Basic LLM Chain** → chọn.
3. Ô **Source for Prompt**: chọn **Define below**. Ô **Prompt**: gõ `Chào bạn, giới thiệu bản thân trong 1 câu.`
4. Dưới node, bấm `+` ở cổng **Model** → chọn **Google Gemini Chat Model**.
5. Trong node model: Credential `Gemini_LaNho`; ô **Model** chọn một model tên có chữ **flash** trong danh sách.
6. Quay ra, bấm **Execute workflow**.

| Phải thấy | Giải thích |
| --- | --- |
| Node Basic LLM Chain xanh | Gọi thành công |
| OUTPUT có trường `text` | Câu trả lời của AI |

> Tên model thay đổi theo thời gian. Chọn từ danh sách n8n tải về, đừng gõ theo tài liệu cũ.

### Phần 4 · Giữ khóa an toàn

| Nên | Không nên |
| --- | --- |
| Chỉ dán khóa vào Credential | Dán vào ô thường trong node |
| Mỗi mục đích một khóa | Dùng chung khóa với người khác |
| Lộ khóa thì xóa ngay, tạo khóa mới | Chụp màn hình, gửi khóa qua chat |
| Bật trả phí thì đặt hạn mức, theo dõi chi tiêu | Chạy vòng lặp lớn khi chưa biết giá |

### Lỗi thường gặp

| Lỗi | Nguyên nhân hay gặp | Cách sửa |
| --- | --- | --- |
| API key not valid | Dán thiếu, thừa dấu cách, khóa đã xóa | Tạo khóa mới |
| Permission denied, 403 | Khóa bị chặn hoặc không giới hạn đúng | Tạo khóa mới trong AI Studio |
| 429, quota, exhausted | Gọi quá nhanh hoặc hết hạn mức | Chờ rồi thử lại; gọi ít hơn |
| Model not found, 404 | Model đã ngừng | Chọn model khác trong danh sách |
| Không tạo được khóa | Tài khoản bị quản trị chặn, chưa đủ tuổi, khu vực chưa hỗ trợ | Đổi tài khoản; hỏi giảng viên |

### Dùng OpenAI hoặc Claude thay thế

| Nhà cung cấp | Nơi tạo khóa | Credential trong n8n | Lưu ý |
| --- | --- | --- | --- |
| OpenAI | `platform.openai.com` | OpenAI Api | Thường phải nạp tiền; đặt hạn mức |
| Anthropic (Claude) | `console.anthropic.com` | Anthropic Api | Thường phải nạp tiền; đặt hạn mức |

<!-- /PDF -->
