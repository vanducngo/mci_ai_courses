# AI Agent (Dify), theo khuôn chung của repo

Đọc file này trước khi làm việc trong `AI_Agent/`.

## Hai bản của khóa

- **Bản cũ** (lớp tháng 10–11/2026): `GiaoTrinh_KichBan/` (giáo án B1–B5, tổng quan, tài liệu Mộc An Spa), `KichBanGiangDay/`, `AI Agent Buổi 1.pptx`, `AI Agent Buổi 2.pptx` (slide MCI gốc). Chỉ để tham khảo.
- **Bản mới** (soạn từ 18/12/2026): GV chốt **bỏ qua các thiết lập của bản cũ**, làm theo hướng **thực chiến, hướng tới học viên**, slide HTML có hoạt hình như `Python1/tai_lieu_giang_vien/buoi_3/b3_slide_v3.html`.

## Quy ước thư mục (bản mới)

```
AI_Agent/
  tai_lieu_hoc_vien/buoi_N/    file phát cho học viên (bN_slide.pdf, prompt để dán...)
  tai_lieu_giang_vien/buoi_N/  bN_slide.html + bN_slide_files/hoat_hinh.js
```

Tên file mới: snake_case, không dấu, bắt đầu bằng `bN_`.

## Định hướng bản mới

- Lớp trước góp ý: muốn làm Agent phục vụ công việc công ty, **không chỉ là chatbot**. Vì vậy Buổi 1 dựng **Quy trình (Workflow)** ngay, không dựng Dòng trò chuyện.
- Nền tảng: `cloud.dify.ai` gói miễn phí + **khóa Gemini riêng** (Usage Priority = API Key). Dify không có app desktop; tự cài chỉ bằng Docker (~11 container, Docker cần từ 8 GB RAM), không dạy trên lớp.
- Nói thẳng điểm yếu của Dify (ô nhập mất focus, giao diện đổi thường xuyên, chưa có trợ lý AI dựng quy trình) và có slide mẹo xử lý.
- Case Buổi 1: cửa hàng hạt dinh dưỡng **Hạt Mầm** (dữ liệu giả). Bảng giá dán trong persona là tạm, Buổi 2 thay bằng Kho tri thức.
- Lộ trình 5 buổi (dự kiến, ghi trên slide 4): 1 Persona + quy trình đầu tiên · 2 Kho tri thức · 3 Quy trình nhiều bước, tự kiểm tra, bộ nhớ · 4 Công cụ, API, an toàn · 5 Agent tự chọn công cụ, đo chất lượng.
- Tên giao diện Dify tiếng Việt theo giáo án cũ: Bắt đầu, LLM, Đầu ra, Phân loại câu hỏi, NẾU/NGƯỢC LẠI, Chạy thử nghiệm, Theo dõi, Xuất bản, Danh sách kiểm tra. Tên biến các ô Đầu ra không được trùng.

## Slide HTML

| File | Nội dung |
|---|---|
| `tai_lieu_giang_vien/buoi_1/b1_slide.html` | 44 slide (18/12/2026), nền sáng, theme `theme_ai_agent.css` (xanh lam). 6 phần: Agent là gì · LLM · giao việc gì, kiểu nào · Dify · Persona 7 mục · Lab trợ lý tin nhắn Hạt Mầm (v1: Bắt đầu → LLM → Đầu ra; v2: thêm Phân loại câu hỏi, nhánh Báo quản lý) |
| `tai_lieu_giang_vien/buoi_1/b1_slide_files/hoat_hinh.js` | 7 hoạt hình: `thehe` (một tin nhắn, 4 thế hệ), `vonglap` (nhận thức → suy luận → hành động, nhật ký 3 vòng), `doanchu` (LLM đoán chữ, phép cộng sai, chính sách bịa), `banlam` (cửa sổ ngữ cảnh = bàn làm việc, đếm token), `chonloai` (cây quyết định Chatbot/Quy trình/Agent), `bien` (biến chạy qua các ô), `quytrinh` (chạy v2 với 3 tin nhắn) |
| `tai_lieu_hoc_vien/buoi_1/b1_slide.pdf` | Xuất từ `b1_slide.html?pdf` |
| `tai_lieu_hoc_vien/buoi_1/b1_prompt_lab.txt` | Persona, prompt các ô, tên lớp, tên biến, tin nhắn thử: học viên chép dán, tránh lỗi gõ trên Dify |

- Chưa có thuyết minh. Tên nút, tên menu Dify trên slide chưa được kiểm lại trên giao diện cloud hiện tại: GV chạy thử lab trước buổi học.
- Kiểm bố cục: `python ../_chung/slide_engine/chup_slide.py <deck> <thư mục ảnh>`; các nấc giữa của hoạt hình xem bằng `b1_slide.html?still=1#slide.bước`.
