# n8n · Buổi 3 · Kịch bản đầy đủ (cách dạy mới: "xem cả flow trước, rồi đi từng node")

> **Học Viện Đào Tạo Công Nghệ MCI Việt Nam** · Khóa **n8n Mastery** · Giảng viên: **Văn Đức Ngọ**
> **Slide:** `n8n - Buổi 3.pdf` (20 trang) · **Thời lượng:** 150 phút (giải lao 10') · **Workflow xuyên buổi:** `03_DonHang`
> **Trạng thái:** viết 02/12/2026, sửa 03/12/2026 sau khi chạy thử trên n8n 2.48.7 (dữ liệu CSV, chưa nối dịch vụ thật), **chưa dạy thử**. Mọi thời lượng là **ước lượng**.
> 📂 **Dựng và demo:** `n8n_B3_HuongDan_Dung_Demo_03DonHang.md` (có PDF) · file import `DuAn_CuaHang/WorkflowMau/03_DonHang_Mau.json` · sơ đồ `So_do_03DonHang.pdf`. Chỗ nào khác nhau thì theo tài liệu dựng và demo.
> Ký hiệu: 🗣 lời thoại · 🖥 thao tác · ❓ hỏi lớp · ⚠ điểm hay vướng / hiệu chỉnh slide · ✅ kiểm tra · ➡ chuyển ý · ⏩ co giãn · 🧪 thử phá (học viên tự làm) · 🌏 ngoài đời · `[chưa kiểm chứng]` điều chưa thấy trên máy thật (gom ở Phụ lục H)

---

# PHẦN 0 · ĐỌC TRƯỚC (giảng viên, 10 phút)

## 0.1. Ý tưởng của cách dạy mới

Hai buổi đầu dạy kiểu **"xây từng viên gạch"**: mỗi buổi dựng một workflow nhỏ từ canvas trống. Buổi 3 đổi chiều:

> **Đưa cho lớp cả ngôi nhà trước (một workflow `03_DonHang` hoàn chỉnh, chạy được, chứa kiến thức Buổi 1 + 2 + 3), chạy cho lớp xem, rồi mở từng căn phòng (từng node) ra giải thích.**

Vì sao làm vậy:

| Lý do | Giải thích |
| --- | --- |
| Học viên thấy **đích đến** trước | Lớp đầu hay hỏi "học cái này để làm gì". Từ phút thứ 5 họ đã thấy 50 đơn hàng tự chia nhóm, tin về Telegram, Discord, Gmail, Zalo. Mỗi node học sau đó đều có chỗ đứng: "node này nằm ở đâu trong cái vừa chạy" |
| **Ôn B1, B2 mà không phải "ôn bài"** | Trigger, Edit Fields, Credentials, Sheets, Gmail, Telegram nhóm, HTTP Request đều **nằm sẵn trong flow**. Mỗi lần đi qua là một lần nhớ lại, 1 đến 3 phút |
| Giống việc thật | Ngoài đời bạn nhận **flow của người khác** và phải đọc hiểu. Kỹ năng "đọc workflow lạ" quan trọng ngang kỹ năng dựng |
| Giảng viên không phải gõ cả buổi | Thời gian chuyển từ "chờ học viên gõ xong" sang "thử, phá, sửa" |

## 0.2. Cái giá phải trả và cách giảm (đọc kỹ, đây là phần rủi ro)

| # | Rủi ro | Vì sao | Cách giảm trong kịch bản |
| --- | --- | --- | --- |
| 1 | **Setup tốn giờ**: file JSON **không chứa credential** (khóa Google, Telegram, Discord, Gmail), cũng không chứa Chat ID của từng người. Có **8 node** phải gắn credential, **4 node** Telegram phải dán Chat ID | Đây là cách n8n bảo vệ khóa | (a) Gửi file JSON + Phụ lục C **trước buổi 2 ngày** để làm ở nhà. (b) Có mốc 00:25 trong lớp (14 phút). (c) Ai thiếu dịch vụ nào thì **tắt node đó** (phím `D`), không cần làm hết. (d) Người xong trước ngồi giúp người bên cạnh |
| 2 | **Ngợp**: 26 node trên một canvas | Người mới thấy bản đồ phức tạp sẽ sợ | Chia **6 chặng A–F** bằng Sticky Note có màu; mỗi lần chỉ **phóng to một chặng**; luôn "đứng ở một node", không nói về cả bản đồ. Câu trấn an ở mục 4 |
| 3 | **Đã xem ≠ đã làm** | Đọc flow có sẵn dễ gật đầu mà không hiểu | Mỗi node có 🧪 **thử phá** (đổi một thứ, đoán, chạy, xem). Mục 12 là trò "phá và sửa" theo cặp. **Bài về nhà là dựng lại từ canvas trống** |
| 4 | **Tin nhắn bắn dồn**: chạy cả flow = 10 tin Telegram + 31 tin Discord + 1 email (+1 Zalo) | Mỗi lần học viên bấm chạy cả flow là một đợt | Nói trước với lớp. **Quy tắc: thử nghiệm bằng Execute step (chạy đến node đó rồi dừng, không gửi gì), chỉ chạy cả flow khi giảng viên bảo** |
| 5 | **Phụ thuộc 5 dịch vụ ngoài** (Google, Telegram, Discord, Gmail, Zalo) trong 150 phút | Một dịch vụ lỗi là kẹt cả hàng | Ghim dữ liệu (pin) node nguy cơ; ảnh chụp dự phòng; node nào kẹt thì tắt; Zalo vốn là tùy chọn |
| 6 | **Dùng node trước khi học** (Aggregate, Summarize, Wait, HTTP Request xuất hiện ở demo) | Cố ý: "nhìn trước, học sau" | Nói thẳng ở mục 2: *"Các bạn sẽ thấy những node chưa học. Cứ để đó, lát nữa mình mở từng cái."* |
| 7 | **Cổng vào chỉ là Sheets** (không có Form như B2) | Giữ một cổng vào cho đơn giản. Hai cổng vào (Manual + Form) trong cùng workflow cần chạy thử xem nút Execute hoạt động ra sao `[chưa kiểm chứng]` | Form để **bài về nhà nâng cao** (Phụ lục I). Nói rõ với lớp ở Chặng A |

## 0.3. Sơ đồ flow `03_DonHang` và 6 chặng

```text
CHẶNG A · CỔNG VÀO & DỮ LIỆU (B1+B2)
 [Bat_Dau] ─┬─────────────────────────────────────────────┐
 Trigger    │   [Hang_Ngay_18h] (TẮT) ──┐                  │
 manually   │   Schedule Trigger        ▼                  │
            └──► [Doc_DonHang] ──► [Chuan_Hoa_Don] ──► [Tinh_Hoa_Hong]
                  Sheets: 50 dòng    Edit Fields          Code (Each Item)       CHẶNG C
                                                                │
                       ┌────────────────────────────────────────┴───────────┐
                       ▼                                                    ▼
              [Du_Lieu_Hop_Le]  IF                                 [Tong_Theo_NV] Summarize
              │ False (3)    │ True (47)                                    │            CHẶNG F
              │              ▼                                              ▼
              │        [Phan_Loai]  Switch  ← CHẶNG D            [Soan_Bao_Cao] Code (All Items)
              │         │ 0 Cho_CK (8)  ─► [Gom_ChoCK] ─► [Email_KeToan]  Gmail         │
              │         │ 1 Hoan_Tien (2) ─► [Bao_HoanTien] Telegram nhóm        ┌─────┴─────┐
              │         │ 2 VIP (6) ─────► [Bao_VIP] Telegram nhóm               ▼           ▼
              │         │ 3 Thuong (31) ─► [Chia_Lo] Loop ─► [Bao_Sale_Discord]  [Bao_Cao_Nhom] [Gui_Zalo]
              │         │                     ▲                  │               Telegram nhóm  HTTP Request
              │         │                     └──[Nghi_2s] Wait ◄┘
              │         └ 4 Fallback "Khong_Ro" (0) ─┐
              ▼                                      ▼                                 CHẶNG E (các nhánh)
        [Ghi_DonLoi] Sheets (Append or Update)   [Gom_DonLoi] Aggregate ─► [Bao_DonLoi] Telegram cá nhân

CHẶNG B · PHÒNG THÍ NGHIỆM MẢNG (nhánh riêng, không gửi gì ra ngoài)
 [Bat_Dau] ──► [Don_Mau_3_Mon] ──► [Xe_Mon] ──► [Tinh_Tien_Mon] ─┬─► [Gom_Lai]  Aggregate
               Edit Fields (JSON)   Split Out    Edit Fields      └─► [Tong_Don] Summarize
```

| Chặng | Tên | Node chính | Buổi gốc | Slide |
| --- | --- | --- | --- | --- |
| **A** | Cổng vào và dữ liệu | `Bat_Dau`, `Hang_Ngay_18h`, `Doc_DonHang`, `Chuan_Hoa_Don` | **B1 + B2** (ôn nhanh) | (không có slide mới) |
| **B** | Mảng và item | `Don_Mau_3_Mon`, `Xe_Mon`, `Tinh_Tien_Mon`, `Gom_Lai`, `Tong_Don` | **B3** | 3, 4, 5 |
| **C** | Tính toán bằng Code | `Tinh_Hoa_Hong` | **B3** | 10, 11, 12, 13 |
| **D** | Rẽ nhánh | `Du_Lieu_Hop_Le` (IF), `Phan_Loai` (Switch) | **B3** | 6, 7, 8, 9 |
| **E** | Hành động theo nhánh | `Ghi_DonLoi`, `Gom_*`, `Bao_*`, `Email_KeToan`, `Chia_Lo`, `Bao_Sale_Discord`, `Nghi_2s` | **B1 + B2 + B3** | 14, 15, 18 |
| **F** | Báo cáo và Zalo | `Tong_Theo_NV`, `Soan_Bao_Cao`, `Bao_Cao_Nhom`, `Gui_Zalo` | **B3** (+ B2 Lab D) | 12, 17 |

**Màu Sticky Note trên canvas** (để học viên biết node nào là "đã học", node nào "mới"): 🔵 **xanh dương = Buổi 1**, 🟢 **xanh lá = Buổi 2**, 🟠 **cam = Buổi 3 (mới)**. Mỗi chặng có một Sticky tiêu đề (ví dụ `CHẶNG C · TÍNH TOÁN · Buổi 3`) đặt phía trên cụm node.

## 0.4. Bảng phủ kiến thức: workflow này chứa gì của Buổi 1, 2, 3

| Kiến thức | Học ở | Nằm ở node | Nói ở |
| --- | --- | --- | --- |
| Trigger thủ công, "Execute workflow" | B1 | `Bat_Dau` | Chặng A |
| Schedule Trigger, **không** Publish trong lớp | B1 (bài về nhà) | `Hang_Ngay_18h` (tắt) | Chặng A |
| Item, JSON, **tab Executions** | B1 | mọi node; Mục 2 (xem Executions) | Mục 2, Chặng A |
| Fixed và Expression, `{{ }}` | B1 | `Chuan_Hoa_Don`, các node `Bao_*` | Chặng A, E |
| **Credentials** (tạo một lần, dùng nhiều nơi) | B1, B2 | 8 node gắn credential | Mục 3 |
| **Telegram** (Chat ID cho biết gửi cho ai) | B1 | `Bao_DonLoi` (cá nhân) | Chặng E |
| **Discord** (webhook) | B1 | `Bao_Sale_Discord` | Chặng E |
| Đặt tên node theo việc (`Tinh_Hoa_Hong`, `Phan_Loai`) | B1, B2 | mọi node | Mục 4 |
| **Data mapping** (đổi tên, làm sạch, ngày chuẩn ISO), Edit Fields | B2 | `Chuan_Hoa_Don` | Chặng A |
| `\|\| ''` phao cứu sinh cho giá trị rỗng | B2 | `Chuan_Hoa_Don` (sdt) | Chặng A |
| **Google Sheets**: đọc (R) | B2 | `Doc_DonHang` | Chặng A |
| **Google Sheets**: Append or Update, cột khóa chống trùng (C+U) | B2 | `Ghi_DonLoi` (khóa `maDon`) | Chặng E |
| **Gmail HTML** cá nhân hóa | B2 | `Email_KeToan` | Chặng E |
| **Telegram vào nhóm** (Chat ID số âm) | B2 | `Bao_VIP`, `Bao_HoanTien`, `Bao_Cao_Nhom` | Chặng E, F |
| "Một chỗ làm sạch, nhiều chỗ nhận" | B2 | `Tinh_Hoa_Hong` mọc 2 nhánh | Chặng C |
| `$('Tên_Node')` gọi dữ liệu node khác | B2 | `Soan_Bao_Cao` | Chặng F |
| **HTTP Request** ("tự viết phiếu") tới Zalo | B2 Lab D (có điều kiện) / **B3** | `Gui_Zalo` | Chặng F |
| Item, mảng trong item, JSON lồng | **B3** | `Don_Mau_3_Mon` | Chặng B |
| Split Out, Aggregate, Summarize | **B3** | `Xe_Mon`, `Gom_Lai`, `Tong_Don`, `Gom_*`, `Tong_Theo_NV` | Chặng B, E, F |
| Code: Each Item, **số neo**, nhờ AI viết | **B3** | `Tinh_Hoa_Hong` | Chặng C |
| Code: All Items | **B3** | `Soan_Bao_Cao` | Chặng F |
| IF, kiểu so sánh, Empty | **B3** | `Du_Lieu_Hop_Le` | Chặng D |
| Switch, thứ tự quy tắc, **Fallback** | **B3** | `Phan_Loai` | Chặng D |
| Loop Over Items + Wait, rate limit | **B3** | `Chia_Lo`, `Nghi_2s` | Mục 10 |
| Form trigger (B2) | B2 | **không có trong flow này** (rủi ro 7) | Chặng A (nói), bài về nhà |

## 0.5. Số neo và "mỗi đơn đi đâu" (giảng viên nắm, kiểm trên máy trước buổi)

Nguồn: `DuAn_CuaHang/DuLieu/don_hang_50.csv` và `so_neo_don_hang_CHI_GIANG_VIEN.txt`. Đã chạy thử đúng mã trong Phụ lục A bằng Node 24 trên CSV này (02/12/2026) và **khớp số neo**.

**Số neo (khớp file CHI_GIANG_VIEN):**

| Số | Giá trị | Ghi chú |
| --- | --- | --- |
| Dòng có `tongTien` là số hợp lệ | **48 / 50** | DH0027 (chuỗi `3.450.000`) và DH0041 (rỗng) tính 0 |
| Tổng `tongTien` | **278.980.000 đ** | |
| Tổng hoa hồng 5% | **13.949.000 đ** | |
| Số đơn VIP (`>= 10.000.000`) | **7** | **nhưng nhánh VIP chỉ hiện 6** (xem câu đố DH0015 bên dưới) |
| Số đơn miễn ship (`> 5.000.000`) | **19** | |

**Mỗi đơn đi đâu** (đếm số item ở từng cổng, đây là cách học viên tự kiểm):

| Cổng | Số đơn | Đơn | Đi đến |
| --- | --- | --- | --- |
| IF `Du_Lieu_Hop_Le` → **False** | **3** | DH0013 (thiếu sdt), DH0027 (tiền sai dạng), DH0041 (tiền rỗng) | `Ghi_DonLoi` + `Gom_DonLoi` → `Bao_DonLoi` |
| Switch 0 `Cho_CK` | **8** | DH0011, 0015, 0026, 0028, 0031, 0032, 0038, 0046 (tổng 34.490.000 đ) | `Gom_ChoCK` → `Email_KeToan` |
| Switch 1 `Hoan_Tien` | **2** | DH0001, DH0017 (tổng 9.120.000 đ) | `Bao_HoanTien` |
| Switch 2 `VIP` | **6** | DH0007, 0020, 0022, 0030, 0033, 0037 (hoa hồng 4.790.000 đ) | `Bao_VIP` |
| Switch 3 `Thuong` | **31** | còn lại | `Chia_Lo` → Discord |
| Switch 4 Fallback `Khong_Ro` | **0** | (rỗng khi dữ liệu sạch) | `Gom_DonLoi` |

**Câu đố cố ý: "7 hay 6?"** Số neo nói 7 đơn VIP, nhánh VIP hiện 6. Đơn thiếu là **DH0015** (11.900.000 đ, "Chờ chuyển khoản"): quy tắc `Cho_CK` đứng **trước** `VIP`, và Switch mặc định chỉ cho dữ liệu đi vào **cổng đầu tiên khớp**. Hợp lý nghiệp vụ: tiền chưa về thì kế toán biết trước, chưa chúc mừng VIP. Dùng làm bài học về **thứ tự quy tắc** (Chặng D). Phải **nói trước** ở Chặng C để học viên không tưởng mình tính sai.

**Xếp hạng nhân viên (Chặng F), theo `tongTienSo`:**

| Hạng | Nhân viên | Doanh thu | Hoa hồng | Số đơn |
| --- | --- | --- | --- | --- |
| 1 | Tuấn | 89.740.000 | 4.487.000 | 14 |
| 2 | Linh | 75.800.000 | 3.790.000 | 14 |
| 3 | Mai | 58.570.000 | 2.928.500 | 10 |
| 4 | Huy | 54.870.000 | 2.743.500 | 12 |

**Phòng thí nghiệm mảng (Chặng B):** đơn mẫu 3 món → `Xe_Mon` ra **3 item** → `Tong_Don`: `sum_thanhTien` = **1.040.000**, `sum_sl` = **6**.

**Thí nghiệm đổi ngưỡng:** đổi VIP từ 10 triệu lên 15 triệu → số `isHighValue` từ **7** xuống **3** (DH0007, 0022, 0037).

⚠ Dữ liệu thật khác giáo án cũ (`n8n_B3_GiaoAn.md` ghi 12 đơn VIP, cột `totalAmount`, `khachHang`): **bộ 50 đơn hiện tại dùng cột `tongTien`, `tenKhach`, `trangThai`, có 7 đơn VIP, 3 dòng lỗi**. Kịch bản này theo bộ dữ liệu hiện tại.

## 0.6. Bảng giờ

| Mốc | Mục | Nội dung | Slide | Mốc kiểm |
| --- | --- | --- | --- | --- |
| 00:00 | **1** | Mở bài, chữa bài B2 | 1, 2 | |
| 00:05 | **2** | **Demo toàn cảnh**: chạy cả flow, xem tin về 4 nơi | 16, 17 (chiếu lại) | |
| 00:11 | **3** | Nhận file, import, gắn credential, chạy lần đầu | | **00:25** mọi người chạy được (hoặc đã tắt node thiếu) |
| 00:25 | **4** | Bản đồ 6 chặng, cách học | | |
| 00:28 | **5** | **Chặng A**: cổng vào và dữ liệu (ôn B1, B2) | | |
| 00:38 | **6** | **Chặng B**: mảng, Split Out, Aggregate, Summarize | 3, 4, 5 | **00:50** ai cũng ra 3 item |
| 00:50 | **7** | **Chặng C**: Code `Tinh_Hoa_Hong`, số neo | 10–13 | **01:08** số neo khớp |
| 01:08 | **8** | **Chặng D**: IF và Switch | 6–9 | **01:25** các cổng ra 3 / 8 / 2 / 6 / 31 / 0 |
| 01:25 | ☕ | Giải lao 10' | | |
| 01:35 | **9** | **Chặng E**: hành động theo nhánh | 18 | |
| 01:47 | **10** | Loop Over Items + Wait | 14, 15 | |
| 01:55 | **11** | **Chặng F**: báo cáo + Zalo (HTTP Request) | 12 (All Items) | **02:10** Telegram nhóm nhận báo cáo |
| 02:10 | **12** | Phá và sửa theo cặp (ba lỗi) | 19 | |
| 02:20 | **13** | Tổng kết, bài về nhà | 20 | |
| 02:30 | | Kết thúc | | |

**Nếu trễ giờ, cắt theo thứ tự này:** (1) mục 3 nếu đa số đã import ở nhà; (2) 🧪 thử phá phụ; (3) Chặng E lướt qua, chỉ mở `Phan_Loai` xem số trên dây; (4) mục 12 rút còn 5'. **Không bao giờ cắt:** Chặng C (Code + số neo), Chặng D (thứ tự quy tắc + Fallback), Split Out ra 3 item, và **`Gui_Zalo` (rút còn 3', không bỏ: lớp đầu đã hỏi, giảng viên đã hứa)**.

## 0.7. Chuẩn bị

### Giảng viên (làm trước, khoảng 3 giờ lần đầu)

| Việc | Xong |
| --- | --- |
| **Import `03_DonHang_Mau.json`** (hoặc dựng tay) theo tài liệu dựng và demo; điền credential; nghiệm thu theo mục 5 của tài liệu đó | ☐ |
| **Google Sheet mẫu `LaNho_DonHang`** (Phụ lục D): tab `DonHang` (50 dòng) và tab `DonLoi` (chỉ hàng tiêu đề). Nhập CSV **bỏ tick "Convert text to numbers, dates, and formulas"** để `sdt` giữ số 0 đầu. Tạo **link "Make a copy"** (đổi đuôi `/edit` thành `/copy`) gửi học viên | ☐ |
| **Làm sạch file mẫu** (Phụ lục B): xóa Chat ID, token Zalo, email thật, dữ liệu ghim; tải `03_DonHang_Mau.json`; mở bằng Notepad tìm lại token, Chat ID | ☐ |
| Gửi học viên **trước buổi 2 ngày**: file JSON + link Make a copy + Phụ lục C (PDF) | ☐ |
| **Bản làm việc của giảng viên** (có Chat ID, token thật) giữ riêng, **không phải bản gửi lớp** | ☐ |
| Telegram: bot + **nhóm** của giảng viên còn sống; điện thoại bật thông báo, **mirror hoặc Telegram Web** để chiếu | ☐ |
| Discord: kênh để chiếu (web), webhook còn sống | ☐ |
| Gmail: hộp thư chiếu; `emailNhan` là địa chỉ của giảng viên | ☐ |
| **Zalo Bot** `Bot LaNho`: token, `chat_id`; Zalo PC mở sẵn; **gửi thử thành công trong ngày dạy**; chụp ảnh tin nhận (dự phòng) | ☐ |
| **Ghim dữ liệu (pin)** OUTPUT của `Gui_Zalo` **trên bản giảng viên** (không ghim trong file gửi lớp) | ☐ |
| Sửa Sheet để **có thể** làm 🧪 "Đã huỷ" (mục 8): chuẩn bị sẵn một bản sao Sheet, hoặc nhớ đổi lại ô | ☐ |
| Đọc lại Phụ lục A, **chạy thử mã Code** ở cả hai chế độ | ☐ |
| Mở sẵn: `n8n - Buổi 3.pdf` (slide 16, 17), Phụ lục E (bảng phá và sửa) | ☐ |

### Học viên (nhắn nhóm lớp trước 2 ngày)

Xem Phụ lục C (có đánh dấu PDF). Tóm tắt: (1) bấm link **Make a copy** → có Sheet `LaNho_DonHang` của riêng mình; (2) tải `03_DonHang_Mau.json`, **import** vào n8n; (3) mở 8 node có dấu ⚠, chọn credential **đã tạo ở Buổi 1, 2**; chọn lại Sheet của mình ở 2 node Sheets; (4) dán Chat ID cá nhân, Chat ID nhóm, email nhận; (5) bấm Execute step ở `Doc_DonHang`, thấy **50 item**. Ai chưa có Discord, Gmail hoặc nhóm Telegram: **tắt node đó** (phím `D`) và nhắn giảng viên, không cần làm hết.

## 0.8. Slide ở đâu, và slide sai chỗ nào

Slide **vẫn dùng** nhưng **không đi theo thứ tự**: mỗi chặng chiếu đúng slide của chặng đó, khi vừa mở node tương ứng. Cái chiếu chính là **canvas n8n**.

| Slide | Dùng ở | Cách dùng |
| --- | --- | --- |
| 1, 2 | Mục 1 | Chiếu nhanh, nối "4 kỹ năng" với 4 chặng B, C, D, E |
| 3, 4, 5 | Chặng B | Chiếu **sau** khi học viên đã thấy `Xe_Mon` chạy, để gọi tên khái niệm |
| 6–9 | Chặng D | Chiếu slide 7 (so sánh IF/Switch) khi mở `Du_Lieu_Hop_Le` và `Phan_Loai` |
| 10–13 | Chặng C | Chiếu slide 12 (hai chế độ), slide 13 (mã) khi mở `Tinh_Hoa_Hong` |
| 14, 15 | Mục 10 | Chiếu khi mở `Chia_Lo` |
| 16, 17 | Mục 2 | Chiếu **lại sau demo**: slide 17 vẽ 4 khối, flow thật có 6 chặng |
| 18 | Chặng D, E | Quy tắc Switch |
| 19 | Mục 12 | Ba lỗi, học viên đã tự gặp ở các chặng trước |
| 20 | Mục 13 | Bài về nhà (đổi theo mục 13) |

⚠ **Hiệu chỉnh slide (nói câu sửa, bảng chiếu và tài liệu dùng nội dung đã sửa):**

| Slide | Slide ghi | Thực tế | Nói |
| --- | --- | --- | --- |
| 4–5 | Node **"Item Lists"** | Đã **bị loại bỏ**, tách thành **Split Out / Aggregate / Summarize** (+ Sort, Limit, Filter, Remove Duplicates) | *"Slide ghi Item Lists. Trên bản n8n của mình, node đó tách thành ba node riêng. Các bạn đang nhìn thấy chúng."* |
| 9 | VIP `> 10M` | Slide 13 và 18 dùng `>= 10.000.000` | Dùng **`>=`** (khớp số neo). *"10 triệu tròn thì tính là VIP."* |
| 13 | `return order;`, `order.totalAmount \|\| 0` | Nên trả `return { json: {...} }`; ép `Number()` vì Sheets trả **chữ** (`"3.450.000"` ra NaN) | *"Slide viết gọn. Trên bản mới mình trả đúng dạng `{ json: ... }`, và ép số cho chắc."* |
| 14, 15, 19 | "Loop Node", "điều kiện thoát", "vòng lặp vô tận" | Node tên **Loop Over Items**, tự dừng khi hết dòng; lối ra là cổng **done** | *"Loop Over Items tự dừng khi hết dòng. 'Vô tận' chỉ xảy ra khi mình nối dây sai."* |
| 17 | 4 khối: Sheets, Code, Switch, Thông báo | Flow thật: thêm làm sạch, IF, gom, báo cáo, Zalo | Chiếu slide 17 rồi nói: *"Slide vẽ xương sống. Ta có 6 chặng."* |

## 0.9. Quy ước đứng lớp (đọc một lần)

**Nhịp một node (dùng đi dùng lại trong Chặng A–F), gọi là "Nhìn, Mở, Hiểu, Thử, Chốt":**

| Bước | Làm gì | Thời gian |
| --- | --- | --- |
| **Nhìn** | Chỉ node trên canvas, nói **tên** và **nó nằm ở đâu** trong cái đã chạy | 10 giây |
| **Mở** | Double-click, đọc **INPUT** (vào gì) và **OUTPUT** (ra gì), đếm số item | 30–60 giây |
| **Hiểu** | Một câu "node này làm gì", một ví dụ đời thường | 30 giây |
| **Thử** | 🧪 Đổi **một** thứ, đoán trước kết quả, **Execute step**, so | 1–2 phút |
| **Chốt** | Nói câu chốt, **đặt lại như cũ** (hoặc Ctrl+Z) | 10 giây |

**Quy tắc cho cả lớp:**
1. **Thử nghiệm bằng Execute step** (chuột phải node → Execute step, hoặc nút trong node). Không bấm Execute workflow trừ khi giảng viên bảo (rủi ro 4).
2. **Thí nghiệm xong phải đặt lại.** Giảng viên nói *"Đặt lại như cũ"* sau mỗi 🧪. Nếu lỡ hỏng: mở lại file JSON mẫu, kéo node cần lấy ra (Ctrl+C, Ctrl+V).
3. **Phóng to một chặng một lần:** chọn các node của chặng rồi zoom vào vùng chọn, hoặc `1` (vừa khung) / `0` (100%) `[chưa kiểm chứng phím trên 2.48.7]`. Phím tắt hay dùng: `D` tắt/bật node, `P` ghim dữ liệu, `F2` đổi tên node, `Ctrl+C`/`Ctrl+V` chép node `[chưa kiểm chứng]`.
4. **Không chụp màn hình có Chat ID, token, Webhook URL.**

**Hai câu nhắc lặp lại cả buổi:** *"Chạy trước, đọc OUTPUT sau."* và *"Số liệu quan trọng thì phải có số neo."*

---

# PHẦN 1 · MỞ BÀI VÀ CHỮA BÀI B2 · 00:00–00:05 · slide 1, 2

| ⏱ 5 phút | Màn hình: slide 1, 2 | Loại: nói |
| --- | --- | --- |

**Mục tiêu:** nối Buổi 2 sang Buổi 3 (một khách, rồi 50 đơn), báo cách học mới.

**Câu chốt phải thuộc:** *"Hôm nay không phải một khách, mà 50 đơn. Và mình đảo thứ tự: xem cả căn nhà trước, rồi mới mở từng căn phòng."*

🖥 Chữa bài B2: chiếu **một** bài có lỗi tiêu biểu (cột lệch hoặc ngày sai chuẩn), 1 phút. Hỏi *"Lỗi nằm ở node nào?"* (đọc OUTPUT, không đoán).

🗣 **Nối B2 (30 giây):**
> Buổi trước mỗi lần chạy có **một** khách. Hôm nay có 50 đơn hàng. n8n chạy node 50 lần, mỗi lần một đơn, vì mỗi dòng là một **item**. Câu hỏi của hôm nay: nhiều dòng thì chạy ra sao, và dòng nào đi đâu.

🗣 **Nối khóa Dify (nếu lớp có học viên cũ, 30 giây):**
> Khóa Dify có bài báo cáo doanh thu: AI đếm sai lượt khách, 202 thay vì 308. Bài học: **máy tính tính, AI viết**. Hôm nay Code node là cái "máy tính" đó.

🖥 Chiếu slide 2 (4 kỹ năng).
🗣 **Cách học hôm nay (1 phút):**
> Bốn kỹ năng: mảng và JSON, rẽ nhánh, Code, xử lý lô. Mình **đảo thứ tự dạy**. Mình chạy cho các bạn xem **cả hệ thống hoàn chỉnh** trước: 50 đơn hàng tự chia nhóm, báo về Telegram, Discord, email, cả Zalo. Rồi mình cho các bạn file của hệ thống đó, và mình **mở từng node ra giải thích**. Trong đó có node của Buổi 1, Buổi 2 để ôn, và node mới của Buổi 3. Các bạn sẽ gặp vài node chưa học. Cứ để đó, lát nữa mình mở từng cái.
> Cuối buổi các bạn **tự dựng lại** được cái này. Đó là bài về nhà.

➡ *"Xem trước đã."*

⏩ Trễ: bỏ chữa bài, giữ 🗣 cách học hôm nay.

---

# PHẦN 2 · DEMO TOÀN CẢNH · 00:05–00:11 · chiếu slide 16, 17

| ⏱ 6 phút | Màn hình: canvas n8n (zoom vừa khung) + Telegram nhóm + Discord web + Gmail + Zalo PC | Loại: **demo wow** |
| --- | --- | --- |

**Mục tiêu:** học viên thấy **đích đến**: một workflow, một nút bấm, 50 đơn, tin về bốn nơi.

**Câu chốt phải thuộc:** *"Một nút bấm. 50 đơn. Tự chia nhóm. Tự báo đúng người."*

### Chuẩn bị ngay trước demo (làm trước 10 phút)
- Mở `03_DonHang` (**bản giảng viên**). Tắt hết tab thừa.
- Sắp xếp màn hình: canvas chiếm chính; cửa sổ nhỏ Telegram nhóm, Discord web, Gmail, Zalo PC, hoặc chia để chuyển nhanh bằng `Alt+Tab`.
- Telegram nhóm và Discord kênh **dọn tin cũ**.

### 🗣 Lời thoại mở (30 giây)
> Đây là **một workflow** của Lá Nhỏ Store. Hôm nay mình giao cho các bạn. Trong Google Sheets có **50 đơn hàng**, trong đó có vài đơn lỗi. Việc: đơn nào VIP thì báo quản lý, đơn chờ chuyển khoản thì báo kế toán, đơn hoàn tiền thì báo riêng, đơn lỗi thì ghi lại, đơn thường thì nhắc nhân viên sale xác nhận giao hàng. Cuối cùng gửi một báo cáo tổng hợp. Các bạn nhìn nhé.

### 🖥 Thao tác (3,5 phút)

1. Canvas **vừa khung**. 🗣 *"26 node. Đừng sợ. Lát nữa mình mở từng cái, chia thành 6 chặng, có màu."* Chỉ ba màu Sticky (xanh dương B1, xanh lá B2, cam B3).
2. Bấm **Execute workflow**. Đứng yên để lớp nhìn **số nhảy trên dây** từng node: 50, 47, 3, rồi 8, 2, 6, 31.
3. 🗣 **Kể theo từng tin xuất hiện** (chỉ vào đúng cửa sổ):
   > **Gmail**: một email cho kế toán, gom 8 đơn chờ chuyển khoản. **Telegram nhóm**: hai tin hoàn tiền, rồi sáu tin đơn VIP có tên khách, số tiền, hoa hồng. **Discord**: nhả từng đợt năm tin, nghỉ hai giây, 31 đơn thường. Một tin gom **đơn lỗi**, và Google Sheets tab `DonLoi` có ba dòng. Cuối cùng **báo cáo tổng hợp** có xếp hạng nhân viên về Telegram nhóm và **Zalo**.
4. Mở **Google Sheets tab `DonLoi`**: 3 dòng. 🗣 *"Chạy thêm lần nữa, vẫn 3 dòng. Không trùng. Buổi trước các bạn đã học cách chống trùng."*
5. Quay lại n8n, bấm tab **Executions** (B1): 🗣 *"Mỗi lần chạy được ghi lại. Tổng thời gian khoảng chục giây, phần lớn là thời gian nghỉ hai giây giữa các đợt Discord."*

### 🗣 Chốt demo (30 giây)
> Trong đó có Buổi 1: Telegram, Discord, Trigger. Buổi 2: Google Sheets, Gmail, Edit Fields, nhóm Telegram. Và Buổi 3: **chia nhóm bằng Switch, tính toán bằng Code, gom bằng Aggregate, nghỉ giữa các đợt bằng Loop, và gửi Zalo bằng HTTP Request**. Cuối buổi các bạn dựng lại được. Giờ mình đưa file cho các bạn.

🖥 Chiếu **slide 17** (4 khối). 🗣 *"Slide vẽ xương sống: đọc, tính, chia, báo. Cái mình vừa chạy là bản đầy đủ."*

### ⚠ Dự phòng
- Mạng yếu, một nơi không rung: **không chờ**. Chỉ vào OUTPUT của node (`ok: true`, `message_id`), chiếu ảnh chụp đã chuẩn bị.
- Demo hỏng toàn bộ: mở **Executions** → bấm một lần chạy cũ thành công của bản giảng viên (chạy thử trong ngày), xem lại dữ liệu từng node.
- **Cố ý nhắc với lớp: "Mình chạy cả flow chỉ một lần này. Từ giờ các bạn thử nghiệm bằng Execute step."** (rủi ro 4)

⏩ Trễ: bỏ bước 4 (mở Sheets), bỏ bước 5.

➡ *"File đây. Mình cùng đưa nó chạy trên máy các bạn."*

---

# PHẦN 3 · NHẬN FILE, IMPORT, CHẠY LẦN ĐẦU · 00:11–00:25 · 14 phút

| ⏱ 14 phút | Màn hình: n8n của học viên; giảng viên chiếu máy mình | Loại: **thực hành cả lớp** |
| --- | --- | --- |

**Mục tiêu:** mọi học viên có `03_DonHang` trên máy, **8 node đã gắn credential**, Chat ID đã dán, `Doc_DonHang` ra **50 item**, và (nếu đủ dịch vụ) chạy cả flow.

**Câu chốt phải thuộc:** *"File workflow chứa **sơ đồ**, không chứa **chìa khóa**. Chìa khóa (credential) nằm trong tủ khóa của mỗi người."*

> [!IMPORTANT]
> 📂 **GỬI VÀO NHÓM LỚP:** `03_DonHang_Mau.json` + link Make a copy + `B3_PhuLucC_ChuanBi.pdf` (nếu chưa gửi trước).
> Ai đã làm ở nhà: **ngồi giúp bạn bên cạnh**, không ngồi chờ.

### Bước 1 · Import (2 phút, chỉ ai chưa làm ở nhà)
🖥 Giảng viên làm, lớp theo: Overview → **Create workflow** → tên `03_DonHang` → mở file JSON bằng Notepad, **Ctrl+A, Ctrl+C**, quay lại canvas **Ctrl+V** (hoặc menu `...` → **Import from File**). **Ctrl+S**.
✅ Canvas hiện cả cụm node. Nhiều node có tam giác đỏ ⚠.

🗣 *"Các bạn thấy nhiều dấu ⚠. Không phải file hỏng. Đó là n8n nhắc: 'tôi chưa biết dùng chìa khóa nào'. File chỉ có **sơ đồ**."*

### Bước 2 · Gắn credential cho 8 node (6 phút)
🖥 Lần lượt mở từng node có ⚠, chọn credential **đã có sẵn** từ Buổi 1, 2:

| Node | Credential | Việc khác phải làm |
| --- | --- | --- |
| `Doc_DonHang` | `GoogleSheets_LaNho` | **Document**: From list → `LaNho_DonHang` (bản **của bạn**). **Sheet**: `DonHang` |
| `Ghi_DonLoi` | `GoogleSheets_LaNho` | Document: `LaNho_DonHang`; Sheet: `DonLoi` |
| `Bao_DonLoi` | `Telegram_LaNho` | **Chat ID** = số cá nhân (dương) |
| `Bao_VIP` | `Telegram_LaNho` | **Chat ID** = nhóm (số âm). Chưa có nhóm: dán số cá nhân |
| `Bao_HoanTien` | `Telegram_LaNho` | Như `Bao_VIP` |
| `Bao_Cao_Nhom` | `Telegram_LaNho` | Như `Bao_VIP` |
| `Bao_Sale_Discord` | `Discord_LaNho` | |
| `Email_KeToan` | `Gmail_LaNho` | **To** = email **của bạn** (đừng gửi cho người khác) |

🗣 *"Chat ID người là số dương, nhóm là số âm. Token cho biết bot nào gửi, Chat ID cho biết gửi cho ai. Chưa có nhóm thì dán số cá nhân vào cả bốn ô."*
🗣 *"Credential tạo **một lần**, dùng ở **nhiều node**. Đó là lý do mình đặt tên rõ: `Telegram_LaNho`."*

⚠ **Chưa có Discord / Gmail / nhóm Telegram:** chọn node, bấm phím **`D`** để **tắt** (node xám). n8n bỏ qua node tắt, flow vẫn chạy.
⚠ **Không thấy `LaNho_DonHang` trong danh sách:** chưa Make a copy, hoặc đăng nhập Google khác tài khoản đã Sign in trong credential.
⚠ **Lỗi 403** (Drive/Sheets API): hiếm với lớp đã làm B2 (API đã bật trên project lớp). Nếu lớp cùng lúc gặp: giảng viên bật API ghi trong thông báo (xem B2 Phụ lục L / mục 12).
⚠ Tên Chat ID nằm trong **ô Chat ID của từng node Telegram** (4 ô); đây là chỗ **dễ sót** nhất.
⚠ Credential có thể **tự gắn** khi import nếu tên trùng `[chưa kiểm chứng]`; vẫn mở từng node kiểm tra.

### Bước 3 · Chạy lần đầu (4 phút)
🖥 **Thang kiểm tra theo mức:**
1. Mở `Doc_DonHang` → **Execute step** → ✅ **50 item** (mọi người phải qua bước này).
2. Mở `Chuan_Hoa_Don` → Execute step → ✅ 50 item.
3. (Đủ dịch vụ) Giảng viên nói *"Một lần thôi, 30 giây, ai đủ node bấm Execute workflow cùng thầy"* → bấm → ✅ Telegram, Discord, Gmail rung.
4. Ai chưa đủ: dừng ở mức 1, 2. Không sao.

🗣 *"Cả lớp cùng bấm, 30 giây, rồi từ giờ chỉ Execute step."* (Cả lớp bấm cùng lúc dễ chạm giới hạn Gmail/Discord nhẹ: không vấn đề.)

⚠ Báo đỏ ở node nào: **đọc dòng đầu thông báo**, thường là credential/Chat ID. Đừng hoảng.
⚠ `Chat not found`: Chat ID nhóm thiếu dấu trừ, hoặc bot chưa ở trong nhóm.
⚠ "Forbidden" ở Gmail kèm "Gmail API has not been used": giảng viên bật Gmail API (B2).

✅ **Mốc 00:25:** cả lớp ít nhất qua mức 1. Giảng viên đi một vòng, ghi ai kẹt (xử lý cuối buổi hoặc giờ nghỉ).

⏩ **Trễ 3 phút:** bỏ mức 3 (chạy cả flow); các tin sẽ được xem từng cái ở Chặng E.
⏩ **Đa số đã làm ở nhà:** rút mục 3 còn 5', dư giờ cho Chặng C.

➡ *"Ai cũng có bản đồ rồi. Bây giờ mình đọc bản đồ."*

---

# PHẦN 4 · BẢN ĐỒ 6 CHẶNG · 00:25–00:28 · 3 phút

| ⏱ 3 phút | Màn hình: canvas, zoom vừa khung | Loại: nói + chỉ |
| --- | --- | --- |

**Mục tiêu:** học viên biết 6 chặng, 3 màu, và cách học (Nhìn, Mở, Hiểu, Thử, Chốt).

🗣 **Lời thoại:**
> Bản đồ có sáu vùng, mình gọi là **chặng**, đánh chữ A đến F. **Chặng A**, cổng vào, đọc dữ liệu từ Google Sheets, làm sạch. Màu xanh dương và xanh lá: Buổi 1, Buổi 2, các bạn quen. **Chặng B**, phòng thí nghiệm nhỏ về mảng. **Chặng C**, Code: tính phí ship, hoa hồng. **Chặng D**, rẽ nhánh: IF và Switch. **Chặng E**, hành động: gửi tin, gửi email, ghi Sheets, vòng lặp. **Chặng F**, báo cáo tổng hợp, và Zalo. Màu cam là kiến thức mới hôm nay.
> Mỗi node mình làm đúng một nhịp: **Nhìn** nó ở đâu. **Mở** xem dữ liệu vào ra. **Hiểu** nó làm gì. **Thử** đổi một thứ. **Chốt** bằng một câu.
> Quy tắc: thử nghiệm bằng **Execute step**, không bấm chạy cả flow. Làm hỏng gì cũng được, mình có file gốc.

🖥 Chỉ từng Sticky chặng. Ghi lên bảng: **A · B · C · D · E · F** và nhịp **Nhìn · Mở · Hiểu · Thử · Chốt**.

---

# CHẶNG A · CỔNG VÀO VÀ DỮ LIỆU (ÔN BUỔI 1, 2) · 00:28–00:38 · 10 phút

| ⏱ 10 phút | Màn hình: canvas (vùng xanh dương, xanh lá bên trái) | Loại: ôn nhanh, có hỏi lớp |
| --- | --- | --- |

**Mục tiêu:** học viên nhớ lại trigger, credential, Edit Fields, Google Sheets; hiểu vì sao `tongTien` **cố ý để nguyên** (chữ).

**Câu chốt phải thuộc:** *"Dữ liệu từ ngoài vào là dữ liệu **bẩn** cho đến khi mình làm sạch."*

### A1 · `Bat_Dau` và `Hang_Ngay_18h` (1,5 phút) · 🔵 Buổi 1

🖥 Nhìn, mở `Bat_Dau`: không có dữ liệu, chỉ là nút bấm.
❓ *"Buổi 1: trigger là gì?"* → Cái khởi động workflow. Hôm nay là **nút bấm tay**.
🖥 Chỉ `Hang_Ngay_18h` (xám, **đang tắt**).
🗣 *"Đây là Schedule Trigger, bài về nhà Buổi 1: tự chạy 18 giờ mỗi ngày. Mình **để tắt**. Muốn thật sự tự chạy phải bấm Publish, mà mình chưa học cách báo lỗi, nên cứ tắt. Buổi 6."*
⚠ **Không bấm Publish** trong lớp: tin sẽ bắn hằng ngày.

🌏 **Ngoài đời (30 giây):** *"Thực tế, báo cáo đơn hàng chạy tự động cuối ngày. Mình dùng nút bấm để học cho dễ quan sát."*

### A2 · `Doc_DonHang` (3 phút) · 🟢 Buổi 2

🖥 Nhìn, mở: Credential `GoogleSheets_LaNho`, Document `LaNho_DonHang`, Sheet `DonHang`, Operation **Get Row(s)**, không có Filter.
🖥 Execute step. Mở OUTPUT, **đếm item: 50**. Chuyển giữa **Table** và **JSON**.
❓ *"Buổi trước ta dùng thao tác nào của Sheets?"* → **Append or Update** (ghi). Hôm nay **đọc** (R trong CRUD).
🖥 Kéo xuống thấy **DH0041** (`tongTien` rỗng) và **DH0013** (`sdt` rỗng). Chỉ **DH0027**: `tongTien` là `"3.450.000"`, có **dấu nháy**.
🗣 *"Nhìn dấu nháy quanh con số. Đó là **chữ**, không phải số. Google Sheets trả cho n8n **mọi thứ dạng chữ**. Số 17 triệu cũng là chữ `"17400000"`. Nhớ điều này, nó làm sập khá nhiều người ở phút 50."*
🗣 *"Ba dòng này mình cố ý để bẩn: DH0013 thiếu số điện thoại, DH0027 tiền có dấu chấm, DH0041 thiếu tiền. Ngoài đời, dữ liệu **luôn** có dòng như vậy."*

🌏 **Ngoài đời (1 phút):** *"Đơn hàng thật thường nằm trong phần mềm bán hàng hoặc sàn thương mại điện tử. Các phần mềm đó thường cho xuất file Excel hoặc CSV, một số có kết nối trực tiếp (API). Hôm nay đơn nằm trong Google Sheets, như thể bạn vừa xuất Excel và dán lên. Từ Buổi 4, 5 mình học cách lấy dữ liệu trực tiếp qua API và webhook."* `[chưa kiểm chứng: không nêu tên phần mềm cụ thể]`

🧪 **Thử (1 phút):** Mở Sheet, đổi tay `tongTien` của DH0002 thành `abc`, Execute step lại, thấy OUTPUT có `"abc"`. Sửa lại. 🗣 *"Sheets **không chặn** dữ liệu sai kiểu. Chặn là việc của mình."* (Đúng cái giá phải trả đã nói ở B2 slide 9.)
✅ OUTPUT 50 item; `tongTien` có dấu nháy.

⚠ OUTPUT có sẵn **số** (không có nháy) cho `tongTien`: do Sheet đã chuyển số khi nhập `[chưa kiểm chứng cấu hình Cell Format]`. Vẫn dùng được, nhưng 🧪 ở Chặng D (lỗi kiểu) sẽ không lỗi: dùng cách dự phòng ở đó.
⚠ `sdt` mất số 0 đầu (`900100137`): CSV nhập vào Sheets bị đổi số. Chữa: định dạng cột **Văn bản thuần túy**, nhập lại. Đây là "lỗi im lặng" của B2 slide 19.

### A3 · `Chuan_Hoa_Don` (4 phút) · 🟢 Buổi 2

🖥 Nhìn, mở. Mode **Manual Mapping**, **Include Other Input Fields: bật (All)**, bốn trường:

| Trường | Giá trị |
| --- | --- |
| `tenKhach` | `{{ ($json.tenKhach \|\| '').trim() }}` |
| `sdt` | `{{ String($json.sdt \|\| '').replace(/\D/g, '') }}` |
| `email` | `{{ ($json.email \|\| '').trim().toLowerCase() }}` |
| `ngayDatVN` | `{{ DateTime.fromISO($json.ngayDat).toFormat('dd/MM/yyyy') }}` |

❓ *"Buổi 2 mình tắt 'Include Other Input Fields' để sổ gọn. Sao hôm nay bật?"* → vì cần **giữ lại 9 cột cũ** (`maDon`, `trangThai`, `kenhBan`...) cho node sau, chỉ **sửa** vài cột.
🗣 *"Đây là **data mapping** của Buổi 2: đổi tên, làm sạch, đổi ngày kiểu người Việt. Ngày lưu chuẩn ISO `2026-11-07`, người đọc thấy `07/11/2026`."*
🗣 *"`|| ''` là phao cứu sinh: DH0013 không có số điện thoại, có phao thì ra chuỗi rỗng, không có phao thì lỗi và dừng cả luồng."*
🖥 Execute step. So INPUT và OUTPUT cùng một dòng (DH0001): tên đã trim, email chữ thường, thêm `ngayDatVN`.
🗣 **Câu quan trọng:** *"Mình **không đụng** vào `tongTien`. Cố ý để nguyên, vì sửa nó là việc của chặng C. **Mỗi node một việc.**"*

🧪 **Thử (1 phút):** Đổi định dạng `ngayDatVN` thành `dd-MM-yyyy`, Execute step, đọc OUTPUT. Đặt lại. (Không dùng phép thử xóa `|| ''` ở `sdt`: vì đã bọc `String()` nên kết quả vẫn là chuỗi rỗng, lớp không thấy khác gì.)
✅ 50 item; `sdt` DH0013 là chuỗi rỗng; `ngayDatVN` đủ 50 dòng.

⚠ **Form (B2) không có trong flow.** Nói: *"Buổi 2 các bạn có form để nhập khách. Hôm nay không có cổng form, vì mình chỉ cần một cổng vào cho dễ nhìn. Ngoài đời form nhập đơn **làm được**, mình để thành bài về nhà nâng cao."*
⚠ `Invalid DateTime`: `ngayDat` trống hoặc không phải ISO. Kiểm tra cột.

### ⏩ Co giãn Chặng A
- **Trễ:** A1 chỉ nói 30 giây; A2, A3 cắt 🧪; giữ câu "chữ, không phải số".
- **Dư:** 🧪 `ngayDatVN` đổi định dạng `dd-MM-yyyy`; thêm trường `maKhach` = `LN-{{ $json.sdt }}`.

➡ *"Dữ liệu vào, đã sạch. Nhưng để tính được, mình cần hiểu một thứ: dữ liệu mà n8n chuyền đi có hình dạng gì. Sang Chặng B."*

---

# CHẶNG B · MẢNG, ITEM, SPLIT OUT, AGGREGATE, SUMMARIZE · 00:38–00:50 · 12 phút · slide 3, 4, 5

| ⏱ 12 phút | Màn hình: canvas (cụm cam phía dưới, 5 node) → slide 4, 5 sau demo | Loại: lý thuyết + demo + thử |
| --- | --- | --- |

**Mục tiêu:** học viên phân biệt **nhiều item / mảng trong một item / đối tượng lồng**; **xé** (Split Out), **gom** (Aggregate), **tính** (Summarize).

**Câu chốt phải thuộc:** *"Split Out xé, Aggregate gom, Summarize tính."*

**Vì sao có phòng thí nghiệm riêng:** 50 đơn hàng **không có mảng bên trong** (mỗi dòng một đơn). Để thấy mảng, dùng một **đơn mẫu có 3 món**, chạy trên nhánh riêng `Bat_Dau → Don_Mau_3_Mon`, **không gửi gì ra ngoài**.

### B1 · Ba cấu trúc, vẽ bảng (3 phút)
🖥 Vẽ bảng lên bảng (hoặc slide 4):

| Cấu trúc | Ví dụ | n8n coi là | Cách chạm vào |
| --- | --- | --- | --- |
| **Nhiều item** | 50 dòng đơn hàng | **50** item, node chạy **50 lần** | `{{ $json.maDon }}` |
| **Mảng trong một item** | một đơn có `items: [kem, sữa rửa mặt, toner]` | **1** item | `{{ $json.items[0].sp }}`, `{{ $json.items.length }}` |
| **Đối tượng lồng** | `khach: { ten: "Lan" }` | 1 item | `{{ $json.khach.ten }}` |

🗣 **Hình ảnh:** *"Phiếu giao hàng. **Một tờ phiếu** là một item. Trên phiếu có **nhiều món**: đó là mảng. Muốn mỗi món một dòng riêng thì **xé** tờ phiếu. Muốn gom lại thì **dán** các dòng thành phiếu."*
🗣 *"Đếm bắt đầu từ **0**: món đầu là `items[0]`."*
🖥 Chiếu **slide 4** (Single Object vs Array of Objects). ⚠ Nói câu sửa về "Item Lists" (0.8).

### B2 · `Don_Mau_3_Mon` (2 phút) · 🟠 Buổi 3
🖥 Nhìn, mở: Edit Fields, **Mode JSON**, dán JSON:

```json
{
  "maDon": "DH-MAU",
  "tenKhach": "Nguyễn Thị Lan",
  "items": [
    { "sp": "Kem dưỡng", "sl": 2, "gia": 250000 },
    { "sp": "Sữa rửa mặt", "sl": 1, "gia": 180000 },
    { "sp": "Toner", "sl": 3, "gia": 120000 }
  ]
}
```
🖥 Execute step. OUTPUT: **1 item**, trong đó `items` là mảng 3 phần tử. 🗣 *"Một tờ phiếu, ba món."*
🖥 **Truy cập** (30 giây): thêm node Edit Fields **tạm** sau đó, hai trường `monDau` = `{{ $json.items[0].sp }}` và `soMon` = `{{ $json.items.length }}`. Execute step: `Kem dưỡng`, `3`. **Xóa node tạm.**

### B3 · `Xe_Mon` · Split Out (2,5 phút)
🖥 Nhìn, mở: **Fields To Split Out** = `items`; **Include**: **All Other Fields**.
🖥 Execute step: OUTPUT **3 item**. Mỗi item giữ `maDon`, `tenKhach`, còn món nằm trong `items`: `items.sp`, `items.sl`, `items.gia` (đã chạy thử). Đây là **đối tượng lồng** của bảng B1.
🗣 *"Xé tờ phiếu thành ba mảnh. Mỗi mảnh vẫn ghi tên khách và mã đơn, nhờ **All Other Fields**. Bỏ lựa chọn đó thì mảnh nào cũng mất tên khách."*
🧪 **Thử:** đổi Include thành **No Other Fields**, Execute step, mất `maDon`. Đặt lại.
✅ **3 item.** *(Mốc 00:50.)*

### B4 · `Tinh_Tien_Mon`, `Gom_Lai`, `Tong_Don` (3,5 phút)
🖥 `Tinh_Tien_Mon` (Edit Fields, giữ trường khác): `sp` = `{{ $json.items.sp }}`; `sl` (**Number**) = `{{ $json.items.sl }}`; `thanhTien` (**Number**) = `{{ $json.items.sl * $json.items.gia }}`. Execute step: 500.000, 180.000, 360.000. 🗣 *"Món nằm trong `items`, nên mình đi qua dấu chấm, rồi kéo ra ngoài cho gọn."*
🖥 `Gom_Lai` · **Aggregate**: **All Item Data (Into a Single List)**, Put Output in Field = `data`. Execute step → **1 item**, có `data` là mảng 3 phần tử. 🗣 *"Gom lại: ba dòng thành một. Ngược với Split Out."*
🖥 `Tong_Don` · **Summarize**: Fields to Summarize: **Sum** của `thanhTien`, **Sum** của `sl`. Execute step → `sum_thanhTien` = **1.040.000**, `sum_sl` = **6**. 🗣 *"Summarize như hàm tính tổng của Excel."*

🖥 Chiếu **slide 5**. 🗣 Bảng gọi tên:

| Việc | Node |
| --- | --- |
| Xé mảng thành nhiều item | **Split Out** |
| Gom nhiều item thành một | **Aggregate** |
| Tổng, đếm, nhóm | **Summarize** |
| Lọc / Sắp xếp / Giới hạn / Xóa trùng | Filter / Sort / Limit / Remove Duplicates |

❓ **Câu hỏi bắc cầu (cho Chặng E):** *"Có 6 đơn VIP. Gửi 6 tin Telegram, hay 1 tin tổng hợp 6 đơn? Cái nào hợp lúc nào?"* → để 30 giây, nói *"Lát nữa flow có **cả hai cách**: VIP mỗi đơn một tin, đơn lỗi gom một tin. Các bạn tìm xem."*

### ⚠ Hiệu chỉnh / lưu ý
- Viết `$json.sl` ngay sau Split Out sẽ báo lỗi `'thanhTien' expects a number but we got 'NaN'`: phải là `$json.items.sl`.
- Aggregate có hai kiểu: **Individual Fields** (gom từng trường) và **All Item Data** (gom cả item). Hôm nay dùng All Item Data.

### ⏩ Co giãn
- **Trễ:** bỏ truy cập `items[0]`, bỏ 🧪 Include.
- **Dư:** 🧪 thêm `Sort` sau `Tinh_Tien_Mon` (giảm dần `thanhTien`) và `Limit` 2: lấy món đắt nhất.

➡ *"Hiểu hình dạng dữ liệu rồi. Giờ mình tính toán trên 50 đơn, chặng C."*

---

# CHẶNG C · TÍNH TOÁN BẰNG CODE · `Tinh_Hoa_Hong` · 00:50–01:08 · 18 phút · slide 10–13

| ⏱ 18 phút | Màn hình: node `Tinh_Hoa_Hong` (phóng to cửa sổ Code) + slide 12, 13 | Loại: **lý thuyết + làm chung** |
| --- | --- | --- |

**Mục tiêu:** học viên hiểu Code node làm gì, đọc được mã 6 dòng, **so được số neo**, biết nhờ AI viết code mà vẫn kiểm được.

**Câu chốt phải thuộc:** *"Máy tính tính, AI viết. Chạy xong **so số neo**. Lệch số mà không báo lỗi là nguy hiểm nhất."*

### C1 · Vì sao cần Code, và hai chế độ (3 phút) · slide 11, 12
🖥 Nhìn `Tinh_Hoa_Hong` (cam, nằm giữa `Chuan_Hoa_Don` và các nhánh): *"Mọi dòng phải đi qua đây."*
🖥 Chiếu **slide 11** (3 việc): tính toán nhiều tầng, chuẩn hóa chuỗi, làm phẳng JSON. 🗣 *"Không biết code vẫn làm được. Nhờ AI viết, các bạn **so số neo**. Công thức giống khóa Dify."*
🖥 Chiếu **slide 12** và vẽ bảng:

| | **Run Once for Each Item** | **Run Once for All Items** |
| --- | --- | --- |
| Code chạy | mỗi dòng **1 lần** | **1 lần** cho cả bảng |
| Lấy dữ liệu | `$input.item.json` | `$input.all()` |
| Trả về | **một** `{ json: {...} }` | **mảng** `[ { json: {...} } ]` |
| Hợp với | tính từng đơn | tổng, xếp hạng |

🗣 *"Mỗi đơn tự tính phí ship và hoa hồng: chế độ **Each Item**. Báo cáo tổng thì cần thấy **cả bảng**: chế độ **All Items**. Cái thứ hai mình gặp ở Chặng F."*
🗣 *"Code node viết được JavaScript và Python. Lớp mình dùng JavaScript. Python có nhưng chậm hơn, thư viện hạn chế."*

### C2 · Đọc mã từng dòng (6 phút) · slide 13
🖥 Mở `Tinh_Hoa_Hong`, **Mode: Run Once for Each Item**, Language JavaScript. Chiếu mã (phóng to chữ). Đọc **từng khối**, không đọc cả đoạn:

```javascript
// Mode: Run Once for Each Item
const NGUONG_VIP        = 10000000;   // đơn từ 10 triệu là VIP
const NGUONG_MIEN_SHIP  = 5000000;    // đơn trên 5 triệu miễn ship
const TY_LE_HOA_HONG    = 0.05;       // hoa hồng 5%

const don = $input.item.json;

// 1) Ép tiền về SỐ. Sheets trả CHỮ; ô trống hoặc "3.450.000" sẽ thành 0
const tongTienSo = Number(don.tongTien) || 0;

// 2) Đánh dấu dòng lỗi
const thieuTien = tongTienSo <= 0;
const thieuSdt  = !don.sdt;

return {
  json: {
    ...don,
    tongTienSo,
    loiDuLieu: thieuTien || thieuSdt,
    lyDoLoi: thieuTien
      ? 'Tiền trống hoặc sai định dạng'
      : (thieuSdt ? 'Thiếu số điện thoại' : ''),
    shippingFee: tongTienSo > NGUONG_MIEN_SHIP ? 0 : 30000,
    commission: Math.round(tongTienSo * TY_LE_HOA_HONG),
    isHighValue: tongTienSo >= NGUONG_VIP
  }
};
```

| Khối | Giải thích bằng lời (🗣) |
| --- | --- |
| 3 dòng `const NGUONG_...` | *"Ba con số hay đổi, đặt ở **đầu** mã. Sau này đổi 10 triệu thành 15 triệu chỉ sửa một chỗ."* (khác slide 13: slide để số cứng giữa mã) |
| `const don = $input.item.json;` | *"Lấy đơn hàng của **lần chạy này**. Dòng nào đang chạy thì `don` là dòng đó."* |
| `Number(don.tongTien) \|\| 0` | *"Ép từ chữ sang số. Nếu hỏng (ô trống, `3.450.000`) thì ra `NaN`, rồi `\|\| 0` biến thành 0. Đây là **chữ chống sập**: ba loại dữ liệu bẩn đều thành 0."* |
| `thieuTien`, `thieuSdt` | *"Hai câu hỏi có/không: tiền bằng 0 không? thiếu số điện thoại không?"* |
| `...don` | *"Giữ **nguyên mọi cột cũ**. Ba chấm nghĩa là 'chép hết'."* |
| `loiDuLieu: thieuTien \|\| thieuSdt` | *"Dòng lỗi nếu **một trong hai** sai. Cờ này lát nữa IF dùng."* |
| `shippingFee`, `commission`, `isHighValue` | *"Ba cột mới. `? :` đọc là **nếu... thì... không thì...**: nếu trên 5 triệu thì 0, không thì 30 nghìn."* |
| `Math.round(...)` | *"Làm tròn để hoa hồng không ra số lẻ `...0001`."* |
| `return { json: {...} }` | *"Trả về đúng cách n8n yêu cầu: bọc trong `{ json: ... }`."* |

⚠ **Slide 13 viết `return order;`.** 🗣 *"Slide viết gọn. Trên bản mới, trả đúng dạng `{ json: ... }` cho khỏi lỗi."* Nếu học viên thử `return order;` và báo **"Code doesn't return items properly"**: đó là lý do.
⚠ Slide 9 viết VIP "> 10M", slide 13 viết ">= 10.000.000". Dùng **>=**.
⚠ **Phân biệt chữ hoa, chữ thường**: `tongTien` khác `tongtien` (🧪 bên dưới).

### C3 · Chạy và đối chiếu số neo (3 phút)
🖥 Execute step `Tinh_Hoa_Hong`. OUTPUT: **50 item**, mỗi item có thêm `tongTienSo`, `loiDuLieu`, `lyDoLoi`, `shippingFee`, `commission`, `isHighValue`.
🖥 Tìm **DH0027**: `tongTien` vẫn `"3.450.000"` (chữ), `tongTienSo` = 0, `loiDuLieu: true`. 🗣 *"Mình **không đoán** `3.450.000` là 3,45 triệu. Đưa sang cho con người xem. Máy không đoán tiền."*
🖥 **Số neo.** Mở `Soan_Bao_Cao`: 🗣 *"Hai node phía dưới thầy giải thích ở Chặng F. Bây giờ chỉ dùng để **đọc số**."* Execute step `Soan_Bao_Cao` (chạy luôn các node phía trước). Đọc OUTPUT:

| Trường | Phải ra |
| --- | --- |
| `tong` | **278.980.000** (viết 278980000) |
| `hoaHong` | **13.949.000** |
| `soVIP` | **7** |
| `soDonCoTien` | **48** |

🗣 *"Thầy đã tính trước bằng Excel: tổng **278.980.000**, hoa hồng **13.949.000**, VIP **7**. Khớp không? Giơ tay những bạn khớp."* Ai lệch: xem ⚠ bên dưới.
🗣 **Nói trước (quan trọng):** *"Con số 7 VIP này, lát nữa mình đếm ở nhánh VIP sẽ ra **6**. Thiếu một đơn. Đừng tưởng mình tính sai. Đó là **câu đố** của Chặng D."*

⚠ **Số lệch:** (1) kiểm tên cột có dấu chấm/phẩy ngăn cách; (2) kiểm `Doc_DonHang` có đủ 50 item; (3) kiểm trường `tongTien` có đúng chữ hoa/thường; (4) Mode còn đang là **Each Item**.

### C4 · 🧪 Thử phá (3 phút)
Thầy làm trước, lớp làm theo, rồi **đặt lại**:

| 🧪 | Làm | Đoán trước | Thực tế | Bài học |
| --- | --- | --- | --- | --- |
| 1 | Đổi `NGUONG_VIP` thành `15000000`, Execute step `Soan_Bao_Cao` | `soVIP` giảm | **3** | *"Số hay đổi đặt ở đầu mã."* Đặt lại 10000000 |
| 2 | Sửa `don.tongTien` thành `don.tongtien` (thường), Execute step `Tinh_Hoa_Hong` | "Báo đỏ chắc?" | **Không báo lỗi.** Cả 50 đơn `tongTienSo = 0`, `loiDuLieu: true`; `tong` = 0 | **Lệch số mà không báo lỗi là nguy hiểm nhất.** Số neo bắt được, mắt thường thì không. Đặt lại |

✅ **Mốc 01:08:** `tong` = 278980000, `hoaHong` = 13949000, `soVIP` = 7 (cả lớp). Ghi tên ai chưa khớp.

### C5 · Nhờ AI viết code, và nối Dify (2 phút)
🖥 Chiếu khung prompt (dán sẵn vào nhóm lớp):

```text
Viết code cho node Code của n8n, chế độ Run Once for Each Item, JavaScript.
Mỗi item có các trường: maDon, tenKhach, sdt, tongTien (chữ, có thể rỗng hoặc có dấu chấm).
Việc cần làm:
- tongTienSo = Number(tongTien) hoặc 0 nếu không phải số
- loiDuLieu = true nếu tongTienSo <= 0 hoặc sdt rỗng
- shippingFee = 0 nếu tongTienSo > 5000000, ngược lại 30000
- commission = 5% của tongTienSo, làm tròn
- isHighValue = tongTienSo >= 10000000
Trả về đúng định dạng n8n: return { json: {...} }. Chỉ dùng JavaScript thuần.
Đây là 3 dòng mẫu: <dán 3 dòng thật>
```
🗣 *"Công thức của khóa Dify: **tên cột, vài dòng mẫu, việc cần làm**. AI viết, các bạn **chạy rồi so số neo**. Khóa trước có bài AI đếm sai 202 thay vì 308: **lệch số mà không báo lỗi**. Code node cho các bạn cái máy tính, số neo cho các bạn người kiểm."*

### ⏩ Co giãn Chặng C
- **Trễ:** gộp C4 thành một 🧪 (chỉ thử số 2); C5 chỉ chiếu khung prompt 30 giây.
- **Dư:** viết thêm trường `phanLoaiNhanVien`; hoặc `console.log(don.maDon)` rồi mở **F12** của trình duyệt xem log `[chưa kiểm chứng trên 2.48.7]`.

➡ *"Mỗi đơn đã có cờ `loiDuLieu` và cờ `isHighValue`. Giờ chia nhóm."*

---

# CHẶNG D · RẼ NHÁNH: IF VÀ SWITCH · 01:08–01:25 · 17 phút · slide 6, 7, 8, 9, 18

| ⏱ 17 phút | Màn hình: node `Du_Lieu_Hop_Le`, `Phan_Loai` + slide 7, 9 | Loại: lý thuyết + làm chung |
| --- | --- | --- |

**Mục tiêu:** học viên chọn đúng **IF** (có/không) hay **Switch** (nhiều nhóm); hiểu **thứ tự quy tắc**; hiểu **Fallback**; thấy lỗi **chữ so với số**.

**Câu chốt phải thuộc:** *"Cần lồng 3 IF thì dùng Switch. Và luôn hỏi: dữ liệu lạ thì đi đâu? Có **Fallback**."*

### D1 · IF: `Du_Lieu_Hop_Le` (6 phút) · slide 7, 8
🖥 Chiếu **slide 7** (bảng so sánh). 🗣 Nói bảng bằng lời: *"IF có **hai cửa**: đúng, sai. Switch có **nhiều cửa** và một cửa dự phòng."*
🖥 Nhìn `Du_Lieu_Hop_Le`: nằm ngay sau `Tinh_Hoa_Hong`, **hai dây ra**: **true** (đi tiếp `Phan_Loai`) và **false** (sang xử lý lỗi).
🖥 Mở: **Condition:** `{{ $json.loiDuLieu }}` · kiểu **Boolean** · **is false**.
🗣 *"Câu hỏi: 'dòng này sạch không?'. Sạch (`loiDuLieu` là false) thì đi cửa **true**. Mình **chia 2 trước**, rồi mới chia nhiều."*
🖥 Execute step. Số trên dây: **true 47, false 3**. Mở OUTPUT cửa false: DH0013, 0027, 0041 và cột `lyDoLoi`.

**🧪 Thử lỗi số 1 của buổi (3 phút), học viên làm cùng:**
🖥 Thêm một node **IF tạm** tên `Thu_IF` nối sau **`Chuan_Hoa_Don`** (chưa qua Code). Condition: `{{ $json.tongTien }}` · kiểu **Number** · **is greater than or equal to** · `10000000`. Execute step.
🗣 *"Đoán trước: chạy được không?"* → Thường báo lỗi kiểu: dữ liệu là **chuỗi** nhưng IF đang chờ **số** (**Wrong type**). (đã chạy thử: `Wrong type: '2120000' is a string but was expecting a number`)
🗣 *"Đây là lỗi số 1 của buổi: **chữ `"10"` không bằng số `10`**. Con số trông giống nhau, máy coi là hai loài khác nhau. Mình đã chữa ở chặng C: ép `Number()` rồi mới đưa vào IF."*
🖥 Chữa nhanh: đổi vế trái sang `{{ $json.tongTien }}` bật tùy chọn **Loose Type Validation** (hoặc đổi sang trường `tongTienSo` nếu đặt sau Code). Execute step chạy được. 🗣 *"Bật 'nới lỏng' là **che** lỗi, không chữa. Chữa tận gốc là ép số trước."* **Xóa `Thu_IF`.**
⚠ **Dự phòng** nếu `tongTien` của bạn đã là số (không có dấu nháy, xem ⚠ ở A2): không lỗi. Thay trường `tongTien` bằng `sdt` (cũng đã là chữ) để vẫn tái hiện: so sánh `sdt` kiểu Number sẽ báo lỗi.

🗣 **Nối Dify (nếu lớp có học viên cũ):** *"IF giống ô NẾU/NGƯỢC LẠI trong Dify. Rẽ nhánh theo điều kiện rõ ràng thì **đừng dùng AI**: rẻ, chắc, nhanh."*

### D2 · Switch: `Phan_Loai` (9 phút) · slide 9, 18
🖥 Chiếu **slide 9** (VIP, Standard, Đang chờ, Fallback). 🗣 *"Slide có 4 cổng. Của mình thêm một: Hoàn tiền. Vì nhìn dữ liệu thật mới biết."*
❓ *"Cột `trangThai` có mấy giá trị khác nhau?"* → 3: `Đã thanh toán`, `Chờ chuyển khoản`, `Đã hoàn tiền`. 🗣 *"Mình có quy tắc cho cả ba. Quên một loại là đơn hoàn tiền bị gọi là VIP."* (đọc dữ liệu trước khi viết quy tắc)
🖥 Nhìn `Phan_Loai`: **5 dây ra**. Mở: **Mode Rules**, bốn quy tắc và cổng dự phòng:

| Cổng | Tên | Điều kiện |
| --- | --- | --- |
| 0 | `Cho_CK` | `{{ $json.trangThai }}` **is equal to** `Chờ chuyển khoản` |
| 1 | `Hoan_Tien` | `{{ $json.trangThai }}` **is equal to** `Đã hoàn tiền` |
| 2 | `VIP` | `{{ $json.isHighValue }}` **is true** |
| 3 | `Thuong` | `{{ $json.trangThai }}` **is equal to** `Đã thanh toán` |
| 4 | **Fallback** `Khong_Ro` | Options → **Fallback Output** = **Extra Output** |

🗣 *"Switch như **người gác cổng** đọc từ trên xuống. Gặp quy tắc đầu khớp thì cho đi cổng đó, **dừng**, không xét tiếp."*
🖥 Execute step. Đọc số trên dây: **Cho_CK 8, Hoan_Tien 2, VIP 6, Thuong 31, Fallback 0**. Cộng: 8+2+6+31 = **47**. Cộng thêm 3 đơn lỗi ở IF = **50**. 🗣 *"Không đơn nào biến mất. Đây là cách kiểm: **cộng các cổng lại bằng số đơn vào**."*

**🧪 Câu đố "7 hay 6" (3 phút), thứ tự quy tắc:**
🗣 *"Số neo nói 7 đơn VIP. Cổng VIP chỉ 6. Đơn nào mất?"* Cho 30 giây tìm: mở OUTPUT cổng `Cho_CK`, thấy **DH0015** (11.900.000 đ, Chờ chuyển khoản).
🗣 *"DH0015 vừa VIP vừa chờ chuyển khoản. Quy tắc `Cho_CK` đứng **trên**, nên nó thắng. Hợp lý: tiền chưa về thì kế toán biết trước, quản lý chưa cần chúc mừng. **Thứ tự quy tắc là thứ tự ưu tiên.**"*
🖥 **Thử:** kéo quy tắc `VIP` lên **trên** `Cho_CK`, Execute step: VIP **7**, Cho_CK **7**. 🗣 *"Đổi thứ tự là đổi kết quả. Do **mình** quyết, không phải do máy."* **Đặt lại** như cũ.
🗣 Nhắc tùy chọn **Send data to all matching outputs**: *"Bật thì đơn đi **mọi** cổng khớp (DH0015 vào cả hai). Tắt như hiện nay thì chỉ cổng đầu tiên."* `[chưa kiểm chứng tên tùy chọn]`

**🧪 Fallback là gì (2 phút), thầy làm, lớp xem (hoặc làm trên bản sao Sheet):**
🖥 Mở Sheet, đổi trạng thái DH0002 từ `Đã thanh toán` thành `Đã huỷ`. Execute step `Doc_DonHang` rồi `Phan_Loai`: **Fallback hiện 1 đơn**, Thuong còn 30. 🗣 *"Đơn có trạng thái **chưa ai nghĩ tới** không biến mất. Nó rơi xuống cổng Fallback và nhánh này báo cho mình. **Quên Fallback**, đơn đó **im lặng biến mất**, không ai biết."* **Đổi lại** ô trong Sheet. (Nếu chạy cả flow lúc này, `Bao_DonLoi` gửi **2 tin**: một từ cổng Fallback, một từ cổng false của If.)

🗣 **Nối Dify:** *"Switch giống 'Phân loại câu hỏi' của Dify, nhưng theo **điều kiện cứng**, không tốn AI."*

⚠ Gõ `Chờ chuyển khoản` **sai dấu**, hoặc thừa một dấu cách: đơn rớt xuống Fallback. So khớp chữ phải **đúng từng ký tự**. Cách chữa: sao chép từ cột Sheet.
⚠ Quên bật **Fallback Output**: dòng không khớp quy tắc nào bị bỏ **lặng lẽ**.

✅ **Mốc 01:25:** cả lớp đọc ra số trên các cổng: IF 47/3; Switch **8 / 2 / 6 / 31 / 0**.

### ⏩ Co giãn Chặng D
- **Trễ:** bỏ 🧪 Fallback bằng Sheet (chỉ nói); rút 🧪 chữ/số còn 1 phút (thầy làm, lớp xem).
- **Dư:** học viên thêm quy tắc mới: đơn `kenhBan` = `Zalo` **và** `isHighValue` → cổng `VIP_Zalo`.

### ☕ GIẢI LAO · 01:25–01:35
🖥 Hiển thị trên màn hình: *"Ai kẹt mốc 00:25 hoặc 01:08 → gặp thầy ở giờ nghỉ."* Giảng viên đi một vòng sửa máy kẹt.

---

# CHẶNG E · HÀNH ĐỘNG THEO NHÁNH · 01:35–01:47 · 12 phút · slide 18

| ⏱ 12 phút | Màn hình: canvas, vùng các nhánh bên phải `Phan_Loai` | Loại: ôn B1, B2 + node gom (Aggregate) |
| --- | --- | --- |

**Mục tiêu:** học viên thấy mỗi cổng của Switch dẫn tới một hành động hợp lý; phân biệt **một tin/đơn** và **một tin gom**; thấy lại Sheets (Append or Update), Gmail, Telegram nhóm.

**Câu chốt phải thuộc:** *"Gửi **từng đơn** khi cần hành động ngay. **Gom** thành một tin khi chỉ cần biết."*

### E1 · Nhánh lỗi (4 phút): `Ghi_DonLoi`, `Gom_DonLoi`, `Bao_DonLoi`

**`Ghi_DonLoi`** · 🟢 Buổi 2 (callback):
🖥 Nhìn: nối từ cổng **false** của IF. Mở: Operation **Append or Update Row**, Document `LaNho_DonHang`, Sheet **`DonLoi`**, **Column to match on = `maDon`**, bảy cột: `maDon`, `tenKhach`, `sdt`, `tongTien`, `lyDoLoi`, `nhanVien`, `ngayGhi` (`{{ $now.toISO() }}`).
❓ *"Buổi 2 ta chọn `email` làm cột khóa. Sao hôm nay chọn `maDon`?"* → mỗi đơn **một mã riêng**, không thể trùng.
🗣 *"Chạy hai, ba lần, tab `DonLoi` vẫn 3 dòng. Đó là **chống trùng**, thao tác C+U của B2."*
🧪 **Thử:** Execute step `Ghi_DonLoi` hai lần → mở Sheet đếm dòng. `[chưa kiểm chứng: Execute step trên node có nhiều item]`

**`Gom_DonLoi`** · 🟠 Buổi 3: **Aggregate**, All Item Data, field `data`. 🗣 *"3 đơn lỗi gom thành **một** item, bên trong có mảng 3 phần tử."*
**`Bao_DonLoi`** · 🔵 Buổi 1: Telegram, Chat ID **cá nhân** (báo bộ phận kỹ thuật/chủ shop). Text (Expression):

```text
⚠ {{ $json.data.length }} đơn có dữ liệu lỗi, cần xem lại:
{{ $json.data.map(d => '• ' + d.maDon + ' (' + d.tenKhach + '): ' + (d.lyDoLoi || ('trạng thái lạ: ' + d.trangThai))).join('\n') }}
```
🗣 *"Ba đơn lỗi, **một** tin. Không ai muốn ba tin cho cùng một việc."* 🖥 Execute step, xem tin.
⚠ Có **hai dây** vào `Gom_DonLoi` (cổng false của IF và cổng Fallback của Switch): đơn có trạng thái lạ cũng được báo về đây. Hiện **Fallback rỗng** nên chỉ nhánh IF chạy.

### E2 · Nhánh Chờ chuyển khoản (3 phút): `Gom_ChoCK`, `Email_KeToan`
🖥 `Gom_ChoCK`: Aggregate, All Item Data, `data` → 1 item (8 đơn).
🖥 `Email_KeToan` · 🟢 Buổi 2 (Gmail HTML): Credential `Gmail_LaNho`, **To** = email của bạn, Subject `Lá Nhỏ: có {{ $json.data.length }} đơn chờ chuyển khoản`, **Email Type** HTML, Message:

```html
<p>Chào kế toán,</p>
<p>Có <b>{{ $json.data.length }}</b> đơn đang chờ chuyển khoản:</p>
<ul>
{{ $json.data.map(d => '<li>' + d.maDon + ' · ' + d.tenKhach + ' · ' + d.tongTienSo.toLocaleString('vi-VN') + 'đ · NV ' + d.nhanVien + '</li>').join('') }}
</ul>
<p>Tổng tiền chờ về: <b>{{ $json.data.reduce((s, d) => s + d.tongTienSo, 0).toLocaleString('vi-VN') }}đ</b></p>
```
🗣 *"Email HTML của Buổi 2, nhưng danh sách 8 đơn được **tự dựng** từ mảng `data`. Tổng chờ về **34.490.000**."* 🖥 Execute step, mở email.
🗣 *"Hôm nay To là email của mình, để lớp khỏi gửi nhầm cho khách. Ngoài đời, mỗi khách một email, To sẽ là `{{ $json.email }}`, đúng bài 'động hóa email đích' của B2."*
⚠ Email vào Thư rác: bình thường lần đầu.
⚠ `Forbidden... Gmail API has not been used`: giảng viên bật Gmail API (B2).

### E3 · Nhánh Hoàn tiền (1 phút): `Bao_HoanTien`
🖥 Telegram nhóm, Text: `↩ Hoàn tiền {{ $json.maDon }} · {{ $json.tenKhach }} · {{ $json.tongTienSo.toLocaleString('vi-VN') }}đ · NV {{ $json.nhanVien }}`. 🗣 *"Mỗi đơn hoàn **một tin**: kế toán phải xử lý từng khoản."* 
🗣 **Thảo luận 20 giây:** *"Đơn hoàn tiền có bị trừ hoa hồng không? Số neo mình **chưa trừ**. Quy tắc kinh doanh. Máy tính theo luật mình viết."*

### E4 · Nhánh VIP (3 phút): `Bao_VIP`
🖥 Telegram nhóm (Chat ID **âm**), Text (Expression):
`🌟 Đơn VIP {{ $json.maDon }} · {{ $json.tenKhach }} · {{ $json.tongTienSo.toLocaleString('vi-VN') }}đ · Hoa hồng {{ $json.commission.toLocaleString('vi-VN') }}đ · NV {{ $json.nhanVien }}`
❓ **Trả lời câu hỏi bắc cầu của Chặng B:** *"VIP gửi 6 tin hay 1 tin gom?"* → *"VIP: **6 tin**, vì quản lý phải chăm **từng** khách. Đơn lỗi: **1 tin gom**, vì chỉ cần biết. Quy tắc: cần hành động ngay thì từng đơn; chỉ cần biết thì gom."*
🖥 Execute step `Bao_VIP`: nhóm nhận 6 tin. 🗣 *"Telegram nhóm của Buổi 2: đổi Chat ID sang số âm là gửi cho cả nhóm."*

🌏 **Ngoài đời (1 phút):** *"Telegram, Discord là công cụ học cho dễ. Công ty Việt Nam hay dùng **Zalo**, ở chặng F. Công ty lớn có thể dùng Slack, Microsoft Teams. Với n8n **cùng một khuôn**: trigger, dữ liệu, gửi tin. Chỉ đổi node cuối."*

### ⚠ Hiệu chỉnh / lưu ý Chặng E
- `toLocaleString('vi-VN')` chỉ chạy được trên **số**. Các trường `tongTienSo`, `commission` đã là số nhờ Code (nếu dùng `tongTien` là chữ sẽ ra y nguyên chữ). `[chưa kiểm chứng định dạng dấu chấm trên 2.48.7]`
- `.map(...).join('\n')` trong Expression: nhìn như mật mã. *"Chỉ cần hiểu: biến mỗi đơn thành một dòng chữ, rồi nối các dòng lại."*

### ⏩ Co giãn Chặng E
- **Trễ:** chỉ mở E1 (Aggregate) và E4 (VIP); E2, E3 chỉ chiếu kết quả (email, tin Telegram) đã có từ demo.
- **Dư:** học viên đổi `Bao_VIP` sang gom 1 tin bằng `Aggregate` + `.map().join()`.

➡ *"Nhánh còn lại là 31 đơn thường, gửi Discord. Có một vấn đề: 31 tin liền tay."*

---

# MỤC 10 · LOOP OVER ITEMS + WAIT · 01:47–01:55 · 8 phút · slide 14, 15

| ⏱ 8 phút | Màn hình: node `Chia_Lo`, `Bao_Sale_Discord`, `Nghi_2s` + Discord web + slide 15 | Loại: lý thuyết + demo + thử |
| --- | --- | --- |

**Mục tiêu:** học viên hiểu **khi nào cần Loop** (chủ yếu: tránh gửi quá nhanh), cấu trúc **loop / done**, và lỗi **quên dây quay lại**.

**Câu chốt phải thuộc:** *"Phần lớn trường hợp **không cần Loop**, vì n8n đã tự lặp theo item. Chỉ cần khi gửi quá nhanh, hoặc theo lô."*

🗣 **Nói ngay điều bất ngờ (1 phút):**
> Hôm nay các bạn học Loop. Nhưng sự thật: **phần lớn trường hợp không cần**. n8n đã tự chạy node cho từng item, như các bạn thấy với `Bao_VIP`, 6 đơn 6 tin, **không cần vòng lặp**. Loop chỉ cần khi: một, dịch vụ **giới hạn tốc độ**. Hai, cần **gửi theo lô**. Ba, item sau cần **kết quả của item trước**.
> Ở đây 31 tin Discord/Telegram liên tiếp trong vài giây có thể bị dịch vụ từ chối (lỗi **429**, "gửi quá nhanh"). `[chưa kiểm chứng: Discord webhook có từ chối 31 tin liền không]` Nên mình chia **từng lô 5 tin, nghỉ 2 giây**.

🖥 Chiếu **slide 15** (3 bước: chia lô, thực thi và nghỉ, kết thúc). ⚠ Nói câu sửa: *"Slide gọi là 'Loop Node' và 'điều kiện thoát'. Tên đúng là **Loop Over Items**, tự dừng khi hết đơn. Lối ra là cổng **done**."*

### Demo 3 phút
🖥 Nhìn cụm: `Phan_Loai` cổng **Thuong** → `Chia_Lo` → `Bao_Sale_Discord` → `Nghi_2s` → **dây quay ngược về** `Chia_Lo`.
🖥 Mở `Chia_Lo` (**Loop Over Items**, **Batch Size = 5**). Chỉ **hai cổng ra**: **done** (hết dữ liệu, trên) và **loop** (đi xử lý đợt này, dưới). ⚠ Học viên hay nối nhầm hai cổng.
🖥 Mở `Bao_Sale_Discord`: nội dung `Đơn {{ $json.maDon }} · {{ $json.tenKhach }} · NV {{ $json.nhanVien }}: nhớ xác nhận giao hàng`. Mở `Nghi_2s`: **Wait**, After Time Interval, **2 giây**.
🖥 Execute step **`Nghi_2s`** hoặc chạy từ `Phan_Loai`; chiếu Discord web: **từng đợt 5 tin**, ngắt nhịp. Đếm số vòng: **31 đơn / 5 = 7 đợt** (6 đợt đủ 5, 1 đợt 1 đơn). 🗣 *"Mỗi lần quay lại Loop là một vòng. Hết đơn thì ra cổng done."*
🗣 **Cấu trúc để ghi:** `Loop (Batch 5) → xử lý → Wait 2s → nối ngược về Loop`; cổng **done** ra tiếp việc cuối.

### 🧪 Thử phá: quên nối dây quay lại (2 phút)
🖥 Xóa dây `Nghi_2s → Chia_Lo`, Execute step. 🗣 *"Đoán: bao nhiêu tin tới Discord?"* → Chỉ **5 tin** (đợt đầu). 🗣 *"**Lỗi chí mạng**: quên nối dây quay lại thì chỉ chạy đợt đầu. Không báo lỗi gì. Nối lại, chạy đủ 31."* **Nối lại dây.**

🗣 **Chốt (30 giây):** *"Ba lỗi trên slide 19: nhầm chữ/số, vòng lặp, undefined. Các bạn vừa **tự gặp** hai trong ba."*

⚠ Chờ Discord cả 14 giây: nói chuyện khác trong lúc chờ (đọc 🧪 phá và sửa ở Phụ lục E).
⚠ Học viên chưa có Discord: tắt `Bao_Sale_Discord` (phím `D`); Loop vẫn chạy, chỉ không có tin; xem số vòng bằng số trên dây.
⚠ Wait hơn ~65 giây có thể chuyển execution sang lưu DB `[chưa kiểm chứng]`; 2 giây không ảnh hưởng.

### ⏩ Co giãn
- **Trễ:** bỏ 🧪 quên dây (chỉ nói), rút demo còn 2 phút.
- **Dư:** đổi Batch Size 10, đếm lại số đợt (4); đổi Wait 1s.

➡ *"Còn phần cuối: báo cáo tổng hợp và Zalo."*

---

# CHẶNG F · BÁO CÁO VÀ ZALO · 01:55–02:10 · 15 phút · slide 12 (All Items)

| ⏱ 15 phút | Màn hình: canvas (cụm báo cáo, bên phải) + Zalo PC | Loại: lý thuyết + demo |
| --- | --- | --- |

**Mục tiêu:** học viên thấy **Code All Items** (thấy cả bảng), **Summarize** theo nhóm, **`$('Tên_Node')`**, và **HTTP Request** (node tự viết phiếu).

**Câu chốt phải thuộc:** *"Không có node sẵn thì tự viết phiếu: địa chỉ, cách gửi, nội dung. HTTP Request là chìa khóa vạn năng."*

### F1 · `Tong_Theo_NV` · Summarize (3 phút)
🖥 Nhìn: **cũng mọc ra từ `Tinh_Hoa_Hong`** (cùng chỗ với IF). 🗣 *"Buổi 2: **một chỗ làm sạch, nhiều chỗ nhận.** `Tinh_Hoa_Hong` tính xong, một nhánh đi phân loại, một nhánh đi tổng hợp."*
🖥 Mở: **Fields to Summarize**: Sum của `tongTienSo`; Sum của `commission`. **Fields to Split By:** `nhanVien`. Execute step: OUTPUT **4 item** (Tuấn, Linh, Mai, Huy). Mở xem tên trường đầu ra (nhiều khả năng `sum_tongTienSo`, `sum_commission`). Nếu khác, ghi lại và sửa mã ở F2.
🗣 *"50 dòng thành 4 dòng: mỗi nhân viên một dòng. Như bảng tổng hợp **Pivot Table** của Excel."*
✅ Tuấn 89.740.000 · Linh 75.800.000 · Mai 58.570.000 · Huy 54.870.000.

### F2 · `Soan_Bao_Cao` · Code **All Items** (4 phút) · slide 12
🖥 Mở: **Mode: Run Once for All Items**. 🗣 *"Đối lập với `Tinh_Hoa_Hong`: node này chạy **một lần**, thấy **cả bảng 4 dòng**. Tổng, xếp hạng cần thấy cả bảng."* Mã:

```javascript
// Mode: Run Once for All Items
const vnd = n => Number(n).toLocaleString('vi-VN') + 'đ';

// 4 dòng từ Summarize, xếp theo doanh thu giảm dần
const theoNV = $input.all()
  .map(i => i.json)
  .sort((a, b) => b.sum_tongTienSo - a.sum_tongTienSo);

const tong    = theoNV.reduce((s, r) => s + r.sum_tongTienSo, 0);
const hoaHong = theoNV.reduce((s, r) => s + r.sum_commission, 0);

// Lấy lại 50 đơn từ node Tinh_Hoa_Hong để đếm
const tatCa       = $('Tinh_Hoa_Hong').all().map(i => i.json);
const soDon       = tatCa.length;
const soDonCoTien = tatCa.filter(d => d.tongTienSo > 0).length;
const soLoi       = tatCa.filter(d => d.loiDuLieu).length;
const soVIP       = tatCa.filter(d => d.isHighValue).length;

const bangXepHang = theoNV
  .map((r, i) => `${i + 1}. ${r.nhanVien}: ${vnd(r.sum_tongTienSo)}`)
  .join('\n');

const noiDung =
`📊 Báo cáo đơn hàng Lá Nhỏ Store
Tổng ${soDon} đơn (${soLoi} đơn lỗi dữ liệu cần xem lại)
Doanh thu (${soDonCoTien} đơn có tiền): ${vnd(tong)}
Hoa hồng 5%: ${vnd(hoaHong)}
Đơn VIP: ${soVIP}

Xếp hạng nhân viên:
${bangXepHang}`;

return [{ json: { soDon, soDonCoTien, soLoi, soVIP, tong, hoaHong, noiDung } }];
```
🗣 Đọc nhanh: *"`$input.all()` lấy cả 4 dòng. `.sort` xếp giảm dần. `.reduce` cộng dồn. **`$('Tinh_Hoa_Hong').all()`** lấy 50 đơn từ node khác theo tên, như `$('Chuan_Hoa')` ở Buổi 2, nên đặt tên node rõ quan trọng. Cuối cùng trả về **một** item có `noiDung`: cả báo cáo là một đoạn chữ."*
🖥 Execute step. OUTPUT: `tong` 278980000, `hoaHong` 13949000, `soVIP` 7, `soDonCoTien` 48, `soLoi` 3, `noiDung` đủ xếp hạng. 🗣 *"Số neo ở Chặng C đọc từ chính node này."*
⚠ Tên trường Summarize khác `sum_tongTienSo`: sửa mã cho khớp OUTPUT của F1. Đây là một lần **đọc OUTPUT trước khi viết**.
⚠ `$('Tinh_Hoa_Hong')` báo "node chưa chạy": chạy `Tinh_Hoa_Hong` trước (Execute step trên `Soan_Bao_Cao` thường tự chạy các node phía trước).

### F3 · `Bao_Cao_Nhom` (1 phút) · 🔵🟢
🖥 Telegram nhóm, Text = `{{ $json.noiDung }}`. Execute step: nhóm nhận báo cáo. 🗣 *"Một tin tổng hợp. Cả báo cáo gói sẵn trong **một** trường `noiDung`, nên node gửi tin chỉ có một ô."*
✅ **Mốc 02:10:** Telegram nhóm có báo cáo (ai có nhóm).

### F4 · `Gui_Zalo` · HTTP Request (7 phút, không có slide)

> **Điều kiện (chốt 30/11/2026):** B2 có **Lab D Zalo** làm khi còn giờ. **Nếu lớp đã làm Lab D ở B2:** rút còn **3 phút** (Execute, chiếu Zalo, câu chốt), phần còn lại trả cho Mục 12. **Nếu chưa:** làm đủ 7 phút như dưới đây. **Không bỏ** (B1 đã hứa).

| Ô trong node `Gui_Zalo` | Giá trị |
| --- | --- |
| Method | `POST` |
| URL | `https://bot-api.zaloplatforms.com/bot<TOKEN>/sendMessage` (token **liền sau chữ `bot`**) |
| Send Body | Bật · Body Content Type **JSON** · Specify Body **Using Fields Below** |
| Body `chat_id` | `chat_id` của bạn (Fixed) |
| Body `text` | `{{ $json.noiDung }}` (tối đa 2000 ký tự) |

🖥 **Làm gì (nhịp "Nhìn, Mở, Hiểu"):**
1. **Nhìn:** `Gui_Zalo` mọc ra từ `Soan_Bao_Cao`, cạnh `Bao_Cao_Nhom`. 🗣 *"Cùng báo cáo, hai nơi: Telegram và Zalo."*
2. **Gợi lại (30 giây):**
   > Buổi 1 có bạn hỏi: gửi tin về Zalo được không? Mình hứa Buổi 3 làm. Lá Nhỏ Store bán hàng ở Việt Nam, khách và nhân viên đều dùng Zalo. Bây giờ mình cho các bạn xem cùng báo cáo này đi qua Zalo.
3. **Chạy (1 phút):** Execute step `Gui_Zalo`, chiếu **Zalo PC** (hoặc giơ điện thoại). 🗣 *"Rung rồi. Đây là **Zalo Bot**, bot chính chủ của Zalo, tạo bằng cách nhắn OA 'Zalo Bot Manager' trên điện thoại, mất hai phút."*
4. **Mở node (2 phút, **không để lộ ô URL**):**
   > n8n **không có** node Zalo. Nên mình dùng node này: **HTTP Request**. Mình tự điền ba thứ như viết một lá thư. **Địa chỉ**: URL của Zalo, có chìa khóa của bot nằm trong đó, nên mình che. **Cách gửi**: POST, nghĩa là "gửi nội dung đi". **Nội dung**: hai ô, `chat_id` là gửi cho ai, `text` là gửi gì. Ô `text` kéo thả như Telegram.
   > Node Telegram là **mẫu phiếu có sẵn**, chỉ việc điền. HTTP Request là **tự viết phiếu**. Ứng dụng nào có API, viết đúng phiếu là n8n nói chuyện được. Buổi 4 mình dùng lại đúng node này, gọi AI.
5. **OUTPUT (30 giây):** `"ok": true`, `message_id`. 🗣 *"Zalo trả lời: nhận rồi. Nếu sai: `false` kèm lý do ở ô `description`. Đọc lỗi trước, như mọi khi."*
6. **Ba điều cần biết (1 phút):**
   > Một: người nhận phải **nhắn cho bot trước**, bot mới có `chat_id`. Muốn nhắn tới **số điện thoại** khách thì dùng Zalo OA và ZNS, **có phí**. Hai: gói miễn phí của Zalo Bot có **hạn mức tin mỗi tháng** (tại tài liệu Zalo đọc ngày 30/11/2026: 3.000 tin/tháng, 3 bot, mỗi bot 50 người). Ba: **token nằm ngay trong URL**, nên file JSON có token, đừng gửi lung tung.

❓ *"Có gửi được cho nhóm Zalo không?"* → *"Tài liệu ghi chức năng nhóm của bot còn **thử nghiệm** (Beta). Thầy chưa làm được. Khi Zalo mở, cách làm chỉ khác cái mã người nhận. Thầy trả lời trên nhóm lớp."* `[chưa kiểm chứng]`
⚠ **Không** hướng dẫn công cụ "tự động Zalo cá nhân": không phải API chính thức, vi phạm điều khoản, dễ khóa nick.
⚠ **Không chiếu ô URL.** Lỡ lộ: Zalo Bot Creator → reset token. **File gửi lớp để `Gui_Zalo` tắt, URL có chỗ trống `<DAN_TOKEN>`**.
⚠ Học viên chưa có Zalo Bot: **nhìn demo**, node `Gui_Zalo` để **tắt** (không lỗi). Ai muốn làm: Phụ lục L của B2 (`B2_PhuLucL_Nhom_Telegram_Zalo.pdf`), khoảng 20 phút, **bước tạo bot làm trên điện thoại**.

🌏 **Ngoài đời (1 phút):** *"Zalo Bot nhắn cho người **đã nhắn bot**: hợp nhắn nội bộ và chăm khách quen. Muốn nhắn tới **số điện thoại** khách mới (ví dụ báo 'đơn của bạn đã giao') thì dùng **Zalo OA kèm ZNS**: có phí từng tin, mẫu tin phải được Zalo duyệt. Cả hai đều nối vào n8n bằng **HTTP Request** như node vừa xem."*

### ⏩ Co giãn Chặng F
- **Trễ:** F1 chỉ mở xem OUTPUT; F2 chỉ đọc 3 dòng `$input.all()`, `.reduce`, `$('Tinh_Hoa_Hong')`; F4 còn 3 phút.
- **Dư:** học viên thêm vào `noiDung` dòng "Đơn miễn ship: 19"; hoặc thử `Soan_Bao_Cao` chế độ Each Item để thấy khác biệt.
- **Zalo không đến:** mở OUTPUT đã ghim (`ok: true`) và ảnh chụp tin.

➡ *"Cả flow các bạn đã đi qua. Giờ làm điều thú vị: phá nó."*

---

# MỤC 12 · PHÁ VÀ SỬA THEO CẶP · 02:10–02:20 · 10 phút · slide 19

| ⏱ 10 phút | Màn hình: canvas học viên; Phụ lục E chiếu | Loại: **thực hành theo cặp** |
| --- | --- | --- |

**Mục tiêu:** học viên **tự đọc OUTPUT** để tìm lỗi; ôn **ba lỗi** của slide 19 bằng chính trải nghiệm; chuẩn bị tinh thần "dựng lại" ở nhà.

**Câu chốt phải thuộc:** *"Chạy trước, đọc OUTPUT sau. Lỗi nằm ở chỗ dữ liệu **thôi đúng**."*

### Cách chơi (1 phút)
> Làm theo cặp. Bạn A quay mặt đi. Bạn B **phá một chỗ** trong flow, bằng một trong 6 cách ở bảng trên màn hình, rồi Execute step. Bạn A quay lại, **tìm ra** chỗ nào bị phá, **chỉ bằng cách đọc OUTPUT và số trên dây**. 3 phút một lượt, rồi đổi vai. Phá xong **sửa lại**.

🖥 Chiếu bảng (Phụ lục E, rút gọn):

| # | B phá | A thấy gì | Lỗi slide 19 |
| --- | --- | --- | --- |
| 1 | Ở `Tinh_Hoa_Hong` bỏ `Number(...)`, dùng `don.tongTien` | Báo cáo: doanh thu **0đ** nhưng hoa hồng vẫn có; `Hoan_Tien` thành 3 | **Nhầm kiểu** |
| 2 | Xóa dây `Nghi_2s → Chia_Lo` | Discord chỉ 5 tin | **Vòng lặp** |
| 3 | Gõ `don.tongtien` (thường) | `tongTienSo` = 0 cả 50 dòng, không lỗi | **Undefined** |
| 4 | Kéo quy tắc `VIP` lên trên `Cho_CK` | VIP 7, Cho_CK 7 | (thứ tự) |
| 5 | Tắt **Fallback Output** rồi đổi trạng thái 1 đơn thành `Đã huỷ` | Tổng cổng = 49 (mất đơn) | (Fallback) |
| 6 | Đổi **Column to match on** của `Ghi_DonLoi` sang cột khác | Tab `DonLoi` thêm dòng trùng | (chống trùng) |

🖥 Giảng viên đi quanh lớp, **không sửa hộ**, chỉ hỏi *"Đã đọc OUTPUT của node nào chưa?"*

### Chốt (2 phút) · slide 19
🖥 Chiếu **slide 19** (3 lỗi). 🗣 *"Ba lỗi trên slide. Các bạn **vừa tự gây ra** cả ba."*

| Lỗi (slide 19) | Các bạn gặp ở | Cách phòng |
| --- | --- | --- |
| **Nhầm kiểu so sánh** (`"10"` vs `10`) | Chặng A (dấu nháy), Chặng D (`Thu_IF`) | `Number()` ở Code; chọn đúng kiểu ở IF/Switch |
| **Vòng lặp vô tận / hỏng** | Mục 10 (xóa dây quay lại) | Dây quay lại **phải có**; Loop tự dừng ở cổng done |
| **Undefined / NaN** | Chặng C (gõ sai tên cột), Chặng A (`\|\| ''`) | `Number(x) \|\| 0`, `\|\| ''`; so **số neo** |

⏩ **Trễ:** chơi **một** lượt (5'), bảng chỉ 3 dòng đầu.

➡ *"Cuối cùng, các bạn mang cái gì về?"*

---

# MỤC 13 · TỔNG KẾT, BÀI VỀ NHÀ · 02:20–02:30 · 10 phút · slide 20

| ⏱ 10 phút | Màn hình: slide 20 (nói lại bài về nhà đã **đổi**), Phụ lục I | Loại: nói + hỏi đáp |
| --- | --- | --- |

### 🗣 Năm điều cần nhớ (2 phút)
> **Một:** nhiều dòng thì n8n **tự lặp**: mỗi dòng là một item. Phần lớn không cần Loop.
> **Hai:** **Split Out xé, Aggregate gom, Summarize tính.**
> **Ba:** **IF** có hai cửa, **Switch** nhiều cửa, và luôn có **Fallback**. Thứ tự quy tắc là thứ tự ưu tiên.
> **Bốn:** **Code**: ép số, trả `{ json: ... }`, và luôn so **số neo**. Lệch số mà không báo lỗi là nguy hiểm nhất.
> **Năm:** không có node sẵn thì dùng **HTTP Request**: tự viết phiếu.

### ❓ Exit ticket (2 phút)
Mỗi học viên viết 1 câu vào chat lớp: *"Đơn **DH0015** đi đến đâu, và vì sao?"* (**Cho_CK**, vì quy tắc `Cho_CK` đứng trên `VIP`; khớp thứ tự ưu tiên.) Ai trả lời được là hiểu Switch. Có thể hỏi thêm: *"Đơn DH0027 đi đâu?"* (IF false → `Ghi_DonLoi` và tin gom đơn lỗi).

### 🗣 Bài về nhà (3 phút), đổi theo cách dạy mới
> Hôm nay các bạn **xem và chạy** một workflow có sẵn. Bài về nhà là **dựng lại**, vì đọc khác làm.

| Mức | Việc | Gợi ý |
| --- | --- | --- |
| **Bắt buộc** | **Dựng lại từ canvas trống**, đặt tên `03_DonHang_TuLam`, gồm chuỗi chính: `Bat_Dau → Doc_DonHang → Chuan_Hoa_Don → Tinh_Hoa_Hong → Du_Lieu_Hop_Le → Phan_Loai`, **ít nhất 2 nhánh gửi tin** (VIP và Đơn lỗi), có **Fallback** | Mở file mẫu xem được, nhưng **tự gõ**, không Ctrl+C node |
| **Bắt buộc** | **Số neo khớp**: tổng `278980000`, hoa hồng `13949000`, VIP `7` | Chụp OUTPUT |
| **Nâng cao** | Thêm **báo cáo tổng hợp** (`Tong_Theo_NV` + `Soan_Bao_Cao`) gửi 1 tin | |
| **Nâng cao** | Gửi báo cáo qua **Zalo** bằng HTTP Request (Phụ lục L của B2) | |
| **Nâng cao 2** | Thêm **cổng form**: `On form submission` nhập một đơn mới, nối vào `Chuan_Hoa_Don` (đổi tên trường có dấu bằng một node Edit Fields) | Ôn B2, thấy "nhiều cổng vào, một đường xử lý" |

**Chấm (thang 10):** (1) số neo khớp (3 điểm); (2) dòng lỗi không làm sập flow, có IF hoặc Fallback (2); (3) Switch đúng thứ tự, có Fallback (2); (4) tên node rõ nghĩa theo việc (1); (5) không lộ token/Chat ID khi nộp (1); (6) tối thiểu 2 nhánh gửi tin chạy được (1). **Nộp:** Export JSON, **xóa token Zalo (nếu có)** trước khi gửi.

⚠ **Không bấm Publish.** Schedule `Hang_Ngay_18h` để tắt.

### 🗣 Xem trước Buổi 4 (1 phút)
> Buổi 4 mình đưa **AI** vào workflow. Các bạn lấy trước **khóa API Gemini** ở aistudio.google.com (miễn phí có hạn mức), hoặc OpenAI. **Không dán khóa vào chat.** Và nhớ node **HTTP Request** hôm nay: Buổi 4 mình dùng lại.

### Hỏi đáp và đánh giá (2 phút)
🖥 Phát phiếu đánh giá. **Hỏi riêng về cách dạy mới:** *"Xem cả flow trước, rồi từng node: cách này với bạn **dễ hơn hay khó hơn** cách dựng từng bước? Chỗ nào ngợp nhất?"* (Dữ liệu để quyết định B4–B6 có dùng tiếp không; **ghi lại số tay giơ**.)

### 🖥 Việc sau buổi (giảng viên)
- Nhắc học viên **Export JSON** `03_DonHang_TuLam` và xóa token.
- **Ghi lại:** mốc nào trễ, node nào nhiều người kẹt, số phút thực tế mỗi chặng → cập nhật bảng giờ.
- Chuyển các `[chưa kiểm chứng]` đã xác nhận sang bảng ở Phụ lục H.

---

# PHỤ LỤC

| Phụ lục | Nội dung | Đối tượng |
| --- | --- | --- |
| **A** | Bảng dựng `03_DonHang` từng node (26 node + Sticky) | Giảng viên |
| **B** | Làm sạch file mẫu trước khi gửi lớp | Giảng viên |
| **C** | Chuẩn bị của học viên (PDF) | Học viên |
| **D** | Google Sheet mẫu `LaNho_DonHang` | Giảng viên |
| **E** | Bảng phá và sửa (đầy đủ) | Giảng viên, học viên |
| **F** | Câu hỏi thường gặp | Giảng viên |
| **G** | Cứu nhanh | Giảng viên |
| **H** | Chưa kiểm chứng | Giảng viên |
| **I** | Bài về nhà và tiêu chí chấm | Học viên |

---

## Phụ lục A · Bảng dựng `03_DonHang` từng node

> Bản đầy đủ, có thao tác bấm và sơ đồ: `n8n_B3_HuongDan_Dung_Demo_03DonHang.md`. Bảng dưới là bản tóm tắt.
>
> Dựng theo thứ tự dưới đây, chạy thử từng chặng, **so mọi số với mục 0.5**. Quy ước: tên node theo việc, không dấu, `Chu_Hoa_Gach_Duoi`. Tên cột và tên trường không dấu (`tenKhach`, `tongTien`).

### A.1. Chặng A: cổng vào và dữ liệu

| # | Tên node | Loại (tên trong n8n) | Cấu hình |
| --- | --- | --- | --- |
| 1 | `Bat_Dau` | Trigger manually | (không cấu hình) |
| 2 | `Hang_Ngay_18h` | Schedule Trigger | Trigger Interval **Days**, Days Between **1**, Hour **18**, Minute **0**. **Tắt node** (disabled). Nối vào `Doc_DonHang` |
| 3 | `Doc_DonHang` | Google Sheets | Credential `GoogleSheets_LaNho`; Resource **Sheet Within Document**; Operation **Get Row(s)**; Document: From list → `LaNho_DonHang`; Sheet: `DonHang`; Filters: không. Nhận từ `Bat_Dau` và `Hang_Ngay_18h` |
| 4 | `Chuan_Hoa_Don` | Edit Fields (Set) | Mode **Manual Mapping**; **Include Other Input Fields: bật, All**. Trường: `tenKhach` (String) `{{ ($json.tenKhach \|\| '').trim() }}`; `sdt` (String) `{{ String($json.sdt \|\| '').replace(/\D/g, '') }}`; `email` (String) `{{ ($json.email \|\| '').trim().toLowerCase() }}`; `ngayDatVN` (String) `{{ DateTime.fromISO($json.ngayDat).toFormat('dd/MM/yyyy') }}` |

### A.2. Chặng B: phòng thí nghiệm mảng (nối từ `Bat_Dau`)

| # | Tên node | Loại | Cấu hình |
| --- | --- | --- | --- |
| 5 | `Don_Mau_3_Mon` | Edit Fields (Set) | Mode **JSON**; JSON như ở Chặng B2 (đơn `DH-MAU`, 3 món: Kem dưỡng 2×250000, Sữa rửa mặt 1×180000, Toner 3×120000) |
| 6 | `Xe_Mon` | Split Out | Fields To Split Out: `items`; Include: **All Other Fields** |
| 7 | `Tinh_Tien_Mon` | Edit Fields (Set) | Manual Mapping, Include Other Input Fields: **All**; `sp` `{{ $json.items.sp }}`; `sl` (**Number**) `{{ $json.items.sl }}`; `thanhTien` (**Number**) `{{ $json.items.sl * $json.items.gia }}` |
| 8 | `Gom_Lai` | Aggregate | **All Item Data (Into a Single List)**; Put Output in Field: `data` |
| 9 | `Tong_Don` | Summarize | Fields to Summarize: **Sum** `thanhTien`; **Sum** `sl` |

Nối: `Bat_Dau → Don_Mau_3_Mon → Xe_Mon → Tinh_Tien_Mon → Gom_Lai` và `Tinh_Tien_Mon → Tong_Don`. Kỳ vọng: `Xe_Mon` 3 item; `Tong_Don` `sum_thanhTien` 1040000, `sum_sl` 6.

### A.3. Chặng C: Code

| # | Tên node | Loại | Cấu hình |
| --- | --- | --- | --- |
| 10 | `Tinh_Hoa_Hong` | Code | Mode **Run Once for Each Item**; Language **JavaScript**; mã ở **mục C2** (dán nguyên). Nối từ `Chuan_Hoa_Don`; mọc **2 dây ra**: `Du_Lieu_Hop_Le` và `Tong_Theo_NV` |

### A.4. Chặng D: rẽ nhánh

| # | Tên node | Loại | Cấu hình |
| --- | --- | --- | --- |
| 11 | `Du_Lieu_Hop_Le` | IF | Condition: `{{ $json.loiDuLieu }}` · **Boolean** · **is false**. **true** → `Phan_Loai`; **false** → `Ghi_DonLoi` và `Gom_DonLoi` |
| 12 | `Phan_Loai` | Switch | Mode **Rules**, **Send data to all matching outputs: tắt**. Quy tắc theo thứ tự: (0) `{{ $json.trangThai }}` = `Chờ chuyển khoản`, tên `Cho_CK`; (1) = `Đã hoàn tiền`, `Hoan_Tien`; (2) `{{ $json.isHighValue }}` is true, `VIP`; (3) `{{ $json.trangThai }}` = `Đã thanh toán`, `Thuong`. Options → **Fallback Output: Extra Output**; **Rename Fallback Output**: `Khong_Ro` |

⚠ Thứ tự quy tắc **cố ý**: `Cho_CK` trên `VIP`. Chép chữ `Chờ chuyển khoản`, `Đã hoàn tiền`, `Đã thanh toán` **từ Sheet** để đúng dấu.

### A.5. Chặng E: các nhánh

| # | Tên node | Loại | Nhận từ | Cấu hình |
| --- | --- | --- | --- | --- |
| 13 | `Ghi_DonLoi` | Google Sheets | IF false | Credential `GoogleSheets_LaNho`; Operation **Append or Update Row**; Document `LaNho_DonHang`; Sheet **`DonLoi`**; Column to match on **`maDon`**; Map Each Column Manually: `maDon`, `tenKhach`, `sdt`, `tongTien`, `lyDoLoi`, `nhanVien` (mỗi cột kéo từ trường cùng tên), `ngayGhi` = `{{ $now.toISO() }}` |
| 14 | `Gom_DonLoi` | Aggregate | IF false, Switch Fallback | All Item Data, field `data` |
| 15 | `Bao_DonLoi` | Telegram | `Gom_DonLoi` | Credential `Telegram_LaNho`; **Send Message**; Chat ID **cá nhân**; Text: mã ở E1 |
| 16 | `Gom_ChoCK` | Aggregate | Switch 0 | All Item Data, field `data` |
| 17 | `Email_KeToan` | Gmail | `Gom_ChoCK` | Credential `Gmail_LaNho`; Send; To **email của bạn**; Subject `Lá Nhỏ: có {{ $json.data.length }} đơn chờ chuyển khoản`; Email Type **HTML**; Message: HTML ở E2 |
| 18 | `Bao_HoanTien` | Telegram | Switch 1 | Chat ID **nhóm**; Text ở E3 |
| 19 | `Bao_VIP` | Telegram | Switch 2 | Chat ID **nhóm**; Text ở E4 |
| 20 | `Chia_Lo` | Loop Over Items | Switch 3 | **Batch Size 5**. Cổng **loop** → `Bao_Sale_Discord`; cổng **done** để trống |
| 21 | `Bao_Sale_Discord` | Discord | `Chia_Lo` (loop) | Credential `Discord_LaNho` (webhook); Message: `Đơn {{ $json.maDon }} · {{ $json.tenKhach }} · NV {{ $json.nhanVien }}: nhớ xác nhận giao hàng` |
| 22 | `Nghi_2s` | Wait | `Bao_Sale_Discord` | Resume **After Time Interval**; Amount **2**; Unit **Seconds**. **Dây ra nối ngược về `Chia_Lo`** |

### A.6. Chặng F: báo cáo và Zalo

| # | Tên node | Loại | Nhận từ | Cấu hình |
| --- | --- | --- | --- | --- |
| 23 | `Tong_Theo_NV` | Summarize | `Tinh_Hoa_Hong` | Fields to Summarize: **Sum** `tongTienSo`; **Sum** `commission`. Fields to Split By: `nhanVien` |
| 24 | `Soan_Bao_Cao` | Code | `Tong_Theo_NV` | Mode **Run Once for All Items**; mã ở **F2** (kiểm lại tên trường `sum_...` theo OUTPUT thật) |
| 25 | `Bao_Cao_Nhom` | Telegram | `Soan_Bao_Cao` | Chat ID **nhóm**; Text `{{ $json.noiDung }}` |
| 26 | `Gui_Zalo` | HTTP Request | `Soan_Bao_Cao` | Method POST; URL `https://bot-api.zaloplatforms.com/bot<TOKEN>/sendMessage`; Send Body **bật**; Body Content Type **JSON**; Specify Body **Using Fields Below**; `chat_id` (Fixed), `text` `{{ $json.noiDung }}`. **Bản gửi lớp: tắt node, URL để `<DAN_TOKEN>`** |

### A.7. Sticky Note

| Sticky | Màu | Nội dung |
| --- | --- | --- |
| Chú giải màu | trắng | `🔵 Buổi 1 · 🟢 Buổi 2 · 🟠 Buổi 3 (mới). Thử nghiệm bằng Execute step, đừng bấm chạy cả flow.` |
| `CHẶNG A` | 🔵/🟢 | `CHẶNG A · CỔNG VÀO & DỮ LIỆU · Buổi 1 + 2` |
| `CHẶNG B` | 🟠 | `CHẶNG B · MẢNG, SPLIT OUT, AGGREGATE · Buổi 3` |
| `CHẶNG C` | 🟠 | `CHẶNG C · CODE · Buổi 3` |
| `CHẶNG D` | 🟠 | `CHẶNG D · IF & SWITCH · Buổi 3` |
| `CHẶNG E` | 🔵🟢🟠 | `CHẶNG E · HÀNH ĐỘNG THEO NHÁNH` |
| `CHẶNG F` | 🟠 | `CHẶNG F · BÁO CÁO & ZALO (HTTP Request)` |

### A.8. Danh sách kiểm sau khi dựng

| ☐ | Kiểm |
| --- | --- |
| ☐ | `Doc_DonHang` 50 item; `sdt` còn số 0 đầu |
| ☐ | `Tinh_Hoa_Hong`: `tong` 278980000, `hoaHong` 13949000, `soVIP` 7, `soDonCoTien` 48 |
| ☐ | IF 47/3; Switch 8/2/6/31/0 |
| ☐ | `Ghi_DonLoi` chạy hai lần: tab `DonLoi` vẫn 3 dòng |
| ☐ | Telegram nhóm nhận: 6 VIP + 2 hoàn + 1 lỗi + 1 báo cáo = **10 tin**; Discord 31; Gmail 1; Zalo 1 |
| ☐ | Xóa dây `Nghi_2s → Chia_Lo`: chỉ 5 tin Discord (rồi nối lại) |
| ☐ | Đổi trạng thái 1 đơn thành `Đã huỷ`: Fallback 1 đơn (rồi đổi lại) |
| ☐ | Đổi `NGUONG_VIP` 15 triệu: `soVIP` = 3 (rồi đặt lại) |
| ☐ | Tổng thời gian chạy cả flow (khoảng chục giây) |

---

## Phụ lục B · Làm sạch file mẫu trước khi gửi lớp

> **Bắt buộc.** File JSON **không chứa credential**, nhưng **chứa**: Chat ID, token Zalo trong URL, email, ID Google Sheet, dữ liệu ghim (pin data).

| Bước | Làm |
| --- | --- |
| 1 | Làm trên **bản sao**: `03_DonHang_Mau` (không sửa bản giảng viên) |
| 2 | **Bỏ ghim** (unpin) mọi node có ghim (đặc biệt `Gui_Zalo`) |
| 3 | `Bao_DonLoi`, `Bao_HoanTien`, `Bao_VIP`, `Bao_Cao_Nhom`: Chat ID đổi thành chữ **`DAN_CHAT_ID_CUA_BAN`** |
| 4 | `Email_KeToan`: To đổi thành `DAN_EMAIL_CUA_BAN@gmail.com` |
| 5 | `Gui_Zalo`: URL `https://bot-api.zaloplatforms.com/bot<DAN_TOKEN>/sendMessage`, `chat_id` = `DAN_CHAT_ID_ZALO`; **tắt node** |
| 6 | Tải JSON (menu `...` → **Download**) |
| 7 | **Mở JSON bằng Notepad**, tìm: ký tự `bot-api.zaloplatforms.com` (token đứng ngay sau `bot`), **chuỗi số dài 9–10 chữ số** (Chat ID), `@gmail.com`, `pinData`, `docs.google.com`/ID Sheet thật. Phải sạch |
| 8 | Import thử **vào một n8n sạch** (hoặc tài khoản khác): thấy ⚠ ở 8 node là đúng |

⚠ ID Google Sheet của giảng viên nằm trong JSON: **không phải bí mật nguy hiểm** (Sheet chỉ ai được chia sẻ mới mở), nhưng học viên phải chọn lại Document, đúng như hướng dẫn.

---

## Phụ lục C · Chuẩn bị của học viên (gửi trước 2 ngày)

<!-- PDF: B3_PhuLucC_ChuanBi | Buổi 3 · Chuẩn bị trước buổi học | Nhận workflow 03_DonHang và cho nó chạy được trên máy bạn -->

### Buổi 3 làm gì?

Buổi 3, thầy cho bạn **một workflow hoàn chỉnh** của Lá Nhỏ Store (xử lý 50 đơn hàng), chạy cho cả lớp xem, rồi **cùng mở từng node ra** để hiểu. Để bắt đầu đúng giờ, bạn làm **5 bước** dưới đây ở nhà. Mất khoảng **20 phút**. Chưa xong cũng không sao: lên lớp mình làm cùng.

### 5 bước

1. **Lấy bảng dữ liệu.** Bấm link thầy gửi (đuôi `/copy`) → **Make a copy**. Bạn có file `LaNho_DonHang` của riêng mình, có hai tab: `DonHang` (50 đơn) và `DonLoi` (trống, chỉ có tiêu đề).
2. **Tải file `03_DonHang_Mau.json`** thầy gửi.
3. **Import vào n8n.** Trong n8n: **Create workflow** → mở file JSON bằng Notepad → **Ctrl+A, Ctrl+C** → bấm vào khoảng trống trên canvas, **Ctrl+V**. Đặt tên workflow `03_DonHang`, **Ctrl+S**. Bạn thấy nhiều node có tam giác đỏ ⚠: **bình thường**. File chỉ chứa sơ đồ, không chứa chìa khóa của bạn.
4. **Gắn credential cho 8 node có ⚠.** Mở từng node, chọn credential bạn đã tạo ở Buổi 1, 2:

   | Node | Chọn | Làm thêm |
   | --- | --- | --- |
   | `Doc_DonHang`, `Ghi_DonLoi` | `GoogleSheets_LaNho` | Chọn lại **Document** = `LaNho_DonHang` (của bạn). Sheet: `DonHang` và `DonLoi` |
   | `Bao_DonLoi` | `Telegram_LaNho` | **Chat ID** = số của bạn (như Buổi 1) |
   | `Bao_VIP`, `Bao_HoanTien`, `Bao_Cao_Nhom` | `Telegram_LaNho` | **Chat ID** nhóm (số âm). Chưa có nhóm: dán số cá nhân |
   | `Bao_Sale_Discord` | `Discord_LaNho` | |
   | `Email_KeToan` | `Gmail_LaNho` | **To** = email **của bạn** |

   **Chưa có Discord, Gmail hoặc nhóm Telegram?** Chọn node đó, bấm phím **D** để **tắt**. Không sao cả.
5. **Kiểm tra:** mở `Doc_DonHang` → **Execute step** → bên phải thấy **50 item**. Xong!

### Lưu ý

- **Không bấm Publish.** **Không bấm Execute workflow** trước giờ học (sẽ gửi hàng chục tin cho chính bạn).
- Đừng chụp màn hình lộ **Chat ID**, **token**, **Webhook URL**.
- Kẹt chỗ nào: chụp màn hình (che Chat ID) gửi nhóm lớp, thầy trả lời trước giờ học.

<!-- /PDF -->

---

## Phụ lục D · Google Sheet mẫu `LaNho_DonHang`

| Việc | Cách |
| --- | --- |
| Tạo Sheet | Google Sheets mới `LaNho_DonHang`, hai tab: `DonHang`, `DonLoi` |
| Nhập 50 đơn | Tab `DonHang`: **File → Import → Upload** `don_hang_50.csv` → **Replace current sheet**, **bỏ tick "Convert text to numbers, dates, and formulas"** (để `sdt` giữ số 0 đầu và `tongTien` giữ nguyên dạng chữ, kể cả `3.450.000`) |
| Kiểm | Hàng 1 là tiêu đề: `maDon, ngayDat, tenKhach, sdt, email, tongTien, trangThai, kenhBan, nhanVien`; 50 dòng dữ liệu; `sdt` bắt đầu `09...` |
| Tab `DonLoi` | Chỉ hàng 1: `maDon, tenKhach, sdt, tongTien, lyDoLoi, nhanVien, ngayGhi` |
| Chia sẻ | **Chia sẻ → Bất kỳ ai có đường liên kết → Người xem**; link gửi lớp đổi `/edit...` thành `/copy` |
| Khóa dữ liệu | Học viên **không** sửa bản gốc của giảng viên (chỉ xem); mỗi người dùng bản copy riêng |

⚠ Nếu nhập mặc định (Sheets tự đổi số): `sdt` mất 0 đầu, `tongTien` thành số (DH0027 `3.450.000` có thể bị hiểu thành số thập phân hoặc ngày tùy ngôn ngữ). **Dùng cách bỏ tick ở trên.**
⚠ Số neo của giảng viên (`so_neo_don_hang_CHI_GIANG_VIEN.txt`): **không đưa học viên**.

---

## Phụ lục E · Bảng phá và sửa (đầy đủ)

Dùng ở **Mục 12**. Cách chơi: B phá, A tìm bằng **đọc OUTPUT và số trên dây**, rồi sửa lại.

| # | B phá | Dấu hiệu A thấy | Cách sửa | Dạy điều gì |
| --- | --- | --- | --- | --- |
| 1 | `Tinh_Hoa_Hong`: bỏ `Number()`, dùng `const tongTienSo = don.tongTien;` | If 48/2; DH0027 lọt vào `Hoan_Tien` (3 đơn); báo cáo doanh thu 0đ (đã chạy thử) | Khôi phục `Number(don.tongTien) \|\| 0` | Nhầm kiểu |
| 2 | Xóa dây `Nghi_2s → Chia_Lo` | Discord chỉ 5 tin; số trên dây dừng sau đợt 1 | Nối lại | Vòng lặp: dây quay lại |
| 3 | `don.tongTien` → `don.tongtien` | `tongTienSo = 0` cả 50 dòng, **không báo lỗi**; `tong` = 0 | Đúng chữ hoa/thường | Undefined, số neo |
| 4 | Kéo `VIP` lên trên `Cho_CK` | VIP 7, Cho_CK 7 | Kéo lại | Thứ tự quy tắc |
| 5 | Tắt Fallback Output, đổi 1 trạng thái thành `Đã huỷ` | Tổng cổng = 49 (mất 1 đơn) | Bật lại Fallback | Fallback |
| 6 | `Ghi_DonLoi`: đổi Column to match on sang `tenKhach`, chạy hai lần | Tab `DonLoi` có dòng trùng, hoặc cập nhật nhầm dòng | `maDon` | Cột khóa |
| 8 | `Chia_Lo`: nối dây từ **done** (thay vì loop) vào `Bao_Sale_Discord` | Tin ra sau cùng một lần hoặc sai nhịp | Nối từ **loop** | Hai cổng loop/done |
| 9 | `Soan_Bao_Cao`: đổi Mode sang **Each Item** | Báo cáo 4 tin thay vì 1, hoặc lỗi | Về **All Items** | Hai chế độ Code |
| 10 | `Gui_Zalo`: xóa một chữ của token | `ok: false`, `description` báo token | Dán lại | Đọc lỗi trong OUTPUT |

---

## Phụ lục F · Câu hỏi thường gặp (cho giảng viên)

| Câu hỏi | Trả lời |
| --- | --- |
| "Sao không dạy từng bước như Buổi 1, 2?" | Thử cách mới để thấy đích đến trước; cuối buổi mọi người dựng lại ở nhà. Nói thật là **thử nghiệm**, mời phản hồi (mục 13) |
| "26 node, em ngợp" | *"Không ai nhớ 26 node. Mình học **6 chặng**, mỗi chặng 3 đến 5 node. Học cái nào dùng cái đó."* Cho xem Sticky chặng |
| "Có phải thuộc code không?" | Không. Đọc hiểu, nhờ AI viết, **so số neo** |
| "Sao `tongTien` phải ép số, Excel đâu cần?" | Sheets trả **chữ** cho n8n. Excel tự hiểu, máy thì không |
| "Sao `3.450.000` không tính luôn là 3,45 triệu?" | Máy **không được đoán tiền**. Dòng nghi vấn đưa cho người xem (DH0027 ở tab `DonLoi`) |
| "IF hay Switch?" | Có/không → IF. 3 nhóm trở lên → Switch. Cần lồng 3 IF → Switch |
| "Vì sao một đơn không đi hai cổng?" | Mặc định cổng khớp đầu tiên. Bật **Send data to all matching outputs** nếu muốn nhiều cổng |
| "Loop để làm gì khi n8n tự lặp rồi?" | Chỉ khi: giới hạn tốc độ, gửi theo lô, item sau cần kết quả item trước |
| "Không có Discord / Gmail / nhóm Telegram?" | Tắt node (phím `D`). Phần còn lại vẫn chạy |
| "Zalo gửi nhóm được không?" | Chức năng nhóm của Zalo Bot còn thử nghiệm (Beta). Thầy chưa làm được `[chưa kiểm chứng]` |
| "Zalo cá nhân tự động?" | Không có API chính thức, vi phạm điều khoản, dễ khóa nick. Không dạy |
| "Chạy cả flow tốn tiền không?" | n8n local miễn phí. Gmail, Discord, Telegram miễn phí. **Zalo Bot** có hạn mức tin hàng tháng |
| "Bấm Publish để tự chạy 18:00 được không?" | Được, nhưng chưa học cách báo lỗi (Buổi 6) nên chưa bật |

---

## Phụ lục G · Cứu nhanh (giảng viên)

| Sự cố | Cách xử lý |
| --- | --- |
| Học viên **không bấm Execute workflow được**: "Workflow has issues" | Còn node ⚠ (thiếu credential). Gắn hoặc **tắt node** bằng phím `D` |
| Import xong **không thấy node** / canvas trống | Dán JSON bị thiếu; dùng **Import from File**; kiểm file có đủ `{` ở đầu và `}` ở cuối |
| Không thấy `LaNho_DonHang` trong danh sách | Chưa **Make a copy**; hoặc Sheet ở tài khoản Google khác tài khoản đã Sign in |
| Lỗi 403 Drive/Sheets/Gmail API | Giảng viên bật đúng API trên project của lớp, đợi 1–2 phút (B2) |
| `Code doesn't return items properly` | Trả `{ json: {...} }` (mã ở C2). Mode đúng với kiểu trả về (Each Item trả **một** object, All Items trả **mảng**) |
| Số neo lệch | (1) tên cột `tongTien` đúng chữ; (2) `Doc_DonHang` đủ 50 item; (3) Mode **Each Item**; (4) Sheet nhập bị đổi số (`sdt` mất 0) |
| Switch toàn Fallback | Gõ sai dấu chữ `trangThai`; hoặc Code chưa chạy nên `isHighValue` không có. Chạy `Tinh_Hoa_Hong` trước |
| `Chat not found` | Chat ID nhóm thiếu dấu trừ, hoặc bot chưa vào nhóm; hoặc để nguyên chữ `DAN_CHAT_ID_CUA_BAN` |
| Telegram 429 gửi quá nhanh | Loop + Wait (đúng bài); tăng Wait lên 3s; giảm Batch |
| Discord không ra tin | Webhook URL trong credential hỏng/bị xóa; tạo lại ở kênh Discord |
| Loop chỉ chạy một đợt | **Dây quay lại** bị thiếu; hoặc nối nhầm cổng **done** |
| `Soan_Bao_Cao` báo `undefined` ở `sum_...` | Tên trường Summarize khác. Mở OUTPUT `Tong_Theo_NV`, sửa mã cho khớp |
| `$('Tinh_Hoa_Hong')` báo chưa chạy | Execute step `Tinh_Hoa_Hong` trước, rồi `Soan_Bao_Cao` |
| `Invalid DateTime` | `ngayDat` trống hoặc sai ISO |
| Zalo `"ok": false` | Đọc `description`: token sai/đã reset, `chat_id` sai, `text` rỗng hoặc quá 2000 ký tự |
| Zalo không thấy tin | Mở OUTPUT đã ghim `ok: true`, chiếu ảnh chụp tin nhận trước đó |
| Trễ giờ nặng | Xem 0.6: cắt theo thứ tự; **giữ** Chặng C, D, Split Out, Zalo (3') |
| Thí nghiệm làm hỏng flow | Mở lại file JSON mẫu; chọn node cần → Ctrl+C → dán vào bản đang làm |

---

## Phụ lục H · Chưa kiểm chứng (làm khi chuẩn bị, trước hết là 🔴)

| ☐ | Mức | Điều cần xác nhận trên 2.48.7 |
| --- | --- | --- |
| ☐ | 🔴 | **Credential có tự gắn khi import** (tên trùng) hay phải gắn tay; thông báo hiển thị thế nào |
| ☐ | 🔴 | **Số lượng item thật ở Switch** (8/2/6/31/0) và IF (47/3) khi chạy trên dữ liệu Google Sheets thật (không phải CSV) |
| ☐ | 🔴 | **Cell Format** mặc định của `Get Row(s)`: `tongTien` trả chữ hay số; `sdt` giữ `0` đầu |
| ☐ | 🟡 | Switch: tên tùy chọn **Send data to all matching outputs**, **Fallback Output → Extra Output**, rename output |
| ☐ | 🟡 | Switch có cho **hai điều kiện AND** trong một quy tắc (quy tắc VIP) |
| ☐ | 🟡 | Loop Over Items: thứ tự hai cổng **done / loop**; Batch Size; hành vi khi Discord trả 429 |
| ☐ | 🟡 | Wait 2 giây trong vòng lặp: có gây vấn đề lưu execution không |
| ☐ | 🟡 | Aggregate: tên ô **All Item Data**, **Put Output in Field**; đầu ra trong `data` |
| ☐ | 🟡 | Split Out: tên ô Include → **All Other Fields** |
| ☐ | 🟡 | Phím tắt: `D` (tắt node), `P` (ghim), `F2` (đổi tên), `1`/`0` (zoom) |
| ☐ | 🟡 | `Execute step` trên node có nhiều item (Ghi_DonLoi) có chạy đủ 3 dòng và đúng chống trùng |
| ☐ | 🟡 | HTTP Request: tên các ô (Send Body, Body Content Type, Specify Body / Using Fields Below) |
| ☐ | 🟡 | Zalo: gửi nhóm; gửi người chưa nhắn bot; hạn mức tin/tháng của bản miễn phí (xem lại trang giá) |
| ☐ | 🟡 | Discord webhook: giới hạn khi gửi 31 tin liên tục |
| ☐ | 🟢 | `console.log` ra F12 trong Code node |
| ☐ | 🟢 | Cổng form (bài về nhà nâng cao): chạy cùng workflow có Manual |
| ☐ | 🟢 | Thời gian thực tế từng chặng (bảng giờ 0.6) |

**Dữ liệu đã kiểm tay (02/12/2026, Node 24, trên `don_hang_50.csv`):** số neo 278980000 / 13949000 / VIP 7 / miễn ship 19; cổng: lỗi 3, Cho_CK 8, Hoan_Tien 2, VIP 6, Thuong 31, Fallback 0; xếp hạng NV Tuấn, Linh, Mai, Huy; `1.040.000` và `6` ở phòng thí nghiệm; ngưỡng 15 triệu → VIP 3. 

**Đã chạy thử 03/12/2026 trên n8n 2.48.7** (node gửi ra ngoài thay bằng node giả): file JSON import được; trường Summarize là `sum_tongTienSo`, `sum_commission`; hai nhánh từ `Bat_Dau` chạy được; mọi biểu thức tin nhắn đúng; If so sánh Number với chữ báo `Wrong type`; Loop 7 vòng; các phép thử ngưỡng, sai tên cột, đảo quy tắc, `Đã huỷ`, xóa dây quay lại.

---

## Phụ lục I · Bài về nhà và tiêu chí chấm (gửi học viên cuối buổi)

<!-- PDF: B3_PhuLucI_BaiVeNha | Buổi 3 · Bài về nhà | Dựng lại workflow 03_DonHang từ canvas trống -->

### Đề bài

Hôm nay bạn **chạy và đọc** một workflow có sẵn. Bài về nhà là **tự dựng lại**. Đọc khác làm. Bạn có thể mở file mẫu để xem, nhưng **tự tay gõ** từng node, đừng chép cả node.

### Việc phải làm

1. Tạo workflow mới, đặt tên **`03_DonHang_TuLam`**.
2. Dựng chuỗi chính: **`Bat_Dau`** (Trigger manually) → **`Doc_DonHang`** (đọc Sheet 50 đơn) → **`Chuan_Hoa_Don`** (làm sạch) → **`Tinh_Hoa_Hong`** (Code, tính phí ship, hoa hồng, đánh dấu VIP và dòng lỗi) → **`Du_Lieu_Hop_Le`** (IF) → **`Phan_Loai`** (Switch).
3. **Ít nhất hai nhánh gửi tin:** đơn **VIP** và đơn **lỗi**. Có cổng **Fallback**.
4. **So số neo** (thầy sẽ gửi đáp án sau hạn nộp, bạn tự tính bằng Excel trước): tổng tiền, tổng hoa hồng, số đơn VIP.
5. **Đặt tên node theo việc**, không để `Edit Fields1`, `Code1`.

### Nâng cao (tùy chọn)

- Báo cáo tổng hợp gửi **một tin** (Summarize + Code All Items).
- Gửi báo cáo qua **Zalo** bằng HTTP Request (hướng dẫn: `B2_PhuLucL_Nhom_Telegram_Zalo.pdf`).
- Thêm **cổng form** nhập một đơn mới (On form submission), nối vào `Chuan_Hoa_Don`.

### Khi nộp

**Export** workflow (menu `...` → **Download**). **Xóa token Zalo và Chat ID** trong file trước khi gửi.

### Tiêu chí chấm (thang 10)

| Tiêu chí | Điểm |
| --- | --- |
| Số neo khớp | 3 |
| Dòng lỗi không làm sập flow (có IF hoặc Fallback) | 2 |
| Switch đúng thứ tự ưu tiên, có Fallback | 2 |
| Tối thiểu 2 nhánh gửi tin chạy được | 1 |
| Tên node rõ nghĩa theo việc | 1 |
| Không lộ token/Chat ID trong file nộp | 1 |

### Xem trước Buổi 4

Lấy trước **khóa API Gemini** ở aistudio.google.com (miễn phí có hạn mức), hoặc OpenAI. **Không dán khóa lên chat.**

<!-- /PDF -->
