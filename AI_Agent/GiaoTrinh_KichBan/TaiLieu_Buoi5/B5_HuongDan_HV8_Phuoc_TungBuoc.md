# Suất bạn Phước: Nhắc việc THEO GIỜ (Google Sheet + Telegram) · dựng từng bước

> **App:** `HV8+ – Nhắc việc tự động (Phước)` · **tài khoản C** · loại **Quy trình (Workflow)** · **demo trên lớp 15 phút**
> **Sơ đồ:** [B5_Phuoc_NhacViec_SoDo.drawio](B5_Phuoc_NhacViec_SoDo.drawio) · **Kịch bản thử:** [B5_CauThu_HV8_NhacViec_Phuoc.csv](B5_CauThu_HV8_NhacViec_Phuoc.csv) (kịch bản 14–24 cho bản này)
> **Dữ liệu:** [B5_CongViec_TheoGio.csv](B5_CongViec_TheoGio.csv): **336 việc giả**, mỗi ngày 6 việc lúc 08:30 · 10:00 · 11:30 · 14:00 · 15:30 · 17:00, **từ 06/11/2026 đến 31/12/2026**, 4 người (Lan, Hải, Tuấn, Minh). Demo ngày nào, giờ nào trong khoảng đó cũng có việc sắp đến hạn.
> Thời gian dựng lần đầu: khoảng **45 phút**. Mỗi bước có **✅ Đúng khi**: chưa thấy đúng thì dừng, chưa làm tiếp.
> Bản đơn giản (tải file lên, nhắc theo ngày, không Sheet, không Telegram) ở **Phụ lục**.

---

## Phần 1 · Suất này dạy gì

**Nhu cầu bạn Phước ghi:** *"Nhắc việc, quản lý quy trình, trợ lý ảo."*

**Đại diện cho:** Nguyễn Ngọc Nam (tổng kết tiến độ cuối chiều), Đặng Tấn Hoàng (bài nội quy đúng 8h), và bất kỳ ai cần một việc **tự chạy theo giờ**.

| D0, Khoa (Chatbot) | Suất bạn Phước (Quy trình) |
|---|---|
| Có **Agent tổng** chia việc | **Không cần Agent tổng**: một loại việc, chạy một đường |
| Người hỏi thì bot mới trả lời | **Tự chạy mỗi giờ**, đọc **Google Sheet**, gửi **Telegram**. Lần đầu lớp thấy chạy thật |
| Nhiều ô AI | **Chỉ 1 ô AI**. Lọc theo giờ là phép tính → **ô Mã**. Giờ nào không có việc thì ô **NẾU** chặn lại, **không gọi AI, không gửi tin** |

**Mỗi lần chạy nhắc 3 nhóm:**
- **Đến hạn trong 1 giờ tới**: việc cần làm ngay, đưa lên đầu.
- **Quá hạn trong 24 giờ qua**: vừa trễ, còn kịp xử lý.
- **Còn lại hôm nay**: để biết trước.

Việc trễ lâu hơn 24 giờ **không** nhắc mỗi giờ (để dành cho bản tổng hợp 8h sáng), nếu không thì tin nào cũng dài.

**Câu nối với bạn Nam:** *"Trợ lý của bạn Nam ghi việc 'thứ Sáu gọi khách' nhưng không tự nhắn được. Đây là phần còn thiếu: mỗi giờ tự đọc danh sách việc và tự nhắc."*

**Câu chốt:** *"Không phải việc nào cũng cần nhiều Agent. Việc này 1 ô AI là đủ, và giờ nào không có việc thì không tốn cả ô AI đó."*

---

## Phần 2 · Sơ đồ

```
[Kích hoạt theo lịch: mỗi giờ] → [HTTP: ĐỌC GOOGLE SHEET] → [Trình trích xuất tài liệu] → [Mã: LỌC VIỆC THEO GIỜ] → [NẾU co_viec = co]
   tự chạy, không ai bấm          Google trả 1 FILE .csv       file → chữ                    máy tính lọc, đếm          ├─ có    → [LLM: SOẠN TIN] → [HTTP: GỬI TELEGRAM] → [Đầu ra]
                                                                                                                         └─ không → [Đầu ra: "Không có việc, không gửi"]  (không tốn AI)

Biến môi trường (ENV): SHEET_URL (Secret) · TELEGRAM_SEND_URL (Secret) · TELEGRAM_CHAT_ID · NGAY_THU
```

**Bản đồ: ô trên sơ đồ ↔ ô trên Dify**

| Ô trên sơ đồ | Loại ô Dify | Làm gì | Tốn AI? | Bước |
|---|---|---|---|---|
| *(nơi để dữ liệu)* | **Google Sheet** (ngoài Dify) | Danh sách việc cả đội cùng sửa | — | 1 |
| *(bot gửi tin)* | **Bot Telegram** (ngoài Dify) | Nhận tin từ Dify, đưa tới điện thoại | — | 2 |
| Kích hoạt theo lịch | **Kích hoạt theo lịch** (Schedule) | Mỗi giờ tự chạy | Không | 4 |
| Đọc Google Sheet | **Yêu cầu HTTP** GET | Tải danh sách việc. Google trả về **file** `.csv` (ở `files`, không ở `body`) | Không | 5 |
| Trình trích xuất tài liệu | **Trình trích xuất tài liệu** | Biến file `.csv` thành chữ | Không | 5b |
| Lọc việc theo giờ | **Mã** (Python) | Bỏ việc đã xong; chia 3 nhóm; gom theo người; báo `co_viec` | **Không** | 6 |
| Có việc không? | **NẾU/NGƯỢC LẠI** | Không có việc → dừng, không gọi AI | Không | 6b |
| Soạn tin nhắc | **LLM** | Viết tin cho quản lý + tin riêng từng người | **Có (ô AI duy nhất)** | 7 |
| Gửi Telegram | **Yêu cầu HTTP** POST | Gọi `sendMessage` của Telegram | Không | 8 |
| 2 ô Đầu ra | **Đầu ra** | Ghi kết quả vào Nhật ký | Không | 8 |

---

## Phần 3 · Dựng từng bước

**Thứ tự:** chuẩn bị **2 thứ ngoài Dify** trước (Google Sheet, bot Telegram), rồi mới vào Dify.
**Nhắc lại:** chèn biến bằng phím `/`, biến đúng hiện thành **nhãn màu**; thêm ô mới bằng **BƯỚC TIẾP THEO → + CHỌN BƯỚC TIẾP THEO**; chèn ô vào giữa 2 ô thì rê lên **dây** → bấm **+**.

### Bước 1 · Kết nối Google Sheet: tạo tab dữ liệu và lấy link CSV (8')

Dify đọc Sheet bằng **một đường link xuất CSV**, không cần đăng nhập Google trong Dify.

**Làm:**
1. Mở Google Sheet (dùng lại Sheet đã có, hoặc [sheets.new](https://sheets.new)). Tạo tab mới (dấu **+** góc dưới trái), đặt tên tab **`CongViecGio`**.
2. **Định dạng cột hạn TRƯỚC khi dán:** bấm chữ **D** trên đầu cột → menu **Định dạng** → **Số** → **Văn bản thuần túy** (Plain text).
3. Mở `B5_CongViec_TheoGio.csv` bằng **Notepad** → `Ctrl+A`, `Ctrl+C` → về Sheet, bấm ô **A1** của tab `CongViecGio` → `Ctrl+V`. Cả dòng dồn vào cột A: bấm nút **Tách văn bản thành cột** → **Dấu phẩy**.
4. **Chia sẻ** → **Quyền truy cập chung** → **Bất kỳ ai có đường liên kết** → **Người xem** → **Xong**.
5. Lấy **ID của Sheet** (đoạn giữa `/d/` và `/edit` trên thanh địa chỉ), ghép vào link dưới, lưu Notepad. ⚠️ **Không dùng link chia sẻ** `…/edit?usp=sharing`: link đó mở trang web, Dify sẽ nhận HTML.

```
https://docs.google.com/spreadsheets/d/<ID>/gviz/tq?tqx=out:csv&sheet=CongViecGio&headers=1
```

**✅ Đúng khi:**
- Tab `CongViecGio` có **337 dòng** (1 tiêu đề + 336 việc), dòng 2 là `V001 · Gọi xác nhận đơn hàng khách K-100 · Lan · 2026-11-06 08:30 · Chưa làm`, dòng cuối là `V336 … 2026-12-31 17:00`.
- Dán link vào trình duyệt → hiện (hoặc tải về) chữ dạng `"ma_viec","cong_viec",...`, cột hạn đúng dạng **`2026-11-06 08:30`**.

**Vì sao phải định dạng cột D là văn bản:** để Google tự nhận là ngày giờ, nó có thể xuất ra kiểu Mỹ `11/6/2026 8:30:00`. Ô Mã đọc sai ngày hoặc không đọc được. Đây là lỗi nguy hiểm nhất của bài.

> ⚠️ **"Bất kỳ ai có đường liên kết"**: ai có link đều đọc được. **Chỉ dùng dữ liệu giả.** Dữ liệu thật dùng cổng Apps Script có khóa ([B5_HuongDan_D0_NangCap_GoogleSheet.md](B5_HuongDan_D0_NangCap_GoogleSheet.md)) hoặc cổng tra cứu Buổi 4.

---

### Bước 2 · Kết nối Telegram: tạo bot và lấy chat_id (7')

**Làm:**
1. **Tạo bot MỚI** (đừng dùng lại bot Buổi 3 đang gắn ô Kích hoạt Telegram): Telegram → **@BotFather** (tích xanh) → `/newbot` → tên `Nhắc việc – Demo` → username không dấu, kết thúc bằng `bot` → **lưu token** vào Notepad.
2. Mở bot vừa tạo → bấm **Start** → nhắn `xin chào`.
3. Trên trình duyệt, mở `https://api.telegram.org/bot<TOKEN>/getUpdates` (thay `<TOKEN>`).
4. Tìm `"chat":{"id":123456789` → con số đó là **chat_id**. Lưu Notepad.

**✅ Đúng khi:** Notepad có **token** và **chat_id**.

| Gặp | Sửa |
|---|---|
| `"result":[]` | Chưa nhắn bot. Nhắn lại, tải lại trang |
| `409 Conflict` | Bot đang gắn webhook (bot cũ Buổi 3). Tạo bot mới |
| `404` | Token sai hoặc thiếu chữ `bot` trước token |

> ⚠️ **Tạm dừng chia sẻ màn hình** khi mở `getUpdates` và khi dán token. Lỡ lộ: @BotFather → `/revoke`.
> Gửi vào **nhóm**: thêm bot vào nhóm, nhắn `/start@<username_bot>`, mở lại `getUpdates`; chat_id nhóm là số **âm** (`-100…`).

---

### Bước 3 · Tạo app và 4 biến môi trường (4')

**Làm:**
1. **Tài khoản C** → Studio → **Tạo từ đầu** → **Quy trình** → tên `HV8+ – Nhắc việc tự động (Phước)`.
2. Nút **ENV** → **+ Thêm** 4 biến:

   | Tên | Kiểu | Giá trị |
   |---|---|---|
   | `SHEET_URL` | **Secret** | link CSV ở Bước 1 (có `sheet=CongViecGio`) |
   | `TELEGRAM_SEND_URL` | **Secret** | ghép sẵn trong Notepad: `https://api.telegram.org/bot<TOKEN>/sendMessage` (thay `<TOKEN>` bằng token ở Bước 2). **Không** để token dạng chữ ở bất kỳ ô nào trên canvas |
   | `TELEGRAM_CHAT_ID` | String | chat_id ở Bước 2 |
   | `NGAY_THU` | String | **Thời điểm giả lập** để demo khớp số neo: `2026-11-06 09:00`. Chạy thật đổi thành `bay_gio` |

**✅ Đúng khi:** bảng ENV có 4 dòng, 2 dòng Secret bị che `•••`.

> Biến `NGAY_THU` nhận: `bay_gio` (giờ thật, giờ Việt Nam) · một thời điểm `2026-11-06 09:00` hoặc `06/11/2026 09:00` · hoặc chỉ ngày `2026-11-06` (coi là 00:00).

---

### Bước 4 · Ô Kích hoạt theo lịch (2')

**Làm:**
1. Xóa ô **Bắt đầu** có sẵn (chọn ô → Delete).
2. Chuột phải chỗ trống → **Thêm khối** → nhóm **Kích hoạt** → **Kích hoạt theo lịch** (Schedule).
3. Cài: tần suất **Hằng giờ** (Hourly), phút `00`, múi giờ **Asia/Ho_Chi_Minh**.
   - Muốn chỉ chạy giờ hành chính: chọn chế độ **Cron**, nhập `0 8-17 * * *` (mỗi giờ đúng, từ 8h đến 17h).

**✅ Đúng khi:** ô đầu canvas là Kích hoạt theo lịch, hiện chạy mỗi giờ, Asia/Ho_Chi_Minh.

> Giao diện ô lịch có thể khác (Hằng giờ / Hằng ngày / Cron). **GV kiểm trước** có lựa chọn nào trên tài khoản của mình.

---

### Bước 5 · Ô Yêu cầu HTTP "Đọc Google Sheet" (2')

**Làm:** từ ô Kích hoạt → **+** → **Yêu cầu HTTP**. Tên `Đọc Google Sheet`.

| Mục | Điền |
|---|---|
| Phương thức | **GET** |
| URL | gõ `/` → **ENV / SHEET_URL** (chỉ một nhãn) |
| Header, Tham số, Nội dung | để trống |

**✅ Đúng khi:** bấm **▷** → `status_code` = **200**, **`body` rỗng** và **`files` có 1 file `.csv`**.

> **Vì sao `body` rỗng mà vẫn đúng:** Google gửi kèm header `content-disposition: attachment; filename="data.csv"` ("đây là file tải về"). Dify lưu thành **file** ở `files`. Vì vậy cần ô Trình trích xuất tài liệu ở Bước 5b.

| Gặp | Sửa |
|---|---|
| `body` là trang HTML (`<html…`) **dù Sheet đã chia sẻ** | **Hay gặp nhất:** `SHEET_URL` là link chia sẻ `…/edit?usp=sharing`. Dùng link CSV ở Bước 1 |
| `body` HTML có chữ "Sign in" | Sheet chưa chia sẻ "Bất kỳ ai có đường liên kết" |
| URL hiện chữ thường thay vì nhãn | Gõ `/` rồi chọn biến |

### Bước 5b · Ô Trình trích xuất tài liệu (1')

**Làm:** từ ô Đọc Google Sheet → **+** → **Trình trích xuất tài liệu**. **Biến đầu vào:** `/` → `Đọc Google Sheet / files`.

**✅ Đúng khi:** bấm **▷** → `text` có các dòng `ma_viec, cong_viec, …` (có thể dạng bảng có dấu `|`, ô Mã đọc được cả hai dạng).

---

### Bước 6 · Ô Mã "Lọc việc theo giờ" (5')

**Làm:**
1. Từ ô Trình trích xuất → **+** → **Mã**. Tên `Lọc việc theo giờ`. **Python 3**.
2. **Biến đầu vào:** `noi_dung` = `Trình trích xuất tài liệu / text` · `ngay_hom_nay` = `ENV / NGAY_THU`.
3. **Biến đầu ra:** xóa `result`, thêm **2 biến**: `danh_sach_nhac` (**String**) và `co_viec` (**String**).
4. Xóa mã mẫu, dán nguyên khối dưới.

**Dán:**
```python
import csv
import io
from datetime import datetime, timedelta, timezone


def doc_bang(noi_dung):
    if isinstance(noi_dung, list):  # Trình trích xuất nhận danh sách file thì trả danh sách chữ
        noi_dung = "\n".join(str(x) for x in noi_dung)
    text = (noi_dung or "").replace("﻿", "")
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if lines and lines[0].startswith("|"):
        data = [l for l in lines if l.replace("|", "").replace("-", "").replace(":", "").strip()]
        header = [c.strip() for c in data[0].strip("|").split("|")]
        return [dict(zip(header, [c.strip() for c in l.strip("|").split("|")])) for l in data[1:]]
    return list(csv.DictReader(io.StringIO("\n".join(lines))))


def thoi_diem(s, chi_ngay_la_cuoi_ngay=True):
    s = str(s).strip()
    for f in ("%Y-%m-%d %H:%M", "%d/%m/%Y %H:%M"):
        try:
            return datetime.strptime(s, f)
        except ValueError:
            pass
    for f in ("%Y-%m-%d", "%d/%m/%Y"):
        try:
            d = datetime.strptime(s, f)
            return d.replace(hour=23, minute=59) if chi_ngay_la_cuoi_ngay else d
        except ValueError:
            pass
    raise ValueError("Không đọc được thời điểm: " + s + " (dùng dạng 2026-11-06 09:00)")


def khoang(phut):
    phut = int(round(phut))
    return f"{phut} phút" if phut < 60 else f"{phut // 60} giờ {phut % 60} phút"


def main(noi_dung: str, ngay_hom_nay: str) -> dict:
    gia_tri = (ngay_hom_nay or "").strip().lower()
    if gia_tri and gia_tri not in ("bay_gio", "hom_nay"):
        bay_gio = thoi_diem(ngay_hom_nay, chi_ngay_la_cuoi_ngay=False)
    else:
        n = datetime.now(timezone(timedelta(hours=7)))
        bay_gio = datetime(n.year, n.month, n.day, n.hour, n.minute)
    cuoi_ngay = bay_gio.replace(hour=23, minute=59)

    if "<html" in str(noi_dung or "")[:500].lower():
        raise ValueError("Không đọc được Sheet: chưa chia sẻ 'Bất kỳ ai có đường liên kết' hoặc SHEET_URL không phải link CSV")
    rows = doc_bang(noi_dung)
    if not rows:
        raise ValueError("Không đọc được dòng nào từ Sheet: kiểm ô HTTP có file .csv không, ô Mã có lấy Trình trích xuất / text không")

    ten_nhom = ["ĐẾN HẠN TRONG 1 GIỜ TỚI", "QUÁ HẠN (trong 24 giờ qua)", "CÒN LẠI HÔM NAY"]
    nhom = {t: [] for t in ten_nhom}
    theo_nguoi = {}
    for r in rows:
        if r["trang_thai"].strip().lower() in ("xong", "hoàn thành", "done"):
            continue
        han = thoi_diem(r["han_chot"])
        phut = (han - bay_gio).total_seconds() / 60
        if -24 * 60 <= phut < 0:
            loai, ghi = ten_nhom[1], f"trễ {khoang(-phut)}"
        elif 0 <= phut <= 60:
            loai, ghi = ten_nhom[0], f"còn {khoang(phut)}"
        elif phut > 60 and han <= cuoi_ngay:
            loai, ghi = ten_nhom[2], f"lúc {han.strftime('%H:%M')}"
        else:
            continue
        nguoi = r["nguoi_phu_trach"].strip()
        dong = f"{r['ma_viec']} | {r['cong_viec']} | hạn {han.strftime('%d/%m %H:%M')} | {ghi} | {r['trang_thai']}"
        nhom[loai].append((han, nguoi, dong))
        theo_nguoi.setdefault(nguoi, []).append((ten_nhom.index(loai), han, f"[{loai}] {dong}"))

    tong = sum(len(v) for v in nhom.values())
    out = [f"THỜI ĐIỂM: {bay_gio.strftime('%d/%m/%Y %H:%M')}", "", "A. TỔNG HỢP CHO QUẢN LÝ"]
    for loai in ten_nhom:
        out.append(f"{loai}: {len(nhom[loai])} việc")
        for han, nguoi, dong in sorted(nhom[loai]):
            out.append(f"  - {nguoi}: {dong}")
    out += ["", "B. THEO TỪNG NGƯỜI"]
    if not tong:
        out.append("Không có việc nào cần nhắc.")
    for nguoi, ds in theo_nguoi.items():
        out.append(f"{nguoi} ({len(ds)} việc)")
        out += [f"  - {d}" for _, _, d in sorted(ds)]
    return {"danh_sach_nhac": "\n".join(out), "co_viec": "co" if tong else "khong"}
```

**✅ Đúng khi:** chạy ô HTTP, ô Trích xuất trước, rồi bấm **▷** ô Mã với `NGAY_THU` = `2026-11-06 09:00` → đầu ra:
- `ĐẾN HẠN TRONG 1 GIỜ TỚI: 1 việc`: **V002** Hải, Gửi báo giá cho khách K-101, còn 60 phút
- `QUÁ HẠN (trong 24 giờ qua): 1 việc`: **V001** Lan, Gọi xác nhận đơn hàng khách K-100, trễ 30 phút
- `CÒN LẠI HÔM NAY: 3 việc`: **V003** Tuấn lúc 11:30 · **V005** Lan lúc 15:30 · **V006** Hải lúc 17:00 (V004 đã Xong bị bỏ)
- `co_viec` = `co`

Số neo các thời điểm khác: xem kịch bản 14–19 trong file CSV thử.

| Gặp | Sửa |
|---|---|
| `Không đọc được Sheet` | Sheet chưa chia sẻ, hoặc `SHEET_URL` sai |
| `Không đọc được dòng nào từ Sheet` | `noi_dung` đang chọn `Đọc Google Sheet / body` (rỗng). Chọn `Trình trích xuất tài liệu / text` |
| `KeyError: 'trang_thai'` | Tên cột trên Sheet khác mã. Dòng 1 phải đúng: `ma_viec, cong_viec, nguoi_phu_trach, han_chot, trang_thai` |
| `Không đọc được thời điểm` | Ô hạn trên Sheet hoặc `NGAY_THU` sai dạng. Dùng `2026-11-06 09:00` hoặc `bay_gio` |
| Thiếu biến `co_viec` ở ô sau | Biến đầu ra chưa thêm đủ 2 biến |

### Bước 6b · Ô NẾU/NGƯỢC LẠI "Có việc không?" (2')

**Làm:** từ ô Mã → **+** → **NẾU/NGƯỢC LẠI** (IF/ELSE). Tên `Có việc không?`.
- **NẾU:** `Lọc việc theo giờ / co_viec` · **là** (is) · `co`
- Nhánh **NẾU** → làm tiếp Bước 7.
- Nhánh **NGƯỢC LẠI** → **+** → **Đầu ra**: thêm biến `ket_qua`, giá trị gõ `/` → chọn **`Lọc việc theo giờ / danh_sach_nhac`** (lúc không có việc, biến này đã chứa dòng *"Không có việc nào cần nhắc."*).

> Ô **Đầu ra** chỉ chọn được **biến của ô khác**, không gõ chữ tự do được. Muốn câu chữ riêng thì chèn ô **Mẫu** (Template) trước, gõ câu vào ô Mẫu, rồi Đầu ra chọn `Mẫu / output`. Không cần thiết cho bài này.

**✅ Đúng khi:** ô NẾU có 2 chấm ra; nhánh NGƯỢC LẠI đã nối ô Đầu ra.

> **Vì sao cần:** chạy mỗi giờ thì có nhiều giờ không có việc (buổi tối, ngày đã xong hết). Không chặn thì vẫn gọi AI và gửi một tin "không có việc" mỗi giờ: tốn lượt, làm phiền. Ô NẾU **không tốn AI**.

---

### Bước 7 · Ô LLM "Soạn tin nhắc" (3')

**Làm:**
1. Từ nhánh **NẾU** → **+** → **LLM**. Tên `Soạn tin nhắc`. **Gemini Flash-Lite**, mức suy nghĩ thấp nhất.
2. **SYSTEM:** dán prompt dưới.
3. **+ Thêm tin nhắn** → ô **USER**: `/` → `Lọc việc theo giờ / danh_sach_nhac`.

**Dán, SYSTEM:**
```
# VAI TRÒ
Bạn soạn tin nhắc việc theo giờ cho một nhóm làm việc. Giọng lịch sự, ngắn gọn, không trách móc.

# QUY TẮC
- CHỈ dùng thông tin trong danh sách được đưa. Không thêm việc, không đổi giờ hạn, không đổi người phụ trách.
- Không tự tính lại số phút; dùng đúng con số trong danh sách.
- Đây là tin Telegram: chỉ dùng chữ thường và xuống dòng, KHÔNG dùng ký hiệu Markdown (*, #, |), tối đa 1200 ký tự.

# ĐỊNH DẠNG
Dòng đầu: "⏰ Nhắc việc lúc <giờ> ngày <ngày>".
Phần 1 – Cho quản lý, theo thứ tự: việc ĐẾN HẠN TRONG 1 GIỜ TỚI (làm ngay), việc QUÁ HẠN, rồi số việc CÒN LẠI HÔM NAY.
Phần 2 – Riêng từng người: mỗi người một khối, bắt đầu bằng "Gửi <tên>:", tối đa 4 dòng, việc gấp nhất lên đầu.
```

**✅ Đúng khi:** ô USER có nhãn màu `danh_sach_nhac`.

---

### Bước 8 · Ô Yêu cầu HTTP "Gửi Telegram" và ô Đầu ra (4')

**Làm:** từ ô LLM → **+** → **Yêu cầu HTTP**. Tên `Gửi Telegram`.

| Mục | Điền |
|---|---|
| Phương thức | **POST** |
| URL | chỉ chèn đúng một nhãn **ENV / TELEGRAM_SEND_URL** (bấm nút **`{x}`** hoặc gõ `/` rồi chọn). Không gõ thêm gì. ⚠️ Đừng gõ tay `https://…` vào ô: dấu `/` mở bảng chọn biến và làm mất ký tự; token cũng sẽ lộ khi chia sẻ màn hình, xuất file app |
| Nội dung (Body) | **x-www-form-urlencoded** |
| Khóa `chat_id` | `/` → **ENV / TELEGRAM_CHAT_ID** |
| Khóa `text` | `/` → **Soạn tin nhắc / text** |

Từ ô Gửi Telegram → **+** → **Đầu ra**: biến `trang_thai` = `/` **Gửi Telegram / status_code**.

**✅ Đúng khi:** canvas: **Lịch → Đọc Google Sheet → Trích xuất → Lọc việc theo giờ → Có việc không?** → (NẾU) **Soạn tin nhắc → Gửi Telegram → Đầu ra** / (NGƯỢC LẠI) **Đầu ra**. Danh sách kiểm tra = **0**.

| Gặp | Nguyên nhân | Sửa |
|---|---|---|
| `url should start with http:// or https://` (lỗi ngay, chưa gọi Telegram) | **Hay gặp nhất:** gõ tay `https://`, dấu `/` mở bảng chọn biến nên bị mất; hoặc có dấu cách đầu URL; hoặc nhãn biến đứng đầu URL | Xóa sạch ô URL, **dán** phần chữ, chèn biến bằng nút `{x}`. Hoặc cách chắc nhất: tạo ENV `TELEGRAM_SEND_URL` (Secret) = `https://api.telegram.org/bot<TOKEN>/sendMessage` ghép sẵn trong Notepad, ô URL chỉ chèn đúng nhãn đó |
| `404 Not Found` | URL sai: thiếu `bot`, có dấu cách, token dán từ Word | Gõ lại URL; dán token qua Notepad |
| `401 Unauthorized` | Token sai hoặc đã `/revoke` | Lấy token mới |
| `400 chat not found` | chat_id sai, chưa bấm Start với bot | Bấm Start, lấy lại chat_id |
| `400` khác | `text` hiện chữ thường thay vì nhãn | Gõ `/` rồi chọn biến |

---

### Bước 9 · Chạy thử, hẹn giờ, xuất bản (6')

1. **Chạy thử ngay** với `NGAY_THU` = `2026-11-06 09:00`. **GV kiểm trước**: Dify có cho chạy tay quy trình bắt đầu bằng ô lịch không; không có thì dùng ý 4.
2. **✅ Đúng khi:** Telegram nhận `⏰ Nhắc việc lúc 09:00 ngày 06/11/2026`: **1 việc đến hạn trong 1 giờ (V002 Hải) · 1 quá hạn (V001 Lan) · 3 còn lại hôm nay**, các khối Gửi Lan / Hải / Tuấn. Không có ký hiệu `* # |`. Đầu ra `trang_thai` = **200**.
3. Đổi `NGAY_THU` = `2026-11-05 20:00` (trước ngày có dữ liệu) → chạy → đi nhánh **NGƯỢC LẠI**: **không có tin Telegram**, Theo dõi **không có ô LLM nào chạy**.
4. **Thử lịch thật:** `NGAY_THU` = `bay_gio`; ô lịch đặt **Hằng giờ, phút = phút hiện tại + 3** (ví dụ bây giờ 10:47 thì chọn phút 50) → **Xuất bản**. Bản nháp trên canvas không tự chạy; chỉ bản đã xuất bản chạy theo lịch.
5. Sau 3 phút: có tin, dòng đầu là giờ thật. **Nhật ký** có một lần chạy do lịch kích hoạt. Sau đó nó tự chạy lại mỗi giờ ở phút đó.
6. **Đặt lại cho buổi học:** `NGAY_THU` = `2026-11-06 09:00`, lịch về phút `00` → **Xuất bản lại**. Chụp ảnh tin Telegram làm dự phòng.
7. **Xuất file app (.ifpkg)** → `TaiLieu_Buoi5/App/`. Người nhập lại phải tự điền 4 biến ENV.

> 💰 **Hạn mức:** chạy mỗi giờ 8h–17h = 10 lần/ngày, nhưng **chỉ những giờ có việc mới gọi AI**. Sau buổi demo, nếu không dùng nữa thì **tắt lịch hoặc gỡ xuất bản**, kẻo app chạy mỗi giờ tới hết năm 2026 (dữ liệu kéo tới 31/12).

Chạy tiếp các kịch bản 14–24 trong [B5_CauThu_HV8_NhacViec_Phuoc.csv](B5_CauThu_HV8_NhacViec_Phuoc.csv).

---

## Phần 4 · Kịch bản trên lớp (15 phút)

> **Chạy trên tài khoản C.** Mở sẵn: tab `CongViecGio` trên Google Sheet, **Telegram Desktop** để chia sẻ màn hình, điện thoại. ENV `NGAY_THU` = `2026-11-06 09:00`. **Không bấm hiện giá trị Secret** khi chia sẻ màn hình.

| Phút | Làm | Nói |
|---|---|---|
| 0:00–0:30 | Đọc nhu cầu | *"Bạn Phước ghi: nhắc việc, quản lý quy trình. Và bạn Nam hỏi: thứ Sáu ai nhắc mình? Suất này trả lời cả hai."* |
| 0:30–2:00 | Chiếu sơ đồ | *"**Không có Agent tổng**, chỉ **1 ô AI**. Lọc việc theo giờ là phép tính, để ô Mã làm. Và có một ô NẾU: giờ nào không có việc thì dừng luôn, **không gọi AI, không gửi tin**."* |
| 2:00–4:00 | Mở Google Sheet | *"Danh sách việc của cả đội tới hết năm nằm ở đây, ai cũng sửa được."* Chỉ: **cột hạn để dạng văn bản**, link "ai có link cũng xem" **chỉ cho dữ liệu giả**. |
| 4:00–5:30 | Mở canvas, mở ENV | *"Link Sheet và mã bot để ở **biến bí mật**. Biến NGAY_THU để thầy giả lập 9h sáng ngày 6/11, cho kết quả lúc nào cũng giống nhau."* |
| 5:30–8:30 | **Chạy thử** | Telegram Desktop: tin về. *"1 việc đến hạn trong 1 giờ tới, Hải gửi báo giá; 1 việc vừa trễ 30 phút, Lan gọi khách; 3 việc còn lại trong ngày. Và tin riêng cho từng người."* Mở **Theo dõi**: chỉ 1 ô LLM. |
| 8:30–10:00 | **Dữ liệu sống** | Sửa Sheet: V002 → `Xong`. Chạy lại. *"Hải vừa làm xong, tin sau tự bỏ việc đó. Không ai tải file lại."* |
| 10:00–11:00 | **Giờ không có việc** | `NGAY_THU` = `2026-11-05 20:00`, chạy. *"Không có tin nào. Mở Theo dõi: dừng ở ô NẾU, ô AI không chạy. Đó là cách tiết kiệm."* |
| 11:00–12:00 | **Hẹn giờ thật** | `NGAY_THU` = `bay_gio`, lịch **Hằng giờ, phút = hiện tại + 3**, **Xuất bản**. *"3 phút nữa điện thoại thầy rung, với giờ thật hôm nay."* Nói tiếp; rung thì giơ cho lớp xem. |
| 12:00–13:30 | Rủi ro | *"Ba điều: link Sheet công khai chỉ cho dữ liệu giả; cột ngày giờ để dạng văn bản, không thì Google đổi kiểu Mỹ, lọc sai mà không báo lỗi; và quy ước trạng thái cố định: 'Xong', đừng lúc 'xong rồi', lúc 'ok'."* |
| 13:30–15:00 | Bước tiếp, cùng nhóm | *"Bạn Phước: chuyển danh sách việc của đội sang Google Sheet đúng 5 cột, hạn có cả giờ. Bạn Nam: tổng kết cuối chiều là app này, chạy lúc 17h; nếu trợ lý của bạn ghi việc vào cùng Sheet, thứ Sáu sẽ tự được nhắc. Bạn Tấn Hoàng: bài nội quy đúng 8h vào nhóm Telegram cũng là khung này."* |

**Rút còn 10 phút:** bỏ "Dữ liệu sống" và "Giờ không có việc"; phần Rủi ro chỉ nói ý định dạng ngày giờ.
**Tin không về:** Nhật ký → ô Gửi Telegram → `status_code`, đối chiếu bảng Kẹt ở Bước 8. Không kịp sửa: chiếu ảnh đã chụp.
**Sau buổi học:** tắt lịch hoặc gỡ xuất bản HV8+.

---

## Phụ lục · Bản đơn giản: tải file lên, nhắc theo ngày

Dành cho học viên **chưa có Google Sheet hoặc bot Telegram**. App `HV8 – Nhắc việc (Phước)` ở tài khoản B. Dữ liệu [B5_CongViec.csv](B5_CongViec.csv) (8 việc, hạn chỉ có ngày). Kịch bản thử 1–13 trong file CSV.

```
[Bắt đầu: file_cong_viec, ngay_hom_nay] → [Trình trích xuất tài liệu] → [Mã: LỌC VIỆC ĐẾN HẠN] → [LLM: SOẠN TIN NHẮC] → [Đầu ra: tin_nhac]
```

| Ô | Cài đặt |
|---|---|
| **Bắt đầu** | `file_cong_viec`: **Tệp đơn**, Tài liệu, bắt buộc · `ngay_hom_nay`: **Văn bản ngắn**, không bắt buộc (trống = hôm nay) |
| **Trình trích xuất tài liệu** | Đầu vào `Bắt đầu / file_cong_viec` |
| **Mã** | Mã **theo ngày** trong [B5_DungSan_Demo.md](B5_DungSan_Demo.md), mục HV8 (nhóm TRỄ HẠN / HÔM NAY / SẮP ĐẾN HẠN 2 ngày). Biến ra `danh_sach_nhac` |
| **LLM** | Prompt Bước 7, đổi dòng đầu thành `📋 Nhắc việc ngày <ngày>` và các nhóm theo ngày |
| **Đầu ra** | `tin_nhac` = `Soạn tin nhắc / text` |

**Chạy:** tải `B5_CongViec.csv`, gõ `2026-11-05` → **3 trễ · 1 hôm nay · 2 sắp đến hạn**.
