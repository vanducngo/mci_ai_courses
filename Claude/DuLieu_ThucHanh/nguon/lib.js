// Ghi file .docx, .xlsx, .zip, .pdf mà không cần cài thư viện ngoài.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { execFileSync } = require('child_process');

const CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (b) => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };

function zip(entries) {
  const parts = [], central = [];
  let offset = 0;
  for (const [name, content] of entries) {
    const data = Buffer.isBuffer(content) ? content : Buffer.from(content, 'utf8');
    const comp = zlib.deflateRawSync(data);
    const nm = Buffer.from(name, 'utf8');
    const crc = crc32(data);
    const head = (sig, isCentral) => {
      const h = Buffer.alloc(isCentral ? 46 : 30);
      let p = 0;
      const w16 = (v) => { h.writeUInt16LE(v, p); p += 2; };
      const w32 = (v) => { h.writeUInt32LE(v, p); p += 4; };
      w32(sig); if (isCentral) w16(20);
      w16(20); w16(0x0800); w16(8); w16(0); w16(0x5d81);
      w32(crc); w32(comp.length); w32(data.length); w16(nm.length); w16(0);
      if (isCentral) { w16(0); w16(0); w16(0); w32(0); w32(offset); }
      return h;
    };
    central.push(head(0x02014b50, true), nm);
    const local = head(0x04034b50, false);
    parts.push(local, nm, comp);
    offset += local.length + nm.length + comp.length;
  }
  const cd = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cd, end]);
}

function save(file, buf) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buf);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const rels = (list) => `${XML}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${list.map(([type, target], i) => `<Relationship Id="rId${i + 1}" Type="${REL}/${type}" Target="${target}"/>`).join('')}</Relationships>`;

// ---------- Markdown rút gọn: #, ##, -, bảng |, **đậm** ----------
function parseMd(md) {
  const out = [];
  const lines = md.trim().split('\n').map((l) => l.trim());
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l) continue;
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        if (!/^\|[\s:|-]+\|$/.test(lines[i])) rows.push(lines[i].slice(1, -1).split('|').map((c) => c.trim()));
        i++;
      }
      i--;
      out.push({ t: 'table', rows });
    } else if (l.startsWith('## ')) out.push({ t: 'h2', s: l.slice(3) });
    else if (l.startsWith('# ')) out.push({ t: 'h1', s: l.slice(2) });
    else if (l.startsWith('- ')) out.push({ t: 'li', s: l.slice(2) });
    else out.push({ t: 'p', s: l });
  }
  return out;
}

function docx(file, md) {
  const run = (text, extra = '') => text.split('**').map((seg, i) => seg
    ? `<w:r><w:rPr>${i % 2 ? '<w:b/>' : ''}${extra}</w:rPr><w:t xml:space="preserve">${esc(seg)}</w:t></w:r>` : '').join('');
  const para = (text, { style, indent, extra } = {}) =>
    `<w:p><w:pPr>${style ? `<w:pStyle w:val="${style}"/>` : ''}${indent ? '<w:ind w:left="567" w:hanging="283"/>' : ''}</w:pPr>${run(text, extra)}</w:p>`;
  const body = parseMd(md).map((b) => {
    if (b.t === 'h1') return para(b.s, { style: 'Heading1' });
    if (b.t === 'h2') return para(b.s, { style: 'Heading2' });
    if (b.t === 'li') return para('•  ' + b.s, { indent: true });
    if (b.t === 'p') return para(b.s);
    const n = b.rows[0].length;
    const w = Math.floor(9360 / n);
    const border = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map((s) => `<w:${s} w:val="single" w:sz="4" w:space="0" w:color="808080"/>`).join('');
    return `<w:tbl><w:tblPr><w:tblW w:w="9360" w:type="dxa"/><w:tblBorders>${border}</w:tblBorders></w:tblPr><w:tblGrid>${`<w:gridCol w:w="${w}"/>`.repeat(n)}</w:tblGrid>${b.rows.map((r, ri) =>
      `<w:tr>${r.map((c) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${ri === 0 ? '<w:shd w:val="clear" w:color="auto" w:fill="D9E2F3"/>' : ''}</w:tcPr>${para(c, { extra: ri === 0 ? '<w:b/>' : '' })}</w:tc>`).join('')}</w:tr>`).join('')}</w:tbl><w:p/>`;
  }).join('');
  const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const style = (id, name, size, color) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="100"/></w:pPr><w:rPr><w:b/><w:color w:val="${color}"/><w:sz w:val="${size}"/></w:rPr></w:style>`;
  save(file, zip([
    ['[Content_Types].xml', `${XML}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`],
    ['_rels/.rels', rels([['officeDocument', 'word/document.xml']])],
    ['word/_rels/document.xml.rels', rels([['styles', 'styles.xml']])],
    ['word/styles.xml', `${XML}<w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="100"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>${style('Heading1', 'heading 1', 30, '1F3864')}${style('Heading2', 'heading 2', 25, '2E5597')}</w:styles>`],
    ['word/document.xml', `${XML}<w:document ${W}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`],
  ]));
}

// ---------- XLSX: sheets = [{name, rows, widths}] ; ô Date -> định dạng ngày ----------
const colName = (i) => (i >= 26 ? colName(Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + (i % 26));
function xlsx(file, sheets) {
  const sheetXml = ({ rows, widths }) => `${XML}<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${widths ? `<cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols>` : ''}<sheetData>${rows.map((r, ri) => `<row r="${ri + 1}">${r.map((v, ci) => {
    const ref = colName(ci) + (ri + 1);
    if (v === null || v === undefined || v === '') return '';
    if (v instanceof Date) return `<c r="${ref}" s="2"><v>${v.getTime() / 86400000 + 25569}</v></c>`;
    if (typeof v === 'number') return `<c r="${ref}"${Number.isInteger(v) && Math.abs(v) >= 1000 ? ' s="3"' : ''}><v>${v}</v></c>`;
    return `<c r="${ref}" t="inlineStr"${ri === 0 ? ' s="1"' : ''}><is><t xml:space="preserve">${esc(v)}</t></is></c>`;
  }).join('')}</row>`).join('')}</sheetData></worksheet>`;
  const NS = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"';
  save(file, zip([
    ['[Content_Types].xml', `${XML}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels', rels([['officeDocument', 'xl/workbook.xml']])],
    ['xl/workbook.xml', `${XML}<workbook ${NS} xmlns:r="${REL}"><sheets>${sheets.map((s, i) => `<sheet name="${esc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', rels([...sheets.map((_, i) => ['worksheet', `worksheets/sheet${i + 1}.xml`]), ['styles', 'styles.xml']])],
    ['xl/styles.xml', `${XML}<styleSheet ${NS}><numFmts count="1"><numFmt numFmtId="164" formatCode="yyyy\\-mm\\-dd"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="4"><xf xfId="0"/><xf xfId="0" fontId="1" applyFont="1"/><xf xfId="0" numFmtId="164" applyNumberFormat="1"/><xf xfId="0" numFmtId="3" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
    ...sheets.map((s, i) => [`xl/worksheets/sheet${i + 1}.xml`, sheetXml(s)]),
  ]));
}

function mdToHtml(md) {
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  return parseMd(md).map((b) => {
    if (b.t === 'table') return `<table>${b.rows.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${inline(c)}</td>` : `<th>${inline(c)}</th>`)).join('')}</tr>`).join('')}</table>`;
    if (b.t === 'li') return `<p class="li">• ${inline(b.s)}</p>`;
    return `<${b.t}>${inline(b.s)}</${b.t}>`;
  }).join('\n');
}

// pages: mảng markdown, mỗi phần tử bắt đầu một trang mới
function pdf(file, pages, tmpDir, footer) {
  const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><style>
@page{size:A4;margin:18mm 16mm}body{font:11pt/1.45 Calibri,Arial,sans-serif;margin:0}
section{break-after:page}section:last-child{break-after:auto}h1{font-size:16pt;color:#1F3864}h2{font-size:13pt;color:#2E5597}
p{margin:0 0 7pt}.li{margin-left:14pt}table{border-collapse:collapse;width:100%;margin:6pt 0 10pt}td,th{border:1px solid #888;padding:3pt 6pt;text-align:left}th{background:#D9E2F3}
footer{font-size:8pt;color:#777;margin-top:14pt}</style><body>${pages.map((p, i) => `<section>${mdToHtml(p)}<footer>${esc(footer)} · Mục ${i + 1}/${pages.length}</footer></section>`).join('')}</body></html>`;
  const htmlFile = path.join(tmpDir, path.basename(file).replace(/\.pdf$/, '.html'));
  save(htmlFile, Buffer.from(html, 'utf8'));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
  execFileSync(edge, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${path.resolve(file)}`, 'file:///' + path.resolve(htmlFile).replace(/\\/g, '/')], { stdio: 'ignore' });
}

// Bộ sinh số giả ngẫu nhiên có seed: chạy lại luôn ra cùng dữ liệu
function rng(seed) {
  let a = seed;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

module.exports = { zip, save, docx, xlsx, pdf, rng };
