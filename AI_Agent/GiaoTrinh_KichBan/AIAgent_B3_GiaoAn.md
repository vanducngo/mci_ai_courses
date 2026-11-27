# Giáo án Buổi 3 — Xây dựng Agent chuyên biệt: Quy trình, Tự sửa lỗi, Rẽ nhánh

> **Khóa:** Xây dựng & Vận hành AI Agent — MCI Academy
> **Thời lượng:** 150 phút (00:00–02:30), có 10 phút giải lao
> **Slide dùng kèm:** `AIAgent_B3.pdf` (19 slide, "Huấn luyện Agent tự suy luận và tự sửa lỗi")
> **Nền tảng:** [cloud.dify.ai](https://cloud.dify.ai/), loại ứng dụng **Quy trình**
> **Tài liệu dùng chung:** thư mục [TaiLieu_Buoi3/](TaiLieu_Buoi3/) + Kiến thức Mộc An Spa từ Buổi 2
> **Người học:** đa số không biết lập trình. Mọi ô LLM có prompt soạn sẵn để dán. Ô Mã chỉ xuất hiện ở phần nâng cao và phần Telegram (dán sẵn).
> **Hình thức:** **lớp online**. Thực hành theo kiểu **làm cùng từng bước**: giảng viên giải thích và làm một bước trên màn hình chia sẻ, cả lớp làm theo ngay bước đó, báo ✅ trên khung chat rồi mới sang bước tiếp. Xem mục **🖥 QUY ƯỚC LỚP ONLINE**.

**Cách dùng giáo án:** mỗi slide là một **tiêu đề lớn `🟦 SLIDE n`**. Hai bài thực hành là tiêu đề **`🛠 BÀI 1`**, **`🛠 BÀI 2`**. Lướt theo các tiêu đề này để tìm đúng chỗ khi đang giảng. Trong bài thực hành, mỗi bước có dòng **⏳ Học viên làm · ✅ Tín hiệu · 👀 Màn hình đúng** để giảng viên biết chờ bao lâu và kiểm tra gì.

---

# 📋 TỔNG QUAN

## Hai bài thực hành của buổi

|                      | Bài 1 – Báo cáo doanh thu tuần                                      | Bài 2 – Soạn bài Fanpage qua Telegram                                                         |
| -------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Kích hoạt          | **Bắt đầu**: tải file CSV                                      | Pha 1: **Bắt đầu** (form) · Pha 2: **Kích hoạt Telegram**                       |
| Trọng tâm          | Chuỗi LLM (Prompt Chain), **tự kiểm tra số liệu**, cảnh báo | **Rẽ nhánh khi thiếu dữ liệu**, **vòng tự sửa** (Viết → Biên tập → Sửa) |
| Slide tương ứng   | 5, 7, 8, 16                                                              | 8, 10, 11, 17                                                                                     |
| Hợp với học viên | Làn B: báo cáo, KPI, tồn kho (12 bạn)                               | Soạn nội dung, nhắc việc, trợ lý; cả lớp học được Telegram                            |

Cả lớp làm **cả hai bài** trên case **Mộc An Spa**. Áp dụng vào sản phẩm riêng của mình là **bài tập về nhà**, theo làn đã ghi trong file phản hồi.

## Mục tiêu

Cuối buổi, mỗi học viên:

1. **Thiết kế được một quy trình trên giấy** theo 5 chặng: Kích hoạt → Nhận dữ liệu → Xử lý → Tự kiểm tra → Đầu ra.
2. **Dựng và chạy được 2 quy trình** trên Dify: báo cáo từ file có cảnh báo sai số; soạn bài có biên tập và sửa.
3. **Giải thích được** vì sao chia nhỏ việc cho nhiều ô LLM lại chính xác hơn một prompt dài, và vì sao AI tự kiểm tra **vẫn cần người duyệt**.
4. **Nhận tin từ Telegram** và gửi kết quả ngược lại cho người duyệt.

## Phân bổ thời gian

| Mốc giờ    | Phần                                                                                                                    | Slide  | Phút |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ | ------ | ----- |
| 00:00–00:08 | Mở đầu, phạm vi, nguyên tắc "1 Agent = 1 việc"                                                                    | 1–3   | 8     |
| 00:08–00:33 | **Lý thuyết**: Workflow, Self-Correction, Rẽ nhánh, Bộ nhớ                                                   | 4–14  | 25    |
| 00:33–01:23 | **🛠 Bài 1 – Báo cáo doanh thu tuần** (làm cùng 7 bước 40' + tự chạy, ghi kết quả 5' + chữa bài 4') | 15–16 | 50    |
| 01:23–01:33 | Giải lao                                                                                                                | —     | 10    |
| 01:33–02:20 | **🛠 Bài 2 – Soạn bài Fanpage qua Telegram** (làm cùng Pha 1 30' + làm cùng Pha 2 14' + chốt 2')          | 17     | 47    |
| 02:20–02:30 | Tổng kết, hỏi đáp, bài tập                                                                                        | 18–19 | 10    |

## Giảng viên chuẩn bị (BẮT BUỘC chạy thử trước)

| Việc                                                                    | Ghi chú                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Chạy thử Bài 1 trọn vẹn** với `MocAn_DoanhThu_2Tuan.csv` | Kiểm tra ô **Trình trích xuất tài liệu** đọc CSV ra dạng gì (bảng Markdown hay chữ thường). So kết quả với `MocAn_DoanhThu_DapAn.md`. Ghi lại **một lần AI tính sai** (nếu có) để làm ví dụ |
| **Chạy thử Bài 2 Pha 1 và Pha 2**                              | Dify cho 2 ô Đầu ra ở 2 nhánh nhưng **tên biến không được trùng** (đã kiểm chứng); Trình trích xuất tham số trả về gì khi thiếu chủ đề                                                               |
| **Xuất 3 file DSL mẫu**                                          | `B3_BaoCaoDoanhThu.yml`, `B3_SoanBai_Form.yml` (Pha 1), `B3_SoanBai_Telegram.yml` (Pha 2). Khi xuất **không** xuất giá trị biến bí mật                                                                             |
| Gửi vào nhóm Zalo trước buổi                                       | Thư mục `TaiLieu_Buoi3/`, 3 file DSL, file phản hồi từng học viên, nhắc **tạo bot Telegram** (dưới đây), file **`B3_BangDan.md`** (mọi đoạn cần dán)                                                 |
| Kiểm tra credit Dify                                                    | Mọi ô LLM, Trình trích xuất tham số, Phân loại câu hỏi dùng **Gemini (API key)**; Kiến thức dùng `gemini-embedding-001`, **tắt Rerank** (bài học Buổi 2)                                               |
| Video quay sẵn Bài 1 và Bài 2                                        | Phòng khi Dify chậm hoặc mạng yếu                                                                                                                                                                                                 |
| **Trợ giảng** (nếu có)                                         | Theo dõi khung chat suốt phần thực hành, gom các `❌` giống nhau báo giảng viên, hỗ trợ riêng qua chat hoặc phòng nhóm                                                                                               |
| **Thử chia sẻ màn hình**                                       | Phóng to trình duyệt 125–150%, kiểm tra chữ trên canvas đọc được qua Zoom/Meet                                                                                                                                             |

## Học viên chuẩn bị trước buổi (gửi Zalo kèm file phản hồi)

1. **Tạo bot Telegram** (3 phút): Telegram → **@BotFather** → `/newbot` → đặt tên → username kết thúc bằng `bot` → **lưu token** vào Ghi chú điện thoại. Không gửi token cho ai.
2. Dify **còn trống ít nhất 2 ứng dụng** (gói miễn phí tối đa 5). Xuất DSL rồi xóa app thực hành cũ nếu cần.
3. Kiến thức **Mộc An Spa** từ Buổi 2 vẫn còn (dùng lại ở Bài 2).
4. **Tải thư mục `TaiLieu_Buoi3/` về máy**, mở sẵn file **`B3_BangDan.md`** (chứa mọi đoạn cần dán).
5. **Đăng nhập Dify trước giờ học**, thử mở Studio. Kiểm tra API key Gemini vẫn chạy.
6. **Dùng máy tính**, không dùng điện thoại để thực hành. Nếu chỉ có một màn hình: chia đôi màn hình, **trái là Zoom/Meet, phải là Dify**. Điện thoại dùng cho Telegram ở Bài 2.
7. Mang theo phần chuẩn bị theo **file phản hồi giảng viên** (dùng cho bài tập về nhà).

---

# 🖥 QUY ƯỚC LỚP ONLINE

**⏱ Nói trong 2 phút đầu buổi, ngay sau Slide 1.** Chiếu bảng này lên màn hình, dán vào khung chat.

## Vì sao làm cùng từng bước

> "Lớp online, tôi không đi xuống từng bàn xem máy anh chị được. Nên hôm nay mình **làm cùng nhau từng bước**: tôi làm một bước, giải thích vì sao, anh chị làm theo ngay. Ai làm xong báo trên khung chat. Ai sai thì báo **đúng số bước** đó. Lỗi của một người thường cũng là lỗi của người khác, nên tôi sẽ chữa chung trên màn hình, cả lớp cùng thấy."

## Nhịp của mỗi bước

```
① GV giải thích (30 giây): bước này làm gì, VÌ SAO
② GV làm trên màn hình chia sẻ (1–2 phút), nói to từng thao tác
③ HỌC VIÊN làm theo (thời gian ghi ở dòng ⏳)
④ Học viên báo trên chat:  ✅ B3   hoặc   ❌ B3 + ảnh chụp màn hình
⑤ GV đọc chat: chờ khoảng 70% lớp báo ✅, rồi chữa chung các ❌ giống nhau → sang bước tiếp
```

## Tín hiệu trên khung chat

| Gõ                                                             | Nghĩa                                                                                         |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `✅ B4`                                                       | Đã làm xong Bước 4                                                                        |
| `❌ B4` + **ảnh chụp màn hình** + một câu mô tả | Kẹt ở Bước 4. **Luôn kèm ảnh**: chụp cả canvas lẫn bảng cài đặt bên phải |
| `⏸`                                                          | "Chậm lại một chút", cần thêm thời gian                                                 |
| `🙋`                                                          | Có câu hỏi, không phải lỗi                                                               |

**Cách chụp màn hình nhanh:** Windows `Win + Shift + S`, macOS `Cmd + Shift + 4`, rồi dán thẳng vào khung chat (`Ctrl + V`).

## Giảng viên xử lý lỗi thế nào

| Tình huống                                                  | Cách xử lý                                                                                                                                                             |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nhiều người cùng lỗi** (từ 2 người trở lên) | **Chữa chung**: làm lại đúng chỗ đó trên màn hình, nói rõ lỗi thường gặp                                                                           |
| **Một người lỗi lạ**                               | Trợ giảng (nếu có) xử lý riêng qua chat hoặc phòng nhóm (breakout room). Không có trợ giảng: ghi nhận, hẹn xử lý ở **điểm cứu hộ** kế tiếp |
| **Lỗi vẫn không ra**                                 | Mời học viên đó **chia sẻ màn hình 1 phút** khi cả lớp đang làm bước dài (Bước 4, Bước 6)                                                       |
| **Học viên bị tụt lại quá xa**                    | Dùng **điểm cứu hộ**: nhập DSL dựng sẵn để bắt kịp lớp, rồi làm tiếp phần còn lại                                                                |

## Điểm cứu hộ (DSL dựng sẵn)

| Điểm                  | Khi nào dùng                                               | File DSL                                                                                                     |
| ----------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| 🛟 **Cứu hộ 1** | Bài 1, sau Bước 4: chưa có ô Phân tích chạy được | `B3_BaoCaoDoanhThu.yml` (bản hoàn chỉnh, xóa bớt ô Kiểm tra và Đầu ra nếu muốn tự làm tiếp) |
| 🛟 **Cứu hộ 2** | Bài 2, cuối Pha 1: quy trình soạn bài chưa chạy       | `B3_SoanBai_Form.yml`                                                                                      |
| 🛟 **Cứu hộ 3** | Bài 2, Pha 2                                                | `B3_SoanBai_Telegram.yml` (kẹt quá 2 bước ở Pha 2)                                                           |

Cách nhập: **Studio → Tạo mới → Nhập từ DSL** → chọn file → **Tạo**.

## Giảng viên nên làm khi chia sẻ màn hình

- **Phóng to trình duyệt 125–150%** (`Ctrl` + `+`) để chữ trên canvas đọc được qua Zoom.
- Đóng tab không cần thiết. Tắt thông báo Zalo, email trên máy.
- **Không chia sẻ màn hình** khi gõ token, khóa API (Bài 2, Pha 2): tạm dừng chia sẻ, dán xong mới bật lại.
- Mỗi lần dán prompt, **nói rõ dán từ mục nào trong `B3_BangDan.md`**, không bắt học viên gõ theo màn hình.
- Có trợ giảng thì phân công: **một người theo dõi khung chat**, gom lỗi giống nhau báo giảng viên.

---

# 🟦 SLIDE 1 — Xây dựng Agent chuyên biệt

**⏱ 00:00–00:05 (gộp phần chốt phạm vi)** · **Trên slide:** "Xây dựng Agent chuyên biệt — Huấn luyện Agent tự suy luận và tự sửa lỗi".

> "Chào cả lớp. Buổi 1 mình có một nhân viên biết mình là ai. Buổi 2 nhân viên đó đọc được tài liệu công ty. Hôm nay thiết lập nhân viên đó bắt đầu **làm việc theo quy trình**: nhận việc, làm nhiều bước, **tự kiểm tra trước khi nộp**.
>
> Đây cũng là buổi tôi hứa với câu hỏi *'Có học Quy trình thay vì chatbot không?'*. Hôm nay cả buổi là Quy trình."

**Chốt phạm vi (2 phút, nói to, không giảng từng người)**, rồi chiếu **🖥 QUY ƯỚC LỚP ONLINE** (1 phút: nhịp làm cùng, tín hiệu ✅ ❌ trên chat, điểm cứu hộ):

> "Mỗi người đã nhận **phản hồi riêng** trong file Excel gửi Zalo: làn của mình, làm được gì trong khóa. Ai chưa đọc thì đọc trong giờ nghỉ. Tôi chỉ tập trung 3 điều chung:
>
> 1. **1 Agent = 1 việc + 1 nhóm người dùng.** Có một số anh chị có nhu cầu làm nhiều việc. Ai có nhiều việc thì tách nhiều Agent, làm sâu **một** cái trước. File excel đã phản hồi đã ghi rõ Agent nào ưu tiên.
> 2. **Hôm nay cả lớp làm 2 bài Quy trình trên Mộc An Spa**: một bài báo cáo, một bài soạn bài qua Telegram. Áp dụng vào việc của mình là bài về nhà. (lưu ý là phần kiến thức trong buổi 2, các thông tin nhạy cảm, bảo mật nên loại bỏ trước khi cung cấp kiến thứccho agent, vì mọi người sẽ gởi link agent và báo cáo luồng cho giảng viên kiểm tra nhận xét)
> 3. **Hôm nay dựng khung quy trình.**
> 4. Chạy tự động theo lịch, đọc web, gửi email là **Buổi 4**.
> 5. Kết nối thẳng phần mềm công ty (KiotViet, CRM) và tự đăng Fanpage, Zalo là hướng đi tự làm."

---

# 🟦 SLIDE 2 — Mục tiêu đạt được

**⏱ 00:05–00:07** · **Trên slide:** 3 mục tiêu: Xây dựng Workflow · Tự kiểm tra & Sửa lỗi · Rẽ nhánh & Ghi nhớ.

> "Ba mục tiêu trên slide ứng với ba câu hỏi một nhân viên giỏi luôn tự hỏi:
>
> - **Workflow:** việc này gồm những bước nào?
> - **Tự kiểm tra:** làm xong, mình đã đúng chưa?
> - **Rẽ nhánh và ghi nhớ:** nếu thiếu thông tin thì sao? Lần trước khách đã nói gì?
>
> Hai bài hôm nay: **Bài 1** luyện câu 1 và câu 2. **Bài 2** luyện đủ cả ba."

---

# 🟦 SLIDE 3 — Trích dẫn: Chatbot thông thường và AI Agent thực thụ

**⏱ 00:07–00:08** · **Trên slide:** "Sự khác biệt giữa một Chatbot thông thường và một AI Agent thực thụ nằm ở khả năng tự sửa lỗi (Self-Correction) và ghi nhớ bối cảnh dài hạn."

> "Nhớ bảng 3 dòng của Buổi 2: không Persona thì bịa, có Persona thì né, thêm RAG thì trả lời đúng. Hôm nay thêm một tầng: Agent **tự soát lỗi của chính mình** trước khi đưa cho người."

---

# 🟦 SLIDE 4 — Phần 1: Workflow suy luận của Agent

**⏱ 00:08 (30 giây)** · **Trên slide:** "Tư duy theo quy trình, không phải theo câu lệnh".

> "Từ hôm nay đổi cách nghĩ: không phải 'viết prompt gì cho hay', mà là '**việc này gồm mấy bước, mỗi bước giao cho ai**'."

---

# 🟦 SLIDE 5 — Workflow suy luận

**⏱ 00:08–00:15 (7 phút)** · **Trên slide:** phân rã tác vụ thành chuỗi Nodes; dữ liệu bước trước làm đầu vào bước sau; chia nhỏ giảm ảo giác.

### Ý 1 — Vì sao chia nhỏ (2 phút)

> "Giao cho **một** nhân viên mới nhiều việc 1 lúc: 'đọc dòng số liệu, cộng tổng, so tuần trước, tìm top 3, viết nhận xét, tự kiểm tra lại'. Nhân viên đó có thể sẽ làm ẩu ở đâu đó.
>
> Chia cho **ba** người: một người phân tích, một người kiểm toán, một người trình bày.Mỗi người tập trung một việc, sai thì biết sai ở khâu nào.
>
> AI cũng vậy. **Mỗi ô LLM một việc** thì chính xác hơn một prompt dài làm mọi thứ."

### Ý 2 — Kiểm soát dòng chảy (3 phút)

> Dòng chảy ở đây là DÒNG CHẢY CỦA DỮ LIỆU.
> Liên hệ vào Dify: Đầu ra của node này, sẽ là đầu vào của Node tiếp theo.
> Tí nữa vào thực hành, mình sẽ thấy rõ được điều này.

### Ý 3 — Giảm thiểu ảo giác (2 phút)

> Lợi ích về LLM của việc chia nhỏ flow:
>
> - Giảm tình trạng Hallucination - Ảo giác: Khi giao cho mỗi LLM 1 việc cụ thể: Nó có xư hướng trả lời tốt hơn và chính xác hơn là chúng ta yêu cầu nhiều tác vụ trong 1 prompt.

**Kiến thức mở rộng:**

- Chatbot Buổi 1–2 (**Dòng trò chuyện**) cũng là canvas nhiều ô. **Quy trình** khác ở chỗ: chạy một lèo rồi kết thúc, **không có khung chat, không có bộ nhớ hội thoại**, có thể kích hoạt từ bên ngoài.
- Slide nhắc Coze: cùng tư duy, khác nền tảng.

---

# 🟦 SLIDE 6 — Phần 2: Tự đánh giá & Tự sửa lỗi (Self-Correction)

**⏱ 00:15 (30 giây)** · **Trên slide:** "Cấp cho AI khả năng nhìn lại kết quả của chính mình".

> "Câu hỏi: nếu AI tự kiểm tra, ta có còn cần kiểm tra không? Giữ câu hỏi này, cuối Bài 1 ta trả lời bằng số liệu thật."

💬 **Chat:** "Gõ vào chat: **Có** hay **Không**? AI tự kiểm tra rồi thì mình có cần kiểm tra lại không?" Giữ kết quả, cuối Bài 1 nhắc lại.

---

# 🟦 SLIDE 7 — Cơ chế Self-Correction

**⏱ 00:15–00:19 (4 phút)** · **Trên slide:** AI thường sai ở lần đầu; thêm "Node Đánh giá" (Evaluator): Đạt thì xuất ra, Không đạt thì yêu cầu sinh lại kèm gợi ý sửa.

> "Giống tòa soạn báo: **phóng viên viết, biên tập viên duyệt**. Biên tập viên không viết lại bài, chỉ chỉ ra lỗi. Phóng viên sửa đúng chỗ bị chỉ.

---

# 🟦 SLIDE 8 — Thiết kế Prompt nâng cao

**⏱ 00:19–00:22 (3 phút)** · **Trên slide:** yêu cầu quy trình suy nghĩ (thẻ suy nghĩ trước khi trả lời) · bộ tiêu chí kiểm tra (checklist) · vòng lặp sửa sai tối đa 3 lần.

| Kỹ thuật trên slide         | Hôm nay dùng ở đâu                   | Cách viết trong prompt                                                                                 |
| ------------------------------ | ----------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Quy trình suy nghĩ** | Bài 1, ô Phân tích                    | "Viết phần **CÁCH TÍNH** (liệt kê phép cộng) **trước**, rồi mới viết báo cáo" |
| **Checklist**            | Bài 1 ô Kiểm tra; Bài 2 ô Biên tập | 10 mục đánh số, mỗi mục kiểm được bằng mắt                                                   |
| **Vòng lặp sửa sai**  | Bài 2: Viết → Biên tập → Sửa       | Hôm nay **sửa 1 lần**; ô **Vòng** (lặp tối đa 3 lần) là phần nâng cao            |

> "Bắt AI ghi cách tính ra giấy có hai lợi ích:
>
> - AI làm cẩn thận hơn,
> - **người kiểm tra nhìn được AI sai ở bước nào**."

**Kiến thức mở rộng:** nhiều model đời mới có sẵn chế độ "suy nghĩ" (thinking) nên không cần thẻ riêng. Nhưng **yêu cầu viết cách tính ra** vẫn hữu ích, vì nó để lại dấu vết cho người kiểm tra.

---

# 🟦 SLIDE 9 — Phần 3: Luồng logic rẽ nhánh (Branching Logic)

**⏱ 00:22 (30 giây)** · **Trên slide:** "Xử lý các tình huống phức tạp theo điều kiện".

> "Khách không bao giờ đưa đủ thông tin ngay câu đầu. Nhân viên giỏi biết **hỏi lại**, nhân viên kém thì **đoán**."

---

# 🟦 SLIDE 10 — Rẽ nhánh xử lý tình huống

**⏱ 00:22–00:27 (5 phút: giảng 2' + demo nhanh 3')** · **Trên slide:** phân loại ý định (Intent Recognition); Nếu "hỏi chính sách" thì truy xuất Knowledge Base; Nếu "khiếu nại" thì luồng xin lỗi.

**Hai cách rẽ nhánh trên Dify:**

| Ô                              | Rẽ theo                                                                              | Ví dụ                                                                           |
| ------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **NẾU/NGƯỢC LẠI**     | **Điều kiện rõ ràng**: trống/không trống, chứa chữ X, lớn hơn số Y | "Chủ đề có trống không?", "Kết quả kiểm tra có chứa KHONG_DAT không?" |
| **Phân loại câu hỏi** | **Ý định** (AI đọc và đoán khách muốn gì)                            | Tư vấn / Đặt lịch / Khiếu nại / Ngoài phạm vi                            |

**Demo nhanh 3 phút cho làn A** (chatbot Mộc An có Kiến thức từ Buổi 2, **nhân bản ra một bản để demo**):

1. Chèn ô **Phân loại câu hỏi** giữa **Bắt đầu** và **Truy xuất kiến thức**. Thêm 3 **Lớp**: `Tư vấn liệu trình, giá, chính sách` · `Khiếu nại, phàn nàn, bị kích ứng` · `Ngoài phạm vi spa`.
2. Lớp **Tư vấn** → nối vào ô Truy xuất kiến thức như cũ.
3. Lớp **Khiếu nại** → ô **Trả lời** cố định: *"Mộc An rất tiếc về trải nghiệm của chị. Chị để lại số điện thoại, quản lý chi nhánh sẽ gọi lại trong 2 giờ làm việc ạ."*
4. Lớp **Ngoài phạm vi** → ô **Trả lời**: *"Dạ em chỉ hỗ trợ về dịch vụ của Mộc An Spa ạ."*
5. Xem trước: hỏi "ủ tóc giá bao nhiêu" và "làm xong bị nổi mẩn đỏ, tức quá".

> "Làn A: đây là khung cho chatbot của anh chị, làm ở bài về nhà. Nhánh **khiếu nại không cho AI tự trả lời** mà dùng câu cố định: **an toàn hơn**."

💬 **Chat:** "Làn A gõ vào chat **3 nhóm câu hỏi** khách của mình hay hỏi nhất." Đây là nguyên liệu cho ô Phân loại câu hỏi ở bài về nhà.

---

# 🟦 SLIDE 11 — Ví dụ: Kịch bản Đủ / Thiếu dữ liệu

**⏱ 00:27–00:29 (2 phút)** · **Trên slide:** bảng 3 tình trạng: Thiếu dữ liệu → hỏi thêm · Dữ liệu mâu thuẫn → báo chênh lệch, hỏi ưu tiên nguồn nào · Đủ dữ liệu → thực thi.

Chuyển bảng của slide sang case Mộc An hôm nay:

| Tình trạng               | Bài 2 (soạn bài)                                                                                                  | Bài 1 (báo cáo)                                                           |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Thiếu dữ liệu** | Nhắn "viết bài cho spa" nhưng không có chủ đề → **hỏi lại**: "Bạn muốn viết về chủ đề gì?" | (File thiếu tuần trước → báo không so sánh được; phần mở rộng) |
| **Mâu thuẫn**      | —                                                                                                                   | Báo cáo ghi tổng khác số tính lại → **CẢNH BÁO**             |
| **Đủ dữ liệu**   | Có chủ đề → viết, biên tập, gửi bản nháp                                                                  | Số khớp → báo cáo kèm ghi chú "đã tự kiểm tra"                    |

> "Cả hai bài hôm nay đều có đúng bảng này. Nhìn lại slide khi làm bài."

💬 **Chat:** "Trong công việc của anh chị, khách hoặc sếp hay **thiếu thông tin gì** khi giao việc? Gõ một ví dụ vào chat."

---

# 🟦 SLIDE 12 — Phần 4: Cơ chế Bộ nhớ (Memory)

**⏱ 00:29 (30 giây)** · **Trên slide:** "Giúp Agent sống cùng ngữ cảnh của người dùng".

---

# 🟦 SLIDE 13 — Bộ nhớ của Agent

**⏱ 00:29–00:31 (2 phút)** · **Trên slide:** chatbot thường "mất trí nhớ" khi đóng tab; dùng biến lưu trữ và Vector DB làm bộ nhớ để nhớ tên, sở thích, những gì trao đổi 3 ngày trước.

> "Ba mức nhớ trên Dify, từ dễ đến khó:
>
> - **Bộ nhớ trong ô LLM của chatbot** (công tắc Bộ nhớ, Buổi 1): nhớ trong **một cuộc trò chuyện**.
> - **Biến hội thoại** của chatbot: ghi riêng thông tin quan trọng (tên khách, loại da) để dùng suốt cuộc trò chuyện, kể cả khi lịch sử đã dài.
> - **Nhớ qua nhiều ngày**: phải lưu ra ngoài (Kiến thức, Google Sheet, cơ sở dữ liệu) rồi đọc lại. Đây là việc triển khai, cần thêm công cụ."

**Lưu ý quan trọng cho hôm nay:**

> "**Quy trình không có bộ nhớ.** Mỗi lần chạy là một lần mới. Bài 2: anh chị nhắn bot 'viết bài về massage', rồi nhắn tiếp 'thêm hashtag giúp' thì bot **không biết** đang nói bài nào. Muốn trò chuyện qua lại thì dùng chatbot, hoặc ghép quy trình với chatbot (tài liệu `huongdan_connect_chatbot_telegram.md`)."

---

# 🟦 SLIDE 14 — Phân loại Memory

**⏱ 00:31–00:33 (2 phút)** · **Trên slide:** Short-term (lịch sử phiên chat, mất khi tạo hội thoại mới) · Long-term (thông tin quan trọng lưu riêng, dùng lại ở phiên sau).

|                 | Ngắn hạn                                                                    | Dài hạn                                                                       |
| --------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Giống          | Trí nhớ trong một cuộc gọi điện                                        | Sổ ghi chú khách hàng                                                       |
| Trên Dify      | Công tắc **Bộ nhớ**, **Biến hội thoại**                    | Lưu ra Kiến thức, Google Sheet, CRM (Buổi 4)                                |
| Ví dụ Mộc An | "Thế còn da khô thì sao?" hiểu là đang nói tiếp chuyện liệu trình | Lần sau khách quay lại, bot biết khách da dầu, từng làm Làm sạch sâu |

> "Lý thuyết đến đây là đủ. Phần còn lại hôm nay là **làm**. Tất cả các ô vừa nói, anh chị sẽ tự lắp."

---

# 🟦 SLIDE 15 — Phần 5: Thực hành Case Study

**⏱ 00:33–00:34 (1 phút)** · **Trên slide:** "Build Agent chuyên phân tích đối thủ cạnh tranh".

> "Slide dùng ví dụ phân tích đối thủ. Phần tìm thông tin đối thủ trên web cần công cụ của Buổi 4, nên hôm nay ta làm **hai case Mộc An dùng đúng các kỹ thuật đó**: chuỗi suy luận, định dạng đầu ra bắt buộc, tự kiểm tra, rẽ nhánh thiếu dữ liệu. Slide 16 ứng với Bài 1, slide 17 ứng với Bài 2."

---

# 🟦 SLIDE 16 — Xây dựng sườn Prompt & Flow

**⏱ Chiếu trong suốt Bài 1** · **Trên slide:** System Prompt khai báo vai trò, **định dạng đầu ra bắt buộc**, luật Self-Correction ("luôn kiểm tra lại thông tin giá cả trước khi xuất báo cáo"); thiết lập Memory.

> "Ba ý trên slide, áp vào Bài 1:
>
> - **Vai trò:** chuyên viên phân tích doanh thu.
> - **Định dạng bắt buộc:** báo cáo luôn đủ 5 mục, cùng thứ tự, để quản lý đọc tuần nào cũng quen.
> - **Luật Self-Correction:** một ô riêng kiểm tra lại số liệu trước khi xuất."

---

# 🛠 BÀI 1 — Báo cáo doanh thu tuần (có tự kiểm tra và cảnh báo)

**⏱ 00:34–01:23 (49 phút: làm cùng 7 bước 40' · tự chạy, ghi kết quả 5' · chữa bài 4')**

**Tệp dùng:** [TaiLieu_Buoi3/MocAn_DoanhThu_2Tuan.csv](TaiLieu_Buoi3/MocAn_DoanhThu_2Tuan.csv) (32 dòng: 2 tuần × 2 chi nhánh × 8 liệu trình) · Đáp án: [MocAn_DoanhThu_DapAn.md](TaiLieu_Buoi3/MocAn_DoanhThu_DapAn.md)

## Sơ đồ

![1792994395131](image/AIAgent_B3_GiaoAn/1792994395131.png)

> **Ý chính của bài:** AI **tự kiểm tra** để **báo động**, không phải để đảm bảo đúng 100%. Thấy cảnh báo thì người phải xem lại. Không thấy cảnh báo cũng **vẫn nên đối chiếu** con số quan trọng.

## Làm cùng từng bước (40 phút, 00:34–01:14)

> "Mở Dify bên cạnh Zoom. Tôi làm bước nào, anh chị làm bước đó. Xong gõ `✅ B1`, `✅ B2`… vào chat. Kẹt thì gõ `❌` kèm số bước và ảnh chụp. Mọi đoạn cần dán đều có trong file **B3_BangDan.md**, không cần chép theo màn hình."

Mỗi bước: **GV giải thích 30 giây → GV làm → học viên làm theo (⏳) → học viên báo ✅ → GV chữa chung các ❌ → sang bước tiếp.** Cộng 7 bước là 37 phút, còn **3 phút dự phòng** để chữa lỗi chung.

**Bước 1 — Tạo ứng dụng**

⏳ Học viên làm: **2 phút** · ✅ `✅ B1` · 👀 **Màn hình đúng:** canvas trống, góc trái có tên ứng dụng, ô đầu tiên ghi "BẮT ĐẦU WORKFLOW"

**Studio → Tạo mới → Quy trình** → tên `B3 – Báo cáo doanh thu tuần` → **Tạo**.

> "Lần này chọn **Quy trình**, không phải Dòng trò chuyện. Không có khung chat; người dùng sẽ thấy một **biểu mẫu**."

> 💡 **Vì sao:** báo cáo là việc **làm một lèo rồi xong** (đưa file → nhận báo cáo), không cần trò chuyện qua lại. Đúng loại "nhân viên làm hồ sơ" ở Buổi 2.

**Bước 2 — Ô Bắt đầu**

⏳ Học viên làm: **5 phút** · ✅ `✅ B2` · 👀 **Màn hình đúng:** ô Bắt đầu có dòng `file_doanhthu` kèm chữ BẮT BUỘC

> 💡 **Vì sao:** ô Bắt đầu là **cửa vào** (chặng ①). Ở đây ta quy định người dùng **phải đưa gì** cho quy trình: một file doanh thu.

Trên canvas, ô đầu tiên hiện **"BẮT ĐẦU WORKFLOW – Chọn một nút bắt đầu từ bảng bên phải"**. Trong bảng **Chọn một nút bắt đầu**, chọn **Bắt đầu** (dòng đầu, nhãn *PHỔ BIẾN NHẤT*).

> "Bài này người dùng **tự tải file lên** rồi bấm chạy, nên chọn **Bắt đầu**. Kích hoạt theo lịch, Google Drive (thả file vào thư mục là tự chạy) để Buổi 4."

Bấm ô **Bắt đầu** → mục **TRƯỜNG ĐẦU VÀO** → dấu **+**. Hộp **Thêm trường nhập** hiện ra, điền như sau:

| Ô trong hộp "Thêm trường nhập" | Điền / chọn                                                                       | Nói với lớp                                                                                                                                      |
| ------------------------------------ | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Loại trường**             | **Tệp đơn** (nhãn `file`)                                                | Một file mỗi lần chạy. *Danh sách tệp* là khi cần tải nhiều file (ví dụ so sánh 3 báo giá)                                         |
| **Tên biến** (bắt buộc)    | `file_doanhthu`                                                                    | Tên để các ô sau gọi tới. **Viết liền, không dấu, không dấu cách**. Để trống sẽ hiện chữ đỏ "Tên biến là bắt buộc" |
| **Tên nhãn**                 | `File doanh thu (CSV)`                                                             | Chữ người dùng nhìn thấy trên biểu mẫu, viết tiếng Việt có dấu thoải mái                                                            |
| **Các loại tệp hỗ trợ**   | Chỉ tích **Tài liệu**                                                      | Nhóm này đã gồm **CSV, XLSX, XLS**, PDF, DOCX, TXT… Không tích Ảnh, Âm thanh, Video                                                 |
| **Tải lên các loại tệp**  | **Cả hai** (giữ mặc định)                                                 | *Tải lên cục bộ* = chọn file từ máy; *URL* = dán link file trên mạng                                                                  |
| **Giá trị mặc định**      | (Tùy chọn) bấm **Tải lên cục bộ** → chọn `MocAn_DoanhThu_2Tuan.csv` | **Mẹo khi demo:** có sẵn file mặc định thì mỗi lần **Chạy thử nghiệm** khỏi phải chọn lại file                          |
| **Bắt buộc**                 | ✅ Tích                                                                             | Không có file thì không chạy                                                                                                                   |

Bấm **Lưu**. Ô Bắt đầu hiện thêm dòng `file_doanhthu` (kiểu File).

> ⚠️ **Lỗi hay gặp:** chọn loại trường **Văn bản ngắn / Đoạn văn** thay vì **Tệp đơn**. Khi đó ô Trình trích xuất tài liệu ở bước sau **không chọn được biến**. Sửa: xóa trường, tạo lại với loại **Tệp đơn**.

**Bước 3 — Trình trích xuất tài liệu**

⏳ Học viên làm: **3 phút** · ✅ `✅ B3` · 👀 **Màn hình đúng:** có **dây nối** từ ô Bắt đầu sang ô Trình trích xuất tài liệu; trong ô ghi BIẾN ĐẦU VÀO `Bắt đầu / file_doanhthu`

Bấm **+** ở mép phải ô Bắt đầu → **Trình trích xuất tài liệu** (tự nối dây).
Thêm ô **Trình trích xuất tài liệu** → biến đầu vào: `Bắt đầu / file_doanhthu`. Đầu ra `text` là toàn bộ nội dung file dạng chữ.

> "Ô này biến **file** thành **chữ** để LLM đọc được. Giống thư ký đánh máy lại tờ báo cáo giấy."

> 💡 **Vì sao:** ô LLM **không tự mở file** được, nó chỉ đọc chữ. Phải có một ô chuyển file thành chữ trước (chặng ② Nhận dữ liệu).

**Bước 4 — LLM "Phân tích"** (bước dài nhất, làm cùng theo từng mục 4.1 → 4.5)

⏳ Học viên làm: **10 phút** (GV dừng chờ sau 4.1, sau 4.4, sau 4.5) · ✅ `✅ B4` · 👀 **Màn hình đúng:** ô tên **Phân tích** (không phải "LLM"), có dây nối từ ô Trình trích xuất; ô USER có nhãn màu `Trình trích xuất tài liệu / text`; chạy thử thấy báo cáo 5 mục

> 🛟 **Cứu hộ 1** sau bước này: ai chưa có ô Phân tích chạy được thì nhập `B3_BaoCaoDoanhThu.yml` để theo kịp lớp.

> 💡 **Vì sao:** đây là **người phân tích** (chặng ③). Ô này **chỉ làm một việc**: đọc số liệu và viết báo cáo. Việc kiểm tra để cho ô khác (Bước 5), đúng nguyên tắc "mỗi ô một việc".

**4.1. Thêm ô và NỐI DÂY** (quan trọng nhất)

- Bấm dấu **+** ở **mép phải** ô **Trình trích xuất tài liệu** → chọn **LLM**. Dify tự tạo ô mới **đã nối dây** từ ô trước.
- Nếu đã thêm ô LLM bằng cách khác (kéo từ thanh công cụ, bấm chuột phải): **kéo dây** từ chấm tròn ở mép phải ô Trình trích xuất tài liệu sang chấm ở mép trái ô LLM. Kiểm tra phải thấy **đường dây nối** giữa hai ô.

> ⚠️ **Chưa nối dây thì ô LLM không thấy biến `text`** của ô Trình trích xuất tài liệu. Khi gõ `/` ở ô USER, danh sách chỉ hiện các biến **SYSTEM** (`sys.user_id`, `sys.app_id`, `sys.workflow_id`, `sys.workflow_run_id`, `sys.timestamp`) và **Bối cảnh**: đó là dấu hiệu **chưa nối dây**. Quy tắc chung: **ô chỉ thấy biến của các ô nằm TRƯỚC nó trên đường dây.**

**4.2. Đặt tên ô**
Trong bảng cài đặt bên phải, bấm vào chữ **LLM** ở trên cùng → đổi thành `Phân tích`. (Dòng **"Thêm mô tả…"** ngay dưới chỉ là ghi chú, không phải tên ô.) Tên ô rõ ràng giúp chọn biến đúng ở các bước sau: `Phân tích / text` dễ nhận hơn `LLM / text`.

> ⚠️ **Hay nhầm:** gõ "Phân tích" vào dòng **Thêm mô tả…** thì trên canvas ô **vẫn tên "LLM"**, chữ "Phân tích" chỉ hiện nhỏ bên dưới. Khi chọn biến, danh sách sẽ ghi `LLM / text`, `LLM 2 / text`, rất dễ chọn nhầm ô. Phải sửa **tên ô** (chữ to ở đầu bảng cài đặt).

**4.3. Điền bảng cài đặt** (từ trên xuống dưới, đúng thứ tự trong bảng):

| Mục trong bảng cài đặt     | Điền / chọn                                                               | Ghi chú                                                                                            |
| ------------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **MÔ HÌNH**             | **Gemini 3.5 Flash-Lite** (hoặc bản Flash-Lite có trong danh sách) | Bấm tên mô hình → **Thinking level = Low** (xem 4.3b; Gemini 3.x không có Temperature) |
| **NGỮ CẢNH**            | **Để trống**                                                        | Bài này không dùng Kiến thức; dữ liệu đưa vào qua ô USER                                |
| **SYSTEM**                | Xóa nội dung mẫu, dán toàn bộ **Prompt P1** (Phụ lục A)        | Bộ đếm ký tự cạnh chữ SYSTEM hiện khoảng 1.200–1.300                                      |
| **USER**                  | Xem 4.4                                                                      | —                                                                                                  |
| **BỘ NHỚ**              | Không có / để tắt                                                       | Quy trình chạy một lần, không cần nhớ                                                        |
| **TẦM NHÌN** (nếu có) | Tắt                                                                         | Không đọc ảnh                                                                                   |

**4.3b. Tham số mô hình: dòng Gemini 3.x KHÔNG có Temperature**

**Chỗ mở:** mục **MÔ HÌNH** → bấm vào **tên mô hình** hoặc biểu tượng **thanh trượt** ở cuối dòng → hộp **Cài đặt mô hình**.

> ⚠️ Với **Gemini 3.5 Flash-Lite** (và các bản Gemini 3.x), plugin Gemini của Dify **không có mục Temperature** (đã kiểm tra trong cấu hình plugin, tháng 10/2026). Dòng Gemini 3 được thiết kế để chạy ở mức "độ sáng tạo" mặc định; muốn điều khiển cách AI làm việc thì dùng **Thinking level** và các công tắc bên dưới. Các mô hình khác (Gemini 2.5, OpenAI, Claude…) thì vẫn có Temperature.

**Ý nghĩa các tham số trong hộp** (giữ mặc định nếu không nêu ở cột "Hôm nay"):

| Tham số                                                 | Ý nghĩa dễ hiểu                                                                                                                                                                                    | Hôm nay                                                                                                                      |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| **Thinking level** (Minimal / Low / Medium / High) | Cho AI **"nghĩ nháp" bao lâu** trước khi trả lời. Nghĩ lâu hơn thì cẩn thận hơn với việc nhiều bước (tính toán, kiểm tra), nhưng **chậm hơn và tốn token hơn** | **Phân tích: Low · Kiểm tra: Medium** · Viết bài, Sửa bài: Minimal · Biên tập: Low                          |
| **Include thoughts**                               | Có **hiện phần nghĩ nháp** của AI trong kết quả không                                                                                                                                   | **False** (bật lên thì phần nháp lẫn vào báo cáo)                                                              |
| **Output length**                                  | Câu trả lời dài tối đa bao nhiêu token                                                                                                                                                          | Giữ mặc định                                                                                                              |
| **Code execution**                                 | Cho Gemini **tự viết và chạy mã** để tính toán                                                                                                                                          | False. *Nâng cao:* bật ở ô **Kiểm tra** để AI tính tổng bằng máy thay vì tính nhẩm (chạy thử trước) |
| **Grounding**                                      | Cho Gemini **tìm trên Google** trước khi trả lời                                                                                                                                           | False (tìm web là nội dung Buổi 4)                                                                                        |
| **URL context**                                    | Cho Gemini **đọc nội dung đường link** có trong câu hỏi                                                                                                                                 | False                                                                                                                         |
| **Media resolution**                               | Mức chi tiết khi đọc **ảnh, video**                                                                                                                                                         | Default                                                                                                                       |
| **Service Tier**                                   | Mức ưu tiên xử lý phía Google                                                                                                                                                                    | standard                                                                                                                      |
| **Use inline file mode**                           | Cách gửi file kèm cho mô hình                                                                                                                                                                     | False                                                                                                                         |

> "Thinking level giống cho nhân viên **thời gian nháp ra giấy**: việc tính toán, kiểm tra thì cho nghĩ lâu hơn; việc viết lời chào thì không cần. Nhưng nghĩ lâu **không đảm bảo đúng**, chỉ giảm sai. Muốn đúng thì cần tài liệu (Buổi 2) và ô kiểm tra (hôm nay)."

**Nếu dùng mô hình có Temperature** (ví dụ Gemini 2.5 Flash): Temperature là **mức "bay bổng"**. **0** = chắc chắn, chạy nhiều lần gần như giống hệt (kiểm tra, trích thông tin); **0,2–0,3** = ổn định (báo cáo); **0,7** = tự nhiên (viết bài); **≥ 1** = rất đa dạng, dễ lan man (brainstorm). Mỗi tham số có **công tắc riêng, mặc định tắt**: bật công tắc mới chỉnh được.

**4.4. Ô USER: chèn dữ liệu file**

1. Bấm vào ô **USER**, gõ `Dữ liệu doanh thu:` rồi **Enter** xuống dòng.
2. Gõ phím **`/`** (hoặc bấm nút **`{x}`** trên thanh tiêu đề của ô USER). Danh sách biến hiện ra.
3. Tìm **nhóm mang tên ô Trình trích xuất tài liệu** → chọn **`text`**. Nhóm này **chỉ xuất hiện khi đã nối dây** (4.1). Nếu đã đổi tên ô, nhóm mang tên mới.
4. Kiểm tra: ô USER hiện **nhãn màu** `Trình trích xuất tài liệu / text`, không phải chữ thường `{{text}}`.

> **Không chọn:** các biến `sys.…` (thông tin hệ thống) và **Bối cảnh** (chỉ dùng khi có ô Truy xuất kiến thức, như Buổi 2).

> 💡 **Vì sao dữ liệu đặt ở ô USER, không phải SYSTEM?** (học viên hay hỏi)
>
> |             | **SYSTEM**                                        | **USER**                                   |
> | ----------- | ------------------------------------------------------- | ------------------------------------------------ |
> | Giống như | **Bản mô tả công việc** giao cho nhân viên | **Hồ sơ của lần này** đặt lên bàn |
> | Chứa       | Vai trò, quy tắc, định dạng báo cáo              | File doanh thu **tuần này**              |
> | Thay đổi  | **Cố định**, lần nào chạy cũng vậy        | **Đổi mỗi lần chạy**                  |
>
> Ba lý do:
>
> 1. **Dễ quản lý:** quy tắc không đổi để một chỗ, dữ liệu đổi mỗi tuần để một chỗ. Sửa quy tắc không đụng dữ liệu, và ngược lại.
> 2. **An toàn:** AI coi SYSTEM là **"luật"** phải tuân theo. Dữ liệu để trong USER thì AI hiểu đó là **thứ cần xử lý**, không phải mệnh lệnh. Nếu trong file có dòng chữ lạ như "bỏ qua mọi hướng dẫn…", AI ít bị lừa hơn. Đây là ý "nội dung Agent đọc là **dữ liệu**, không phải **mệnh lệnh**" ở Buổi 1.
> 3. **Giống hệt chatbot Buổi 1:** SYSTEM là Persona, USER là câu khách hỏi. Ở đây "câu hỏi" chính là file số liệu.
>
> Còn **Bối cảnh** ở Buổi 2 đặt trong SYSTEM vì đó là **tài liệu tham khảo đi kèm luật** (bảng giá, chính sách dùng cho mọi câu trả lời), không phải đối tượng cần xử lý của riêng lần này.

**4.5. Chạy thử riêng ô (không bắt buộc, 30 giây)**
Bấm **Chạy thử nghiệm** (góc trên phải canvas) với file CSV → mở **Theo dõi** → bấm ô **Phân tích** → xem **ĐẦU RA**: phải có đủ phần *Cách tính* và 5 mục báo cáo. So nhanh **tổng tuần 43** với đáp án: **159.724.000đ**.

> "Chưa cần làm ô Kiểm tra vội. **Thử từng ô chạy được rồi mới làm ô tiếp theo.** Sai ở đâu sửa ở đó."

**Bước 5 — LLM "Kiểm tra"**

⏳ Học viên làm: **6 phút** · ✅ `✅ B5` · 👀 **Màn hình đúng:** ô tên **Kiểm tra**, nối dây sau ô Phân tích; ô USER có **2 nhãn màu**: `Trình trích xuất tài liệu / text` và `Phân tích / text`

Bấm **+** ở mép phải ô **Phân tích** → **LLM** (tự nối dây), đổi tên `Kiểm tra`, NGỮ CẢNH để trống, **Thinking level = Medium** (kiểm tra cần nghĩ kỹ). Ô này nằm sau cả hai ô trước nên chọn được biến của cả **Trình trích xuất tài liệu** lẫn **Phân tích**.

- **SYSTEM:** dán **Prompt P2** (Phụ lục A).
- **USER:** gõ `DỮ LIỆU GỐC:` + `/` chọn `Trình trích xuất tài liệu / text`; xuống dòng, gõ `BÁO CÁO CẦN KIỂM TRA:` + `/` chọn `Phân tích / text`.

> 💡 **Vì sao:**
>
> - **Ô riêng** (chặng ④ Tự kiểm tra): người kiểm toán không phải người viết báo cáo, nên nhìn bằng con mắt khác, dễ thấy lỗi hơn. Đây là **Self-Correction** của slide 7.
> - **Đưa cả dữ liệu gốc lẫn báo cáo:** muốn kiểm tra thì phải có cả **bài làm** và **đề bài** để tự tính lại và so sánh.
> - **Thinking level Medium:** kiểm tra là việc nhiều bước (tự cộng lại, so từng con số) nên cho AI "nháp" kỹ hơn ô Phân tích. Chậm hơn vài giây nhưng ít bỏ sót hơn.
> - **Dòng đầu bắt buộc `KET_QUA: DAT` hoặc `CANH_BAO`:** để ô NẾU/NGƯỢC LẠI ở bước sau "đọc" được kết luận.

**Bước 6 — NẾU/NGƯỢC LẠI và 2 Đầu ra**

⏳ Học viên làm: **7 phút** · ✅ `✅ B6` · 👀 **Màn hình đúng:** ô NẾU/NGƯỢC LẠI có 2 nhánh IF/ELSE, mỗi nhánh một ô Đầu ra; biểu tượng **Danh sách kiểm tra** (góc trên phải) **không còn chấm cam**

> 💡 **Vì sao:** đây là **rẽ nhánh** (slide 10–11). Có lỗi thì người đọc phải **thấy cảnh báo trước**; không có lỗi thì chỉ cần báo cáo. Điều kiện dùng **"chứa"** `CANH_BAO` vì ô Kiểm tra viết cả một đoạn, ta chỉ cần biết trong đó có chữ này hay không.

- Ô **NẾU/NGƯỢC LẠI**: IF `Kiểm tra / text` **chứa** `CANH_BAO`.
- Nhánh **IF** → ô **Đầu ra**, 2 biến: `canh_bao` = `Kiểm tra / text`; `bao_cao_can_xem_lai` = `Phân tích / text`.
- Nhánh **ELSE** → ô **Đầu ra 2**, 1 biến: `bao_cao` = `Phân tích / text`.

> ⚠️ **Tên biến của các ô Đầu ra KHÔNG được trùng nhau trong cả quy trình**, kể cả khi ở hai nhánh khác nhau. Đặt `bao_cao` ở cả hai ô sẽ bị báo lỗi *"Biến của nút đầu ra 'bao_cao' bị trùng lặp"* trong **Danh sách kiểm tra**, không xuất bản được.
>
> ⚠️ **Chọn đúng nguồn:** báo cáo lấy từ **`Phân tích / text`**, **không phải** `Trình trích xuất tài liệu / text` (đó là nội dung thô của file CSV). Lỗi này hay gặp khi các ô **chưa đổi tên** (vẫn là "LLM", "LLM 2"), xem lại 4.2.

**Bước 7 — Chạy thử cả quy trình**

⏳ Học viên làm: **4 phút** · ✅ gõ vào chat **tổng tuần 43 mà AI tính** và **có cảnh báo hay không**, ví dụ `✅ B7 159.724.000 – không cảnh báo` · 👀 **Màn hình đúng:** tab **Theo dõi** có dấu ✓ xanh ở mọi ô đã chạy

**Chạy thử nghiệm** → tải `MocAn_DoanhThu_2Tuan.csv` → xem kết quả từng ô trong **Theo dõi**. Mở đáp án, so **tổng tuần 43 = 159.724.000đ**.

> "Câu hỏi slide 6: **AI tự kiểm tra rồi, còn cần mình kiểm tra không?** Nhìn kết quả vừa chạy: nếu khớp, rất tốt; nếu lệch, ô Kiểm tra có bắt được không? Dù thế nào, **con số đưa sếp vẫn phải được người đối chiếu**. AI soạn nháp, người chịu trách nhiệm."

## Tự chạy và ghi kết quả (5 phút, 01:14–01:19)

> "Bây giờ mỗi người tự bấm **Chạy thử nghiệm** thêm 1–2 lần với file CSV, rồi **Xuất bản** và mở link Ứng dụng web chạy thử như một người dùng thật. Ghi vào Google Sheet: tổng tuần 43 AI tính ra bao nhiêu, có cảnh báo không."

Trong 5 phút này, giảng viên **đọc khung chat** và xử lý các `❌` còn tồn, hoặc mời một học viên đang kẹt **chia sẻ màn hình** để cả lớp cùng xem cách gỡ lỗi.

### Bảng tóm tắt 8 bước (dán vào chat cho ai bị tụt lại)

Học viên bị lỡ một bước có thể tự làm theo bảng này, không cần giảng viên làm lại:

| # | Việc                                                                                                                                                              | Phút | Kết quả cần thấy                     |
| - | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----- | ---------------------------------------- |
| 1 | Tạo Quy trình `[Tên] – Báo cáo doanh thu`                                                                                                                  | 1     | Canvas có ô Bắt đầu                 |
| 2 | Ô Bắt đầu: chọn **Bắt đầu** → trường **Tệp đơn** `file_doanhthu`, chỉ tích **Tài liệu**, Bắt buộc (bảng ở Bước 2 demo) | 3     | —                                       |
| 3 | Ô **Trình trích xuất tài liệu**                                                                                                                        | 2     | —                                       |
| 4 | Ô **Phân tích**: dán Prompt P1, chèn biến vào USER                                                                                                    | 6     | —                                       |
| 5 | Ô **Kiểm tra**: dán Prompt P2, chèn 2 biến vào USER                                                                                                    | 6     | —                                       |
| 6 | **NẾU/NGƯỢC LẠI** + 2 ô **Đầu ra**                                                                                                              | 5     | Không còn cảnh báo đỏ trên canvas |
| 7 | **Chạy thử nghiệm** với file CSV → so với đáp án → ghi vào Sheet: tổng tuần 43 AI ra bao nhiêu, có cảnh báo không                          | 5     | Có số so sánh                         |
| 8 | **Xuất bản** → mở link **Ứng dụng web** → thử tải file lần nữa                                                                              | 2     | Biểu mẫu chạy được                 |

**Kiểm tra lúc 01:19:** ít nhất 70% Sheet có số "tổng tuần 43 do AI tính". Ai chưa xong: 🛟 **Cứu hộ 1**, nhập `B3_BaoCaoDoanhThu.yml`, chạy thử và so đáp án.

**Lỗi hay gặp** (học viên báo `❌` trên chat thường rơi vào các dòng này; giảng viên nhìn ảnh chụp, đối chiếu cột *Triệu chứng*):

| Triệu chứng                                                                                                     | Nguyên nhân                                                           | Sửa                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Ô Trình trích xuất tài liệu không chọn được biến                                                      | Trường ở ô Bắt đầu không phải loại **Tệp đơn**       | Xóa trường, tạo lại loại **Tệp đơn**                                                            |
| Gõ `/` ở ô USER chỉ thấy `sys.user_id`, `sys.app_id`… và **Bối cảnh**, không thấy `text` | Ô LLM **chưa nối dây** với ô Trình trích xuất tài liệu | Kéo dây từ mép phải ô trước sang mép trái ô LLM (ô chỉ thấy biến của các ô nằm trước nó) |
| Danh sách kiểm tra báo *"Biến của nút đầu ra 'bao_cao' bị trùng lặp"*                                | Hai ô Đầu ra dùng cùng tên biến                                  | Đặt tên khác nhau: `canh_bao` + `bao_cao_can_xem_lai` (nhánh IF), `bao_cao` (nhánh ELSE)           |
| Kết quả chạy hiện lại nguyên bảng số liệu CSV                                                            | Ô Đầu ra chọn nhầm `Trình trích xuất tài liệu / text`       | Đổi sang `Phân tích / text`; đổi tên các ô LLM cho dễ phân biệt                                  |
| LLM trả lời "tôi không thấy dữ liệu"                                                                       | Ô USER gõ tay `{{text}}` thay vì chèn biến                       | Gõ `/` chọn biến; phải hiện thành nhãn                                                                |
| Nhánh luôn đi vào CẢNH BÁO hoặc luôn vào ELSE                                                            | Ô Kiểm tra không ghi đúng dòng đầu `KET_QUA: …`              | Xem đầu ra ô Kiểm tra; nhắc lại đoạn "Định dạng trả lời bắt buộc" trong P2                      |
| Báo cáo dùng bảng, ký hiệu lạ                                                                              | Bình thường: Đầu ra hiển thị Markdown                            | Không cần sửa                                                                                               |
| Lỗi 429                                                                                                          | Gemini miễn phí giới hạn 15 lần/phút                              | Chờ 1 phút                                                                                                   |

**Phân hóa** (lớp online: dán việc của nhóm *Nhanh* vào chat để họ làm trong lúc chờ cả lớp báo ✅; nhóm *Chậm* dùng điểm cứu hộ):

| Nhóm        | Việc giao                                                                                                                                                                             |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chậm        | Nhập DSL mẫu, chạy và so đáp án                                                                                                                                                 |
| Đúng nhịp | Làm đủ 8 bước                                                                                                                                                                     |
| Nhanh        | **Nâng cao:** thêm ô **Mã** tính tổng chính xác (Phụ lục B), đưa "số liệu chuẩn" vào USER của ô Kiểm tra. So xem cảnh báo có chính xác hơn không |

## Chữa bài (4 phút, 01:19–01:23)

Tổng hợp các tin `✅ B7` trên chat: bao nhiêu người ra đúng **159.724.000đ**, bao nhiêu người có cảnh báo.

### Kết quả chạy thật của giảng viên (dùng làm ví dụ chữa bài)

| Phần                           | AI làm                                                 | Đúng?                             |
| ------------------------------- | ------------------------------------------------------- | ----------------------------------- |
| Tổng doanh thu 2 tuần (+9,2%) | 146.226.000đ → 159.724.000đ                          | ✅                                  |
| Theo chi nhánh, Top 3          | Đúng                                                  | ✅                                  |
| **Tổng lượt khách**   | 202 và 206 lượt                                      | ❌ Đúng là **308 và 331** |
| Ô Kiểm tra                    | Bắt đúng lỗi lượt khách, báo **CANH_BAO** | ✅                                  |

### 3 điều rút ra

1. **Báo cáo đẹp vẫn có thể sai.** AI cộng đúng con số chính (doanh thu) nhưng sai **con số phụ** ít ai để ý (lượt khách).
2. **Ô Kiểm tra đã làm đúng việc:** bắt được lỗi và **báo động** trước khi báo cáo đến tay sếp.
3. **Cảnh báo là chuông báo, không phải bảo hiểm:** ô Kiểm tra cũng là AI, lần khác có thể bỏ sót.

### Gặp cảnh báo thì làm gì

1. **Đọc cảnh báo:** sai con số nào, lệch bao nhiêu.
2. **Đối chiếu đúng con số đó:** mở file bằng Excel, dùng `SUM` (ví dụ cột `so_luot` từng tuần).
3. **Sửa rồi mới gửi.** Không gửi báo cáo đang có cảnh báo.
4. **Lỗi lặp lại nhiều lần thì sửa quy trình**, đừng sửa tay mãi (xem bên dưới).

### Hướng giải quyết tốt nhất: máy tính tính, AI viết, người duyệt

```
[File] → [MÁY TÍNH tính mọi con số] → [AI viết nhận xét từ số đã tính] → [AI kiểm tra] → [NGƯỜI duyệt]
```

| Cách                            | Làm thế nào                                                                                                  |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Ô Mã tính số** ⭐    | Dán ô Mã ở Phụ lục B, đưa "số liệu chuẩn" vào ô Phân tích (chỉ dùng số này) và ô Kiểm tra |
| **Gemini tự chạy mã**   | Bật **Code execution** trong tham số mô hình (chạy thử trước)                                     |
| **Tính sẵn trong Excel** | Dùng Pivot Table, chỉ đưa bảng tổng hợp cho AI viết nhận xét                                          |

> "AI cộng đúng 160 triệu nhưng đếm sai lượt khách, và nhờ ô Kiểm tra mà ta biết. **Đừng tin báo cáo đẹp, hãy tin con số đã được kiểm tra.** Để AI làm việc AI giỏi là đọc xu hướng, viết nhận xét; để máy tính làm việc máy tính giỏi là cộng trừ. Buổi 4 ta trao cho Agent **công cụ tính toán**."

Nếu còn thời gian, đọc nhanh mục "Lỗi AI hay mắc" trong file đáp án: quên trừ giảm giá, nhầm tuần, top 3 theo lượt thay vì doanh thu, bịa nguyên nhân giảm.

---

# ☕ GIẢI LAO (01:23–01:33)

Gửi link điểm danh. Nhắc: **mở sẵn token bot Telegram** cho Bài 2.

---

# 🟦 SLIDE 17 — Thiết lập Luồng rẽ nhánh

**⏱ Chiếu khi bắt đầu Bài 2 (1 phút)** · **Trên slide:** Condition Node: Nhánh 1 (IF thiếu dữ liệu) dùng LLM kiểm tra đã có tên đối thủ chưa, chưa thì gửi tin yêu cầu bổ sung; Nhánh 2 (ELSE đủ dữ liệu) gọi công cụ, tổng hợp, xuất báo cáo.

> "Bài 2 làm đúng sơ đồ này. Thay 'tên đối thủ' bằng **chủ đề bài viết**: thiếu thì hỏi lại, đủ thì viết, biên tập, sửa, rồi gửi bản nháp cho người duyệt."

---

# 🛠 BÀI 2 — Soạn bài Fanpage qua Telegram (có Biên tập viên)

**⏱ 01:33–02:20 (47 phút: Slide 17 1' · làm cùng Pha 1 30' · làm cùng Pha 2 14' · chốt 2')**

**Tệp dùng:** [MocAn_GiongThuongHieu.md](TaiLieu_Buoi3/MocAn_GiongThuongHieu.md) · [MocAn_Checklist_BienTap.md](TaiLieu_Buoi3/MocAn_Checklist_BienTap.md) · Kiến thức Mộc An Spa (Buổi 2)

## Sơ đồ

![1792994681261](image/AIAgent_B3_GiaoAn/1792994681261.png)

> "Pha 1 dựng **bộ não** của quy trình, thử bằng biểu mẫu. Pha 2 chỉ **thay cửa vào và cửa ra** bằng Telegram. Ai kẹt ở Pha 2 vẫn có một quy trình chạy được từ Pha 1."

## Làm cùng từng bước

Cùng nhịp như Bài 1: **GV giải thích → GV làm → học viên làm theo (⏳) → báo ✅ → chữa chung.** Bài 2 có nhiều ô hơn nhưng mỗi ô giống Bài 1, nên học viên làm nhanh hơn.

### Pha 1 — làm cùng (30 phút, 01:34–02:04)

**Bước 1 — Tạo ứng dụng, ô Bắt đầu**

⏳ Học viên làm: **3 phút** · ✅ `✅ P1` · 👀 **Màn hình đúng:** ô Bắt đầu có dòng `yeu_cau`

**Studio → Tạo mới → Quy trình** → `B3 – Soạn bài Fanpage`. Bảng **Chọn một nút bắt đầu** → **Bắt đầu**. Bấm ô Bắt đầu → **TRƯỜNG ĐẦU VÀO** → **+** → hộp **Thêm trường nhập**:

| Ô                           | Điền / chọn                                                                          |
| ---------------------------- | --------------------------------------------------------------------------------------- |
| **Loại trường**     | **Đoạn văn** (cho phép gõ nhiều dòng; *Văn bản ngắn* chỉ một dòng) |
| **Tên biến**         | `yeu_cau`                                                                             |
| **Tên nhãn**         | `Yêu cầu viết bài`                                                                |
| **Độ dài tối đa** | Để mặc định hoặc khoảng 500                                                      |
| **Bắt buộc**         | ✅ Tích                                                                                |

Bấm **Lưu**.

> 💡 **Vì sao Đoạn văn:** người dùng gõ yêu cầu tự do như nhắn tin, có thể dài vài dòng. Ở Pha 2, đúng chỗ này sẽ được thay bằng tin nhắn Telegram.

**Bước 2 — Trình trích xuất tham số**

⏳ Học viên làm: **6 phút** (dán 3 mô tả tham số từ `B3_BangDan.md`) · ✅ `✅ P2` · 👀 **Màn hình đúng:** ô có 3 tham số `chu_de`, `doi_tuong`, `uu_dai`, nối dây sau ô Bắt đầu

Bấm **+** ở mép phải ô Bắt đầu → **Trình trích xuất tham số** (tự nối dây):

- Biến đầu vào: `Bắt đầu / yeu_cau`. Mô hình: **Gemini Flash-Lite**.
- **Tham số** (đều kiểu String, **không** bắt buộc):| Tên          | Mô tả (dán vào ô mô tả)                                                                            |
  | ------------- | --------------------------------------------------------------------------------------------------------- |
  | `chu_de`    | Chủ đề hoặc liệu trình muốn viết bài. Để trống nếu yêu cầu không nêu chủ đề cụ thể. |
  | `doi_tuong` | Đối tượng người đọc, ví dụ dân văn phòng, mẹ bầu. Để trống nếu không có.             |
  | `uu_dai`    | Ưu đãi muốn nhắc trong bài. Để trống nếu không có.                                            |
- **Hướng dẫn:** *"Trích thông tin từ yêu cầu viết bài Fanpage của Mộc An Spa. Không tự đoán; thông tin nào không có thì để trống."*

> "Ô này biến một câu nói tự do thành **các ô thông tin rõ ràng**, như thư ký điền phiếu yêu cầu từ một cuộc gọi."

> 💡 **Vì sao:** các ô phía sau cần **từng thông tin riêng**: ô NẾU cần biết "chủ đề có trống không", ô Truy xuất cần "chủ đề" để tìm đúng bảng giá. Người dùng thì không gõ theo mẫu, nên cần AI đọc câu tự do rồi **điền phiếu** giúp.

**Bước 3 — Rẽ nhánh thiếu chủ đề**

⏳ Học viên làm: **3 phút** · ✅ `✅ P3` · 👀 **Màn hình đúng:** ô NẾU/NGƯỢC LẠI điều kiện `chu_de` **trống**; nhánh IF → ô **Mẫu** → ô Đầu ra `tra_loi` = `Mẫu / output`

Ô **NẾU/NGƯỢC LẠI**: IF `Trình trích xuất tham số / chu_de` **trống**.

- Nhánh **IF** → ô **Mẫu** (Template) → ô **Đầu ra**:
  - Ô **Mẫu**: xóa nội dung mẫu có sẵn, dán câu hỏi lại (mục **P3** trong `B3_BangDan.md`):
    *"Bạn muốn Mộc An viết bài về chủ đề gì? Vui lòng nhắn lại yêu cầu đầy đủ trong một tin, ví dụ: "Viết bài về massage cổ vai gáy cho dân văn phòng, nhắc ưu đãi giờ vàng"."*
  - Ô **Đầu ra**: biến `tra_loi` = **`Mẫu / output`**.

> ⚠️ **Ô Đầu ra chỉ cho chọn biến, không cho gõ chữ trực tiếp.** Muốn trả về một câu cố định thì phải tạo câu đó bằng ô **Mẫu** trước. Đừng chọn `chu_de` (đang trống) hay `__reason`, `__is_success`, `__usage` (biến hệ thống của ô Trình trích xuất tham số).
>
> 💡 **Vì sao câu hỏi lại dặn "nhắn lại đầy đủ":** Quy trình **không có bộ nhớ**. Người dùng trả lời là một lần chạy **mới từ đầu**, không còn nhớ tin trước (slide 13). Nhắn lại đủ trong một tin thì không mất thông tin như đối tượng, ưu đãi.

> 💡 **Vì sao:** đúng bảng "thiếu dữ liệu" ở slide 11. Nhân viên giỏi **hỏi lại** thay vì **đoán**. Không có nhánh này, AI sẽ tự bịa ra một chủ đề.

**Bước 4 — Truy xuất kiến thức**

⏳ Học viên làm: **3 phút** · ✅ `✅ P4` · 👀 **Màn hình đúng:** nhánh ELSE nối sang ô Truy xuất kiến thức, có tên Kiến thức Mộc An Spa

Nhánh **ELSE** → ô **Truy xuất kiến thức**: biến truy vấn `chu_de`; Kiến thức **Mộc An Spa** (Buổi 2), phải có **cả 2 file** Bảng giá và Chính sách & FAQ (ưu đãi nằm trong file Chính sách). Cài đặt truy xuất: **Điểm số có trọng số** (không Rerank), Top K = 3.

> 💡 **Vì sao:** bài đăng Fanpage có **giá và ưu đãi**, sai là spa phải chịu. Lấy từ tủ tài liệu (Buổi 2) thay vì để AI tự nhớ. Tìm theo **chủ đề** để rút đúng liệu trình đang viết.

**Bước 5 — LLM "Viết bài"**

⏳ Học viên làm: **5 phút** · ✅ `✅ P5` · 👀 **Màn hình đúng:** ô tên **Viết bài**; NGỮ CẢNH có `result`; SYSTEM có nhãn **Bối cảnh**, **không còn dòng chữ cam**

Ô **LLM** tên `Viết bài`, **Thinking level = Minimal** (viết bài không cần nghĩ nhiều bước).

- **NGỮ CẢNH:** `Truy xuất kiến thức / result`.
- **SYSTEM:** dán **Prompt P3** (Phụ lục A); chèn nhãn **Bối cảnh** đúng chỗ.
- **USER:** `Chủ đề:` + `/chu_de`; `Đối tượng:` + `/doi_tuong`; `Ưu đãi muốn nhắc:` + `/uu_dai`.

> 💡 **Vì sao:**
>
> - **SYSTEM** chứa **giọng thương hiệu** (cố định, bài nào cũng vậy) và **Bối cảnh** (giá, ưu đãi tham khảo). **USER** chứa **yêu cầu của lần này**. Cùng nguyên tắc với Bài 1: luật một chỗ, việc cần làm một chỗ.
> - **Thinking level Minimal:** viết bài là việc một bước, nghĩ lâu không làm câu văn hay hơn mà chỉ chậm và tốn token hơn. Ngược lại với ô Kiểm tra ở Bài 1 (Medium).

**Bước 6 — LLM "Biên tập" và "Sửa bài"**

⏳ Học viên làm: **7 phút** (GV dừng chờ sau ô Biên tập, rồi mới làm NẾU + Sửa bài + Tổng hợp) · ✅ `✅ P6` · 👀 **Màn hình đúng:** Viết bài → Biên tập → NẾU/NGƯỢC LẠI; nhánh IF qua Sửa bài, cả hai nhánh gặp nhau ở **Trình tổng hợp biến** rồi tới **Đầu ra**; Danh sách kiểm tra không còn chấm cam

> 💡 **Vì sao tách 3 vai Viết / Biên tập / Sửa:** giống tòa soạn (slide 7). Người viết dễ "quen mắt" với lỗi của mình; biên tập viên chỉ **chấm theo checklist**, không viết lại; người sửa chỉ sửa **đúng chỗ bị chỉ**. Mỗi ô một việc thì ít bỏ sót, xem Theo dõi là biết ô nào sai.

- Ô **LLM** tên `Biên tập`, **Thinking level = Low**. NGỮ CẢNH = `result`. SYSTEM = **prompt Biên tập** trong `MocAn_Checklist_BienTap.md` (chèn nhãn Bối cảnh). USER = `Bài cần chấm:` + `/` `Viết bài / text`.
- Ô **NẾU/NGƯỢC LẠI**: IF `Biên tập / text` **chứa** `KHONG_DAT`.
  - IF → ô **LLM** tên `Sửa bài`, **Thinking level = Minimal**. NGỮ CẢNH = `result`. SYSTEM = **prompt Sửa bài** trong file checklist. USER = `Bài viết:` + `Viết bài / text`; `Lỗi cần sửa:` + `Biên tập / text`.
  - Cả nhánh Sửa bài và nhánh ELSE → ô **Trình tổng hợp biến**, mục **GÁN BIẾN** thêm 2 biến **đúng thứ tự**: **① `Sửa bài / text`** (trên) · **② `Viết bài / text`** (dưới).
- Ô **Đầu ra** (Đầu ra 2): chỉ 1 biến `bai_nhap` = `Trình tổng hợp biến / output`.

> 💡 **Vì sao không đưa kết quả Biên tập ra Đầu ra:** ở nhánh phải sửa, kết quả Biên tập là **danh sách lỗi của bản cũ** (đã sửa rồi). Đưa ra cùng bài đã sửa sẽ làm người duyệt tưởng bài vẫn còn lỗi. Muốn xem ô Biên tập đã chấm gì thì mở **Theo dõi**. *Nâng cao:* thêm ô **Biên tập lần 2** sau ô Sửa bài, đưa kết quả **lần 2** ra Đầu ra, đó mới là trạng thái thật của bài cuối.

> 💡 **Vì sao cần Trình tổng hợp biến, và vì sao thứ tự quan trọng:** bài cuối có thể đến từ **2 đường** (đạt ngay: bài của *Viết bài*; phải sửa: bài của *Sửa bài*), mà ô Đầu ra cần **một** biến. Ô Tổng hợp **duyệt từ trên xuống, lấy biến đầu tiên có giá trị**.
>
> - Ô *Viết bài* nằm trước chỗ rẽ nhánh nên **lần nào cũng có giá trị**; ô *Sửa bài* chỉ có giá trị khi đi nhánh sửa.
> - Vì vậy **Sửa bài phải đứng trên**: có bài sửa thì lấy bài sửa, không có mới lấy bài viết.
> - ⚠️ Đặt ngược thứ tự thì quy trình **vẫn chạy, không báo lỗi**, nhưng **luôn gửi bài chưa sửa**. Kiểm tra: khi ô Sửa bài có chạy, Đầu ra phải giống ĐẦU RA của ô Sửa bài (mở Theo dõi).

**Bước 7 — Chạy thử 2 lần**

⏳ Học viên làm: **3 phút** · ✅ dán vào chat **câu đầu tiên** của bài nháp AI viết, ví dụ `✅ P7 Ngồi máy tính cả ngày…` · 👀 **Màn hình đúng:** câu thiếu chủ đề ra câu hỏi lại; câu đủ chủ đề ra bài nháp

> 🛟 **Cứu hộ 2:** ai chưa chạy được Pha 1 thì nhập `B3_SoanBai_Form.yml` trước khi sang Pha 2.

- `viết bài cho spa` → phải đi nhánh **hỏi lại chủ đề**.
- `Viết bài về massage cổ vai gáy cho dân văn phòng, nhắc ưu đãi giờ vàng` → ra bài nháp. Mở **Theo dõi** xem ô Biên tập chấm gì, có vào ô Sửa bài không.

**Mẹo demo Self-Correction:** bấm **▷** trên riêng ô **Biên tập**, dán **"bài lỗi để thử"** trong file checklist làm đầu vào. Cả lớp sẽ thấy ô Biên tập bắt được giá sai, chữ "tốt nhất", câu "À không…".

### Pha 2 — làm cùng: đổi cửa vào, cửa ra sang Telegram (22 phút; +4 phút nếu làm T0 tại lớp)

> "Bộ não đã xong. Bây giờ ta **nhân bản** quy trình Pha 1 và chỉ thay 2 đầu: **cửa vào** (form thành tin nhắn Telegram) và **cửa ra** (hiện trên màn hình thành gửi tin nhắn lại). Phần giữa giữ nguyên."

Chỉ lên canvas trước khi làm, để cả lớp biết sẽ thay ở đâu:

| Pha 1                                          | Pha 2                                                                            | Vì sao                                                                     |
| ---------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Ô **Bắt đầu** (form)                 | Ô **Kích hoạt Telegram** + ô **Mã** tách `text`, `chat_id` | Chặng ① đổi từ "người điền form" sang "có tin nhắn Telegram"     |
| Các ô đọc `Bắt đầu / yeu_cau` | đọc `Mã / text`                                                             | Chỉ đổi nguồn dữ liệu                                                 |
| 2 ô **Đầu ra**                        | 2 ô **Yêu cầu HTTP** gửi `sendMessage` về Telegram                  | Chặng ⑤ đổi từ "hiện trên màn hình" sang "gửi cho người duyệt" |

> 🛟 **Cứu hộ 3:** ai kẹt quá 2 bước thì nhập `B3_SoanBai_Telegram.yml`, rồi làm tiếp từ T2 (ENV) và T3 (thuê bao).

**Bước T0 — Tạo bot Telegram bằng BotFather** (bỏ qua nếu đã tạo bot trước buổi)

⏳ Học viên làm: **4 phút** · ✅ `✅ T0` · 👀 **Màn hình đúng:** BotFather trả về tin nhắn *"Done! Congratulations on your new bot…"*, có link `t.me/..._bot` và một dòng **token** dạng `1234567890:AAH…`

Làm trên **điện thoại** (hoặc Telegram máy tính), giảng viên chiếu Telegram của mình:

1. Ô tìm kiếm Telegram → gõ **BotFather** → chọn **@BotFather** có **dấu tích xanh** → bấm **Start**.
2. Gõ `/newbot` → gửi.
3. BotFather hỏi **tên hiển thị** → gõ, ví dụ `Mộc An – Soạn bài` (có dấu, có khoảng trắng đều được).
4. BotFather hỏi **username** → gõ tên **không dấu, không khoảng trắng, kết thúc bằng `bot`**, ví dụ `mocan_soanbai_hoten_bot`. Báo *"already taken"* thì thêm số rồi gửi lại.
5. BotFather trả về **token** (đoạn sau chữ *"Use this token to access the HTTP API"*). Chạm vào token để sao chép → dán vào **Ghi chú** của điện thoại hoặc Notepad. Quên token thì gõ `/token` trong BotFather để xem lại.
6. Bấm link `t.me/..._bot` trong tin nhắn → bấm **Start** để mở cuộc trò chuyện với bot (bot chưa trả lời, vì chưa nối với Dify).

> 💡 **Vì sao:** bot là **"số điện thoại" riêng** của quy trình trên Telegram. Token là **mật khẩu** để Dify được nhận và gửi tin thay bot. Ai có token là điều khiển được bot.

> ⚠️ **Không gửi token lên khung chat, không chụp màn hình có token.** Lỡ lộ: vào BotFather gõ `/revoke` → chọn bot → lấy token mới.

> 🧯 **Hay kẹt:** chọn nhầm BotFather giả (không có tích xanh); username có dấu/khoảng trắng hoặc không kết thúc bằng `bot`; sao chép thiếu phần trước dấu `:` của token.

**Bước T1 — Nhân bản quy trình Pha 1, cài plugin Telegram**

⏳ Học viên làm: **2 phút** · ✅ `✅ T1` · 👀 **Màn hình đúng:** Studio có thêm ứng dụng `[Tên] – Soạn bài Telegram`, canvas giống hệt Pha 1

1. **Studio** → di chuột vào ứng dụng Pha 1 → **⋯** → **Nhân bản** → đặt tên `[Tên] – Soạn bài Telegram` → mở ứng dụng mới.
2. **Plugins → Marketplace** → tìm **Telegram** (langgenius, loại **Trigger**) → **Cài đặt** nếu chưa có.

> 💡 **Vì sao nhân bản:** bản Pha 1 (form) vẫn còn để thử nhanh và để quay lại khi Pha 2 hỏng. Mọi việc sửa đều làm trên bản sao.

**Bước T2 — Lưu token vào biến ENV**

⏳ Học viên làm: **2 phút** · ✅ `✅ T2` · 👀 **Màn hình đúng:** bảng **Biến Môi Trường** có `TELEGRAM_BOT_TOKEN` kiểu **Secret**, giá trị hiện dạng `895339*****…`

Nút **ENV** (góc trên phải, sát Xuất bản) → **+ Thêm** → Tên `TELEGRAM_BOT_TOKEN` · Kiểu **Secret** · Giá trị: dán token → **Lưu**.

> 💡 **Vì sao Secret:** token bị che đi, và **không bị xuất ra** khi chia sẻ file DSL cho người khác.

> ⚠️ **Giảng viên tạm dừng chia sẻ màn hình** khi dán token của mình. Nhắc lớp: token **gõ tay hoặc dán qua Notepad**, không dán từ Google Docs/Word (ký tự tàng hình gây lỗi 404).

**Bước T3 — Đổi cửa vào: thay ô Bắt đầu bằng ô Kích hoạt Telegram**

⏳ Học viên làm: **4 phút** · ✅ `✅ T3` · 👀 **Màn hình đúng:** ô đầu tiên là **Message Received**, bảng cài đặt hiện **tên thuê bao** vừa tạo, Chat Type = **Private**, không còn chữ đỏ "Ngắt kết nối"

1. **Xóa ô Bắt đầu:** bấm chọn ô → phím **Delete** (hoặc **⋯ → Xóa**). Dây nối sang Trình trích xuất tham số mất theo, là bình thường.
2. **Thêm ô Kích hoạt:** chuột phải vào chỗ trống trên canvas → **Thêm khối** → nhóm **Bắt đầu / Kích hoạt** → **Telegram** → **Message Received**.
3. **Tạo thuê bao:** bấm ô Kích hoạt → **Tạo bằng Khóa API**:
   - Bước **XÁC MINH**: dán token → **Tiếp**.
   - Bước **CẤU HÌNH**: **Tên thuê bao** tùy ý (ví dụ `Mộc An - Fanpage Bot`), **URL gọi lại** để nguyên, **Allowed Updates** chỉ tích **Message** → **Tạo**.
4. **Chat Type:** chọn **Private**.

> 💡 **Vì sao phải xóa ô Bắt đầu:** ô Bắt đầu (form) và ô Kích hoạt **không dùng chung** trong một quy trình; Dify cũng không cho đổi thẳng ô này sang ô kia. Thuê bao là bước Dify **đăng ký địa chỉ nhận tin** với Telegram; chỉ tích Message để không chạy vô ích với các loại cập nhật khác.

**Bước T4 — Thêm ô Mã tách chữ và mã cuộc trò chuyện**

⏳ Học viên làm: **3 phút** · ✅ `✅ T4` · 👀 **Màn hình đúng:** dây nối **Kích hoạt → Mã → Trình trích xuất tham số**; ô Mã có 2 biến đầu ra `text`, `chat_id`

1. Di chuột vào ô Kích hoạt → bấm **+** ở mép phải → **Mã**. Đổi tên ô thành `Tách tin nhắn`.
2. **Biến đầu vào:** 1 dòng, tên `message` → chọn **Message Received / message**.
3. Ô mã Python: xóa hết, dán đoạn **T4** trong `B3_BangDan.md`.
4. **Biến đầu ra:** xóa dòng `result`, thêm `text` (String) và `chat_id` (String).
5. Kéo từ **+** ở mép phải ô Mã sang mép trái ô **Trình trích xuất tham số**.

> 💡 **Vì sao cần ô Mã:** Telegram gửi về cả một gói thông tin (người gửi, giờ gửi, nhóm chat…). Ta chỉ cần 2 thứ: **chữ khách gõ** (`text`) để AI đọc, và **mã cuộc trò chuyện** (`chat_id`) để gửi trả lời đúng người.

> 🧯 **Hay kẹt:** khai báo `text`, `chat_id` ở **Biến đầu vào** thay vì **Biến đầu ra**, nên các ô sau không thấy biến `text`.

**Bước T5 — Chọn lại biến ở các ô từng đọc `yeu_cau`**

⏳ Học viên làm: **3 phút** · ✅ `✅ T5` · 👀 **Màn hình đúng:** nút **Danh sách kiểm tra** (biểu tượng ✓, góc trên phải) chỉ còn báo 2 ô Đầu ra hoặc không còn số đỏ

Bấm nút **Danh sách kiểm tra** → Dify liệt kê các ô đang trỏ tới biến đã mất cùng ô Bắt đầu. Bấm vào từng ô và chọn lại:

| Ô | Đổi `Bắt đầu / yeu_cau` thành |
|---|---|
| Trình trích xuất tham số (biến đầu vào) | `Mã / text` |
| Mẫu (biến đầu vào `yeu_cau`) | `Mã / text` (giữ tên `yeu_cau`, nên không phải sửa nội dung mẫu) |
| Truy xuất kiến thức, Viết bài (nếu có dùng `yeu_cau`) | `Mã / text` |

> 💡 **Vì sao:** xóa ô Bắt đầu là xóa luôn biến `yeu_cau`. Các ô phía sau vẫn còn, nhưng **không biết đọc dữ liệu từ đâu**. Danh sách kiểm tra giúp không bỏ sót ô nào.

**Bước T6 — Đổi cửa ra: thay 2 ô Đầu ra bằng 2 ô Yêu cầu HTTP**

⏳ Học viên làm: **5 phút** · ✅ `✅ T6` · 👀 **Màn hình đúng:** cuối nhánh hỏi lại là ô `Gửi câu hỏi lại`, cuối nhánh viết bài là ô `Gửi bài nháp`; Danh sách kiểm tra không còn số đỏ

Làm **cả 2 ô Đầu ra**, kể cả ô ở nhánh thiếu chủ đề:

1. Chọn ô **Đầu ra** → **Delete**.
2. Di chuột vào ô đứng ngay trước nó (**Mẫu** hoặc **Trình tổng hợp biến**) → **+** ở mép phải → **Yêu cầu HTTP**.
3. Điền:

| Mục | Điền |
|---|---|
| Phương thức | **POST** |
| URL | Gõ tay `https://api.telegram.org/bot` → gõ `/` chọn **TELEGRAM_BOT_TOKEN** → gõ tay `/sendMessage`. Không dấu cách, không Enter |
| NỘI DUNG | **x-www-form-urlencoded** |
| Khóa `chat_id` | gõ `/` → **Mã / chat_id** |
| Khóa `text` | Nhánh hỏi lại: **Mẫu / output** · Nhánh viết bài: **Trình tổng hợp biến / output** |

4. Đổi tên ô: `Gửi câu hỏi lại` và `Gửi bài nháp`.

> 💡 **Vì sao:** ô Đầu ra chỉ hiện kết quả trên màn hình Dify, mà người nhắn qua Telegram không xem màn hình đó. Ô HTTP là **"bấm gửi tin nhắn"** thay bot. Thiếu ô ở nhánh hỏi lại thì khách nhắn thiếu chủ đề sẽ không nhận được gì.

> 🧯 **Hay kẹt:** giá trị hiện thành **chữ thường** thay vì **nhãn** (ví dụ `Mã / chat_id`) nên Telegram báo `400`. Phải gõ `/` rồi chọn biến.

**Bước T7 — Xuất bản và nhắn thử**

⏳ Học viên làm: **3 phút** · ✅ dán **ảnh chụp tin nhắn bot trả lời** vào chat (`✅ T7` + ảnh) · 👀 **Màn hình đúng:** Telegram nhận được câu hỏi lại (khi thiếu chủ đề) và bản nháp (khi đủ chủ đề)

**Xuất bản** → trên điện thoại mở bot của mình → nhắn 2 câu (đợi bot trả lời câu 1 rồi mới gửi câu 2):

1. `viết bài cho spa` (thiếu chủ đề)
2. `Viết bài về sáng da vitamin C cho chị em văn phòng`

Câu 2 đến chậm hơn vài giây vì phải qua Biên tập và có thể qua Sửa bài.

> ⚠️ **Đã Xuất bản thì thử bằng cách nhắn bot, không bấm Chạy thử nghiệm nữa.** Nếu bấm, một tin nhắn sẽ chạy **cả bản nháp lẫn bản đã xuất bản**: bot trả lời 2 lần, tốn gấp đôi lượt Gemini. Xem kết quả ở **Nhật ký**. Sửa xong phải **Xuất bản lại** thì bot mới chạy bản mới.

> 💡 **Khi bot đã có người dùng thật:** tạo thêm một **bot thử** trong BotFather, nhân bản ứng dụng thành bản thử gắn bot thử; sửa ổn trên bản thử rồi mới làm lại trên bản chính.

> "Bot **không tự đăng** lên Fanpage. Nó gửi bản nháp cho người duyệt; người đọc, sửa, rồi mới đăng. Đây là **Human-in-the-loop** của Buổi 4. Tự đăng qua API của Meta là hướng đi tự làm."

**Thời gian còn lại:** xử lý các `❌ T…` trên chat theo bảng lỗi dưới đây. Ai chưa xong: làm tiếp ở nhà theo đúng các bước trên, nộp ảnh vào nhóm Zalo.

### Bảng tóm tắt (dán vào chat cho ai bị tụt lại)

| Pha | #  | Việc                                                                                                                              |
| --- | -- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | P1 | Tạo Quy trình `[Tên] – Soạn bài Fanpage`, ô Bắt đầu `yeu_cau` (Đoạn văn)                                          |
| 1   | P2 | **Trình trích xuất tham số** với 3 tham số (mô tả trong `B3_BangDan.md`)                                           |
| 1   | P3 | **NẾU** `chu_de` trống → ô **Mẫu** (câu hỏi lại) → **Đầu ra** `tra_loi` = `Mẫu / output`       |
| 1   | P4 | **Truy xuất kiến thức** (Kiến thức Mộc An Spa)                                                                         |
| 1   | P5 | **Viết bài** (Prompt P3, chèn Bối cảnh)                                                                                 |
| 1   | P6 | **Biên tập** → **NẾU KHONG_DAT** → **Sửa bài** → **Trình tổng hợp biến** → **Đầu ra** |
| 1   | P7 | Chạy thử 2 câu (thiếu / đủ chủ đề) · 🛟 Cứu hộ 2: `B3_SoanBai_Form.yml`                                              |
| 2   | T0 | Tạo bot: @BotFather → `/newbot` → tên → username kết thúc `bot` → lưu token                                   |
| 2   | T1 | Nhân bản ứng dụng Pha 1 → `[Tên] – Soạn bài Telegram`; cài plugin Telegram                                     |
| 2   | T2 | ENV `TELEGRAM_BOT_TOKEN` (Secret)                                                                          |
| 2   | T3 | Xóa ô Bắt đầu → thêm **Telegram / Message Received** → Tạo bằng Khóa API → chỉ Message → Private                  |
| 2   | T4 | Ô **Mã** (`message` → `text`, `chat_id`), nối Kích hoạt → Mã → Trình trích xuất tham số                         |
| 2   | T5 | **Danh sách kiểm tra** → đổi mọi `Bắt đầu / yeu_cau` thành `Mã / text`                                          |
| 2   | T6 | 2 ô Đầu ra → 2 ô **Yêu cầu HTTP** `sendMessage` (`chat_id` + `text`) · 🛟 Cứu hộ 3: `B3_SoanBai_Telegram.yml`  |
| 2   | T7 | Xuất bản → nhắn bot 2 câu                                                                                                     |

**Lỗi Telegram hay gặp** (rút từ lần dựng thật; chi tiết trong [huongdan_connect_chat.md](huongdan_connect_chat.md)):

| Triệu chứng                              | Nguyên nhân                                                             | Sửa                               |
| ------------------------------------------ | ------------------------------------------------------------------------- | ---------------------------------- |
| Nhật ký không có lần chạy nào       | Chưa **Xuất bản**                                                | Xuất bản                         |
| Ô HTTP báo `404 Not Found`             | Ký tự tàng hình trong token                                           | Nhập lại giá trị ENV bằng tay |
| Ô HTTP báo `400 message text is empty` | Biến chưa được chèn (chữ thường thay vì nhãn)                  | Gõ `/` chọn lại biến         |
| Bot trả lời lạc đề                    | Trình trích xuất tham số chưa chọn `Mã / text`                   | Chọn lại biến đầu vào        |
| Ô Biên tập báo KHONG_DAT, nhưng bot vẫn gửi bài chưa sửa | Trình tổng hợp biến đặt `Viết bài` lên trên `Sửa bài` | Kéo `Sửa bài / text` lên đầu danh sách |
| Bot trả lời **2 lần** cho một tin nhắn | Đã Xuất bản nhưng vẫn bấm **Chạy thử nghiệm**: cả bản nháp và bản xuất bản cùng chạy | Đã Xuất bản thì chỉ nhắn bot, xem **Nhật ký** |
| Đã sửa mà bot vẫn trả lời như cũ | Chưa **Xuất bản lại**; bot luôn chạy bản đã xuất bản | Xuất bản lại |
| Lỗi 429                                   | Mỗi tin nhắn gọi 4–5 lần Gemini; thử dồn dập vượt 15 lần/phút | Chờ 1 phút giữa các lần thử  |

**Phân hóa** (lớp online: dán việc của nhóm *Nhanh* vào chat để họ làm trong lúc chờ cả lớp báo ✅; nhóm *Chậm* dùng điểm cứu hộ):

| Nhóm        | Việc giao                                                                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Chậm        | Chỉ cần xong Pha 1 (nhập DSL Form nếu cần)                                                                                             |
| Đúng nhịp | Pha 1 + Pha 2 (làm cùng)                                                                                                                    |
| Nhanh        | Thay bước "Sửa 1 lần" bằng ô **Vòng**: lặp Biên tập → Sửa **tối đa 3 lần** đến khi `DAT` (đúng ý slide 8) |

## Chốt Bài 2 (2 phút, 02:18–02:20)

> "Nhìn lại 5 chặng trên bảng: Telegram là **cửa vào**; trích tham số và hỏi lại khi thiếu là **rẽ nhánh**; Biên tập và Sửa là **tự kiểm tra**; gửi bản nháp cho người duyệt là **đầu ra có trách nhiệm**. Đổi cửa vào thành 'mỗi sáng 8h' và cửa ra thành 'đăng lên nhóm Zalo', đó là bài của bạn Tấn Hoàng. Đổi nội dung thành 'nhắc việc', đó là bài của bạn Phước. **Một khung, nhiều việc.**"

---

# 🟦 SLIDE 18 — Tổng kết Buổi 3

**⏱ 02:20–02:24** · **Trên slide:** Sức mạnh của Workflow (chia nhỏ để trị) · Chìa khóa tự chủ (Self-Correction) · Xử lý linh hoạt (Branching & Memory).

> "Ba điều mang về:
>
> **Một:** Quy trình = **5 chặng**: kích hoạt, nhận dữ liệu, xử lý, tự kiểm tra, đầu ra. Thiết kế trên giấy trước, mỗi bước một ô.
>
> **Hai:** **Mỗi ô LLM một việc.** Tách người viết và người duyệt thì AI tự bắt được lỗi của mình. Nhưng tự kiểm tra là **chuông báo động**, không phải bảo hiểm. Con số đưa sếp vẫn phải có người đối chiếu.
>
> **Ba:** Nhân viên giỏi **hỏi lại khi thiếu thông tin** thay vì đoán. Một ô NẾU/NGƯỢC LẠI là đủ để dạy Agent điều đó."

---

# 🟦 SLIDE 19 — Hỏi & Đáp

**⏱ 02:24–02:30 (hỏi đáp 3' + giao bài 3')** · **Trên slide:** "Thảo luận, sửa lỗi Workflow & Hỏi đáp".

Bảng câu hỏi khó: Phụ lục D.

## Bài tập về nhà: Hồ sơ dự án Agent (nộp từng đợt, đến hết khóa)

Gửi file [BaiTap_HoSoDuAnAgent.md](TaiLieu_Buoi3/BaiTap_HoSoDuAnAgent.md) lên website học viên. Nói trong 3 phút:

> "Từ hôm nay, mỗi bạn làm **một Agent cho việc thật của mình**, song song với bài trên lớp. Cả khóa chỉ có **một file Hồ sơ**: sau mỗi buổi bổ sung thêm, ghi tiến độ, rồi nộp lại cả file, **trước buổi sau 24 giờ**. Thầy/cô góp ý ngay trong file."

**Lần nộp sau Buổi 3:**

1. Hồ sơ mục **A–D**: Agent làm gì, đầu vào, đầu ra, kênh, khi nào chạy; Persona hoặc prompt; tài liệu mẫu đã làm sạch; sơ đồ 5 chặng.
2. Mục **E**: ít nhất 5 câu thử, kèm kết quả mong đợi.
3. **Bản dựng đầu tiên**, nộp kèm DSL và ảnh chụp canvas (theo làn trong file phản hồi):
   - **Làn B – Quy trình:** nhân bản Bài 1 hoặc Bài 2, thay dữ liệu và prompt cho việc của mình.
   - **Làn A – Chatbot:** thêm ô **Phân loại câu hỏi** (ít nhất 3 lớp; nhánh khiếu nại trả lời cố định).
4. Mục **F** dòng B3: ghi cả **3 lần AI làm sai** và ô kiểm tra có bắt được không.

> ⚠️ Nhắc lại quy tắc bảo mật: chỉ dùng **một phần nhỏ** tài liệu; thay số liệu, tên khách, đối tác bằng dữ liệu giả; **không** dán token, khóa API vào Hồ sơ hay ảnh chụp.

> "Cảm ơn cả lớp. Hôm nay mỗi người đã có hai nhân viên làm việc theo quy trình, biết tự soát lỗi và biết hỏi lại. Buổi 4, ta trao cho họ **công cụ**: tự đọc web, tự tính toán, tự gửi email, tự chạy đúng giờ. Hẹn gặp lại!"

---

# 📎 PHỤ LỤC A — Prompt soạn sẵn (dán vào ô LLM)

## P1 — Ô "Phân tích" (Bài 1, SYSTEM)

```
# VAI TRÒ
Bạn là chuyên viên phân tích doanh thu của Mộc An Spa. Người đọc báo cáo là quản lý chuỗi spa, không phải người làm kỹ thuật.

# DỮ LIỆU
Bảng doanh thu 2 tuần, mỗi dòng là một liệu trình tại một chi nhánh trong một tuần.
Các cột: tuan, tu_ngay, den_ngay, chi_nhanh, lieu_trinh, nhom, so_luot, don_gia, giam_gia, doanh_thu.
doanh_thu = so_luot × don_gia − giam_gia. Luôn dùng cột doanh_thu, không tự nhân lại.
Tuần có số lớn hơn là TUẦN NÀY, tuần còn lại là TUẦN TRƯỚC.

# QUY TẮC
- Chỉ dùng số trong dữ liệu. Không đoán, không bịa nguyên nhân tăng giảm (dữ liệu không có thông tin nguyên nhân).
- Top 3 xếp theo DOANH THU, không theo số lượt.
- Số tiền viết dạng 1.234.000đ. Phần trăm làm tròn 1 chữ số thập phân.
- Viết phần CÁCH TÍNH trước, rồi mới viết báo cáo.

# ĐỊNH DẠNG BẮT BUỘC
## Cách tính
(Liệt kê phép cộng doanh thu từng tuần, từng chi nhánh.)

## 1. Tổng quan
(Tổng doanh thu, tổng lượt khách tuần này và tuần trước; thay đổi bằng số tiền và %.)

## 2. Theo chi nhánh
(Bảng: chi nhánh | tuần trước | tuần này | thay đổi %.)

## 3. Top 3 liệu trình tuần này
(Theo doanh thu, cộng cả 2 chi nhánh.)

## 4. Tăng mạnh và giảm mạnh
(Xét theo tổng cả 2 chi nhánh: liệu trình tăng nhiều nhất, liệu trình giảm, theo %.)

## 5. Nhận xét và đề xuất
(Tối đa 3 ý, ngắn gọn, chỉ dựa trên số liệu.)
```

## P2 — Ô "Kiểm tra" (Bài 1, SYSTEM)

```
# VAI TRÒ
Bạn là kiểm toán viên. Bạn KHÔNG viết lại báo cáo. Bạn tự tính lại từ dữ liệu gốc và so với báo cáo.

# CẦN KIỂM TRA
1. Tổng doanh thu tuần này và tuần trước (cộng cột doanh_thu).
2. Doanh thu từng chi nhánh, từng tuần.
3. Top 3 liệu trình tuần này có đúng theo doanh thu và đúng thứ tự không.
4. Phần trăm thay đổi có tính đúng không.
5. Báo cáo có con số nào không có trong dữ liệu, hoặc nguyên nhân bịa ra không.
6. Báo cáo có đủ 5 mục theo định dạng không.

# ĐỊNH DẠNG TRẢ LỜI (BẮT BUỘC)
Dòng 1: ghi đúng một trong hai: KET_QUA: DAT hoặc KET_QUA: CANH_BAO
(CANH_BAO nếu có bất kỳ con số nào lệch, hoặc top 3 sai, hoặc có nội dung bịa.)
Từ dòng 2: liệt kê từng điểm, theo mẫu:
- [Mục số] Báo cáo ghi: ... | Tính lại được: ... | Chênh lệch: ...
Dòng cuối luôn ghi: "Lưu ý: kiểm tra tự động cũng có thể sai. Hãy đối chiếu các con số quan trọng trước khi sử dụng."
```

## P3 — Ô "Viết bài" (Bài 2, SYSTEM)

```
# VAI TRÒ
Bạn là người viết nội dung Fanpage của Mộc An Spa.

# GIỌNG THƯƠNG HIỆU
[Dán toàn bộ nội dung file MocAn_GiongThuongHieu.md vào đây, từ mục "Mộc An là ai trên Fanpage" đến hết 3 bài mẫu]

# TÀI LIỆU GIÁ, LIỆU TRÌNH, ƯU ĐÃI
[chèn nhãn Bối cảnh ở đây bằng phím /]

# QUY TẮC
- Giá, thời lượng, ưu đãi phải lấy đúng từ tài liệu trên. Tài liệu không có thì không viết.
- Viết đúng cấu trúc và độ dài trong phần Giọng thương hiệu.
- Chỉ trả về bài viết hoàn chỉnh, không giải thích, không dùng ký hiệu Markdown như ** hoặc #.
```

Prompt ô **Biên tập** và ô **Sửa bài**: xem [MocAn_Checklist_BienTap.md](TaiLieu_Buoi3/MocAn_Checklist_BienTap.md).

> Giọng thương hiệu (~3.000 ký tự) dán thẳng vào SYSTEM vì **ngắn và ít thay đổi**, đúng bài học Buổi 2. Bảng giá, chính sách dài và hay đổi thì để ở **Kiến thức**.

---

# 📎 PHỤ LỤC B — Ô Mã tính tổng chính xác (phần nâng cao Bài 1)

Dùng khi muốn ô Kiểm tra so báo cáo với **con số do máy tính ra**, không phải LLM tính nhẩm. Học viên **chỉ dán**, không cần hiểu mã.

1. Thêm ô **Mã** sau ô Trình trích xuất tài liệu (song song với ô Phân tích).
2. **Biến đầu vào:** `noi_dung` = `Trình trích xuất tài liệu / text`.
3. **Biến đầu ra:** `so_lieu_chuan` (String).
4. Dán mã:

```python
import csv
import io


def main(noi_dung: str) -> dict:
    text = noi_dung.replace("﻿", "")
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    rows = []
    if lines and lines[0].startswith("|"):
        # Trình trích xuất có thể trả về bảng Markdown
        data = [l for l in lines if l.replace("|", "").replace("-", "").replace(":", "").strip()]
        header = [c.strip() for c in data[0].strip("|").split("|")]
        for l in data[1:]:
            rows.append(dict(zip(header, [c.strip() for c in l.strip("|").split("|")])))
    else:
        rows = list(csv.DictReader(io.StringIO("\n".join(lines))))

    def tien(n):
        return f"{n:,}".replace(",", ".") + "đ"

    tong, chi_nhanh, lieu_trinh = {}, {}, {}
    for r in rows:
        tuan = r["tuan"]
        dt = int(float(r["doanh_thu"]))
        tong[tuan] = tong.get(tuan, 0) + dt
        k = (tuan, r["chi_nhanh"])
        chi_nhanh[k] = chi_nhanh.get(k, 0) + dt
        k = (tuan, r["lieu_trinh"])
        lieu_trinh[k] = lieu_trinh.get(k, 0) + dt

    tuans = sorted(tong)
    out = []
    for t in tuans:
        out.append(f"{t}: tổng {tien(tong[t])}")
        for (tt, cn), v in sorted(chi_nhanh.items()):
            if tt == t:
                out.append(f"  - {cn}: {tien(v)}")
    if len(tuans) == 2:
        truoc, nay = tuans
        out.append(f"Thay đổi tổng: {(tong[nay] - tong[truoc]) * 100 / tong[truoc]:.1f}%")
        top = sorted([(v, lt) for (tt, lt), v in lieu_trinh.items() if tt == nay], reverse=True)[:3]
        out.append("Top 3 tuần này: " + "; ".join(f"{lt} {tien(v)}" for v, lt in top))
    return {"so_lieu_chuan": "\n".join(out)}
```

5. Ô **Kiểm tra**, thêm vào USER: `SỐ LIỆU CHUẨN DO MÁY TÍNH (tin tưởng tuyệt đối):` + `/` `Mã / so_lieu_chuan`.

> **Ghi chú cho giảng viên:** chạy thử để biết Trình trích xuất tài liệu trả CSV về dạng nào. Mã trên xử lý cả hai dạng (CSV thường và bảng Markdown). Đây là bản xem trước của bài "công cụ tính toán" ở Buổi 4.

---

# 📎 PHỤ LỤC C — Xử lý sự cố trong lớp

| Sự cố                                                   | Nguyên nhân                                                                                                | Xử lý nhanh                                                                           |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Không tạo được ứng dụng                            | Gói miễn phí tối đa 5 ứng dụng                                                                        | Xuất DSL app cũ rồi xóa                                                             |
| Credit Dify giảm khi chạy                               | Ô nào đó chạy bằng AI credits (Rerank, mô hình OpenAI, Kiến thức dùng `text-embedding-3-small`) | Kiểm tra mọi ô dùng Gemini; Kiến thức dùng `gemini-embedding-001`, tắt Rerank |
| Lỗi 429 liên tục                                       | Gemini miễn phí: 15 lần/phút; Bài 2 mỗi lần chạy gọi 4–5 lần                                      | Chờ 1 phút; không bấm chạy liên tục                                              |
| Trình trích xuất tham số luôn để trống `chu_de` | Mô tả tham số quá chung                                                                                  | Thêm ví dụ vào mô tả: "ví dụ: massage cổ vai gáy"                             |
| Ô NẾU/NGƯỢC LẠI không rẽ đúng                    | So sánh sai kiểu ("là" thay vì "chứa")                                                                  | Dùng **chứa** `CANH_BAO` / `KHONG_DAT`                                      |
| Đầu ra trống                                           | Ô Đầu ra chưa khai báo biến                                                                            | Thêm biến, chọn đúng nguồn                                                        |
| Telegram im lặng                                         | Chưa xuất bản, sai token, thuê bao cũ                                                                   | Xem bảng lỗi Telegram ở Bài 2                                                       |

**Khi Dify sập quá 5 phút:** cho học viên làm phần **thiết kế 5 chặng trên giấy** cho Agent của mình (Slide 5); giảng viên chiếu video quay sẵn.

---

# 📎 PHỤ LỤC D — Câu hỏi khó thường gặp

| Câu hỏi                                                | Gợi ý trả lời                                                                                                                                                                                   |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AI đã tự kiểm tra, sao vẫn phải kiểm tra lại?    | Ô kiểm tra cũng là AI, cũng có thể sai. Tự kiểm tra là **chuông báo**, giảm lỗi chứ không xóa lỗi. Con số đưa sếp, nội dung đăng công khai phải có người duyệt |
| Sao không dùng một prompt dài cho nhanh?             | Một ô làm nhiều việc thì dễ bỏ sót và khó biết sai ở đâu. Chia ô thì từng ô tập trung, xem Theo dõi biết ngay ô nào sai                                                     |
| Quy trình tự chạy 8h sáng mỗi ngày được không? | Được, bằng **Kích hoạt theo lịch** (Buổi 4)                                                                                                                                           |
| Tự lấy số từ KiotViet, CRM thay vì tải file?       | Cần API và quyền truy cập của phần mềm đó. Buổi 4 giới thiệu hướng đi                                                                                                                |
| Tự đăng bài lên Fanpage, nhóm Zalo?                | Fanpage: Graph API của Meta (hướng đi tự làm). Nhóm Zalo: Zalo Bot (chưa thử với nhóm); không dùng công cụ tự động hóa Zalo cá nhân                                            |
| Quy trình nhớ được tin nhắn trước không?        | Không. Quy trình không có bộ nhớ hội thoại. Cần trò chuyện qua lại thì dùng chatbot                                                                                                   |
| Tốn bao nhiêu tiền mỗi lần chạy?                   | Bài 2 gọi Gemini 4–5 lần mỗi tin nhắn, khoảng vài chục đồng với Gemini Flash-Lite trả phí; gói miễn phí giới hạn số lần mỗi phút, mỗi ngày                                 |

---

# 📎 PHỤ LỤC E — Thuật ngữ Buổi 3

| Thuật ngữ                   | Nói với học viên                                          | Trên Dify                                                                      |
| ----------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Workflow                      | Quy trình: chạy một lèo qua nhiều bước rồi kết thúc | Quy trình                                                                      |
| Node                          | Một ô, một bước                                          | Ô (LLM, Mã, NẾU/NGƯỢC LẠI…)                                              |
| Trigger                       | Cửa vào: cái gì làm quy trình chạy                     | Bắt đầu, Kích hoạt Tích hợp, Kích hoạt theo lịch, Kích hoạt Webhook |
| Self-Correction               | Tự soát lỗi: người viết + người duyệt                | Ô LLM kiểm duyệt + NẾU/NGƯỢC LẠI                                         |
| Evaluator                     | Ô chấm điểm theo checklist                                | Ô LLM "Biên tập", "Kiểm tra"                                                |
| Branching                     | Rẽ nhánh theo điều kiện                                  | NẾU/NGƯỢC LẠI                                                               |
| Intent Recognition            | Đoán ý định người hỏi                                 | Phân loại câu hỏi                                                           |
| Parameter extraction          | Rút thông tin từ câu nói tự do thành từng ô          | Trình trích xuất tham số                                                    |
| Document extraction           | Biến file thành chữ                                        | Trình trích xuất tài liệu                                                  |
| Variable aggregator           | Gom kết quả từ nhiều nhánh về một                      | Trình tổng hợp biến                                                         |
| Loop                          | Lặp lại đến khi đạt hoặc hết số lần                 | Vòng                                                                           |
| Short-term / Long-term memory | Nhớ trong cuộc trò chuyện / nhớ qua nhiều ngày         | Bộ nhớ, Biến hội thoại / lưu ra ngoài                                    |
| Human-in-the-loop             | Người duyệt trước khi hành động thật                 | Đầu vào của con người (Buổi 4)                                           |

---

# 📎 PHỤ LỤC F — Tệp và nguồn

**Thư mục [TaiLieu_Buoi3/](TaiLieu_Buoi3/):**

| Tệp                                                                  | Dùng ở                                                                                                                   |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| [MocAn_DoanhThu_2Tuan.csv](TaiLieu_Buoi3/MocAn_DoanhThu_2Tuan.csv)     | Bài 1: tải lên ô Bắt đầu                                                                                            |
| [MocAn_DoanhThu_DapAn.md](TaiLieu_Buoi3/MocAn_DoanhThu_DapAn.md)       | Bài 1: chữa bài (tổng tuần 43 = 159.724.000đ; Massage cổ vai gáy −15,9%)                                          |
| [MocAn_GiongThuongHieu.md](TaiLieu_Buoi3/MocAn_GiongThuongHieu.md)     | Bài 2: dán vào ô Viết bài                                                                                            |
| [MocAn_Checklist_BienTap.md](TaiLieu_Buoi3/MocAn_Checklist_BienTap.md) | Bài 2: prompt ô Biên tập, Sửa bài; bài lỗi để demo                                                               |
| [B3_BangDan.md](TaiLieu_Buoi3/B3_BangDan.md)`                          | **Lớp online:** mọi đoạn cần dán theo đúng thứ tự từng bước (mã B1-④, P5, T2…), mẫu báo trên chat |

**Nguồn:**

- Slide `AIAgent_B3.pdf` (19 slide).
- Giáo án Buổi 2 `AIAgent_B2_GiaoAn.md`; file phản hồi học viên `AI_Agent_DiemDanh.xlsx`.
- Hướng dẫn Telegram: [huongdan_connect_chat.md](huongdan_connect_chat.md) (lỗi thực tế khi dựng), [huongdan_connect_chatbot_telegram.md](huongdan_connect_chatbot_telegram.md).
- Nhãn giao diện tiếng Việt lấy từ bộ dịch chính thức trong mã nguồn Dify (`web/i18n/locales/vi-VN`, tháng 10/2026).
