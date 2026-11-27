# Hướng dẫn: Đưa chatbot Buổi 1 lên Telegram, có bộ nhớ như chat với người thật

> **Mục đích:** khách nhắn Telegram và nói chuyện **nhiều lượt** với chính chatbot **Mộc An Spa** của Buổi 1. Bot **nhớ** khách vừa nói gì, xưng hô nhất quán, và chào khách khi họ bấm **Start** lần đầu.
> **Thời lượng:** khoảng 40 phút (demo của giảng viên khoảng 20 phút).
> **Cần làm trước:** file [huongdan_connect_chat.md](huongdan_connect_chat.md). Bài này dùng lại plugin, cách tạo Trigger, ô Mã và nhánh `/start` ở đó.
> **Trạng thái:** cách làm dựa trên tài liệu API của Dify và Telegram. **Chưa chạy thử trọn vẹn**: giảng viên nên làm một lượt trước giờ dạy.

---

## 0. Khác gì bài trước?

Bài trước, Quy trình **tự suy nghĩ** bằng ô LLM của riêng nó, nên chạy xong là quên. Bài này, Quy trình chỉ làm **người đưa thư**. Việc suy nghĩ và **ghi nhớ** giao cho **chatbot Buổi 1**, gọi qua **API của Dify**:

```
                         ┌──────────── Quy trình "người đưa thư" ────────────┐
Telegram ──tin nhắn──▶   │ Trigger → Mã → Tìm hội thoại cũ → Hỏi chatbot ──┐ │
                         │                                                  │ │
Telegram ◀──trả lời───   │ Gửi trả lời ◀── Lấy câu trả lời ◀───────────────┘ │
                         └──────────────────────┬────────────────────────────┘
                                                │ API (có conversation_id)
                                                ▼
                                   Chatbot Buổi 1 (Dòng trò chuyện)
                                   Persona + Bộ nhớ + Nhật ký
```

|                       | Bài trước (Quy trình tự trả lời) | Bài này (Chatbot qua Telegram)                                    |
| --------------------- | --------------------------------------- | ------------------------------------------------------------------- |
| Bộ não              | Ô LLM trong Quy trình                 | **Chatbot Buổi 1**                                           |
| Bộ nhớ              | Không                                  | **Có**, theo từng khách                                    |
| Sửa Persona          | Sửa trong Quy trình                   | Sửa ở chatbot Buổi 1, **web và Telegram cùng đổi**     |
| Nhật ký hội thoại | Mỗi tin là một lần chạy            | Gom thành **cuộc hội thoại** trong Nhật ký của chatbot |

### Bộ nhớ hoạt động thế nào?

Chatbot Dify nhớ theo **mã cuộc hội thoại** (`conversation_id`). Mỗi lần khách nhắn, Quy trình làm 2 việc:

1. Hỏi Dify: *"Khách `telegram-<chat_id>` này có cuộc hội thoại nào gần nhất không?"* (API `GET /conversations`).
2. Gửi tin nhắn kèm mã đó (API `POST /chat-messages`). Lần đầu chưa có thì để trống, Dify tự mở cuộc hội thoại mới.

Mã khách `telegram-<chat_id>` là cố định với mỗi người trên Telegram, nên **không cần nơi lưu trữ ngoài** như Google Sheet hay cơ sở dữ liệu.

Lời thoại gợi ý:

> "Bài trước là quy trình: có sự kiện thì chạy, chạy xong thì quên. Bài này ta tách hai vai: **Quy trình là người đưa thư**, **chatbot là nhân viên tư vấn**. Người đưa thư chỉ cần biết *thư này của ai* để chuyển đúng bàn. Nhân viên tư vấn thì nhớ khách nói gì từ đầu buổi."

---

## 1. Chuẩn bị

| Cần có                                                                          | Ghi chú                                                           |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Chatbot Buổi 1 đã **xuất bản**, đã bật **Bộ nhớ** ở ô LLM | Chưa bật Bộ nhớ thì có `conversation_id` cũng không nhớ |
| Plugin **Telegram** (Trigger, langgenius) đã cài                         | Bài trước, Bước 2                                             |
| **Một bot Telegram mới**                                                  | Xem lưu ý ngay dưới                                            |

> ⚠️ **Mỗi bot Telegram chỉ gửi tin về được một địa chỉ (webhook).** Nếu dùng lại `@mocan_spa_hoten_bot` cho Quy trình mới, thuê bao mới sẽ ghi đè, và Quy trình bài trước **ngừng nhận tin mà không báo lỗi**.
> **Khuyến nghị:** tạo bot thứ hai, ví dụ `@mocan_spa_chat_hoten_bot`. Khi dạy, đặt **hai bot cạnh nhau** để lớp so sánh: bot quy trình thì quên, bot chatbot thì nhớ.

> ⚠️ Nhắc lại từ bài trước: **gõ tay** URL và token, đừng dán từ Google Docs/Word (ký tự tàng hình gây lỗi `404`). Chèn biến bằng phím **`/`**, không gõ tay `{{...}}`.

---

## 2. Bước 1: Tạo bot Telegram thứ hai (3 phút)

Trong **@BotFather**:

1. `/newbot` → tên hiển thị `Mộc An Spa – Tư vấn viên` → username `mocan_spa_chat_hoten_bot` → lưu **token**.
2. `/setdescription` → `Chào chị, em là trợ lý tư vấn của Mộc An Spa 🌿 Chị bấm Start để em tư vấn liệu trình và đặt lịch nhé!`
3. `/setcommands` → `start - Bắt đầu tư vấn`

---

## 3. Bước 2: Lấy khóa API của chatbot Buổi 1 (2 phút)

1. **Studio** → mở chatbot Buổi 1 (Dòng trò chuyện **Mộc An Spa**).
2. Thanh bên trái → **Truy cập API** (hoặc **Điểm truy cập** → mục API) → góc trên phải **Khóa API** → **+ Tạo khóa bí mật mới** → sao chép (dạng `app-xxxxxxxx`).
3. Kiểm tra lại ô **LLM** của chatbot đã bật **Bộ nhớ**, và chatbot đã **xuất bản** bản mới nhất.

> Khóa API này cho phép **bất kỳ ai** nói chuyện với chatbot (và tiêu credit của bạn). Giữ bí mật như Bot Token.
> Nếu chatbot Buổi 1 có **biến đầu vào bắt buộc** ở ô Bắt đầu (ví dụ ô nhập tên), API sẽ báo lỗi thiếu `inputs`. Chatbot Mộc An Spa trong giáo trình không có biến nào, nên `inputs` để `{}`.

---

## 4. Bước 3: Tạo Quy trình và biến môi trường (3 phút)

1. **Studio** → **Tạo mới** → **Quy trình** → tên `Telegram Chatbot – Mộc An Spa` → **Tạo**.
   (Có thể **Nhân bản** Quy trình bài trước từ menu **⋯** trên thẻ ứng dụng cho nhanh, nhưng phải **đổi thuê bao** ở ô Trigger sang bot mới và kiểm tra lại biến ENV.)
2. Bấm biểu tượng **ENV** (góc trên phải, sát nút Xuất bản) → **+ Thêm Biến**, tạo 2 biến kiểu **Secret** (không chọn **String**: biến String hiện nguyên giá trị trong bảng ENV, ai nhìn màn hình hay ảnh chụp cũng đọc được):
   | Tên                   | Giá trị                                                |
   | ---------------------- | -------------------------------------------------------- |
   | `TELEGRAM_BOT_TOKEN` | token của **bot mới**, chỉ phần `số:chuỗi` |
   | `DIFY_CHATBOT_KEY`   | khóa `app-xxxxxxxx` ở Bước 2                       |

---

## 5. Bước 4: Trigger và ô Mã (5 phút)

**Ô Trigger:** giống bài trước (Bước 4): **Telegram → Message Received** → **Tạo bằng Khóa API** bằng token **bot mới** → Allowed Updates chỉ tích **Message** → Chat Type **Private**.

**Ô Mã**, nối sau Trigger. Nên đổi tên ô thành `Tách tin nhắn` (bấm vào tên ô ở đầu bảng cài đặt để sửa) cho dễ nhận biết khi chọn biến.

> Trong hướng dẫn này, **"Tách tin nhắn → user_id"** nghĩa là biến `user_id` của ô Mã này. Nếu không đổi tên, ô vẫn tên **Mã** và nhãn biến hiện là **`Mã / user_id`**, dùng như nhau.

- **BIẾN ĐẦU VÀO** (1 dòng): `message` ← **Message Received → message**
- **Mã:**

```python
import json

def main(message: dict) -> dict:
    text = message.get("text") or message.get("caption") or ""
    chat_id = str(message.get("chat", {}).get("id", ""))
    return {
        "text": text,
        "chat_id": chat_id,
        "user_id": "telegram-" + chat_id,
        # Dùng để chèn vào JSON an toàn khi khách gõ dấu " hoặc xuống dòng
        "query_escaped": json.dumps(text, ensure_ascii=False)[1:-1],
    }
```

- **BIẾN ĐẦU RA** (xóa `result`, thêm 4 dòng, đều kiểu **String**): `text`, `chat_id`, `user_id`, `query_escaped`

> `user_id` là "số thẻ khách hàng" của mỗi người trên Telegram. Dify dùng nó để tách hội thoại của từng khách, nên hai khách nhắn cùng lúc không bị lẫn bộ nhớ.

---

## 6. Bước 5: Lời chào khi bấm Start (3 phút)

Giống bài trước (Bước 8):

1. Thêm ô **Nếu/Ngược lại** sau ô Mã: **IF** `Tách tin nhắn → text` **là** `/start`.
2. Nhánh **IF** → ô **Yêu cầu HTTP** `Gửi lời chào`: **POST** `https://api.telegram.org/bot` + **TELEGRAM_BOT_TOKEN** + `/sendMessage`, **x-www-form-urlencoded**:
   - `chat_id` ← **Tách tin nhắn → chat_id**
   - `text`: `Chào chị, em là trợ lý tư vấn của Mộc An Spa 🌿 Hôm nay chị muốn chăm sóc da hay thư giãn ạ?`
   - `reply_markup`:
     ```json
     {"keyboard":[[{"text":"Da em bị mụn thì nên làm liệu trình nào?"}],[{"text":"Spa có ưu đãi gì cho khách lần đầu không?"}],[{"text":"Em muốn đặt lịch massage tối nay ở Quận 7"}]],"resize_keyboard":true,"is_persistent":true}
     ```
3. Nhánh **ELSE** → sang Bước 6.

Khách bấm **Start** lần đầu thì nhận lời chào và 3 nút. Từ tin sau trở đi, mọi tin nhắn đi vào nhánh ELSE và chatbot trả lời bình thường.

> Muốn lời chào và 3 nút **tự lấy theo cài đặt của chatbot Buổi 1** (sửa ở một chỗ), xem mục 11.1.

---

## 7. Bước 6: Tìm cuộc hội thoại cũ của khách (5 phút)

### 7.1. Ô Yêu cầu HTTP `Tìm hội thoại` (nối từ nhánh ELSE)

Ô này "hỏi" Dify: *khách `telegram-<chat_id>` có cuộc hội thoại nào gần nhất không?* Yêu cầu gửi đi phải có dạng:

```
GET https://api.dify.ai/v1/conversations?user=telegram-1395732769&limit=1
Authorization: Bearer app-xxxxxxxx
```

Làm lần lượt 5 chỗ trong bảng cài đặt của ô:

**① API:** giữ **`GET`**. URL gõ tay: `https://api.dify.ai/v1/conversations` (không gõ `?user=...` vào URL, phần đó để ở mục THAM SỐ).

**② Ủy quyền (khuyến nghị, thay cho TIÊU ĐỀ):** bấm chữ **Ủy quyền: Không có** ở góc trên phải của mục API. Trong hộp thoại:

| Ô               | Chọn / điền                                              |
| ---------------- | ----------------------------------------------------------- |
| Loại ủy quyền | **Khóa API**                                         |
| Loại xác thực | **Bearer**                                            |
| Khóa API        | gõ `/` (hoặc `{`) → chọn **DIFY_CHATBOT_KEY** |

Bấm **Lưu**. Dòng chữ đổi thành **Ủy quyền: Khóa API**. Dify tự thêm `Bearer ` và dấu cách, nên không lo gõ thiếu.

> **Cách thay thế (dùng TIÊU ĐỀ):** khóa `Authorization`, giá trị phải là **chữ `Bearer` + một dấu cách + biến**: gõ tay `Bearer `, rồi gõ `/` chọn **DIFY_CHATBOT_KEY**. Nếu ô giá trị **chỉ có nhãn biến** mà thiếu chữ `Bearer `, Dify trả lỗi `401`. Dùng **một trong hai cách**, không dùng cả hai.

**③ TIÊU ĐỀ:** nếu đã dùng Ủy quyền ở bước ②, **xóa dòng `Authorization`** trong TIÊU ĐỀ (bấm thùng rác), để trống bảng.

**④ THAM SỐ:** hai dòng.

| KHÓA     | GIÁ TRỊ                                                                                                     |
| --------- | ------------------------------------------------------------------------------------------------------------- |
| `user`  | gõ `/` → chọn **Tách tin nhắn → user_id** (phải hiện thành **nhãn**; không gõ chữ) |
| `limit` | gõ tay `1`                                                                                                 |

> ⚠️ Không để giá trị `user` là chữ `none` hay chữ thường. Dify sẽ tìm hội thoại của "khách tên none", luôn ra rỗng, nên bot **không bao giờ nhớ**.

**⑤ NỘI DUNG:** chọn **none**. Yêu cầu GET không gửi nội dung; nếu để `x-www-form-urlencoded` có thể bị từ chối.

Bảng kiểm khi xong ô này:

| Chỗ       | Đúng khi                                                    |
| ---------- | ------------------------------------------------------------- |
| API        | `GET` + `https://api.dify.ai/v1/conversations`            |
| Ủy quyền | **Khóa API**, Bearer, nhãn **DIFY_CHATBOT_KEY** |
| TIÊU ĐỀ | trống                                                        |
| THAM SỐ   | `user` = nhãn **user_id**; `limit` = `1`         |
| NỘI DUNG  | **none**                                                |

**Thử nhanh:** nhắn bot một tin trên Telegram → **Nhật ký** → **THEO DÕI** → ô `Tìm hội thoại` → **DỮ LIỆU XỬ LÝ** → dòng `request` phải giống ví dụ ở đầu mục. Kết quả:

| ĐẦU RA của ô                                  | Ý nghĩa                                                             |
| ------------------------------------------------- | --------------------------------------------------------------------- |
| `status_code: 200`, `"data": []`              | Đúng, khách chưa có hội thoại (lần đầu)                     |
| `status_code: 200`, `"data": [{"id": "..."}]` | Đúng, đã tìm thấy hội thoại cũ                               |
| `401`                                           | Sai khóa hoặc thiếu `Bearer `                                    |
| `400`                                           | Thiếu tham số `user`, hoặc NỘI DUNG không phải **none** |

API này trả về cuộc hội thoại **mới hoạt động gần nhất** của khách đó.

### 7.2. Ô Mã `Lấy mã hội thoại`

- **BIẾN ĐẦU VÀO:** `body` ← **Tìm hội thoại → body**
- **Mã:**

```python
import json

def main(body: str) -> dict:
    try:
        data = json.loads(body).get("data", [])
    except Exception:
        data = []
    return {"conversation_id": data[0]["id"] if data else ""}
```

- **BIẾN ĐẦU RA:** `conversation_id` (String)

Khách mới thì `data` rỗng, `conversation_id` là chuỗi trống, và Dify sẽ mở hội thoại mới ở bước sau.

---

## 8. Bước 7: Hỏi chatbot Buổi 1 (5 phút)

Ô **Yêu cầu HTTP** `Hỏi chatbot`:

MụcGiá trịAPI**`POST`**URL`https://api.dify.ai/v1/chat-messages`Ủy quyền**Khóa API** → **Bearer** → **DIFY_CHATBOT_KEY** (giống 7.1, bước ②); TIÊU ĐỀ để trốngNỘI DUNG**JSON**THỜI GIAN CHỜmở mục này, tăng **thời gian đọc** lên **60** giây (chatbot có thể trả lời chậm)

Nội dung JSON. Gõ khung chữ trước, rồi đặt con trỏ vào giữa từng cặp ngoặc kép và gõ `/` để chèn biến:

```
{
  "inputs": {},
  "query": "【Tách tin nhắn → query_escaped】",
  "response_mode": "blocking",
  "conversation_id": "【Lấy mã hội thoại → conversation_id】",
  "user": "【Tách tin nhắn → user_id】"
}
```

(`【...】` là chỗ chèn biến dạng nhãn, không gõ chữ đó.)

> ⚠️ **`query` phải dùng `query_escaped`, không dùng `text`.** Khách gõ dấu `"` hoặc xuống dòng mà dùng `text` thì JSON hỏng và chatbot báo lỗi `400`.
> ⚠️ **`user` ở đây phải giống hệt `user` ở ô Tìm hội thoại.** Lệch một ký tự là Dify báo `Conversation Not Exists`.

---

## 9. Bước 8: Lấy câu trả lời và gửi về Telegram (4 phút)

### 9.1. Ô Mã `Lấy câu trả lời`

- **BIẾN ĐẦU VÀO:** `body` ← **Hỏi chatbot → body**
- **Mã:**

```python
import json

def main(body: str) -> dict:
    try:
        answer = json.loads(body).get("answer") or ""
    except Exception:
        answer = ""
    if not answer:
        answer = "Dạ hệ thống đang bận một chút, chị nhắn lại giúp em sau ít phút hoặc gọi hotline 1900 xxxx ạ."
    # Telegram không hiển thị Markdown nếu không bật chế độ định dạng, nên bỏ ký hiệu thừa
    for mark in ("**", "__", "### ", "## ", "# "):
        answer = answer.replace(mark, "")
    # Telegram giới hạn 4096 ký tự mỗi tin
    return {"answer": answer[:4000]}
```

- **BIẾN ĐẦU RA:** `answer` (String)

### 9.2. Ô Yêu cầu HTTP `Gửi trả lời`

**POST** `https://api.telegram.org/bot` + **TELEGRAM_BOT_TOKEN** + `/sendMessage`, **x-www-form-urlencoded**:

- `chat_id` ← **Tách tin nhắn → chat_id**
- `text` ← **Lấy câu trả lời → answer**

### Sơ đồ hoàn chỉnh

```
                                                  ┌─ IF text là "/start" ─▶ [HTTP: Gửi lời chào + 3 nút]
[Telegram: Message Received] → [Mã: Tách tin nhắn] → [Nếu/Ngược lại]
                                                  └─ ELSE ─▶ [HTTP: Tìm hội thoại] → [Mã: Lấy mã hội thoại]
                                                             → [HTTP: Hỏi chatbot] → [Mã: Lấy câu trả lời]
                                                             → [HTTP: Gửi trả lời]
```

### Tùy chọn: hiện "đang soạn tin..." cho giống người thật

Từ nhánh **ELSE**, bấm **+ Thêm nút song song** → ô **Yêu cầu HTTP** `Đang gõ`:
**POST** `https://api.telegram.org/bot` + **TELEGRAM_BOT_TOKEN** + `/sendChatAction`, **x-www-form-urlencoded**: `chat_id` ← **Tách tin nhắn → chat_id**, `action` = `typing`.

Khách sẽ thấy dòng *"Mộc An Spa – Tư vấn viên is typing..."* trong lúc chờ chatbot trả lời.

---

## 10. Bước 9: Xuất bản và kiểm chứng bộ nhớ (5 phút)

1. **Xuất bản** Quy trình.
2. Trên Telegram, mở bot mới → **START** → nhận lời chào và 3 nút.
3. Chạy kịch bản 4 tin nhắn dưới đây. **Cùng kịch bản, gửi cho bot bài trước** để so sánh:

| # | Khách nhắn                                     | Bot quy trình (bài trước)          | Bot chatbot (bài này)                                                            |
| - | ------------------------------------------------ | -------------------------------------- | ---------------------------------------------------------------------------------- |
| 1 | Da em bị mụn thì nên làm liệu trình nào? | Hỏi tình trạng da                   | Hỏi tình trạng da                                                               |
| 2 | Mụn viêm, da dầu, không dị ứng gì         | Không biết đang nói chuyện gì    | **Gợi ý liệu trình cho mụn** (ví dụ Làm sạch sâu, lấy nhân mụn) |
| 3 | Giá bao nhiêu vậy em?                         | Hỏi lại "giá liệu trình nào ạ?" | **Nêu giá đúng liệu trình vừa gợi ý**                               |
| 4 | Ok, đặt cho chị tối mai ở Quận 7           | Hỏi lại từ đầu                    | **Hỏi họ tên, số điện thoại** để chốt lịch, xưng hô nhất quán |

4. Mở chatbot Buổi 1 → **Nhật ký**: thấy cuộc hội thoại của người dùng `telegram-<chat_id>` với đủ 4 lượt, giống hội thoại trên web.

Lời thoại chốt:

> "Cùng một Persona, cùng Telegram, nhưng một bot quên và một bot nhớ. Khác biệt nằm ở **kiến trúc**: ai giữ bộ nhớ, và người đưa thư có mang theo 'số thẻ khách hàng' hay không. Đây chính là thành phần **Bộ nhớ** của Agent mà Buổi 3 sẽ đi sâu."

---

## 11. Mở rộng (tùy chọn)

### 11.1. Lời chào và 3 nút lấy tự động từ chatbot Buổi 1

Chatbot Buổi 1 đã có **Mở đầu cuộc trò chuyện** và **Câu hỏi mở đầu** (Tính năng). Có thể lấy qua API thay vì gõ lại:

1. Nhánh **IF** (`/start`): thay ô `Gửi lời chào` bằng chuỗi 3 ô.
2. Ô **Yêu cầu HTTP** `Lấy lời chào`: **GET** `https://api.dify.ai/v1/parameters`, **Ủy quyền** = Khóa API → Bearer → **DIFY_CHATBOT_KEY** (như 7.1), THAM SỐ `user` ← **Tách tin nhắn → user_id**, NỘI DUNG **none**.
3. Ô **Mã** `Dựng lời chào`: đầu vào `body` ← **Lấy lời chào → body**; đầu ra `greeting`, `reply_markup` (String):

   ```python
   import json

   def main(body: str) -> dict:
       try:
           p = json.loads(body)
       except Exception:
           p = {}
       greeting = p.get("opening_statement") or "Chào chị, em là trợ lý tư vấn của Mộc An Spa 🌿"
       questions = p.get("suggested_questions") or []
       if questions:
           markup = {"keyboard": [[{"text": q}] for q in questions],
                     "resize_keyboard": True, "is_persistent": True}
       else:
           markup = {"remove_keyboard": True}
       return {"greeting": greeting,
               "reply_markup": json.dumps(markup, ensure_ascii=False)}
   ```
4. Ô **Yêu cầu HTTP** `Gửi lời chào`: như cũ, nhưng `text` ← **Dựng lời chào → greeting**, `reply_markup` ← **Dựng lời chào → reply_markup**.

Từ đó, sửa lời chào hay câu hỏi mở đầu ở chatbot Buổi 1 → **Cập nhật xuất bản** là cả web lẫn Telegram cùng đổi.

### 11.2. Khi nào bot "quên" khách?

Bot luôn nối tiếp cuộc hội thoại **gần nhất** của khách, kể cả khi khách quay lại sau một tuần. Muốn khách bắt đầu cuộc mới khi bấm `/start`, có thể xóa cuộc hội thoại cũ bằng API `DELETE /v1/conversations/{conversation_id}`. Thao tác này **xóa luôn nhật ký** của cuộc đó, nên chỉ làm khi đã hiểu rõ. Quản lý bộ nhớ dài hạn và ngắn hạn là nội dung Buổi 3.

---

## 12. Bảng lỗi thường gặp

Xem lỗi ở **Nhật ký** của Quy trình → **THEO DÕI** → ô bị đỏ → **ĐẦU RA** (`status_code`, `body`) và **DỮ LIỆU XỬ LÝ** (`request`).

| Ô lỗi                         | Triệu chứng                              | Nguyên nhân                                                                              | Cách xử lý                                                                                       |
| ------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Tìm hội thoại / Hỏi chatbot | `401` `Access token is invalid`        | Sai khóa, thiếu `Bearer `, hoặc khóa của ứng dụng khác                           | Giá trị phải là `Bearer app-xxxx` (có dấu cách); tạo lại khóa ở đúng chatbot Buổi 1 |
| Hỏi chatbot                    | `404` `Conversation Not Exists`        | `user` ở hai ô HTTP không giống nhau                                                 | Cả hai đều chèn **Tách tin nhắn → user_id**                                            |
| Hỏi chatbot                    | `400` `invalid_param`                  | JSON hỏng: dùng `text` thay vì `query_escaped`, thiếu dấu phẩy, ngoặc kép cong | Kiểm tra dòng `request`; gõ lại JSON bằng dấu `"` thẳng                                  |
| Hỏi chatbot                    | `400` thiếu `inputs`                  | Chatbot Buổi 1 có biến đầu vào bắt buộc                                            | Thêm biến đó vào `inputs`, ví dụ `{"ten": "Khách Telegram"}`                            |
| Hỏi chatbot                    | Hết thời gian chờ                       | Chatbot trả lời chậm                                                                    | Tăng THỜI GIAN CHỜ (đọc) lên 60–120 giây                                                    |
| Gửi trả lời                  | Bot gửi "Dạ hệ thống đang bận..."    | Ô Hỏi chatbot trả lỗi nên `answer` rỗng                                            | Xem `body` của ô Hỏi chatbot                                                                   |
| —                              | Bot trả lời nhưng **không nhớ** | Chatbot Buổi 1 chưa bật **Bộ nhớ**, hoặc chưa xuất bản                      | Bật Bộ nhớ ở ô LLM của chatbot → Cập nhật xuất bản                                       |
| —                              | Bot bài trước ngừng trả lời          | Dùng chung một bot Telegram cho hai Quy trình                                           | Mỗi Quy trình một bot (mục 1)                                                                   |
| Gửi trả lời                  | `404 Not Found`                          | Ký tự tàng hình hoặc sai token                                                        | Gõ tay lại URL và giá trị ENV                                                                  |

---

## 13. Gắn chatbot vào tài khoản cá nhân để "chat như người thật" được không?

Câu hỏi học viên hay đặt: *"Khách phải tìm bot, bấm Start, nhìn là biết bot ngay. Có cách nào để khách nhắn vào **Telegram / Zalo / Messenger của em** mà chatbot trả lời, như chat với người thật không?"*

Câu hỏi này gộp **hai chuyện khác nhau**. Phải tách ra để trả lời:

| | Câu hỏi | Bản chất |
|---|---|---|
| **A** | Tin nhắn **đứng tên ai**? Tài khoản cá nhân, tài khoản doanh nghiệp, hay một bot riêng? | Chuyện **kỹ thuật và điều khoản của nền tảng** |
| **B** | Khách **có được biết** mình đang chat với AI không? | Chuyện **pháp luật và niềm tin** |

Làm được A **không có nghĩa** được phép giấu B.

### 13.1. Câu hỏi A: tài khoản cá nhân hay tài khoản doanh nghiệp?

| Nền tảng | Loại tài khoản | Gắn chatbot được không | Khách thấy gì | Đánh giá |
|---|---|---|---|---|
| **Telegram** | Bot riêng (bài này) | ✅ Chính thức | Tên bot, chữ "bot", nút Start | Dễ nhất, dùng để học |
| | **Tài khoản cá nhân** qua **Telegram Business** | ✅ Chính thức | Tin nhắn đứng tên tài khoản của bạn | Làm được, xem 13.2 |
| **Zalo** | **Tài khoản cá nhân** | ❌ Không có cách chính thức | — | Công cụ không chính thức (đăng nhập giả lập Zalo Web) **vi phạm điều khoản Zalo, có thể bị khóa tài khoản**, lộ toàn bộ tin nhắn cá nhân. **Không dùng cho doanh nghiệp** |
| | **Zalo Bot** (tạo từ tài khoản cá nhân) | ✅ Chính thức | Tên bắt buộc bắt đầu bằng "Bot…" | Làm ở Buổi 3, giống Telegram |
| | **Zalo OA** (Official Account) | ✅ Chính thức | Tài khoản thương hiệu "Mộc An Spa", có dấu xác thực | Cách đúng cho doanh nghiệp; cần xác thực doanh nghiệp, có phí gói dịch vụ |
| **Facebook** | **Trang cá nhân** (Messenger cá nhân) | ❌ Meta cấm tự động hóa | — | Không làm |
| | **Fanpage** | ✅ Chính thức (Messenger Platform) | Tên Fanpage | Cách đúng; cần ứng dụng Meta + công cụ trung gian, Buổi 4 |

**Kết luận A:** muốn khách nhắn vào một tài khoản "trông như người" thì làm qua **tài khoản thương hiệu** (Zalo OA, Fanpage) hoặc **Telegram Business**. Riêng **Zalo cá nhân và Facebook cá nhân thì không có đường chính thức**.

> **Lời khuyên cho học viên:** dù làm được, cũng **đừng gắn chatbot vào tài khoản cá nhân dùng hằng ngày**. Bot sẽ đọc và có thể trả lời cả tin nhắn của gia đình, bạn bè, sếp. Hãy dùng một tài khoản riêng cho công việc.

### 13.2. Telegram Business: chatbot trả lời thay tài khoản của bạn

Tính năng chính thức của Telegram, cho phép **gắn một bot vào tài khoản người dùng**: khách nhắn thẳng vào tài khoản, bot đọc và trả lời thay. Bạn vẫn chen vào trả lời tay bất cứ lúc nào.

**Điều kiện:**
- Trước đây cần **Telegram Premium** (trả phí). Bản cập nhật Bot API tháng 5/2026 ghi Telegram đã cho bot quản lý tài khoản **không có Premium**. Kiểm tra lại trên ứng dụng của bạn trước khi hứa với học viên.
- Trong **@BotFather** → `/mybots` → chọn bot → **Bot Settings** → **Business Mode** → **Turn on**.

**Gắn bot vào tài khoản:** ứng dụng Telegram → **Cài đặt** → **Telegram Business** → **Chatbots** → nhập username bot → chọn **cuộc trò chuyện được áp dụng** (nên chọn *chỉ người chưa có trong danh bạ* hoặc liệt kê cụ thể, **không chọn tất cả**) → cấp quyền **trả lời tin nhắn**.

**Thay đổi trên Quy trình Dify** (dựa trên tài liệu Bot API và plugin Telegram; **chưa chạy thử**):

| Chỗ | Bài này | Telegram Business |
|---|---|---|
| Sự kiện ở ô Kích hoạt | Message Received | **Business Message Received** (plugin có sẵn sự kiện này) |
| Allowed Updates của thuê bao | `message` | `business_message`, `business_connection` |
| Ô Mã | đọc `message` | đọc thêm `business_connection_id` từ tin nhắn, đưa ra biến đầu ra |
| Ô Gửi trả lời | `chat_id`, `text` | thêm khóa **`business_connection_id`** ← biến vừa tách |
| Lời chào `/start` | Có | **Không có** (khách không bấm Start). Chào ở tin đầu tiên khi "Tìm hội thoại" trả về rỗng |
| Bàn phím 3 nút (`reply_markup` dạng keyboard) | Có | **Không hỗ trợ** cho tin gửi thay tài khoản Business; viết 3 câu gợi ý thành danh sách số trong câu chào |

**Rủi ro cần nói rõ:** bot trả lời cả khi bạn đang tự nhắn với khách → hai bên nói chồng nhau. Telegram cho phép tạm dừng bot ở từng cuộc trò chuyện; hãy tập thói quen tạm dừng khi tự vào chat.

### 13.3. Câu hỏi B: Luật Trí tuệ nhân tạo nói gì?

**Luật Trí tuệ nhân tạo số 134/2025/QH15**, Quốc hội thông qua 10/12/2025, **hiệu lực từ 01/3/2026**. Những điểm liên quan trực tiếp đến chatbot chăm sóc khách hàng:

| Nội dung | Ý nghĩa với chatbot của học viên |
|---|---|
| **Minh bạch:** người sử dụng phải **biết mình đang tương tác với hệ thống AI**, nhất là với chatbot, trợ lý ảo, hệ thống chăm sóc khách hàng tự động | Không được làm cho khách tin rằng đang nói chuyện với người thật |
| **Hành vi bị cấm:** lừa dối, thao túng nhận thức người dùng; **che giấu thông tin bắt buộc phải công khai** | Persona kiểu "Nếu khách hỏi em là người hay máy, hãy nói là người" là **vi phạm** |
| **Trách nhiệm:** nhà cung cấp và **bên triển khai** (doanh nghiệp đưa chatbot vào phục vụ khách) phải duy trì minh bạch, bảo đảm an toàn dữ liệu, giải trình khi được yêu cầu | Doanh nghiệp chịu trách nhiệm về lời bot nói (như vụ Air Canada ở Buổi 1) |
| **Chuyển tiếp:** hệ thống AI **đã hoạt động trước 01/3/2026** có 12 tháng (trước 01/3/2027) để hoàn thành nghĩa vụ; y tế, giáo dục, tài chính 18 tháng (trước 01/9/2027) | Chatbot **làm mới trong khóa học** ra đời sau ngày luật có hiệu lực, nên coi như phải tuân thủ ngay |
| **Chi tiết thi hành:** Chính phủ quy định chi tiết về cách thông báo, ghi nhãn | Theo dõi nghị định hướng dẫn; khi triển khai thật nên hỏi bộ phận pháp chế |

Đi kèm là **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15** (hiệu lực 01/01/2026): tin nhắn của khách (tên, số điện thoại, tình trạng da…) là dữ liệu cá nhân, đi qua máy chủ của Telegram/Zalo/Meta và Dify. Doanh nghiệp cần thông báo cho khách và chỉ thu những gì cần thiết, như quy tắc "không yêu cầu CCCD, số tài khoản" trong Persona.

> ⚠️ Phần này tóm tắt để định hướng khi dạy, **không phải tư vấn pháp lý**. Khi triển khai cho doanh nghiệp thật, đối chiếu toàn văn luật và nghị định hướng dẫn.

### 13.4. Vậy "chat như người thật" nên hiểu thế nào cho đúng?

| ✅ Nên làm (tự nhiên + minh bạch) | ❌ Không làm (giả làm người) |
|---|---|
| Giọng văn tự nhiên, xưng hô nhất quán, câu ngắn | Đặt tên người thật cho bot và khẳng định là nhân viên |
| Câu chào nói rõ là trợ lý tự động, **một lần, nhẹ nhàng** | Trả lời "dạ em là người thật ạ" khi khách hỏi |
| Có lối **chuyển cho nhân viên thật** | Không cho khách cách nào gặp người thật |
| Hiện "đang soạn tin…" cho dễ chịu | Cố tình trả lời chậm, viết sai chính tả để trông giống người |

Câu chào mẫu:

```
Chào chị, em là trợ lý tư vấn tự động của Mộc An Spa 🌿 Em hỗ trợ 24/7 về liệu trình, giá và đặt lịch. Chị cần gặp nhân viên thì cứ nhắn "gặp nhân viên" nhé!
```

Thêm vào Persona (mục GIỚI HẠN):

```
- Nếu khách hỏi bạn là người hay máy: trả lời thật là trợ lý tự động của Mộc An Spa, và mời khách gặp nhân viên nếu muốn. Không bao giờ nói mình là người.
```

### 13.5. Gợi ý trả lời học viên

| Học viên muốn | Gợi ý |
|---|---|
| Thử cho vui, học kỹ thuật | Bot Telegram như bài này |
| Bán hàng cá nhân (freelancer, shop nhỏ) trên Telegram | Telegram Business trên **tài khoản riêng cho công việc**, chỉ áp dụng với người lạ, câu chào có nói là trợ lý tự động |
| Shop nhỏ trên Zalo | **Zalo Bot** (Buổi 3); nếu đã có OA thì dùng OA. **Không** dùng công cụ tự động hóa Zalo cá nhân |
| Doanh nghiệp | **Zalo OA** và **Fanpage**, có quy trình chuyển cho nhân viên, có người đọc Nhật ký hằng ngày (Buổi 5) |

> **Lời thoại cho lớp:** "Mục tiêu không phải làm khách **tưởng** đang chat với người. Mục tiêu là khách được **phục vụ tốt như** chat với người: trả lời đúng, nhanh, lịch sự, và khi cần thì có người thật. Giấu chuyện mình là AI vừa vi phạm Luật Trí tuệ nhân tạo, vừa làm mất lòng tin khi khách phát hiện ra."

---

## 14. Một chatbot, nhiều kênh: Zalo OA và Facebook Fanpage

### 14.1. Ý tưởng: một bộ não, nhiều cửa

Được. Chỉ cần **một** chatbot trên Dify. Mỗi kênh có một **bộ chuyển kênh** làm 3 việc, giống hệt quy trình Telegram ở bài này:

1. Nhận tin từ nền tảng.
2. Gọi API chatbot Dify, kèm mã khách theo kênh: `telegram-…`, `zalo-…`, `fb-…`.
3. Gửi câu trả lời về đúng nền tảng.

```
Telegram ──┐
Zalo OA  ──┼──▶ bộ chuyển kênh ──▶ Chatbot Dify (Persona + Kiến thức + Bộ nhớ + Nhật ký)
Fanpage  ──┘
```

Sửa Persona hay thêm tài liệu **một lần**, mọi kênh cùng đổi. Nhật ký của chatbot gom tất cả các kênh.

### 14.2. Làm thẳng trên Dify Cloud được không?

| | Telegram | Zalo OA | Facebook Fanpage |
|---|---|---|---|
| Nhận tin | ✅ Plugin có sẵn | ✅ Ô Kích hoạt Webhook | ❌ Facebook đòi xác minh webhook bằng cách **trả lại một mã** gửi tới; Dify chỉ trả nội dung cố định |
| Gửi tin | ✅ Token cố định | ⚠️ Mã truy cập OA **hết hạn sau khoảng một ngày**, phải làm mới liên tục; biến ENV của Dify không tự cập nhật | ✅ Mã của Fanpage dùng lâu dài |
| Điều kiện nền tảng | Không đáng kể | OA đã xác thực doanh nghiệp; nhắn tin qua API có gói, phí, hạn mức | Chỉ trả lời trong **24 giờ** sau tin cuối của khách; muốn phục vụ mọi khách phải qua **xét duyệt ứng dụng** và **xác minh doanh nghiệp** với Meta |
| **Kết luận** | Làm được | Làm được nhưng phải vá chuyện làm mới mã | Cần công cụ trung gian |

### 14.3. Cách doanh nghiệp thường làm

| Cách | Mô tả | Hợp với |
|---|---|---|
| **Công cụ trung gian** (n8n, Make) | Công cụ nhận tin từ Zalo OA và Fanpage, lo xác minh, làm mới mã, rồi gọi API chatbot Dify | Doanh nghiệp có người phụ trách kỹ thuật |
| **Phần mềm hộp thư đa kênh** | Gom Fanpage, Zalo OA… vào một màn hình; bot và nhân viên dùng chung, có sẵn **chuyển cho người thật**. Cần kiểm tra phần mềm có cho nối chatbot ngoài qua API không | Shop, doanh nghiệp bán hàng nhiều kênh |
| **Thuần Dify** | Mỗi kênh một quy trình như bài này | Telegram, Zalo Bot; không hợp với Fanpage |

**Hai lưu ý trước khi hứa với sếp hoặc khách hàng:**

- **Bộ nhớ tách theo kênh.** Cùng một khách nhắn Zalo hôm qua và Facebook hôm nay thành **hai cuộc hội thoại**, vì mã khách khác nhau. Muốn gộp thì phải nhận diện khách (ví dụ theo số điện thoại), đó là bộ nhớ dài hạn.
- **Thử lại trên từng kênh.** Mỗi nền tảng giới hạn độ dài tin, định dạng chữ, thời hạn trả lời khác nhau.

---

## 15. Phạm vi của khóa học

Khóa học dạy **xây dựng và vận hành AI Agent**: Persona, Kiến thức (RAG), Quy trình, Bộ nhớ, Công cụ, Guardrails, Multi-Agent, đánh giá. **Tích hợp kênh chat là việc của triển khai hệ thống**, không phải trọng tâm.

| Nội dung | Trong khóa học | Lý do |
|---|---|---|
| Kiến trúc "một bộ não, nhiều cửa" | ✅ **Dạy** (giảng 5 phút) | Là tư duy thiết kế Agent: tách bộ não khỏi kênh |
| Telegram (bot riêng) | ✅ **Dạy, làm một kênh mẫu** | Ít bước nhất, không cần tài khoản doanh nghiệp. Qua đó học các khái niệm Agent: Kích hoạt, gọi API, Bộ nhớ (`conversation_id`), Nhật ký |
| Zalo Bot | ⚪ **Tùy chọn** (tài liệu tự làm) | Cách làm giống Telegram, không thêm khái niệm Agent mới |
| Telegram Business | ⚪ **Chỉ giới thiệu** | Cùng kỹ thuật, khác cách gắn tài khoản |
| Zalo OA, Facebook Fanpage | ❌ **Không dạy**, chỉ giới thiệu ở mục 14 | Cần tài khoản doanh nghiệp thật, xét duyệt của nền tảng, công cụ trung gian; mỗi kênh là một dự án tích hợp riêng |
| n8n, Make, phần mềm hộp thư đa kênh | ❌ **Không dạy** | Ngoài phạm vi; học viên cần thì tìm khóa học tự động hóa hoặc nhờ đội kỹ thuật |
| Luật Trí tuệ nhân tạo, minh bạch khi chat với khách | ✅ **Dạy** (mục 13) | Thuộc vận hành Agent có trách nhiệm (Guardrails) |

> **Lời thoại khi học viên hỏi về Zalo OA, Fanpage:** "Khóa học này dạy anh chị **làm ra bộ não**: một Agent biết việc, đọc đúng tài liệu, nhớ khách, biết giới hạn. Bộ não tốt thì gắn vào cửa nào cũng chạy, Telegram hôm nay là ví dụ. Gắn vào Zalo OA hay Fanpage là việc **lắp cửa**: cần tài khoản doanh nghiệp, giấy tờ xác minh và thường là đội kỹ thuật. Mục 14 đã ghi sẵn đường đi để anh chị mang về trao đổi với đội đó."

---

### Nguồn tham khảo

- Dify API, danh sách hội thoại (`GET /conversations`): https://docs.dify.ai/en/api-reference/conversations/list-conversations
- Dify API, gửi tin nhắn chat (`POST /chat-messages`), lấy tham số ứng dụng (`GET /parameters`): xem trang **Truy cập API** trong chatbot Buổi 1 (Dify hiển thị tài liệu API riêng cho từng ứng dụng)
- Plugin Telegram Trigger (langgenius): https://marketplace.dify.ai/plugin/langgenius/telegram_trigger
- Telegram Bot API: `sendMessage` https://core.telegram.org/bots/api#sendmessage, `sendChatAction` https://core.telegram.org/bots/api#sendchataction
- Telegram Bot API, Business (`business_message`, `BusinessConnection`, `business_connection_id`; changelog 05/2026 về bot quản lý tài khoản không cần Premium): https://core.telegram.org/bots/api
- Bật Business Mode trong BotFather (hướng dẫn của Botmother): https://docs.botmother.com/article/66143
- grammY — Telegram Business: https://grammy.dev/advanced/business
- Luật Trí tuệ nhân tạo 2025 (số 134/2025/QH15), tóm tắt các điểm chính: https://luatvietnam.vn/linh-vuc-khac/luat-tri-tue-nhan-tao-2025-va-diem-dang-chu-y-883-105846-article.html
- Toàn văn Luật Trí tuệ nhân tạo 2025: https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Luat-Tri-tue-nhan-tao-2025-so-134-2025-QH15-679013.aspx
- VnExpress — Bốn điểm mới trong Luật Trí tuệ nhân tạo: https://vnexpress.net/bon-diem-moi-trong-luat-tri-tue-nhan-tao-cua-viet-nam-5046036.html
