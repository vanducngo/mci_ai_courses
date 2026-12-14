// Buổi 4, Phần 2: ví dụ "bên ngoài gọi vào workflow": tra đơn qua một đường link.
// 3 node, không credential. Dữ liệu: 50 đơn giả trong don_hang_50.csv (không đưa sđt, email vào).
// Sinh ra: N8N_V2/tai_lieu_hoc_vien/buoi_4/04_TraDon_Webhook.json
// Chạy: node N8N/DuAn_CuaHang/WorkflowMau/tao_04_TraDon.js
const fs = require("fs");
const path = require("path");

const CSV = path.resolve(__dirname, "..", "DuLieu", "don_hang_50.csv");
const OUT = path.resolve(__dirname, "..", "..", "..", "N8N_V2", "tai_lieu_hoc_vien", "buoi_4", "04_TraDon_Webhook.json");

const dong = fs.readFileSync(CSV, "utf8").replace(/^﻿/, "").trim().split(/\r?\n/)
  .map((l) => [...l.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1]));
const cot = dong.shift();
const lay = (r, ten) => r[cot.indexOf(ten)];
const DON = dong.map((r) => `  ${lay(r, "maDon")}: ${JSON.stringify([lay(r, "tenKhach"), Number(lay(r, "tongTien")), lay(r, "trangThai"), lay(r, "kenhBan")])},`).join("\n");

// Mã trong node Code
const CODE = `// Dữ liệu giả của Lá Nhỏ Store: mã đơn → [khách, tổng tiền, trạng thái, kênh bán]
const DON = {
${DON}
};

// Phần bên ngoài gửi vào nằm ở $json.query (sau dấu ? trên đường link)
const q = $input.first().json.query || {};
const ma = String(q.ma || "").trim().toUpperCase();
const don = DON[ma];

// Phần mềm khác gọi (thêm &kieu=json): trả dữ liệu
if (q.kieu === "json") {
  const data = don
    ? { maDon: ma, tenKhach: don[0], tongTien: don[1], trangThai: don[2], kenhBan: don[3] }
    : { loi: "Không tìm thấy đơn", maDon: ma };
  return [{ json: { status: don ? 200 : 404, kieu: "application/json; charset=utf-8", noiDung: JSON.stringify(data) } }];
}

// Người mở bằng điện thoại: trả một trang web
const sach = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let ketQua = "";
if (ma && don) {
  ketQua = "<div class='kq'><b>" + sach(ma) + "</b><br>Khách: " + don[0] + "<br>Tổng tiền: " +
    don[1].toLocaleString("vi-VN") + " đ<br>Trạng thái: <b>" + don[2] + "</b><br>Kênh: " + don[3] + "</div>";
} else if (ma) {
  ketQua = "<div class='kq loi'>Không tìm thấy đơn <b>" + sach(ma) + "</b></div>";
}

const trang = "<!doctype html><html lang='vi'><meta charset='utf-8'>" +
  "<meta name='viewport' content='width=device-width, initial-scale=1'><title>Tra đơn · Lá Nhỏ Store</title>" +
  "<style>body{font-family:Segoe UI,Arial,sans-serif;background:#f2f6f1;margin:0;padding:24px 14px;font-size:18px}" +
  "main{max-width:460px;margin:auto;background:#fff;border-radius:12px;padding:22px}h1{color:#2b6a3f;font-size:24px;margin:0 0 12px}" +
  "input,button{font:inherit;box-sizing:border-box;width:100%;padding:12px;border-radius:8px;margin-top:8px}" +
  "input{border:1px solid #cbd3da}button{border:0;background:#2b6a3f;color:#fff}" +
  ".kq{margin-top:16px;padding:14px;border-radius:8px;background:#e8f3ea;line-height:1.6}.loi{background:#fdecea}</style>" +
  "<main><h1>Lá Nhỏ Store · Tra đơn</h1>" +
  "<form method='get'><input name='ma' placeholder='Mã đơn, ví dụ DH0021' required>" +
  "<button>Tra đơn</button></form>" + ketQua + "</main></html>";

return [{ json: { status: 200, kieu: "text/html; charset=utf-8", noiDung: trang } }];
`;

const node = (id, name, type, typeVersion, x, parameters, extra = {}) =>
  ({ parameters, id: `b4300000-0000-4000-8000-00000000000${id}`, name, type: `n8n-nodes-base.${type}`, typeVersion, position: [x, 0], ...extra });

const nodes = [
  node(1, "Nhan_Yeu_Cau", "webhook", 2, 0,
    { httpMethod: "GET", path: "tra-don", responseMode: "responseNode", options: {} },
    { webhookId: "b4300000-0000-4000-8000-00000000aaaa" }),
  node(2, "Tra_Don", "code", 2, 240, { jsCode: CODE }),
  node(3, "Tra_Loi", "respondToWebhook", 1.1, 480, {
    respondWith: "text",
    responseBody: "={{ $json.noiDung }}",
    options: { responseCode: "={{ $json.status }}", responseHeaders: { entries: [{ name: "Content-Type", value: "={{ $json.kieu }}" }] } },
  }),
  { parameters: { content: "## TRA ĐƠN QUA ĐƯỜNG LINK\n**Nhận → Xử lý → Trả lời.** Không cần credential.\n1. Bấm **Publish**\n2. Mở node `Nhan_Yeu_Cau`, chép **Production URL**\n3. Mở link đó trên điện thoại", height: 300, width: 660, color: 4 },
    id: "b4300000-0000-4000-8000-000000000009", name: "Ghi_Chu", type: "n8n-nodes-base.stickyNote", typeVersion: 1, position: [-80, -200] },
];

const noi = (den) => ({ main: [[{ node: den, type: "main", index: 0 }]] });
const workflow = {
  id: "b43TraDonWebhook", name: "04_TraDon_Webhook", nodes,
  connections: { Nhan_Yeu_Cau: noi("Tra_Don"), Tra_Don: noi("Tra_Loi") },
  active: false, settings: { executionOrder: "v1" }, pinData: {},
};

fs.writeFileSync(OUT, JSON.stringify(workflow, null, 2), "utf8");
console.log("Đã ghi", OUT, "·", dong.length, "đơn");
