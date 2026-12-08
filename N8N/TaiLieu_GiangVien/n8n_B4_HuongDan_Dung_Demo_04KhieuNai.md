# Buổi 4 · Dựng và demo workflow `04_KhieuNai`

> Dành cho giảng viên. Đi cùng `n8n_B4_KichBan_TrenFlow.md` (mã, prompt và biểu thức đầy đủ nằm trong kịch bản).
> File trong `N8N/DuAn_CuaHang/WorkflowMau/`: `04_KhieuNai_Mau.json` (import), `So_do_04KhieuNai.pdf` (4 trang), `So_do_04KhieuNai.png`.
> Đã chạy thử trên n8n 2.48.7 ngày 04/12/2026 với máy chủ Gemini giả. **Chưa thử với Gemini, Telegram, Sheets, Gmail thật.**

<!-- PDF: B4_HuongDan_Dung_Demo_04KhieuNai | Dựng và demo workflow 04_KhieuNai | Cấu hình từng node, nghiệm thu, dự phòng -->

## 1. Cách nhanh: import (10 phút)

1. n8n → Overview → **Create workflow** → menu `...` → **Import from file** → `04_KhieuNai_Mau.json` → **Ctrl + S**.
2. Gắn credential theo bảng.

| Node | Credential | Phải điền |
| --- | --- | --- |
| `Gemini_Phan_Tich`, `Gemini_Viet`, `Gemini_Chat` | `Gemini_LaNho` | Kiểm ô Model |
| `Hoi_Bang_HTTP` | `Gemini_LaNho` | Tên model trong URL |
| `Bao_Khan` | `Telegram_LaNho` | `<Your_Chat_ID_Nhom>` |
| `Can_Nguoi_Xem`, `Bao_Loi_AI` | `Telegram_LaNho` | `<Your_Chat_ID_Ca_Nhan>` |
| `Luu_KhieuNai` | `GoogleSheets_LaNho` | `<Your_Google_Sheet_ID>`, tab `KhieuNai` |
| `Tao_Nhap_Gmail`, `Gmail_Moi` | `Gmail_LaNho` | |

File mẫu không chứa khóa, Chat ID, email thật nên gửi lớp được (bản giống hệt: `TaiLieu_HocVien/Buoi4/Buoi_4_KhieuNai_Demo.json`).

## 2. Dựng tay từng node (ước lượng 60–90 phút lần đầu)

Đổi tên node ngay khi thêm. Ô có `{{ }}` để chế độ **Expression**.

| # | Tên node | Thêm node | Nối từ | Cấu hình chính | Phải thấy |
| --- | --- | --- | --- | --- | --- |
| 1 | `Bat_Dau` | Trigger manually | | | |
| 2 | `Email_Mau` | Code | `Bat_Dau` | Run Once for All Items; dữ liệu từ `khieu_nai_11.json`: `return [ ...dán mảng... ].map(e => ({ json: e }));` | 11 item |
| 3 | `Lam_Sach` | Code | `Email_Mau` | Run Once for Each Item; mã ở kịch bản (node 3) cộng đoạn `return` dưới đây | 11 item |
| 4 | `Phan_Tich_AI` | Basic LLM Chain | `Lam_Sach` | Source for Prompt: Define below; Prompt và System ở kịch bản; bật **Require Specific Output Format**; Batch Processing: Size 2, Delay 8000. Settings: Retry On Fail, 3, 5000; On Error: Continue (using error output) | 2 cổng ra |
| 5 | `Gemini_Phan_Tich` | Google Gemini Chat Model | cổng Model của 4 | Temperature 0.2 | |
| 6 | `Khuon_JSON` | Structured Output Parser | cổng Output Parser của 4 | Generate From JSON Example | |
| 7 | `Ghep_Ket_Qua` | Edit Fields | cổng ok của 4 | 9 trường, không bật Include Other Input Fields | 11 item |
| 8 | `Kiem_Tra_AI` | Code | 7 | Each Item | có `canNguoiXem` |
| 9 | `Luu_KhieuNai` | Google Sheets → Append or update row | 8 | Match on `id`, 10 cột | 11 dòng |
| 10 | `Phan_Muc_Do` | Switch | 8 | Rules: `Can_Nguoi` (`canNguoiXem` Boolean is true), `Khan` (`urgencyScore` Number ≥ 8); Fallback Extra Output tên `Thuong` | 1 / ≈4 / ≈6 |
| 11 | `Bao_Khan` | Telegram | cổng `Khan` | Chat nhóm; tắt Append n8n Attribution | ≈4 tin |
| 12 | `Can_Nguoi_Xem` | Telegram | cổng `Can_Nguoi` | Chat cá nhân | 1 tin |
| 13 | `Bao_Loi_AI` | Telegram | cổng **lỗi** của 4 | Chat cá nhân | 0 tin khi không lỗi |
| 14 | `Soan_Nhap` | Basic LLM Chain | cổng `Khan` (dây thứ hai) | Không bật Output Format; Batch 2, 8000; Retry On Fail | có `text` |
| 15 | `Gemini_Viet` | Google Gemini Chat Model | cổng Model của 14 | Temperature 0.7 | |
| 16 | `Tao_Nhap_Gmail` | Gmail → Create a draft | 14 | Subject `Re: {{ $('Phan_Muc_Do').item.json.subject }}`; Email Type Text; Message `{{ $json.text }}`; Options → To `{{ $('Phan_Muc_Do').item.json.email }}` | ≈4 nháp |
| 17 | `Gmail_Moi` | Gmail Trigger | nối vào `Lam_Sach` | Every Minute; **Simplify tắt**; Search `subject:KhieuNai`; bấm `D` để tắt | node xám |
| 18 | `Lay_1_Email` | Limit | `Lam_Sach` (dây thứ hai) | Max Items 1; đặt **thấp hơn** nhánh AI trên canvas để chạy sau | 1 item |
| 19 | `Hoi_Bang_HTTP` | HTTP Request | 18 | POST; URL ở kịch bản; Predefined Credential Type → Google Gemini; Send Body JSON, Specify Body: Using JSON (đoạn dưới); Timeout 60000; Retry On Fail; On Error: Continue | |
| 20 | `Doc_Phan_Hoi` | Edit Fields | 19 | 3 trường dưới đây | `chuTho`, `tokenVao`, `tokenRa` |
| 21 | `Chat_Thu` | Chat Trigger (When chat message received) | | | |
| 22 | `Tro_Ly_Shop` | AI Agent | 21 | Options → System Message dưới đây | |
| 23 | `Gemini_Chat` | Google Gemini Chat Model | cổng Chat Model | Temperature 0.2 | |
| 24 | `Nho_Hoi_Thoai` | Simple Memory | cổng Memory | mặc định | |
| 25 | `Tra_Don_Hang` | Code Tool | cổng Tool | Description và mã dưới đây. AI gọi công cụ **theo tên node** | |

**Đoạn cuối của `Lam_Sach`**

```javascript
return {
  json: {
    id: e.id,
    email: e.from?.value?.[0]?.address || e.from?.text || e.from || '',
    ngayNhan: e.receivedAt || e.date || '',
    subject: e.subject || '',
    cleanText: t,
    soKyTuGoc: goc.length,
    soKyTuSach: t.length,
    daCheThe,
    nghiTanCong
  }
};
```

**Body của `Hoi_Bang_HTTP`** (một biểu thức)

```text
{{ JSON.stringify({
  systemInstruction: { parts: [{ text: 'Phân loại email khách hàng. Trả về JSON gồm sentiment, urgencyScore (1-10), issueCategory, summary (1 câu tiếng Việt).' }] },
  contents: [{ role: 'user', parts: [{ text: '<email>' + $json.cleanText + '</email>' }] }],
  generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
}) }}
```

**Ba trường của `Doc_Phan_Hoi`**

```text
chuTho    (String)  {{ $json.candidates?.[0]?.content?.parts?.[0]?.text || 'Không có phản hồi' }}
tokenVao  (Number)  {{ $json.usageMetadata?.promptTokenCount || 0 }}
tokenRa   (Number)  {{ $json.usageMetadata?.candidatesTokenCount || 0 }}
```

**System Message của `Tro_Ly_Shop`**

```text
Bạn là trợ lý nội bộ của Lá Nhỏ Store, trả lời ngắn bằng tiếng Việt.
Khi câu hỏi có mã đơn (dạng DH0000), dùng công cụ Tra_Don_Hang để lấy số liệu thật.
Không tìm thấy thì nói không tìm thấy. Không bịa số.
```

**`Tra_Don_Hang`**: Description: `Tra thông tin một đơn hàng của Lá Nhỏ Store theo mã đơn dạng DH0000. Đầu vào là mã đơn.`

```javascript
// AI gọi công cụ này và đưa vào "query", ví dụ: DH0044
const DON = {
  DH0007: { tongTien: 17400000, trangThai: 'Đã thanh toán', nhanVien: 'Linh' },
  DH0012: { tongTien: 2910000,  trangThai: 'Đã thanh toán', nhanVien: 'Tuấn' },
  DH0021: { tongTien: 9800000,  trangThai: 'Đã thanh toán', nhanVien: 'Linh' },
  DH0029: { tongTien: 8200000,  trangThai: 'Đã thanh toán', nhanVien: 'Tuấn' },
  DH0033: { tongTien: 10800000, trangThai: 'Đã thanh toán', nhanVien: 'Linh' },
  DH0044: { tongTien: 4250000,  trangThai: 'Đã thanh toán', nhanVien: 'Tuấn' }
};
const ma = (String(query).toUpperCase().match(/DH\d{4}/) || [])[0];
return ma && DON[ma]
  ? JSON.stringify({ maDon: ma, ...DON[ma] })
  : 'Không tìm thấy đơn này.';
```

## 3. Nghiệm thu

Bấm **Execute workflow** một lần.

| ☐ | Phải thấy |
| --- | --- |
| ☐ | `Email_Mau` 11; `Lam_Sach` 11; KN02 có `[SO-THE]` |
| ☐ | `Phan_Tich_AI` cổng ok 11, cổng lỗi 0 |
| ☐ | Switch: `Can_Nguoi` 1 (KN11), `Khan` ≈4 (KN01, 02, 03, 08), `Thuong` ≈6 |
| ☐ | Telegram nhóm ≈4 tin khẩn; cá nhân 1 tin KN11 |
| ☐ | Tab `KhieuNai` 11 dòng; chạy lại vẫn 11 |
| ☐ | Drafts ≈4 thư; không thư nào hứa hoàn tiền |
| ☐ | `Doc_Phan_Hoi` có chữ và số token |
| ☐ | Chat: hỏi DH0044 ra 4.250.000đ |

## 4. Demo và dự phòng

| 15 phút trước giờ | |
| --- | --- |
| Xóa dữ liệu tab `KhieuNai`, giữ hàng 1 | Xóa nháp Gmail cũ |
| Dọn tin Telegram | Mở sẵn n8n, Telegram, Sheet, Drafts |
| Kiểm hạn mức Gemini | Tắt thông báo riêng tư |

| Sự cố | Làm |
| --- | --- |
| 429 hoặc hết hạn mức | Chiếu ảnh chụp lần chạy trước; mở tab Executions |
| Model báo không tồn tại | Chọn model Flash khác ở 3 node và URL HTTP |
| Node AI quá lâu | Tạm thêm Limit 3 sau `Lam_Sach` |
| Gmail hoặc Sheets lỗi | Tắt node (`D`), chạy lại |
| Mất mạng | Chiếu `So_do_04KhieuNai.pdf` và ảnh chụp |

<!-- /PDF -->

## 5. Tạo lại file

Nguồn duy nhất của workflow, dữ liệu 11 email và sơ đồ là `N8N/DuAn_CuaHang/WorkflowMau/tao_04_KhieuNai.js`. Sửa file này rồi chạy (từ thư mục `AI_Course`):

```bash
~/AppData/Roaming/fnm/node-versions/v24.22.3/installation/node.exe N8N/DuAn_CuaHang/WorkflowMau/tao_04_KhieuNai.js
```

PDF (từ thư mục `AI_Course/N8N`):

```bash
NODE=~/AppData/Roaming/fnm/node-versions/v24.22.3/installation/node.exe
export PDF_UPDATED=04/12/2026
$NODE TaiLieu_HocVien/nguon/build_phuluc_b2.js TaiLieu_GiangVien/n8n_B4_KichBan_TrenFlow.md TaiLieu_HocVien/Buoi4 TaiLieu_HocVien/nguon/buoi4 "4 · Tích hợp AI"
$NODE TaiLieu_HocVien/nguon/build_phuluc_b2.js TaiLieu_GiangVien/n8n_B4_HuongDan_Dung_Demo_04KhieuNai.md TaiLieu_GiangVien TaiLieu_HocVien/nguon/giangvien "4 · Tích hợp AI"
$NODE TaiLieu_HocVien/nguon/build_phuluc_b2.js TaiLieu_HocVien/nguon/ketnoi/7_Huong_dan_ket_noi_Gemini.md TaiLieu_HocVien TaiLieu_HocVien/nguon/ketnoi/html "4 · Kết nối ứng dụng"
```

Giữ bản đồng nhất: mã và prompt trong tài liệu này và trong kịch bản được chép tay từ file `.js`; sửa mã thì sửa cả hai nơi.
