# Slide HTML Buổi 4: các file đi kèm

Mở `../b4_slide.html` bằng Edge hoặc Chrome (bấm đúp). Không cần mạng. Thư mục này phải nằm cạnh `b4_slide.html`. Bộ máy (`engine.js/css`, font) ở thư mục chung `_chung/slide_engine/` của repo (xem README ở đó), nên mở slide ngay trong repo; chép sang máy khác thì giữ nguyên cấu trúc repo.

| Phím / nút | Việc |
|---|---|
| → · Space · ▶ | Bước tiếp (mỗi slide hiện dần từng phần) |
| ← · ◀ | Lùi |
| M · ☰ | Mục lục, bấm để nhảy tới slide |
| F · ⛶ | Toàn màn hình |
| Home / End | Về đầu / cuối |

Nút nằm ở góc dưới phải, mờ đi khi không trỏ chuột vào. Địa chỉ `b4_slide.html#12.2` mở thẳng slide 12, bước 2.

## Đã có (42 slide)

Phần 1 (ba buổi cuối), Phần 2 (vì sao chuyển lên Cloud, slide 10 ảnh n8n tự cài trên VPS của GV, bảng so sánh 3 nơi chạy), Phần 3 (đăng ký n8n Cloud, 7 bước), Phần 4 (tải file, Import JSON, gỡ 7 ô đỏ bằng 3 credential, điền `Cau_Hinh`, tổng thể và 5 cụm: chức năng từng node), Phần 5 (slide 37–42: lộ trình, Phan_Tich_AI, Tro_Ly_Shop, vòng làm việc của Agent, so sánh Chain và Agent; phần chạy từng node là demo trực tiếp trên n8n). Thuyết minh từng slide: `../b4_thuyet_minh_slide.md`.

## Sửa

- `../b4_slide.html`: nội dung. Mỗi `<section class="slide">` là một slide; phần tử có `data-s="n"` hiện ở bước n, `data-until="m"` ẩn từ bước m.
- Bộ máy `engine.js`, `engine.css`, font: ở `../../../../_chung/slide_engine/`, dùng chung mọi môn. Buổi mới chỉ cần thư mục `bN_slide_files/` cho phần riêng (ảnh, `crop.js`, `wf.js`).
- `wfsvg.js` + `wf.js`: vẽ workflow thật thành SVG. `<div class="wf" data-view="Z1" data-steps="1:A,B 2:C" data-red="..." data-redoff="n">` (giải thích đầu `wfsvg.js`). Sửa workflow thì sinh lại `wf.js` (chạy trong thư mục này, node của fnm):
  `node -e "const w=require('../../../tai_lieu_hoc_vien/buoi_4/04_KhieuNai_V2.json');const g={nodes:w.nodes.map(n=>({name:n.name,type:n.type,position:n.position,disabled:n.disabled||undefined,parameters:n.type.includes('sticky')?n.parameters:undefined})),connections:w.connections};require('fs').writeFileSync('wf.js','const WF = '+JSON.stringify(g)+';\n')"`
- `anh/`: ảnh đã cắt từ ảnh gốc trong `../b4_anh_chup/`. Khung tô sáng `.hi` đặt bằng `data-box` (toạ độ trên ảnh gốc thu về 1280x720) và `data-crop` (vùng cắt, khai trong `crop.js` cạnh file này). Cắt lại ảnh thì phải sửa `crop.js` cho khớp.

Ảnh chụp có email, tên instance Cloud và tên miền VPS thật của giảng viên (đăng ký bước 2–4, ảnh Drive, slide 10).
