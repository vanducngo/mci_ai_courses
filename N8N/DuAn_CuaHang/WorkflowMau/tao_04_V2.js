// Buổi 4 bản V2 (08/12/2026): thêm đầu vào Webhook, gom cấu hình vào node Cau_Hinh, bỏ Gmail và HTTP Request.
// Dùng lại prompt, mã làm sạch và node AI từ tao_04_KhieuNai.js (sửa prompt ở file đó rồi chạy lại file này).
// Sinh ra: N8N_V2/tai_lieu_hoc_vien/buoi_4/04_KhieuNai_V2.json và KhieuNai_mau.csv
// Chạy: node N8N/DuAn_CuaHang/WorkflowMau/tao_04_V2.js
const fs = require("fs");
const path = require("path");
const { workflow: goc } = require("./tao_04_KhieuNai.js");

const OUT = path.resolve(__dirname, "..", "..", "..", "N8N_V2", "tai_lieu_hoc_vien", "buoi_4");
const COT = ["id", "email", "ngayNhan", "subject", "sentiment", "urgencyScore", "issueCategory", "summary", "canNguoiXem", "lyDoXem"];
const CHAT_ID = "={{ $('Cau_Hinh').first().json.chatId }}";

let seq = 0;
const uid = () => `b4200000-0000-4000-8000-${String(++seq).padStart(12, "0")}`;
const cu = (name, x, y, sua = {}) => {
  const n = goc.nodes.find((i) => i.name === name);
  if (!n) throw new Error("Không thấy node " + name);
  const ban = structuredClone(n);
  ban.position = [x, y];
  Object.assign(ban.parameters, sua);
  return ban;
};
const moi = (name, type, typeVersion, x, y, parameters, extra = {}) =>
  ({ parameters, id: uid(), name, type: `n8n-nodes-base.${type}`, typeVersion, position: [x, y], ...extra });
const set = (list) => ({ assignments: list.map(([name, value]) => ({ id: uid(), name, value, type: "string" })) });

const nodes = [
  // Cụm 1: hai đường vào
  moi("Nhan_Khieu_Nai", "webhook", 2, 0, -220, {
    httpMethod: "POST", path: "khieu-nai", responseMode: "onReceived", options: {},
  }, { webhookId: "b4200000-0000-4000-8000-00000000bbbb" }),
  moi("Doi_Ten_Truong", "set", 3.4, 220, -220, {
    assignments: set([
      ["id", "=WEB-{{ $now.toFormat('ddHHmmss') }}"],
      ["from", "={{ $json.body.email }}"],
      ["subject", "={{ $json.body.tieu_de }}"],
      ["bodyHtml", "={{ $json.body.noi_dung }}"],
      ["receivedAt", "={{ $now.toISO() }}"],
    ]),
    options: {},
  }),
  cu("Bat_Dau", 0, 0),
  cu("Email_Mau", 220, 0),
  moi("Cau_Hinh", "set", 3.4, 460, 0, {
    assignments: set([
      ["chatId", "DIEN_CHAT_ID"],
      ["sheetUrl", "DAN_LINK_GOOGLE_SHEET"],
    ]),
    includeOtherFields: true,
    options: {},
  }),
  cu("Lam_Sach", 680, 0),
  // Cụm 2: AI
  cu("Phan_Tich_AI", 940, 0),
  cu("Gemini_Phan_Tich", 880, 260),
  cu("Khuon_JSON", 1080, 260),
  // Cụm 3: ghép, kiểm, báo lỗi
  cu("Ghep_Ket_Qua", 1300, 0),
  cu("Kiem_Tra_AI", 1520, 0),
  cu("Bao_Loi_AI", 1300, 220, { chatId: CHAT_ID }),
  // Cụm 4: hành động
  cu("Luu_KhieuNai", 1800, -220, {
    documentId: { __rl: true, mode: "id", value: "={{ $('Cau_Hinh').first().json.sheetUrl.split('/d/')[1]?.split('/')[0] }}" },
  }),
  cu("Phan_Muc_Do", 1800, 40),
  cu("Can_Nguoi_Xem", 2080, -40, { chatId: CHAT_ID }),
  cu("Bao_Khan", 2080, 160, { chatId: CHAT_ID }),
  // Cụm 5: AI Agent
  cu("Chat_Thu", 0, 600),
  cu("Tro_Ly_Shop", 320, 600),
  cu("Gemini_Chat", 220, 840),
  cu("Nho_Hoi_Thoai", 420, 840),
  cu("Tra_Don_Hang", 620, 840),
  // Cụm 5b: cùng bộ não, hỏi qua Telegram (tắt sẵn: bật mà chưa có credential thì workflow không Publish được)
  moi("Telegram_Hoi", "telegramTrigger", 1.5, 0, 1120, {
    updates: ["message"],
    additionalFields: { chatIds: "DIEN_CHAT_ID" },
  }, { webhookId: "b4200000-0000-4000-8000-00000000cccc", disabled: true }),
  cu("Tro_Ly_Shop", 320, 1120, {
    promptType: "define",
    text: "={{ $json.message.text || '(Người dùng gửi ảnh hoặc sticker, không có chữ)' }}",
  }),
  {
    parameters: { sessionIdType: "customKey", sessionKey: "={{ $json.message.chat.id }}", contextWindowLength: 5 },
    id: uid(), name: "Nho_Telegram", type: "@n8n/n8n-nodes-langchain.memoryBufferWindow", typeVersion: 1.3, position: [420, 1360],
  },
  cu("Bao_Khan", 660, 1120, {
    chatId: "={{ $('Telegram_Hoi').item.json.message.chat.id }}",
    text: "={{ $json.output }}",
  }),
];
// Bản sao cần tên và id riêng
const banSao = (i, ten) => Object.assign(nodes[i], { name: ten, id: uid() });
banSao(nodes.length - 3, "Tro_Ly_Telegram");
banSao(nodes.length - 1, "Tra_Loi_Telegram");

const LINKS = [
  ["Nhan_Khieu_Nai", 0, "Doi_Ten_Truong"], ["Doi_Ten_Truong", 0, "Cau_Hinh"],
  ["Bat_Dau", 0, "Email_Mau"], ["Email_Mau", 0, "Cau_Hinh"],
  ["Cau_Hinh", 0, "Lam_Sach"], ["Lam_Sach", 0, "Phan_Tich_AI"],
  ["Phan_Tich_AI", 0, "Ghep_Ket_Qua"], ["Phan_Tich_AI", 1, "Bao_Loi_AI"],
  ["Ghep_Ket_Qua", 0, "Kiem_Tra_AI"], ["Kiem_Tra_AI", 0, "Luu_KhieuNai"], ["Kiem_Tra_AI", 0, "Phan_Muc_Do"],
  ["Phan_Muc_Do", 0, "Can_Nguoi_Xem"], ["Phan_Muc_Do", 1, "Bao_Khan"],
  ["Chat_Thu", 0, "Tro_Ly_Shop"],
  ["Telegram_Hoi", 0, "Tro_Ly_Telegram"], ["Tro_Ly_Telegram", 0, "Tra_Loi_Telegram"],
];
const connections = {};
for (const [from, out, to] of LINKS) {
  const main = ((connections[from] ??= {}).main ??= []);
  while (main.length <= out) main.push([]);
  main[out].push({ node: to, type: "main", index: 0 });
}
for (const [from, type, to] of [
  ["Gemini_Phan_Tich", "ai_languageModel", "Phan_Tich_AI"], ["Khuon_JSON", "ai_outputParser", "Phan_Tich_AI"],
  ["Gemini_Chat", "ai_languageModel", "Tro_Ly_Shop"], ["Nho_Hoi_Thoai", "ai_memory", "Tro_Ly_Shop"], ["Tra_Don_Hang", "ai_tool", "Tro_Ly_Shop"],
  // Một node phụ cắm được vào nhiều Agent: dùng chung model và công cụ, trí nhớ thì riêng
  ["Gemini_Chat", "ai_languageModel", "Tro_Ly_Telegram"], ["Tra_Don_Hang", "ai_tool", "Tro_Ly_Telegram"], ["Nho_Telegram", "ai_memory", "Tro_Ly_Telegram"],
]) (((connections[from] ??= {})[type] ??= [[]])[0]).push({ node: to, type, index: 0 });

const ZONES = [
  ["1 · NHẬN VÀ LÀM SẠCH", "Trên: khách gửi qua Webhook. Dưới: 11 email mẫu.\n**Chỉ cần điền node `Cau_Hinh`.**", -80, -420, 940, 640, 4],
  ["2 · AI PHÂN TÍCH → JSON", "Basic LLM Chain + Gemini + Output Parser", 870, -180, 380, 600, 2],
  ["3 · GHÉP, KIỂM, BÁO LỖI", "Edit Fields · Code", 1260, -180, 440, 560, 5],
  ["4 · HÀNH ĐỘNG", "Google Sheets · Switch · Telegram", 1730, -420, 580, 780, 5],
  ["5 · AI AGENT", "Bộ não, trí nhớ, công cụ. Trên: khung chat thử. Dưới: hỏi qua Telegram\n(`Telegram_Hoi` đang tắt: gắn credential, điền Chat ID, bấm D để bật)", -80, 470, 960, 1060, 3],
];
const stickies = ZONES.map(([title, sub, x, y, width, height, color], i) =>
  moi(`Ghi_Chu_${i + 1}`, "stickyNote", 1, x, y, { content: `## ${title}\n${sub}`, width, height, color }));

const workflow = {
  name: "04_KhieuNai_V2", nodes: [...stickies, ...nodes], connections,
  active: false, settings: { executionOrder: "v1", timezone: "Asia/Ho_Chi_Minh" }, pinData: {},
};

function main() {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "04_KhieuNai_V2.json"), JSON.stringify(workflow, null, 2), "utf8");
  fs.writeFileSync(path.join(OUT, "KhieuNai_mau.csv"), COT.join(",") + "\n", "utf8");
  console.log(`Đã tạo ${nodes.length} node + ${stickies.length} ghi chú.`);
}
if (require.main === module) main();
module.exports = { workflow };
