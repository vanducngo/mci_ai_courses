# HƯỚNG DẪN TRIỂN KHAI BỘ INSTRUCTION

Bộ này tách từ bản gốc chi tiết, theo kiến trúc **Core + Module** để mỗi phiên làm việc chỉ nạp đúng phần cần dùng, tránh loãng tín hiệu.

## Cấu trúc 9 file

| File | Loại | Dùng khi |
|---|---|---|
| `01_CORE.md` | Bất biến – luôn áp dụng | Mọi chat |
| `02_HoSoThamChieu.md` | Dữ liệu nền (nhạy cảm) | Khi cần thông tin định danh cho văn bản |
| `03_VanHanh_NhanSu.md` | Module | Vận hành phòng khám, quy trình, nhân sự |
| `04_PhapLy_DoanhNghiep.md` | Module | Pháp lý y tế, thuế, hợp đồng, công ty |
| `05_TaiChinh.md` | Module | Doanh thu, chi phí, công nợ, dòng tiền |
| `06_Marketing.md` | Module | Nội dung, thương hiệu, chiến dịch |
| `07_CoSoMoi.md` | Module | Thiết kế & xây dựng nha khoa mới |
| `08_GiaDinh_ConCai.md` | Module | Học tập, kế hoạch cho các con |

## Cách nạp vào Claude

**Core** → đặt ở phần *custom instructions / preferences* của tài khoản (áp dụng mọi chat).

**Mỗi Module = 1 Project riêng:**
- Tạo Project (vd "Pháp lý – Doanh nghiệp"), dán nội dung module vào *project instructions*.
- Đính kèm tài liệu nền của lĩnh vực đó (quy chế, mẫu văn bản, bảng tài chính, hồ sơ con…) vào chính Project.
- `02_HoSoThamChieu` đặt trong Project tương ứng cần dùng, **không** nhồi vào instruction chung.

**Chat xuyên mục tiêu** (vd hợp đồng labo vừa pháp lý vừa tài chính): tạo 1 Project gộp 2–3 module hay đi cùng, hoặc dựa vào Core đủ mạnh.

## 3 quy tắc tránh xung đột

1. **Module không lặp lại Core** — chỉ bổ sung phần đặc thù lĩnh vực.
2. **Thứ tự ưu tiên khi mâu thuẫn:** Core thắng về *an toàn & văn phong*; Module thắng về *nội dung chuyên môn*.
3. **Mỗi module có dòng "Phạm vi áp dụng"** ở đầu để biết khi nào kích hoạt.

> Toàn bộ thông tin trong bản gốc được giữ nguyên, chỉ tổ chức lại. Các ô dữ liệu còn trống ở `02_HoSoThamChieu` cần BS. Cuông bổ sung tay trước khi dùng cho văn bản chính thức.
