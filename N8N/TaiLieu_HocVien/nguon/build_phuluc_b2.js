// Tạo PDF các phụ lục dành cho học viên của Buổi 2.
// Nguồn: TaiLieu_GiangVien/n8n_B2_KichBan_DayDu.md, các đoạn nằm giữa
//   <!-- PDF: TenFile | Tiêu đề | Phụ đề [| chieu] -->   ...   <!-- /PDF -->
//   Thêm "| chieu" để in khổ ngang, chữ to, mỗi mục ### một trang (bảng chiếu cạnh slide).
// Kết quả: HTML ở nguon/buoi2/, PDF ở TaiLieu_HocVien/Buoi2/.
// Chạy: node N8N/TaiLieu_HocVien/nguon/build_phuluc_b2.js   (cần Microsoft Edge hoặc Chrome)
// Tài liệu khác (ví dụ file thử Zalo của giảng viên):
//   node build_phuluc_b2.js <file.md> <thư mục PDF> <thư mục HTML> "<nhãn Buổi>"

const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");

const ROOT = path.resolve(__dirname, "..", "..");
const [argSrc, argPdf, argHtml, argBuoi] = process.argv.slice(2);
const SRC = argSrc ? path.resolve(argSrc) : path.join(ROOT, "TaiLieu_GiangVien", "n8n_B2_KichBan_DayDu.md");
const HTML_DIR = argHtml ? path.resolve(argHtml) : path.join(__dirname, "buoi2");
const PDF_DIR = argPdf ? path.resolve(argPdf) : path.join(ROOT, "TaiLieu_HocVien", "Buoi2");
const BUOI = argBuoi || "2 · Đồng bộ dữ liệu";
const UPDATED = process.env.PDF_UPDATED || "30/11/2026";

const BROWSERS = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function inline(text) {
  const codes = [];
  let s = text.replace(/\\\|/g, "|");
  s = s.replace(/`([^`]+)`/g, (_, c) => {
    codes.push(c);
    return `\u0000${codes.length - 1}\u0000`;
  });
  s = esc(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, "$1<i>$2</i>");
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
  return s;
}

function splitRow(line) {
  const cells = [];
  let cur = "";
  const body = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  for (let i = 0; i < body.length; i++) {
    if (body[i] === "\\" && body[i + 1] === "|") { cur += "\\|"; i++; continue; }
    if (body[i] === "|") { cells.push(cur.trim()); cur = ""; continue; }
    cur += body[i];
  }
  cells.push(cur.trim());
  return cells;
}

function mdToHtml(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || /^---+$/.test(line.trim())) { i++; continue; }

    if (line.startsWith("```")) {
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i++;
      const isDiagram = buf.some((l) => /[─│┌└►▼┬]/.test(l));
      out.push(`<pre class="${isDiagram ? "diagram" : ""}">${esc(buf.join("\n"))}</pre>`);
      continue;
    }

    if (line.trim().startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++]);
      const head = splitRow(rows[0]);
      const body = rows.slice(2).map(splitRow);
      const cls = body.length <= 8 ? ' class="keep"' : "";
      let h = `<table${cls}><thead><tr>` + head.map((c) => `<th>${inline(c)}</th>`).join("") + "</tr></thead><tbody>";
      for (const r of body) h += "<tr>" + r.map((c) => `<td>${inline(c)}</td>`).join("") + "</tr>";
      out.push(h + "</tbody></table>");
      continue;
    }

    const hm = line.match(/^(#{2,4})\s+(.*)$/);
    if (hm) {
      const level = hm[1].length <= 3 ? 2 : 3;
      out.push(`<h${level}>${inline(hm[2])}</h${level}>`);
      i++;
      continue;
    }

    if (line.startsWith(">")) {
      const paras = [[]];
      while (i < lines.length && lines[i].startsWith(">")) {
        const t = lines[i].replace(/^>\s?/, "");
        if (!t.trim()) paras.push([]);
        else paras[paras.length - 1].push(t);
        i++;
      }
      const inner = paras.filter((p) => p.length).map((p) => `<p>${inline(p.join(" "))}</p>`).join("");
      out.push(`<div class="box">${inner}</div>`);
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const start = parseInt(line, 10);
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) items.push(lines[i++].replace(/^\d+\.\s/, ""));
      const attr = start > 1 ? ` start="${start}"` : "";
      out.push(`<ol${attr}>` + items.map((t) => `<li>${inline(t)}</li>`).join("") + "</ol>");
      continue;
    }

    if (/^[-*]\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i])) items.push(lines[i++].replace(/^[-*]\s/, ""));
      out.push("<ul>" + items.map((t) => `<li>${inline(t)}</li>`).join("") + "</ul>");
      continue;
    }

    // Ảnh: ![chú thích](đường dẫn tương đối so với file .md)
    const im = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (im) {
      const src = pathToFileURL(path.resolve(path.dirname(SRC), im[2])).href;
      const cap = im[1] ? `<figcaption>${inline(im[1])}</figcaption>` : "";
      out.push(`<figure><img src="${src}" alt="">${cap}</figure>`);
      i++;
      continue;
    }

    const buf = [];
    while (
      i < lines.length && lines[i].trim() &&
      !/^(```|\||#{2,4}\s|>|\d+\.\s|[-*]\s|---+$|!\[)/.test(lines[i].trim())
    ) buf.push(lines[i++].trim());
    const text = buf.join(" ");
    if (/^\*\*[^*]+\*\*$/.test(text)) out.push(`<h3 class="step">${inline(text.slice(2, -2))}</h3>`);
    else out.push(`<p>${inline(text)}</p>`);
  }
  return out.join("\n");
}

const CSS = `
  @page {
    size: A4; margin: 12mm 15mm 16mm 15mm;
    @bottom-left  { content: "Học Viện Đào Tạo Công Nghệ MCI Việt Nam · Khóa n8n Mastery · Buổi ${BUOI.split(" · ")[0]}"; font: 8.5pt "Segoe UI", Arial, sans-serif; color: #5b6b7a; }
    @bottom-right { content: "Trang " counter(page) " / " counter(pages); font: 8.5pt "Segoe UI", Arial, sans-serif; color: #5b6b7a; }
  }
  :root { --ink:#1b2733; --muted:#5b6b7a; --brand:#0f3d5e; --accent:#e8590c; --line:#d9e1e8; --soft:#f3f6f9; --info:#1c5d99; }
  * { box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: "Segoe UI", Arial, sans-serif; font-size: 10pt; line-height: 1.45; color: var(--ink); margin: 0; }
  .head { background: var(--brand); color: #fff; padding: 16px 22px 14px; border-radius: 8px; border-bottom: 4px solid var(--accent); }
  .head .org { font-size: 9pt; letter-spacing: .04em; text-transform: uppercase; opacity: .85; }
  .head h1 { margin: 6px 0 4px; font-size: 19pt; line-height: 1.2; }
  .head .sub { font-size: 10.5pt; opacity: .92; }
  .meta { display: flex; margin: 10px 0 12px; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
  .meta div { flex: 1; padding: 7px 12px; border-right: 1px solid var(--line); font-size: 9.5pt; }
  .meta div:last-child { border-right: 0; }
  .meta b { display: block; color: var(--muted); font-weight: 600; font-size: 8pt; text-transform: uppercase; letter-spacing: .03em; }
  h2 { font-size: 13.5pt; color: var(--brand); margin: 16px 0 6px; padding-bottom: 4px; border-bottom: 2px solid var(--line); break-after: avoid; }
  h3 { font-size: 11pt; color: var(--brand); margin: 12px 0 4px; break-after: avoid; }
  h3.step { background: var(--soft); border-left: 4px solid var(--accent); padding: 5px 10px; border-radius: 0 6px 6px 0; }
  p { margin: 5px 0; }
  ul, ol { margin: 5px 0 5px 20px; padding: 0; }
  li { margin: 2px 0; }
  pre { background: #0f172a; color: #e6edf3; font-family: Consolas, "Courier New", monospace; font-size: 9pt; line-height: 1.45; padding: 8px 12px; border-radius: 6px; margin: 6px 0; white-space: pre-wrap; break-inside: avoid; }
  pre.diagram { background: var(--soft); color: var(--ink); border: 1px solid var(--line); font-size: 8.2pt; white-space: pre; overflow: hidden; }
  figure { margin: 8px 0 10px; break-inside: avoid; text-align: center; }
  figure img { max-width: 100%; max-height: 235mm; border-radius: 6px; border: 1px solid var(--line); }
  figcaption { font-size: 8.5pt; color: #64748b; margin-top: 3px; font-style: italic; }
  code { font-family: Consolas, "Courier New", monospace; background: #eaeff4; padding: 0 4px; border-radius: 3px; font-size: 9.3pt; }
  th code { background: rgba(255,255,255,.15); color: #fff; }
  .box { border-left: 4px solid var(--accent); background: #fff4ec; padding: 6px 12px; margin: 8px 0; border-radius: 0 6px 6px 0; break-inside: avoid; }
  .box p { margin: 3px 0; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 9.4pt; }
  table.keep { break-inside: avoid; }
  thead { display: table-header-group; }
  th { background: var(--brand); color: #fff; text-align: left; padding: 5px 8px; font-weight: 600; }
  td { border: 1px solid var(--line); padding: 5px 8px; vertical-align: top; }
  tr { break-inside: avoid; }
  tbody tr:nth-child(even) td { background: #f8fafc; }
`;

// Chế độ "chieu": khổ ngang, chữ to, mỗi mục ### một trang, để chiếu cạnh slide.
const CSS_CHIEU = `
  @page { size: A4 landscape; margin: 10mm 14mm 14mm 14mm; }
  body { font-size: 14pt; line-height: 1.4; }
  .head { padding: 10px 18px; }
  .head h1 { font-size: 18pt; margin: 2px 0; }
  .meta { display: none; }
  h2 { font-size: 21pt; margin: 0 0 10px; }
  h2 ~ h2 { break-before: page; }
  .head + .meta + h2 { margin-top: 12px; }
  table { font-size: 13.5pt; }
  th, td { padding: 7px 12px; }
  code { font-size: 12.5pt; }
  pre { font-size: 15pt; }
  pre.diagram { font-size: 16pt; }
  .box { font-size: 13.5pt; padding: 8px 14px; }
`;

function page(title, sub, body, mode = "") {
  return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} - Học Viện Đào Tạo Công Nghệ MCI Việt Nam</title>
<style>${CSS}${mode === "chieu" ? CSS_CHIEU : ""}</style></head>
<body>
<div class="head"><div class="org">Học Viện Đào Tạo Công Nghệ MCI Việt Nam</div><h1>${esc(title)}</h1><div class="sub">${esc(sub)}</div></div>
<div class="meta"><div><b>Khóa học</b>n8n Mastery</div><div><b>Buổi</b>${esc(BUOI)}</div><div><b>Giảng viên</b>Văn Đức Ngọ</div><div><b>Phiên bản n8n</b>${esc(process.env.PDF_N8N || "2.48.7")}</div><div><b>Cập nhật</b>${UPDATED}</div></div>
${body}
</body></html>`;
}

function main() {
  const md = fs.readFileSync(SRC, "utf8");
  const re = /^<!-- PDF: (.+?) -->\s*$([\s\S]*?)^<!-- \/PDF -->\s*$/gm;
  const browser = BROWSERS.find((p) => fs.existsSync(p));
  if (!browser) throw new Error("Không tìm thấy Microsoft Edge hoặc Chrome.");
  fs.mkdirSync(HTML_DIR, { recursive: true });
  fs.mkdirSync(PDF_DIR, { recursive: true });
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "phuluc-b2-"));

  let m, count = 0, failed = 0;
  while ((m = re.exec(md))) {
    const [name, title, sub = "", mode = ""] = m[1].split("|").map((s) => s.trim());
    const htmlPath = path.join(HTML_DIR, `${name}.html`);
    const pdfPath = path.join(PDF_DIR, `${name}.pdf`);
    fs.writeFileSync(htmlPath, page(title, sub, mdToHtml(m[2]), mode), "utf8");
    const before = Date.now();
    execFileSync(browser, [
      "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
      `--user-data-dir=${profile}`, `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ], { stdio: "ignore" });
    // Edge headless có lúc trả về trước khi ghi xong file: chờ tối đa 30 giây
    for (let t = 0; t < 60; t++) {
      if (fs.existsSync(pdfPath) && fs.statSync(pdfPath).mtimeMs >= before - 2000) break;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500);
    }
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1000);
    const st = fs.existsSync(pdfPath) ? fs.statSync(pdfPath) : null;
    if (!st || st.mtimeMs < before - 2000) {
      console.warn(`⚠ ${name}.pdf KHÔNG được ghi lại (file đang mở trong trình đọc PDF?). Đóng file rồi chạy lại.`);
      failed++;
      continue;
    }
    console.log(`${name}.pdf  (${Math.round(st.size / 1024)} KB)`);
    count++;
  }
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* trình duyệt còn giữ file tạm */ }
  console.log(`Đã tạo ${count} file PDF trong ${PDF_DIR}` + (failed ? ` · ${failed} file lỗi` : ""));
}

main();
