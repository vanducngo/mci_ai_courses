# Khóa n8n Mastery (MCI) — ghi chú cho phiên làm việc mới

Đọc file này trước khi làm bất cứ việc gì trong thư mục `N8N/`.

## Khóa học

- **Tên:** n8n Mastery, 6 buổi, Học Viện Đào Tạo Công Nghệ MCI Việt Nam. Giảng viên: Văn Đức Ngọ.
- **Học viên:** người đi làm, không cần biết lập trình; nhiều người đã học khóa AI Agent trên Dify (thư mục `../AI_Agent/`).
- **Dự án xuyên suốt:** cửa hàng online **Lá Nhỏ Store**, mỗi buổi một workflow (`01_ThongBao`, `02_DangKy`, `03_DonHang`, ...; `99_BaoLoi`). Tài liệu cũ hơn (đề cương, giáo án B2–B6) còn dùng case **Mộc An Spa**.
- **Phiên bản tham chiếu:** n8n local **2.48.7**, Node 24, cài bằng npm qua **fnm** trên Windows. Buổi 1–4 dùng local, Buổi 5–6 dùng n8n Cloud dùng thử (14 ngày).
- **Sự thật đã chốt (dùng thống nhất):** n8n là **fair-code** (Sustainable Use License), không gọi là "mã nguồn mở". Giá Cloud kiểm tra 23/11/2026: dùng thử 14 ngày/1.000 lần chạy; Starter 20€/tháng, Pro 50€/tháng (trả theo năm). Nút bật workflow là **Publish** (trước gọi là Activate). Executions là **tab trong từng workflow**.

## Bản đồ thư mục

| Đường dẫn | Nội dung |
|---|---|
| `Slide/n8n - Buổi N.pdf` | Slide gốc 6 buổi (không sửa được, chỉ đọc) |
| `TaiLieu_GiangVien/00_DeCuong_n8n.md` | Đề cương cả khóa |
| `TaiLieu_GiangVien/n8n_B1_KichBan_DayDu.md` | **Kịch bản Buổi 1 bản chính** (thay cho TheoSlide, ChiTiet, ChiTiet_2, Note). Chứa luôn các phụ lục A–J |
| `TaiLieu_GiangVien/n8n_B2_KichBan_DayDu.md` | **Kịch bản Buổi 2 bản chính** (cùng khuôn B1, viết lại 30/11/2026): Phần 0 (0.3 lý do bỏ Airtable, 0.4 Zalo) + slide 1–20 + **Lab D Zalo (có điều kiện, mốc 02:10)** + phụ lục A–L (E2 = Lab trên n8n Cloud, L = nhóm Telegram + Zalo Bot). 5 nhánh: `Luu_Sheets`, `Bao_Telegram`, `Bao_Nhom_Telegram`, `Gui_Email`, `Gui_Zalo`. Workflow `02_DangKy`: Form → `Chuan_Hoa` → Google Sheets (Append or update theo `email`) + Telegram + Gmail, **mọi học viên làm trên lớp**. **Không dùng Airtable** (chốt 30/11/2026). OAuth Google bằng **client chung của lớp** do GV tạo (thêm email học viên vào Test users trước buổi); Phụ lục K = học viên tự tạo client riêng (tùy chọn), GV đóng client lớp sau Buổi 4 |
| `TaiLieu_GiangVien/n8n_B3_KichBan_DayDu.md` | **Kịch bản Buổi 3 bản chính** (viết 02/12/2026, chưa dạy thử). **Cách dạy mới: dựng sẵn 1 workflow `03_DonHang` (26 node, 6 chặng A–F, chứa kiến thức B1+B2+B3), export JSON phát lớp, demo cả flow rồi mở từng node** ("Nhìn, Mở, Hiểu, Thử, Chốt"). Gồm bảng phủ kiến thức B1–B3, bảng giờ, mục 2 demo, mục 3 import + gắn credential (mốc 00:25), Chặng A–F, Loop, "phá và sửa theo cặp", bài về nhà **dựng lại từ canvas trống**; Phụ lục A = bảng dựng từng node (GV phải dựng và export `03_DonHang_Mau.json`), B = làm sạch file trước khi gửi, C/I có đánh dấu PDF (chưa có script build B3). Dùng cột thật của `don_hang_50.csv` (`tongTien`, `tenKhach`, `trangThai`), **7 VIP, 3 dòng lỗi** (giáo án B3 cũ ghi 12 VIP là sai so với dữ liệu hiện tại). Câu đố "7 hay 6" (DH0015 vào Cho_CK vì thứ tự quy tắc Switch). Zalo = node `Gui_Zalo` ở Chặng F (giữ theo chốt 28/11) |
| `TaiLieu_GiangVien/n8n_B3_KichBan_TrenFlow.md` | **Kịch bản B3 mới nhất (04/12/2026): không dùng slide, dạy thẳng trên file `TaiLieu_HocVien/Buoi3/Buoi_3_DonHang_Demo.json`** (25 node GV tự dựng tay, còn tên mặc định `Switch`, `Discord`, `Wait`, `HTTP Request`). GV sẽ tự rút gọn |
| `TaiLieu_HocVien/{2..6}_Huong_dan_ket_noi_*_MCI.pdf` | Hướng dẫn kết nối cho học viên: Telegram, Discord, Google Sheets, Email, Zalo. Nguồn `TaiLieu_HocVien/nguon/ketnoi/*.md`; build bằng `PDF_UPDATED=dd/mm/yyyy node nguon/build_phuluc_b2.js <md> TaiLieu_HocVien TaiLieu_HocVien/nguon/ketnoi/html "1–3 · Kết nối ứng dụng"` (chạy từ `N8N/`). Chưa thử SMTP, chưa đối chiếu giao diện Discord/Google bằng tay |
| `TaiLieu_GiangVien/n8n_B4_KichBan_TrenFlow.md` | **Kịch bản Buổi 4 bản chính** (viết 04/12/2026, chưa dạy thử), cùng kiểu B3: dạy thẳng trên flow `04_KhieuNai` (25 node, 6 cụm), AI là **Gemini**. Có phụ lục A, C, H, I và 5 khối PDF học viên (B, D, E, F, G) → `TaiLieu_HocVien/Buoi4/` |
| `TaiLieu_GiangVien/n8n_B4_KichBan_Assistant.md` | **Phương án thứ hai của Buổi 4** (05/12/2026, chưa dạy thử): dựng `04_KhieuNai_Assistant` bằng **n8n Assistant** theo **P0 + 3 module + debug**; node AI dùng **API Claude** (phương án khác: OpenAI `gpt-6-luna`, OpenRouter miễn phí). GV đã chạy đạt M0, P0, M1 bằng Assistant với GPT-6 Luna (05/12/2026). Hai đường cài **chưa chốt**: Docker + Daytona (GV đã chạy được, cổng 5680 theo PDF cài đặt; Assistant là phần tự chọn, chờ GV cài thử rồi bình chọn) và n8n Cloud. **npm trên Windows + Daytona bị `build_failed`** (n8n issue #40299). Flow đáp án sinh bởi `DuAn_CuaHang/WorkflowMau/tao_04_Assistant.js`, đã chạy thử bằng máy chủ Claude giả. Phát lớp: `Buoi_4_Khung_Assistant.json`, `Buoi_4_LenhVaPrompt.txt` (xuất tay từ khối PDF, sửa prompt thì cập nhật cả file này), 4 PDF `B4A_*`. Build PDF: `PDF_UPDATED=05/12/2026 node TaiLieu_HocVien/nguon/build_phuluc_b2.js TaiLieu_GiangVien/n8n_B4_KichBan_Assistant.md TaiLieu_HocVien/Buoi4 TaiLieu_HocVien/nguon/buoi4 "4 · Tích hợp AI"` |
| `TaiLieu_GiangVien/n8n_B4_HuongDan_Dung_Demo_04KhieuNai.md` | Bảng dựng từng node, nghiệm thu, dự phòng (+ PDF). Lệnh build mọi PDF Buổi 4 ở mục 5 |
| `TaiLieu_GiangVien/n8n_B4_V2_Demo.md` + `TaiLieu_HocVien/Buoi4_V2/` | **Buổi 4 bản V2 (08/12/2026)**, sinh bởi `DuAn_CuaHang/WorkflowMau/tao_04_V2.js`: Webhook + 11 email mẫu → AI → Sheets/Telegram, AI Agent; chỉ điền node `Cau_Hinh`; chạy trên n8n Cloud. Lộ trình mới: B4 gộp Trigger + AI (làm tay), B5 n8n Assistant, B6 xử lý lỗi + hỏi đáp. Chạy thử local với dịch vụ giả; GV đã chạy trên Cloud phần Webhook/AI/Sheets/Telegram (08/12). 11/12: thêm đường Telegram cho Agent (`Telegram_Hoi` **tắt sẵn**, bật mà thiếu credential thì không Publish được) và `n8n_B4_V2_GiaiThich_Flow.md` (giải thích từng node cho GV, trọng tâm Trigger, `Phan_Tich_AI`, `Tro_Ly_Shop`) |
| `Slide_HTML/` | **Slide HTML dạy Buổi 4 V2** (11/12/2026, bấm nút / phím để chuyển bước), `B4_V2_deck.html` + `engine.js/css` dùng lại được. 42 slide, Phần 1–5 (ba buổi cuối, vì sao lên Cloud + slide n8n tự cài trên VPS `flow.topnet.com.vn` của GV (chỉ demo phụ, VPS chưa nối Google Sheets nên ảnh thiếu `Luu_KhieuNai`; lớp chạy trên Cloud với JSON đầy đủ), đăng ký Cloud, import + gỡ 7 ô đỏ + 5 cụm vẽ bằng `wfsvg.js` từ JSON, Phần 5 = hai node AI Chain/Agent; chạy từng node là demo trực tiếp, không có slide). Kịch bản giảng từng slide: `TaiLieu_GiangVien/n8n_B4_V2_KichBan_Slide.md`. Kiểm bố cục bằng Edge headless `?still=1#slide.bước` |
| `Video/B4_V2_GioiThieu/` | **Video giới thiệu workflow B4 V2 cho GV** (11/12/2026), ~10,5 phút, giọng ElevenLabs + canvas vẽ lại từ JSON. Cách dựng lại: `README.md` trong thư mục. Ra `Video/Buoi4_V2_GioiThieu_Workflow.mp4` (không lên git). Không dùng nhận diện kênh cá nhân |
| `DuAn_CuaHang/WorkflowMau/tao_04_KhieuNai.js` | Nguồn duy nhất của B4: sinh `04_KhieuNai_Mau.json`, `TaiLieu_HocVien/Buoi4/Buoi_4_KhieuNai_Demo.json` (file phát lớp), `khieu_nai_11.json` (10 email + KN11 bẫy), sơ đồ |
| `TaiLieu_HocVien/7_Huong_dan_ket_noi_Gemini_MCI.pdf` | Gửi học viên **trước** Buổi 4. Nguồn `TaiLieu_HocVien/nguon/ketnoi/7_Huong_dan_ket_noi_Gemini.md` |
| `TaiLieu_GiangVien/n8n_B{2..6}_GiaoAn.md` | Giáo án Buổi 2–6 (bản cũ; B2, B3, B4 đã có kịch bản đầy đủ). Giáo án B4 và cẩm nang D4 sai hai chỗ: bật Simplify ở Gmail Trigger thì **không có nội dung thư**; mẫu che số thẻ `\d{13,19}` **bỏ lọt** số thẻ viết cách |
| `TaiLieu_GiangVien/n8n_DuAn_LaNhoStore.md` | Thiết kế dự án Lá Nhỏ Store, hai mức Lõi / Đầy đủ |
| `TaiLieu_GiangVien/n8n_HuongDan_TuDau_Project.md` | Hướng dẫn làm từng workflow đã chạy thật |
| `TaiLieu_GiangVien/n8n_CamNang_GiangVien.md` | Cẩm nang kiến thức nền |
| `DuAn_CuaHang/DuLieu/` | Dữ liệu giả cho lab (đơn hàng, khiếu nại, bài viết) |
| `TaiLieu_HocVien/Buoi1/*.pdf`, `Buoi2/*.pdf` | PDF gửi học viên Buổi 1, 2 (tạo bằng script, **không sửa tay**) |
| `TaiLieu_HocVien/nguon/` | Nguồn HTML + script tạo PDF |

## Kịch bản Buổi 1: cấu trúc

`n8n_B1_KichBan_DayDu.md` gồm Phần 0 (mục tiêu, chuẩn bị, bảng giờ, mốc kiểm tra), từng slide 1–20 và các phụ lục. Mỗi slide có các khối: Trên slide có gì · Mục tiêu · Câu chốt · 🗣 Lời thoại · 🖥 Thao tác · ❓ Hỏi lớp · ⚠ Hiệu chỉnh · ✅ Check · ➡ Chuyển ý · ⏩ Co giãn.

Slide 12–15 đã **gộp thành một phần "Tour Workspace theo màn hình thật"** (A: trang Overview theo vùng ①–⑥; B: tạo workflow và bên trong workflow; C: phân quyền ở nhãn Personal/Settings, API + Credentials ở tab Credentials), dựa trên ảnh chụp Overview thật của bản 2.48.7.

Phụ lục: A Dự án · B Câu hỏi thường gặp · C Cứu nhanh (GV) · D Thuật ngữ · E Lab 01/02 từng bước · F Lỗi thường gặp · G Tóm tắt + bài về nhà · H Kế hoạch luyện tập (GV) · I Chưa kiểm chứng (GV) · J Bảng chiếu cạnh slide 5, 6, 9, 17.

Nguyên tắc nội dung:
- Chỉ giảng khái niệm ở **slide có nội dung đó** (ví dụ API giảng ở slide 15 vì slide ghi "API Keys", không ở slide 4).
- Khi slide sai, kịch bản ghi rõ trong khối ⚠ và nói câu sửa; bảng chiếu và PDF học viên dùng nội dung **đã sửa**.
- Đổi thời lượng một slide thì phải cập nhật **bảng giờ Phần 0, dòng ⏱ đầu từng slide và các mốc kiểm tra** cho khớp (trước giải lao phải kết thúc đúng 00:55).
- Điều chưa kiểm chứng trên máy thật: đánh dấu `[chưa kiểm chứng]` / ghi vào Phụ lục I.
- PDF học viên viết giọng "bạn"; không để lộ token, Chat ID, Webhook URL trong ví dụ/ảnh.

## Tạo PDF

Các đoạn trong kịch bản nằm giữa `<!-- PDF: TenFile | Tiêu đề | Phụ đề [| chieu] -->` và `<!-- /PDF -->` được xuất thành PDF. `| chieu` = khổ ngang, chữ to, mỗi mục `###` một trang.

```bash
~/AppData/Roaming/fnm/node-versions/v24.22.3/installation/node.exe N8N/TaiLieu_HocVien/nguon/build_phuluc_b1.js   # Buổi 1
~/AppData/Roaming/fnm/node-versions/v24.22.3/installation/node.exe N8N/TaiLieu_HocVien/nguon/build_phuluc_b2.js   # Buổi 2
```

- `node` **không có trên PATH**, phải gọi đường dẫn fnm như trên. Máy **không có Python**.
- Script dùng Microsoft Edge headless để in PDF; style giống `TaiLieu_HocVien/nguon/huong_dan_cai_dat_n8n.html`.
- Sửa nội dung → sửa trong file `.md` → chạy lại script → mở PDF xem lại bố cục (tránh trang trống, bảng bị cắt).
- Ngày "Cập nhật" in trên PDF nằm ở hằng `UPDATED` trong script.

## Việc còn mở

- **Buổi 5 gọi Dify:** chưa chốt là bài bắt buộc (theo đề cương/giáo án B5 cũ) hay chỉ demo (theo Lá Nhỏ Store: Mức Lõi dùng AI Agent + Gemini). Đoạn "Dify làm bộ não" ở slide 2 kịch bản B1 và Phụ lục A cần sửa theo quyết định này.
- **Phụ lục I** còn ~16 điểm chưa kiểm chứng trên 2.48.7 (Unpublish, mục tải JSON, Include Other Input Fields, tên tùy chọn Append n8n Attribution, lệnh `n8n user-management:reset`, ...).
- **Lỗi slide 6:** tiêu đề "3 Lỗi Phổ Biến Khi Đồng Bộ Dữ Liệu" không khớp nội dung "0 ĐỒNG" — cần báo người làm slide.
- **n8n 3.0:** Migration Report trên máy GV: workflow `01_ThongBao` tương thích; tab Instance issues có 4 mục chưa xem.
- **B3 (03/12/2026):** đã có `DuAn_CuaHang/WorkflowMau/` (nguồn `tao_03_DonHang.js` → `03_DonHang_Mau.json` + `So_do_03DonHang.pdf/.png`) và `TaiLieu_GiangVien/n8n_B3_HuongDan_Dung_Demo_03DonHang.md` (+ PDF). Đã chạy thử trên n8n 2.48.7 bằng `n8n execute` với `N8N_USER_FOLDER` riêng, dữ liệu CSV, node ngoài thay bằng node giả. Lưu ý: Split Out + All Other Fields giữ món trong `items` (`$json.items.sl`); quy tắc VIP của Switch chỉ hỏi `isHighValue`; chạy n8n CLI cần thư mục fnm trong PATH. **Chưa thử** Sheets/Telegram/Discord/Gmail/Zalo thật, chưa tạo Google Sheet mẫu, chưa có `build_phuluc_b3.js` cho PDF học viên.
- **B4 (04/12/2026):** đã chạy thử trên 2.48.7 bằng `n8n execute` với `N8N_USER_FOLDER` riêng và **máy chủ Gemini giả** (credential `googlePalmApi` có ô Host). Số neo làm sạch: 11 email 3.795 → 1.526 ký tự. Basic LLM Chain: mặc định gửi 5 item cùng lúc, Batch Size 1 thì Delay bị bỏ qua (đọc mã), 429 làm node đứng ~100 giây (7 lượt gọi). **Chưa thử** Gemini thật (điểm AI ghi ≈), Telegram, Sheets, Gmail, khung chat; danh sách ở Phụ lục I của kịch bản B4. Model đặt `models/gemini-3.8-flash`, kiểm lại trước lớp.
- Buổi 5–6 chưa có kịch bản đầy đủ và PDF phụ lục. Kịch bản B2 viết 27/11/2026, **chưa dạy thử**; Phụ lục I của B2 liệt kê ~27 điểm cần xác nhận trên 2.48.7 (client OAuth chung chạy được với tài khoản học viên, Cell Format mặc định của node Sheets, tên thao tác Append or update / Column to match on, toTitleCase tiếng Việt, giao diện Google Cloud). Chưa có `02_DangKy_Mau.json`.
- Chưa commit các tài liệu mới vào git (chỉ commit khi người dùng yêu cầu).

## Phản hồi từ lớp học (lớp đầu, ghi 28/11/2026)

- **Học viên muốn học công cụ hay dùng ngoài đời thật** (Zalo, Google Form, ...). Khi viết kịch bản B3–B6: mỗi lần dùng công cụ "lớp học" (Telegram, form n8n) thì nói rõ ngoài đời người ta dùng gì, nối vào n8n thế nào, và để đường đi thực tế làm demo hoặc bài về nhà.
- B1 hỏi "gửi tin về Zalo": đã trả lời ở slide 19 (❓) + Phụ lục B (Zalo Bot / OA + ZNS / Zalo cá nhân). **Đã chốt (28/11/2026): demo Zalo Bot bằng HTTP Request ở Buổi 3**, mục 6b của `n8n_B3_GiaoAn.md` (01:40–01:45, lấy 5' từ phần Loop; workflow `03_DemoZalo` giảng viên làm sẵn). Đây là lần đầu học viên gặp HTTP Request; B4 slide 4 nối lại. Khi viết kịch bản đầy đủ B3 phải giữ phần này. Lưu ý: token Zalo Bot nằm trong URL nên file JSON có token.
- **Zalo: giảng viên chưa từng làm, muốn thử trước khi hứa.** Tài liệu thử: `TaiLieu_GiangVien/n8n_B2_B3_Zalo_Try.md` → `TaiLieu_GiangVien/B2_B3_Zalo_Try.pdf` (build bằng `build_phuluc_b2.js <md> <pdfDir> <htmlDir> "<nhãn Buổi>"`, lệnh đầy đủ ở đầu file md). Đề xuất: demo B3 thành nhánh thứ 4 `Gui_Zalo` của `02_DangKy`; chỉ sửa giáo án B3 sau khi GV thử xong và ghi bảng kết quả.
- **30/11/2026: GV đã thử thành công** tạo Zalo Bot (trên app điện thoại; Zalo PC không tìm được OA) và gửi tin bằng HTTP Request `sendMessage` từ n8n local. getUpdates trả `408 Request timeout` nếu không có tin mới trong ~30 giây (bấm Execute trước rồi nhắn bot). Còn chưa thử: gửi vào nhóm, gửi cho người chưa nhắn bot, nhánh `Gui_Zalo` trong `02_DangKy`.
- B2 hỏi "form n8n ngoài đời dùng làm gì, thay Google Form được không": đã thêm phần "Ngoài đời" ở slide 15 (slide 15 thành 5 phút, slide 20 còn 8 phút, lab dời 2 phút), bảng chiếu trang 6, Phụ lục B.

## Cách làm việc với người dùng

- Trả lời bằng tiếng Việt.
- Người dùng muốn: kịch bản rất chi tiết để luyện trước khi đứng lớp; phần gửi học viên tách thành **từng file PDF riêng**; bảng chiếu song song với slide.
