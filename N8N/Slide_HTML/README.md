# Slide HTML Buổi 4 V2

Mở `B4_V2_deck.html` bằng Edge hoặc Chrome (bấm đúp). Không cần mạng.

| Phím / nút | Việc |
|---|---|
| → · Space · ▶ | Bước tiếp (mỗi slide hiện dần từng phần) |
| ← · ◀ | Lùi |
| M · ☰ | Mục lục, bấm để nhảy tới slide |
| F · ⛶ | Toàn màn hình |
| Home / End | Về đầu / cuối |

Nút nằm ở góc dưới phải, mờ đi khi không trỏ chuột vào. Địa chỉ `B4_V2_deck.html#12.2` mở thẳng slide 12, bước 2.

## Đã có

Phần 1 (ba buổi cuối), Phần 2 (vì sao chuyển lên Cloud, slide 10 ảnh n8n tự cài trên VPS của GV, bảng so sánh 3 nơi chạy), Phần 3 (đăng ký n8n Cloud, 7 bước), Phần 4 (tải file, Import JSON, gỡ 7 ô đỏ bằng 3 credential, điền `Cau_Hinh`, tổng thể và 5 cụm: chức năng từng node), Phần 5 (slide 37–42: lộ trình, Phan_Tich_AI, Tro_Ly_Shop, vòng làm việc của Agent, so sánh Chain và Agent; phần chạy từng node là demo trực tiếp trên n8n). Kịch bản giảng từng slide: `TaiLieu_GiangVien/n8n_B4_V2_KichBan_Slide.md`.

## Sửa

- `B4_V2_deck.html`: nội dung. Mỗi `<section class="slide">` là một slide; phần tử có `data-s="n"` hiện ở bước n, `data-until="m"` ẩn từ bước m.
- `engine.js`, `engine.css`: bộ máy, dùng lại cho các buổi sau.
- `wfsvg.js` + `wf.js`: vẽ workflow thật thành SVG. `<div class="wf" data-view="Z1" data-steps="1:A,B 2:C" data-red="..." data-redoff="n">` (giải thích đầu `wfsvg.js`). Sửa workflow thì sinh lại `wf.js` (chạy trong `Slide_HTML/`, node của fnm):
  `node -e "const w=require('../TaiLieu_HocVien/Buoi4_V2/04_KhieuNai_V2.json');const g={nodes:w.nodes.map(n=>({name:n.name,type:n.type,position:n.position,disabled:n.disabled||undefined,parameters:n.type.includes('sticky')?n.parameters:undefined})),connections:w.connections};require('fs').writeFileSync('wf.js','const WF = '+JSON.stringify(g)+';\n')"`
- `anh/`: ảnh chụp đăng ký đã cắt, từ `TaiLieu_HocVien/Buoi4_V2/images_for_demo/`. Khung tô sáng `.hi` đặt bằng `data-box` (toạ độ trên ảnh gốc thu về 1280x720) và `data-crop` (vùng cắt, khai trong `CROP` của `engine.js`). Cắt lại ảnh thì phải sửa `CROP` cho khớp.

Ảnh chụp có email và tên instance thật của giảng viên (đăng ký bước 2–4, ảnh Drive).
