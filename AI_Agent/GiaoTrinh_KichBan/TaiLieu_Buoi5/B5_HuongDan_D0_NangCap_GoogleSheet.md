# D0 nâng cấp: sổ ghi nhớ dùng chung mọi khung chat, tự bỏ việc quá hạn

> Trả lời câu hỏi tiếp theo của bạn Nam: *"Muốn lưu vào **một nơi** dùng được ở **nhiều khung chat**, và **tự động bỏ** những việc đã quá hạn."*
> Làm **sau khi** D0 bản thường đã chạy đúng ([B5_HuongDan_D0_TungBuoc.md](B5_HuongDan_D0_TungBuoc.md)). Nên **nhân bản D0** rồi sửa bản sao, giữ D0 gốc để demo trên lớp.
> Thời gian: khoảng **45 phút** lần đầu. Mỗi bước có **✅ Đúng khi**: chưa đúng thì dừng, chưa làm tiếp.

---

## Vì sao D0 bản thường chưa làm được

| Bạn Nam muốn | D0 bản thường | Bản nâng cấp |
|---|---|---|
| Ghi ở khung chat này, khung chat khác vẫn thấy | Sổ `ghi_nho` là **biến hội thoại**: chỉ sống trong **một** cuộc trò chuyện | Sổ là **Google Sheet**: mọi khung chat, mọi kênh (web, Telegram) đọc chung |
| Việc quá hạn tự biến mất | Không biết hôm nay ngày mấy, không lưu hạn | Lưu **hạn** dạng `2026-11-07`; khi đọc **chỉ lấy việc còn hạn**; mỗi đêm tự dời việc hết hạn sang tab **HetHan** |
| Đến ngày tự được nhắc | Chatbot chỉ trả lời khi được hỏi | Quy trình nhắc việc (HV8) đọc **cùng Sheet** lúc 8h sáng và tự gửi |

## Sơ đồ mới (chỉ đổi 2 nhánh)

```
                         ┌─ Tìm tin ── (giữ nguyên)
Bạn Nam nhắn ─▶ AGENT TỔNG ─┼─ Ghi nhớ ─▶ [Mã: Hôm nay] → [Trích xuất tham số: noi_dung, han] → [HTTP POST: ghi vào Sheet] → Trả lời
                         ├─ Hỏi lại ─▶ [HTTP GET: đọc việc CÒN HẠN] → [LLM Agent Nhắc việc] → Trả lời
                         └─ Khác ───── (giữ nguyên)

Google Sheet "So ghi nho"            Mỗi đêm 1h: Apps Script dời việc quá hạn sang tab HetHan
  tab GhiNho  ◀── ghi / đọc ──▶      Mỗi sáng 8h: quy trình HV8 đọc Sheet, tự nhắn bạn Nam
```

---

## Bước 1 · Tạo Google Sheet (3')

**Làm:**
1. Mở [sheets.new](https://sheets.new) (đăng nhập Gmail của mình). Đặt tên file: `So ghi nho – Tro ly`.
2. Không cần tạo cột: Apps Script ở bước 2 tự tạo tab `GhiNho` với 4 cột `ngay_ghi | noi_dung | han | nguoi_dung`.

**✅ Đúng khi:** có một file Sheet trống, đúng tên.

---

## Bước 2 · Dán Apps Script (8')

**Làm:**
1. Trong Sheet: menu **Tiện ích mở rộng** (Extensions) → **Apps Script**.
2. Xóa hết mã mẫu `function myFunction() {}`, dán toàn bộ mã dưới đây.
3. **Đổi dòng `TOKEN`** thành một chuỗi bí mật của mình, ví dụ `nam-so-2026-xk7q`. Ghi chuỗi này ra Notepad.
4. Bấm biểu tượng **Lưu** (đĩa mềm).

**Dán:**
```javascript
// ===== Sổ ghi nhớ cho trợ lý Dify =====
const TOKEN = 'DOI-CHUOI-BI-MAT-NAY';   // đổi thành chuỗi bí mật của bạn
const TAB = 'GhiNho';                    // tab đang dùng
const TAB_LUU = 'HetHan';                // tab chứa việc đã quá hạn
const GIU_KHONG_HAN = 30;                // việc không có hạn: giữ 30 ngày kể từ ngày ghi
const TZ = 'Asia/Ho_Chi_Minh';

function tab_(ten) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ten);
  if (!sh) {
    sh = ss.insertSheet(ten);
    sh.appendRow(['ngay_ghi', 'noi_dung', 'han', 'nguoi_dung']);
    sh.getRange('C:C').setNumberFormat('@');   // cột hạn để dạng chữ
  }
  return sh;
}

function ngay_(v) {   // đổi mọi kiểu ngày về chuỗi yyyy-MM-dd
  if (v instanceof Date) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  return String(v || '').trim();
}

function homNay_() {
  return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
}

function conHan_(dong, homNay) {
  const han = ngay_(dong[2]);
  if (han) return han >= homNay;                       // có hạn: còn hạn nếu hạn >= hôm nay
  const soNgay = (new Date() - new Date(dong[0])) / 86400000;
  return soNgay <= GIU_KHONG_HAN;                      // không hạn: giữ 30 ngày
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Dify GHI một việc (Yêu cầu HTTP, POST)
function doPost(e) {
  const b = JSON.parse(e.postData.contents || '{}');
  if (b.token !== TOKEN) return json_({ ok: false, loi: 'sai token' });
  if (!String(b.noi_dung || '').trim()) return json_({ ok: false, loi: 'thiếu nội dung' });
  tab_(TAB).appendRow([new Date(), b.noi_dung, ngay_(b.han), b.nguoi_dung || '']);
  return json_({ ok: true, da_ghi: b.noi_dung, han: ngay_(b.han) || 'không có hạn' });
}

// Dify ĐỌC các việc còn hạn (Yêu cầu HTTP, GET)
function doGet(e) {
  if ((e.parameter || {}).token !== TOKEN) return json_({ ok: false, loi: 'sai token' });
  const hn = homNay_();
  const dong = tab_(TAB).getDataRange().getValues().slice(1);
  const viec = dong.filter(d => conHan_(d, hn))
    .sort((a, b) => (ngay_(a[2]) || '9999') < (ngay_(b[2]) || '9999') ? -1 : 1)
    .map(d => '- ' + d[1] + (ngay_(d[2]) ? ' (hạn ' + ngay_(d[2]) + ')' : ''));
  return json_({ ok: true, hom_nay: hn, so_viec: viec.length, viec: viec.join('\n') || 'Không có việc nào còn hạn.' });
}

// Chạy mỗi đêm: dời việc quá hạn sang tab HetHan (không xóa hẳn)
function donDepHangNgay() {
  const hn = homNay_();
  const sh = tab_(TAB), luu = tab_(TAB_LUU);
  const dong = sh.getDataRange().getValues();
  for (let i = dong.length - 1; i >= 1; i--) {
    if (!conHan_(dong[i], hn)) {
      luu.appendRow(dong[i]);
      sh.deleteRow(i + 1);
    }
  }
}
```

**✅ Đúng khi:** lưu không báo lỗi đỏ.

**Vì sao chỉ dời, không xóa hẳn:** lỡ AI đọc sai hạn thì việc vẫn còn trong tab `HetHan` để lấy lại.

---

## Bước 3 · Xuất bản Apps Script thành đường link (5')

**Làm:**
1. Góc trên bên phải: **Triển khai** (Deploy) → **Tùy chọn triển khai mới** (New deployment).
2. Bánh răng cạnh "Chọn loại" → **Ứng dụng web** (Web app).
3. Điền:

   | Mục | Chọn |
   |---|---|
   | Thực thi dưới dạng (Execute as) | **Tôi** (email của mình) |
   | Người có quyền truy cập (Who has access) | **Bất kỳ ai** (Anyone) |

4. **Triển khai** → Google hỏi cấp quyền → chọn tài khoản → nếu hiện "Google chưa xác minh ứng dụng này": **Nâng cao** → **Đi tới … (không an toàn)** → **Cho phép**. (Đây là mã của chính mình, chỉ truy cập Sheet này.)
5. Sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/AKfy…/exec`) vào Notepad.

**✅ Đúng khi:** dán vào trình duyệt `URL?token=CHUỖI_BÍ_MẬT` → thấy `{"ok":true,"hom_nay":"…","so_viec":0,"viec":"Không có việc nào còn hạn."}`. Sai token → thấy `sai token`.

> ⚠️ **"Bất kỳ ai"** nghĩa là ai có link đều gọi được, nên **token** là lớp khóa duy nhất. Không dán link kèm token lên chat, không chụp màn hình có token.
> **Sửa mã sau này:** phải **Triển khai → Quản lý triển khai → ✏️ → Phiên bản: Mới → Triển khai** thì link mới chạy mã mới.

---

## Bước 4 · Hẹn giờ dọn dẹp mỗi đêm (2')

**Làm:**
1. Thanh trái Apps Script → biểu tượng **đồng hồ** (Trình kích hoạt, Triggers) → **+ Thêm trình kích hoạt**.
2. Chọn hàm **`donDepHangNgay`** · Nguồn sự kiện **Theo thời gian** · Loại **Bộ hẹn giờ theo ngày** · Khung giờ **1h–2h sáng** → **Lưu**.

**✅ Đúng khi:** danh sách trình kích hoạt có một dòng `donDepHangNgay`, theo ngày.

---

## Bước 5 · Trong Dify: nhân bản D0, thêm 2 biến bí mật (3')

**Làm:**
1. Studio → thẻ D0 → **⋯ → Nhân bản**. Đặt tên `D0+ – Trợ lý Nam (Google Sheet)`. Mở bản sao.
2. Canvas → nút **ENV** (biến môi trường) → **+ Thêm**:

   | Tên | Kiểu | Giá trị |
   |---|---|---|
   | `SO_URL` | **Secret** | URL ứng dụng web ở bước 3 (đến `/exec`, không kèm `?token`) |
   | `SO_TOKEN` | **Secret** | Chuỗi bí mật ở bước 2 |

**✅ Đúng khi:** bảng ENV có 2 dòng, giá trị bị che bằng dấu `•••`.

---

## Bước 6 · Sửa nhánh GHI NHỚ (12')

Xóa **ô Trình gán biến** và **ô Trả lời** cũ của nhánh Ghi nhớ (chép câu trả lời ra Notepad trước nếu cần). Từ chấm **Ghi nhớ** của Agent tổng, thêm lần lượt:

### 6a. Ô Mã "Hôm nay"
- **+** → **Mã** (Code) → tên `Hôm nay`. Ngôn ngữ **Python 3**.
- **Biến đầu vào:** xóa hết (không cần). **Biến đầu ra:** xóa `result`, thêm `hom_nay` (String).
- Dán mã:

```python
from datetime import datetime, timedelta, timezone


def main() -> dict:
    now = datetime.now(timezone(timedelta(hours=7)))
    thu = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật"][now.weekday()]
    return {"hom_nay": f"{now.strftime('%Y-%m-%d')} ({thu})"}
```

**✅ Đúng khi:** bấm **▷** trên ô → ra ngày hôm nay, ví dụ `2026-11-06 (Thứ Sáu)`.

*Vì sao cần:* bạn Nam nhắn "thứ Sáu", AI phải biết **hôm nay là ngày nào** mới đổi được "thứ Sáu" thành `2026-11-13`.

### 6b. Ô Trình trích xuất tham số
- **+** sau ô Hôm nay → **Trình trích xuất tham số** (Parameter Extractor) → tên `Tách việc và hạn`.
- **Biến đầu vào:** `sys.query`. **Mô hình:** Gemini Flash-Lite.
- **Thêm 2 tham số:**

  | Tên | Kiểu | Bắt buộc | Mô tả |
  |---|---|---|---|
  | `noi_dung` | String | Có | `Việc cần ghi nhớ, viết gọn, bỏ các chữ "ghi nhớ giúp", "nhắc mình"` |
  | `han` | String | Không | `Ngày hạn của việc, dạng YYYY-MM-DD. Không nhắc ngày thì để trống` |

- **Hướng dẫn** (Instruction): gõ chữ, chèn biến bằng `/`:

```
Hôm nay là [chèn Hôm nay / hom_nay].
Đổi mọi ngày nói tương đối ("mai", "thứ Sáu", "cuối tuần", "15/11") sang dạng YYYY-MM-DD, tính từ hôm nay. "Thứ Sáu" nghĩa là thứ Sáu gần nhất sắp tới.
Không nhắc ngày thì để trống han. Không tự bịa ngày.
```

**✅ Đúng khi:** ô Hướng dẫn có nhãn màu `hom_nay`; bảng tham số có 2 dòng.

### 6c. Ô Yêu cầu HTTP "Ghi vào Sheet"
- **+** → **Yêu cầu HTTP** (HTTP Request) → tên `Ghi vào Sheet`.
- **Phương thức:** `POST`. **URL:** `/` → **ENV → SO_URL**.
- **Body:** chọn **JSON**, gõ (chèn biến bằng `/` ở 4 chỗ trong ngoặc vuông, giữ nguyên dấu ngoặc kép bao quanh):

```
{
  "token": "[ENV / SO_TOKEN]",
  "noi_dung": "[Tách việc và hạn / noi_dung]",
  "han": "[Tách việc và hạn / han]",
  "nguoi_dung": "[sys.user_id]"
}
```

**✅ Đúng khi:** bấm **▷** trên ô (điền thử nội dung) → đầu ra `body` có `"ok":true`, và Google Sheet thêm 1 dòng.

**Kẹt?**

| Gặp | Sửa |
|---|---|
| `body` là trang HTML có chữ "Moved Temporarily" / mã 302 | Google chuyển hướng link. Mở **Cài đặt nâng cao** của ô HTTP, bật **theo chuyển hướng** (follow redirect) nếu có. Không có tùy chọn này: thử dán link vào trình duyệt xem Apps Script đã triển khai đúng "Bất kỳ ai" chưa |
| `sai token` | Token trong ENV khác token trong mã Apps Script, hoặc có dấu cách thừa |
| `thiếu nội dung` | Ô Trích xuất tham số không tách được `noi_dung`. Xem Theo dõi ô đó |
| Sheet không thêm dòng dù `ok:true` | Đang mở nhầm file Sheet khác. Mở đúng file đã gắn Apps Script |

### 6d. Ô Trả lời
- **+** → **Trả lời**. Gõ: `Đã ghi: ` + `/` **noi_dung** + ` · hạn: ` + `/` **han**.

**✅ Đúng khi:** nhánh Ghi nhớ: **Agent tổng → Hôm nay → Tách việc và hạn → Ghi vào Sheet → Trả lời**.

---

## Bước 7 · Sửa nhánh HỎI LẠI (6')

Xóa nối từ chấm **Hỏi lại** sang ô Agent Nhắc việc (rê vào dây → bấm dấu ✕), rồi chèn ô HTTP vào giữa.

### 7a. Ô Yêu cầu HTTP "Đọc Sheet"
- Từ chấm **Hỏi lại** → **+** → **Yêu cầu HTTP** → tên `Đọc Sheet`.
- **Phương thức:** `GET`. **URL:** `/` **ENV → SO_URL**.
- **Tham số** (Params): thêm 1 dòng: khóa `token`, giá trị `/` **ENV → SO_TOKEN**.
- Nối chấm mép phải ô `Đọc Sheet` vào ô **Agent Nhắc việc** có sẵn.

**✅ Đúng khi:** bấm **▷** → `body` có `"viec": "- … (hạn …)"`.

### 7b. Sửa ô Agent Nhắc việc
- Ô **USER**: xóa nhãn `ghi_nho`, thay bằng `/` **Đọc Sheet → body**. Giữ dòng `Câu hỏi:` `sys.query`.
- **SYSTEM**: giữ nguyên, thêm 1 dòng cuối:

```
- Dữ liệu sổ đã lọc sẵn, chỉ còn việc chưa quá hạn. Việc có hạn hôm nay thì đưa lên đầu và ghi "HÔM NAY".
```

**✅ Đúng khi:** nhánh Hỏi lại: **Agent tổng → Đọc Sheet → Agent Nhắc việc → Trả lời**.

---

## Bước 8 · Chạy thử (5')

**Danh sách kiểm tra** về 0 → **Xem trước**:

| # | Làm | ✅ Đúng khi |
|---|---|---|
| 1 | Cuộc trò chuyện **A**: `Ghi nhớ: thứ Sáu gọi lại cho khách Phú Thành` | Trả lời có hạn là **ngày thứ Sáu sắp tới** dạng YYYY-MM-DD. Sheet thêm 1 dòng |
| 2 | Cuộc trò chuyện A: `Ghi nhớ: hôm qua nộp báo cáo thuế` | Hạn là **ngày hôm qua** (việc này đã quá hạn) |
| 3 | Bấm **tạo cuộc trò chuyện mới B**: `Mình còn những việc gì?` | **Thấy việc 1** dù đang ở khung chat khác. **Không thấy việc 2** (quá hạn) |
| 4 | Apps Script → chọn hàm `donDepHangNgay` → **Chạy** | Việc 2 chuyển sang tab **HetHan** |

**Kẹt?** Việc 2 vẫn hiện ở câu 3: mở Sheet xem cột `han` của việc 2. Nếu trống: AI không tách được "hôm qua", sửa Hướng dẫn ở 6b thêm ví dụ `"hôm qua" = ngày hôm qua`.

---

## Bước 9 · Nối với nhắc việc buổi sáng (tùy chọn, 10')

Đây là phần "thứ Sáu ai nhắc mình":
1. Nhân bản **HV8 Nhắc việc**, đổi ô Bắt đầu thành **Kích hoạt theo lịch** 8h sáng.
2. Thay "Trình trích xuất tài liệu + Mã lọc" bằng một ô **Yêu cầu HTTP GET** `SO_URL?token=…` giống bước 7a.
3. Ô LLM soạn tin: *"Liệt kê việc có hạn hôm nay và ngày mai"* từ `body`.
4. Gửi Telegram hoặc email (Buổi 4).

Một Sheet, hai lối vào: **chat để ghi và hỏi**, **lịch để tự nhắc**.

---

## Nói trên lớp (1'30", không dựng trực tiếp)

> *"Bạn Nam hỏi tiếp: muốn ghi ở khung chat này mà khung chat khác vẫn thấy, và việc quá hạn tự biến mất. Sổ `ghi_nho` hôm nay chỉ sống trong một cuộc trò chuyện. Muốn nhớ lâu thì phải **ghi ra một nơi bên ngoài**, ví dụ Google Sheet, qua ô **Yêu cầu HTTP** anh chị đã học Buổi 4. Khi ghi, AI tách hạn thành ngày cụ thể. Khi đọc, chỉ lấy việc còn hạn. Mỗi đêm tự dời việc hết hạn đi chỗ khác. Và vì sổ nằm ở Sheet, quy trình nhắc việc 8h sáng của bạn Phước đọc được luôn: đến thứ Sáu là tự nhắn. Hướng dẫn từng bước thầy gửi bạn Nam sau buổi."*

Đã dựng sẵn D0+: chạy bước 8 câu 3 (cuộc trò chuyện mới vẫn thấy việc) là đủ thuyết phục, mất 1 phút.
