// Buổi 3: tệp doanh thu 2.400 dòng có lỗi cài sẵn + từ điển KPI + bảng số neo cho giảng viên
const path = require('path');
const { docx, xlsx, rng, save } = require('./lib');
const ROOT = path.resolve(__dirname, '..');
const out = (...p) => path.join(ROOT, ...p);
const R = rng(30);
const int = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = (list) => { let x = R() * list.reduce((s, [, w]) => s + w, 0); for (const [v, w] of list) { if ((x -= w) <= 0) return v; } return list[0][0]; };

const PRODUCTS = [['Bình giữ nhiệt', 250000, 0.58], ['Hộp cơm điện', 420000, 0.62], ['Đèn bàn LED', 310000, 0.55], ['Máy xay mini', 560000, 0.64], ['Bộ hộp bảo quản', 180000, 0.52]];
const DAYS = [31, 28, 31, 30, 31, 30];
const PER_MONTH = [372, 350, 395, 398, 442, 420]; // tổng 2377 dòng gốc, cộng 23 dòng trùng = 2400
const rows = [];
let id = 1;
for (let m = 0; m < 6; m++) for (let i = 0; i < PER_MONTH[m]; i++) {
  const june = m === 5;
  const region = pick([['Bắc', 40], ['Trung', 20], ['Nam', june ? 30 : 40]]);
  const channel = pick([['Website', 35], ['Sàn TMĐT', 45], ['Cửa hàng', 20]]);
  const p = PRODUCTS[pick([[0, 25], [1, 20], [2, 22], [3, 15], [4, 18]])];
  const qty = pick([[1, 55], [2, 28], [3, 12], [5, 5]]);
  const gross = qty * p[1];
  const promo = june && region === 'Nam' && channel === 'Sàn TMĐT';
  const discount = Math.round(gross * (promo ? int(18, 25) : int(0, 8)) / 100 / 1000) * 1000;
  const status = pick([['Hoàn tất', 91], ['Đã hủy', 5], ['Hoàn trả', june && p[0] === 'Máy xay mini' ? 30 : 4]]);
  const ret = status === 'Hoàn trả' ? gross - discount : 0;
  const cogs = status === 'Đã hủy' ? 0 : Math.round(gross * p[2] / 1000) * 1000;
  rows.push({ id: 'DH' + String(id++).padStart(5, '0'), m: m + 1, date: new Date(Date.UTC(2026, m, 1 + Math.floor(i * DAYS[m] / PER_MONTH[m]))), region, channel, product: p[0], qty, gross, discount, ret, cogs, status });
}

// Lỗi và tình huống cài sẵn, mỗi dòng chỉ nhận tối đa một loại
const used = new Set();
const take = (n, ok = () => true) => { const res = []; while (res.length < n) { const i = int(0, rows.length - 1); if (!used.has(i) && ok(rows[i])) { used.add(i); res.push(i); } } return res.sort((a, b) => a - b); };
// 3 đơn doanh nghiệp lớn: bất thường nhưng đúng
const big = take(3, (r) => r.status === 'Hoàn tất' && r.m === 5);
for (const i of big) { const r = rows[i]; r.qty = int(120, 200); const unit = PRODUCTS.find((p) => p[0] === r.product); r.gross = r.qty * unit[1]; r.discount = Math.round(r.gross * 0.07 / 1000) * 1000; r.cogs = Math.round(r.gross * unit[2] / 1000) * 1000; r.channel = 'Website'; r.big = true; }
const neg = take(11, (r) => r.status === 'Hoàn tất');
for (const i of neg) { rows[i].gross = -rows[i].gross; rows[i].discount = 0; rows[i].neg = true; }
const miss = take(17);
for (const i of miss) { rows[i].regionTrue = rows[i].region; rows[i].region = ''; }
const textDate = take(32);
textDate.forEach((i, k) => { const d = rows[i].date, dd = String(d.getUTCDate()).padStart(2, '0'), mm = String(d.getUTCMonth() + 1).padStart(2, '0'); rows[i].dateText = k % 2 ? `${dd}/${mm}/2026` : `2026.${mm}.${dd}`; });
const VAR_R = { 'Bắc': ['bắc', 'Miền Bắc', 'BẮC '], Trung: ['trung', 'Miền Trung'], Nam: ['nam', 'Miền Nam', 'NAM '] };
const varR = take(48);
varR.forEach((i, k) => { const v = VAR_R[rows[i].region]; rows[i].regionRaw = v[k % v.length]; });
const VAR_C = { Website: ['website', 'Web'], 'Sàn TMĐT': ['Sàn TMDT', 'san tmdt'], 'Cửa hàng': ['cửa hàng ', 'CỬA HÀNG'] };
const varC = take(27);
varC.forEach((i, k) => { rows[i].channelRaw = VAR_C[rows[i].channel][k % 2]; });
// 23 dòng trùng hoàn toàn, chèn ở vị trí ngẫu nhiên
const dupSrc = take(23, (r) => !r.neg && !r.big);
const raw = [...rows];
for (const i of [...dupSrc].reverse()) raw.splice(Math.min(raw.length, i + int(1, 40)), 0, { ...rows[i] });

const HEAD = ['Ma_Don', 'Ngay_Dat', 'Mien', 'Kenh', 'San_Pham', 'So_Luong', 'Doanh_Thu_Gop', 'Giam_Gia', 'Hoan_Tra', 'Gia_Von', 'Trang_Thai'];
xlsx(out('B3/HocVien/Doanh_thu_2026_T1_T6.xlsx'), [{ name: 'Raw_Data', widths: [11, 13, 13, 13, 19, 10, 16, 12, 12, 13, 12], rows: [HEAD, ...raw.map((r) => [r.id, r.dateText || r.date, r.regionRaw || r.region, r.channelRaw || r.channel, r.product, r.qty, r.gross, r.discount, r.ret, r.cogs, r.status])] }]);

docx(out('B3/HocVien/Tu_dien_chi_so_KPI.docx'), `
# Từ điển chỉ số và quy tắc dữ liệu
Công ty Sao Mai (giả lập) · Phiên bản 1.0 · Áp dụng cho Doanh_thu_2026_T1_T6.xlsx
## Ý nghĩa một dòng
Mỗi dòng là một đơn hàng, mỗi đơn chỉ có một sản phẩm. Ma_Don là khóa duy nhất.
## Phạm vi tính KPI
- Tính các đơn có Trang_Thai là "Hoàn tất" hoặc "Hoàn trả".
- Không tính đơn "Đã hủy".
## Năm KPI
| KPI | Công thức |
| 1. Doanh thu thuần | Doanh_Thu_Gop - Giam_Gia - Hoan_Tra |
| 2. Lợi nhuận gộp | Doanh thu thuần - Gia_Von |
| 3. Biên lợi nhuận gộp | Tổng lợi nhuận gộp / Tổng doanh thu thuần. Nếu mẫu số bằng 0 thì ghi "Không tính được" |
| 4. Tỷ lệ hoàn trả theo giá trị | Tổng Hoan_Tra / Tổng (Doanh_Thu_Gop - Giam_Gia) |
| 5. Số đơn trong phạm vi | Số Ma_Don duy nhất trong phạm vi tính KPI |
Quy ước đơn giản hóa cho lớp học: đơn hoàn trả vẫn ghi nhận giá vốn.
## Danh mục chuẩn
- Mien: Bắc, Trung, Nam.
- Kenh: Website, Sàn TMĐT, Cửa hàng.
## Quy tắc chất lượng dữ liệu
| Mã | Phát hiện | Xử lý | Mức phê duyệt |
| Q1 | Dòng trùng hoàn toàn | Giữ một dòng, ghi nhật ký | Tự động sau khi duyệt kế hoạch |
| Q2 | Ngày dạng chữ (dd/mm/yyyy hoặc yyyy.mm.dd) | Chuyển về kiểu ngày | Tự động |
| Q3 | Tên miền, kênh viết khác danh mục chuẩn | Ánh xạ về danh mục chuẩn | Tự động |
| Q4 | Thiếu Mien | Giữ trong tổng, ghi "Chưa xác định", gắn cờ. Không tự suy miền | Cần người phụ trách xác nhận |
| Q5 | Doanh_Thu_Gop âm | Đưa vào Quarantine, không tính KPI đến khi xác nhận | Cần người phụ trách xác nhận |
| Q6 | Đơn giá trị rất lớn | Gắn cờ, vẫn tính KPI, không xóa | Cần xác minh |

DỮ LIỆU GIẢ LẬP phục vụ đào tạo.`);

// ----- Bảng số neo -----
const clean = rows.filter((r) => !r.neg);
const scope = clean.filter((r) => r.status !== 'Đã hủy');
const agg = (list) => {
  const s = (f) => list.reduce((t, r) => t + f(r), 0);
  const net = s((r) => r.gross - r.discount - r.ret), gp = net - s((r) => r.cogs), base = s((r) => r.gross - r.discount);
  return { n: list.length, net, gp, margin: net ? gp / net : null, retRate: base ? s((r) => r.ret) / base : null };
};
const f = (n) => Math.round(n).toLocaleString('vi-VN');
const pc = (n) => (n === null ? 'Không tính được' : (n * 100).toFixed(2).replace('.', ',') + '%');
const line = (label, list) => { const a = agg(list); return `| ${label} | ${f(a.n)} | ${f(a.net)} | ${f(a.gp)} | ${pc(a.margin)} | ${pc(a.retRate)} |`; };
const TH = '| Phân khúc | Số đơn | Doanh thu thuần | Lợi nhuận gộp | Biên gộp | Tỷ lệ hoàn |\n|---|---:|---:|---:|---:|---:|';
const by = (key, values, m) => values.map((v) => line(v || 'Chưa xác định', scope.filter((r) => r[key] === v && (!m || r.m === m)))).join('\n');
const delta = (key, values) => values.map((v) => { const a = agg(scope.filter((r) => r[key] === v && r.m === 5)).net, b = agg(scope.filter((r) => r[key] === v && r.m === 6)).net; return `| ${v || 'Chưa xác định'} | ${f(a)} | ${f(b)} | ${f(b - a)} |`; }).join('\n');
const regions = ['Bắc', 'Trung', 'Nam', ''], channels = ['Website', 'Sàn TMĐT', 'Cửa hàng'], prods = PRODUCTS.map((p) => p[0]);
const sum = (list, k) => list.reduce((t, r) => t + r[k], 0);
const ids = (idx) => idx.map((i) => rows[i].id).join(', ');
const noBig5 = scope.filter((r) => r.m === 5 && !r.big), jun = scope.filter((r) => r.m === 6);

save(out('_GiangVien/B3_so_neo.md'), Buffer.from(`# B3: bảng số neo (CHỈ GIẢNG VIÊN)

Sinh bởi \`nguon/tao_B3.js\`. Số tính theo đúng quy tắc Q1–Q6 trong từ điển KPI. Nếu lớp chọn quy tắc khác thì số sẽ khác.

## Lỗi và tình huống cài sẵn

| Loại | Số lượng | Mã đơn |
|---|---:|---|
| Tổng dòng trong tệp gốc | ${raw.length} | |
| Dòng trùng thừa (Q1) | ${dupSrc.length} | ${ids(dupSrc)} |
| Thiếu miền (Q4) | ${miss.length} | ${ids(miss)} |
| Doanh thu âm (Q5) | ${neg.length} | ${ids(neg)} |
| Ngày dạng chữ (Q2) | ${textDate.length} | ${ids(textDate)} |
| Miền viết lệch (Q3) | ${varR.length} | |
| Kênh viết lệch (Q3) | ${varC.length} | |
| Đơn doanh nghiệp lớn, đúng nhưng bất thường (Q6) | ${big.length} | ${ids(big)} |

## Đối chiếu số dòng

${raw.length} dòng gốc = ${clean.length} dòng Clean_Data + ${neg.length} dòng Quarantine + ${dupSrc.length} dòng trùng đã loại.

Trong ${clean.length} dòng sạch: ${scope.length} dòng thuộc phạm vi KPI, ${clean.length - scope.length} đơn đã hủy.

## Đối chiếu tổng Doanh_Thu_Gop

| Mục | Giá trị |
|---|---:|
| Tổng cột trong tệp gốc | ${f(sum(raw, 'gross'))} |
| Phần của 23 dòng trùng | ${f(dupSrc.reduce((t, i) => t + rows[i].gross, 0))} |
| Phần của 11 dòng Quarantine (số âm) | ${f(sum(rows.filter((r) => r.neg), 'gross'))} |
| Tổng Clean_Data | ${f(sum(clean, 'gross'))} |

## KPI theo tháng

${TH}
${[1, 2, 3, 4, 5, 6].map((m) => line('Tháng ' + m, scope.filter((r) => r.m === m))).join('\n')}
${line('Cả 6 tháng', scope)}

## Tháng 6 theo miền

${TH}
${by('region', regions, 6)}

## Tháng 6 theo kênh

${TH}
${by('channel', channels, 6)}

## Tháng 6 theo sản phẩm

${TH}
${by('product', prods, 6)}

## Chênh lệch doanh thu thuần tháng 6 so với tháng 5

| Miền | Tháng 5 | Tháng 6 | Chênh lệch |
|---|---:|---:|---:|
${delta('region', regions)}

| Kênh | Tháng 5 | Tháng 6 | Chênh lệch |
|---|---:|---:|---:|
${delta('channel', channels)}

| Sản phẩm | Tháng 5 | Tháng 6 | Chênh lệch |
|---|---:|---:|---:|
${delta('product', prods)}

## Câu chuyện cài trong dữ liệu (đáp án phần nhận định)

1. **Tháng 5 bị đội lên** bởi ${big.length} đơn doanh nghiệp lớn. Không tính các đơn này, doanh thu thuần tháng 5 là ${f(agg(noBig5).net)} (tháng 6: ${f(agg(jun).net)}). Học viên giỏi phải nêu điều này trước khi kết luận "tháng 6 giảm".
2. **Miền Nam, Sàn TMĐT, tháng 6:** giảm giá 18–25% so với 0–8% ở nơi khác. Dữ liệu cho thấy mức giảm giá cao; **không** chứng minh có chương trình khuyến mãi nào, cũng không chứng minh nguyên nhân sụt doanh thu.
3. **Máy xay mini, tháng 6:** tỷ lệ hoàn trả cao bất thường. Nguyên nhân (lỗi lô hàng, vận chuyển...) **không có trong dữ liệu**, chỉ được viết là giả thuyết.
4. **Miền Nam ít đơn hơn trong tháng 6** so với cơ cấu các tháng trước.
`, 'utf8'));
console.log('B3 xong:', raw.length, 'dòng;', clean.length, 'sạch;', neg.length, 'cách ly;', dupSrc.length, 'trùng; tổng gộp gốc', sum(raw, 'gross'));
