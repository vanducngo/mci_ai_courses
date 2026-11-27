# Suất bạn Huy Minh: Báo cáo tồn kho, bán hàng · dựng từng bước

> **App:** `HV5 – Tồn kho, bán hàng (Huy Minh)` · **tài khoản B** · loại **Quy trình (Workflow)** · **demo trên lớp 10 phút**
> **Sơ đồ:** [B5_HuyMinh_TonKho_SoDo.drawio](B5_HuyMinh_TonKho_SoDo.drawio) · **Kịch bản thử:** [B5_CauThu_HV5_TonKho_HuyMinh.csv](B5_CauThu_HV5_TonKho_HuyMinh.csv)
> **Dữ liệu:** [B5_BanHang_TonKho.csv](B5_BanHang_TonKho.csv): 8 mặt hàng giả của một cửa hàng gia dụng, giống file xuất từ phần mềm bán hàng.
> Thời gian dựng lần đầu: khoảng **20 phút**. Mỗi bước có **✅ Đúng khi**.

---

## Phần 1 · Suất này dạy gì

**Nhu cầu bạn Huy Minh ghi:** *"Tổng hợp báo cáo tồn kho, báo cáo bán hàng, phân tích thị trường, so sánh báo giá."*

**Đại diện cho nhóm báo cáo số liệu:** Đặng Tấn Hoàng (KiotViet), Phạm Long, Lê Song Kim, Phùng Thị Xuân Minh, Ngô Minh Đức (KPI dùng cùng khung).

| Các suất trước           | Suất bạn Huy Minh                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------------- |
| Đọc tin nhắn, đọc Sheet | Đọc **file xuất từ phần mềm** (Excel/CSV)                                         |
| Lọc theo luật              | **Tính toán thật**: tổng, xếp hạng, số ngày tồn, so cùng kỳ, dự kiến nhập |
| AI viết tin ngắn           | AI viết **báo cáo cho chủ cửa hàng**, nhưng **không tự tính số nào**  |

**Câu chốt:** *"**Máy tính tính, AI viết.** Mọi con số trong báo cáo đều do ô Mã tính. AI chỉ chép số và viết cho dễ đọc, nên không bao giờ cộng sai."*

**3 việc bạn Huy Minh muốn → 3 quy trình riêng, không cần Agent tổng:** chạy lúc khác nhau, dữ liệu khác nhau. Làm báo cáo tồn kho trước, so sánh báo giá và phân tích thị trường làm sau theo cùng cách.

---

## Phần 2 · Sơ đồ

```
[Bắt đầu: file_ban_hang, ngay_bao_cao] → [Trình trích xuất tài liệu] → [Mã: TÍNH TỒN KHO – BÁN HÀNG] → [LLM: VIẾT BÁO CÁO] → [Đầu ra]
                                            file → chữ                    máy tính tính MỌI con số       AI chỉ viết         báo cáo

Bản tự chạy (nói, không dựng): thay Bắt đầu + Trích xuất bằng [Lịch 7h] → [HTTP đọc Google Sheet] → [Trích xuất], thay Đầu ra bằng [HTTP gửi Telegram] — đúng như bài bạn Phước
```

| Ô                             | Loại ô Dify                            | Làm gì                                                                                 | Tốn AI?                        | Bước |
| ------------------------------ | ---------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------- | ------ |
| Bắt đầu                     | **Bắt đầu**                     | Nhận file bán hàng và ngày báo cáo                                                | Không                          | 2      |
| Trình trích xuất tài liệu | **Trình trích xuất tài liệu** | File CSV → chữ                                                                         | Không                          | 3      |
| Tính tồn kho – bán hàng   | **Mã** (Python)                   | Tổng bán, top 3, lâu không bán, tồn nhiều, so cùng kỳ, mùa vụ + gợi ý nhập | **Không**                | 4      |
| Viết báo cáo                | **LLM**                            | Viết báo cáo đọc trong 1 phút                                                      | **Có (ô AI duy nhất)** | 5      |
| Đầu ra                       | **Đầu ra**                       | Trả `bao_cao`                                                                         | Không                          | 6      |

**Ô Mã tính 6 thứ:**

| Mục                       | Cách tính                                                                                                                                |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Tổng bán 30 ngày     | Cộng cột `ban_30_ngay`, so với `nam_truoc_cung_ky`                                                                                  |
| 2. Top 3 bán chạy        | Xếp theo `ban_30_ngay`                                                                                                                  |
| 3. Lâu không bán        | `ngay_bao_cao` trừ `ngay_ban_gan_nhat` từ 60 ngày trở lên                                                                         |
| 4. Tồn nhiều             | `ton_kho` chia tốc độ bán mỗi ngày (`ban_30_ngay / 30`) trên 90 ngày, hoặc không bán được gì                            |
| 5. So cùng kỳ            | Từng mặt hàng: tăng giảm bao nhiêu % so năm trước                                                                                 |
| 6. Mùa vụ, gợi ý nhập | Năm trước 30 ngày tới bán gấp từ 1,5 lần cùng kỳ → dự kiến = bán 30 ngày qua × hệ số; gợi ý nhập = dự kiến − tồn |

---

## Phần 3 · Dựng từng bước

**Nhắc lại:** chèn biến bằng phím `/`; thêm ô mới bằng **BƯỚC TIẾP THEO → + CHỌN BƯỚC TIẾP THEO**.

### Bước 1 · Tạo app (1')

**Tài khoản B** → Studio → **Tạo từ đầu** → **Quy trình** → tên `HV5 – Tồn kho, bán hàng (Huy Minh)` → Tạo.

### Bước 2 · Ô Bắt đầu: 2 biến (2')

| Tên biến        | Kiểu                     | Cài đặt                                          |
| ----------------- | ------------------------- | --------------------------------------------------- |
| `file_ban_hang` | **Tệp đơn**      | Loại: **Tài liệu**. Bắt buộc             |
| `ngay_bao_cao`  | **Văn bản ngắn** | Bắt buộc. Nhãn: `Ngày báo cáo (YYYY-MM-DD)` |

**✅ Đúng khi:** ô Bắt đầu hiện 2 biến.

### Bước 3 · Ô Trình trích xuất tài liệu (1')

Từ ô Bắt đầu → **+** → **Trình trích xuất tài liệu**. Biến đầu vào: `Bắt đầu / file_ban_hang`.

### Bước 4 · Ô Mã "Tính tồn kho – bán hàng" (6')

**Làm:**

1. Từ ô Trích xuất → **+** → **Mã**. Tên `Tính tồn kho – bán hàng`. **Python 3**.
2. **Biến đầu vào:** `noi_dung` = `Trình trích xuất tài liệu / text` · `ngay_bao_cao` = `Bắt đầu / ngay_bao_cao`.
3. **Biến đầu ra:** xóa `result`, thêm `so_lieu` (**String**).
4. Xóa mã mẫu, dán nguyên khối dưới.

**Dán:**

```python
import csv
import io
from datetime import datetime


def doc_bang(noi_dung):
    if isinstance(noi_dung, list):
        noi_dung = "\n".join(str(x) for x in noi_dung)
    text = (noi_dung or "").replace("﻿", "")
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if lines and lines[0].startswith("|"):
        data = [l for l in lines if l.replace("|", "").replace("-", "").replace(":", "").strip()]
        header = [c.strip() for c in data[0].strip("|").split("|")]
        return [dict(zip(header, [c.strip() for c in l.strip("|").split("|")])) for l in data[1:]]
    return list(csv.DictReader(io.StringIO("\n".join(lines))))


def so(x):
    return float(str(x).replace(",", ".").strip() or 0)


def ngay(s):
    s = str(s).strip()
    for f in ("%Y-%m-%d", "%d/%m/%Y"):
        try:
            return datetime.strptime(s, f)
        except ValueError:
            pass
    raise ValueError("Không đọc được ngày: " + s + " (dùng dạng 2026-11-05 hoặc 05/11/2026)")


def pt(x):
    return f"{x:+.1f}%".replace(".", ",")


def main(noi_dung: str, ngay_bao_cao: str) -> dict:
    hom_nay = ngay(ngay_bao_cao)
    hang = []
    for r in doc_bang(noi_dung):
        hang.append({
            "ten": r["ten_hang"].strip(),
            "ton": so(r["ton_kho"]),
            "ban": so(r["ban_30_ngay"]),
            "cu": so(r["nam_truoc_cung_ky"]),
            "toi": so(r["nam_truoc_30_ngay_toi"]),
            "khong_ban": (hom_nay - ngay(r["ngay_ban_gan_nhat"])).days,
        })
    if not hang:
        raise ValueError("Không đọc được mặt hàng nào: kiểm file và dòng tiêu đề")

    out = [f"NGÀY BÁO CÁO: {hom_nay.strftime('%d/%m/%Y')} | Số mặt hàng: {len(hang)}", ""]
    tong, tong_cu = sum(h["ban"] for h in hang), sum(h["cu"] for h in hang)
    out.append("1. TỔNG BÁN 30 NGÀY")
    out.append(f"- {int(tong)} sản phẩm; cùng kỳ năm trước {int(tong_cu)} ({pt((tong - tong_cu) / tong_cu * 100) if tong_cu else 'không so được'})")

    out += ["", "2. TOP 3 BÁN CHẠY (30 ngày)"]
    for i, h in enumerate(sorted(hang, key=lambda h: h["ban"], reverse=True)[:3], 1):
        out.append(f"{i}. {h['ten']}: {int(h['ban'])}")

    out += ["", "3. LÂU KHÔNG BÁN (từ 60 ngày trở lên)"]
    lau = sorted([h for h in hang if h["khong_ban"] >= 60], key=lambda h: h["khong_ban"], reverse=True)
    out += [f"- {h['ten']}: {h['khong_ban']} ngày chưa bán, tồn {int(h['ton'])}" for h in lau] or ["- Không có"]

    out += ["", "4. TỒN NHIỀU (đủ bán trên 90 ngày theo tốc độ hiện tại)"]
    ton_nhieu = []
    for h in hang:
        if h["ban"] == 0 and h["ton"] > 0:
            ton_nhieu.append(f"- {h['ten']}: tồn {int(h['ton'])}, không bán được trong 30 ngày")
        elif h["ban"] and h["ton"] / (h["ban"] / 30) > 90:
            ton_nhieu.append(f"- {h['ten']}: tồn {int(h['ton'])}, đủ bán khoảng {round(h['ton'] / (h['ban'] / 30))} ngày")
    out += ton_nhieu or ["- Không có"]

    out += ["", "5. SO CÙNG KỲ NĂM TRƯỚC (30 ngày)"]
    for h in hang:
        doi = pt((h["ban"] - h["cu"]) / h["cu"] * 100) if h["cu"] else "không so được"
        out.append(f"- {h['ten']}: {int(h['cu'])} → {int(h['ban'])} ({doi})")

    out += ["", "6. MÙA VỤ 30 NGÀY TỚI (năm trước tăng từ 1,5 lần) VÀ GỢI Ý NHẬP"]
    mua = []
    for h in hang:
        if h["cu"] and h["toi"] / h["cu"] >= 1.5:
            du_kien = round(h["ban"] * h["toi"] / h["cu"])
            he_so = f"{h['toi'] / h['cu']:.1f}".replace(".", ",")
            mua.append(f"- {h['ten']}: năm trước {int(h['cu'])} → {int(h['toi'])} (x{he_so}). "
                       f"Dự kiến bán {du_kien}, tồn {int(h['ton'])}, gợi ý nhập {max(0, du_kien - int(h['ton']))}")
    out += mua or ["- Không có"]
    out += ["", "LƯU Ý: dự kiến = bán 30 ngày qua × (năm trước 30 ngày tới / năm trước cùng kỳ). Chỉ là ước lượng theo mùa vụ năm trước."]
    return {"so_lieu": "\n".join(out)}
```

**✅ Đúng khi:** bấm **▷** ô Mã, `noi_dung` dán nguyên nội dung `B5_BanHang_TonKho.csv` (mở bằng Notepad), `ngay_bao_cao` = `2026-11-05` → đầu ra:

| Mục                | Phải ra                                                                                                               |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1. Tổng bán       | **134** sản phẩm; cùng kỳ 135 (**-0,7%**)                                                              |
| 2. Top 3            | Bình giữ nhiệt 500ml **60** · Nồi chiên không dầu 5L **40** · Máy xay sinh tố **15**      |
| 3. Lâu không bán | Quạt đứng 16 inch **77 ngày** · Bộ nồi inox 5 món **65 ngày**                                     |
| 4. Tồn nhiều      | Máy lọc không khí **~150 ngày** · Quạt đứng (không bán được) · Bộ nồi inox **~375 ngày** |
| 6. Gợi ý nhập    | Nồi chiên **68** · Quạt sưởi gốm **31** · Chăn điện đơn **15**                          |

| Gặp                                        | Sửa                                                                       |
| ------------------------------------------- | -------------------------------------------------------------------------- |
| `KeyError: 'ten_hang'` (hoặc cột khác) | Tên cột trong file khác mã. Dòng 1 phải đúng 8 cột như file mẫu |
| `could not convert string to float`       | Có ô số chứa chữ (ví dụ `40 cái`). Chỉ để số                 |
| `Không đọc được ngày`              | Ngày sai dạng. Dùng `2026-11-05` hoặc `05/11/2026`                 |

### Bước 5 · Ô LLM "Viết báo cáo" (3')

**Làm:**

1. Từ ô Mã → **+** → **LLM**. Tên `Viết báo cáo`. **Gemini Flash-Lite**.
2. **SYSTEM:** dán prompt dưới. **+ Thêm tin nhắn** → **USER**: `/` → `Tính tồn kho – bán hàng / so_lieu`.

**Dán, SYSTEM:**

```
# VAI TRÒ
Bạn là trợ lý báo cáo cho chủ cửa hàng. Viết ngắn, chủ cửa hàng đọc trên điện thoại trong 1 phút.

# QUY TẮC
- CHỈ dùng số trong SỐ LIỆU. Không tự tính thêm, không làm tròn lại, không bịa mặt hàng.
- Mục mùa vụ là ƯỚC LƯỢNG: luôn ghi "cần chủ cửa hàng quyết định số lượng nhập".
- Không dùng bảng, không dùng ký hiệu Markdown phức tạp.

# ĐỊNH DẠNG
1. Ba điều cần biết hôm nay (3 gạch đầu dòng).
2. Nên nhập thêm: mặt hàng, số lượng gợi ý, lý do.
3. Nên xả hàng: mặt hàng lâu không bán, tồn nhiều; gợi ý 1 cách cho mỗi mặt hàng (giảm giá, bán kèm, trả nhà cung cấp).
4. So cùng kỳ: một câu về mặt hàng tăng mạnh nhất, một câu về mặt hàng giảm mạnh nhất.
```

### Bước 6 · Ô Đầu ra (1')

Từ ô LLM → **+** → **Đầu ra**: `bao_cao` = `/` → `Viết báo cáo / text`.

**✅ Đúng khi:** canvas **Bắt đầu → Trích xuất → Tính tồn kho – bán hàng → Viết báo cáo → Đầu ra**. Danh sách kiểm tra = 0.

### Bước 7 · Chạy thử, xuất bản (3')

**Chạy** → tải `B5_BanHang_TonKho.csv`, ngày `2026-11-05`.

**✅ Đúng khi:** báo cáo có: nhập thêm **Nồi chiên 68, Quạt sưởi 31, Chăn điện 15**; xả hàng **Quạt đứng, Bộ nồi inox, Máy lọc không khí**; câu "cần chủ cửa hàng quyết định số lượng nhập". **Theo dõi:** chỉ 1 ô LLM; mở ô Mã thấy đúng số neo.

**Xuất bản** → **⋯ → Xuất file app (.ifpkg)** → `TaiLieu_Buoi5/App/`. Chạy tiếp các kịch bản trong [B5_CauThu_HV5_TonKho_HuyMinh.csv](B5_CauThu_HV5_TonKho_HuyMinh.csv).

---

## Phần 4 · Kịch bản trên lớp (10 phút)

> **Tài khoản B.** Mở sẵn: canvas HV5, file `B5_BanHang_TonKho.csv` trong thư mục (để kéo vào), Notepad có file đó (để sửa trực tiếp).

| Phút       | Làm                                                 | Nói                                                                                                                                                                                                                                                                                                                                                       |
| ----------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0:00–0:30  | Đọc nhu cầu                                       | *"Bạn Huy Minh ghi: báo cáo tồn kho, bán hàng, phân tích thị trường, so sánh báo giá. Huy Minh ơi, phần mềm bán hàng của bạn xuất được Excel không?"*                                                                                                                                                                          |
| 0:30–1:30  | Chiếu sơ đồ                                      | *"Bốn việc nhưng **không cần Agent tổng**: chạy lúc khác nhau, dữ liệu khác nhau, nên làm 4 quy trình riêng. Hôm nay làm báo cáo tồn kho. 5 ô, **máy tính tính, AI viết**."*                                                                                                                                       |
| 1:30–5:00  | **Chạy** với file mẫu, ngày `2026-11-05` | Mở **Theo dõi** ô Mã: *"134 sản phẩm, top 1 bình giữ nhiệt 60, quạt đứng 77 ngày chưa bán. Mọi con số do máy tính tính."* Đọc báo cáo: *"Gợi ý nhập nồi chiên 68 cái vì năm ngoái tháng tới bán gấp đôi. Đây là **ước lượng**, AI ghi rõ người quyết số lượng."*                      |
| 5:00–6:30  | **Sửa file, chạy lại**                      | Notepad: đổi tồn kho Bình giữ nhiệt từ 150 thành **500**, lưu, chạy lại. *"Bình giữ nhiệt lọt vào danh sách tồn nhiều, đủ bán 250 ngày. Dữ liệu đổi, báo cáo đổi theo, không ai phải tính lại."*                                                                                                                |
| 6:30–7:30  | **Nối với bài bạn Phước**                | *"Muốn sáng nào cũng tự có báo cáo? Thay ô Bắt đầu bằng **lịch 7h đọc Google Sheet**, thay ô Đầu ra bằng **gửi Telegram**, đúng như bài bạn Phước. Ô giữa giữ nguyên."*                                                                                                                                      |
| 7:30–8:30  | Rủi ro                                              | *"Hai điều: dữ liệu thật có tên khách, doanh thu thật thì **đổi số giả** trước khi đưa lên AI; và mục mùa vụ chỉ là gợi ý, **người quyết số lượng nhập**. Đọc thẳng phần mềm qua API thì cần chủ tài khoản cấp quyền."*                                                                        |
| 8:30–10:00 | Cùng nhóm, bước tiếp                            | *"Bạn Huy Minh: xuất file thật, đổi số giả, chép dòng tiêu đề và 5 dòng nhờ ChatGPT sửa ô Mã cho đúng tên cột. Bạn Tấn Hoàng: đây là việc 1 của bạn với file KiotViet. Bạn Phạm Long, Song Kim, Xuân Minh, Minh Đức: báo cáo số liệu, báo cáo KPI đều theo khung **ô Mã tính → AI viết** này."* |

**Rút còn 7 phút:** bỏ phần "Sửa file, chạy lại" và phần Rủi ro.

---

## Phần 5 · Nâng cao: báo cáo có biểu đồ

**Nguyên tắc:** **ô Mã vẽ** biểu đồ từ đúng các con số nó vừa tính. AI không vẽ, không chạm vào số, nên biểu đồ luôn khớp báo cáo.

|                | Cách 1 · Biểu đồ ECharts trong Dify                                                                                                                                                     | Cách 2 · Ảnh biểu đồ gửi Telegram                                                           |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Xem ở         | Kết quả chạy, khung chat, web app Dify                                                                                                                                                    | Điện thoại (Telegram)                                                                           |
| Ô Mã tạo ra | Khối chữ ` ```echarts {…} ``` `, Dify tự vẽ khi hiển thị                                                                                                                            | Link ảnh QuickChart (dịch vụ vẽ biểu đồ từ link)                                           |
| Lưu ý        | **Kiểm trước** ô Đầu ra của Quy trình có hiện biểu đồ không; chỉ hiện chữ JSON thì dùng app **Dòng trò chuyện** (ô Trả lời hiện được) hoặc cách 2 | Số liệu nằm **trong link gửi cho dịch vụ ngoài**: **chỉ dùng dữ liệu giả** |

### 5.1. Cách 1: biểu đồ ECharts (5')

**Làm:**

1. **Nhân bản** app HV5 (⋯ → Nhân bản) để giữ bản gốc. Đặt tên `HV5 – Tồn kho có biểu đồ`.
2. Ô Mã `Tính tồn kho – bán hàng`: **thêm biến đầu ra** `bieu_do` (**String**).
3. Trong mã: thêm `import json` ở dòng đầu; thay **dòng `return` cuối cùng** bằng khối dưới.

```python
    top = sorted(hang, key=lambda h: h["ban"], reverse=True)
    option = {
        "title": {"text": "Bán 30 ngày so với cùng kỳ năm trước", "left": "center"},
        "tooltip": {"trigger": "axis"},
        "legend": {"top": 30, "data": ["30 ngày qua", "Cùng kỳ năm trước"]},
        "grid": {"top": 70, "bottom": 90},
        "xAxis": {"type": "category", "data": [h["ten"] for h in top], "axisLabel": {"rotate": 30}},
        "yAxis": {"type": "value", "name": "sản phẩm"},
        "series": [
            {"name": "30 ngày qua", "type": "bar", "data": [int(h["ban"]) for h in top]},
            {"name": "Cùng kỳ năm trước", "type": "bar", "data": [int(h["cu"]) for h in top]},
        ],
    }
    bieu_do = "```echarts\n" + json.dumps(option, ensure_ascii=False) + "\n```"
    return {"so_lieu": "\n".join(out), "bieu_do": bieu_do}
```

4. Sau ô LLM, thêm ô **Mẫu** (Template) tên `Gộp báo cáo`: biến `bao_cao` = `Viết báo cáo / text`, `bieu_do` = `Tính tồn kho – bán hàng / bieu_do`. Nội dung mẫu:

```
{{ bao_cao }}

{{ bieu_do }}
```

5. Ô **Đầu ra**: `bao_cao` = `Gộp báo cáo / output`.

**✅ Đúng khi:** chạy với file mẫu, ngày `2026-11-05` → cuối báo cáo có **biểu đồ cột đôi**, 8 mặt hàng xếp từ bán chạy nhất: Bình giữ nhiệt **60** (cùng kỳ 50), Nồi chiên **40** (35), Máy xay **15** (18)… Rê chuột vào cột thấy số.

**Kẹt:** chỉ hiện một khối chữ JSON → giao diện chỗ đó không vẽ ECharts. Mở bằng **web app** của app (Điểm truy cập), hoặc chuyển phần hiển thị sang app Dòng trò chuyện, hoặc dùng cách 2.

> Đổi loại biểu đồ: `"type": "bar"` → `"line"` (đường). Biểu đồ tròn tỉ trọng bán theo mặt hàng: một series `"type": "pie"` với `data` dạng `[{"name": tên, "value": số}, …]`.

### 5.2. Cách 2: ảnh biểu đồ gửi Telegram (5')

Dùng khi đã có bản tự chạy gửi Telegram như bài bạn Phước.

**Làm:**

1. Ô Mã: thêm `import json` và `import urllib.parse` ở đầu; thêm biến đầu ra `link_bieu_do` (**String**); trước `return` thêm:

```python
    cau_hinh = {
        "type": "bar",
        "data": {
            "labels": [h["ten"] for h in top],
            "datasets": [
                {"label": "30 ngày qua", "data": [int(h["ban"]) for h in top]},
                {"label": "Cùng kỳ năm trước", "data": [int(h["cu"]) for h in top]},
            ],
        },
    }
    link_bieu_do = "https://quickchart.io/chart?w=800&h=450&c=" + urllib.parse.quote(json.dumps(cau_hinh, ensure_ascii=False))
```

   và thêm `"link_bieu_do": link_bieu_do` vào `return`. (Dòng `top = …` lấy từ khối ở 5.1.)

2. Sau ô gửi tin chữ, thêm ô **Yêu cầu HTTP** `Gửi biểu đồ`:

| Mục           | Điền                                                                                  |
| -------------- | --------------------------------------------------------------------------------------- |
| Phương thức | **POST**                                                                          |
| URL            | ENV `TELEGRAM_PHOTO_URL` (Secret) = `https://api.telegram.org/bot<TOKEN>/sendPhoto` |
| Nội dung      | **x-www-form-urlencoded**                                                         |
| `chat_id`    | ENV `TELEGRAM_CHAT_ID`                                                                |
| `photo`      | `Tính tồn kho – bán hàng / link_bieu_do`                                         |
| `caption`    | gõ chữ `Bán 30 ngày so với cùng kỳ`                                            |

**✅ Đúng khi:** Telegram nhận **ảnh biểu đồ cột** ngay sau tin báo cáo. Thử trước: dán `link_bieu_do` (lấy từ Theo dõi ô Mã) vào trình duyệt, phải ra ảnh.

> ⚠️ QuickChart là **dịch vụ bên ngoài**: số liệu nằm ngay trong link. **Chỉ dùng dữ liệu giả.** Dữ liệu thật: dùng cách 1 (vẽ trong Dify), hoặc tự cài dịch vụ vẽ biểu đồ trong công ty.

### 5.3. Nói trên lớp (1', nếu còn giờ)

*"Báo cáo vẽ được biểu đồ không? Được, và vẫn theo nguyên tắc cũ: **máy tính tính, máy tính vẽ, AI chỉ viết lời**. Biểu đồ vẽ từ đúng con số ô Mã tính, nên không bao giờ lệch với báo cáo."*
