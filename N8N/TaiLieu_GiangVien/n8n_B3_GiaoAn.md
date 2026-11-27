# Giáo án n8n · Buổi 3: Xử lý dữ liệu thực chiến và rẽ nhánh thông minh

> **Slide:** `n8n - Buổi 3.pdf` · **Thời lượng:** 150 phút (giải lao 10')
> **Kiến thức nền:** Cẩm nang D3 · **Lab:** 50 đơn hàng: Sheets → Code → Switch → Telegram/Discord
> 🗣 lời thoại · 🖥 thao tác · ❓ câu hỏi · ⚠ điểm hay vướng

---

## 0. TRƯỚC BUỔI HỌC

| Việc | Xong |
|---|---|
| Tạo **bộ dữ liệu 50 đơn giả** (prompt ở cẩm nang D3.6); có 12 đơn ≥ 10 triệu, **2 dòng `totalAmount` trống** | ☐ |
| **Tính số neo trên Excel:** tổng doanh thu, số đơn VIP, tổng hoa hồng (ghi vào giấy, chỉ giảng viên) | ☐ |
| Upload CSV lên Google Sheets `DonHang`; phát file cho học viên | ☐ |
| Workflow mẫu `B3_Mau` (cứu cháy) | ☐ |
| Telegram bot và Discord webhook của học viên còn sống (từ B1) | ☐ |
| Đọc lại D3.4 (Code node) và **chạy thử mã** | ☐ |

⚠ **Slide cần chỉnh khi giảng:** (a) "Item Lists" đã tách thành **Split Out / Aggregate / Summarize**; (b) mã mẫu `return order;` → dạy `return { json: {...} }`; (c) "Loop Node" = **Loop Over Items**.

## 1. BẢNG THỜI GIAN

| Mốc | Phần | Slide |
|---|---|---|
| 00:00 | 1. Chữa bài B2, mở bài | 1–2 |
| 00:10 | 2. Item, mảng, JSON lồng; Split Out/Aggregate | 3–5 |
| 00:35 | 3. IF và Switch | 6–9 |
| 00:55 | 4. Code node + số neo | 10–13 |
| 01:25 | ☕ 10' | |
| 01:35 | 5. Loop Over Items | 14–15 |
| 01:45 | 6. **Lab** 50 đơn hàng | 16–18 |
| 02:20 | 7. Ba lỗi, tổng kết | 19–20 |
| 02:30 | Kết thúc | |

*(Phần 4 chạy dài tới 01:25 gồm 10' thực hành; giải lao sau khi viết xong Code node.)* Trễ giờ: bỏ Loop (demo 3'), lab không dùng Discord.

---

## 2. CHỮA BÀI B2 · 00:00–00:10

Chọn 2 bài có lỗi tiêu biểu (cột lệch, ngày sai chuẩn). 🗣 *"Hôm nay 50 đơn, không còn là 1 khách. Phải biết **nhiều dòng** chạy ra sao."*

Nối khóa Dify: 🗣 *"Khóa trước mình có bài báo cáo doanh thu: AI đếm sai lượt khách, 202 thay vì 308. Bài học: **máy tính tính, AI viết**. Hôm nay Code node là cái 'máy tính' đó."*

## 3. ITEM, MẢNG, JSON · 00:10–00:35 · slide 3–5

**Ba thứ học viên hay lẫn (vẽ bảng):**

| Cấu trúc | Ví dụ | n8n coi là |
|---|---|---|
| Nhiều item | 50 dòng đơn hàng | 50 item → tự chạy 50 lần |
| Mảng **trong** một item | một đơn có `items: [kem, sữa rửa mặt]` | **1** item |
| Đối tượng lồng | `khach.ten` | truy cập `$json.khach.ten` |

🗣 *"Phiếu giao hàng: **một tờ phiếu** (item) có **nhiều món** (mảng). Muốn mỗi món một dòng riêng thì 'xé' tờ phiếu: Split Out."*

🖥 **Demo (8'):** Code node tạo mẫu 1 đơn có 3 món → **Split Out** (`items`, Include All Other Fields) → ra 3 item → **Aggregate** gom lại → **Summarize** tổng số lượng.

| Việc | Node |
|---|---|
| Xé mảng thành nhiều item | **Split Out** |
| Gom nhiều item thành một | **Aggregate** |
| Tổng, đếm, nhóm | **Summarize** |
| Lọc / Sắp xếp / Giới hạn | **Filter / Sort / Limit** |

Truy cập: `$json.items[0].sp` (đếm từ 0), `$json.items.length`.

❓ *"Gửi 12 tin Telegram cho 12 đơn VIP, hay 1 tin tổng hợp 12 đơn?"* → dẫn vào ý "xử lý từng item vs gom lại", dùng lại ở lab.

## 4. IF VÀ SWITCH · 00:35–00:55 · slide 6–9

**Slide 7 (so sánh):** IF = 2 cổng, có/không; Switch = nhiều cổng + **Fallback**. Quy tắc: *"Cần lồng 3 IF liền nhau thì dùng Switch."*

🖥 **Demo IF:** `totalAmount` ≥ 10000000 → True/False. ⚠ Chọn đúng **kiểu so sánh (Number)**. 🗣 *"Chữ '10' không bằng số 10. Lỗi số 1 của buổi này."*

🖥 **Demo Switch (Rules):**

| Output | Điều kiện | Tên |
|---|---|---|
| 0 | `totalAmount` ≥ 10000000 | VIP |
| 1 | `totalAmount` < 10000000 | Standard |
| Fallback (Extra Output) | còn lại | Dữ liệu lỗi |

⚠ Quên **Fallback** thì dòng lọt lưới (ví dụ `totalAmount` trống) biến mất lặng lẽ. 🗣 *"Luôn hỏi: dữ liệu lạ thì đi đâu?"*

**Nối khóa Dify:** IF ≈ ô NẾU/NGƯỢC LẠI; Switch ≈ Phân loại câu hỏi nhưng **theo điều kiện cứng, không tốn AI**. 🗣 *"Rẽ nhánh theo điều kiện rõ ràng thì đừng dùng AI. Rẻ, chắc, nhanh."*

## 5. CODE NODE · 00:55–01:25 · slide 10–13

**Slide 11:** ba việc: tính toán nhiều tầng, chuẩn hóa chuỗi (regex), làm phẳng JSON. 🗣 *"Không biết code vẫn làm được: nhờ ChatGPT, rồi so số neo. Công thức của khóa Dify."*

**Slide 12 (hai chế độ):**

| | Each Item | All Items |
|---|---|---|
| Chạy | mỗi dòng 1 lần | 1 lần cho cả bảng |
| Lấy | `$input.item.json` | `$input.all()` |
| Trả về | `{ json: {...} }` | `[{ json: {...} }]` |
| Hợp | tính từng đơn | tổng, xếp hạng |

**🖥 Cả lớp làm (mã Each Item, 12'):** Mode **Run Once for Each Item**:

```javascript
const order = $input.item.json;
const totalAmount = Number(order.totalAmount) || 0;

return {
  json: {
    ...order,
    totalAmount,
    shippingFee: totalAmount > 5000000 ? 0 : 30000,
    commission: totalAmount * 0.05,
    isHighValue: totalAmount >= 10000000
  }
};
```

🗣 Giải thích từng dòng: dòng 2 *"Google Sheets trả số dưới dạng chữ nên phải ép `Number()`; `|| 0` để dòng trống không thành lỗi"*. `...order` *"giữ lại mọi cột cũ"*.

⚠ Slide viết `return order;`. 🗣 *"Slide viết gọn. Trên bản n8n mới trả đúng dạng `{ json: ... }` cho khỏi lỗi."*

**Mã All Items (cho Top 3 + tổng, demo 5'):** xem cẩm nang D3.4.

**🛠 Số neo (5'):** 🗣 *"Thầy tính trước bằng Excel: tổng hoa hồng = ___. Code chạy ra bao nhiêu?"* Học viên so với **số neo của giảng viên** (đọc trên bảng).

⚠ **Gỡ lỗi:** `console.log()` ra **F12** của trình duyệt. Tên trường phân biệt hoa/thường.

**Nhờ AI viết code (3'):** chiếu khung prompt ở cẩm nang D3.4. 🗣 *"Đưa tên cột + 3 dòng mẫu + việc cần làm. Chạy xong **so số neo**. Lệch số mà không báo lỗi là nguy hiểm nhất."*

## ☕ GIẢI LAO · 01:25–01:35

## 6. LOOP OVER ITEMS · 01:35–01:45 · slide 14–15

🗣 **Nói ngay điều bất ngờ:** *"Vì n8n tự lặp theo từng item, **phần lớn trường hợp anh chị KHÔNG cần Loop**."*

Chỉ cần khi: (1) API có **giới hạn tốc độ**; (2) gửi **theo lô**; (3) item sau cần kết quả item trước.

🖥 **Demo 4' (không bắt học viên làm):** `Loop Over Items (Batch 5)` → xử lý → `Wait 1s` → **nối ngược về Loop**; cổng **done** ra báo cáo.

⚠ **Lỗi chí mạng:** quên nối dây quay lại → chỉ chạy lô đầu.

⚠ Slide nói "Loop Node", "điều kiện thoát". 🗣 *"Loop Over Items tự dừng khi hết dòng. Cổng 'done' là lối ra."*

## 7. LAB 50 ĐƠN HÀNG · 01:45–02:20 · slide 16–18

**Sơ đồ (vẽ):**

```
Manual ─► Google Sheets (Get Row(s)) ─► Code (Each Item) ─► Switch ─┬ VIP ───────► Telegram (Quản lý)
                                                                    ├ Standard ──► Discord (Sale)
                                                                    └ Fallback ──► Telegram (dữ liệu lỗi)
```

1. **Get Row(s)** từ Sheet `DonHang` (không đặt Filter, lấy cả 50). Kiểm tra OUTPUT: **50 item**. (5')
2. **Code** (Each Item) như trên. Execute, **đối chiếu số neo**. (8')
3. **Switch** (3 cổng như mục 4). Kiểm: VIP 12 / Standard ~36 / Fallback 2. (8')
4. **Telegram (VIP):** `🌟 Đơn VIP {{ $json.maDon }} · {{ $json.khachHang }} · {{ $json.totalAmount.toLocaleString('vi-VN') }}đ · Hoa hồng {{ $json.commission }}đ`. (6')
5. **Discord (Standard):** `Đơn {{ $json.maDon }} - NV phụ trách: {{ $json.nhanVien }} - nhớ xác nhận giao hàng`. (4')
6. **Fallback → Telegram:** `⚠ Đơn {{ $json.maDon }} thiếu số tiền`. (4')

⚠ **Hậu quả cần cho học viên thấy:** *12 đơn VIP = 12 tin Telegram.* ❓ *"Muốn 1 tin tổng hợp?"* → thêm **Aggregate** hoặc Code All Items gom chuỗi trước khi gửi. Học viên nhanh làm thêm (5').

⚠ Dòng `totalAmount` trống: `|| 0` khiến ra 0 và rơi vào Standard. 🗣 *"Có đúng không? Đơn không có tiền mà báo là Standard?"* Gợi mở: thêm điều kiện Fallback cho `totalAmount` ≤ 0. **Đây là bài học về dữ liệu bẩn.**

## 8. BA LỖI + TỔNG KẾT · 02:20–02:30 · slide 19–20

| Lỗi | Phòng |
|---|---|
| Nhầm kiểu so sánh (`"10"` vs `10`) | `Number()`; đúng kiểu ở IF/Switch |
| Vòng lặp vô tận | Dùng Loop Over Items, cổng done |
| `undefined` / NaN | `Number(x) \|\| 0`; kiểm Empty trước |

**Điểm cần nhớ:** (1) nhiều item tự lặp; (2) Split Out xé, Aggregate gom; (3) Switch + **Fallback**; (4) Code: ép số, **số neo**; (5) Loop chỉ khi cần.

**Bài về nhà (slide 20):** hoàn thiện luồng 50 đơn; thêm **báo cáo tổng hợp** (tổng doanh thu, số đơn VIP) gửi 1 tin. **Chấm:** số neo khớp, dòng trống không sập, có Fallback, tên node rõ nghĩa.

**Xem trước Buổi 4:** lấy **khóa API Gemini** ở aistudio.google.com (miễn phí có hạn mức), hoặc OpenAI. ⚠ *Không dán khóa lên chat.*

---

## 9. CỨU NHANH

| Sự cố | Cách xử lý |
|---|---|
| Code báo "doesn't return items properly" | Trả `{ json: {...} }` |
| Switch ra toàn 0 hoặc toàn Fallback | Kiểu so sánh sai (chuỗi vs số) → ép `Number` trong Code |
| Telegram báo gửi quá nhanh (429) | Thêm Loop Over Items + Wait 1s |
| Số neo lệch | Kiểm dòng trống, kiểm cột `totalAmount` có dấu chấm/phẩy ngăn cách |
| Trễ giờ | Cho học viên mang lab về nhà; giữ phần Code và số neo trên lớp |
