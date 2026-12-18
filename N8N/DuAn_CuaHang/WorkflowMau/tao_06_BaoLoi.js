// Buổi 6, demo "cố ý gây lỗi, nhận tin báo": 2 workflow, mỗi cái 3-4 node, chỉ cần credential Telegram.
// Sinh ra (ghi vào N8N_V2/tai_lieu_hoc_vien/buoi_6/):
//   06_DangBai.json  : Schedule Trigger (mỗi 2 phút) → Soan_Bai (Edit Fields) → Dang_Bai (Telegram, bật Retry) → Co_Y_Gay_Loi (Stop and Error, ĐANG TẮT)
//   99_BaoLoi.json   : Error Trigger → Bao_Loi_Telegram (Telegram)
//   06_VD_LoiThat.json : Webhook (GET /thu-loi) → Goi_API_Doi_Tac (HTTP Request tới tên miền không tồn tại, bật Retry 3 lần) — LỖI THẬT, không cần credential, mở link là lỗi ngay
// Chạy (từ AI_Course/): node N8N/DuAn_CuaHang/WorkflowMau/tao_06_BaoLoi.js
const fs = require("fs");
const path = require("path");

const DIR = path.resolve(__dirname, "..", "..", "..", "N8N_V2", "tai_lieu_hoc_vien", "buoi_6");
fs.mkdirSync(DIR, { recursive: true });

const CHAT_ID = "DAN_CHAT_ID_CUA_BAN"; // học viên thay bằng Chat ID Telegram của mình (đã làm ở Buổi 1)
const id = (n) => `b6000000-0000-4000-8000-0000000000${String(n).padStart(2, "0")}`;
const noi = (den) => ({ main: [[{ node: den, type: "main", index: 0 }]] });

// ---------- 06_DangBai ----------
const dangBai = {
  id: "b60DangBai", name: "06_DangBai",
  nodes: [
    { parameters: { rule: { interval: [{ field: "minutes", minutesInterval: 2 }] } },
      id: id(1), name: "Lich_Chay", type: "n8n-nodes-base.scheduleTrigger", typeVersion: 1.2, position: [0, 0] },
    { parameters: { assignments: { assignments: [
        { id: id(11), name: "maBai", value: "={{ $now.toFormat('yyyyMMdd-HHmm') }}", type: "string" },
        { id: id(12), name: "noiDung", value: "=🌿 Ưu đãi hôm nay của Lá Nhỏ Store: giảm 10% mọi đơn trên 200.000đ. Bài số {{ $now.toFormat('yyyyMMdd-HHmm') }}", type: "string" },
      ] }, options: {} },
      id: id(2), name: "Soan_Bai", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [240, 0] },
    { parameters: { chatId: CHAT_ID, text: "={{ $json.noiDung }}", additionalFields: { appendAttribution: false } },
      id: id(3), name: "Dang_Bai", type: "n8n-nodes-base.telegram", typeVersion: 1.2, position: [480, 0],
      retryOnFail: true, maxTries: 3, waitBetweenTries: 3000 },
    { parameters: { errorMessage: "Cố ý lỗi để thử" },
      id: id(4), name: "Co_Y_Gay_Loi", type: "n8n-nodes-base.stopAndError", typeVersion: 1, position: [720, 0], disabled: true },
    { parameters: { content: "## 06_DangBai · THỬ LỖI\n**Lịch → Soạn → Đăng.** Đang chạy mỗi **2 phút** (chỉ để demo).\n1. Gắn credential Telegram cho `Dang_Bai`, điền Chat ID\n2. Bấm Execute workflow: thấy tin đến Telegram\n3. Bật node `Co_Y_Gay_Loi`: chọn node, nhấn phím D\n4. Settings → Error workflow = `99_BaoLoi`\n5. Publish, đợi tối đa 2 phút\n6. Xong: **Unpublish**", height: 330, width: 760, color: 4 },
      id: id(9), name: "Ghi_Chu", type: "n8n-nodes-base.stickyNote", typeVersion: 1, position: [-80, -400] },
  ],
  connections: { Lich_Chay: noi("Soan_Bai"), Soan_Bai: noi("Dang_Bai"), Dang_Bai: noi("Co_Y_Gay_Loi") },
  active: false, settings: { executionOrder: "v1" }, pinData: {},
};

// ---------- 99_BaoLoi ----------
const baoLoi = {
  id: "b699BaoLoi", name: "99_BaoLoi",
  nodes: [
    { parameters: {}, id: id(21), name: "Nghe_Loi", type: "n8n-nodes-base.errorTrigger", typeVersion: 1, position: [0, 0] },
    { parameters: {
        chatId: CHAT_ID,
        // Parse Mode = HTML: tên workflow/node có dấu gạch dưới (06_VD_LoiThat) sẽ làm Telegram báo "can't parse entities" nếu để Markdown mặc định.
        // Nội dung lỗi được escape &, <, > để không vỡ HTML.
        text: "=⚠️ Lỗi workflow: {{ $json.workflow.name }}\nNode lỗi: {{ $json.execution.lastNodeExecuted }}\nNội dung: {{ String($json.execution.error.message).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }}\nXem: {{ $json.execution.url }}",
        additionalFields: { appendAttribution: false, parse_mode: "HTML" } },
      id: id(22), name: "Bao_Loi_Telegram", type: "n8n-nodes-base.telegram", typeVersion: 1.2, position: [240, 0] },
    { parameters: { content: "## 99_BaoLoi · NGƯỜI CANH LỖI\n**Error Trigger → Telegram.**\n1. Gắn credential Telegram, điền Chat ID\n2. **Publish** workflow này\n3. Ở workflow cần canh: Settings → Error workflow → chọn `99_BaoLoi`\n\nChỉ chạy khi workflow kia **tự chạy** (lịch, webhook) và lỗi. Bấm chạy tay thì không.", height: 320, width: 560, color: 4 },
      id: id(29), name: "Ghi_Chu", type: "n8n-nodes-base.stickyNote", typeVersion: 1, position: [-80, -380] },
  ],
  connections: { Nghe_Loi: noi("Bao_Loi_Telegram") },
  active: false, settings: { executionOrder: "v1" }, pinData: {},
};


// ---------- 06_VD_LoiThat: lỗi thật, kích hoạt bằng một đường link ----------
const loiThat = {
  id: "b6VDLoiThat", name: "06_VD_LoiThat",
  nodes: [
    { parameters: { httpMethod: "GET", path: "thu-loi", responseMode: "lastNode", options: {} },
      id: id(31), name: "Nhan_Yeu_Cau", type: "n8n-nodes-base.webhook", typeVersion: 2, position: [0, 0],
      webhookId: "b6000000-0000-4000-8000-00000000bbbb" },
    { parameters: { method: "GET", url: "https://api-doi-tac-khong-ton-tai.invalid/don-hang", options: {} },
      id: id(32), name: "Goi_API_Doi_Tac", type: "n8n-nodes-base.httpRequest", typeVersion: 4.2, position: [240, 0],
      retryOnFail: true, maxTries: 3, waitBetweenTries: 2000 },
    { parameters: { content: "## 06_VD_LoiThat · LỖI THẬT\n**Webhook → gọi một API không tồn tại.** Không cần credential.\n1. Settings → Error workflow = `99_BaoLoi`, Save\n2. **Publish** workflow này\n3. Mở node `Nhan_Yeu_Cau`, chép **Production URL**, dán vào trình duyệt\n4. Trình duyệt báo lỗi sau ~6 giây (đã thử lại 3 lần), Telegram nhận tin từ `99_BaoLoi`\n5. Xong: **Unpublish**", height: 330, width: 700, color: 4 },
      id: id(39), name: "Ghi_Chu", type: "n8n-nodes-base.stickyNote", typeVersion: 1, position: [-80, -400] },
  ],
  connections: { Nhan_Yeu_Cau: noi("Goi_API_Doi_Tac") },
  active: false, settings: { executionOrder: "v1" }, pinData: {},
};

fs.writeFileSync(path.join(DIR, "06_VD_LoiThat.json"), JSON.stringify(loiThat, null, 2), "utf8");
fs.writeFileSync(path.join(DIR, "06_DangBai.json"), JSON.stringify(dangBai, null, 2), "utf8");
fs.writeFileSync(path.join(DIR, "99_BaoLoi.json"), JSON.stringify(baoLoi, null, 2), "utf8");
console.log("Đã ghi 06_DangBai.json, 99_BaoLoi.json, 06_VD_LoiThat.json vào", DIR);
