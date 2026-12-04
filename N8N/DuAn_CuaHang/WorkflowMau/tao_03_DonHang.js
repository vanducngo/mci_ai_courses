// Nguồn duy nhất của workflow 03_DonHang (Buổi 3).
// Sinh ra: 03_DonHang_Mau.json (import vào n8n) và So_do_03DonHang.html/.pdf (sơ đồ).
// Chạy: node N8N/DuAn_CuaHang/WorkflowMau/tao_03_DonHang.js
const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");

// ───────────────────────── Mã và biểu thức ─────────────────────────
const CODE_HOA_HONG = `// Mode: Run Once for Each Item
const NGUONG_VIP        = 10000000;   // đơn từ 10 triệu là VIP
const NGUONG_MIEN_SHIP  = 5000000;    // đơn trên 5 triệu miễn ship
const TY_LE_HOA_HONG    = 0.05;       // hoa hồng 5%

const don = $input.item.json;

// 1) Ép tiền về SỐ. Sheets trả CHỮ; ô trống hoặc "3.450.000" sẽ thành 0
const tongTienSo = Number(don.tongTien) || 0;

// 2) Đánh dấu dòng lỗi
const thieuTien = tongTienSo <= 0;
const thieuSdt  = !don.sdt;

return {
  json: {
    ...don,
    tongTienSo,
    loiDuLieu: thieuTien || thieuSdt,
    lyDoLoi: thieuTien
      ? 'Tiền trống hoặc sai định dạng'
      : (thieuSdt ? 'Thiếu số điện thoại' : ''),
    shippingFee: tongTienSo > NGUONG_MIEN_SHIP ? 0 : 30000,
    commission: Math.round(tongTienSo * TY_LE_HOA_HONG),
    isHighValue: tongTienSo >= NGUONG_VIP
  }
};`;

const CODE_BAO_CAO = `// Mode: Run Once for All Items
const vnd = n => Number(n).toLocaleString('vi-VN') + 'đ';

// 4 dòng từ Summarize, xếp theo doanh thu giảm dần
const theoNV = $input.all()
  .map(i => i.json)
  .sort((a, b) => b.sum_tongTienSo - a.sum_tongTienSo);

const tong    = theoNV.reduce((s, r) => s + r.sum_tongTienSo, 0);
const hoaHong = theoNV.reduce((s, r) => s + r.sum_commission, 0);

// Lấy lại 50 đơn từ node Tinh_Hoa_Hong để đếm
const tatCa       = $('Tinh_Hoa_Hong').all().map(i => i.json);
const soDon       = tatCa.length;
const soDonCoTien = tatCa.filter(d => d.tongTienSo > 0).length;
const soLoi       = tatCa.filter(d => d.loiDuLieu).length;
const soVIP       = tatCa.filter(d => d.isHighValue).length;

const bangXepHang = theoNV
  .map((r, i) => \`\${i + 1}. \${r.nhanVien}: \${vnd(r.sum_tongTienSo)}\`)
  .join('\\n');

const noiDung =
\`📊 Báo cáo đơn hàng Lá Nhỏ Store
Tổng \${soDon} đơn (\${soLoi} đơn lỗi dữ liệu cần xem lại)
Doanh thu (\${soDonCoTien} đơn có tiền): \${vnd(tong)}
Hoa hồng 5%: \${vnd(hoaHong)}
Đơn VIP: \${soVIP}

Xếp hạng nhân viên:
\${bangXepHang}\`;

return [{ json: { soDon, soDonCoTien, soLoi, soVIP, tong, hoaHong, noiDung } }];`;

const JSON_DON_MAU = `{
  "maDon": "DH-MAU",
  "tenKhach": "Nguyễn Thị Lan",
  "items": [
    { "sp": "Kem dưỡng", "sl": 2, "gia": 250000 },
    { "sp": "Sữa rửa mặt", "sl": 1, "gia": 180000 },
    { "sp": "Toner", "sl": 3, "gia": 120000 }
  ]
}`;

const TXT_DON_LOI = `=⚠ {{ $json.data.length }} đơn có dữ liệu lỗi, cần xem lại:
{{ $json.data.map(d => '• ' + d.maDon + ' (' + d.tenKhach + '): ' + (d.lyDoLoi || ('trạng thái lạ: ' + d.trangThai))).join('\\n') }}`;
const TXT_HOAN = `=↩ Hoàn tiền {{ $json.maDon }} · {{ $json.tenKhach }} · {{ $json.tongTienSo.toLocaleString('vi-VN') }}đ · NV {{ $json.nhanVien }}`;
const TXT_VIP = `=🌟 Đơn VIP {{ $json.maDon }} · {{ $json.tenKhach }} · {{ $json.tongTienSo.toLocaleString('vi-VN') }}đ · Hoa hồng {{ $json.commission.toLocaleString('vi-VN') }}đ · NV {{ $json.nhanVien }}`;
const TXT_SALE = `=Đơn {{ $json.maDon }} · {{ $json.tenKhach }} · NV {{ $json.nhanVien }}: nhớ xác nhận giao hàng`;
const SUBJ_CK = `=Lá Nhỏ: có {{ $json.data.length }} đơn chờ chuyển khoản`;
const HTML_CK = `=<p>Chào kế toán,</p>
<p>Có <b>{{ $json.data.length }}</b> đơn đang chờ chuyển khoản:</p>
<ul>
{{ $json.data.map(d => '<li>' + d.maDon + ' · ' + d.tenKhach + ' · ' + d.tongTienSo.toLocaleString('vi-VN') + 'đ · NV ' + d.nhanVien + '</li>').join('') }}
</ul>
<p>Tổng tiền chờ về: <b>{{ $json.data.reduce((s, d) => s + d.tongTienSo, 0).toLocaleString('vi-VN') }}đ</b></p>`;

// ───────────────────────── Node ─────────────────────────
const nodes = [];
let seq = 0;
const uid = () => `b3000000-0000-4000-8000-${String(++seq).padStart(12, "0")}`;
function node(name, type, typeVersion, x, y, parameters, extra = {}) {
  nodes.push({ parameters, id: uid(), name, type: `n8n-nodes-base.${type}`, typeVersion, position: [x, y], ...extra });
}
const assign = (list) => ({ assignments: list.map(([name, value, type = "string"]) => ({ id: uid(), name, value, type })) });
const cond = (list) => ({
  options: { caseSensitive: true, leftValue: "", typeValidation: "strict", version: 2 },
  conditions: list.map(([leftValue, type, operation, rightValue]) => ({
    id: uid(), leftValue, rightValue: rightValue ?? "",
    operator: rightValue === undefined ? { type, operation, singleValue: true } : { type, operation },
  })),
  combinator: "and",
});
const rl = (value, mode) => ({ __rl: true, value, mode });
const telegram = (name, x, y, chatId, text) =>
  node(name, "telegram", 1.2, x, y, { chatId, text, additionalFields: { appendAttribution: false } });
const aggregate = (name, x, y) =>
  node(name, "aggregate", 1, x, y, { aggregate: "aggregateAllItemData", destinationFieldName: "data", options: {} });

// Chặng A
node("Bat_Dau", "manualTrigger", 1, 0, 0, {});
node("Hang_Ngay_18h", "scheduleTrigger", 1.2, 0, 200, { rule: { interval: [{ field: "days", triggerAtHour: 18 }] } }, { disabled: true });
node("Doc_DonHang", "googleSheets", 4.7, 240, 0, { documentId: rl("", "list"), sheetName: rl("DonHang", "name"), options: {} });
node("Chuan_Hoa_Don", "set", 3.4, 480, 0, {
  assignments: assign([
    ["tenKhach", "={{ ($json.tenKhach || '').trim() }}"],
    ["sdt", "={{ String($json.sdt || '').replace(/\\D/g, '') }}"],
    ["email", "={{ ($json.email || '').trim().toLowerCase() }}"],
    ["ngayDatVN", "={{ DateTime.fromISO($json.ngayDat).toFormat('dd/MM/yyyy') }}"],
  ]),
  includeOtherFields: true, options: {},
});
// Chặng B
node("Don_Mau_3_Mon", "set", 3.4, 240, 1580, { mode: "raw", jsonOutput: JSON_DON_MAU, options: {} });
node("Xe_Mon", "splitOut", 1, 480, 1580, { fieldToSplitOut: "items", include: "allOtherFields", options: {} });
node("Tinh_Tien_Mon", "set", 3.4, 720, 1580, { assignments: assign([["sp", "={{ $json.items.sp }}"], ["sl", "={{ $json.items.sl }}", "number"], ["thanhTien", "={{ $json.items.sl * $json.items.gia }}", "number"]]), includeOtherFields: true, options: {} });
aggregate("Gom_Lai", 960, 1500);
node("Tong_Don", "summarize", 1.1, 960, 1700, { fieldsToSummarize: { values: [{ aggregation: "sum", field: "thanhTien" }, { aggregation: "sum", field: "sl" }] }, options: {} });
// Chặng C
node("Tinh_Hoa_Hong", "code", 2, 800, 0, { mode: "runOnceForEachItem", jsCode: CODE_HOA_HONG });
// Chặng D
node("Du_Lieu_Hop_Le", "if", 2.2, 1120, 0, { conditions: cond([["={{ $json.loiDuLieu }}", "boolean", "false"]]), options: {} });
const rule = (key, list) => ({ conditions: cond(list), renameOutput: true, outputKey: key });
const tt = (v) => ["={{ $json.trangThai }}", "string", "equals", v];
node("Phan_Loai", "switch", 3.2, 1400, 0, {
  rules: { values: [
    rule("Cho_CK", [tt("Chờ chuyển khoản")]),
    rule("Hoan_Tien", [tt("Đã hoàn tiền")]),
    rule("VIP", [["={{ $json.isHighValue }}", "boolean", "true"]]),
    rule("Thuong", [tt("Đã thanh toán")]),
  ] },
  options: { fallbackOutput: "extra", renameFallbackOutput: "Khong_Ro" },
});
// Chặng E
aggregate("Gom_ChoCK", 1760, -420);
node("Email_KeToan", "gmail", 2.1, 2020, -420, { sendTo: "DAN_EMAIL_CUA_BAN@gmail.com", subject: SUBJ_CK, emailType: "html", message: HTML_CK, options: { appendAttribution: false } });
telegram("Bao_HoanTien", 1760, -220, "DAN_CHAT_ID_NHOM", TXT_HOAN);
telegram("Bao_VIP", 1760, -20, "DAN_CHAT_ID_NHOM", TXT_VIP);
node("Chia_Lo", "splitInBatches", 3, 1760, 200, { batchSize: 5, options: {} });
node("Bao_Sale_Discord", "discord", 2, 2020, 260, { authentication: "webhook", content: TXT_SALE, options: {} });
node("Nghi_2s", "wait", 1.1, 2280, 260, { amount: 2, unit: "seconds" }, { webhookId: "b3000000-0000-4000-8000-00000000aaaa" });
aggregate("Gom_DonLoi", 1760, 500);
telegram("Bao_DonLoi", 2020, 500, "DAN_CHAT_ID_CA_NHAN", TXT_DON_LOI);
const cotLoi = ["maDon", "tenKhach", "sdt", "tongTien", "lyDoLoi", "nhanVien", "ngayGhi"];
node("Ghi_DonLoi", "googleSheets", 4.7, 1760, 700, {
  operation: "appendOrUpdate", documentId: rl("", "list"), sheetName: rl("DonLoi", "name"),
  columns: {
    mappingMode: "defineBelow",
    value: Object.fromEntries(cotLoi.map((c) => [c, c === "ngayGhi" ? "={{ $now.toISO() }}" : `={{ $json.${c} }}`])),
    matchingColumns: ["maDon"],
    schema: cotLoi.map((c) => ({ id: c, displayName: c, required: false, defaultMatch: false, display: true, type: "string", canBeUsedToMatch: true })),
  },
  options: {},
});
// Chặng F
node("Tong_Theo_NV", "summarize", 1.1, 1120, 1000, { fieldsToSummarize: { values: [{ aggregation: "sum", field: "tongTienSo" }, { aggregation: "sum", field: "commission" }] }, fieldsToSplitBy: "nhanVien", options: {} });
node("Soan_Bao_Cao", "code", 2, 1400, 1000, { jsCode: CODE_BAO_CAO });
telegram("Bao_Cao_Nhom", 1760, 940, "DAN_CHAT_ID_NHOM", "={{ $json.noiDung }}");
node("Gui_Zalo", "httpRequest", 4.2, 1760, 1120, {
  method: "POST", url: "https://bot-api.zaloplatforms.com/bot<DAN_TOKEN>/sendMessage", sendBody: true,
  bodyParameters: { parameters: [{ name: "chat_id", value: "DAN_CHAT_ID_ZALO" }, { name: "text", value: "={{ $json.noiDung }}" }] },
  options: {},
}, { disabled: true });

// ───────────────────────── Dây nối: [từ, cổng ra, đến] ─────────────────────────
const LINKS = [
  ["Bat_Dau", 0, "Doc_DonHang"], ["Hang_Ngay_18h", 0, "Doc_DonHang"], ["Bat_Dau", 0, "Don_Mau_3_Mon"],
  ["Doc_DonHang", 0, "Chuan_Hoa_Don"], ["Chuan_Hoa_Don", 0, "Tinh_Hoa_Hong"],
  ["Don_Mau_3_Mon", 0, "Xe_Mon"], ["Xe_Mon", 0, "Tinh_Tien_Mon"], ["Tinh_Tien_Mon", 0, "Gom_Lai"], ["Tinh_Tien_Mon", 0, "Tong_Don"],
  ["Tinh_Hoa_Hong", 0, "Du_Lieu_Hop_Le"], ["Tinh_Hoa_Hong", 0, "Tong_Theo_NV"],
  ["Du_Lieu_Hop_Le", 0, "Phan_Loai"], ["Du_Lieu_Hop_Le", 1, "Gom_DonLoi"], ["Du_Lieu_Hop_Le", 1, "Ghi_DonLoi"],
  ["Phan_Loai", 0, "Gom_ChoCK"], ["Phan_Loai", 1, "Bao_HoanTien"], ["Phan_Loai", 2, "Bao_VIP"], ["Phan_Loai", 3, "Chia_Lo"], ["Phan_Loai", 4, "Gom_DonLoi"],
  ["Gom_ChoCK", 0, "Email_KeToan"], ["Chia_Lo", 1, "Bao_Sale_Discord"], ["Bao_Sale_Discord", 0, "Nghi_2s"], ["Nghi_2s", 0, "Chia_Lo"],
  ["Gom_DonLoi", 0, "Bao_DonLoi"],
  ["Tong_Theo_NV", 0, "Soan_Bao_Cao"], ["Soan_Bao_Cao", 0, "Bao_Cao_Nhom"], ["Soan_Bao_Cao", 0, "Gui_Zalo"],
];
const connections = {};
for (const [from, out, to] of LINKS) {
  const main = ((connections[from] ??= { main: [] }).main);
  while (main.length <= out) main.push([]);
  main[out].push({ node: to, type: "main", index: 0 });
}

// ───────────────────────── Vùng chặng (Sticky Note) ─────────────────────────
// [tên, tiêu đề, mô tả, x, y, rộng, cao, màu n8n, màu nền sơ đồ]
const ZONES = [
  ["Chu_Giai", "03_DonHang · Lá Nhỏ Store", "🔵 Buổi 1 · 🟢 Buổi 2 · 🟠 Buổi 3 (mới)\nThử nghiệm bằng **Execute step**, đừng bấm chạy cả flow.", -100, -440, 760, 200, 7, "#f1f3f5"],
  ["Chang_A", "CHẶNG A · CỔNG VÀO & DỮ LIỆU", "🔵 Trigger · 🟢 Sheets, Edit Fields", -100, -200, 740, 560, 4, "#e6f4ea"],
  ["Chang_B", "CHẶNG B · MẢNG & ITEM", "🟠 Split Out · Aggregate · Summarize", 140, 1380, 1060, 480, 2, "#fff0e0"],
  ["Chang_C", "CHẶNG C · CODE", "🟠 Each Item", 700, -200, 280, 440, 2, "#fff0e0"],
  ["Chang_D", "CHẶNG D · IF & SWITCH", "🟠 Rẽ nhánh", 1040, -200, 540, 440, 2, "#fff0e0"],
  ["Chang_E", "CHẶNG E · HÀNH ĐỘNG THEO NHÁNH", "🔵 Telegram, Discord · 🟢 Sheets, Gmail · 🟠 Aggregate, Loop", 1660, -620, 800, 1460, 5, "#e7f0fb"],
  ["Chang_F", "CHẶNG F · BÁO CÁO & ZALO", "🟠 Summarize · Code All Items · HTTP Request", 1040, 860, 960, 420, 2, "#fff0e0"],
];
const stickies = ZONES.map(([name, title, sub, x, y, w, h, color]) => ({
  parameters: { content: `## ${title}\n${sub}`, height: h, width: w, color },
  id: uid(), name, type: "n8n-nodes-base.stickyNote", typeVersion: 1, position: [x, y],
}));

const workflow = {
  id: "B3DonHang0000001", name: "03_DonHang", nodes: [...stickies, ...nodes], connections,
  active: false, settings: { executionOrder: "v1", timezone: "Asia/Ho_Chi_Minh" }, pinData: {},
};

// ───────────────────────── Sơ đồ SVG ─────────────────────────
const TYPE_LABEL = {
  manualTrigger: "Trigger manually", scheduleTrigger: "Schedule Trigger (TẮT)", googleSheets: "Google Sheets", set: "Edit Fields (Set)",
  splitOut: "Split Out", aggregate: "Aggregate", summarize: "Summarize", code: "Code", if: "If", switch: "Switch", telegram: "Telegram",
  gmail: "Gmail", discord: "Discord", splitInBatches: "Loop Over Items", wait: "Wait", httpRequest: "HTTP Request (TẮT)",
};
const SUB = {
  Doc_DonHang: "Get Row(s) · DonHang", Ghi_DonLoi: "Append or update · DonLoi", Tinh_Hoa_Hong: "Code · Each Item", Soan_Bao_Cao: "Code · All Items",
  Du_Lieu_Hop_Le: "If · loiDuLieu is false", Phan_Loai: "Switch · Rules", Chia_Lo: "Loop Over Items · 5", Nghi_2s: "Wait · 2 giây",
  Bao_DonLoi: "Telegram · cá nhân", Bao_VIP: "Telegram · nhóm", Bao_HoanTien: "Telegram · nhóm", Bao_Cao_Nhom: "Telegram · nhóm",
};
const FILL = { 1: ["Bat_Dau", "Hang_Ngay_18h", "Bao_DonLoi", "Bao_Sale_Discord"], 2: ["Doc_DonHang", "Chuan_Hoa_Don", "Ghi_DonLoi", "Email_KeToan", "Bao_HoanTien", "Bao_VIP", "Bao_Cao_Nhom"] };
const stroke = (n) => (FILL[1].includes(n) ? "#1c6dd0" : FILL[2].includes(n) ? "#2b8a3e" : "#e8590c");
const W = 180, H = 76;
const byName = Object.fromEntries(nodes.map((n) => [n.name, n]));
const OUTS = { Du_Lieu_Hop_Le: ["true", "false"], Phan_Loai: ["0 Cho_CK", "1 Hoan_Tien", "2 VIP", "3 Thuong", "4 Khong_Ro"], Chia_Lo: ["done", "loop"] };
const COUNT = {
  "Bat_Dau>Doc_DonHang": "", "Doc_DonHang>Chuan_Hoa_Don": "50", "Chuan_Hoa_Don>Tinh_Hoa_Hong": "50", "Tinh_Hoa_Hong>Du_Lieu_Hop_Le": "50",
  "Du_Lieu_Hop_Le>Phan_Loai": "47", "Du_Lieu_Hop_Le>Ghi_DonLoi": "3", "Du_Lieu_Hop_Le>Gom_DonLoi": "3",
  "Phan_Loai>Gom_ChoCK": "8", "Phan_Loai>Bao_HoanTien": "2", "Phan_Loai>Bao_VIP": "6", "Phan_Loai>Chia_Lo": "31", "Phan_Loai>Gom_DonLoi": "0",
  "Gom_ChoCK>Email_KeToan": "1", "Gom_DonLoi>Bao_DonLoi": "1", "Chia_Lo>Bao_Sale_Discord": "5",
  "Tinh_Hoa_Hong>Tong_Theo_NV": "50", "Tong_Theo_NV>Soan_Bao_Cao": "4", "Soan_Bao_Cao>Bao_Cao_Nhom": "1", "Soan_Bao_Cao>Gui_Zalo": "1",
  "Don_Mau_3_Mon>Xe_Mon": "1", "Xe_Mon>Tinh_Tien_Mon": "3", "Tinh_Tien_Mon>Gom_Lai": "3", "Tinh_Tien_Mon>Tong_Don": "3",
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const outY = (name, i) => {
  const k = OUTS[name]?.length || 1;
  return byName[name].position[1] + (H * (i + 1)) / (k + 1);
};
function svg() {
  const order = nodes.map((n) => n.name);
  let s = "";
  for (const [name, title, sub, x, y, w, h, , bg] of ZONES) {
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${bg}" stroke="#cbd3da"/>`;
    s += `<text x="${x + 16}" y="${y + 32}" font-size="${w < 300 ? 18 : 21}" font-weight="700" fill="#0f3d5e">${esc(title)}</text>`;
    const lines = name === "Chu_Giai" ? ["Khung: xanh dương = Buổi 1 · xanh lá = Buổi 2 · cam = Buổi 3", "Số trên dây = số item khi chạy dữ liệu 50 đơn", "Thử nghiệm bằng Execute step"] : [sub.replace(/[🔵🟢🟠] /gu, "")];
    lines.forEach((l, i) => (s += `<text x="${x + 16}" y="${y + 56 + i * 24}" font-size="${w < 800 && name !== "Chu_Giai" ? 14 : 16}" fill="#495866">${esc(l)}</text>`));
  }
  const labels = [];
  for (const [from, out, to] of LINKS) {
    const a = byName[from], b = byName[to];
    const x1 = a.position[0] + W, y1 = outY(from, out), x2 = b.position[0], y2 = b.position[1] + H / 2;
    let d, lx, ly;
    if (from === "Nghi_2s") {
      const low = a.position[1] + H + 70;
      d = `M ${x1} ${y1} C ${x1 + 60} ${y1}, ${x1 + 60} ${low}, ${x1 - 60} ${low} L ${x2 - 10} ${low} C ${x2 - 60} ${low}, ${x2 - 60} ${y2 + 20}, ${x2} ${y2 + 18}`;
      lx = (x1 + x2) / 2 + 60; ly = low;
      labels.push([lx, ly, "quay lại", "#c92a2a"]);
    } else {
      const c = Math.max(40, (x2 - x1) / 2);
      d = `M ${x1} ${y1} C ${x1 + c} ${y1}, ${x2 - c} ${y2}, ${x2} ${y2}`;
      const key = `${from}>${to}`;
      if (COUNT[key]) {
        const t = from === "Phan_Loai" || from === "Du_Lieu_Hop_Le" ? 0.72 : 0.5;
        const m = 1 - t;
        lx = m * m * m * x1 + 3 * m * m * t * (x1 + c) + 3 * m * t * t * (x2 - c) + t * t * t * x2;
        ly = m * m * m * y1 + 3 * m * m * t * y1 + 3 * m * t * t * y2 + t * t * t * y2;
        labels.push([lx, ly, COUNT[key], "#0f3d5e"]);
      }
    }
    const dashed = from === "Hang_Ngay_18h" ? ` stroke-dasharray="7 6"` : "";
    s += `<path d="${d}" fill="none" stroke="${from === "Nghi_2s" ? "#c92a2a" : "#7b8794"}" stroke-width="2.5" marker-end="url(#m)"${dashed}/>`;
  }
  for (const n of nodes) {
    const [x, y] = n.position, type = n.type.split(".")[1], i = order.indexOf(n.name) + 1;
    s += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="10" fill="${n.disabled ? "#e9ecef" : "#fff"}" stroke="${stroke(n.name)}" stroke-width="3"${n.disabled ? ' stroke-dasharray="8 5"' : ""}/>`;
    s += `<circle cx="${x}" cy="${y}" r="14" fill="${stroke(n.name)}"/><text x="${x}" y="${y + 5}" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">${NUM[n.name]}</text>`;
    s += `<text x="${x + W / 2}" y="${y + 34}" font-size="${n.name.length > 14 ? 16 : 17}" font-weight="700" text-anchor="middle" fill="#1b2733">${n.name}</text>`;
    s += `<text x="${x + W / 2}" y="${y + 57}" font-size="12.5" text-anchor="middle" fill="#5b6b7a">${esc(SUB[n.name] || TYPE_LABEL[type])}</text>`;
    (OUTS[n.name] || []).forEach((o, k) => {
      const oy = outY(n.name, k);
      s += `<circle cx="${x + W}" cy="${oy}" r="4" fill="#0f3d5e"/>`;
    });
  }
  // Chú thích cổng ra
  const note = (x, y, lines) => lines.map((l, i) => `<text x="${x}" y="${y + i * 20}" font-size="14" fill="#0f3d5e" font-weight="600">${esc(l)}</text>`).join("");
  s += note(1120, 106, ["Cổng If:", "trên = true", "dưới = false"]);
  s += note(1400, 106, ["Cổng Switch (trên → dưới):", "Cho_CK · Hoan_Tien · VIP", "Thuong · Khong_Ro"]);
  s += note(1760, 308, ["Cổng trên = done", "Cổng dưới = loop"]);
  for (const [x, y, t, color] of labels) {
    const w = t.length * 8.6 + 14;
    s += `<rect x="${x - w / 2}" y="${y - 12}" width="${w}" height="23" rx="11" fill="#fff" stroke="${color}"/><text x="${x}" y="${y + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="${color}">${t}</text>`;
  }
  return s;
}
// Số thứ tự node = thứ tự dựng trong tài liệu hướng dẫn
const BUILD_ORDER = ["Bat_Dau", "Doc_DonHang", "Chuan_Hoa_Don", "Hang_Ngay_18h", "Don_Mau_3_Mon", "Xe_Mon", "Tinh_Tien_Mon", "Gom_Lai", "Tong_Don",
  "Tinh_Hoa_Hong", "Du_Lieu_Hop_Le", "Phan_Loai", "Ghi_DonLoi", "Gom_DonLoi", "Bao_DonLoi", "Gom_ChoCK", "Email_KeToan", "Bao_HoanTien", "Bao_VIP",
  "Chia_Lo", "Bao_Sale_Discord", "Nghi_2s", "Tong_Theo_NV", "Soan_Bao_Cao", "Bao_Cao_Nhom", "Gui_Zalo"];
const NUM = Object.fromEntries(BUILD_ORDER.map((n, i) => [n, i + 1]));

// Mỗi trang sơ đồ: [tiêu đề, viewBox]
const PAGES = [
  ["Toàn cảnh 03_DonHang (26 node, 6 chặng)", "-130 -640 2620 2520"],
  ["Phóng to: Chặng A và C (node 1–4, 10)", "-120 -220 1130 600"],
  ["Phóng to: Chặng B, phòng thí nghiệm mảng (node 5–9)", "120 1360 1100 520"],
  ["Phóng to: Chặng D, E (node 11–22)", "1020 -640 1460 1500"],
  ["Phóng to: Chặng F (node 23–26)", "1020 840 1000 460"],
];
const sheet = ([title, vb]) => `<section><h1>${esc(title)}</h1><svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet"><defs><marker id="m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#7b8794"/></marker></defs><rect x="-2000" y="-2000" width="6000" height="6000" fill="#fff"/>${svg()}</svg><footer>Học Viện Đào Tạo Công Nghệ MCI Việt Nam · Khóa n8n Mastery · Buổi 3</footer></section>`;
const html = (pages) => `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Sơ đồ 03_DonHang</title><style>
@page { size: A4 landscape; margin: 7mm; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: "Segoe UI", Arial, sans-serif; }
section { height: 194mm; display: flex; flex-direction: column; break-after: page; overflow: hidden; }
section:last-child { break-after: auto; }
h1 { margin: 0 0 2mm; font-size: 13pt; color: #0f3d5e; }
svg { flex: 1; min-height: 0; width: 100%; font-family: "Segoe UI", Arial, sans-serif; }
footer { font-size: 8pt; color: #5b6b7a; }
</style></head><body>${pages.map(sheet).join("")}</body></html>`;

function main() {
  const dir = __dirname;
  fs.writeFileSync(path.join(dir, "03_DonHang_Mau.json"), JSON.stringify(workflow, null, 2), "utf8");
  const htmlPath = path.join(dir, "So_do_03DonHang.html");
  fs.writeFileSync(htmlPath, html(PAGES), "utf8");
  const browser = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
  // Edge headless có lúc trả về trước khi ghi xong file, nên phải chờ file mới xuất hiện.
  const print = (out, args, url) => {
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), "sodo-b3-"));
    fs.rmSync(out, { force: true });
    execFileSync(browser, ["--headless=new", "--disable-gpu", `--user-data-dir=${profile}`, ...args, url], { stdio: "ignore" });
    const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
    let size = -1;
    for (let i = 0; i < 120; i++) {
      const now = fs.existsSync(out) ? fs.statSync(out).size : 0;
      if (now > 0 && now === size) break;
      size = now; sleep(500);
    }
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
    if (!fs.existsSync(out)) console.warn("⚠ Không tạo được " + out);
  };
  const pdf = path.join(dir, "So_do_03DonHang.pdf");
  print(pdf, ["--no-pdf-header-footer", `--print-to-pdf=${pdf}`], pathToFileURL(htmlPath).href);
  const tmp = path.join(os.tmpdir(), "sodo-b3-tong.html");
  fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><body style="margin:0;font-family:Segoe UI,Arial"><svg width="2096" height="2016" viewBox="-130 -640 2620 2520"><defs><marker id="m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#7b8794"/></marker></defs>${svg()}</svg>`, "utf8");
  const png = path.join(dir, "So_do_03DonHang.png");
  print(png, ["--hide-scrollbars", "--window-size=2096,2016", `--screenshot=${png}`], pathToFileURL(tmp).href);
  console.log(`Đã tạo 03_DonHang_Mau.json (${nodes.length} node + ${stickies.length} sticky), So_do_03DonHang.pdf/.png/.html`);
}
if (require.main === module) main();
module.exports = { workflow };
