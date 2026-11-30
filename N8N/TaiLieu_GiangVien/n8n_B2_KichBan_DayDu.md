# n8n · Buổi 2

> **Học Viện Đào Tạo Công Nghệ MCI Việt Nam** · Khóa **n8n Mastery** · Giảng viên: **Văn Đức Ngọ**

## Vì sao không dùng Airtable

| Lý do | Giải thích |
| --- | --- |
| **Chi phí** | Airtable bản miễn phí có giới hạn (số dòng mỗi base, số lần gọi API mỗi tháng); dùng lâu, dùng cho nhóm thì phải trả phí theo **từng người dùng mỗi tháng** `[kiểm tra số liệu trên trang giá Airtable nếu cần nói con số]`. Google Sheets miễn phí với tài khoản Google |
| **Ít người dùng ở Việt Nam** | Lớp đầu hầu như không ai biết Airtable. Giao diện tiếng Anh, khái niệm base, field type phải học thêm. Shop nhỏ ở Việt Nam dùng Google Sheets / Excel là chính |
| **Học viên muốn công cụ dùng ngay ngoài đời** | Phản hồi của lớp đầu (ghi 28/11/2026). Sáng mai đi làm, học viên mở Google Sheets là áp dụng được |
| **Bớt một tài khoản, một khóa, một chỗ lỗi** | Airtable cần thêm đăng ký tài khoản, xác nhận email, tạo token có scope và base. Trên lớp mỗi bước thêm là thêm người bị kẹt |
| **Không mất kiến thức** | Data mapping, CRUD, cột khóa, chống trùng học trên Sheets vẫn y nguyên. Node Airtable của n8n cũng có Create, Update, Search, cách làm gần như giống hệt |
| **Cái giá phải trả** | Sheets "lỏng", không chặn dữ liệu sai kiểu (Airtable thì chặn). Bù lại bằng: làm sạch kỹ ở `Chuan_Hoa`; định dạng cột phone, ngày là **Văn bản thuần túy**; dạy lỗi im lặng ở slide 19 |

**Câu nói với lớp (30 giây, slide 9):** *"Slide có Airtable, một công cụ tốt của nước ngoài. Lớp mình không dùng vì ba lẽ: dùng lâu phải trả tiền, ở Việt Nam ít người biết, và các bạn muốn học thứ dùng được ngay sáng mai. Google Sheets đáp ứng cả ba. Cái gì học trên Sheets hôm nay, sau này sang Airtable vẫn dùng được."*

## 0.4. Zalo: làm được gì, chưa làm được gì (giảng viên nắm, trả lời khi học viên hỏi)

Đã thử thật ngày 30/11/2026 (`B2_B3_Zalo_Try.pdf`): tạo Zalo Bot trên app điện thoại, gửi tin từ n8n local bằng node **HTTP Request** gọi `sendMessage`: **chạy được**.

| Câu hỏi | Trả lời (theo tài liệu chính thức bot.zaloplatforms.com, đọc 30/11/2026) |
| --- | --- |
| Gửi vào **nhóm Zalo** được không? | **Chưa làm được ổn định.** Trang hướng dẫn "bot tương tác với nhóm" ghi: *"Tính năng đang trong giai đoạn thử nghiệm nội bộ, sẽ được ra mắt trong thời gian tới"* (cập nhật 3/6/2026). Loại cuộc trò chuyện `GROUP` được đánh dấu **(Beta)**. Muốn thêm bot vào nhóm thì **trưởng nhóm** phải mở link bot trong nhóm và xác nhận "Thêm Bot vào Nhóm"; tài khoản chưa được mở tính năng thì không có lựa chọn này. Gửi tới mã nhóm không được phép thì Zalo trả lỗi **422** *"Bot không được phép gửi tin nhắn tới chat_id này"*. Trong nhóm, bot cũng chỉ "nghe" được tin **nhắc tên bot (@)** hoặc **trả lời tin của bot** |
| Gói miễn phí được bao nhiêu? | Gói **Basic (miễn phí)**: tối đa **3 bot**; mỗi bot tương tác tối đa **50 người dùng**; tối đa **3.000 tin/tháng**; "tương tác với 3 nhóm Chat (Beta)". Gói Pro 129.000đ/tháng ghi **"Sắp ra mắt"** |
| Bot nhắn cho người chưa từng nhắn bot được không? | Tài liệu không nói rõ. Cách chắc chắn: người nhận nhắn bot trước, bot mới có `chat_id` |
| Nhắn tới **số điện thoại** khách? | Không phải việc của Zalo Bot. Đó là **ZNS** qua Zalo Official Account doanh nghiệp: có phí từng tin, mẫu tin phải được duyệt |
| Dùng **Zalo cá nhân** để gửi tự động? | Không có API chính thức; công cụ giả lập vi phạm điều khoản, dễ khóa nick. Không dạy |

**Câu nói với lớp về nhóm Zalo (20 giây):** *"Telegram gửi vào nhóm được, các bạn vừa làm. Zalo thì tính năng bot trong nhóm còn đang thử nghiệm, Zalo chưa mở cho mọi người. Hôm nay mình gửi Zalo riêng cho từng người. Khi Zalo mở tính năng nhóm, cách làm trong n8n chỉ khác đúng cái mã người nhận."*

---

# PHẦN 1 · MỞ ĐẦU VÀ DATA MAPPING (SLIDE 1–6)

## SLIDE 1 · Trang bìa

**Trên slide có gì:** "BUỔI 02 · KHÓA HỌC N8N MASTERY". Tiêu đề: *Tự Động Hóa Luồng Dữ Liệu & Đồng Bộ Xuyên Nền Tảng*. Phụ đề: *Làm chủ tư duy Data Mapping, tích hợp Google Sheets, Airtable, Gmail và thao tác CRUD tự động.* Dòng cuối: *Data Mapping • Thao tác CRUD • Google Workspace • Airtable Sync.*

### 🗣 Lời thoại mở đầu (30 giây)

> Chào các bạn, chào mừng quay lại Buổi 2.
>
> Buổi trước, các bạn bấm một nút và tin nhắn bay ra Telegram, Discord. Nhưng dữ liệu trong tin đó là do **chính mình gõ** vào node Edit Fields. Ngoài đời, dữ liệu không do mình gõ. Nó do **khách hàng** gõ. Và khách gõ thì... các bạn xem.

### 🖥 Thao tác: demo "wow" (2,5 phút)

1. Mở workflow `02_DangKy_Mau`. Bấm **Execute workflow**. Trang form "Đăng ký nhận ưu đãi Lá Nhỏ Store" mở ra ở tab mới `[chưa kiểm chứng: form tự mở tab mới khi bấm Execute]`.
2. Điền **cố ý lộn xộn**, vừa gõ vừa đọc to:

| Ô | Gõ |
| --- | --- |
| Họ | `  nguyễn` (có khoảng trắng đầu, chữ thường) |
| Tên | `thị LAN ` |
| Email | email thử của giảng viên, gõ có chữ hoa, ví dụ `  GiangVien.Test@Gmail.com` |
| Số điện thoại | `090.123.4567` |
| Sản phẩm quan tâm | Bộ ấm trà |
| Ngày nhận ưu đãi | một ngày tuần sau |

3. Bấm **Submit**. Chỉ lần lượt: Telegram rung (tin riêng, rồi tin trong nhóm) → Zalo PC có tin → Google Sheet có dòng mới → hộp thư có email xác nhận.

### 🗣 Lời thoại khi demo

> Khách gõ tên chữ thường, thừa khoảng trắng, số điện thoại có dấu chấm, email có chữ hoa.
>
> *(Submit, chỉ Telegram)* Nhưng tin báo về shop ghi: **Nguyễn Thị Lan**, số **0901234567**. Sạch sẽ.
>
> *(chỉ Sheet)* Cùng lúc, khách được lưu vào Google Sheets, đúng cột, số điện thoại còn nguyên số 0.
>
> *(chỉ nhóm Telegram, Zalo PC)* Cả nhóm nhân viên cùng thấy trong nhóm Telegram. Và cả trên **Zalo**, đúng câu lớp mình hỏi ở Buổi 1.
>
> *(chỉ hộp thư)* Và khách nhận email cảm ơn có tên riêng của mình.
>
> Không ai ngồi chép tay. Hôm nay các bạn sẽ làm cái này. Mình gọi nó là workflow **`02_DangKy`**.

---

## SLIDE 2 · Mục tiêu đào tạo: 4 kỹ năng trọng tâm

**Trên slide có gì:** "MỤC TIÊU ĐÀO TẠO · 4 Kỹ Năng Trọng Tâm Sau Buổi 2". Bốn thẻ:

| Thẻ | Chữ trên slide |
| --- | --- |
| Tư Duy Data Mapping | Ánh xạ chính xác dữ liệu từ ứng dụng A sang B. |
| Tích Hợp API Đa Nền Tảng | Kết nối Google Sheets, Gmail và Airtable an toàn. |
| Thao Tác CRUD Tự Động | Tạo mới, đọc, sửa và xóa bản ghi tức thì. |
| Chuẩn Hóa Cấu Trúc | Sử dụng Edit Fields định dạng dữ liệu linh hoạt. |


**Câu chốt phải thuộc:** *"Buổi 1 dạy đưa dữ liệu ra. Buổi 2 dạy nhận dữ liệu vào, làm sạch, và cất đi."*

### 🗣 Lời thoại (2 phút)

> Bốn kỹ năng, mình nói theo **đúng thứ tự dữ liệu đi**:
>
> **Một, nhận và chuẩn hóa.** Khách điền form, dữ liệu lộn xộn. Node **Edit Fields** quen thuộc từ Buổi 1 sẽ làm sạch nó. Đó là thẻ thứ tư, "Chuẩn hóa cấu trúc".
>
> **Hai, ánh xạ.** Form gọi là "Số điện thoại", cuốn sổ Google Sheets gọi là `phone`. Nối đúng cái này sang cái kia gọi là **data mapping**. Thẻ thứ nhất.
>
> **Ba, cất đi và lấy lại.** Lưu vào bảng, đọc ra, sửa, xóa. Bốn việc đó có tên chung là **CRUD**. Thẻ thứ ba.
>
> **Bốn, kết nối an toàn.** Muốn ghi vào Google Sheets và gửi Gmail của mình, n8n phải được **cho phép**. Hôm nay có kiểu cho phép mới: **OAuth** của Google. Thẻ thứ hai. Slide ghi cả Airtable; lớp mình chỉ làm Google, slide 9 mình nói vì sao.

---

## SLIDE 3 · Phần 01: Tư duy Data Mapping và biến đổi dữ liệu

**Trên slide có gì:** "PHẦN 01 · Tư Duy Data Mapping & Biến Đổi Dữ Liệu". Phụ đề: *Bản chất cách dữ liệu dịch chuyển, liên kết và hòa hợp giữa các hệ sinh thái khác nhau.*

**Câu chốt phải thuộc:** *"Phần này trả lời một câu: dữ liệu của khách đi vào bảng của shop thì phải đổi những gì?"*

### 🗣 Lời thoại

> Phần 01 khoảng 20 phút. Chưa mở máy, nhưng mình sẽ cho các bạn xem dữ liệu **thật** từ cái form vừa demo.

---

## SLIDE 4 · Nguyên lý cốt lõi: Data Mapping, cầu nối giữa hai thế giới

**Trên slide có gì:** "NGUYÊN LÝ CỐT LÕI · Data Mapping: Cầu Nối Giữa Hai Thế Giới". Hai khung:

| Ứng Dụng Nguồn (Source) | Ứng Dụng Đích (Target) |
| --- | --- |
| **Biểu mẫu đầu vào:** Trường dữ liệu chưa chuẩn hóa. | **Bảng dữ liệu đích:** Schema cố định nghiêm ngặt. |
| **Định dạng hỗn hợp:** Chuỗi ký tự, thời gian và số thô. | **Kiểu dữ liệu chuẩn:** Yêu cầu Date chuẩn ISO, ID và Email. |
| **Tên trường tùy ý:** Tên gọi riêng theo cấu hình form. | **Khớp khóa chính xác:** Gán biến n8n vào đúng tên cột. |

**Câu chốt phải thuộc:** *"Nguồn nói theo kiểu của khách. Đích nói theo kiểu của máy. Data mapping là người phiên dịch."*

### 🗣 Lời thoại: "schema" là gì (30 giây)

> Slide ghi "**Schema** cố định nghiêm ngặt". Schema nghe to tát, nhưng chỉ là **danh sách cột và luật của từng cột**. Giống dòng tiêu đề của bảng Excel, cộng thêm luật "cột này chỉ nhận ngày". Buổi 1 các bạn đã thấy chữ Schema ở cột OUTPUT: đó chính là danh sách trường và kiểu của item.

### 🖥 Thao tác: chiếu bảng "điền phiếu"

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_BangChieu.pdf` → **trang 1** (Nguồn và đích của `02_DangKy`)
> Chiếu sau đoạn "chép phiếu". Đọc từng dòng, mỗi dòng hỏi lớp "phải làm gì?" trước khi lật đáp án.

| Form của khách (nguồn) | Khách gõ | Sổ của shop (đích) | Lưu thành | Việc phải làm |
| --- | --- | --- | --- | --- |
| `Họ` + `Tên` | `  nguyễn` + `thị LAN ` | `fullName` | `Nguyễn Thị Lan` | **Ghép**, bỏ khoảng trắng thừa, viết hoa chữ đầu |
| `Email` | `  Lan.Nguyen@Gmail.com` | `email` | `lan.nguyen@gmail.com` | Bỏ khoảng trắng, **chữ thường** |
| `Số điện thoại` | `090.123.4567` | `phone` | `0901234567` | **Chỉ giữ chữ số** |
| `Sản phẩm quan tâm` | `Bộ ấm trà` | `sanPham` | `Bộ ấm trà` | **Đổi tên** trường |
| `Ngày nhận ưu đãi` | chọn trên lịch | `ngayUuDai` | `2026-12-05` | Giữ **chuẩn ISO** |
| (không có) | | `createdAt` | `2026-11-27T14:05:00+07:00` | **Thêm**: lúc nhận |
| (không có) | | `trangThai` | `Mới` | **Thêm**: giá trị cố định |

### ❓ Hỏi lớp (2 phút)


### 🗣 Lời thoại: vì sao ngày phải "chuẩn ISO" (1 phút)

> ❓ *"`03/04/2026` là ngày mấy?"*
>
> Người Việt đọc là **3 tháng 4**. Người Mỹ đọc là **4 tháng 3**. Máy thì không biết đọc theo ai. Nên các hệ thống thống nhất một kiểu gọi là **ISO**: **năm-tháng-ngày**, `2026-04-03`. Không ai đọc nhầm, và sắp xếp theo chữ cũng ra đúng thứ tự thời gian.
>
> Quy tắc lớp mình: **cất vào sổ thì dùng ISO; viết cho người đọc thì dùng `dd/MM/yyyy`.** Lát nữa tin Telegram sẽ hiện `05/12/2026`, còn Google Sheet lưu `2026-12-05`.

---

## SLIDE 5 · Cơ chế hoạt động: 3 bước trong dòng chảy ánh xạ

**Trên slide có gì:** "CƠ CHẾ HOẠT ĐỘNG · 3 Bước Trong Dòng Chảy Ánh Xạ". **01** Bóc Tách Dữ Liệu (Đọc payload JSON từ Trigger đầu vào) · **02** Kéo Thả Biến Số (Ánh xạ biểu thức động vào các trường đích) · **03** Đồng Bộ Tức Thời (Gửi bản ghi hoàn chỉnh tới database).

### 🗣 Lời thoại: ba bước (1 phút)

> Ba bước này các bạn đã làm ở Buổi 1 mà không biết tên.
>
> **Bóc tách**: nhìn xem trigger gửi vào những trường gì. **Kéo thả**: kéo trường từ cột INPUT thả vào ô của node sau. **Đồng bộ**: node cuối gửi dữ liệu đã sắp xếp tới nơi cất.
>
> Chữ "**payload**" trên slide nghĩa là **gói dữ liệu** mà trigger mang vào. Với form, payload là những gì khách vừa điền.

### 🖥 Thao tác: xem payload thật (2 phút)

1. Mở `02_DangKy_Mau` → tab **Executions** → mở lần chạy vừa demo ở slide 1.
2. Bấm node **`Form_DangKy`**. Cột OUTPUT chọn **JSON**.

Màn hình sẽ gần giống (giá trị là dữ liệu giảng viên vừa gõ):

```json
{
  "Họ": "  nguyễn",
  "Tên": "thị LAN ",
  "Email": "  GiangVien.Test@Gmail.com",
  "Số điện thoại": "090.123.4567",
  "Sản phẩm quan tâm": "Bộ ấm trà",
  "Ngày nhận ưu đãi": "2026-12-05",
  "submittedAt": "2026-11-27T14:05:11.000+07:00",
  "formMode": "test"
}
```


### 🗣 Lời thoại: tên trường có dấu (2 phút)

> Đây là **payload**: đúng y những gì mình gõ, kể cả khoảng trắng thừa. n8n **không tự sửa** gì cả. Sửa là việc của mình.
>
> Các bạn để ý **tên trường**. Tên trường chính là **nhãn** mình đặt cho ô trong form: "Họ", "Số điện thoại". Mình cố ý đặt nhãn có dấu, vì khách hàng phải đọc được tiếng Việt.
>
> Nhưng có dấu, có khoảng trắng thì không viết `$json.Số điện thoại` được, máy sẽ hiểu sai ở chỗ khoảng trắng. Phải viết kiểu **ngoặc vuông**:

```text
{{ $json['Số điện thoại'] }}
```

> Nhớ đỡ phải gõ: **tên trường đơn giản thì dùng dấu chấm, `$json.Email`; tên có dấu hay khoảng trắng thì dùng ngoặc vuông.**
>
> Tin vui: các bạn **gần như không phải gõ** cái này. **Kéo** trường từ cột INPUT thả vào ô, n8n tự viết đúng ngoặc vuông cho mình. Đó là bước 2 trên slide, "kéo thả biến số".
>
> Còn hai trường cuối, `submittedAt` và `formMode`, là n8n **tự thêm**: lúc khách bấm gửi, và đang chạy thử hay chạy thật. Mình không cần chúng trong sổ khách.

---

## SLIDE 6 · Công cụ biến đổi: Sức mạnh của node Edit Fields (Set)

**Trên slide có gì:** "CÔNG CỤ BIẾN ĐỔI · Sức Mạnh Của Node Edit Fields (Set)". Hai khung: **Vai Trò Chuyển Hóa**: *Làm sạch trường dư thừa: Chỉ giữ lại thông tin cần thiết. Đổi tên khóa dữ liệu: Khớp tên cột chính xác trước khi lưu.* **Tính Toán Giá Trị Động**: *Ghép chuỗi thông minh: Tạo mã khách hàng hoặc link cá nhân. Xử lý kiểu dữ liệu: Ép kiểu số, ngày tháng và Boolean.*

**Câu chốt phải thuộc:** *"Edit Fields là bàn làm sạch: bỏ cái thừa, đổi tên cho khớp, ghép và tính, ép đúng kiểu."*

### 🗣 Lời thoại: 4 việc (2 phút)

> Buổi 1 các bạn dùng Edit Fields để **tạo** dữ liệu. Hôm nay dùng nó để **làm sạch**. Slide có bốn việc.

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_BangChieu.pdf` → **trang 2** (4 việc của Edit Fields)
> Chiếu trong lúc đọc 4 việc; mỗi việc có sẵn cách làm và ví dụ của `02_DangKy`.

| Việc trên slide | Làm thế nào trong Edit Fields | Ví dụ ở `02_DangKy` |
| --- | --- | --- |
| **Làm sạch trường dư thừa** | Để **tắt** công tắc *Include Other Input Fields*: chỉ trường mình khai báo mới đi tiếp | Bỏ `submittedAt`, `formMode` |
| **Đổi tên khóa** | Tạo trường mới, tên theo đích, giá trị kéo từ trường cũ | `Sản phẩm quan tâm` → `sanPham` |
| **Ghép chuỗi, tính giá trị** | Viết biểu thức trong `{{ }}` | `fullName` = Họ + Tên |
| **Ép kiểu** | Chọn **Type** của trường: String, Number, Boolean... | `phone` là **String** |

> Việc thứ nhất các bạn đã gặp ở Lab 01 bước G: công tắc *Include Other Input Fields*. Hôm nay mình **cố ý để tắt**, vì sổ khách chỉ cần đúng 7 cột.

### 🖥 Thao tác: INPUT bẩn, OUTPUT sạch (4 phút)

1. Vẫn trong execution vừa mở, bấm node **`Chuan_Hoa`**.
2. Kéo cửa sổ cho cả lớp thấy **ba vùng**: INPUT (trái) · Parameters (giữa) · OUTPUT (phải). Chọn **Table** ở cả INPUT và OUTPUT.
3. Chỉ từng dòng: `  nguyễn` + `thị LAN ` → `Nguyễn Thị Lan`; `090.123.4567` → `0901234567`; email chữ hoa → chữ thường.
4. Chỉ cột giữa: mỗi dòng là **một trường đích**, giá trị là **biểu thức** đọc từ trường nguồn.

🗣 *"Bên trái là phiếu của khách. Bên phải là dòng trong sổ của shop. Ở giữa là **luật chép**. Mỗi luật một dòng. Đây là toàn bộ data mapping, trên một màn hình."*

🗣 *"Mình không đọc từng biểu thức bây giờ. Lát nữa vào Lab các bạn tự gõ, từng dòng một, có mình đi cùng."*

### 🗣 Lời thoại: vì sao số điện thoại là chữ (1,5 phút)

> Câu hỏi bẫy: **số điện thoại là số hay chữ?**
>
> *(chờ lớp trả lời, thường sẽ có người nói "số")*
>
> Nghe tên thì là số. Nhưng nếu lưu `0901234567` dưới dạng **số**, máy sẽ thấy số 0 ở đầu là thừa và **bỏ nó đi**: còn `901234567`. Gọi không được nữa.
>
> Quy tắc: **thứ gì mình không cộng trừ nhân chia thì lưu là chữ (String)**. Số điện thoại, mã đơn, số CMND: chữ. Tiền, số lượng: số. Buổi 3 các bạn sẽ thấy điều ngược lại: tiền mà lưu thành chữ thì không cộng được.
>
> Đó chính là "**ép kiểu**" trên slide: chọn đúng **Type** cho từng trường.

### 🗣 Lời thoại: "ghép chuỗi thông minh" (30 giây)

> Slide nói "tạo mã khách hàng hoặc link cá nhân". Ví dụ: mã khách `LN-0901234567`, ghép chữ `LN-` với số điện thoại. Hay link ưu đãi riêng `lanho.vn/uudai?sdt=0901234567`. Cùng một cách: ghép chữ cố định với `{{ }}`. Hôm nay mình làm `fullName`; mã khách là thử thách cho ai làm nhanh.

### 📚 Kiến thức nền cho giảng viên (nói khi được hỏi)

- **Tên cũ của node:** **Set**. Slide ghi cả hai "Edit Fields (Set)". Trên 2.48.7 tên hiển thị là **Edit Fields (Set)**.
- **Mode JSON** của Edit Fields: viết cả item bằng JSON. Không dạy hôm nay; Manual Mapping đủ dùng.
- **Boolean** là kiểu đúng/sai (`true`/`false`). Ví dụ: `daDongY` = khách có tick ô đồng ý nhận tin không.
- Biểu thức chạy được JavaScript ngắn (`.trim()`, `.toLowerCase()`, `.replace()`), và một số hàm riêng của n8n như `.toTitleCase()`.

---

# PHẦN 2 · CRUD VÀ LỰA CHỌN NƠI LƯU (SLIDE 7–10)

## SLIDE 7 · Phần 02: Thao tác CRUD tự động trong cơ sở dữ liệu

**Trên slide có gì:** "PHẦN 02 · Thao Tác CRUD Tự Động Trong Cơ Sở Dữ Liệu". Phụ đề: *Thao tác trọn vẹn vòng đời bản ghi dữ liệu qua giao diện kéo thả trực quan.*

**Câu chốt phải thuộc:** *"Mọi thứ bạn làm với một cuốn sổ chỉ có bốn việc: ghi, đọc, sửa, xóa."*

### 🗣 Lời thoại

> Slide ghi "**bản ghi**". Bản ghi là **một dòng** trong bảng: một khách hàng, một đơn hàng. Gần giống item của Buổi 1. Item là một dòng **đang chạy trong n8n**; bản ghi là một dòng **đã cất trong sổ**.

---

## SLIDE 8 · Vòng đời dữ liệu: 4 tác vụ cốt lõi của mô hình CRUD

**Trên slide có gì:** "VÒNG ĐỜI DỮ LIỆU · 4 Tác Vụ Cốt Lõi Của Mô Hình CRUD". **Create (Tạo Mới)** Thêm bản ghi tự động · **Read (Truy Vấn)** Đọc dữ liệu theo bộ lọc · **Update (Cập Nhật)** Sửa trạng thái đơn hàng · **Delete (Xóa Bỏ)** Dọn dẹp rác định kỳ.

**Mục tiêu:** học viên nhớ 4 chữ CRUD; gắn mỗi chữ với một việc của Lá Nhỏ Store; biết tên thao tác tương ứng trong node Google Sheets; hiểu **Update cần biết sửa dòng nào** (cột khóa).

**Câu chốt phải thuộc:** *"Create và Read thì dễ. Update và Delete phải trả lời được câu: dòng nào?"*

### 🗣 Lời thoại: 4 chữ (1,5 phút)

> CRUD là bốn chữ cái đầu:
>
> **C**reate: **thêm** một dòng mới. Khách đăng ký, thêm một dòng.
>
> **R**ead: **đọc**, thường kèm bộ lọc. "Tìm khách có email này."
>
> **U**pdate: **sửa** một dòng đã có. Nhân viên gọi xong, sửa trạng thái từ "Mới" thành "Đã liên hệ".
>
> **D**elete: **xóa**. Dọn khách đăng ký thử, dữ liệu rác.
>
> Bất kỳ phần mềm quản lý nào các bạn dùng, từ Excel đến phần mềm bán hàng, bên dưới đều chỉ là bốn việc này.

| CRUD | Node Google Sheets | Cần biết "dòng nào"? |
| --- | --- | --- |
| **Create** | Append row in sheet | Không: thêm vào cuối |
| **Read** | Get row(s) in sheet | Lọc theo điều kiện, ví dụ `email` = ... |
| **Update** | Update row in sheet | **Có**: cột khóa (**Column to match on**) |
| **Delete** | Delete rows or columns | **Có** |
| Create **hoặc** Update | Append or update row in sheet | **Có**: cột dùng để so trùng |

`[chưa kiểm chứng: tên hiển thị chính xác của từng thao tác và ô "Column to match on" trên 2.48.7]`

### 🖥 Thao tác: mở danh sách thao tác thật (1 phút)

Trên máy giảng viên, canvas trống bất kỳ: bấm `+` → gõ `google sheets` → **chỉ cho xem** danh sách Actions. **Không chọn**, nhấn Esc.

🗣 *"Các bạn thấy: mỗi node ứng dụng là một **hộp đồ nghề CRUD**. Chọn đúng thao tác là xong một nửa. Node của Excel online, Airtable, Notion... bên trong cũng đúng bốn việc này, chỉ khác tên gọi."*

### 🗣 Lời thoại: Update phải biết "dòng nào" (2 phút)

> Create dễ: cứ thêm vào cuối sổ. Nhưng **Update** thì máy hỏi ngay: **sửa dòng nào?**
>
> Nếu sổ có hai chị tên "Nguyễn Thị Lan", sửa theo tên là sửa nhầm. Phải có một cột mà **mỗi dòng một giá trị, không trùng**: gọi là **cột khóa**. Với khách hàng, thường là **email** hoặc **số điện thoại**. Với đơn hàng là **mã đơn**.
>
> Trong node Google Sheets, ô đó tên là **Column to match on**: "so khớp theo cột nào". Mình chọn `email`. n8n tìm dòng có email trùng, rồi sửa đúng dòng đó.
>
> Và có một thao tác rất hay: **Append or update**, tức là "có rồi thì sửa, chưa có thì thêm". Khách đăng ký hai lần cùng email thì sổ vẫn chỉ có **một** dòng. Đó là cách **chống trùng**. Lát nữa trong Lab B các bạn làm đúng cái này.

### 🗣 Lời thoại: Delete và đạo đức dữ liệu (30 giây)

> Một lời dặn: **Delete tự động là con dao sắc.** Lọc sai một điều kiện là xóa nhầm cả trăm khách. Doanh nghiệp thật thường **không xóa** mà **đánh dấu** "đã hủy", rồi người kiểm tra mới xóa. Lớp mình không làm Delete tự động.

---

## SLIDE 9 · Lựa chọn cơ sở dữ liệu: So sánh Google Sheets và Airtable

**Trên slide có gì:** "LỰA CHỌN CƠ SỞ DỮ LIỆU · So Sánh Google Sheets & Airtable".

| Đặc điểm | Airtable (Relational DB) | Google Sheets (Spreadsheet) |
| --- | --- | --- |
| Bản chất dữ liệu | Cơ sở dữ liệu quan hệ | Bảng tính ô lưới tự do |
| Khóa liên kết (Linked Record) | Hỗ trợ liên kết 1-n, n-n | Cần dùng hàm VLOOKUP |
| Chuẩn hóa kiểu trường | Cực kỳ chặt chẽ | Dễ bị sai lệch kiểu dữ liệu |
| Tốc độ truy xuất API | Nhanh, cấu trúc JSON sạch | Phụ thuộc giới hạn Google Quota |

**Mục tiêu:** học viên biết Airtable là gì để khỏi bỡ ngỡ khi gặp; hiểu vì sao lớp (và phần lớn shop nhỏ ở Việt Nam) chọn Google Sheets; hiểu **Sheets lỏng nên phải tự giữ kỷ luật** ở `Chuan_Hoa`.

**Câu chốt phải thuộc:** *"Sheets là tờ giấy kẻ ô: ghi gì cũng được, nên kỷ luật phải nằm ở n8n. Airtable là cuốn sổ có mẫu in sẵn, nhưng phải trả tiền khi dùng lâu."*

### 🗣 Lời thoại: hai cuốn sổ (2 phút)

> **Google Sheets** giống **tờ giấy kẻ ô**. Ô nào ghi gì cũng được: cột ngày ghi chữ cũng không ai cấm. Ai trong văn phòng cũng biết dùng. Nhược điểm: **lỏng**. Ba tháng sau, cột "Ngày" có đủ kiểu ghi, lọc không ra.
>
> **Airtable** là một công cụ của nước ngoài, giống **cuốn sổ có mẫu in sẵn**. Mỗi cột có kiểu: cột Email chỉ nhận email, cột Ngày chỉ nhận ngày. Ghi sai, Airtable **từ chối**. Nó còn **liên kết bảng**: bảng Khách hàng nối với bảng Đơn hàng, bấm vào khách thấy ngay các đơn. Sheets muốn làm vậy phải dùng VLOOKUP.

### 🖥 Thao tác: chiếu bảng đã bổ sung

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_BangChieu.pdf` → **trang 4** (Sheets hay Airtable)
> Bảng này thêm ba dòng slide không có: **chi phí**, **ai dùng được**, **cách kết nối với n8n**.

| | Google Sheets | Airtable |
| --- | --- | --- |
| Giống | Tờ giấy kẻ ô | Cuốn sổ có mẫu in sẵn |
| Kiểu cột | Lỏng, ghi gì cũng được | **Chặt**: ghi sai kiểu là báo lỗi |
| Liên kết bảng | VLOOKUP | Linked Record, có sẵn |
| Chi phí | **Miễn phí** với tài khoản Google | Bản miễn phí có giới hạn; gói trả phí tính theo người dùng mỗi tháng `[kiểm tra trang giá Airtable trước khi dạy]` |
| Ai dùng được | **Ai cũng quen** | Ở Việt Nam ít người biết, phải học thêm |
| Kết nối với n8n | OAuth Google | Token (Personal Access Token) |
| Hợp với | Shop nhỏ, ghi nhanh, báo cáo, chia sẻ cho sếp | Đội làm dữ liệu, nhiều bảng liên quan |

### 🗣 Lời thoại: lớp mình chọn Sheets, và cái giá phải trả (1,5 phút)

Bảng lý do đầy đủ (chi phí, độ phổ biến, bớt một tài khoản, không mất kiến thức) ở **Phần 0.3**. Trên lớp chỉ nói đoạn dưới.

> Lớp mình chọn **Google Sheets**. Ba lý do: **miễn phí**, **ai cũng quen**, và ngoài đời các shop ở Việt Nam dùng Sheets nhiều nhất. Học cái các bạn dùng được ngay sáng mai.
>
> Nhưng nhớ cái giá: Sheets **lỏng**, không ai chặn dữ liệu bẩn. Vậy ai làm "người gác cửa"? Chính là node **`Chuan_Hoa`** các bạn làm lát nữa: làm sạch, đặt đúng tên, đúng kiểu **trước khi** ghi vào Sheet. Airtable gác cửa giúp mình; với Sheets, **n8n gác cửa**.
>
> Còn Airtable: các bạn biết nó là gì là đủ. Sau này công ty các bạn cần nhiều bảng nối nhau thì tìm hiểu thêm. Cách nối với n8n gần như y hệt: cũng có node, cũng có Create, Update.


---

## SLIDE 10 · Hiệu năng tự động hóa: Độ trễ đồng bộ dữ liệu

**Trên slide có gì:** "HIỆU NĂNG TỰ ĐỘNG HÓA · Độ Trễ Đồng Bộ Dữ Liệu". Khung giữa: **< 1 GIÂY** · *Thời gian dữ liệu đồng bộ tức thời qua Webhook* · *Loại bỏ hoàn toàn công việc nhập liệu thủ công chậm chạp.*

**Mục tiêu:** học viên phân biệt **được gọi** (webhook, gần như tức thì) và **tự đi hỏi** (polling, chậm theo chu kỳ); biết con số 1 giây là minh họa.

**Câu chốt phải thuộc:** *"Webhook là chuông cửa: có khách thì reo. Polling là cứ 1 phút ra mở cửa xem có ai không."*

### 🗣 Lời thoại (1,5 phút)

> Có hai cách để n8n biết "có dữ liệu mới".
>
> **Cách một: webhook, giống chuông cửa.** Có khách thì chuông reo ngay. Form của n8n chạy theo kiểu này: khách bấm gửi là n8n nhận **ngay**. Đó là ý "dưới 1 giây" của slide.
>
> **Cách hai: polling, giống cứ 1 phút ra mở cửa xem có ai không.** Ví dụ trigger "có dòng mới trong Google Sheets": n8n cứ vài phút hỏi Google một lần. Khách điền lúc 9:00:05, có khi 9:01 n8n mới biết. Bài về nhà hôm nay các bạn sẽ gặp kiểu này.
>
> Còn "dưới 1 giây" là thời gian **nhận** dữ liệu. Cả luồng gồm ghi Sheets, báo Telegram, gửi email thì mất **vài giây**, vì mỗi bước phải chờ ứng dụng kia trả lời. Lát nữa các bạn tự đo trong tab **Executions**: mỗi lần chạy ghi rõ mất bao lâu.

---

# PHẦN 3 · KẾT NỐI GOOGLE (SLIDE 11–13)

## SLIDE 11 · Phần 03: Kết nối Google Workspace và Airtable API

| ⏱ 00:48–00:49 (1 phút) | Màn hình: slide 11 | Loại: chuyển phần |
| --- | --- | --- |

**Trên slide có gì:** "PHẦN 03 · Kết Nối Google Workspace & Airtable API". Phụ đề: *Cấu hình xác thực OAuth2 và Token bảo mật cho từng ứng dụng kinh doanh.*

**Câu chốt phải thuộc:** *"Token là chìa khóa: ai cầm cũng mở được. OAuth là thẻ khách sạn: đúng phòng, đúng hạn."*

### 🗣 Lời thoại

> Buổi 1 các bạn đã cất **token** Telegram vào tủ Credentials. Hôm nay gặp kiểu khóa thứ hai: **OAuth** của Google. Slide có nhắc Airtable; như mình nói ở slide 9, lớp mình không làm Airtable. Hai mươi phút tới là **các bạn tự tay** nối n8n với Google Sheets và Gmail.

---

## SLIDE 12 · Bảo mật xác thực: 3 bước cấu hình Google Sheets và Gmail

| ⏱ 00:49–00:59 (10 phút) | Màn hình: slide 12 → Google Cloud (máy giảng viên, 2 phút) → n8n | Loại: **thực hành** (học viên làm theo) |
| --- | --- | --- |

**Trên slide có gì:** "BẢO MẬT XÁC THỰC · 3 Bước Cấu Hình Google Sheets & Gmail". **01** Tạo GCP Project (Bật Google Sheets và Gmail API) · **02** Tạo OAuth Client ID (Khai báo Redirect URI từ n8n) · **03** Cấp Quyền Truy Cập (Xác thực tài khoản Google trực tiếp).

**Mục tiêu:** học viên hiểu OAuth bằng một hình ảnh; biết bước 01, 02 giảng viên đã làm sẵn cho cả lớp; **tự làm bước 03**: mỗi người có credential `GoogleSheets_LaNho` kết nối thành công.

**Câu chốt phải thuộc:** *"OAuth: không đưa mật khẩu cho n8n. Google đưa n8n một thẻ ra vào, có giới hạn quyền và có hạn dùng."*

**Bảng nhịp slide 12:**

| Bước | Nội dung | Ai làm | Phút | Mốc kết thúc |
| --- | --- | --- | --- | --- |
| — | OAuth bằng hình ảnh khách sạn | Giảng viên nói | 1,5 | 00:50:30 |
| — | Bước 01, 02 trên Google Cloud (đã làm sẵn) | Giảng viên chiếu | 2 | 00:52:30 |
| A | Credential `GoogleSheets_LaNho`: dán Client ID, Secret, Sign in with Google | Học viên | 5 | 00:57:30 |
| — | Gỡ lỗi người kẹt, chốt | Cả lớp | 1,5 | 00:59 |

### 🗣 Lời thoại: OAuth bằng hình ảnh khách sạn (1,5 phút)

> Các bạn đi khách sạn. Lễ tân **không đưa chìa khóa tổng** của cả khách sạn. Lễ tân đưa một **thẻ từ**: chỉ mở được **phòng của bạn**, chỉ dùng **đến ngày trả phòng**. Mất thẻ thì lễ tân hủy thẻ đó, cấp thẻ mới, không phải thay ổ khóa cả tòa nhà.
>
> **OAuth** là đúng như vậy. Các bạn **không đưa mật khẩu Google** cho n8n. Các bạn đăng nhập Google, Google hỏi: *"Cho n8n quyền đọc ghi Google Sheets không?"* Bấm **Cho phép**. Google đưa n8n một **thẻ**: chỉ đúng quyền đó, và có hạn dùng.
>
> Khác Buổi 1 ở đâu? Token Telegram giống **chìa khóa thật**: ai cầm là dùng được, mãi mãi, đến khi đổi. Thẻ OAuth thì **có phạm vi** và **có hạn**.

### 🖥 Thao tác: bước 01, 02 giảng viên đã làm sẵn (2 phút, chỉ xem)

🗣 *"Slide ghi ba bước. Bước 01 và 02 làm trên **Google Cloud**, mất 15–30 phút mỗi người. Mình đã làm sẵn **một lần cho cả lớp**. Các bạn xem nhanh nó nằm ở đâu, rồi tự làm bước 03."*

1. `console.cloud.google.com` → project `n8n-LaNho-MCI` → **APIs & Services → Enabled APIs & services**: chỉ ba dòng **Google Sheets API**, **Google Drive API**, **Gmail API**. 🗣 *"Project là hồ sơ ứng dụng. Bật API là đánh dấu: ứng dụng này cần Sheets, Drive, Gmail. Drive cần để n8n liệt kê được danh sách file Sheet của bạn."*
2. **Google Auth Platform → Audience**: chỉ dòng **Testing**. **Không cuộn xuống danh sách Test users** (có email cả lớp). 🗣 *"Ứng dụng đang ở chế độ **Testing**: chỉ email có trong danh sách mới đăng nhập được. Email các bạn gửi mình tuần trước đã nằm trong đó."*
3. **Clients** → mở client: chỉ ô **Authorized redirect URIs** = `http://localhost:5678/rest/oauth2-credential/callback`. **Không mở phần Client Secret.** 🗣 *"Đây là địa chỉ Google gửi 'thẻ' về sau khi bạn bấm Cho phép. Máy nào chạy n8n ở `localhost:5678` cũng có đúng địa chỉ này, nên cả lớp dùng chung được một hồ sơ."*

### Bước A · Credential `GoogleSheets_LaNho` (5 phút, học viên làm)

🖥 Giảng viên dán **Client ID** và **Client Secret** từ `GV_Google_Client_Lop.txt` vào **nhóm chat lớp** (không chiếu lên màn hình).

🖥 Học viên làm cùng:

1. n8n → **Overview** → tab **Credentials** → **Create credential** → gõ `google sheets` → chọn **Google Sheets OAuth2 API**.
2. Nhìn dòng **OAuth Redirect URL** trong cửa sổ: phải là `http://localhost:5678/rest/oauth2-credential/callback`. Khác (cổng khác 5678, hoặc `127.0.0.1`): giơ tay.
3. Dán **Client ID**, **Client Secret** từ nhóm chat.
4. Bấm **Sign in with Google** → chọn **đúng tài khoản Google đã gửi giảng viên**.
5. Màn hình *"Google hasn't verified this app"* → **Continue**.
6. Tick các quyền được hỏi → **Continue**. Cửa sổ báo thành công, tự đóng; credential hiện **Connected** `[chưa kiểm chứng: chữ báo thành công trên 2.48.7]`.
7. Đổi tên credential: `GoogleSheets_LaNho` → **Save**.

🗣 *"Màn hình 'chưa xác minh' là **bình thường** ở đây: ứng dụng là của lớp mình, do thầy tạo, đang thử nghiệm. Còn ứng dụng lạ không rõ của ai mà hiện màn hình này thì **dừng lại**."*

🗣 *"Ở bước tick quyền, **đọc** xem ứng dụng xin gì trước khi bấm. Đó là thói quen bảo vệ tài khoản của các bạn ngoài đời."*

🗣 *"Thầy dùng chung một hồ sơ ứng dụng, nhưng **thẻ** thì mỗi người một cái, nằm trong n8n trên máy của bạn. Thầy **không** xem được Sheet của các bạn."*

✅ Tab Credentials có `GoogleSheets_LaNho` (và `Telegram_LaNho` từ Buổi 1). Gõ XONG.

### ⚠ Hiệu chỉnh / lưu ý

- Slide nói 3 bước. Thực tế có thêm bước **màn hình đồng ý + Test users** giữa bước 01 và 02, giảng viên đã làm. Ai tự làm theo Phụ lục K hay quên bước này.
- **Không chiếu Client Secret và danh sách Test users** lên màn hình. Secret chỉ dán vào nhóm chat lớp, dặn: *"không chia sẻ ra ngoài lớp"*.
- Ứng dụng ở chế độ **Testing**: thẻ Google **hết hạn sau khoảng 7 ngày**, phải bấm Sign in lại. Đây là lỗi "hết hạn token" ở slide 19.
- Lỗi hay gặp ngay trên lớp (bảng ở Phụ lục C):

| Học viên báo | Nguyên nhân | Xử lý |
| --- | --- | --- |
| `access_blocked`, "has not completed the Google verification process" | Email chưa có trong Test users, hoặc **đăng nhập nhầm tài khoản** khác | Hỏi email; thiếu thì giảng viên thêm ngay ở **Audience → Test users → Add users**, chờ 1–2 phút thử lại `[chưa kiểm chứng thời gian có hiệu lực]` |
| `redirect_uri_mismatch` | n8n của học viên chạy cổng khác 5678, hoặc mở bằng `127.0.0.1` | Mở n8n bằng `http://localhost:5678`. Cổng khác thật: giảng viên thêm đúng địa chỉ đó vào Authorized redirect URIs |
| `invalid_client` | Dán thiếu ký tự Client ID/Secret | Dán lại, không để dấu cách thừa |
| Cửa sổ Google không bật lên | Trình duyệt chặn cửa sổ bật lên | Cho phép pop-up với `localhost`, bấm lại |

### 📚 Kiến thức nền cho giảng viên

- Client chung của lớp chỉ là "hồ sơ ứng dụng". Thẻ truy cập (token) của từng học viên lưu trong n8n trên máy học viên; chủ project **không** có thẻ đó nên không đọc được dữ liệu của học viên.
- Sau Buổi 4 (lớp lên n8n Cloud ở Buổi 5): **xóa client hoặc tạo secret mới** để đóng client lớp. Ai muốn tiếp tục dùng n8n local với Google thì tự tạo client theo Phụ lục K (bài tùy chọn).
- Muốn bỏ giới hạn 7 ngày: đưa ứng dụng sang **In production** (Google có thể yêu cầu xác minh khi dùng quyền nhạy cảm như Gmail). Không làm cho lớp học.

### ⏩ Co giãn

- **Trễ ở mốc 00:59:** ai chưa kết nối được thì để giải lao, giảng viên ở lại hỗ trợ. Không dừng cả lớp vì 1–2 người.
- **Không đăng nhập được Google** (tài khoản công ty bị quản trị chặn, không có Gmail): bạn đó dùng **Data table** của n8n thay cho Sheet, hoặc xem chung với bạn bên cạnh.

### ➡ Chuyển ý

> Có thẻ rồi. Giờ tạo cuốn sổ để n8n ghi vào, và lấy thêm thẻ thứ hai cho Gmail.

---

## SLIDE 13 · Kết nối Airtable: Thiết lập token bảo mật Airtable

| ⏱ 00:59–01:09 (10 phút) | Màn hình: slide 13 (30 giây) → Google Sheets + n8n | Loại: **thực hành** (học viên làm theo) |
| --- | --- | --- |

**Trên slide có gì:** "KẾT NỐI AIRTABLE · Thiết Lập Token Bảo Mật Airtable". **Personal Access Token**: *Thay thế API Key cũ: Tăng cường bảo mật theo chuẩn mới. Phân quyền linh hoạt: Chọn rõ quyền đọc hoặc ghi.* **Cấu Hình Scope & Base**: *Scope: data.records:read và data.records:write. Base Access: Giới hạn duy nhất workspace đào tạo.*

**Mục tiêu:** lấy ý **quyền tối thiểu** của slide; mỗi học viên có Sheet `LaNho_KhachHang` đúng 7 cột và credential `Gmail_LaNho` kết nối thành công.

**Câu chốt phải thuộc:** *"Chỉ cấp đúng quyền cần dùng, đúng chỗ cần dùng. Mất thẻ thì người ta chỉ phá được đúng phần đó."*

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_PhuLucE_HuongDan_Lab_02DangKy.pdf` → mục **Bước 2 · Tạo Sheet LaNho_KhachHang**
> Chiếu hàng tiêu đề 7 cột trong lúc học viên làm. Gửi file vào nhóm lớp để ai chậm tự làm theo.

**Bảng nhịp slide 13:**

| Bước | Nội dung | Phút | Mốc kết thúc |
| --- | --- | --- | --- |
| — | Ý chính của slide: quyền tối thiểu | 1 | 01:00 |
| B | Sheet `LaNho_KhachHang`: tạo bản sao từ Sheet mẫu, kiểm tra 7 cột | 4 | 01:04 |
| C | Credential `Gmail_LaNho` | 4 | 01:08 |
| D | Kiểm tra tủ Credentials, xóa Secret khỏi Notepad | 1 | 01:09 |

### 🗣 Lời thoại: lấy ý chính của slide (1 phút)

> Slide này dạy làm token cho Airtable. Lớp mình không dùng Airtable, nhưng **ý chính** của slide thì dùng mọi nơi: **quyền tối thiểu**. Token Airtable cho chọn đúng quyền đọc hay ghi, đúng một cuốn sổ. Lỡ lộ, người ta chỉ phá được đúng cuốn sổ đó.
>
> Với Google cũng vậy: màn hình tick quyền lúc nãy chính là chỗ chọn phạm vi. Và lát nữa n8n chỉ ghi vào **đúng một file Sheet** các bạn tạo cho khóa học. Giống khi giao việc cho nhân viên mới: chỉ đưa chìa khóa phòng họ cần vào.

### Bước B · Tạo Sheet `LaNho_KhachHang` (4 phút)

🖥 Giảng viên dán **link Sheet mẫu** `LaNho_KhachHang_Mau` vào nhóm chat lớp.

🖥 Học viên làm cùng:

1. Mở link (đăng nhập **đúng tài khoản Google** vừa dùng ở slide 12).
2. **Tệp → Tạo bản sao** (File → Make a copy). Tên: `LaNho_KhachHang` → **Tạo bản sao**. Bản sao nằm trong Drive của bạn.
3. Kiểm tra: tab tên `DangKy`; hàng 1 có đúng 7 tiêu đề:

| A | B | C | D | E | F | G |
| --- | --- | --- | --- | --- | --- | --- |
| `fullName` | `email` | `phone` | `sanPham` | `ngayUuDai` | `createdAt` | `trangThai` |

4. Bấm chữ **C** (cả cột phone) → **Định dạng → Số → Văn bản thuần túy**. Làm tương tự với cột **E** (`ngayUuDai`). (Bản mẫu đã định dạng sẵn; bấm lại để các bạn biết chỗ làm.)

🗣 *"Tên cột viết **đúng từng chữ**, kể cả chữ hoa giữa: `sanPham`, `ngayUuDai`. Lát nữa n8n tìm cột theo đúng tên này. Đây là 'khớp khóa chính xác' ở slide 4."*

🗣 *"Vì sao định dạng **Văn bản thuần túy**? Sheets thấy `0901234567` sẽ tưởng là số và **xóa số 0 đầu**, không báo gì cả. Slide 9: Sheets lỏng, không ai chặn. Mình tự chặn trước. Slide 19 các bạn sẽ thấy tận mắt nếu quên bước này."*

⚠ Ai không mở được link mẫu: tự tạo bảng tính mới `LaNho_KhachHang`, đổi tên tab `Trang tính1` thành `DangKy`, gõ 7 tiêu đề ở hàng 1, định dạng cột C và E như bước 4.

⚠ Tên tab phải là `DangKy` (không dấu, không cách). Hàng 1 không để trống ô nào giữa các cột.

✅ Sheet `LaNho_KhachHang` có tab `DangKy`, đủ 7 tiêu đề, chưa có dòng dữ liệu. Gõ XONG.

### Bước C · Credential `Gmail_LaNho` (4 phút)

🖥 Học viên làm cùng:

1. n8n → **Credentials** → **Create credential** → gõ `gmail` → chọn **Gmail OAuth2 API**.
2. Dán **cùng Client ID, Client Secret** như lúc nãy.
3. **Sign in with Google** → cùng tài khoản → Continue → tick quyền → Continue.
4. Đổi tên: `Gmail_LaNho` → **Save**.

🗣 *"Một hồ sơ ứng dụng, hai credential: một cho Sheets, một cho Gmail. Mỗi cái một thẻ riêng, quyền riêng. Lại là quyền tối thiểu: thẻ Sheets không gửi được email, thẻ Gmail không ghi được Sheet."*

🗣 *"Để ý màn hình quyền của Gmail: nó xin quyền **gửi email thay bạn**. Quyền này mạnh. Ngoài đời, chỉ cấp cho ứng dụng bạn tin."*

✅ Credential `Gmail_LaNho` hiện Connected. Gõ XONG.

### Bước D · Kiểm tra tủ khóa (1 phút)

🖥 Tab **Credentials** có đủ ba: `Telegram_LaNho`, `GoogleSheets_LaNho`, `Gmail_LaNho`. Ai đã dán Client Secret vào Notepad thì **xóa đi**.

🗣 *"Ba khóa, ba ứng dụng. Từ giờ workflow nào cũng dùng lại được, không phải đăng nhập lại, trừ khi thẻ Google hết hạn sau khoảng 7 ngày."*

### ⚠ Hiệu chỉnh / lưu ý

- Slide 13 nói toàn bộ về Airtable (Personal Access Token, scope `data.records:read/write`, base). Không giảng chi tiết. Ai hỏi: *"Cách làm có trong tài liệu chính thức của Airtable; về bản chất giống token Telegram có giới hạn quyền."*
- Học viên dùng **hai tài khoản Google** trên cùng trình duyệt: Sheet tạo ở tài khoản A, credential đăng nhập tài khoản B, lát nữa n8n **không thấy** file. Dặn ngay từ bước B: một tài khoản cho cả buổi.

### ⏩ Co giãn

- **Trễ ở mốc 01:09:** `Gmail_LaNho` để trong giờ giải lao hoặc làm ở đầu Lab C. Sheet `LaNho_KhachHang` thì **phải** có trước Lab B.
- **Dư giờ:** học viên nhanh gõ tay một dòng mẫu vào Sheet rồi xóa, xem số `0901234567` có giữ số 0 không (đối chứng: gõ vào một ô ngoài cột C).

### ➡ Chuyển ý

> Đủ khóa, đủ sổ. Giải lao 10 phút. Sau giải lao, chúng ta dựng `02_DangKy` từ đầu đến cuối.

---

## ☕ GIẢI LAO

| ⏱ 01:09–01:19 (10 phút) |
| --- |

**Giảng viên làm trong giờ nghỉ:**

| ☐ | Việc |
| -- | --- |
| ☐ | Hỗ trợ người chưa có `GoogleSheets_LaNho`, `Gmail_LaNho` hoặc Sheet `LaNho_KhachHang` (thêm email vào Test users nếu thiếu) |
| ☐ | Hỗ trợ người chưa có `Telegram_LaNho` (phát `01_ThongBao_Mau.json`, tạo lại credential) |
| ☐ | Mở workflow `02_DangKy` **trống** mới trên máy giảng viên để làm cùng lớp; giữ `02_DangKy_Mau` ở tab khác |
| ☐ | Xóa các dòng demo trong Sheet của giảng viên |
| ☐ | Xem đồng hồ: đang trễ bao nhiêu? Quyết định cắt gì (Phần 0.8) |

---

# PHẦN 4 · THỰC CHIẾN: WORKFLOW `02_DangKy` (SLIDE 14–20)

## SLIDE 14 · Phần 04: Thực chiến, xây dựng luồng xử lý biểu mẫu

| ⏱ 01:19–01:20 (1 phút) | Màn hình: slide 14 | Loại: chuyển phần |
| --- | --- | --- |

**Trên slide có gì:** "PHẦN 04 · Thực Chiến: Xây Dựng Luồng Xử Lý Biểu Mẫu". Phụ đề: *Triển khai hệ thống tự động tiếp nhận Form, lưu trữ song song và gửi email phản hồi.*

**Câu chốt phải thuộc:** *"Từ đây đến cuối buổi, các bạn dựng lại cái demo đầu giờ, bằng tay mình."*

### 🗣 Lời thoại

> Chào mừng quay lại. Ai có đủ `GoogleSheets_LaNho`, `Gmail_LaNho`, `Telegram_LaNho` trong tab Credentials và Sheet `LaNho_KhachHang` thì gõ XONG.
>
> Một tiếng tới, chúng ta dựng lại đúng cái mình demo lúc mở đầu: năm nhánh, từng nhánh một.

---

## SLIDE 15 · Kiến trúc luồng thực tế: Quy trình tự động hóa biểu mẫu khách hàng

| ⏱ 01:20–01:24 (4 phút) | Màn hình: slide 15 → `B2_BangChieu.pdf` trang 5, 6 | Loại: lý thuyết |
| --- | --- | --- |

**Trên slide có gì:** "KIẾN TRÚC LUỒNG THỰC TẾ · Quy Trình Tự Động Hóa Biểu Mẫu Khách Hàng". Bốn khối nối tiếp: **Google Form** (Trigger kích hoạt khi nộp) → **Edit Fields** (Lọc và định dạng dữ liệu) → **Lưu Trữ Đôi** (Ghi Sheets & Airtable) → **Gmail Node** (Bắn email xác nhận).

**Mục tiêu:** học viên thấy sơ đồ cuối; hiểu vì sao dùng form của n8n thay Google Form, vì sao chỉ lưu Google Sheets; vì sao nối song song; biết tên node theo quy ước.

**Câu chốt phải thuộc:** *"Một chỗ làm sạch, nhiều chỗ nhận. Mọi nhánh đều lấy dữ liệu từ `Chuan_Hoa`."*

### 🖥 Thao tác: chiếu sơ đồ thật

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_BangChieu.pdf` → **trang 5** (Sơ đồ `02_DangKy`)
> Chiếu thay cho slide 15 sau khi đọc slide.

```text
                                  ┌──► [Luu_Sheets]          Google Sheets: lưu, chống trùng
[Form_DangKy] ──► [Chuan_Hoa] ────┼──► [Bao_Telegram]        Telegram: nhắn riêng chủ shop
 On form            Edit Fields   ├──► [Bao_Nhom_Telegram]   Telegram: báo vào nhóm
 submission                       ├──► [Gui_Email]           Gmail: cảm ơn khách
                                  └──► [Gui_Zalo]            HTTP Request → Zalo (Lab D, nếu còn giờ)
```

### 🗣 Lời thoại: bốn chỗ khác slide (2 phút)

> Sơ đồ của mình khác slide bốn chỗ, và mỗi chỗ có lý do.
>
> **Một: không dùng Google Form.** n8n **không có** trigger "khi có người nộp Google Form". Muốn dùng Google Form phải đi đường vòng: Google Form ghi vào Sheet, rồi n8n canh Sheet đó. Trên lớp mình dùng **form của chính n8n** vì nó chắc chắn chạy cho cả lớp. Ngoài đời chọn cái nào, lát nữa mình nói kỹ.
>
> **Hai: không "lưu trữ đôi".** Slide ghi Sheets và Airtable. Lớp mình chỉ lưu **Google Sheets**, như đã nói ở slide 9. Bù lại, Sheets của mình có **chống trùng**.
>
> **Ba: nối song song từ một chỗ.** Slide vẽ một hàng dọc. Nếu nối Gmail **sau** Google Sheets, các bạn nhớ Buổi 1 không? `$json` là dữ liệu của node **ngay trước**. Node ngay trước Gmail là Google Sheets, và kết quả của nó có thể khác dữ liệu mình cần, `$json.email` có thể sai hoặc trống. Nên mình cho **mọi nhánh mọc ra từ `Chuan_Hoa`**. Mỗi nhánh nhận cùng một dữ liệu sạch, viết `$json` là đúng.
>
> **Bốn: thêm báo tin cho shop.** Slide chỉ báo cho khách qua email. Shop cũng cần biết "có khách mới": mình thêm Telegram nhắn riêng, Telegram vào **nhóm** của shop, và nếu còn giờ, **Zalo**.
>
> Và các bạn thấy tên node: `Form_DangKy`, `Chuan_Hoa`, `Luu_Sheets`. Từ hôm nay mình **đặt tên node theo việc nó làm**. Workflow dài thì nhìn tên là hiểu, và gọi `$('Chuan_Hoa')` cũng dễ đọc hơn `$('Edit Fields1')`.

### 🗣 Ngoài đời: form n8n hay Google Form? (1 phút, nói chủ động)

Học viên lớp đầu đã hỏi: *"Form n8n ngoài đời dùng làm gì? Thay bằng Google Form thì sao?"* và góp ý chung: **muốn học công cụ hay dùng ngoài đời thật**. Nên nói chủ động, đừng đợi hỏi. Trễ giờ thì chỉ chiếu trang 6, đọc một câu chốt, phần còn lại để học viên đọc Phụ lục B.

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_BangChieu.pdf` → **trang 6** (Ngoài đời: chọn form nào)

> Chắc nhiều bạn đang nghĩ: ngoài đời ai dùng form n8n, ai cũng dùng Google Form. Đúng, **khách hàng** thì quen Google Form hơn. Vậy mỗi cái dùng lúc nào?
>
> **Google Form mạnh ở chỗ:** miễn phí, đẹp, khách quen, và **tự lưu câu trả lời vào Google Sheet kể cả khi n8n đang tắt**. Không mất đơn nào. Nối với n8n bằng trigger "có dòng mới trong Sheet", n8n hỏi Sheet mỗi phút một lần, nên chậm khoảng một phút. Cách này chạy được ngay trên n8n cài ở máy, chính là bài về nhà số 2.
>
> **Form n8n mạnh ở chỗ:** nộp xong là workflow chạy **ngay lập tức**, không qua Google, và làm được việc Google Form không làm được: **trả kết quả ngay trên màn hình** sau khi nộp. Ngoài đời người ta dùng nó cho **form nội bộ**: nhân viên báo cáo cuối ngày, đề xuất mua hàng, báo sự cố, xin nghỉ phép, nộp xong là sếp nhận Telegram để duyệt. Hoặc dùng làm "nút bấm có ô nhập" cho workflow: dán link bài viết, bấm gửi, AI tóm tắt.
>
> Cái giá: form n8n chỉ sống khi n8n sống, và muốn người ngoài điền thì n8n phải có địa chỉ công khai (Buổi 5).
>
> **Câu chốt:** *khách bên ngoài → Google Form; việc nội bộ cần chạy ngay → form n8n.* Còn phần xử lý phía sau, `Chuan_Hoa`, Google Sheets, Telegram, Gmail, thì **y hệt nhau**. Hôm nay học trên form n8n vì nó chắc chắn chạy cho cả lớp; về nhà đổi cái cổng vào thành Google Form là xong.

🖥 **Tùy chọn (nếu đã làm sẵn bài 2 `02_PhanHoi` trên máy giảng viên và còn giờ):** điền Google Form trên điện thoại, chờ 1 phút, mở tab Executions cho lớp thấy workflow tự chạy. 2 phút, thuyết phục hơn mọi lời giải thích. Lấy giờ từ phần ⏩ Co giãn của Lab A.

### ⚠ Hiệu chỉnh / lưu ý

- "**Song song**" trong n8n nghĩa là các nhánh **cùng nhận một dữ liệu** trong **một lần chạy**, không phải chạy cùng một giây. n8n chạy lần lượt từng nhánh, thường từ nhánh **trên cùng** xuống. Nếu cần "lưu xong mới gửi email", phải nối tiếp (và dùng `$('Chuan_Hoa')`). Hôm nay không cần thứ tự.
- Học viên hỏi "một nhánh lỗi thì nhánh khác có chạy không?": mặc định một node lỗi là **cả lần chạy dừng**, các nhánh chưa chạy sẽ không chạy. Buổi 6 học cách xử lý lỗi.

### ➡ Chuyển ý

> Bắt đầu từ cái cổng vào: form.

---

## SLIDE 16 · Hướng dẫn thực hành 01: Bắt dữ liệu Form và chuẩn hóa (Lab A)

| ⏱ 01:24–01:44 (20 phút) | Màn hình: n8n (zoom 125–150%) | Loại: **thực hành, làm cùng từng bước** |
| --- | --- | --- |

**Trên slide có gì:** "HƯỚNG DẪN THỰC HÀNH 01 · Bắt Dữ Liệu Form & Chuẩn Hóa". **BƯỚC 1 · Kích Hoạt Webhook / Form**: *Lấy Test URL: Gửi một bản ghi thử nghiệm từ Form. Đọc Output: Kiểm tra schema JSON trả về trên Canvas.* **BƯỚC 2 · Xử Lý Edit Fields**: *Đổi tên trường: Họ và Tên thành fullName. Thêm timestamp: Đính kèm thời điểm xử lý chính xác.*

**Mục tiêu:** học viên dựng được form, gửi thử bằng Test URL, đọc payload; dựng `Chuan_Hoa` ra đúng 7 trường sạch.

**Câu chốt phải thuộc:** *"Gửi thử một lần, rồi làm việc trên dữ liệu thật. Không đoán tên trường."*

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_PhuLucF_LoiThuongGap.pdf` → mục **Lỗi trong Lab A: Form và Chuan_Hoa**
> Mở sẵn. Từ 3 bạn trở lên cùng một lỗi thì chiếu mục này cho cả lớp.
>
> 📂 **GỬI RIÊNG:** `B2_PhuLucE_HuongDan_Lab_02DangKy.pdf` → **Bước 4, 5** cho bạn bị tụt lại.

**Kết quả cuối Lab A:**

```text
[Form_DangKy] ──1 item──► [Chuan_Hoa]
                            fullName  = "Nguyễn Thị Lan"
                            email     = "lan.nguyen@gmail.com"
                            phone     = "0901234567"
                            sanPham   = "Bộ ấm trà"
                            ngayUuDai = "2026-12-05"
                            createdAt = "2026-11-27T14:05:11.000+07:00"
                            trangThai = "Mới"
```

**Bảng nhịp Lab A:**

| Bước | Nội dung | Phút | Mốc kết thúc |
| --- | --- | --- | --- |
| A | Tạo workflow `02_DangKy` | 1 | 01:25 |
| B | Node form: tiêu đề, 6 ô | 6 | 01:31 |
| C | Gửi thử bằng Test URL, đọc payload | 3 | 01:34 |
| D1 | `Chuan_Hoa`: 7 trường bằng kéo thả | 5 | 01:39 |
| D2 | Nâng cấp: viết hoa tên, chữ thường email, chỉ giữ số | 4 | 01:43 |
| E | Execute step, kiểm tra, lưu | 1 | 01:44 |

### Bước A · Tạo workflow (1 phút)

🖥 Overview → **Create workflow** → đổi tên `02_DangKy` → **Ctrl + S**.

✅ Canvas trống, tên `02_DangKy`.

### Bước B · Node form (6 phút)

🖥 Thao tác:

1. Bấm **Add first step** → chọn **On form submission**.
2. **Form Title:** `Đăng ký nhận ưu đãi Lá Nhỏ Store`
3. **Form Description:** `Để lại thông tin, Lá Nhỏ gửi bạn mã giảm 10% cho lần mua đầu.`
4. **Form Elements** → **Add Form Element**, tạo lần lượt 6 ô:

| Field Label (khách nhìn thấy) | Element Type | Required |
| --- | --- | --- |
| `Họ` | Text | Bật |
| `Tên` | Text | Bật |
| `Email` | Email | Bật |
| `Số điện thoại` | Text | Tắt |
| `Sản phẩm quan tâm` | Dropdown List, 4 lựa chọn: `Bình gốm men lam`, `Bộ ấm trà`, `Trà lá xanh`, `Hộp quà tặng` | Bật |
| `Ngày nhận ưu đãi` | Date | Bật |

5. Đóng cửa sổ node. Đổi tên node thành **`Form_DangKy`** (bấm chuột phải vào node → **Rename**, hoặc chọn node rồi nhấn **F2**) `[chưa kiểm chứng: phím F2]`.

🗣 *"Nhãn ô mình viết **có dấu**, vì khách là người Việt. Nhưng nhớ: **nhãn này cũng chính là tên trường** trong dữ liệu. Đã đặt rồi thì đừng đổi tùy tiện, đổi nhãn là mọi biểu thức phía sau gãy. Slide 19 mình cho các bạn xem tận mắt."*

🗣 *"Số điện thoại mình để **không bắt buộc**, vì có khách không muốn để lại số. Nên lát nữa phải xử lý trường hợp **trống**."*

⚠ Dropdown: mỗi lựa chọn là một ô **Option** riêng (bấm **Add Field Option** cho từng cái) `[chưa kiểm chứng tên nút]`. Đừng gõ cả 4 lựa chọn vào một ô.

⚠ Gõ nhãn **đúng chính tả, đúng hoa thường** như bảng: cả lớp cùng tên trường thì giảng viên mới chữa lỗi chung được.

✅ Node `Form_DangKy` có đủ 6 ô. Gõ XONG.

### Bước C · Gửi thử bằng Test URL, đọc payload (3 phút)

🖥 Thao tác:

1. Mở node `Form_DangKy`, bấm **Execute step**. Trang form mở ở tab mới (nếu không tự mở: copy **Test URL** ở đầu cửa sổ node, dán vào tab mới) `[chưa kiểm chứng]`.
2. Điền **lộn xộn có chủ đích**, như giảng viên: Họ `  nguyễn` · Tên `thị LAN ` · Email: **email của chính bạn**, gõ có chữ hoa · Số điện thoại `090.123.4567` · chọn sản phẩm · chọn ngày.
3. **Submit**. Quay lại n8n: OUTPUT của node form có **1 item**. Xem bằng **JSON**.

🗣 *"Test URL là địa chỉ **chạy thử**: chỉ sống khi mình vừa bấm Execute, nhận **một** lần gửi rồi thôi. Còn **Production URL** là địa chỉ **chạy thật**, dùng khi đã Publish. Buổi 5 mình học kỹ hai loại này."*

🗣 *"Dữ liệu y nguyên những gì mình gõ, kể cả khoảng trắng. Đây là slide 16 bước 1: 'Đọc Output, kiểm tra schema JSON trả về'. Chọn **Schema** sẽ thấy danh sách tên trường."*

⚠ **Form mở bằng `localhost`**: chỉ máy bạn mở được. Gửi link cho bạn bên cạnh, điện thoại, hay khách là **không mở được**. Nhắc lại slide 9 Buổi 1: muốn khách bên ngoài điền, cần Cloud (Buổi 5).

⚠ Lỡ đóng tab form trước khi gửi: bấm **Execute step** lại.

✅ OUTPUT có đủ 6 trường đúng tên, cộng `submittedAt`, `formMode`. Gõ XONG.

### Bước D1 · `Chuan_Hoa`: 7 trường bằng kéo thả (5 phút)

🖥 Thao tác:

1. Bấm `+` sau `Form_DangKy` → **Edit Fields (Set)**. Đổi tên node: **`Chuan_Hoa`**.
2. Mode **Manual Mapping**. **Include Other Input Fields: để tắt.**
3. Thêm 7 trường. Với 6 trường đầu: gõ **Name**, chọn **Type**, rồi **kéo** trường tương ứng từ cột INPUT thả vào ô **Value**.

| Name | Type | Value (bản đầu, kéo thả) |
| --- | --- | --- |
| `fullName` | String | Kéo `Họ`, gõ **một dấu cách**, kéo `Tên` → `{{ $json['Họ'] }} {{ $json['Tên'] }}` |
| `email` | String | Kéo `Email` → `{{ $json.Email }}` |
| `phone` | String | Kéo `Số điện thoại` → `{{ $json['Số điện thoại'] }}` |
| `sanPham` | String | Kéo `Sản phẩm quan tâm` → `{{ $json['Sản phẩm quan tâm'] }}` |
| `ngayUuDai` | String | Kéo `Ngày nhận ưu đãi` → `{{ $json['Ngày nhận ưu đãi'] }}` |
| `createdAt` | String | Chuyển **Expression**, gõ `{{ $now.toISO() }}` |
| `trangThai` | String | Để **Fixed**, gõ `Mới` |

4. Bấm **Execute step**.

🗣 *"Các bạn thấy n8n **tự viết ngoặc vuông** cho trường có dấu: `$json['Họ']`. Mình không phải nhớ cú pháp."*

🗣 *"`fullName` là **hai biểu thức đứng cạnh nhau**, giữa là một dấu cách gõ tay. Ô Value ghép mọi thứ thành một chuỗi."*

🗣 *"`trangThai` là chữ cố định `Mới`, nên để **Fixed**. `createdAt` là giờ hiện tại, nên **Expression**. Buổi 1 các bạn đã phân biệt hai chế độ này. `toISO()` cho ra giờ **chuẩn ISO**, máy đọc không nhầm."*

⚠ `createdAt` ra đuôi **`-05:00`** (hoặc múi giờ khác `+07:00`): n8n trên máy đang chạy theo **múi giờ mặc định của n8n**, không phải giờ Việt Nam. Trên lớp **không sửa**, chỉ nói: *"Giờ vẫn đúng thời điểm, chỉ ghi theo múi giờ khác. Buổi 6 mình chỉnh múi giờ."* Ai muốn sửa ngay: mở **Settings** của workflow (menu `...` → Settings) → **Timezone** → `Asia/Ho_Chi_Minh` (+07:00) → Save `[chưa kiểm chứng tên mục trên 2.48.7]`.

⚠ Kéo thả xong mà ô hiện chữ đỏ hoặc ô không đổi màu: ô đang ở **Fixed**, bấm **Expression**. Thường kéo thả tự chuyển sang Expression.

⚠ **Bẫy lớn: thả nhầm ô.** Thả vào ô **Name** thay vì ô **Value**. Kiểm tra: ô Name phải là chữ thường như `phone`, không có `{{ }}`.

✅ OUTPUT có đúng 7 trường; **không còn** `submittedAt`, `formMode` (vì Include Other Input Fields đang tắt). Gõ XONG.

### Bước D2 · Nâng cấp: làm sạch thật sự (4 phút)

🗣 *"OUTPUT bây giờ mới là **đổi tên**, chưa **làm sạch**: tên vẫn chữ thường, số vẫn có dấu chấm. Mình sửa ba ô. Gõ chậm, so từng ký tự với màn hình."*

🖥 Sửa Value của ba trường:

| Name | Value mới |
| --- | --- |
| `fullName` | `{{ ($json['Họ'] + ' ' + $json['Tên']).trim().toTitleCase() }}` |
| `email` | `{{ $json.Email.trim().toLowerCase() }}` |
| `phone` | `{{ ($json['Số điện thoại'] \|\| '').replace(/\D/g, '') }}` |

Đọc từng biểu thức bằng lời, **không cần học thuộc**:

| Đoạn | Đọc là |
| --- | --- |
| `$json['Họ'] + ' ' + $json['Tên']` | Ghép Họ, một dấu cách, Tên |
| `.trim()` | Cắt khoảng trắng thừa ở **hai đầu** |
| `.toTitleCase()` | Viết hoa chữ cái đầu mỗi từ (hàm có sẵn của n8n) |
| `.toLowerCase()` | Đổi hết sang chữ thường |
| `\|\| ''` | Nếu **trống** thì dùng chuỗi rỗng thay vào, để bước sau không lỗi |
| `.replace(/\D/g, '')` | Xóa **mọi ký tự không phải chữ số**: dấu chấm, dấu cách, gạch ngang, ngoặc |

🗣 *"Đoạn `/\D/g` trông như mật mã. Các bạn chỉ cần nhớ nó nghĩa là '**mọi thứ không phải chữ số**'. Đây là cách viết của JavaScript; Buổi 3 các bạn viết JavaScript nhiều hơn."*

🗣 *"Còn `|| ''` là **phao cứu sinh**: khách bỏ trống số điện thoại thì vẫn chạy tiếp, chỉ để trống. Không có phao, luồng có thể dừng giữa chừng. Đây là lỗi 'giá trị rỗng' ở slide 19."*

🖥 Bấm **Execute step**. So OUTPUT trước và sau: `Nguyễn Thị Lan`, `0901234567`, email chữ thường.

⚠ Dòng xem trước dưới ô báo lỗi cú pháp: thường thiếu dấu ngoặc `)` hoặc dấu `'`. Đếm ngoặc: mỗi `(` phải có một `)`.

⚠ `toTitleCase()` với chữ có dấu tiếng Việt cho kết quả lạ (ví dụ `NguyễN`) `[chưa kiểm chứng trên 2.48.7]`: bỏ `.toTitleCase()`, giữ `.trim()`. Báo lớp: *"Không phải hàm nào cũng hiểu tiếng Việt. Kiểm tra OUTPUT, đừng tin mù quáng."*

✅ OUTPUT sạch như khung "Kết quả cuối Lab A". Gõ XONG.

### Bước E · Kiểm tra và lưu (1 phút)

🖥 Nhấn **Ctrl + S**. Đóng cửa sổ node. Canvas có hai node nối nhau.

🗣 *"Slide 16 bước 2 có 'đổi tên trường' và 'thêm timestamp'. Mình đã làm cả hai, cộng thêm ba việc làm sạch. Đây là toàn bộ phần **Transform** của hôm nay."*

### ⏩ Co giãn

- **Trễ ở mốc 01:39:** bỏ D2 trên lớp, chỉ sửa ô `phone` (quan trọng nhất). Hai ô kia giao về nhà.
- **Dư giờ:** thử thách cho học viên nhanh:

| 💥 Làm | Quan sát | Bài học |
| --- | --- | --- |
| Thêm trường `maKhach` = `LN-{{ $json['Số điện thoại'].replace(/\D/g, '') }}` | `LN-0901234567` | "Ghép chuỗi thông minh" slide 6 |
| Bật Include Other Input Fields, Execute step | OUTPUT có thêm cả trường cũ có dấu | Vì sao tắt để sổ gọn |
| Gõ `{{ $json.Số điện thoại }}` (không ngoặc vuông) | Lỗi cú pháp | Vì sao cần ngoặc vuông |
| Bấm Execute workflow, gửi form lần 2 **bỏ trống** số điện thoại | `phone` là chuỗi rỗng, luồng vẫn chạy | Phao `\|\| ''` |

---

## SLIDE 17 · Hướng dẫn thực hành 02: Ghi đồng thời Sheets và Airtable (Lab B)

| ⏱ 01:44–01:56 (12 phút) | Màn hình: n8n + Google Sheet | Loại: **thực hành** (học viên làm theo) |
| --- | --- | --- |

**Trên slide có gì:** "HƯỚNG DẪN THỰC HÀNH 02 · Ghi Đồng Thời Sheets & Airtable". **BƯỚC 3 · Append Google Sheets**: *Operation: Chọn chế độ Append row. Mapping: Kéo thả biến từ node Edit Fields vào cột.* **BƯỚC 4 · Create Record Airtable**: *Chọn Base & Table: Trỏ chính xác vào CRM khách hàng. Đồng bộ song song: Hoàn tất trong cùng một lần kích hoạt.*

**Mục tiêu:** học viên ghi được một dòng vào Google Sheets bằng **Append** (C trong CRUD); biết có hai cách mapping; làm được **chống trùng** bằng **Append or Update** với cột khóa `email`.

**Câu chốt phải thuộc:** *"Đặt tên trường trùng tên cột thì n8n tự khớp. Có cột khóa thì khách đăng ký mấy lần sổ vẫn một dòng."*

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_PhuLucF_LoiThuongGap.pdf` → mục **Lỗi trong Lab B: Google Sheets**
> Chiếu khi nhiều bạn gặp lỗi không thấy file, lỗi 403, lỗi cột.

**Bảng nhịp Lab B:**

| Bước | Nội dung | Phút | Mốc kết thúc |
| --- | --- | --- | --- |
| F | Node `Luu_Sheets`: Append Row, map từng cột | 6 | 01:50 |
| G | Map Automatically: chỉ nói, không làm | 1 | 01:51 |
| H | Chống trùng: Append or Update, so khớp theo `email` | 5 | 01:56 |

### 🗣 Lời thoại mở (20 giây)

> Slide ghi "ghi đồng thời Sheets và Airtable". Lớp mình chỉ ghi **Google Sheets**, lý do mình nói ở slide 9. Nhưng mình làm Sheets **kỹ hơn** slide: không chỉ thêm dòng, mà còn **chống trùng**.

### Bước F · Node `Luu_Sheets` (6 phút)

🖥 Thao tác (học viên làm cùng):

1. Rê chuột vào `Chuan_Hoa`, bấm `+` bên phải → gõ `google sheets` → chọn **Google Sheets** → Actions: **Append row in sheet**. Node mở ra với **Resource: Sheet Within Document**, **Operation: Append Row** đã chọn sẵn, giữ nguyên (đã đối chiếu trên 2.48.7, 30/11/2026).
2. **Credential:** `GoogleSheets_LaNho`.
3. **Document:** From list → `LaNho_KhachHang`. **Sheet:** From list → `DangKy`.
4. **Mapping Column Mode:** **Map Each Column Manually**. n8n đọc hàng 1 và hiện 7 ô theo đúng 7 tiêu đề cột.
5. Kéo từng trường từ INPUT (dữ liệu của `Chuan_Hoa`) vào ô cùng tên: `fullName` → `fullName`, ...
6. Đổi tên node: **`Luu_Sheets`**. Bấm **Execute step**.
7. Mở tab Google Sheet: có **một dòng mới**.

🗣 *"Các bạn thấy n8n **tự đọc** được 7 cột từ **hàng tiêu đề**. Hàng 1 của Sheet chính là schema, 'danh sách cột' ở slide 4. Hàng 1 sai chính tả là mapping sai."*

🗣 *"Đây là bước 3 trên slide: Append, kéo thả biến vào cột. Là thao tác **C** trong CRUD: Create, thêm vào **cuối** sổ."*

⚠ **Lỗi 403 ở ô Document hoặc ô Sheet** (*"Could not load list · 403 - Forbidden"*, kèm *"Google Drive API / Google Sheets API has not been used in project..."*): project của lớp thiếu API. Mỗi ô hỏi Google qua một API khác: ô **Document** (danh sách file) dùng **Drive API**, ô **Sheet** (danh sách tab) dùng **Sheets API**. Ô trên chạy được, ô dưới vẫn có thể lỗi. Học viên **không tự sửa được**: giảng viên bật đúng API có tên trong thông báo trên project lớp, chờ 1–2 phút, học viên đóng mở lại node. Lỗi này **cả lớp gặp cùng lúc**; đã chặn trước bằng bước kiểm tra ở Phần 0.5. 🗣 *"Đọc kỹ tên API trong thông báo. Ô trên chạy được không có nghĩa là mọi thứ đã đủ."*

⚠ Không thấy `LaNho_KhachHang` trong danh sách: Sheet tạo ở **tài khoản Google khác** với tài khoản đã Sign in trong credential.

⚠ Không thấy 7 ô: tab không phải `DangKy`, hoặc hàng 1 trống.

⚠ Lỗi *"insufficient permission"*: lúc Sign in đã **bỏ tick** một quyền. Mở credential, Sign in with Google lại, tick đủ.

✅ Sheet có dòng `Nguyễn Thị Lan`, số `0901234567` **còn số 0 đầu**, ngày `2026-12-05`. Gõ XONG.

### Bước G · Map Automatically (1 phút, chỉ nói)

🗣 *"Ô Mapping Column Mode còn một lựa chọn: **Map Automatically**. n8n tự ghép trường `phone` vào cột `phone` vì tên **trùng từng chữ**. Đây là phần thưởng của việc đặt tên cẩn thận ở `Chuan_Hoa`. Nhược điểm: lệch một chữ là trường đó bị bỏ qua lặng lẽ, không báo lỗi. Người mới dùng Map Each Column Manually để nhìn thấy từng cột. Ai thích thì về nhà thử."*

### Bước H · Chống trùng bằng Append or Update (5 phút)

🗣 *"Bấm Execute lần nữa là sổ có **hai dòng chị Lan**. Ngoài đời đây là chuyện hằng ngày: khách bấm gửi hai lần, tuần sau đăng ký lại. Mình chữa."*

🖥 Thao tác:

1. Mở `Luu_Sheets`, đổi **Operation** sang **Append or Update Row** (trong danh sách Actions tên là *Append or update row in sheet*). Trên canvas node hiện chữ `appendOrUpdate: sheet` (đã thấy 30/11/2026).
2. **Column to match on:** chọn `email`.
3. Kiểm tra lại mapping 7 cột (kéo lại nếu ô trống).
4. Ngoài canvas bấm **Execute workflow** → form mở → điền **cùng email** như lần đầu, nhưng **đổi số điện thoại** thành `0988 777 666` → Submit.
5. Mở Sheet: **không** có dòng mới; dòng cũ của email đó đã đổi số thành `0988777666`.

🗣 *"n8n tìm trong cột `email` xem có ai trùng chưa. **Có** rồi thì **sửa** dòng đó (U). **Chưa** có thì **thêm** dòng mới (C). Đây là câu 'dòng nào?' của slide 8, trả lời bằng cột khóa `email`."*

🗣 *"Vì sao chọn `email` mà không chọn `fullName`? Hai chị tên Lan khác nhau thì bị gộp làm một. Cột khóa phải **mỗi người một giá trị**. Và đây là lý do `Chuan_Hoa` đổi email về **chữ thường**: `Lan@Gmail.com` và `lan@gmail.com` phải là một người."*

⚠ Thêm dòng mới thay vì sửa: email lần hai khác lần một (dấu cách, chữ hoa chưa làm sạch), hoặc chưa chọn Column to match on.

✅ Sheet vẫn một dòng cho email đó, số điện thoại đã đổi. Gõ XONG.

### ⏩ Co giãn

- **Trễ ở mốc 01:50:** Bước H giảng viên làm, học viên xem; làm ở nhà theo Phụ lục E bước 7.
- **Dư giờ, CRUD trọn vòng** (giảng viên làm, học viên nhanh làm theo): workflow thử `02_CRUD_Thu`, trigger bấm tay:

| Node | Thao tác | Cấu hình | CRUD |
| --- | --- | --- | --- |
| Tim_Khach | Google Sheets: Get row(s) in sheet | Filters: cột `email` = `email-cua-ban@gmail.com` | **R** |
| Danh_Dau | Google Sheets: Update row in sheet | Column to match on: `email`; `email` = `{{ $json.email }}`; `trangThai` = `Đã liên hệ` | **U** |

`[chưa kiểm chứng: tên ô Filters của Get row(s) trên 2.48.7]`

---

## SLIDE 18 · Tương tác tự động: Cá nhân hóa email xác nhận (Lab C)

| ⏱ 01:56–02:10 (14 phút) | Màn hình: n8n + Telegram (cá nhân + nhóm) + Gmail | Loại: **thực hành** (học viên làm theo) |
| --- | --- | --- |

**Trên slide có gì:** "TƯƠNG TÁC TỰ ĐỘNG · Cá Nhân Hóa Email Xác Nhận". **Động Hóa Email Đích**: Lấy trực tiếp từ trường người gửi nhập. **Mẫu HTML Chuyên Nghiệp**: Chèn tên riêng và nội dung xác nhận. **Gửi Ngay Tức Thời**: Hoàn thành quy trình khép kín sau 2s.

**Mục tiêu:** học viên thêm ba nhánh báo tin: Telegram riêng cho chủ shop, **Telegram vào nhóm** của shop, **Gmail** cá nhân hóa cho khách; chạy trọn luồng bằng form thật; hiểu "động hóa" = lấy từ dữ liệu, không gõ cứng; hiểu **Chat ID cho biết gửi cho ai**: đổi Chat ID là đổi người nhận.

**Câu chốt phải thuộc:** *"Ô nào thay đổi theo từng khách thì là Expression. Ô nào giống nhau cho mọi khách thì là Fixed. Muốn gửi cho ai khác, chỉ đổi Chat ID."*

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_PhuLucL_Nhom_Telegram_Zalo.pdf` → mục **Telegram: gửi vào nhóm**
> Gửi vào nhóm chat lớp ngay đầu Lab C, để ai chậm tự làm theo.

**Bảng nhịp Lab C:**

| Bước | Nội dung | Phút | Mốc kết thúc |
| --- | --- | --- | --- |
| I | Node `Bao_Telegram`: nhắn riêng cho chủ shop | 3 | 01:59 |
| I2 | Node `Bao_Nhom_Telegram`: tạo nhóm, thêm bot, lấy Chat ID nhóm, gửi | 5 | 02:04 |
| J | Node `Gui_Email` | 3 | 02:07 |
| K | Chạy trọn luồng bằng form mới | 2 | 02:09 |
| L | Lưu, tải file JSON | 1 | 02:10 |

### Bước I · Node `Bao_Telegram` (3 phút)

🖥 Thao tác:

1. `+` từ `Chuan_Hoa` → **Telegram** → **Send a text message**.
2. Credential **`Telegram_LaNho`** (Buổi 1). **Chat ID**: dãy số của bạn (giống Buổi 1).
3. **Text** chuyển **Expression**, gõ (xuống dòng bằng Enter). Giảng viên dán sẵn đoạn này vào nhóm chat lớp:

```text
Lá Nhỏ: khách mới đăng ký ưu đãi
Tên: {{ $json.fullName }}
SĐT: {{ $json.phone }}
Quan tâm: {{ $json.sanPham }}
Nhận ưu đãi ngày: {{ DateTime.fromISO($json.ngayUuDai).toFormat('dd/MM/yyyy') }}
```

4. Đổi tên: **`Bao_Telegram`**. Execute step. Điện thoại rung.

🗣 *"Credential Buổi 1, hôm nay dùng lại **không cần làm gì thêm**: tạo một lần, dùng nhiều nơi."*

🗣 *"Dòng cuối là quy tắc slide 4: **sổ lưu ISO, người đọc thấy `dd/MM/yyyy`**."*

⚠ `Invalid DateTime`: `ngayUuDai` trống hoặc sai định dạng. Kiểm tra OUTPUT `Chuan_Hoa`.

✅ Telegram nhận tin có tên đã viết hoa, số đã sạch, ngày kiểu Việt Nam. Gõ XONG.

### Bước I2 · Node `Bao_Nhom_Telegram`: gửi vào nhóm (5 phút)

🗣 *"Ngoài đời, shop không báo riêng cho một người. Shop có một **nhóm** 'Đơn hàng', cả đội cùng thấy. Telegram làm được việc này với **đúng con bot của Buổi 1**. Chỉ đổi một thứ: **Chat ID**."*

🖥 Thao tác (học viên làm trên Telegram điện thoại hoặc máy tính):

1. Telegram → **Nhóm mới** (New Group) → tên `Lá Nhỏ · Đơn hàng` → thêm **con bot của bạn** (gõ username bot, ví dụ `@LaNho_ten_bot`) → Tạo.
2. Mở thông tin nhóm → **Quản trị viên** (Administrators) → **Thêm quản trị viên** → chọn bot → Lưu. (Giảng viên đã thử 30/11/2026: bot làm quản trị viên thì gửi được ổn định.)
3. Gửi một tin bất kỳ trong nhóm, ví dụ `chào bot`.
4. **Lấy Chat ID của nhóm** (số **âm**), cách dễ nhất: mở **Telegram Web** (`web.telegram.org`) trên máy tính, bấm vào nhóm, nhìn **đuôi địa chỉ trên thanh trình duyệt**: dãy số sau dấu `#`, có dấu trừ, ví dụ `#-1001234567890` → Chat ID là `-1001234567890` `[chưa kiểm chứng trên mọi phiên bản Telegram Web; cách dự phòng trong Phụ lục L]`.
5. Trong n8n: chọn node `Bao_Telegram`, **Ctrl + C**, **Ctrl + V** → node mới. Nối từ `Chuan_Hoa`. Đổi **Chat ID** thành số âm vừa lấy. Đổi tên: **`Bao_Nhom_Telegram`**.
6. Execute step. Tin hiện trong nhóm.

🗣 *"Cùng bot, cùng nội dung, chỉ khác Chat ID. **Token cho biết bot nào gửi; Chat ID cho biết gửi cho ai.** Chat ID của người là số dương, của nhóm là số âm."*

⚠ Lỗi `chat not found`: Chat ID nhóm thiếu dấu trừ, hoặc bot chưa ở trong nhóm.

⚠ Lỗi kiểu *"group chat was upgraded to a supergroup chat"*: nhóm vừa được Telegram nâng cấp (thường khi đổi cài đặt, thêm quản trị viên), Chat ID **đổi** sang dạng `-100...`. Lấy lại Chat ID.

⚠ **Không** dùng cách mở `api.telegram.org/bot<TOKEN>/getUpdates` trên màn hình chia sẻ: đường link có token. Giảng viên chỉ dùng cách đó trên máy mình, không chiếu.

✅ Tin báo khách mới hiện trong nhóm `Lá Nhỏ · Đơn hàng`. Gõ XONG.

### Bước J · Node `Gui_Email` (3 phút)

🖥 Thao tác:

1. `+` từ `Chuan_Hoa` → **Gmail** → **Send a message**. Node mở ra với **Resource: Message**, **Operation: Send** (đã đối chiếu 30/11/2026). Credential `Gmail_LaNho`.
2. **To:** `{{ $json.email }}` (Expression).
3. **Subject:** `Lá Nhỏ Store đã nhận đăng ký ưu đãi của bạn`
4. **Email Type:** HTML. **Message** (Expression), giảng viên dán sẵn vào nhóm chat lớp:

```html
<p>Chào <b>{{ $json.fullName }}</b>,</p>
<p>Cảm ơn bạn đã quan tâm <b>{{ $json.sanPham }}</b> của Lá Nhỏ Store.</p>
<p>Mã giảm 10% của bạn: <b>LANHO10</b>, dùng từ ngày <b>{{ DateTime.fromISO($json.ngayUuDai).toFormat('dd/MM/yyyy') }}</b>.</p>
<p>Hẹn gặp bạn,<br>Lá Nhỏ Store</p>
```

5. **Options → Add option → Append n8n Attribution**: tắt `[chưa kiểm chứng tên tùy chọn]`.
6. Đổi tên **`Gui_Email`**. **Execute step**. Mở hộp thư của **chính bạn**.

🗣 *"Ba thẻ của slide 18: **động hóa email đích**: ô To lấy `$json.email`, khách nào nhận email của khách đó. **Mẫu HTML**: `<b>` chữ đậm, `<p>` một đoạn. **Gửi ngay**: vài giây."*

🗣 *"Mã `LANHO10` là chữ cố định. Tên, sản phẩm mỗi khách một khác. Nhìn email là thấy chỗ nào Fixed, chỗ nào Expression."*

⚠ Báo đỏ **"Forbidden - perhaps check your credentials? (item 0)"** kèm *"**Gmail API** has not been used in project..."*: project chưa bật **Gmail API**. Credential **không sai**, đừng tạo lại. Giảng viên bật Gmail API, chờ 1–2 phút. 🗣 *"Dòng đầu bảo 'kiểm tra credential', dòng thứ hai mới nói nguyên nhân thật. Luôn đọc hết thông báo."*

⚠ Chỉ gửi thử tới **email của chính mình**. Email vào Thư rác: bình thường lần đầu. Gmail cá nhân có giới hạn số thư mỗi ngày.

✅ Hộp thư nhận email có tên riêng, ngày kiểu Việt Nam. Gõ XONG.

### Bước K · Chạy trọn luồng (2 phút)

🖥 Ngoài canvas bấm **Execute workflow** → form → điền khách **khác**: Họ `trần`, Tên `minh  khoa`, số `0912 345 678`, email **của bạn** thêm `+khoa` trước chữ @ (ví dụ `ten.ban+khoa@gmail.com`) → Submit.

🗣 *"**Một** lần khách gửi form: làm sạch, ghi Sheet, nhắn riêng, báo nhóm, gửi email. Năm việc, không ai chép tay."*

🗣 *"Mẹo `+khoa`: Gmail coi là **email khác** khi so trùng, nhưng thư vẫn về hộp thư của bạn."*

🖥 Tab **Executions**: chỉ thời gian chạy. 🗣 *"Slide 10 nói dưới 1 giây, slide 18 nói 2 giây. Đây là số thật trên máy các bạn."*

✅ Sheet thêm dòng `Trần Minh Khoa`, Telegram riêng + nhóm rung, email đến. Mọi node có dấu ✓ xanh. Gõ XONG.

### Bước L · Lưu và tải file (1 phút)

🖥 **Ctrl + S**. Menu `...` → **Download** → `02_DangKy.json`. 🗣 *"File không chứa token Telegram hay Client Secret. Đây là bài nộp."*

### ⏩ Co giãn

- **Trễ ở mốc 02:04 (chưa xong I2):** nhóm Telegram giảng viên làm, học viên làm ở nhà theo Phụ lục L.
- **Chưa có `Gmail_LaNho`:** làm Bước C slide 13 ngay (3 phút) rồi làm Bước J.
- **Mốc 02:10:** quyết định Lab D (Phần 0.7).

---

## LAB D · Gửi tin Zalo bằng HTTP Request (có điều kiện)

| ⏱ 02:10–02:16 (6 phút) | Màn hình: n8n + Zalo PC | Loại: **demo** của giảng viên; học viên đã có Zalo Bot thì làm theo |
| --- | --- | --- |

**Không có slide.** Chỉ làm khi đạt điều kiện ở mốc 02:10 (Phần 0.7). Không làm thì nói câu hứa Buổi 3 (Phần 0.4) và chuyển sang slide 19.

**Vì sao có phần này:** lớp đầu hỏi "gửi tin về Zalo được không" (Buổi 1) và muốn học công cụ dùng ngoài đời. Giảng viên đã thử thành công 30/11/2026.

**Mục tiêu:** học viên thấy tin Zalo đến thật; biết n8n **không có node Zalo**, dùng **HTTP Request** ("tự viết phiếu": địa chỉ, cách gửi, nội dung); biết vì sao chưa gửi vào nhóm Zalo.

**Câu chốt phải thuộc:** *"Không có node sẵn thì tự viết phiếu: địa chỉ, cách gửi, nội dung. Đổi Telegram sang Zalo chỉ là thêm một node cuối."*

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_BangChieu.pdf` → **trang 7** (Zalo: HTTP Request điền 3 thứ)
> Chiếu khi giải thích. Gửi `B2_PhuLucL_Nhom_Telegram_Zalo.pdf` vào nhóm lớp.

**Chuẩn bị (đã làm ở Phần 0.5):** Zalo Bot `Bot LaNho`, token và `chat_id` của giảng viên trong Notepad (không chiếu).

### 🗣 Lời thoại mở (30 giây)

> Buổi 1 có bạn hỏi gửi tin về Zalo được không. Mình hứa, và mình đã thử chạy thật. Năm phút này mình làm cho các bạn xem. Ai muốn tự làm thì về nhà làm theo Phụ lục L, khoảng 20 phút, bước tạo bot phải làm trên **điện thoại**.

### 🖥 Thao tác (4 phút)

1. `+` từ `Chuan_Hoa` → gõ `http` → **HTTP Request**. 🗣 *"n8n có node Telegram, Gmail, nhưng **không có node Zalo**. Gặp ứng dụng không có node, mình dùng node này."*
2. **Method:** `POST`.
3. **URL:** dán từ Notepad (**tắt chia sẻ màn hình hoặc che** lúc dán): `https://bot-api.zaloplatforms.com/bot<TOKEN>/sendMessage`.
4. **Send Body:** bật → **Body Content Type:** JSON → **Specify Body:** Using Fields Below.
5. Body Parameters: `chat_id` = mã của giảng viên (Fixed); `text` = Expression, cùng nội dung như `Bao_Telegram`.
6. Đổi tên **`Gui_Zalo`**. Execute step. Chiếu **Zalo PC**: tin đến.
7. Mở OUTPUT: `"ok": true`, `message_id`. 🗣 *"Zalo trả lời: nhận rồi. Sai thì `ok` là `false`, lý do ở ô `description`."*

🗣 *"Node Telegram là **mẫu phiếu có sẵn**. HTTP Request là **tự viết phiếu**: **địa chỉ** (URL, có chìa khóa bot trong đó, nên mình che), **cách gửi** (POST), **nội dung** (gửi cho ai: `chat_id`, gửi gì: `text`). Ứng dụng nào có API, viết đúng phiếu là n8n nói chuyện được. Buổi 3, 4 mình dùng node này nhiều."*

### 🗣 Ba điều cần biết (1 phút)

> **Một, người nhận phải nhắn bot trước**, bot mới có `chat_id` của họ.
>
> **Hai, nhóm Zalo chưa làm được.** Telegram gửi vào nhóm được, các bạn vừa làm. Zalo thì tính năng bot trong nhóm còn đang **thử nghiệm**, Zalo chưa mở cho mọi người. Khi mở, cách làm chỉ khác cái mã người nhận.
>
> **Ba, gói miễn phí:** tối đa 3 bot, mỗi bot 50 người dùng, 3.000 tin mỗi tháng. Đủ cho shop nhỏ báo nội bộ. Muốn nhắn tới **số điện thoại** khách thì là dịch vụ khác của Zalo (ZNS), có phí.

⚠ **Token Zalo nằm ngay trong URL**, không cất vào credential như Telegram: **file JSON tải về có chứa token**. Nói: *"Trước khi gửi file `02_DangKy.json` cho mình, ai đã làm nhánh Zalo thì xóa token trong URL đi."*

⚠ Học viên hỏi công cụ "tự động Zalo cá nhân": không phải API chính thức, vi phạm điều khoản, dễ khóa nick. Không hướng dẫn.

### ⏩ Co giãn

- Zalo không trả tin (mạng, Zalo lỗi): mở OUTPUT `ok: true` đã ghim từ lúc chuẩn bị + ảnh chụp tin đã nhận. Không sửa trước lớp.
- Học viên đã có Zalo Bot (tự làm trước): làm theo luôn, giảng viên không chờ.

---

## SLIDE 19 · Kinh nghiệm thực chiến: 3 lỗi phổ biến khi đồng bộ dữ liệu

| ⏱ 02:16–02:22 (6 phút) | Màn hình: slide 19 → n8n + Google Sheet (máy giảng viên) | Loại: **demo gây lỗi** (học viên xem) |
| --- | --- | --- |

**Trên slide có gì:** "KINH NGHIỆM THỰC CHIẾN · 3 Lỗi Phổ Biến Khi Đồng Bộ Dữ Liệu". **Sai Kiểu Trường (Type)**: Nhập chuỗi chữ vào cột số trong DB. **Giá Trị Rỗng (Null/Empty)**: Gây dừng luồng do thiếu trường bắt buộc. **Hết Hạn Token / Key**: Cần kiểm tra OAuth Token định kỳ.

**Mục tiêu:** học viên **thấy tận mắt** mỗi lỗi, biết đọc thông báo và biết sửa.

**Câu chốt phải thuộc:** *"Sai kiểu thì ép kiểu. Rỗng thì đặt phao. Hết hạn thì đăng nhập lại. Và luôn đọc hết thông báo lỗi."*

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_PhuLucF_LoiThuongGap.pdf` → mục **Ba lỗi của slide 19**
> Chiếu sau khi demo xong.

### 🗣 Lời thoại mở (15 giây)

> Hôm nay các bạn đã gặp lỗi thật rồi: lỗi 403 của Google. Giờ mình **cố ý gây** ba lỗi kinh điển nữa.

### Lỗi 1 · Sai kiểu: lỗi im lặng của Google Sheets (1,5 phút)

🖥 Mở `Luu_Sheets`, đổi **Sheet** sang tab **`DangKy_Thu`** (không định dạng cột phone). Execute step. Tab `DangKy_Thu`: cột phone hiện `901234567`, **mất số 0**.

`[chưa kiểm chứng: n8n 2.48.7 ghi giá trị theo kiểu nào mặc định. Nếu số 0 không mất, mở Options → Cell Format → chọn kiểu "để Google Sheets tự định dạng" rồi chạy lại. Thử trước buổi học.]`

🗣 *"n8n gửi đúng `0901234567`. Google Sheets thấy toàn chữ số thì tự đổi thành **số**, xóa số 0. **Không có báo lỗi đỏ.** Một tháng sau nhân viên gọi khách, không ai nghe máy. Airtable sẽ báo lỗi đỏ; Sheets âm thầm làm sai. Lỗi im lặng nguy hiểm hơn lỗi đỏ."*

🖥 Đổi Sheet về `DangKy`. **Cách chữa:** `phone` là String; cột phone, ngày định dạng **Văn bản thuần túy**; ghi xong **mở Sheet ra nhìn**.

### Lỗi 2 · Giá trị rỗng, do đổi nhãn form (2,5 phút)

🖥 Mở `Form_DangKy`, đổi nhãn `Số điện thoại` thành `SĐT`. Execute workflow, điền form **có** số điện thoại. `Chuan_Hoa`: `phone` **trống**. Telegram, Sheet: số điện thoại trống.

🗣 *"Khách **có** điền số. Nhưng đổi nhãn form là đổi tên trường. `Chuan_Hoa` vẫn tìm `$json['Số điện thoại']`: không thấy, ra rỗng. **Đổi nhãn form là gãy mapping.** Luồng vẫn chạy nhờ phao `|| ''`."*

🖥 Bỏ `|| ''` trong ô `phone` → Execute step → lỗi *"Cannot read properties of undefined (reading 'replace')"*. Đọc to. Trả lại phao, đổi nhãn về `Số điện thoại`.

**Cách chữa:** ô quan trọng bật **Required**; ô không bắt buộc đặt phao `|| ''`; đã map rồi thì **không đổi nhãn form**.

### Lỗi 3 · Thẻ Google bị thu hồi (2 phút)

🖥 Tab `myaccount.google.com/permissions` (tài khoản thử của giảng viên, mở sẵn) `[chưa kiểm chứng đường dẫn hiện tại]` → ứng dụng `n8n Lá Nhỏ (lớp MCI)` → **Xóa quyền truy cập**. Quay lại n8n, Execute step `Luu_Sheets` → lỗi đỏ, đọc to `[chưa kiểm chứng nội dung lỗi, thường có invalid_grant hoặc 401]`. Mở `GoogleSheets_LaNho` → **Sign in with Google** lại → xanh.

🗣 *"Mình vừa **thu hồi thẻ**, như lễ tân hủy thẻ phòng. Thẻ **hết hạn** cũng y vậy: hồ sơ ứng dụng ở chế độ Testing thì khoảng **7 ngày** thẻ Google hết hạn. Tuần sau thấy `invalid_grant`, đừng hoảng: Sign in lại. Workflow chạy thật cho doanh nghiệp thì phải có người kiểm tra; Buổi 6 mình làm workflow **tự báo lỗi** về Telegram."*

### ⏩ Co giãn

- **Thiếu giờ:** chỉ làm Lỗi 2. Lỗi 1, 3 nói miệng và chỉ vào Phụ lục F.
- Lỗi 3 không tiện làm (ngại mở trang tài khoản): tạo credential Telegram `Telegram_Sai` với token gõ bừa, đổi `Bao_Telegram` sang, Execute, đọc lỗi `Unauthorized`, đổi lại.

### ➡ Chuyển ý

> Ba lỗi này các bạn gặp lại suốt khóa, nhất là Buổi 3 với 50 đơn hàng có vài đơn lỗi cố ý. Giờ mình chốt buổi.

---

## SLIDE 20 · Tổng kết Buổi 02

| ⏱ 02:22–02:30 (8 phút) | Màn hình: slide 20 | Loại: tổng kết |
| --- | --- | --- |

**Trên slide có gì:** "TỔNG KẾT BUỔI 02". *Bài tập về nhà: Tạo kịch bản nhận phản hồi Google Form, ghi đồng thời vào Google Sheets & Airtable, sau đó tự động gửi thư cảm ơn qua Gmail.* · *Hỏi Đáp (Q&A) & Đánh Giá.*

**Mục tiêu:** củng cố 5 điểm; exit ticket; giao bài về nhà; gửi tài liệu; xem trước Buổi 3 (và lời hứa Zalo nếu chưa làm Lab D).

**Câu chốt phải thuộc:** *"Nhận, làm sạch, cất, báo. Bốn chữ này là xương sống của mọi workflow dữ liệu."*

### 🗣 Lời thoại: 5 điểm cần nhớ (2 phút)

> **Một. Data mapping** là chép phiếu: nguồn nói kiểu của khách, đích nói kiểu của máy. Ba việc: **đổi tên, đổi định dạng, thêm trường**.
>
> **Hai. Edit Fields** là bàn làm sạch, và với Google Sheets nó là **người gác cửa**: bỏ cái thừa; tên trường **trùng tên cột**; số điện thoại là **chữ**; ngày lưu **ISO**.
>
> **Ba. CRUD**: Create, Read, Update, Delete. **Update phải biết dòng nào**: cột khóa như `email`. **Append or Update** chống trùng.
>
> **Bốn. OAuth**: không đưa mật khẩu; Google cấp thẻ có quyền giới hạn và có hạn. Thiếu API thì lỗi 403: **đọc tên API trong thông báo**.
>
> **Năm. Một chỗ làm sạch, nhiều chỗ nhận.** Mọi nhánh mọc từ `Chuan_Hoa`. Muốn gửi cho ai khác: **đổi Chat ID**. Ứng dụng không có node: **HTTP Request**.

### ❓ Exit ticket (2 phút)

| # | Câu hỏi | Đáp án mong đợi |
| --- | --- | --- |
| 1 | Data mapping là gì? Ví dụ trong `02_DangKy` | Gán trường nguồn vào trường đích, đổi tên/định dạng. `Họ` + `Tên` → `fullName` |
| 2 | Vì sao `phone` là String và cột phone trên Sheet phải là Văn bản thuần túy? | Number mất số 0 đầu; Sheets tự đổi chuỗi toàn chữ số thành số mà không báo lỗi |
| 3 | Muốn sửa một khách trong Google Sheets, n8n cần biết gì? | Cột khóa (Column to match on), ví dụ `email` |
| 4 | Muốn tin Telegram vào nhóm thay vì nhắn riêng, đổi gì? | Đổi Chat ID sang Chat ID của nhóm (số âm); bot phải ở trong nhóm |
| 5 | Vì sao các nhánh nối từ `Chuan_Hoa`? | `$json` là node ngay trước; nối tiếp thì node sau nhận kết quả của node khác |

- Hỏi nhanh câu 2, 3, 5. Ai sai câu 2 hoặc 5: ghi tên, đầu Buổi 3 ôn 2 phút.

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_PhuLucG_TomTat_BaiVeNha.pdf` → mục **Bài về nhà**

### 🗣 Lời thoại: giao bài về nhà (1,5 phút)

> Bài về nhà có năm phần, mình gửi kèm PDF:
>
> **Một, bắt buộc.** Làm lại `02_DangKy` **một mình**: form, `Chuan_Hoa`, Sheets có chống trùng, Telegram riêng và nhóm, Gmail.
>
> **Hai, khuyến khích, đúng như slide.** Đổi cổng vào thành **Google Form**: Google Form ghi vào một Sheet, n8n canh Sheet đó, ghi sang tab khác, gửi thư cảm ơn. Slide có ghi Airtable, lớp mình bỏ. Cạm bẫy: **đừng ghi vào chính Sheet đang được theo dõi**, kẻo vòng lặp không dứt.
>
> **Ba, khuyến khích.** Tự tạo **Zalo Bot** và thêm nhánh `Gui_Zalo` theo **Phụ lục L**. Bước tạo bot làm trên **điện thoại**.
>
> **Bốn, tùy chọn.** Hôm nay các bạn dùng hồ sơ ứng dụng Google của lớp; mình đóng nó sau Buổi 4. Ai muốn dùng tiếp n8n trên máy với Google sau khóa học thì tự tạo theo **Phụ lục K**.
>
> **Năm, bắt buộc.** Tải `02_DangKy.json`, gửi cho mình. **Ai có nhánh Zalo: xóa token trong URL trước khi tải.**

**Nếu chưa làm Lab D, thay đoạn "Ba" bằng:** *"Zalo mình đã thử chạy rồi. Buổi 3 mình làm cùng nhau, vì Buổi 3 các bạn học node HTTP Request là thứ cần để gửi Zalo. Ai nóng lòng thì đọc trước Phụ lục L."*

### 🗣 Lời thoại: xem trước Buổi 3 và nhắc nhở (1 phút)

> Hôm nay mỗi lần chạy chỉ có **một** khách. Buổi 3, **50 đơn hàng** đọc từ Google Sheet đổ vào cùng lúc: n8n tự xử lý từng đơn, tính ship, hoa hồng, chia đơn VIP và đơn thường sang các nhánh. Có một đoạn **code** nhỏ, mình đưa mẫu.
>
> Nhắc: bật n8n trước giờ học **10 phút**. Thẻ Google hết hạn sau khoảng 7 ngày, đầu Buổi 3 có thể phải **Sign in with Google lại**. Vẫn **chưa** đăng ký n8n Cloud, trừ các bạn đang dùng Cloud vì không cài được n8n trên máy.

### 🖥 Thao tác: gửi tài liệu (trong lúc hỏi đáp)

| File | Nội dung |
| --- | --- |
| `B2_PhuLucB_CauHoiThuongGap.pdf` | Hỏi đáp |
| `B2_PhuLucD_ThuatNgu.pdf` | Thuật ngữ |
| `B2_PhuLucE_HuongDan_Lab_02DangKy.pdf` | Làm lại Lab từng bước (n8n trên máy) |
| `B2_PhuLucE2_Lab_02DangKy_Cloud.pdf` | Làm Lab trên n8n Cloud |
| `B2_PhuLucL_Nhom_Telegram_Zalo.pdf` | Nhóm Telegram, Zalo Bot |
| `B2_PhuLucF_LoiThuongGap.pdf` | Tự sửa lỗi |
| `B2_PhuLucG_TomTat_BaiVeNha.pdf` | Tóm tắt và bài về nhà |
| `B2_PhuLucK_KetNoiGoogle.pdf` | Tự tạo hồ sơ ứng dụng Google (tùy chọn) |
| `B2_BangChieu.pdf` | Các bảng đã chiếu |

### Hỏi đáp và đánh giá (1,5 phút)

> [!IMPORTANT]
> 📂 **MỞ FILE:** `B2_PhuLucB_CauHoiThuongGap.pdf` → nhóm: Form · Edit Fields · Google Sheets · Kết nối Google · Telegram và Zalo · Bảo mật

- Câu ngoài phạm vi: *"Câu này hay, mình ghi lại và trả lời ở nhóm lớp / buổi sau."*
- Gửi phiếu đánh giá (nếu học viện có).

### ⏩ Co giãn

- Thiếu giờ: exit ticket chỉ hỏi câu 2, 5; bài về nhà chỉ vào PDF.

---

# PHỤ LỤC

| Phụ lục | Nội dung | Dành cho | File PDF |
| --- | --- | --- | --- |
| A | Chuẩn bị trước Buổi 2 | **Học viên** (gửi trước 4 ngày) | `B2_PhuLucA_ChuanBi.pdf` |
| B | Câu hỏi thường gặp | **Học viên** | `B2_PhuLucB_CauHoiThuongGap.pdf` |
| C | Cứu nhanh sự cố trên lớp | Giảng viên | (không xuất) |
| D | Thuật ngữ Buổi 2 | **Học viên** | `B2_PhuLucD_ThuatNgu.pdf` |
| E | Hướng dẫn Lab `02_DangKy` từng bước (n8n trên máy) | **Học viên** | `B2_PhuLucE_HuongDan_Lab_02DangKy.pdf` |
| E2 | Làm Lab `02_DangKy` trên n8n Cloud | **Học viên** không cài được n8n trên máy | `B2_PhuLucE2_Lab_02DangKy_Cloud.pdf` |
| F | Lỗi thường gặp và cách tự sửa | **Học viên** | `B2_PhuLucF_LoiThuongGap.pdf` |
| G | Tóm tắt Buổi 2 và bài về nhà | **Học viên** | `B2_PhuLucG_TomTat_BaiVeNha.pdf` |
| K | Tự tạo hồ sơ ứng dụng Google (OAuth client) | Giảng viên làm cho lớp; **học viên** làm tùy chọn | `B2_PhuLucK_KetNoiGoogle.pdf` |
| L | Gửi tin vào nhóm Telegram và qua Zalo Bot | **Học viên** | `B2_PhuLucL_Nhom_Telegram_Zalo.pdf` |
| J | Bảng chiếu song song với slide 4, 6, 8, 9, 15, Lab D | Giảng viên chiếu; gửi được học viên | `B2_BangChieu.pdf` |
| H | Kế hoạch luyện tập trước khi đứng lớp | Giảng viên | (không xuất) |
| I | Những điều chưa kiểm chứng | Giảng viên | (không xuất) |

Các phụ lục dành cho học viên viết theo giọng gửi học viên ("bạn"). Nội dung nằm giữa hai dấu `<!-- PDF: ... -->` và `<!-- /PDF -->` được script `build_phuluc_b2.js` chuyển thành PDF; sửa ở đây rồi chạy lại script. **Không** ghi Client ID, Client Secret hay link Sheet mẫu vào các phần xuất PDF.

---

## Phụ lục A · Chuẩn bị trước Buổi 2

**Tin nhắn mẫu gửi nhóm lớp (giảng viên copy, trước buổi học 4 ngày):**

> Chào cả lớp, Buổi 2 mình làm workflow nhận form đăng ký khách hàng, lưu vào **Google Sheets** và gửi email xác nhận qua **Gmail**. Để kết nối Google trên lớp chỉ mất 3 phút, mình cần **email Google của từng bạn** trước. Các bạn điền vào form này **trước [ngày, giờ]**: [link form thu email]. Xem thêm 3 việc nhỏ trong file đính kèm (10 phút). **Bạn nào chưa cài được n8n trên máy, nhắn riêng mình** để làm trên n8n Cloud. Hẹn gặp cả lớp!

<!-- PDF: B2_PhuLucA_ChuanBi | Phụ lục A · Chuẩn bị trước Buổi 2 | Làm trước buổi học khoảng 10 phút -->

### Buổi 2 làm gì?

Bạn sẽ dựng workflow **`02_DangKy`**: khách điền form đăng ký ưu đãi của Lá Nhỏ Store, n8n làm sạch họ tên, số điện thoại, email, lưu vào **Google Sheets**, báo cho shop qua **Telegram** (nhắn riêng và vào nhóm), và gửi **email cảm ơn** cho khách qua **Gmail**. Nếu còn giờ: gửi cả **Zalo**.

```text
                        ┌──► Google Sheets  (lưu khách)
[Form] ──► [Làm sạch] ──┼──► Telegram       (báo shop)
                        └──► Gmail          (cảm ơn khách)
```

### Việc cần làm trước buổi học

| ☐ | Việc | Mất khoảng |
| -- | --- | --- |
| ☐ | **Gửi email Google cho giảng viên** qua form giảng viên gửi trong nhóm lớp, **trước hạn chót**. Dùng một tài khoản Gmail **cá nhân** (tài khoản công ty có thể bị chặn). Đây là email bạn sẽ dùng suốt khóa | 1 phút |
| ☐ | Bật n8n, kiểm tra địa chỉ trên trình duyệt là đúng **`http://localhost:5678`**. Nếu bạn thấy số khác 5678, báo giảng viên trước buổi học | 1 phút |
| ☐ | **Chưa cài được n8n trên máy?** Nhắn giảng viên ngay, để nhận hướng dẫn làm trên **n8n Cloud** (Phụ lục E2) và đăng ký trước buổi học | 2 phút |
| ☐ | Mở `01_ThongBao`, bấm **Execute workflow**: Telegram còn nhận tin | 3 phút |
| ☐ | Nếu Buổi 1 bạn đã thử lịch chạy: kiểm tra workflow **đã tắt** (không còn Publish), để điện thoại không rung mỗi phút | 1 phút |
| ☐ | Đã gửi file `01_ThongBao.json` cho giảng viên | 1 phút |

> **Vì sao cần email của bạn?** n8n cài trên máy muốn dùng Google Sheets, Gmail thì phải đi qua một "hồ sơ ứng dụng" trên Google. Giảng viên tạo sẵn một hồ sơ cho cả lớp, đang ở chế độ thử nghiệm: chỉ những email có trong danh sách mới đăng nhập được. Giảng viên **không** xem được Sheet hay email của bạn.

### Trong ngày học

| ☐ | Việc |
| -- | --- |
| ☐ | Bật n8n trước giờ học ít nhất **10 phút** |
| ☐ | Trên trình duyệt, đăng nhập sẵn **đúng tài khoản Google đã gửi giảng viên**. Nếu trình duyệt có nhiều tài khoản Google, đăng xuất bớt hoặc dùng một cửa sổ riêng |
| ☐ | Mở sẵn Telegram (điện thoại hoặc máy tính). Mang theo **điện thoại có Zalo** (nếu lớp làm phần Zalo) |
| ☐ | Nhớ Chat ID Telegram của bạn (lấy lại ở node Telegram trong `01_ThongBao` nếu quên) |

> Quên gửi email hoặc gửi trễ? Nhắn giảng viên ngay khi vào lớp. Giảng viên thêm được trong vài phút.

<!-- /PDF -->

---

## Phụ lục B · Câu hỏi thường gặp

<!-- PDF: B2_PhuLucB_CauHoiThuongGap | Phụ lục B · Câu hỏi thường gặp | Những câu học viên hay hỏi ở Buổi 2 -->

### Về form

| Câu hỏi | Trả lời |
| --- | --- |
| Vì sao không dùng Google Form như slide? | n8n không có trigger riêng cho Google Forms. Form của n8n chạy ngay, không cần Google. Muốn dùng Google Form: cho Google Form ghi vào Google Sheet, rồi n8n canh dòng mới của Sheet đó (bài về nhà Buổi 2) |
| Ngoài đời form n8n dùng vào việc gì? | Chủ yếu là **form nội bộ** cần chạy việc ngay: báo cáo cuối ngày, đề xuất mua hàng, báo sự cố, xin nghỉ phép (nộp xong là người duyệt nhận tin). Và làm "giao diện" cho workflow: nhập một đường link hay một mã đơn, bấm gửi, nhận kết quả ngay trên màn hình |
| Nên dùng Google Form hay form n8n? | **Khách bên ngoài → Google Form**: miễn phí, quen thuộc, câu trả lời vẫn được lưu vào Sheet kể cả khi n8n tắt. **Việc nội bộ cần chạy ngay → form n8n**. Phần xử lý phía sau (làm sạch, lưu, báo tin) giống hệt nhau, chỉ khác node đầu tiên |
| Dùng Google Form thì có chậm không? | Có, khoảng **1 phút**: Google Sheets Trigger hỏi Sheet theo chu kỳ (bạn đặt Every Minute). Muốn tức thì thì dùng Apps Script của Google Form gửi dữ liệu sang Webhook của n8n, nhưng cách này cần n8n có địa chỉ công khai (Buổi 5) |
| Còn form của website, Facebook thì sao? | n8n có trigger cho một số công cụ form phổ biến (ví dụ Typeform, Jotform) và quảng cáo thu khách hàng tiềm năng của Facebook (Lead Ads). Form trên website (WordPress, Haravan, ...) thường gửi được dữ liệu sang Webhook của n8n. Đều cần n8n có địa chỉ công khai |
| Gửi link form cho bạn bè, họ không mở được? | Form đang chạy trên `localhost`, chỉ máy bạn mở được. Muốn người ngoài điền, cần n8n có địa chỉ công khai: n8n Cloud (Buổi 5) hoặc máy chủ riêng |
| Test URL và Production URL khác nhau thế nào? | Test URL chỉ sống khi bạn vừa bấm Execute, nhận một lần gửi. Production URL sống liên tục khi workflow đã Publish. Học kỹ ở Buổi 5 |
| Nhãn ô form nên có dấu hay không dấu? | Có dấu để khách đọc dễ. Đổi lại, trong biểu thức phải viết ngoặc vuông `$json['Số điện thoại']`; cách dễ nhất là kéo thả từ cột INPUT |
| Đổi nhãn form xong, dữ liệu phía sau trống? | Nhãn chính là tên trường. Đổi nhãn thì mọi biểu thức dùng tên cũ đều hỏng. Sửa lại biểu thức, hoặc đổi nhãn về như cũ |

### Về Edit Fields và data mapping

| Câu hỏi | Trả lời |
| --- | --- |
| Data mapping là gì? | Gán trường của nơi gửi (nguồn) vào trường tương ứng của nơi nhận (đích), đổi tên và định dạng nếu cần. Giống chép từ phiếu đăng ký sang sổ khách hàng |
| Vì sao tắt *Include Other Input Fields*? | Để chỉ giữ đúng những trường bạn khai báo, bỏ các trường thừa như `submittedAt`, `formMode` |
| Vì sao số điện thoại để kiểu chữ (String)? | Lưu kiểu số sẽ mất số 0 đầu. Quy tắc: thứ gì không cộng trừ nhân chia thì lưu là chữ |
| Vì sao ngày lưu kiểu `2026-12-05`? | Đó là chuẩn ISO (năm-tháng-ngày). Máy nào cũng đọc đúng, không nhầm ngày với tháng. Khi viết cho người đọc thì đổi sang `dd/MM/yyyy` |
| `/\D/g` nghĩa là gì? | "Mọi ký tự không phải chữ số". `.replace(/\D/g, '')` xóa hết dấu chấm, dấu cách, gạch ngang, chỉ giữ số |
| `\|\| ''` để làm gì? | Nếu trường trống thì dùng chuỗi rỗng thay vào, để bước sau không bị lỗi |

### Về Google Sheets

| Câu hỏi | Trả lời |
| --- | --- |
| Slide có Airtable, sao lớp không làm? | Airtable bản miễn phí có giới hạn, dùng lâu phải trả phí, và ở Việt Nam ít người dùng. Google Sheets miễn phí, ai cũng quen, các shop nhỏ dùng nhiều nhất. Cách nối n8n với Airtable gần như y hệt Sheets nếu sau này bạn cần |
| Google Sheets có phải là "database" không? | Không hẳn. Sheets là bảng tính, "lỏng": ô nào ghi gì cũng được. Vì vậy phải làm sạch dữ liệu ở n8n (`Chuan_Hoa`) **trước khi** ghi |
| Vì sao định dạng cột phone là Văn bản thuần túy? | Sheets thấy chuỗi toàn chữ số thì tự đổi thành số và **xóa số 0 đầu**, không báo lỗi. Định dạng Văn bản thuần túy giữ nguyên `0901234567` |
| Tên cột trên Sheet có quan trọng không? | Rất quan trọng. n8n đọc **hàng 1** làm tên cột. Tên cột trùng từng chữ với tên trường ở `Chuan_Hoa` thì Map Automatically tự khớp |
| CRUD là gì? | Bốn việc với dữ liệu: Create (thêm), Read (đọc), Update (sửa), Delete (xóa) |
| Muốn sửa một khách đã lưu thì làm sao? | Dùng **Update row in sheet**, chọn **Column to match on** là một cột không trùng như `email`. n8n tìm dòng có email đó rồi sửa |
| Khách đăng ký hai lần thì sổ có hai dòng? | Với **Append row** thì có. Dùng **Append or update row**, so khớp theo `email`: có rồi thì sửa, chưa có thì thêm |
| Google Sheets có giới hạn không? | Google giới hạn số lần đọc ghi mỗi phút. Vài chục khách mỗi ngày thì không chạm tới. Buổi 3 có cách xử lý khi gửi nhiều cùng lúc |
| Không đăng nhập được Google thì sao? | Dùng **Data table** của n8n (tab Data tables ở Overview): bảng dữ liệu ngay trong n8n, không cần tài khoản ngoài |

### Về kết nối Google (OAuth)

| Câu hỏi | Trả lời |
| --- | --- |
| OAuth là gì? | Cách cho phép n8n dùng Google mà không đưa mật khẩu. Bạn bấm "Cho phép", Google cấp cho n8n một "thẻ" chỉ có đúng quyền cần thiết và có hạn dùng |
| Vì sao phải gửi email cho giảng viên trước? | n8n cài trên máy cần một "hồ sơ ứng dụng" trên Google. Giảng viên tạo sẵn một hồ sơ cho cả lớp ở chế độ thử nghiệm, chỉ email có trong danh sách mới đăng nhập được |
| Dùng Client ID của giảng viên thì giảng viên có xem được Sheet, email của tôi không? | **Không.** Hồ sơ ứng dụng chỉ là "tên của ứng dụng". Thẻ truy cập của bạn nằm trong n8n trên máy bạn; giảng viên không có thẻ đó |
| Màn hình "Google hasn't verified this app" có nguy hiểm không? | Với hồ sơ của lớp do giảng viên tạo thì bình thường, bấm Continue. Với ứng dụng lạ không rõ của ai thì phải dừng lại |
| Tuần sau Google báo lỗi `invalid_grant`? | Hồ sơ ở chế độ thử nghiệm nên thẻ hết hạn sau khoảng 7 ngày. Mở credential, bấm Sign in with Google lại |
| Học xong khóa, tôi còn dùng được không? | Giảng viên đóng hồ sơ của lớp sau Buổi 4 (Buổi 5 lớp lên n8n Cloud). Muốn tiếp tục dùng n8n trên máy với Google, tự tạo hồ sơ riêng theo **Phụ lục K** (khoảng 30 phút) |
| Xem ứng dụng nào đang có quyền vào tài khoản Google của tôi? | Vào trang quản lý quyền của tài khoản Google (Tài khoản Google → Bảo mật → Ứng dụng bên thứ ba có quyền truy cập). Ứng dụng lạ thì thu hồi |

### Về Telegram nhóm và Zalo

| Câu hỏi | Trả lời |
| --- | --- |
| Gửi tin vào **nhóm Telegram** được không? | Được. Thêm bot vào nhóm (nên cho làm quản trị viên), lấy **Chat ID của nhóm** (số âm), dán vào node Telegram. Cùng bot, cùng nội dung, chỉ đổi Chat ID (Phụ lục L) |
| Chat ID của nhóm lấy ở đâu? | Dễ nhất: mở nhóm trên **Telegram Web**, dãy số có dấu trừ sau dấu `#` trên thanh địa chỉ |
| Bot có nhắn riêng cho người lạ được không? | Không. Người nhận phải bấm Start (Telegram) hoặc nhắn bot trước (Zalo) |
| n8n có node Zalo không? | Không. Gửi Zalo bằng node **HTTP Request** gọi Zalo Bot: tự điền địa chỉ, cách gửi, nội dung (Phụ lục L) |
| Gửi vào **nhóm Zalo** được không? | Chưa ổn định: tính năng bot trong nhóm của Zalo đang **thử nghiệm (Beta)**, chưa mở cho mọi người. Hiện gửi Zalo cho từng người |
| Zalo Bot có mất tiền không? | Gói miễn phí: tối đa 3 bot, mỗi bot 50 người dùng, 3.000 tin/tháng |
| Gửi Zalo tới số điện thoại khách? | Đó là **ZNS** của Zalo Official Account doanh nghiệp, có phí từng tin, mẫu tin phải được duyệt |
| Dùng Zalo cá nhân để gửi tự động? | Không nên: không có API chính thức, dễ bị khóa tài khoản |
| Tạo Zalo Bot trên máy tính được không? | Không. Phải dùng app Zalo trên **điện thoại** (Zalo PC không tìm được Official Account Zalo Bot Manager) |

### Bảo mật

| Câu hỏi | Trả lời |
| --- | --- |
| Token Zalo có nằm trong file JSON không? | **Có**, vì token nằm trong URL của node HTTP Request. Xóa token khỏi URL trước khi gửi file cho ai |
| Client Secret của lớp có phải giữ bí mật không? | Có. Chỉ dùng trong lớp, không đăng ra ngoài nhóm lớp, không chụp màn hình |
| Lỡ đăng nhập nhầm tài khoản Google công ty vào n8n? | Mở credential, Sign in with Google lại bằng tài khoản cá nhân. Rồi vào trang quyền của tài khoản công ty, thu hồi quyền của ứng dụng lớp |
| Có nên gửi email thử tới khách thật? | Không. Khi thử, chỉ gửi tới email của chính bạn. Mẹo: thêm `+tenbatky` trước chữ @ để có nhiều địa chỉ thử cùng về một hộp thư |

<!-- /PDF -->

---

## Phụ lục C · Cứu nhanh sự cố trên lớp (giảng viên)

| Sự cố | Cách xử lý ngay | Không nên |
| --- | --- | --- |
| Học viên chưa gửi email Google | Hỏi email, thêm ở **Google Auth Platform → Audience → Test users → Add users**, chờ 1–2 phút | Chiếu danh sách Test users lên màn hình |
| `access_blocked` khi Sign in with Google | Email chưa trong Test users, hoặc học viên chọn **nhầm tài khoản**. Hỏi đang đăng nhập email nào | Bảo học viên tự tạo client riêng ngay trên lớp |
| `redirect_uri_mismatch` | n8n học viên chạy cổng khác 5678 hoặc mở bằng `127.0.0.1`. Mở lại bằng `http://localhost:5678`; cổng khác thật thì thêm đúng địa chỉ đó vào Authorized redirect URIs của client lớp | Sửa client trước lớp quá 1 phút: để giải lao |
| `invalid_client` | Client ID/Secret dán thiếu hoặc thừa dấu cách | |
| Ô Document hoặc ô Sheet báo **403 - Forbidden**, *"Google Drive API / Google Sheets API has not been used in project"* | Project của lớp chưa bật **đúng API có tên trong thông báo** (ô Document cần Drive API, ô Sheet cần Sheets API, node Gmail cần Gmail API). Giảng viên bật ngay (link trong thông báo), chờ 1–2 phút, học viên mở lại node | Bảo học viên tự bật (họ không có quyền vào project lớp) |
| Không thấy file `LaNho_KhachHang` trong node | Sheet ở tài khoản Google khác với tài khoản trong credential; hoặc chưa tạo bản sao | |
| Tài khoản Google công ty bị chặn | Dùng Gmail cá nhân; không có thì dùng Data table của n8n | |
| Học viên chưa có `Telegram_LaNho` | Giải lao: phát `01_ThongBao_Mau.json`, tạo lại credential theo Phụ lục E Buổi 1. Trên lớp: bỏ qua nhánh Telegram, làm Sheets trước | Dừng lớp làm lại Lab 02 Buổi 1 |
| Form không tự mở khi Execute | Copy Test URL ở đầu cửa sổ node, dán vào tab mới | |
| Gửi form xong n8n không nhận | Đã bấm Execute step trước khi gửi chưa? Test URL chỉ nhận một lần; bấm Execute lại rồi gửi lại | |
| `Chuan_Hoa` ra rỗng một trường | Nhãn form gõ khác bảng (thừa dấu cách, khác hoa thường). Kéo thả lại từ INPUT | Bảo học viên gõ lại biểu thức bằng tay |
| Dòng xem trước báo lỗi cú pháp | Đếm ngoặc `(` `)`, dấu `'`; so từng ký tự với màn hình giảng viên | |
| Sheet mất số 0 đầu của phone | Cột C chưa định dạng Văn bản thuần túy. Định dạng lại, xóa dòng lỗi, chạy lại | |
| Append or update vẫn thêm dòng mới | Email lần hai khác lần một (chữ hoa, dấu cách), hoặc Column to match on chưa chọn `email` | |
| Telegram `Invalid DateTime` | `ngayUuDai` trống hoặc sai định dạng | |
| Gmail báo *"Forbidden - perhaps check your credentials?"* + *"Gmail API has not been used"* | Project lớp chưa bật Gmail API. Bật ngay, chờ 1–2 phút | Bảo học viên tạo lại credential |
| Gmail báo lỗi quyền (không nhắc tên API) | Lúc Sign in đã bỏ tick quyền gửi email. Sign in lại, tick đủ | |
| Telegram nhóm: `chat not found` | Chat ID thiếu dấu trừ, hoặc bot chưa vào nhóm | |
| Telegram nhóm: *"group chat was upgraded to a supergroup chat"* | Lấy lại Chat ID (dạng `-100...`) | |
| Học viên không lấy được Chat ID nhóm trên Telegram Web | Giảng viên gửi riêng cách 2 (getUpdates) của Phụ lục L, dặn không chia sẻ màn hình | Chiếu link getUpdates có token |
| Zalo trả `ok: false` | Đọc `description`; 404 = sai URL, 410 = sai `chat_id`, 422 = không được gửi tới mã đó, 429 = hết hạn mức tháng | |
| Học viên hỏi tạo Zalo Bot trên máy tính | Không được, phải làm trên app điện thoại | |
| Học viên chiếu lộ Client Secret | Dừng chia sẻ màn hình. Sau buổi: tạo secret mới cho client lớp, gửi lại nhóm lớp | Bỏ qua "vì chỉ là bài thử" |
| Nhiều người KẸT cùng một bước | Dừng, làm lại chậm trên màn hình giảng viên, zoom to | Đi tiếp khi dưới 70% lớp XONG |
| Học viên đi nhanh | Giao thử thách ở ⏩ Co giãn của Lab A, Lab B | Để họ ngồi không |
| Trễ giờ | Cắt theo thứ tự ở Phần 0.8 | Cắt Lab A hoặc phần ghi Sheet của học viên |

---

## Phụ lục D · Thuật ngữ Buổi 2

<!-- PDF: B2_PhuLucD_ThuatNgu | Phụ lục D · Thuật ngữ Buổi 2 | Các từ mới của buổi học dữ liệu và kết nối -->

### Dữ liệu và ánh xạ

| Thuật ngữ | Nghĩa ngắn | Ví dụ trong Buổi 2 |
| --- | --- | --- |
| **Data mapping (ánh xạ dữ liệu)** | Gán trường nguồn vào trường đích, đổi tên và định dạng nếu cần | `Họ` + `Tên` → `fullName` |
| **Nguồn (source)** | Nơi dữ liệu đi ra | Form đăng ký |
| **Đích (target)** | Nơi dữ liệu đi vào | Tab `DangKy` của Sheet `LaNho_KhachHang` |
| **Payload** | Gói dữ liệu trigger mang vào workflow | Những gì khách vừa điền vào form |
| **Schema** | Danh sách các cột và luật của từng cột | 7 tiêu đề ở hàng 1 của tab `DangKy` |
| **Chuẩn hóa** | Đưa dữ liệu về một kiểu thống nhất | `090.123.4567` → `0901234567` |
| **Kiểu dữ liệu (type)** | Chữ (String), số (Number), đúng/sai (Boolean), ngày (Date) | `phone` là String |
| **Ép kiểu** | Đổi một giá trị sang kiểu khác | Chọn Type trong Edit Fields |
| **ISO (ngày)** | Cách viết ngày năm-tháng-ngày, máy đọc không nhầm | `2026-12-05` |
| **Timestamp** | Mốc thời gian ghi lại lúc xử lý | `createdAt` = `{{ $now.toISO() }}` |

### Biểu thức hay dùng

| Biểu thức | Làm gì |
| --- | --- |
| `$json['Số điện thoại']` | Lấy trường có dấu hoặc có khoảng trắng (ngoặc vuông) |
| `$json.Email` | Lấy trường tên đơn giản (dấu chấm) |
| `.trim()` | Cắt khoảng trắng thừa ở hai đầu |
| `.toLowerCase()` | Đổi sang chữ thường |
| `.toTitleCase()` | Viết hoa chữ cái đầu mỗi từ (hàm của n8n) |
| `.replace(/\D/g, '')` | Xóa mọi ký tự không phải chữ số |
| `\|\| ''` | Nếu trống thì dùng chuỗi rỗng |
| `$now.toISO()` | Giờ hiện tại, chuẩn ISO |
| `DateTime.fromISO(x).toFormat('dd/MM/yyyy')` | Đọc ngày ISO, viết lại kiểu Việt Nam |

### Google Sheets và CRUD

| Thuật ngữ | Nghĩa ngắn |
| --- | --- |
| **Bản ghi (record)** | Một dòng trong bảng: một khách, một đơn |
| **CRUD** | Create (thêm), Read (đọc), Update (sửa), Delete (xóa) |
| **Document** (trong node Google Sheets) | Một file bảng tính, ví dụ `LaNho_KhachHang` |
| **Sheet** (trong node Google Sheets) | Một tab trong file, ví dụ `DangKy` |
| **Hàng tiêu đề** | Hàng 1 của tab, chứa tên cột; n8n đọc hàng này để biết có những cột nào |
| **Văn bản thuần túy** | Định dạng ô trong Sheets: giữ nguyên giá trị như chữ, không tự đổi thành số hay ngày |
| **Cột khóa** | Cột mỗi dòng một giá trị không trùng (email, mã đơn), dùng để tìm đúng dòng |
| **Column to match on** | Ô trong node Google Sheets: chọn cột khóa để tìm dòng cần sửa |
| **Append** | Thêm một dòng vào cuối bảng |
| **Append or update (upsert)** | Có rồi thì sửa, chưa có thì thêm; dùng để chống trùng |
| **Map Each Column Manually / Map Automatically** | Tự chọn trường cho từng cột / để n8n tự khớp theo tên |
| **Airtable** | Công cụ cơ sở dữ liệu trực tuyến, kiểu cột chặt; slide có nhắc, lớp không dùng |
| **Data table** | Bảng dữ liệu ngay trong n8n, không cần tài khoản ngoài |

### Kết nối và bảo mật

| Thuật ngữ | Nghĩa ngắn |
| --- | --- |
| **OAuth2** | Cách cho phép ứng dụng dùng tài khoản của bạn mà không đưa mật khẩu |
| **Scope (phạm vi quyền)** | Những việc thẻ OAuth được phép làm, ví dụ "đọc ghi Google Sheets", "gửi Gmail" |
| **Quyền tối thiểu** | Chỉ cấp đúng quyền cần dùng, không cấp thừa |
| **Google Cloud project** | "Hồ sơ ứng dụng" trên Google, nơi bật API và tạo OAuth client |
| **OAuth Client ID / Client Secret** | Mã định danh và mật khẩu của hồ sơ ứng dụng đó |
| **Redirect URI** | Địa chỉ Google gửi "thẻ" về sau khi bạn bấm Cho phép; với n8n trên máy là `http://localhost:5678/rest/oauth2-credential/callback` |
| **Test users** | Danh sách email được phép đăng nhập khi hồ sơ ứng dụng ở chế độ Testing |
| **Thu hồi quyền** | Hủy thẻ đã cấp cho một ứng dụng, làm ở trang quyền của tài khoản Google |
| **Chat ID** | Mã người nhận. Người: số dương; nhóm Telegram: số âm (thường `-100...`) |
| **HTTP Request** | Node "tự viết phiếu" gọi API của một ứng dụng không có node sẵn: địa chỉ (URL), cách gửi (POST), nội dung |
| **Zalo Bot** | Bot chính chủ của Zalo, tạo qua Official Account "Zalo Bot Manager" trên app điện thoại |
| **getUpdates** | Lệnh "hỏi bot có tin mới không", dùng để lấy Chat ID (Telegram và Zalo đều có) |
| **Webhook** | Cách "chuông cửa": hệ thống kia gọi vào n8n ngay khi có dữ liệu |
| **Polling** | Cách "đi hỏi": n8n định kỳ hỏi xem có dữ liệu mới không |
| **Test URL / Production URL** | Địa chỉ form để chạy thử / để chạy thật khi đã Publish |

<!-- /PDF -->

---

## Phụ lục E · Hướng dẫn Lab `02_DangKy` từng bước

<!-- PDF: B2_PhuLucE_HuongDan_Lab_02DangKy | Phụ lục E · Hướng dẫn Lab 02_DangKy | Tự làm lại workflow nhận form, làm sạch, lưu Google Sheets, báo Telegram, gửi Gmail -->

### Trước khi bắt đầu

| ☐ | Cần có |
| -- | --- |
| ☐ | n8n đang chạy, mở được `http://localhost:5678` |
| ☐ | Credential `Telegram_LaNho` (Buổi 1) và Chat ID của bạn |
| ☐ | Tài khoản Google đã gửi giảng viên, đăng nhập sẵn trên trình duyệt |
| ☐ | **Client ID** và **Client Secret** của lớp (giảng viên gửi trong nhóm lớp), hoặc của riêng bạn nếu đã làm Phụ lục K |

**Bạn sẽ làm ra:**

```text
                                  ┌──► [Luu_Sheets]     Google Sheets: lưu khách, chống trùng theo email
[Form_DangKy] ──► [Chuan_Hoa] ────┼──► [Bao_Telegram]   Telegram: báo shop
                                  └──► [Gui_Email]      Gmail: cảm ơn khách
```

### Bước 1 · Kết nối Google Sheets

1. n8n → **Overview** → tab **Credentials** → **Create credential** → tìm `google sheets` → chọn **Google Sheets OAuth2 API**.
2. Kiểm tra dòng **OAuth Redirect URL** là `http://localhost:5678/rest/oauth2-credential/callback`.
3. Dán **Client ID** và **Client Secret**.
4. Bấm **Sign in with Google** → chọn đúng tài khoản → gặp *"Google hasn't verified this app"* bấm **Continue** → tick các quyền → **Continue**.
5. Đổi tên credential: `GoogleSheets_LaNho` → **Save**.

> Bị `access_blocked`: email của bạn chưa có trong danh sách của lớp, hoặc bạn chọn nhầm tài khoản. Nhắn giảng viên.

### Bước 2 · Tạo Sheet LaNho_KhachHang

1. Mở link **Sheet mẫu** giảng viên gửi trong nhóm lớp → **Tệp → Tạo bản sao** → đặt tên `LaNho_KhachHang`.
2. Không có link mẫu: tạo bảng tính mới `LaNho_KhachHang`, đổi tên tab thành `DangKy`, gõ hàng 1 như bảng dưới.
3. Hàng 1 của tab `DangKy`, **gõ đúng từng chữ, kể cả chữ hoa**:

| A | B | C | D | E | F | G |
| --- | --- | --- | --- | --- | --- | --- |
| `fullName` | `email` | `phone` | `sanPham` | `ngayUuDai` | `createdAt` | `trangThai` |

4. Chọn cả cột **C** → **Định dạng → Số → Văn bản thuần túy**. Làm tương tự với cột **E**.

> Không định dạng cột C thì Google Sheets tự xóa số 0 đầu của số điện thoại, không báo lỗi.

### Bước 3 · Kết nối Gmail

1. **Credentials** → **Create credential** → tìm `gmail` → chọn **Gmail OAuth2 API**.
2. Dán **cùng Client ID và Client Secret** như Bước 1.
3. **Sign in with Google** → cùng tài khoản → Continue → tick quyền → Continue.
4. Đổi tên: `Gmail_LaNho` → **Save**.

### Bước 4 · Workflow và form

1. Overview → **Create workflow** → đổi tên `02_DangKy` → Ctrl + S.
2. **Add first step** → **On form submission**.
3. **Form Title:** `Đăng ký nhận ưu đãi Lá Nhỏ Store`. **Form Description:** `Để lại thông tin, Lá Nhỏ gửi bạn mã giảm 10% cho lần mua đầu.`
4. **Form Elements**, thêm 6 ô:

| Field Label | Element Type | Required |
| --- | --- | --- |
| `Họ` | Text | Bật |
| `Tên` | Text | Bật |
| `Email` | Email | Bật |
| `Số điện thoại` | Text | Tắt |
| `Sản phẩm quan tâm` | Dropdown List: `Bình gốm men lam`, `Bộ ấm trà`, `Trà lá xanh`, `Hộp quà tặng` (mỗi lựa chọn một ô) | Bật |
| `Ngày nhận ưu đãi` | Date | Bật |

5. Đổi tên node thành `Form_DangKy`.
6. Mở node, bấm **Execute step**. Form mở ở tab mới (nếu không: copy **Test URL** dán vào tab mới).
7. Điền thử, cố ý lộn xộn: Họ `  nguyễn`, Tên `thị LAN `, Email **của bạn** có chữ hoa, Số điện thoại `090.123.4567`. Submit.
8. Quay lại n8n: OUTPUT có 1 item với đúng 6 trường bạn vừa điền.

> Nhãn ô form chính là **tên trường** trong dữ liệu. Đã làm các bước sau rồi thì đừng đổi nhãn.

### Bước 5 · Node Chuan_Hoa (làm sạch)

1. Bấm `+` sau `Form_DangKy` → **Edit Fields (Set)**. Đổi tên node: `Chuan_Hoa`.
2. Mode **Manual Mapping**. Để **tắt** *Include Other Input Fields*.
3. Thêm 7 trường (Type đều là **String**). Có thể kéo trường từ cột INPUT vào ô Value rồi sửa lại cho giống bảng:

| Name | Value |
| --- | --- |
| `fullName` | `{{ ($json['Họ'] + ' ' + $json['Tên']).trim().toTitleCase() }}` |
| `email` | `{{ $json.Email.trim().toLowerCase() }}` |
| `phone` | `{{ ($json['Số điện thoại'] \|\| '').replace(/\D/g, '') }}` |
| `sanPham` | `{{ $json['Sản phẩm quan tâm'] }}` |
| `ngayUuDai` | `{{ $json['Ngày nhận ưu đãi'] }}` |
| `createdAt` | `{{ $now.toISO() }}` |
| `trangThai` | `Mới` (chế độ **Fixed**) |

4. Bấm **Execute step**. OUTPUT phải là: `Nguyễn Thị Lan`, email chữ thường, `0901234567`, và **không còn** `submittedAt`, `formMode`.

> Nếu `toTitleCase()` làm hỏng chữ có dấu, bỏ phần `.toTitleCase()`, giữ `.trim()`.

### Bước 6 · Node Luu_Sheets

1. Bấm `+` bên phải `Chuan_Hoa` → **Google Sheets** → **Append row in sheet**. Node mở ra với **Resource: Sheet Within Document**, **Operation: Append Row**: giữ nguyên.
2. Credential `GoogleSheets_LaNho`. **Document:** From list → `LaNho_KhachHang`. **Sheet:** `DangKy`.
3. **Mapping Column Mode:** **Map Each Column Manually**. Kéo từng trường của `Chuan_Hoa` vào ô cùng tên.
4. Đổi tên node: `Luu_Sheets`. **Execute step**. Mở Sheet: có một dòng mới, số điện thoại còn số 0 đầu.

> Ô Document hoặc ô Sheet báo **Could not load list · 403 - Forbidden**, *"Google Drive API has not been used..."* hoặc *"Google Sheets API has not been used..."*: hồ sơ ứng dụng Google chưa bật **đúng API có tên trong thông báo** (ô Document cần Drive API, ô Sheet cần Sheets API). Dùng hồ sơ của lớp: nhắn giảng viên. Dùng hồ sơ riêng (Phụ lục K): bấm đường link trong thông báo → **Enable**, chờ 1–2 phút rồi mở lại node.

> Thử đổi sang **Map Automatically**: vẫn đúng cột, vì tên trường trùng tên cột. Xóa dòng thừa trên Sheet sau khi thử.

### Bước 7 · Chống trùng theo email

1. Mở `Luu_Sheets`, đổi **Operation** sang **Append or Update Row**.
2. **Column to match on:** `email`. Kiểm tra lại mapping 7 cột.
3. Bấm **Execute workflow**, điền form với **cùng email** như lần trước nhưng **số điện thoại khác**. Submit.
4. Mở Sheet: **không** có dòng mới; dòng cũ đã đổi số điện thoại.

> Có rồi thì sửa (Update), chưa có thì thêm (Create). Cột khóa `email` phải mỗi người một giá trị.

### Bước 8 · Node Bao_Telegram

1. Bấm `+` bên phải **`Chuan_Hoa`** (không phải sau `Luu_Sheets`) → **Telegram** → **Send a text message**.
2. Credential `Telegram_LaNho`. **Chat ID**: số của bạn.
3. **Text** chuyển sang **Expression**, gõ:

```text
Lá Nhỏ: khách mới đăng ký ưu đãi
Tên: {{ $json.fullName }}
SĐT: {{ $json.phone }}
Quan tâm: {{ $json.sanPham }}
Nhận ưu đãi ngày: {{ DateTime.fromISO($json.ngayUuDai).toFormat('dd/MM/yyyy') }}
```

4. Đổi tên node: `Bao_Telegram`. **Execute step**. Telegram nhận tin.

> Muốn báo vào **nhóm Telegram** của shop: làm **Phụ lục L, Phần 1** (khoảng 10 phút). Muốn gửi **Zalo**: **Phụ lục L, Phần 2**.

### Bước 9 · Node Gui_Email

1. Bấm `+` bên phải **`Chuan_Hoa`** → **Gmail** → **Send a message**. Node mở ra với **Resource: Message**, **Operation: Send**: giữ nguyên. Credential `Gmail_LaNho`.
2. **To** (Expression): `{{ $json.email }}`
3. **Subject:** `Lá Nhỏ Store đã nhận đăng ký ưu đãi của bạn`
4. **Email Type:** HTML. **Message** (Expression):

```html
<p>Chào <b>{{ $json.fullName }}</b>,</p>
<p>Cảm ơn bạn đã quan tâm <b>{{ $json.sanPham }}</b> của Lá Nhỏ Store.</p>
<p>Mã giảm 10% của bạn: <b>LANHO10</b>, dùng từ ngày <b>{{ DateTime.fromISO($json.ngayUuDai).toFormat('dd/MM/yyyy') }}</b>.</p>
<p>Hẹn gặp bạn,<br>Lá Nhỏ Store</p>
```

5. Muốn bỏ dòng chữ ký tự động của n8n ở cuối email: **Options → Add option → Append n8n Attribution**, tắt.
6. Đổi tên node: `Gui_Email`. **Execute step**. Mở hộp thư của bạn (xem cả mục Thư rác).

> Khi thử, chỉ gửi tới email của bạn. Gmail cá nhân có giới hạn số thư mỗi ngày, không dùng để gửi hàng loạt.

> Báo đỏ **"Forbidden - perhaps check your credentials?"** kèm *"Gmail API has not been used in project..."*: credential không sai; hồ sơ ứng dụng chưa bật **Gmail API**. Hồ sơ của lớp: nhắn giảng viên. Hồ sơ riêng: bấm link trong thông báo → Enable, chờ 1–2 phút, chạy lại.

### Vì sao nối mọi nhánh từ Chuan_Hoa?

`$json` là dữ liệu của node **ngay trước**. Nếu nối Telegram **sau** `Luu_Sheets`, node ngay trước là Google Sheets, và kết quả của nó có thể khác dữ liệu bạn cần. Nối mọi nhánh từ `Chuan_Hoa` thì nhánh nào cũng nhận cùng dữ liệu sạch. Nếu buộc phải nối tiếp, dùng `{{ $('Chuan_Hoa').item.json.fullName }}`.

### Bước 10 · Chạy trọn luồng

1. Ngoài canvas, bấm **Execute workflow**. Form mở.
2. Điền một khách khác, ví dụ Họ `trần`, Tên `minh  khoa`, Số điện thoại `0912 345 678`, email của bạn thêm `+khoa` trước chữ @ (ví dụ `ten.ban+khoa@gmail.com`). Submit.
3. Kiểm tra: Sheet thêm dòng `Trần Minh Khoa`, Telegram nhận tin, hộp thư nhận email.
4. Mở tab **Executions** của workflow, xem lần chạy mất bao nhiêu giây.

### Bước 11 · Lưu và nộp

1. **Ctrl + S**.
2. Menu `...` cạnh tên workflow → **Download** → lưu `02_DangKy.json`. File không chứa token hay Client Secret.
3. Gửi file cho giảng viên.

### Tự kiểm tra

| ☐ | Đạt khi |
| -- | --- |
| ☐ | Form có 6 ô, nhãn đúng như bảng |
| ☐ | `Chuan_Hoa` ra đúng 7 trường sạch, không còn trường thừa |
| ☐ | Sheet có dòng mới, `phone` còn số 0 đầu, ngày dạng `2026-12-05` |
| ☐ | Gửi form hai lần cùng email: Sheet vẫn một dòng |
| ☐ | Telegram nhận tin, ngày dạng `dd/MM/yyyy` |
| ☐ | (Phụ lục L) Tin vào nhóm Telegram; Zalo nhận tin |
| ☐ | Email cảm ơn có tên riêng của khách |
| ☐ | Gửi form bỏ trống số điện thoại: luồng vẫn chạy |
| ☐ | Giải thích được: vì sao `phone` là String; vì sao nối nhánh từ `Chuan_Hoa`; vì sao chọn `email` làm cột khóa |

Gặp lỗi? Xem **Phụ lục F · Lỗi thường gặp và cách tự sửa**.

<!-- /PDF -->

---

## Phụ lục E2 · Làm Lab 02_DangKy trên n8n Cloud

**Giảng viên:** gửi riêng cho học viên **không cài được n8n trên máy**, trước buổi học ít nhất 1 ngày. Những chỗ `[chưa kiểm chứng]` là chưa thử trên Cloud: giảng viên làm thử bằng một tài khoản dùng thử trước khi gửi, sửa lại cho khớp màn hình thật. Lưu ý lớn nhất là **hạn dùng thử 14 ngày** (mục đầu PDF): nói thật với học viên, không khuyên lách bằng nhiều tài khoản.

<!-- PDF: B2_PhuLucE2_Lab_02DangKy_Cloud | Phụ lục E2 · Làm Lab 02_DangKy trên n8n Cloud | Dành cho bạn chưa cài được n8n trên máy -->

### Trước hết: hạn dùng thử

n8n Cloud cho **dùng thử 14 ngày**, tối đa **1.000 lần chạy** (theo trang giá n8n ngày 23/11/2026). Khóa học dự kiến dùng Cloud ở Buổi 5–6, nên nếu bạn đăng ký từ bây giờ, **bản dùng thử sẽ hết trước Buổi 5**.

| Lựa chọn | Nên làm khi |
| --- | --- |
| **Dùng Cloud cho Buổi 2, đồng thời nhờ giảng viên cài n8n trên máy trước Buổi 3** | Khuyến khích. Gửi giảng viên ảnh chụp lỗi lúc cài (che thông tin cá nhân) |
| Tiếp tục Cloud, trả gói **Starter** khi hết hạn (khoảng 20€/tháng, trả theo năm) | Bạn định dùng n8n lâu dài cho công việc |

> Workflow làm trên Cloud **tải về được** (file JSON) và **mở lại được** trên n8n cài ở máy sau này. Cuối mỗi buổi nhớ tải file.

### Khác gì so với n8n trên máy?

| | n8n trên máy (Phụ lục E) | **n8n Cloud (phụ lục này)** |
| --- | --- | --- |
| Địa chỉ | `http://localhost:5678` | `https://<tên-của-bạn>.app.n8n.cloud` |
| Kết nối Google | Hồ sơ ứng dụng của lớp: dán Client ID, Client Secret | Thường chỉ cần bấm **Sign in with Google** `[chưa kiểm chứng]` |
| Link form | Chỉ máy bạn mở được | **Ai có link cũng mở được**, kể cả điện thoại |
| Tắt máy tính | Workflow dừng | Workflow đã Publish **vẫn chạy** |
| Giới hạn | Không giới hạn số lần chạy | 14 ngày, 1.000 lần chạy |
| Dữ liệu nằm ở | Máy của bạn | Máy chủ của n8n |
| Telegram, Gmail, Sheets, Zalo | Như nhau | Như nhau |

### Bước 0 · Đăng ký và vào n8n Cloud

1. Vào trang `n8n.io` → nút đăng ký dùng thử (**Get started** / **Start free trial**) `[chưa kiểm chứng tên nút]`.
2. Nhập email (dùng **đúng Gmail** bạn dùng cho khóa học), mật khẩu, và **tên workspace**: tên này thành địa chỉ `https://<tên>.app.n8n.cloud`. Đặt ngắn, không dấu, ví dụ `lanho-lan`.
3. Xác nhận email, đăng nhập. Màn hình chính giống trang Overview của Buổi 1.
4. Nếu Buổi 1 bạn chưa có `01_ThongBao`: làm lại theo Phụ lục E Buổi 1 (credential `Telegram_LaNho`) trước khi vào Lab này.

> Đặt múi giờ Việt Nam để giờ trong dữ liệu không bị lệch: trong workflow, menu `...` → **Settings** → **Timezone** → `Asia/Ho_Chi_Minh` `[chưa kiểm chứng: trên Cloud có thể đặt chung cho cả workspace ở trang quản trị]`.

### Bước 1 · Kết nối Google Sheets (Cloud)

1. **Overview** → **Credentials** → **Create credential** → tìm `google sheets` → **Google Sheets OAuth2 API**.
2. Trường hợp A (thường gặp trên Cloud): cửa sổ chỉ có nút **Sign in with Google**. Bấm → chọn tài khoản → **Continue** → tick quyền → **Continue**.
3. Trường hợp B: cửa sổ đòi **Client ID** và **Client Secret**. Hồ sơ ứng dụng của lớp chỉ khai địa chỉ `localhost`, nên **không dùng được** cho Cloud. Chép dòng **OAuth Redirect URL** trong cửa sổ (dạng `https://<tên>.app.n8n.cloud/rest/oauth2-credential/callback`) gửi giảng viên để được thêm vào hồ sơ của lớp; hoặc tự tạo hồ sơ riêng theo Phụ lục K, ở bước ④ dán địa chỉ này.
4. Đổi tên credential: `GoogleSheets_LaNho` → **Save**.

### Bước 2 · Kết nối Gmail (Cloud)

Như Bước 1, chọn loại **Gmail OAuth2 API**, đặt tên `Gmail_LaNho`.

### Bước 3 · Tạo Sheet LaNho_KhachHang

Giống hệt Phụ lục E **Bước 2**: tạo bản sao Sheet mẫu (hoặc tự tạo), tab `DangKy`, hàng 1 có 7 tiêu đề `fullName`, `email`, `phone`, `sanPham`, `ngayUuDai`, `createdAt`, `trangThai`; cột C và E định dạng **Văn bản thuần túy**.

### Bước 4 đến 10 · Dựng workflow

Làm **giống hệt Phụ lục E** từ Bước 4 (workflow và form) đến Bước 10 (chạy trọn luồng), và Phụ lục L nếu thêm nhóm Telegram, Zalo. Chỉ khác mấy chỗ sau:

| Ở bước | Trên Cloud |
| --- | --- |
| Bước 4 · Form, Execute step | Form mở ở địa chỉ `https://<tên>.app.n8n.cloud/form-test/...`. **Mở được trên điện thoại**: copy Test URL gửi sang điện thoại, điền thử bằng điện thoại cho giống khách thật |
| Bước 5 · `createdAt` | Giờ theo múi giờ đã đặt ở Bước 0 |
| Bước 6 · Node Google Sheets | Nếu ô Document hoặc ô Sheet báo **403 - Forbidden**: xem bảng lỗi bên dưới |
| Bước 10 · Chạy trọn luồng | Mỗi lần chạy có thể tính vào hạn mức 1.000 lần. Thử vài lần là đủ |
| Phụ lục L · Zalo | Như trên máy: n8n Cloud gọi ra máy chủ Zalo bình thường |

### Bước 11 · Lưu, tải file, và thử chạy thật (tùy chọn)

1. **Ctrl + S**. Menu `...` → **Download** → `02_DangKy.json`. Gửi giảng viên (có nhánh Zalo thì xóa token trong URL trước).
2. Thử chạy thật: bấm **Publish** → mở node `Form_DangKy`, copy **Production URL** → gửi cho bạn bè điền thử. Mở tab **Executions**: có lần chạy mà bạn không cần bấm gì.
3. Thử xong bấm **Unpublish**. Link chạy thật **ai có cũng gửi được**; để mở là người lạ có thể gửi rác vào Sheet của bạn và tiêu hạn mức lần chạy.

### Lỗi thường gặp trên Cloud

| Hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| Credential Google đòi Client ID, Secret | Workspace không có kết nối Google sẵn | Bước 1, trường hợp B |
| `redirect_uri_mismatch` | Dùng hồ sơ ứng dụng chưa khai địa chỉ Cloud của bạn | Gửi giảng viên dòng OAuth Redirect URL; hoặc tự tạo theo Phụ lục K |
| `access_blocked` | Dùng hồ sơ của lớp mà email chưa có trong danh sách | Nhắn giảng viên |
| Ô Document / ô Sheet báo **403 - Forbidden**, *"Google ... API has not been used in project"* | Hồ sơ ứng dụng chưa bật API đó (thường chỉ gặp ở trường hợp B) | Hồ sơ của lớp: nhắn giảng viên. Hồ sơ riêng: bấm link trong thông báo → Enable |
| Gmail báo *"Forbidden - perhaps check your credentials?"* kèm *"Gmail API has not been used"* | Như dòng trên, thiếu Gmail API | Như dòng trên |
| Không đăng nhập được Cloud sau 14 ngày | Hết hạn dùng thử | Xem mục đầu: cài n8n trên máy, hoặc trả gói |
| Có lần chạy lạ trong Executions | Form đang Publish, người khác gửi vào | Unpublish |

<!-- /PDF -->

---

## Phụ lục F · Lỗi thường gặp và cách tự sửa

<!-- PDF: B2_PhuLucF_LoiThuongGap | Phụ lục F · Lỗi thường gặp và cách tự sửa | Đọc thông báo lỗi trước, rồi tra bảng này -->

### Ba thói quen khi gặp lỗi

1. **Đọc nguyên văn thông báo lỗi** màu đỏ. Nó thường nói thẳng nguyên nhân.
2. **Mở cột INPUT** của node bị lỗi: dữ liệu đi vào có đúng như bạn nghĩ không? Có đúng tên trường không?
3. **Xem ngược lên một node**: lỗi ở Google Sheets thường bắt nguồn từ dữ liệu ở `Chuan_Hoa`. Và với Sheets, n8n báo xanh chưa chắc đã đúng: **mở Sheet ra nhìn**.

### Ba lỗi của slide 19

| Lỗi | Trông thế nào | Cách chữa |
| --- | --- | --- |
| **Sai kiểu** | Lỗi **im lặng**: Google Sheets biến `0901234567` thành `901234567`, không báo gì | `phone` để String ở `Chuan_Hoa`; cột phone (và cột ngày) trên Sheet định dạng **Văn bản thuần túy** trước khi ghi |
| **Giá trị rỗng** | Một trường trống ở node sau; hoặc lỗi *"Cannot read properties of undefined"* và luồng dừng | Ô quan trọng: bật Required trong form. Ô không bắt buộc: thêm phao `\|\| ''`. Không đổi nhãn form sau khi đã map |
| **Hết hạn hoặc bị thu hồi thẻ** | Lỗi 401, *Unauthorized*, *invalid_grant* | Mở credential, bấm **Sign in with Google** lại |

### Lỗi khi kết nối Google (slide 12, 13)

| Hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| `access_blocked`, "has not completed the Google verification process" | Email chưa có trong danh sách của lớp (Test users), hoặc bạn chọn nhầm tài khoản | Đăng nhập đúng tài khoản đã gửi giảng viên; vẫn lỗi thì nhắn giảng viên |
| `redirect_uri_mismatch` | n8n của bạn không chạy ở `http://localhost:5678` (cổng khác, hoặc mở bằng `127.0.0.1`) | Mở n8n bằng `http://localhost:5678`. Cổng khác thì báo giảng viên |
| `invalid_client` | Client ID hoặc Secret dán thiếu, thừa dấu cách | Dán lại cẩn thận |
| Cửa sổ Google không bật lên | Trình duyệt chặn cửa sổ bật lên | Cho phép pop-up với `localhost`, bấm lại |
| `invalid_grant` sau vài ngày | Hồ sơ ứng dụng ở chế độ thử nghiệm, thẻ hết hạn sau khoảng 7 ngày | Mở credential, Sign in with Google lại |

### Lỗi trong Lab A: Form và Chuan_Hoa

| Hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| Bấm Execute step, form không mở | Trình duyệt chặn tab mới | Copy **Test URL** ở đầu cửa sổ node, dán vào tab mới |
| Gửi form xong n8n không nhận | Test URL chỉ nhận một lần sau khi bấm Execute | Bấm Execute step lại rồi gửi lại |
| Bạn bè mở link form không được | Form chạy trên `localhost`, chỉ máy bạn mở được | Bình thường. Buổi 5 dùng Cloud |
| Một trường trong `Chuan_Hoa` ra trống | Nhãn form khác tên trong biểu thức (thừa dấu cách, khác hoa thường), hoặc đã đổi nhãn | Kéo thả lại trường từ cột INPUT |
| Biểu thức hiện nguyên chữ `{{ ... }}` | Ô đang ở **Fixed** | Bấm **Expression** |
| Dòng xem trước báo lỗi cú pháp | Thiếu ngoặc `)`, thiếu dấu `'`, hoặc viết `$json.Số điện thoại` không có ngoặc vuông | Đếm ngoặc; trường có dấu/khoảng trắng dùng `$json['...']` |
| OUTPUT vẫn có `submittedAt`, `formMode` | *Include Other Input Fields* đang bật | Tắt công tắc |
| Tên bị hỏng chữ có dấu (ví dụ `NguyễN`) | `toTitleCase()` không hợp với chữ tiếng Việt | Bỏ `.toTitleCase()`, giữ `.trim()` |
| Kéo thả xong, ô Name có `{{ }}` | Thả nhầm vào ô Name | Xóa, gõ lại tên, thả vào ô Value |
| `createdAt` có đuôi `-05:00` thay vì `+07:00` | n8n đang chạy theo múi giờ mặc định, không phải giờ Việt Nam | Không sai thời điểm. Muốn sửa: Settings của workflow → Timezone → `Asia/Ho_Chi_Minh`. Buổi 6 học kỹ |

### Lỗi trong Lab B: Google Sheets

| Hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| Ô Document hoặc ô Sheet báo **Could not load list · 403 - Forbidden**, *"Google ... API has not been used in project"* | Hồ sơ ứng dụng Google chưa bật **API có tên trong thông báo**: ô Document cần **Drive API**, ô Sheet cần **Sheets API** (ô trên chạy được, ô dưới vẫn có thể lỗi) | Hồ sơ của lớp: nhắn giảng viên. Hồ sơ riêng: bấm link trong thông báo → Enable, chờ 1–2 phút, mở lại node |
| Không thấy file `LaNho_KhachHang` trong danh sách | Sheet nằm ở tài khoản Google khác với tài khoản trong credential | Tạo bản sao Sheet bằng đúng tài khoản đã Sign in, hoặc Sign in lại bằng tài khoản có Sheet |
| Không thấy 7 ô để map | Chọn sai tab, hoặc hàng 1 trống | Chọn tab `DangKy`; kiểm tra hàng 1 có đủ 7 tiêu đề |
| Lỗi quyền (*insufficient permission*, 403) | Lúc Sign in đã bỏ tick một quyền | Sign in with Google lại, tick đủ quyền |
| `phone` mất số 0 đầu | Cột C chưa định dạng Văn bản thuần túy | Định dạng cột C, xóa dòng lỗi, chạy lại |
| Ngày hiện thành số lạ hoặc đổi định dạng | Cột E chưa định dạng Văn bản thuần túy, Sheets tự đổi sang kiểu ngày | Định dạng cột E là Văn bản thuần túy |
| Map Automatically bỏ sót một cột | Tên trường khác tên cột một chữ | So tên từng chữ, hoặc dùng Map Each Column Manually |
| Append or update vẫn thêm dòng mới | Email lần hai khác lần một (chữ hoa, dấu cách), hoặc chưa chọn Column to match on | Kiểm tra OUTPUT `Chuan_Hoa`; chọn `email` ở Column to match on |
| Lỗi "column to match on" không tìm thấy | Tiêu đề cột `email` trên Sheet khác chữ | Sửa tiêu đề cột cho đúng `email` |
| Sheet có hai dòng giống nhau | Đã Execute hai lần với Append row | Xóa dòng thừa (chuột phải số dòng → Xóa hàng); chuyển sang Append or update |

### Lỗi trong Lab C: Telegram và Gmail

| Hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| Tin có `Invalid DateTime` | `ngayUuDai` trống hoặc sai định dạng | Kiểm tra OUTPUT `Chuan_Hoa` |
| Tin trống các trường | Telegram nối sau `Luu_Sheets`, `$json` là kết quả của Sheets | Nối Telegram từ `Chuan_Hoa` |
| `chat not found`, `Unauthorized` | Như Buổi 1: Chat ID sai, token sai | Xem Phụ lục F Buổi 1 |
| **"Forbidden - perhaps check your credentials?"** kèm *"Gmail API has not been used in project"* | Hồ sơ ứng dụng chưa bật **Gmail API** (credential không sai) | Hồ sơ của lớp: nhắn giảng viên. Hồ sơ riêng: bấm link trong thông báo → Enable, chờ 1–2 phút, chạy lại |
| Gmail báo lỗi quyền (không nhắc tên API) | Lúc Sign in bỏ tick quyền gửi email | Mở `Gmail_LaNho`, Sign in lại, tick đủ |
| Email vào Thư rác | Email tự động gửi lần đầu | Đánh dấu "Không phải thư rác" |
| Email hiện nguyên chữ `<p>`, `<b>` | Email Type đang là Text | Đổi Email Type sang HTML |
| Nhóm Telegram: `chat not found` | Chat ID nhóm thiếu dấu trừ, hoặc bot chưa ở trong nhóm | Kiểm tra Chat ID; thêm bot vào nhóm |
| Nhóm Telegram: *"group chat was upgraded to a supergroup chat"* | Telegram nâng cấp nhóm, Chat ID đổi sang `-100...` | Lấy lại Chat ID |

### Lỗi khi gửi Zalo (Lab D, Phụ lục L)

| Hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| `getUpdates` trả `ok: false`, *Request timeout*, 408 | Không phải lỗi token: 30 giây không có tin mới | Bấm Execute trước, rồi nhắn bot trong 30 giây |
| Lỗi 404 | URL sai: thiếu chữ `bot` trước token, sai `sendMessage` | Sửa URL |
| Lỗi 410 | `chat_id` không hợp lệ | Lấy lại `chat_id` bằng getUpdates |
| Lỗi 422 | Bot không được gửi tới mã này (ví dụ mã nhóm Zalo khi tính năng nhóm chưa mở) | Gửi cho người đã nhắn bot |
| Lỗi 429 | Hết 3.000 tin/tháng của gói miễn phí | Chờ tháng sau |
| Không tìm được Zalo Bot Manager | Đang tìm trên Zalo PC | Dùng app Zalo điện thoại |

### Lỡ lộ khóa

| Bị lộ | Làm ngay |
| --- | --- |
| Client Secret của lớp | Báo giảng viên để tạo secret mới, rồi cập nhật credential theo secret mới |
| Client Secret của riêng bạn (Phụ lục K) | Google Cloud → Clients → mở client → tạo secret mới, xóa secret cũ → cập nhật credential trong n8n |
| Token Telegram | Nhắn @BotFather `/revoke` (như Buổi 1) |
| Token Zalo Bot | Zalo Bot Creator → reset token → dán token mới vào URL node `Gui_Zalo` |

<!-- /PDF -->

---

## Phụ lục G · Tóm tắt Buổi 2 và bài về nhà

<!-- PDF: B2_PhuLucG_TomTat_BaiVeNha | Phụ lục G · Tóm tắt Buổi 2 và bài về nhà | Ôn lại kiến thức và hoàn thành bài trước Buổi 3 -->

### 5 điểm cần nhớ

1. **Data mapping** là chép phiếu: nguồn nói kiểu của khách, đích nói kiểu của máy. Ba việc: **đổi tên, đổi định dạng, thêm trường**.
2. **Edit Fields** là bàn làm sạch, và với Google Sheets nó là **người gác cửa**: tắt *Include Other Input Fields* để bỏ trường thừa; đặt tên trường **trùng tên cột**; số điện thoại là **chữ (String)**; ngày lưu **ISO** (`2026-12-05`).
3. **CRUD**: Create, Read, Update, Delete. **Update và Delete phải biết dòng nào**: cột khóa như `email` (Column to match on). **Append or update** chống trùng.
4. **OAuth**: không đưa mật khẩu; Google cấp thẻ có quyền giới hạn và có hạn. Thẻ hết hạn hay bị thu hồi thì **Sign in with Google** lại.
5. **Nối các nhánh từ một chỗ làm sạch** (`Chuan_Hoa`) để mọi nhánh dùng `$json` an toàn. **Đổi nhãn form là gãy mapping.** Muốn gửi cho ai khác (nhóm Telegram): **đổi Chat ID**. Ứng dụng không có node sẵn (Zalo): **HTTP Request**.

### Bảng làm sạch của `02_DangKy`

| Form (nguồn) | Khách gõ | Đích | Lưu thành |
| --- | --- | --- | --- |
| `Họ` + `Tên` | `  nguyễn` + `thị LAN ` | `fullName` | `Nguyễn Thị Lan` |
| `Email` | `  Lan.Nguyen@Gmail.com` | `email` | `lan.nguyen@gmail.com` |
| `Số điện thoại` | `090.123.4567` | `phone` | `0901234567` |
| `Sản phẩm quan tâm` | `Bộ ấm trà` | `sanPham` | `Bộ ấm trà` |
| `Ngày nhận ưu đãi` | chọn trên lịch | `ngayUuDai` | `2026-12-05` |
| (không có) | | `createdAt` | giờ xử lý, chuẩn ISO |
| (không có) | | `trangThai` | `Mới` |

### CRUD trong Google Sheets

| CRUD | Thao tác trong node Google Sheets |
| --- | --- |
| Create | Append row in sheet |
| Read | Get row(s) in sheet |
| Update | Update row in sheet (Column to match on) |
| Delete | Delete rows or columns |
| Chống trùng | Append or update row in sheet |

### Tự kiểm tra (trả lời không nhìn tài liệu)

1. Data mapping là gì? Cho một ví dụ trong `02_DangKy`.
2. Vì sao `phone` là String, và cột phone trên Sheet phải định dạng Văn bản thuần túy?
3. Muốn sửa một khách trong Google Sheets, n8n cần biết gì?
4. OAuth khác việc đưa mật khẩu ở chỗ nào?
5. Vì sao các nhánh nối từ `Chuan_Hoa` thay vì nối tiếp nhau?
6. Muốn tin Telegram vào nhóm thay vì nhắn riêng, đổi gì?

### Bài về nhà

| # | Việc | Bắt buộc |
| - | --- | --- |
| 1 | Làm lại `02_DangKy` một mình: form, `Chuan_Hoa`, Google Sheets (chống trùng theo email), Telegram riêng **và nhóm**, Gmail (Phụ lục E, L) | Có |
| 2 | **Bài của slide 20:** nhận phản hồi Google Form, ghi sang một tab khác, gửi thư cảm ơn (hướng dẫn bên dưới) | Khuyến khích |
| 3 | Tạo **Zalo Bot** (trên app điện thoại) và thêm nhánh `Gui_Zalo` (Phụ lục L, Phần 2) | Khuyến khích |
| 4 | Tự tạo hồ sơ ứng dụng Google của riêng bạn theo **Phụ lục K**, để dùng tiếp n8n trên máy sau khóa học (hồ sơ của lớp đóng sau Buổi 4) | Tùy chọn |
| 5 | Tải `02_DangKy.json` (và `02_PhanHoi.json` nếu làm bài 2), gửi giảng viên. Có nhánh Zalo: **xóa token trong URL trước khi tải** | Có |

### Hướng dẫn bài 2: phản hồi từ Google Form

**Sơ đồ:**

```text
Google Form ──ghi──► Sheet "LaNho_PhanHoi"
                          │  (n8n hỏi mỗi phút: có dòng mới không?)
                          ▼
[Google Sheets Trigger] ──► [Chuan_Hoa_PhanHoi] ──┬──► Google Sheets: tab PhanHoi của LaNho_KhachHang (file KHÁC)
                                                  └──► Gmail: thư cảm ơn
```

1. Mở Google Forms, tạo form **Phản hồi Lá Nhỏ Store** với 4 câu: `Họ tên` (Trả lời ngắn), `Email` (Trả lời ngắn), `Mức hài lòng` (Phạm vi tuyến tính 1–5), `Góp ý` (Đoạn).
2. Tab **Câu trả lời** → **Liên kết với Trang tính** → tạo bảng tính mới `LaNho_PhanHoi`. Điền thử form 1 lần.
3. Trong file `LaNho_KhachHang`, thêm tab `PhanHoi`, hàng 1: `tenKhach`, `email`, `diem`, `gopY`, `createdAt`.
4. n8n: tạo credential loại **Google Sheets Trigger OAuth2 API**, dùng **cùng Client ID, Client Secret** như Bước 1 Phụ lục E. Đặt tên `GoogleSheetsTrigger_LaNho`.
5. Workflow mới `02_PhanHoi`. Trigger: **On app event** → **Google Sheets** → **On row added**. Credential vừa tạo. Document `LaNho_PhanHoi`, sheet câu trả lời. Poll: **Every Minute**.
6. Bấm nút lấy sự kiện thử (Fetch Test Event) để thấy dòng đã điền. Để ý: tên trường chính là **tiêu đề câu hỏi** (có dấu), cộng cột thời gian Google tự thêm.
7. **Edit Fields** `Chuan_Hoa_PhanHoi`: `tenKhach`, `email` (trim, chữ thường), `diem` (Type **Number**), `gopY`, `createdAt` = `{{ $now.toISO() }}`.
8. Hai nhánh từ `Chuan_Hoa_PhanHoi`: Google Sheets **Append row** vào tab `PhanHoi` của file **`LaNho_KhachHang`**; Gmail gửi thư cảm ơn có tên khách.
9. Chạy thử bằng Execute workflow. Đạt rồi thì **Publish**, điền Google Form lần nữa, chờ 1–2 phút xem tab Executions.
10. Thử xong **Unpublish** nếu không muốn n8n hỏi Google mỗi phút.

> **Cạm bẫy vòng lặp:** **không** ghi vào chính file `LaNho_PhanHoi`. Nếu ghi vào đó, n8n thấy "có dòng mới" do chính nó ghi, lại chạy, lại ghi, không bao giờ dừng.

> Bài này dùng kiểu **polling**: n8n hỏi Google mỗi phút, nên chậm hơn form của n8n. Bản local chỉ hỏi khi máy bật và n8n đang chạy.

> Để ý cột `diem`: lần này là **Number**, vì điểm hài lòng có thể tính trung bình. Ngược với số điện thoại.

> Slide 20 ghi "ghi đồng thời vào Google Sheets & Airtable". Lớp mình không dùng Airtable, nên chỉ ghi Google Sheets.

### Chuẩn bị cho Buổi 3

| ☐ | Việc |
| -- | --- |
| ☐ | Bật n8n trước giờ học ít nhất **10 phút** |
| ☐ | `02_DangKy` chạy được, đã gửi file JSON |
| ☐ | Thẻ Google hết hạn sau khoảng 7 ngày: trước giờ học mở `GoogleSheets_LaNho`, bấm **Sign in with Google** lại nếu báo lỗi |
| ☐ | Tải file dữ liệu 50 đơn hàng giảng viên gửi trong nhóm lớp |
| ☐ | **Chưa** đăng ký n8n Cloud (đăng ký sát Buổi 5) |

<!-- /PDF -->

---

## Phụ lục K · Tự tạo hồ sơ ứng dụng Google (OAuth client) cho n8n local

**Giảng viên:** dùng chính phụ lục này để tạo **client chung của lớp** trước buổi học, khác học viên ở ba chỗ:

| Chỗ | Học viên làm cho mình | Giảng viên làm cho lớp |
| --- | --- | --- |
| Project name | `n8n-LaNho` | `n8n-LaNho-MCI` |
| App name (bước ③.2) | `n8n LaNho` | `n8n Lá Nhỏ (lớp MCI)` |
| Test users (bước ③.5) | Email của mình | **Email của cả lớp** (thu ở Phụ lục A) + email giảng viên |

Làm xong, chụp ảnh từng màn hình (che email, Client Secret), đối chiếu với các bước dưới; giao diện Google Cloud đổi thường xuyên, sửa chữ cho khớp màn hình thật rồi chạy lại script tạo PDF. Sau Buổi 4: xóa client lớp hoặc tạo secret mới để đóng lại.

<!-- PDF: B2_PhuLucK_KetNoiGoogle | Phụ lục K · Tự tạo hồ sơ ứng dụng Google cho n8n | Bài tùy chọn, khoảng 30 phút, làm một lần trên n8n cài trên máy bạn -->

### Khi nào bạn cần phần này?

Trên lớp, bạn kết nối Google bằng **hồ sơ ứng dụng của lớp** do giảng viên tạo. Hồ sơ đó sẽ **đóng sau Buổi 4** (Buổi 5 lớp chuyển lên n8n Cloud). Nếu sau đó bạn vẫn muốn n8n **cài trên máy** đọc ghi Google Sheets và gửi Gmail, bạn tự tạo một hồ sơ riêng theo hướng dẫn này. Miễn phí, chỉ làm **một lần**.

```text
 ① Tạo project ─► ② Bật 3 API ─► ③ Màn hình đồng ý + Test users
                                              │
 ⑥ n8n: Sign in with Google ◄─ ⑤ Copy Client ID, Secret ◄─ ④ Tạo OAuth client + Redirect URI
```

> Giao diện Google Cloud thay đổi thường xuyên. Nếu tên nút khác hướng dẫn, tìm chữ gần giống. Kẹt quá 10 phút ở một bước: chụp **thông báo lỗi** (che email) gửi nhóm lớp.

### Trước khi bắt đầu

| ☐ | Cần có |
| -- | --- |
| ☐ | Tài khoản Google của bạn, đã đăng nhập trên trình duyệt |
| ☐ | n8n đang chạy ở `http://localhost:5678` |

### ① Tạo project

1. Mở `console.cloud.google.com`. Lần đầu: đồng ý điều khoản.
2. Bấm ô chọn project ở thanh trên cùng → **New project** (Dự án mới).
3. Project name: `n8n-LaNho` → **Create**. Chờ vài giây, chọn project vừa tạo (tên hiện ở thanh trên cùng).

### ② Bật 3 API

1. Menu ☰ → **APIs & Services** → **Library**.
2. Tìm và bấm **Enable** cho từng API: **Google Sheets API**, **Google Drive API**, **Gmail API**.

> Drive API cần để n8n hiện **danh sách file Sheet** cho bạn chọn.

### ③ Màn hình đồng ý và Test users

1. Menu ☰ → **APIs & Services** → **OAuth consent screen** (giao diện mới có thể tên **Google Auth Platform**) → **Get started**.
2. **App name:** `n8n LaNho`. **User support email:** email của bạn. → Next.
3. **Audience:** chọn **External** → Next.
4. **Contact information:** email của bạn → Next → đồng ý chính sách → **Create**.
5. Vào mục **Audience** → **Test users** → **Add users** → nhập **email Google của bạn** → Save.

> Bước 5 rất hay bị quên. Thiếu nó, lúc đăng nhập sẽ bị chặn (`access_blocked`).

### ④ Tạo OAuth client và khai Redirect URI

1. Mở n8n ở tab khác: **Overview → Credentials → Create credential** → tìm `google sheets` → chọn **Google Sheets OAuth2 API**. Cửa sổ credential có dòng **OAuth Redirect URL**, thường là `http://localhost:5678/rest/oauth2-credential/callback`. Bấm để **copy**. Để cửa sổ này mở.
2. Quay lại Google Cloud: mục **Clients** (hoặc **APIs & Services → Credentials → Create credentials → OAuth client ID**).
3. **Application type:** **Web application**. Name: `n8n local`.
4. **Authorized redirect URIs** → **Add URI** → **dán** địa chỉ vừa copy. Không gõ tay.
5. Bấm **Create**.

### ⑤ Copy Client ID và Client Secret

1. Google hiện **Client ID** và **Client Secret**. Copy cả hai (có thể chỉ hiện Secret **một lần**: bấm tải file JSON để giữ, cất ở chỗ riêng tư).
2. Không chụp màn hình, không dán vào nhóm chat.

### ⑥ Chuyển credential sang hồ sơ của bạn

1. Mở credential `GoogleSheets_LaNho` đang có trong n8n. Thay **Client ID** và **Client Secret** của lớp bằng của bạn.
2. Bấm **Sign in with Google** → chọn tài khoản → *"Google hasn't verified this app"* bấm **Continue** (ứng dụng là của chính bạn) → tick quyền → **Continue**.
3. **Save**. Làm y hệt với `Gmail_LaNho` (và `GoogleSheetsTrigger_LaNho` nếu đã làm bài 2).

> Một hồ sơ ứng dụng, nhiều credential. Workflow không cần sửa gì: chúng vẫn dùng đúng tên credential cũ.

### Lỗi thường gặp

| Hiện tượng | Cách sửa |
| --- | --- |
| `redirect_uri_mismatch` | Redirect URI ở Google khác n8n. Copy lại từ cửa sổ credential n8n, dán vào client |
| `access_blocked` | Thêm email vào **Test users** (bước ③.5) |
| "API has not been used in project..." | Bật đủ 3 API (bước ②), chờ 1–2 phút |
| Ô Document hoặc ô Sheet báo **403 - Forbidden**, *"Google ... API has not been used..."* | Bật **đúng API có tên trong thông báo** (ô Document: Drive API; ô Sheet: Sheets API; node Gmail: Gmail API). Bấm link trong thông báo → Enable, chờ 1–2 phút, mở lại node |
| `invalid_grant` sau khoảng 7 ngày | Hồ sơ ở chế độ Testing nên thẻ hết hạn. Mở credential, Sign in with Google lại |

<!-- /PDF -->

---

## Phụ lục L · Gửi tin vào nhóm Telegram và qua Zalo Bot

Dùng chung cho n8n cài trên máy và n8n Cloud. Lab C (nhóm Telegram) và Lab D (Zalo). Giảng viên đã chạy thật cả hai ngày 30/11/2026.

<!-- PDF: B2_PhuLucL_Nhom_Telegram_Zalo | Phụ lục L · Gửi tin vào nhóm Telegram và qua Zalo Bot | Thêm hai nhánh báo tin cho workflow 02_DangKy -->

### Bạn sẽ thêm hai nhánh

```text
                                  ┌──► [Bao_Nhom_Telegram]   Telegram: báo vào nhóm của shop
[Form_DangKy] ──► [Chuan_Hoa] ────┤
                                  └──► [Gui_Zalo]            HTTP Request → Zalo Bot
```

> **Token cho biết bot nào gửi. Chat ID cho biết gửi cho ai.** Đổi người nhận (người khác, nhóm) chỉ là đổi Chat ID.

### Phần 1 · Telegram: gửi vào nhóm (khoảng 10 phút)

**Cần có:** con bot Telegram và credential `Telegram_LaNho` từ Buổi 1; node `Bao_Telegram` đã chạy.

1. Telegram → **Nhóm mới** (New Group) → đặt tên, ví dụ `Lá Nhỏ · Đơn hàng` → thêm **con bot của bạn** (gõ username của bot) → Tạo.
2. Mở thông tin nhóm → **Quản trị viên** → **Thêm quản trị viên** → chọn bot → Lưu.
3. Gửi một tin bất kỳ trong nhóm, ví dụ `chào bot`.
4. **Lấy Chat ID của nhóm** (luôn là số **âm**):
5. Cách 1 (dễ nhất): mở **Telegram Web** `web.telegram.org` trên máy tính, bấm vào nhóm, nhìn **đuôi địa chỉ** trên thanh trình duyệt: dãy số sau dấu `#`, ví dụ `#-1001234567890` → Chat ID là `-1001234567890`.
6. Cách 2: trên **máy riêng, không chia sẻ màn hình**, mở `https://api.telegram.org/bot<TOKEN>/getUpdates` (thay `<TOKEN>` bằng token bot), tìm đoạn `"chat":{"id":-100...`. Đường link này chứa token: không chụp, không gửi cho ai.
7. Trong n8n: chọn node `Bao_Telegram`, **Ctrl + C**, **Ctrl + V**. Nối node mới từ **`Chuan_Hoa`**. Đổi **Chat ID** thành số âm vừa lấy. Đổi tên: `Bao_Nhom_Telegram`.
8. **Execute step**. Tin hiện trong nhóm.

| Lỗi | Cách sửa |
| --- | --- |
| `chat not found` | Chat ID thiếu dấu trừ, hoặc bot chưa ở trong nhóm |
| *"group chat was upgraded to a supergroup chat"* | Telegram đã nâng cấp nhóm, Chat ID đổi sang dạng `-100...`. Lấy lại Chat ID |
| Không có lỗi nhưng không thấy tin | Bot bị hạn chế quyền gửi trong nhóm. Cho bot làm quản trị viên |
| `getUpdates` không có tin của nhóm | Gửi lại một tin trong nhóm, hoặc gõ `/start@tenbot` trong nhóm, rồi mở lại link |

> Ngoài đời: shop tạo một nhóm nội bộ, thêm bot vào. Mọi thông báo đổ vào nhóm, cả đội cùng thấy, không phải lấy Chat ID từng người.

### Phần 2 · Zalo Bot (khoảng 20 phút)

**Vì sao dùng HTTP Request?** n8n có sẵn node Telegram, Gmail, Google Sheets, nhưng **không có node Zalo**. Khi một ứng dụng không có node sẵn, bạn dùng node **HTTP Request** và tự điền ba thứ, như viết một lá thư: **địa chỉ** (URL), **cách gửi** (POST), **nội dung** (gửi cho ai, gửi gì).

**Bước 1 · Tạo bot, BẮT BUỘC trên app Zalo điện thoại** (Zalo PC không tìm được Official Account)

1. App Zalo điện thoại → tìm **Zalo Bot Manager** (chọn tab Official Account nếu có) → chọn OA có dấu xác thực → **Quan tâm**.
2. Trong khung chat, bấm menu **Tạo bot**. Ứng dụng **Zalo Bot Creator** mở ra.
3. Đặt tên bot, **bắt buộc bắt đầu bằng "Bot"**, ví dụ `Bot LaNho Lan` → **Tạo Bot**.
4. Zalo nhắn cho bạn **Bot Token** dạng `123456789:abc-xyz`. Tin này hiện cả trên Zalo PC: copy token vào Notepad.

> Token không hết hạn cho tới khi bạn tự reset trong Zalo Bot Creator. Không chụp, không dán vào nhóm chat. Lỡ lộ: reset ngay.

**Bước 2 · Lấy chat_id của bạn**

1. n8n → workflow nháp `99_ThuZalo` → **Trigger manually** → `+` → **HTTP Request**.
2. **Method:** `POST`. **URL:** `https://bot-api.zaloplatforms.com/bot<TOKEN>/getUpdates` (thay `<TOKEN>`, dán **liền sau chữ `bot`**, không dấu cách, không dấu `<` `>`). Send Body: tắt.
3. Bấm **Execute step**, rồi **ngay trong 30 giây** nhắn cho bot một câu trên Zalo (ví dụ `test`).
4. OUTPUT (chọn JSON): tìm `result` → `message` → `chat` → `id`. Copy giá trị đó: đó là `chat_id` của bạn.

> Ra `"ok": false`, `"description": "Request timeout"`, `error_code` 408: **không phải lỗi token**. Zalo chờ khoảng 30 giây mà không có tin **mới**. Bấm Execute trước, rồi nhắn bot trong 30 giây.

**Bước 3 · Thêm nhánh Gui_Zalo vào 02_DangKy**

1. Mở `02_DangKy`. `+` từ **`Chuan_Hoa`** → **HTTP Request**.
2. Điền:

| Ô | Giá trị |
| --- | --- |
| Method | `POST` |
| URL | `https://bot-api.zaloplatforms.com/bot<TOKEN>/sendMessage` |
| Send Body | Bật |
| Body Content Type | JSON |
| Specify Body | Using Fields Below |
| Body Parameters: `chat_id` | `chat_id` của bạn (Fixed) |
| Body Parameters: `text` | Expression, nội dung như `Bao_Telegram` (tối đa 2.000 ký tự) |

3. Đổi tên: `Gui_Zalo`. **Execute step**. Zalo nhận tin. OUTPUT có `"ok": true` và `message_id`.
4. Xóa workflow nháp `99_ThuZalo` (có token trong URL).

| Lỗi | Cách sửa |
| --- | --- |
| `"ok": false` | Đọc ô `description` trong OUTPUT |
| Lỗi 404 | URL sai: thiếu chữ `bot` trước token, hoặc gõ sai `sendMessage` (phân biệt hoa thường) |
| Token sai | Dán lại token, không thừa dấu cách |
| Lỗi 410 | `chat_id` không hợp lệ |
| Lỗi 422 | Bot không được phép gửi tới `chat_id` này (ví dụ mã một nhóm chưa mở tính năng) |
| Lỗi 429 | Hết hạn mức tin trong tháng của bot |

### Zalo: những điều cần biết

| Câu hỏi | Trả lời (theo tài liệu chính thức bot.zaloplatforms.com, 30/11/2026) |
| --- | --- |
| Gói miễn phí được gì? | Tối đa **3 bot**; mỗi bot tối đa **50 người dùng**; **3.000 tin/tháng** |
| Gửi vào **nhóm Zalo** được không? | **Chưa ổn định.** Tính năng bot trong nhóm đang **thử nghiệm (Beta)**, Zalo ghi "sẽ được ra mắt trong thời gian tới". Khi mở, cách làm trong n8n chỉ khác `chat_id` |
| Bot nhắn cho người chưa từng nhắn bot? | Tài liệu không nói rõ. Chắc chắn nhất: người nhận nhắn bot trước |
| Gửi tới **số điện thoại** khách? | Đó là **ZNS** qua Zalo Official Account doanh nghiệp, có phí từng tin, mẫu tin phải được duyệt |
| Dùng tài khoản Zalo cá nhân để gửi tự động? | Không có API chính thức; công cụ giả lập vi phạm điều khoản, dễ bị khóa tài khoản |

> **Bảo mật:** token Zalo nằm **ngay trong URL** của node, không cất được vào credential như Telegram. File JSON tải về **có chứa token**. Trước khi gửi file cho ai: mở node `Gui_Zalo`, xóa token khỏi URL, rồi mới Download.

<!-- /PDF -->

---

## Phụ lục J · Bảng chiếu song song với slide

Giảng viên mở file PDF này ở một cửa sổ riêng, lật đúng trang khi tới slide tương ứng. Nội dung đã **sửa các chỗ slide nói chưa chính xác hoặc khác lớp mình làm** (xem phần ⚠ từng slide). Gửi được cho học viên sau buổi học.

| Trang | Chiếu cùng slide | Nội dung |
| --- | --- | --- |
| 1 | Slide 4 | Nguồn và đích của `02_DangKy` |
| 2 | Slide 6 | 4 việc của Edit Fields |
| 3 | Slide 8 | CRUD trong Google Sheets |
| 4 | Slide 9 | Google Sheets hay Airtable, vì sao lớp chọn Sheets |
| 5 | Slide 15 | Sơ đồ `02_DangKy` và các chỗ khác slide |
| 6 | Slide 15 | Ngoài đời: chọn form nào |
| 7 | Lab D | Zalo: HTTP Request điền 3 thứ |

<!-- PDF: B2_BangChieu | Bảng chiếu Buổi 2 | Các bảng chiếu song song với slide | chieu -->

### Slide 4 · Data mapping: chép phiếu của khách sang sổ của shop

| Form (nguồn) | Khách gõ | Sổ (đích) | Lưu thành | Việc phải làm |
| --- | --- | --- | --- | --- |
| `Họ` + `Tên` | `  nguyễn` + `thị LAN ` | `fullName` | `Nguyễn Thị Lan` | **Ghép**, bỏ khoảng trắng, viết hoa chữ đầu |
| `Email` | `  Lan.Nguyen@Gmail.com` | `email` | `lan.nguyen@gmail.com` | Bỏ khoảng trắng, **chữ thường** |
| `Số điện thoại` | `090.123.4567` | `phone` | `0901234567` | **Chỉ giữ chữ số** |
| `Sản phẩm quan tâm` | `Bộ ấm trà` | `sanPham` | `Bộ ấm trà` | **Đổi tên** |
| `Ngày nhận ưu đãi` | chọn trên lịch | `ngayUuDai` | `2026-12-05` | Giữ **ISO** |
| (không có) | | `createdAt` | giờ xử lý | **Thêm** |
| (không có) | | `trangThai` | `Mới` | **Thêm** |

> **Quy tắc ngày:** cất vào sổ thì dùng **ISO** `2026-12-05`; viết cho người đọc thì dùng `05/12/2026`.

### Slide 6 · Edit Fields làm 4 việc

| Việc | Làm thế nào | Ví dụ |
| --- | --- | --- |
| **Bỏ trường thừa** | **Tắt** *Include Other Input Fields* | Bỏ `submittedAt`, `formMode` |
| **Đổi tên** | Trường mới, tên theo đích, giá trị kéo từ trường cũ | `Sản phẩm quan tâm` → `sanPham` |
| **Ghép, tính** | Biểu thức `{{ }}` | `fullName` = Họ + Tên |
| **Ép kiểu** | Chọn **Type**: String, Number, Boolean... | `phone` là **String** |

> **Số điện thoại là chữ, không phải số.** Lưu kiểu số sẽ mất số 0 đầu. Thứ gì không cộng trừ nhân chia thì lưu là chữ.

### Slide 8 · CRUD trong Google Sheets

| CRUD | Node Google Sheets | Cần biết "dòng nào"? |
| --- | --- | --- |
| **Create** (thêm) | Append row in sheet | Không: thêm vào cuối |
| **Read** (đọc) | Get row(s) in sheet | Lọc theo điều kiện |
| **Update** (sửa) | Update row in sheet | **Có**: cột khóa (Column to match on) |
| **Delete** (xóa) | Delete rows or columns | **Có** |
| Chống trùng | Append or update row in sheet | **Có**: cột so trùng (`email`) |

> **Cột khóa:** cột mà mỗi dòng một giá trị, không trùng: email, số điện thoại, mã đơn. Sửa theo tên là sửa nhầm.

### Slide 9 · Google Sheets hay Airtable?

| | Google Sheets | Airtable |
| --- | --- | --- |
| Giống | Tờ giấy kẻ ô | Cuốn sổ có mẫu in sẵn |
| Kiểu cột | Lỏng, ghi gì cũng được | **Chặt**: sai kiểu là báo lỗi |
| Liên kết bảng | VLOOKUP | Linked Record |
| Chi phí | **Miễn phí** | Bản miễn phí có giới hạn; gói trả phí theo người dùng mỗi tháng |
| Ai dùng được | **Ai cũng quen** | Ở Việt Nam ít người biết |
| Kết nối n8n | OAuth Google | Token |
| Hợp với | Shop nhỏ, ghi nhanh, báo cáo, chia sẻ | Đội làm dữ liệu, nhiều bảng |

> **Lá Nhỏ Store dùng Google Sheets.** Sheets lỏng, nên **n8n gác cửa**: làm sạch ở `Chuan_Hoa` trước khi ghi.

### Slide 15 · Sơ đồ 02_DangKy

```text
                                  ┌──► [Luu_Sheets]         Sheets
                                  ├──► [Bao_Telegram]       Telegram riêng
[Form_DangKy] ──► [Chuan_Hoa] ────┼──► [Bao_Nhom_Telegram]  Telegram nhóm
                                  ├──► [Gui_Email]          Gmail
                                  └──► [Gui_Zalo]           Zalo (Lab D)
```

| Slide vẽ | Lớp mình làm | Vì sao |
| --- | --- | --- |
| Google Form | **Form của n8n** | n8n không có trigger riêng cho Google Forms. Google Form là bài về nhà |
| Lưu trữ đôi: Sheets và Airtable | **Chỉ Google Sheets**, có chống trùng | Miễn phí, ai cũng quen; Airtable tốn phí, ít người dùng |
| Nối thành một hàng | **Song song từ `Chuan_Hoa`** | `$json` là node ngay trước; mọi nhánh nhận cùng dữ liệu sạch |
| Chỉ email cho khách | Thêm **Telegram** (riêng, nhóm) và **Zalo** cho shop | Shop cần biết có khách mới; cả đội thấy trong nhóm |

### Ngoài đời: chọn form nào?

| | **Google Form** | **Form của n8n** |
| --- | --- | --- |
| Hợp với | **Khách bên ngoài**: đăng ký, khảo sát, phản hồi | **Việc nội bộ**: báo cáo, đề xuất, báo sự cố, xin nghỉ |
| n8n nhận dữ liệu | Qua Google Sheet, chậm khoảng **1 phút** | **Ngay lập tức** |
| Khi n8n tắt | Câu trả lời **vẫn lưu** vào Sheet | Form không mở được |
| Trả kết quả ngay sau khi nộp | Không | **Có** |
| Cần tài khoản Google | Có | Không |
| Chạy trên n8n cài ở máy | Được (bài về nhà số 2) | Được, nhưng chỉ máy bạn mở form |

**Khách bên ngoài → Google Form. Việc nội bộ cần chạy ngay → form n8n. Phần xử lý phía sau giống hệt nhau.**

### Lab D · Zalo: HTTP Request điền 3 thứ

| Lá thư | Ô trong node HTTP Request | Gửi Zalo |
| --- | --- | --- |
| **Địa chỉ** | URL | `https://bot-api.zaloplatforms.com/bot<TOKEN>/sendMessage` |
| **Cách gửi** | Method | `POST` |
| **Gửi cho ai** | Body: `chat_id` | Mã của người đã nhắn bot |
| **Gửi gì** | Body: `text` | Nội dung như tin Telegram |

> **Không có node sẵn thì tự viết phiếu.** Nhóm Zalo: tính năng còn thử nghiệm (Beta). Gói miễn phí: 3 bot, 50 người dùng mỗi bot, 3.000 tin/tháng. Token nằm trong URL: file JSON có token.

<!-- /PDF -->

---

## Phụ lục H · Kế hoạch luyện tập trước khi đứng lớp (giảng viên)

### H.1. Ba lượt luyện tập

| Lượt | Khi nào | Làm gì | Thời lượng |
| --- | --- | --- | --- |
| **1. Dựng môi trường** | Trước 5–7 ngày | Làm trọn **Phụ lục K** để tạo **client chung của lớp**, chụp ảnh từng màn hình, sửa phụ lục cho khớp. Tạo Sheet mẫu `LaNho_KhachHang_Mau`, chia sẻ link xem. Tạo nhóm Telegram demo và Zalo Bot (Phụ lục L). Dựng `02_DangKy_Mau` đủ 5 nhánh, export JSON (xóa token Zalo trước) | 120 phút |
| **2. Đọc thành tiếng + chạy lab** | Trước 3–5 ngày | Đọc to lời thoại, học 20 câu chốt (H.2). Dựng `02_DangKy` từ canvas trống, **bấm giờ** từng bước, so với bảng nhịp Lab A, B, C. Tập ba lỗi slide 19 (nhất là Lỗi 1 mất số 0 và Lỗi 3 thu hồi quyền) | 90 phút |
| **3. Tổng duyệt** | Trước 1–2 ngày (sau khi đã thêm đủ Test users) | Chạy đủ 150 phút có chia sẻ màn hình thật. Làm slide 12–13 và Lab A–C bằng **một tài khoản Google thứ hai** trên **một trình duyệt hoặc máy khác** (thấy đúng trải nghiệm học viên). Ghi hình, xem lại có lộ Client Secret, danh sách Test users không | 150 phút |

**Sau lượt 3, ghi lại:** phút thực tế ở 7 mốc kiểm tra (00:14, 00:49, 01:09, 01:44, 01:56, 02:10, 02:22); chỗ nào trễ nhất.

### H.2. 20 câu chốt phải thuộc

| Slide | Câu chốt |
| --- | --- |
| 1 | Buổi 1 dữ liệu do mình tự gõ. Hôm nay dữ liệu do khách gõ, và khách gõ thì không bao giờ gọn gàng. |
| 2 | Buổi 1 dạy đưa dữ liệu ra. Buổi 2 dạy nhận dữ liệu vào, làm sạch, và cất đi. |
| 3 | Dữ liệu của khách đi vào bảng của shop thì phải đổi những gì? |
| 4 | Nguồn nói theo kiểu của khách. Đích nói theo kiểu của máy. Data mapping là người phiên dịch. |
| 5 | Đừng gõ tên trường, hãy kéo nó từ cột INPUT. n8n gõ đúng hơn mình. |
| 6 | Edit Fields là bàn làm sạch: bỏ cái thừa, đổi tên cho khớp, ghép và tính, ép đúng kiểu. |
| 7 | Mọi thứ bạn làm với một cuốn sổ chỉ có bốn việc: ghi, đọc, sửa, xóa. |
| 8 | Create và Read thì dễ. Update và Delete phải trả lời được câu: dòng nào? |
| 9 | Sheets là tờ giấy kẻ ô: ghi gì cũng được, nên kỷ luật phải nằm ở n8n. |
| 10 | Webhook là chuông cửa. Polling là cứ 1 phút ra mở cửa xem có ai không. |
| 11 | Token là chìa khóa: ai cầm cũng mở được. OAuth là thẻ khách sạn: đúng phòng, đúng hạn. |
| 12 | OAuth: không đưa mật khẩu. Google đưa n8n một thẻ ra vào, có giới hạn quyền và có hạn dùng. |
| 13 | Chỉ cấp đúng quyền cần dùng, đúng chỗ cần dùng. |
| 14 | Dựng lại cái demo đầu giờ, bằng tay mình. |
| 15 | Một chỗ làm sạch, nhiều chỗ nhận. Mọi nhánh lấy dữ liệu từ `Chuan_Hoa`. |
| 16 | Gửi thử một lần, rồi làm việc trên dữ liệu thật. Không đoán tên trường. |
| 17 | Đặt tên trường trùng tên cột thì n8n tự khớp. Có cột khóa thì khách đăng ký mấy lần sổ vẫn một dòng. |
| 18 | Ô nào thay đổi theo từng khách thì là Expression. Ô nào giống nhau cho mọi khách thì là Fixed. Muốn gửi cho ai khác, chỉ đổi Chat ID. |
| Lab D | Không có node sẵn thì tự viết phiếu: địa chỉ, cách gửi, nội dung. |
| 19 | Sai kiểu thì ép kiểu. Rỗng thì đặt phao. Hết hạn thì đăng nhập lại. |
| 20 | Nhận, làm sạch, cất, báo. |

### H.3. Tự kiểm tra "đủ sức dạy chưa"

| ☐ | Câu hỏi tự kiểm tra |
| -- | --- |
| ☐ | Giải thích data mapping bằng ví dụ "chép phiếu" trong 30 giây |
| ☐ | Giải thích OAuth bằng ví dụ thẻ khách sạn; nói được khác token Telegram ở đâu |
| ☐ | Giải thích được vì sao cả lớp dùng chung một client mà giảng viên **không** xem được dữ liệu của học viên |
| ☐ | Nói được trong 30 giây vì sao lớp chọn Google Sheets thay Airtable, không chê Airtable |
| ☐ | Dựng `02_DangKy` (form + `Chuan_Hoa` + Sheets chống trùng + Telegram + Gmail) từ canvas trống **dưới 15 phút** |
| ☐ | Đọc được từng biểu thức của `Chuan_Hoa` bằng lời, nhất là `/\D/g` và `\|\| ''` |
| ☐ | Cố ý gây và sửa được 3 lỗi slide 19 trong dưới 7 phút |
| ☐ | Thêm một email vào Test users trong dưới 1 phút; sửa được `redirect_uri_mismatch` |
| ☐ | Biết vị trí thật trên 2.48.7: Test URL, Form Elements, Mapping Column Mode, Column to match on, Append n8n Attribution của Gmail |
| ☐ | Trả lời được mọi câu trong Phụ lục B |
| ☐ | Gửi được vào nhóm Telegram và qua Zalo Bot, mỗi cái dưới 5 phút, không lộ token trên màn hình |
| ☐ | Nói được trong 20 giây vì sao chưa gửi vào nhóm Zalo |
| ☐ | Biết 7 mốc kiểm tra giờ, cách quyết định Lab D ở mốc 02:10, thứ tự cắt khi trễ (Phần 0.7, 0.8) |

### H.4. Luyện riêng những đoạn khó

| Đoạn | Vì sao khó | Cách luyện |
| --- | --- | --- |
| Slide 1: demo wow 5 nhánh | Nhiều cửa sổ (Telegram, nhóm, Zalo PC, Sheet, Gmail), một nhánh hỏng là lúng túng | Xếp cửa sổ cố định; tập câu "Đây là lý do có slide 19" |
| Slide 5–6: chiếu execution có email thật | Dễ lộ email | Chỉ dùng email thử của giảng viên |
| Slide 12: cả lớp Sign in with Google | 20–30 người cùng lúc, vài người `access_blocked`; dễ lộ Secret và danh sách Test users | Mở sẵn trang Audience ở tab riêng (không chiếu); Secret chỉ dán vào nhóm chat; bấm giờ 10 phút |
| Slide 13: tạo bản sao Sheet | Học viên dùng nhầm tài khoản Google | Dặn "một tài khoản cho cả buổi" ngay từ đầu slide 12 |
| Lab A bước D2: biểu thức dài | Học viên gõ sai ngoặc | Gõ chậm, đọc to từng ký tự; dán sẵn biểu thức vào nhóm chat lớp |
| Lab B bước H: Append or update | Phải gửi form lần hai đúng email | Nói rõ "cùng email, khác số điện thoại" trước khi bấm |
| Lab C bước I2: nhóm Telegram | Mỗi học viên tạo nhóm, lấy Chat ID; Telegram Web có thể khác | Thử lấy Chat ID trên Telegram Web bằng tài khoản thứ hai; dán sẵn Phụ lục L vào nhóm chat lớp |
| Lab D: Zalo | Dễ lộ token khi dán URL; Zalo có thể chậm | Dán URL khi tắt chia sẻ màn hình; ghim sẵn OUTPUT và ảnh tin đã nhận |
| Slide 19: gây lỗi trước lớp | Quên sửa lại, ảnh hưởng demo sau | Tập thứ tự: gây lỗi → đọc lỗi → sửa → chạy xanh, mỗi lỗi dưới 2 phút |

### H.5. Những câu nói nên tránh

| Tránh nói | Nói thay bằng |
| --- | --- |
| "Đồng bộ dưới 1 giây" | "Nhận dữ liệu gần như tức thì; cả luồng vài giây" |
| "Song song là chạy cùng lúc" | "Các nhánh cùng nhận một dữ liệu trong một lần chạy" |
| "Google Form chạy thẳng vào n8n" | "Google Form cần đi qua Google Sheets" |
| "Airtable không tốt" | "Airtable là công cụ tốt, nhưng không hợp lớp mình về chi phí và độ quen thuộc" |
| "Google Sheets là database" | "Sheets là bảng tính; ở đây nó làm việc của một cuốn sổ, nên mình phải tự giữ kỷ luật" |
| "Cứ bấm Allow là xong" | "Đọc xem ứng dụng xin quyền gì trước khi bấm" |
| "Cái này dễ mà" | "Bước này nhiều người kẹt, mình làm chậm lại" |

---

## Phụ lục I · Những điều chưa kiểm chứng (xác nhận trước khi dạy)

| ☐ | Điều cần xác nhận | Cách xác nhận | Dùng ở |
| -- | --- | --- | --- |
| ☐ | Bấm Execute ở node form có tự mở form ở tab mới không | Bấm thử | Slide 1, Lab A bước C |
| ☐ | Tên các ô của Form Trigger trên 2.48.7: Form Elements, Field Label, Element Type, Required, Add Field Option của Dropdown | Mở node | Lab A bước B |
| ☐ | Định dạng ô Date của form (có phải `yyyy-MM-dd`); tên, định dạng `submittedAt`, `formMode` | Gửi form, xem JSON | Slide 5, Lab A |
| ☐ | Trường **không bắt buộc** để trống trả về chuỗi rỗng hay **không có khóa** | Gửi form bỏ trống số điện thoại | Lab A D2, slide 19 |
| ☐ | `.toTitleCase()` với chữ tiếng Việt có dấu | Thử với `nguyễn thị lan` | Lab A bước D2 |
| ☐ | Phím F2 đổi tên node | Bấm thử | Lab A |
| ☐ | Form n8n hiển thị được kết quả/dữ liệu trên trang sau khi nộp (node Form, trang Completion) | Thử một workflow form → Form (Completion) | Slide 15 (Ngoài đời), Phụ lục B |
| ☐ | Có trigger Typeform, Jotform, Facebook Lead Ads trên 2.48.7 | Gõ tên trong ô tìm node | Phụ lục B |
| ☐ | Apps Script `onFormSubmit` gửi sang Webhook n8n (chỉ chạy khi n8n công khai) | Thử trên n8n Cloud ở Buổi 5 | Phụ lục B |
| ☐ | **Client chung của lớp:** học viên khác (tài khoản thứ hai, có trong Test users) Sign in được bằng Client ID/Secret của giảng viên trên n8n của máy họ | Thử bằng tài khoản thứ hai trên máy khác (Phụ lục H lượt 3) | Slide 12, Phụ lục E |
| ☐ | Số Test users tối đa ở chế độ Testing (thường nói 100); thêm email mới bao lâu thì có hiệu lực | Tài liệu Google; thêm một email rồi thử ngay | Slide 12, Phụ lục C |
| ☑ | Node Google Sheets mở từ Actions *Append row in sheet* hiện **Resource: Sheet Within Document**, **Operation: Append Row**, **Document: From list** (ảnh chụp 30/11/2026). Thiếu Drive API → ô Document báo *Could not load list, 403 - Forbidden*; thiếu Sheets API → ô Sheet báo lỗi tương tự dù ô Document chạy được | Đã thấy | Lab B, Phụ lục E |
| ☐ | Múi giờ mặc định của n8n local (ảnh 30/11 cho `-05:00`); vị trí ô Timezone trong Settings của workflow; biến môi trường `GENERIC_TIMEZONE` | Mở Settings workflow | Lab A, Phụ lục F |
| ☐ | Tên thao tác Google Sheets trên 2.48.7: Append row in sheet, Append or update row in sheet, Update row in sheet, Get row(s) in sheet, Delete rows or columns; tên ô **Column to match on**, **Filters** | Mở danh sách Actions, mở node | Slide 8, Lab B |
| ☐ | Append or update khi Column to match on là `email`: sửa đúng dòng, không thêm dòng | Làm Lab B bước H | Lab B |
| ☐ | Map Automatically bỏ qua hay báo lỗi khi tên không khớp | Đổi một tên trường rồi chạy | Lab B bước G |
| ☐ | **Mặc định** n8n ghi giá trị vào Sheets theo kiểu nào (giữ nguyên chữ hay để Google tự đổi); tên tùy chọn **Cell Format** và các lựa chọn | Ghi `0901234567` vào cột chưa định dạng | Slide 13, Lab B, slide 19 Lỗi 1 |
| ☐ | Ghi `2026-12-05` vào cột E đã định dạng Văn bản thuần túy: giữ nguyên chuỗi | Chạy Lab B | Lab B |
| ☐ | Tạo bản sao từ link Sheet mẫu (quyền Người xem) giữ được định dạng Văn bản thuần túy | Tạo bản sao bằng tài khoản thứ hai | Slide 13 |
| ☑ | Node Gmail mở từ *Send a message* hiện **Resource: Message**, **Operation: Send**; thiếu Gmail API → *"Forbidden - perhaps check your credentials? (item 0)"* khi Execute (ảnh 30/11/2026) | Đã thấy | Lab C, Phụ lục E |
| ☐ | Tên tùy chọn tắt chữ ký n8n trong Gmail (Append n8n Attribution) | Mở Options | Lab C bước J |
| ☐ | Chữ báo kết nối thành công của credential Google trên 2.48.7 | Tạo credential | Slide 12 |
| ☐ | Giao diện Google Cloud: Google Auth Platform, Audience, Test users, Clients; Client Secret có chỉ hiện một lần không | Làm trọn Phụ lục K | Slide 12, Phụ lục K |
| ☐ | Thẻ OAuth ở chế độ Testing hết hạn sau khoảng 7 ngày | Tài liệu Google OAuth | Slide 12, 19, 20 |
| ☐ | Đường dẫn trang quyền của tài khoản Google (`myaccount.google.com/permissions` hay trang mới) và nội dung lỗi n8n khi thẻ bị thu hồi | Thu hồi quyền rồi Execute | Slide 19 Lỗi 3 |
| ☐ | Loại credential "Google Sheets Trigger OAuth2 API" và tùy chọn Poll Times của Google Sheets Trigger | Làm bài 2 | Phụ lục G |
| ☐ | Node và thao tác của Data table trên 2.48.7 (phương án dự phòng khi không đăng nhập được Google) | Mở tab Data tables, thêm node | Slide 9, 12 |
| ☐ | Giá và giới hạn bản miễn phí của Airtable (để nói đúng ở slide 9) | Trang giá Airtable | Slide 9, Phụ lục B |
| ☐ | Thứ tự chạy các nhánh song song (trên xuống) và hành vi khi một nhánh lỗi | Cho một nhánh lỗi, xem Executions | Slide 15 |
| ☑ | Gửi vào nhóm Telegram (bot làm quản trị viên); gửi Zalo Bot bằng HTTP Request `sendMessage` từ n8n local | Đã chạy thật 30/11/2026 | Lab C, Lab D |
| ☐ | Lấy Chat ID nhóm trên Telegram Web: số sau dấu `#` trên thanh địa chỉ (bản `/a/` và `/k/`) | Mở nhóm trên web.telegram.org | Lab C bước I2, Phụ lục L |
| ☐ | Nhóm Telegram có bị nâng cấp thành supergroup khi thêm bot làm quản trị viên (Chat ID đổi) | Tạo nhóm mới, thêm admin, xem Chat ID trước và sau | Lab C |
| ☐ | Trạng thái tính năng nhóm của Zalo Bot (Beta, "thử nghiệm nội bộ" theo tài liệu 3/6/2026); có thêm được bot vào nhóm bằng tài khoản giảng viên không | Thử thêm bot vào một nhóm Zalo | 0.4, Lab D |
| ☐ | n8n Cloud: credential Google có nút Sign in with Google không cần Client ID không; tên nút đăng ký dùng thử; nơi đặt múi giờ; lần chạy thử bằng tay có tính vào 1.000 lần không | Đăng ký Cloud dùng thử bằng tài khoản phụ | Phụ lục E2 |
| ☐ | Toàn bộ mốc thời gian | Tổng duyệt bấm giờ (Phụ lục H) | Cả buổi |

---

*Hết tài liệu.*
