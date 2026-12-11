# Video giới thiệu workflow Buổi 4 V2 (cho giảng viên)

Kết quả: `N8N_V2/tai_lieu_giang_vien/buoi_4/b4_video_gioi_thieu_workflow.mp4` (khoảng 10 phút 30 giây, 10 đoạn). Không đưa video lên git.

Hình là canvas của workflow, vẽ lại từ `N8N_V2/tai_lieu_hoc_vien/buoi_4/04_KhieuNai_V2.json`: sửa workflow rồi dựng lại thì hình đổi theo.

## Sửa và dựng lại

Chạy trong thư mục này bằng `C:\Users\vandu\anaconda3\python.exe`, đặt `PYTHONIOENCODING=utf-8`.

| Lệnh | Việc |
|---|---|
| `python tao_tieng.py` | Tạo giọng cho đoạn mới hoặc đoạn đã đổi lời (tốn credit ElevenLabs, khoảng 1 credit một ký tự) |
| `python dung.py` | Dựng cả bài (khoảng 20–40 phút) |
| `python dung.py 3 5` | Chỉ dựng lại đoạn 3 và 5 rồi ghép |
| `python dung.py --anh THU_MUC` | Chụp thử 6 khung mỗi đoạn |
| Mở `canh.html?s=3` bằng Edge | Xem đoạn 3 kèm tiếng, bấm vào hình để phát (cần chạy `dung.py` một lần để có `wf.js`) |

| File | Vai trò |
|---|---|
| `loi.md` | Lời đọc, mỗi mục `##` là một đoạn |
| `canh.js` | Hình của 10 đoạn. Mốc hình là cụm từ trong lời: `T('cụm từ')`. **Sửa lời thì sửa cả cụm từ ở đây** |
| `lib.js` | Bộ vẽ: canvas workflow, camera, item chạy trên dây, thẻ, khung mã |
| `tieng/` | Giọng (`N.mp3`) và mốc thời gian từng chữ (`mocN.js`) |

Giọng: ElevenLabs "MC Anh Đức", model `eleven_v4`. Khóa đọc từ `AI_Course/.env`, không in ra. Bản 11/12/2026 tốn khoảng 12.000 credit.

Cách dựng (giọng có mốc từng chữ, vẽ canvas, xuất khung qua trình duyệt) giống bộ dựng video riêng của GV, nhưng **không dùng nhận diện, intro, nhạc của kênh cá nhân**.
