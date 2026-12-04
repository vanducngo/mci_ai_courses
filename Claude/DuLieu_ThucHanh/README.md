# Bộ dữ liệu thực hành — Khóa Claude AI thực chiến

Toàn bộ là **dữ liệu giả lập** (Công ty Sao Mai), tạo ngày 01/12/2026 để khớp tình huống trên slide. Nếu MCI có bộ chính thức thì dùng bộ đó.

**Đã kiểm:** 38 file Word mở được bằng Word trên máy giảng viên; tệp Excel B3 được Excel đếm lại độc lập (2.400 dòng, 17 trống miền, 11 âm, 23 trùng, doanh thu thuần và lợi nhuận gộp 6 tháng khớp bảng số neo); PDF 36 trang.
**Chưa kiểm:** chưa chạy bài nào trên claude.ai hoặc Cowork; chưa tải thử Skill.

> Không phát thư mục `_GiangVien/` và `nguon/` cho học viên. Khi gửi bài, chỉ gửi thư mục `HocVien/` của đúng buổi.

| Buổi | Slide | File |
|---|---|---|
| 1 | 19–21 | `B1/HocVien/Project_Knowledge/` (3 file nạp vào Project) |
| 1 | 22 | `TH1_Ghi_chu_cuoc_hop.docx` |
| 1 | 23 | `TH2_Tinh_huong_email.docx` |
| 1 | 24 | `TH3_Nhiem_vu_va_lich_tuan.xlsx`, sau đó `TH3_Phat_sinh.docx` |
| 2 | 17–20 | `B2/HocVien/Minh_hoa_CRM/` S01–S03 |
| 2 | 21 | `TH1_Bao_cao_van_hanh_Q3.pdf` |
| 2 | 22 | `TH2/` |
| 2 | 23 | `TH3/` |
| 3 | 16–22 | `B3/HocVien/` (tệp 2.400 dòng, từ điển KPI) |
| 4 | 7, 10–15 | `B4/HocVien/` (bộ W30 sạch, mẫu 7 ô, khung Skill, phiếu kiểm thử) |
| 5 | 12, 15–16 | `B5/HocVien/` (bộ W30 mâu thuẫn, mẫu 8 ô, bảng trách nhiệm, khung phiếu) |
| 6 | 3–14 | `B6/Workspace_W30/`, `B6/HocVien/` |

Buổi 6 dùng lại bộ tài liệu của Buổi 5 (slide 16). Ánh xạ: `01_INPUT_SAMPLE` của Buổi 5 = **bộ sạch** trong `01_SOURCE_READONLY`.

Đáp án: `_GiangVien/Dap_an_B1_B2.md`, `B3_so_neo.md`, `Dap_an_B4_B6.md`, `Expected_DRAFT_W30.docx`, `Skill_mau/`.

## Tạo lại dữ liệu

Chạy trong thư mục `Claude/DuLieu_ThucHanh` (không cần cài thư viện, cần Microsoft Edge để in PDF):

```bash
N=~/AppData/Roaming/fnm/node-versions/v24.22.3/installation/node.exe
$N nguon/tao_B1_B2.js && $N nguon/tao_B3.js && $N nguon/tao_B4_B6.js
```

Số ngẫu nhiên có seed cố định nên chạy lại ra cùng dữ liệu. Script **ghi đè** file cùng tên: muốn sửa nội dung thì sửa trong script, đừng sửa tay file kết quả. Bảng `B3_so_neo.md` được sinh lại cùng dữ liệu.
