# n8n Mastery, cách sắp xếp mới (N8N_V2)

Đọc file này trước khi làm việc trong `N8N_V2/`. Thông tin chung của khóa (học viên, dự án Lá Nhỏ Store, sự thật đã chốt, cách tạo PDF, cách làm việc với người dùng) vẫn ở `../N8N/CLAUDE.md`.

## Quy ước thư mục (chốt 11/12/2026)

```
N8N_V2/
  mci_slide/                 6 slide PDF gốc của MCI (bản chép từ ../N8N/Slide/, chỉ đọc)
  tai_lieu_hoc_vien/buoi_N/  file phát cho học viên của buổi N
  tai_lieu_giang_vien/buoi_N/
    bN_slide.html            slide HTML (bấm nút / phím)
    bN_slide_files/          phần riêng của slide (ảnh đã cắt, crop.js, wf.js); bộ máy + font ở ../_chung/slide_engine/
    bN_thuyet_minh_slide.md  lời giảng theo từng slide, gạch đầu dòng theo từng lần bấm
    bN_...                   file khác của buổi, tên bắt đầu bằng bN_
```

- Slide HTML và file thuyết minh luôn ở **cùng một thư mục buổi**.
- File phát lớp giữ nguyên tên đã gửi học viên (ví dụ `04_KhieuNai_V2.json`), vì slide và thư mục Drive của lớp dùng đúng tên đó.
- Buổi 1–3: kịch bản, PDF phụ lục, JSON vẫn ở `../N8N/`. Riêng **slide HTML** đã dựng 17/12/2026 ở `tai_lieu_giang_vien/buoi_{1,2,3}/bN_slide.html` (24, 21, 24 slide; chưa có thuyết minh), nội dung theo kịch bản đã sửa chứ không theo slide MCI: fair-code, không Airtable, B3 theo `n8n_B3_KichBan_TrenFlow.md` (flow `03_DonHang` 20 node, số 47/3, 8/2/6/31/0).
- Bản Buổi 4 cũ (V1, phương án Assistant) vẫn ở `../N8N/` làm lưu trữ.

## Nền sáng (22/12/2026)

Cả 6 deck nạp `nen_sang.css` + `theme_n8n.css` + `nen_sang.js` (xem README bộ máy). Khung workflow, hoạt hình node, khung prompt và ảnh chụp n8n vẫn tối. Các PDF học viên, `b5_slide.pdf`, ảnh `b4_anh_pdf/` xuất trước ngày này vẫn là **nền tối**: muốn đồng bộ thì xuất lại.

## Bộ slide PDF phát học viên (17/12/2026)

`tai_lieu_hoc_vien/slides/n8n_Buoi{1..6}_*.pdf`: 6 file, mỗi slide một trang ở bước cuối, xuất từ HTML bằng Edge (chạy từ thư mục bất kỳ, N = số buổi):
`"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=20000 --print-to-pdf=<file.pdf> "file:///D:/GiangDay/MCI/AI_Course/N8N_V2/tai_lieu_giang_vien/buoi_N/bN_slide.html?pdf"`
Sửa slide buổi nào thì xuất lại file buổi đó. PDF Buổi 4 có ảnh chụp lộ email, tên instance Cloud của GV (trang 17–19, 28; trang 10 là ảnh VPS); Buổi 5 đã che.

## Buổi 4 (V2): Trigger và AI, chạy trên n8n Cloud

| File | Nội dung |
|---|---|
| `tai_lieu_giang_vien/buoi_4/b4_slide.html` | 45 slide, 5 phần (slide 12–14 = ví dụ "gọi từ bên ngoài" `04_TraDon_Webhook`, thêm 13/12/2026): ba buổi cuối; vì sao lên Cloud (slide 10 = ảnh n8n tự cài trên VPS `flow.topnet.com.vn` của GV, chỉ là demo phụ, VPS chưa nối Google Sheets nên ảnh thiếu `Luu_KhieuNai`; lớp chạy trên Cloud với JSON đầy đủ); đăng ký Cloud; import + gỡ 7 ô đỏ + 5 cụm; Phần 5 = hai node AI Chain/Agent. Chạy từng node là demo trực tiếp, không có slide |
| `tai_lieu_giang_vien/buoi_4/b4_thuyet_minh_slide.md` | Thuyết minh từng slide, kèm các khối demo trực tiếp ở Phần 5 |
| `tai_lieu_giang_vien/buoi_4/b4_giai_thich_flow.md` | Giải thích từng node cho GV (trọng tâm Trigger, `Phan_Tich_AI`, `Tro_Ly_Shop`) |
| `tai_lieu_giang_vien/buoi_4/b4_hieu_workflow.md` | Nguồn của PDF học viên **đọc lại sau buổi** `B4_HieuWorkflow_KhieuNai.pdf` (17 trang, 11/12/2026, có 10 ảnh từ `b4_anh_pdf/`): bài toán, ý tưởng 5 trạm, sơ đồ, cách truyền dữ liệu (item, `$json`/`.item`/`.first()`, hành trình KN11), từng cụm và từng node (vì sao có, làm gì, vào → ra), chi tiết Chain và Agent, so sánh, quyết định thiết kế, tự kiểm tra. **Không** có phần đăng ký/cài đặt (người dùng chốt: không phải giáo trình). Lệnh build ở đầu file (biến `PDF_N8N="n8n Cloud"`) |
| `tai_lieu_giang_vien/buoi_4/b4_huong_dan_chay_demo.md` | Nguồn của PDF học viên `B4_HuongDan_ChayDemo.pdf`, lệnh build ở đầu file (chạy từ `AI_Course/`) |
| `tai_lieu_giang_vien/buoi_4/b4_slide_files/` | Phần riêng của slide Buổi 4: ảnh, `crop.js` (vùng cắt ảnh), `wfsvg.js` vẽ workflow từ `wf.js`. Bộ máy `engine.js/css` và font đã chuyển sang `_chung/slide_engine/` (12/12/2026). README có lệnh sinh lại `wf.js` |
| `tai_lieu_giang_vien/buoi_4/b4_anh_pdf/` | 10 ảnh slide dùng trong PDF học viên (toàn cảnh + 5 cụm + Chain, Agent, vòng Agent, so sánh). Chụp bằng Edge headless từ một bản sao tạm của `b4_slide.html` đã bỏ `data-steps`, bỏ lớp `dan`, để trống `data-label` (mọi node sáng, không chân trang), ở bước cuối `#N.99`. Ảnh toàn cảnh: cho khung `.wf` của slide 34 phủ cả sân khấu 1920x1080 rồi cắt. Sửa slide thì chụp lại. Script PDF nhận ảnh bằng dòng `![chú thích](đường dẫn tương đối so với file md)` |
| `tai_lieu_giang_vien/buoi_4/b4_anh_chup/` | Ảnh chụp gốc (đăng ký Cloud, import, VPS, P5-xx) |
| `tai_lieu_giang_vien/buoi_4/b4_video/` | Nguồn video giới thiệu workflow (ElevenLabs + canvas). Ra `b4_video_gioi_thieu_workflow.mp4` cạnh thư mục, không lên git |
| `tai_lieu_hoc_vien/buoi_4/` | `04_KhieuNai_V2.json`, `04_TraDon_Webhook.json` (3 node, không credential, sinh bởi `../N8N/DuAn_CuaHang/WorkflowMau/tao_04_TraDon.js`; đã chạy thử trên n8n local 2.48.7, **chưa thử trên Cloud**), `KhieuNai_mau.csv`, `gui_khieu_nai.html`, `B4_HieuWorkflow_KhieuNai.pdf`, `B4_HuongDan_ChayDemo.pdf` (bản ngắn cũ, còn ghi "Import from file" và thiếu `Tra_Loi_Telegram` ở bảng credential) |

- JSON và CSV sinh bởi `../N8N/DuAn_CuaHang/WorkflowMau/tao_04_V2.js` (dùng lại `tao_04_KhieuNai.js`), ghi thẳng vào `tai_lieu_hoc_vien/buoi_4/`. Sửa workflow thì sửa script, chạy lại, rồi sinh lại `wf.js` của slide.
- Kiểm bố cục slide: Edge headless, mở `b4_slide.html?still=1#slide.bước`.
- Ảnh trong slide có email, tên instance Cloud và tên miền VPS thật của GV.
- Còn mở: câu "Trước Buổi 5: cài AI Assistant" ở slide 5 (Cloud có sẵn Assistant), chưa kiểm "Sign in with Google" cho Sheets trên Cloud, chưa kiểm cách import kéo thả hoặc dán trên Cloud.

## Buổi 5 (V2): để AI dựng và sửa workflow (viết lại 12/12/2026: 3 cách, thực hành 2, chưa dạy thử)

Bố cục GV chốt: **Phần 1** AI Assistant trên n8n Cloud (thực hành, sửa flow Buổi 4) · **Phần 2** Claude qua MCP connector (thực hành, dựng workflow từ đầu) · **Phần 3** Assistant trên local Docker (GV demo nếu còn giờ; tài liệu cài Docker + Daytona đã gửi lớp qua link Google Drive, link ghi trong PDF học viên).

| File | Nội dung |
|---|---|
| `tai_lieu_giang_vien/buoi_5/b5_giao_trinh.md` | Giáo trình GV 150 phút (bảng giờ, nghiệm thu, Phụ lục A cứu nhanh, B nối Claude Desktop với local, I đã kiểm/chưa kiểm) + khối PDF học viên. Prompt: PR, S, D, 1-P0, 1-V1, 1-V2, 1-V3 (Phần 1); 2-K, 2-D1 (đúng câu GV đã chạy thử), 2-D2, 2-D3, 2-D4 (Phần 2); 3-L (Phần 3). Lệnh build PDF ở đầu file |
| `tai_lieu_giang_vien/buoi_5/b5_slide.html` | 39 slide (engine `_chung/slide_engine`): mở đầu 1–5, Phần 1 6–15, giải lao 16, Phần 2 17–33 (8 bước nối 19–27; 30 lý thuyết "từ ý tưởng đến workflow", 31 an toàn, 32 Bài toán 1 form đăng ký, 33 Bài toán 2 bản tin), Phần 3 34–36 (demo dùng lại đề Bài toán 1), tổng kết 37–39. GV chốt 13/12/2026: slide trình chiếu không ghi lời nhắc cho GV, thực hành chỉ đưa bài toán + prompt đầu theo 5 ý, không giao bài tập. GV đã duyệt, PDF học viên xuất **từ slide** (14/12/2026); `b5_slide.pdf`, `b5_giao_trinh.md` chưa đồng bộ với bản này. Khung tô sáng dùng class `nodim` để ảnh chụp ở bước cuối vẫn thấy mọi khung |
| `tai_lieu_giang_vien/buoi_5/b5_thuyet_minh_slide.md` | Lời giảng theo từng slide, từng lần bấm. Đang chiếu bấm phím **N** để xem ở cửa sổ riêng (`_chung/slide_engine/notes.js`). Sửa file này xong chạy `b5_slide_files/tao_thuyet_minh.py` |
| `tai_lieu_giang_vien/buoi_5/b5_slide.pdf` | Bản PDF của slide để giao GV (45 trang, mỗi slide ở bước cuối, chụp Edge headless `?still=1#N.99`, ghép bằng PIL) |
| `tai_lieu_giang_vien/buoi_5/setupMCP/` | Ảnh GV chụp gốc 12/12/2026 (1–14_2), **có email, tên instance, Chat ID, URL webhook thật**: không đưa thẳng cho học viên |
| `tai_lieu_giang_vien/buoi_5/b5_slide_files/` | `cat_anh.py` cắt ảnh từ `setupMCP/` ra `anh/m*.jpg`, che thông tin (tên instance → `ten-cua-ban`), ghi `crop.js`. `data-box` trong slide đo trên **ảnh gốc**. Sửa vùng cắt thì chạy lại `cat_anh.py` |
| `tai_lieu_giang_vien/buoi_5/b5_anh_pdf/` | Ảnh ghép riêng cho PDF học viên (bước 3 + bước 6–7 cạnh nhau) |
| `tai_lieu_hoc_vien/buoi_5/B5_Slide_DungAI_DungWorkflow.pdf` | **PDF gửi học viên sau buổi**: 39 trang slide, link tài liệu Docker ở trang 35 bấm được. Gửi kèm `don_hang_50.csv`. Sửa slide thì chụp lại rồi chạy `b5_slide_files/xuat_pdf.py` |
| `tai_lieu_hoc_vien/buoi_5/B5_DungAI_DungWorkflow.pdf` | Bản cũ (câu lệnh cũ), không gửi nữa. 8 trang, có 4 ảnh đã che. Gửi kèm `don_hang_50.csv` |
| `tai_lieu_hoc_vien/buoi_5/ket_noi_claude_n8n.ps1` | Script nối Claude Desktop với n8n local (mcp-remote + token). Không dạy trên lớp, chỉ ở Phụ lục B; GV mới chạy `-ChiXem` |

- **Đã kiểm 12/12/2026** (n8n Cloud dùng thử + claude.ai Free, Sonnet 5.5): Enable MCP → Connect a client (OAuth) → Add to Claude.ai → plugin n8n chính thức (By n8n GmbH, Verified) → Connect → dán Server URL → trang cấp quyền chọn Custom (Workflows, Executions, Credentials, Projects and folders) → tick "I recognize and trust this URL" → Allow access → Connected. Trong chat: + → Plugins → Connectors → n8n. Claude dựng `05_Thu_Claude` (3 node), chạy thử ra `tinNhan`, không Publish; khoảng 3 phút, 6 lần Allow once. Ô Prod. executions không tăng sau lần Claude chạy thử.
- Trang cấp quyền không có quyền xóa/Publish riêng (nằm trong `workflow:write`). Localhost không dùng được Add to Claude.ai.
- Chưa kiểm: tab Permissions của plugin trên claude.ai; 2-D2/2-D3 qua Claude; Remove Duplicates nhớ giữa các lần chạy tay; hạn mức Claude Free khi dựng nhiều lần; connector có hiện trong app Claude Desktop không; tên mục Permissions của Assistant trên Cloud; credits từng prompt Phần 1.
- Chưa có video cho Buổi 5.

## Buổi 6 (V2): nhìn lại, chưa học tới, giữ flow chạy bền, hỏi đáp (dựng 15/12/2026, chưa dạy thử)

Bố cục GV chốt: **Phần 1** tổng quan các node đã học, mỗi node một hoạt hình · **Phần 2** phần nâng cao chưa học (ví dụ Webhook cần xác thực) · **Phần 3** kiến thức Buổi 6 (ngắn gọn) · **Phần 4** hỏi đáp 30 phút. Nội dung Phần 3 lấy theo đề cương cũ `../N8N/TaiLieu_GiangVien/00_DeCuong_n8n.md` (Retry On Fail, On Error, Error Workflow, Schedule, idempotent, bàn giao); GV chưa xác nhận.

| File | Nội dung |
|---|---|
| `tai_lieu_giang_vien/buoi_6/b6_slide.html` | 29 slide: mở đầu 1–2, Phần 1 3–11 (5–10 = sáu slide node, mỗi slide 3 thẻ có hoạt hình), Phần 2 12–16, Phần 3 17–26, Phần 4 27–29 (không có đồng hồ đếm ngược: GV tự canh 30 phút) |
| `tai_lieu_giang_vien/buoi_6/b6_thuyet_minh_slide.md` | Lời giảng từng slide (phím N khi chiếu). Sửa xong chạy `b6_slide_files/tao_thuyet_minh.py` |
| `tai_lieu_giang_vien/buoi_6/b6_thuyet_minh_node.md` | Thuyết minh từng node của Phần 1 (slide 5–10): là gì, mục đích, vào, ra, cách hoạt động, ví dụ Lá Nhỏ Store, lời khi animation chạy, chỗ dễ nhầm. Tài liệu GV nhìn để nói, không nạp vào phím N |
| `tai_lieu_giang_vien/buoi_6/b6_slide_files/nodes.js` | Hoạt hình node: `<div class="nd" data-nd="tên">`, mỗi cảnh khai báo trong `SC` (node, ô dữ liệu, keyframe `[t,x,y,mờ,cỡ,sáng,sáng2]`). Lặp vòng, chỉ chạy khi thẻ đang hiện; `?still`/`?pdf` vẽ một khung ở thời điểm `ts` |

- `b6_slide.html` **sinh bằng script tạm** (không còn trong repo): sửa trực tiếp file HTML. Chụp kiểm: Edge headless `b6_slide.html?still=1#slide.99` (máy không có playwright/PIL cho `chup_slide.py`).
- Chưa kiểm trên Cloud: Error Workflow chỉ chạy khi flow tự chạy, mã trả về khi Webhook sai khóa (ghi 401/403), múi giờ Cloud, Stop and Error. Chưa có PDF học viên và chưa có `b6_giao_trinh.md`.
- GV đã bỏ "Bài cuối khóa" và đồng hồ hỏi đáp (15/12/2026).
- PDF học viên: `tai_lieu_hoc_vien/buoi_6/B6_Slide_NhinLai_GiuFlowBen.pdf` (29 trang, xuất 15/12/2026 bằng Edge `--headless=new --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf=... b6_slide.html?pdf`). Sửa slide thì xuất lại.
- Giáo trình GV (lời thoại đầy đủ, giải thích sâu, hỏi đáp, **Phụ lục A hướng dẫn demo lỗi**): `tai_lieu_giang_vien/buoi_6/b6_giao_trinh.md` → `B6_GiaoTrinh_GiangVien.pdf` (21 trang). Lệnh build ở đầu file; script build **treo nếu md có dòng thụt lề** (danh sách lồng, khối code trong danh sách): viết phẳng.
- File demo: `tai_lieu_hoc_vien/buoi_6/06_DangBai.json` (Schedule 2 phút → Edit Fields → Telegram có Retry → Stop and Error đang tắt) và `99_BaoLoi.json` (Error Trigger → Telegram), sinh bởi `../N8N/DuAn_CuaHang/WorkflowMau/tao_06_BaoLoi.js`. Chat ID để chữ `DAN_CHAT_ID_CUA_BAN`. Đã kiểm hợp lệ bằng `validate_node_config` của n8n MCP, **chưa chạy thử trên Cloud**; Error workflow phải gắn tay (cần ID workflow).
- Thêm `06_VD_LoiThat.json` (Webhook GET `/thu-loi` → HTTP Request tới `.invalid`, Retry 3 lần): lỗi thật kích hoạt bằng một đường link, dùng với `99_BaoLoi` (giáo trình Phụ lục A.9). Đã kiểm schema, chưa chạy trên Cloud.
- 18/12/2026 GV chạy thử `06_VD_LoiThat` + `99_BaoLoi` trên Cloud: Error Trigger chạy đúng (có execution.id/url/error/lastNodeExecuted) nhưng Telegram báo "can't parse entities" vì Parse Mode mặc định Markdown và tên có `_`. Đã sửa: `parse_mode: HTML` + escape nội dung lỗi trong `tao_06_BaoLoi.js`. **Mọi node Telegram gửi tên có dấu gạch dưới nên đặt Parse Mode HTML.**
