// Bo ve cho video Buoi 4 V2. Moi thu la ham cua thoi gian t (giay, tinh trong doan).
// Nguyen ly (moc theo tung chu cua giong, ve canvas, xuat khung) lay tu bo dung video rieng cua GV; khong dung nhan dien kenh.
const cv = document.getElementById('c'), g = cv.getContext('2d');
const C = { nen: '#191b24', cham: '#2a2d3a', node: '#2a2c37', vien: '#5a5f72', chu: '#eceef4', mo: '#9aa1b5', cam: '#ff9f43',
  hong: '#ff6d5a', xanh: '#3fb68b', lam: '#4a8cff', tim: '#a07cff', vang: '#f5c542', do: '#ef5350', giay: '#FFFDF8', ink: '#14223F', tg: '#2aa1da' };
const MONO = 'Consolas, "Cascadia Mono", monospace';
const S = MOC.chu;
const T = cum => { const i = S.indexOf(cum); if (i < 0) throw new Error('Khong thay trong loi: ' + cum); return MOC.bat_dau[i]; };
const DAI = MOC.dai + 0.6;

const kep = x => Math.max(0, Math.min(1, x));
const p = (t, t0, d = 0.45) => kep((t - t0) / d);
const em = x => 1 - Math.pow(1 - x, 3);
const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const bat = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2);
const lac = (t, n, a = 5) => Math.sin(t * 1.9 + n * 1.7) * a;
const mix = (a, b, k) => a + (b - a) * k;
const SK = {};
// gia tri moi nhat co moc <= t: theo(t, [[t0, v], ...])
const theo = (t, ds) => { let v = ds[0][1]; for (const [t0, x] of ds) if (t >= t0) v = x; return v; };
// trong khoang [a, b)
const trong = (t, a, b = 1e9) => t >= a && t < b;

function ve(x, y, s, alpha, fn, rot = 0) { if (alpha <= 0.001 || s <= 0.001) return; g.save(); g.globalAlpha *= kep(alpha); g.translate(x, y); g.rotate(rot); g.scale(s, s); fn(); g.restore(); }
function pop(t, t0, x, y, fn, rot = 0) { const k = p(t, t0, .5); ve(x, y, bat(k), k * 3, fn, rot); }
function truot(t, t0, x, y, dx, dy, fn) { const k = em(p(t, t0, .6)); ve(x + dx * (1 - k), y + dy * (1 - k), 1, p(t, t0, .3), fn); }
function hien(t, t0, fn, d = .4) { const k = p(t, t0, d); if (k > 0) { g.save(); g.globalAlpha *= k; fn(); g.restore(); } }

function txt(s, x, y, co, mau = C.chu, dam = 800, can = 'center', font = 'BVP') { g.font = `${dam} ${co}px ${font}`; g.fillStyle = mau; g.textAlign = can; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function rong(s, co, dam = 800, font = 'BVP') { g.font = `${dam} ${co}px ${font}`; return g.measureText(s).width; }
const ma = (s, x, y, co, mau = '#d7dbe6', can = 'left') => txt(s, x, y, co, mau, 400, can, MONO);
function hop(x, y, w, h, r, fill, stroke, lw = 3, bong = 0) {
  if (bong) { g.fillStyle = '#00000055'; g.beginPath(); g.roundRect(x + bong, y + bong * 1.2, w, h, r); g.fill(); }
  g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
}
function tron(x, y, r, fill, stroke, lw = 3) { g.beginPath(); g.arc(x, y, r, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
function duong(pts, k = 1, mau = C.chu, lw = 4, net = null) {
  if (k <= 0) return; const n = Math.max(1, Math.round((pts.length - 1) * kep(k)));
  g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i <= n && i < pts.length; i++) g.lineTo(...pts[i]);
  g.setLineDash(net || []); g.strokeStyle = mau; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; g.stroke(); g.setLineDash([]);
}
const cong = (a, c, b, n = 30) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [0, 1].map(j => (1 - u) * (1 - u) * a[j] + 2 * u * (1 - u) * c[j] + u * u * b[j]); });
function muiTen(a, b, k = 1, mau = C.chu, lw = 5, cao = 0) {
  const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - cao], q = cong(a, c, b); duong(q, k, mau, lw);
  if (k >= .95) { const [x1, y1] = q[q.length - 3], h = Math.atan2(b[1] - y1, b[0] - x1); duong([[b[0] - 20 * Math.cos(h - .5), b[1] - 20 * Math.sin(h - .5)], b, [b[0] - 20 * Math.cos(h + .5), b[1] - 20 * Math.sin(h + .5)]], 1, mau, lw); }
}
function tich(x, y, ok, t, t0, r = 26) { pop(t, t0, x, y, () => { tron(0, 0, r, ok ? C.xanh : C.do, '#fff', 3); const q = r / 26;
  if (ok) duong([[-11 * q, 1], [-3 * q, 9 * q], [12 * q, -9 * q]], 1, '#fff', 6 * q); else { duong([[-8 * q, -8 * q], [8 * q, 8 * q]], 1, '#fff', 6 * q); duong([[8 * q, -8 * q], [-8 * q, 8 * q]], 1, '#fff', 6 * q); } }); }
// nhan bo tron: tam (0,0)
function chip(s, co = 30, nen = C.cam, mau = C.ink, dam = 800) { const w = rong(s, co, dam) + co * 1.2, h = co * 1.75; hop(-w / 2, -h / 2, w, h, h / 2, nen, null, 0, 4); txt(s, 0, 2, co, mau, dam); return w; }
// the sang: goc tren trai (x, y)
function the(x, y, w, h, tieuDe, mau = C.cam) {
  hop(x, y, w, h, 18, C.giay, null, 0, 8);
  if (tieuDe) { hop(x, y, w, 58, [18, 18, 0, 0], mau, null, 0, 0); txt(tieuDe, x + 26, y + 30, 26, C.ink, 800, 'left'); }
}
// khung ma toi: dong = chuoi hoac [[chu, mau], ...]
function khungMa(x, y, w, dong, co = 24, o = {}) {
  const lh = co * 1.45, h = dong.length * lh + 40; hop(x, y, w, h, 14, '#0f111a', o.vien || '#3a3f52', 2, 8);
  (o.sang || []).forEach(([i, k, mau]) => { if (k > 0) { g.globalAlpha *= 1; g.fillStyle = (mau || C.vang) + '40'; g.fillRect(x + 8, y + 20 + i * lh - 2, (w - 16) * kep(k), lh); } });
  dong.forEach((d, i) => { if (o.toi !== undefined && i >= o.toi) return; let cx = x + 22; const yy = y + 20 + i * lh + lh / 2;
    for (const [s, m] of (typeof d === 'string' ? [[d, '#d7dbe6']] : d)) { ma(s, cx, yy, co, m); cx += rong(s, co, 400, MONO); } });
  return h;
}
function goChu(s, t, t0, d) { return s.slice(0, Math.floor(s.length * p(t, t0, d))); }
function tieuDe(s, t, t0, y = 92, co = 52, mau = C.chu) { hien(t, t0, () => { txt(s, 960, y, co, mau); const w = rong(s, co); duong([[960 - w / 2, y + co * .75], [960 + w / 2, y + co * .75]], em(p(t, t0 + .25, .6)), C.cam, 6); }); }
function bangRon(s, t, t0, mau = C.cam, y = 960) { hien(t, t0, () => { const w = rong(s, 44) + 90; hop(960 - w / 2, y - 48, w, 96, 48, mau, null, 0, 8); txt(s, 960, y + 2, 44, C.ink); }); }
function man(k = 1, a = .78) { g.fillStyle = `rgba(14,15,22,${a * kep(k)})`; g.fillRect(0, 0, 1920, 1080); }

// ---------- nen va chan trang ----------
let NEN_C;
function nen() {
  if (!NEN_C) { NEN_C = document.createElement('canvas'); NEN_C.width = 1920; NEN_C.height = 1080; const c = NEN_C.getContext('2d');
    c.fillStyle = C.nen; c.fillRect(0, 0, 1920, 1080); c.fillStyle = C.cham; for (let x = 16; x < 1920; x += 32) for (let y = 16; y < 1080; y += 32) { c.beginPath(); c.arc(x, y, 1.5, 0, 7); c.fill(); } }
  g.drawImage(NEN_C, 0, 0);
}
function chanTrang() { g.setTransform(1, 0, 0, 1, 0, 0); txt('n8n Mastery · Buổi 4 · tài liệu giảng viên', 1890, 1052, 18, '#ffffff66', 600, 'right'); }

// ---------- workflow tu file JSON ----------
const N = {}; WF.nodes.forEach(n => (N[n.name] = n));
const kieu = n => n.type.split('.').pop();
const PHU = new Set(['lmChatGoogleGemini', 'outputParserStructured', 'memoryBufferWindow', 'toolCode']);
const TRIG = new Set(['manualTrigger', 'webhook', 'chatTrigger', 'telegramTrigger']);
const RONG = { chainLlm: 200, agent: 240 };
const SO_RA = { Phan_Muc_Do: 3, Phan_Tich_AI: 2 };
const TEN_CONG = { Phan_Tich_AI: ['Success', 'Error'], Phan_Muc_Do: ['Can_Nguoi', 'Khan', 'Thuong'] };
function H(ten) { const n = N[ten]; if (!n) throw new Error('Khong co node ' + ten); const k = kieu(n), [x, y] = n.position;
  if (PHU.has(k)) return { x, y, w: 80, h: 80, cx: x + 40, cy: y + 40, k, phu: 1 };
  const w = RONG[k] || 100; return { x, y, w, h: 100, cx: x + w / 2, cy: y + 50, k, trig: TRIG.has(k) }; }
const CANH_NOI = [];   // [tu, den, cong ra, loai]
for (const [tu, o] of Object.entries(WF.connections)) for (const [loai, ds] of Object.entries(o)) ds.forEach((arr, i) => (arr || []).forEach(d => CANH_NOI.push([tu, d.node, i, loai])));
const raPt = (ten, i) => { const h = H(ten), k = SO_RA[ten] || 1; return [h.x + h.w, h.y + h.h * (i + 1) / (k + 1)]; };
const vaoPt = ten => { const h = H(ten); return [h.x, h.y + h.h / 2]; };
const KHE = { ai_languageModel: .22, ai_memory: .5, ai_tool: .8, ai_outputParser: .76 };
function bez(P, u) { const m = 1 - u; return [0, 1].map(j => m * m * m * P[0][j] + 3 * m * m * u * P[1][j] + 3 * m * u * u * P[2][j] + u * u * u * P[3][j]); }
function diemDieuKhien(tu, den, cong, loai) {
  if (loai === 'main') { const a = raPt(tu, cong), b = vaoPt(den), d = Math.max(50, Math.abs(b[0] - a[0]) / 2); return [a, [a[0] + d, a[1]], [b[0] - d, b[1]], b]; }
  const s = H(tu), r = H(den), a = [s.cx, s.y], b = [r.x + r.w * KHE[loai], r.y + r.h]; return [a, [a[0], a[1] - 70], [b[0], b[1] + 70], b];
}
const timCanh = (tu, den) => { const c = CANH_NOI.find(e => e[0] === tu && e[1] === den); if (!c) throw new Error('Khong co day ' + tu + ' > ' + den); return c; };

// khung nhin: {x, y, z}; o(t) ve trong he toa do the gioi
let CAM = { x: 1100, y: 550, z: .45 };
function vung(ds, pad = 60) {   // ds: ten node hoac 'Z1'..'Z5'
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const ten of ds) { let b;
    if (/^Z\d$/.test(ten)) { const s = N['Ghi_Chu_' + ten[1]]; b = [s.position[0], s.position[1], s.parameters.width, s.parameters.height]; }
    else { const h = H(ten); b = [h.x, h.y, h.w, h.h + 40]; }
    x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[0] + b[2]); y1 = Math.max(y1, b[1] + b[3]); }
  return { x0: x0 - pad, y0: y0 - pad, x1: x1 + pad, y1: y1 + pad };
}
// nhin vao ds; lech: dua khung sang trai/phai man hinh (px) de chua cho the
function nhin(ds, o = {}) { const v = vung(ds, o.pad ?? 60), W = o.w || 1760, Hh = o.h || 900;
  const z = Math.min(W / (v.x1 - v.x0), Hh / (v.y1 - v.y0), o.max || 1.7); return { x: (v.x0 + v.x1) / 2 - (o.dx || 0) / z, y: (v.y0 + v.y1) / 2 - (o.dy || 0) / z, z }; }
function camTheo(t, ds, d = 1.3) {  // ds: [[t0, khung], ...]
  let c = ds[0][1];
  for (let i = 1; i < ds.length; i++) { const u = io(p(t, ds[i][0], d)); if (!u) break; const b = ds[i][1];
    const z = Math.exp(mix(Math.log(c.z), Math.log(b.z), u)); c = { x: mix(c.x, b.x, u), y: mix(c.y, b.y, u), z }; }
  return c;
}
const theGioi = () => g.setTransform(CAM.z, 0, 0, CAM.z, 960 - CAM.x * CAM.z, 540 - CAM.y * CAM.z);
const raManHinh = ([x, y]) => [(x - CAM.x) * CAM.z + 960, (y - CAM.y) * CAM.z + 540];
const nodeMH = ten => { const h = H(ten); return raManHinh([h.cx, h.cy]); };

// ---------- bieu tuong node ----------
function icon(k, s = 1) {
  g.save(); g.scale(s, s); g.lineCap = g.lineJoin = 'round';
  const L = (pts, m, lw = 5) => duong(pts, 1, m, lw);
  if (k === 'manualTrigger') { g.fillStyle = C.chu; g.beginPath(); g.moveTo(-12, -20); g.lineTo(14, 4); g.lineTo(2, 6); g.lineTo(9, 20); g.lineTo(3, 22); g.lineTo(-4, 9); g.lineTo(-12, 16); g.closePath(); g.fill(); }
  else if (k === 'webhook') { L([[-14, 12], [0, -14], [14, 12], [-14, 12]], C.hong, 5); [[-14, 12], [0, -14], [14, 12]].forEach(([x, y]) => tron(x, y, 7, C.node, C.hong, 5)); }
  else if (k === 'set') { g.rotate(-.7); hop(-6, -22, 12, 34, 3, null, '#8f9cff', 4); L([[-6, 12], [0, 22], [6, 12]], '#8f9cff', 4); g.rotate(.7); L([[-20, 22], [20, 22]], '#8f9cff', 4); }
  else if (k === 'code') txt('{ }', 0, 0, 30, C.cam, 800, 'center', MONO);
  else if (k === 'chainLlm') { hop(-22, -10, 26, 20, 10, null, C.chu, 4); hop(-4, -10, 26, 20, 10, null, C.chu, 4); }
  else if (k === 'agent') { hop(-18, -12, 36, 28, 8, null, C.chu, 4); tron(-7, 2, 3.5, C.chu); tron(7, 2, 3.5, C.chu); L([[0, -12], [0, -20]], C.chu, 4); tron(0, -22, 4, C.cam); }
  else if (k === 'lmChatGoogleGemini') { g.fillStyle = C.lam; g.beginPath(); g.moveTo(0, -22); g.quadraticCurveTo(2, -2, 22, 0); g.quadraticCurveTo(2, 2, 0, 22); g.quadraticCurveTo(-2, 2, -22, 0); g.quadraticCurveTo(-2, -2, 0, -22); g.fill(); }
  else if (k === 'outputParserStructured') { txt('{ }', 0, 0, 30, C.tim, 800, 'center', MONO); L([[-6, 0], [-1, 6], [8, -6]], C.xanh, 4); }
  else if (k === 'memoryBufferWindow') { for (const y of [10, 0, -10]) { g.beginPath(); g.ellipse(0, y, 18, 7, 0, 0, 7); g.fillStyle = C.node; g.fill(); g.strokeStyle = C.vang; g.lineWidth = 4; g.stroke(); } }
  else if (k === 'toolCode') txt('</>', 0, 0, 24, C.xanh, 800, 'center', MONO);
  else if (k === 'googleSheets') { hop(-15, -20, 30, 40, 4, '#21a366'); for (const y of [-6, 4, 14]) L([[-9, y], [9, y]], '#fff', 2.5); L([[0, -10], [0, 16]], '#fff', 2.5); }
  else if (k === 'switch') { L([[-18, 0], [-4, 0]], C.lam, 5); for (const y of [-14, 0, 14]) L([[-4, 0], [16, y]], C.lam, 5); }
  else if (k === 'telegram' || k === 'telegramTrigger') { tron(0, 0, 20, C.tg); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-11, -1); g.lineTo(11, -9); g.lineTo(6, 10); g.lineTo(0, 4); g.closePath(); g.fill(); }
  else if (k === 'chatTrigger') { hop(-18, -14, 36, 24, 8, null, C.chu, 4); L([[-8, 10], [-12, 18], [0, 10]], C.chu, 4); }
  g.restore();
}

// ---------- ve canvas workflow ----------
// o: { sang: [ten...] (node noi bat; node khac mo), mo: do mo node khac, vong: [ten...] (vien cam nhap nhay), cumMo: [1..5] (cum mo di),
//      dong: [[tu, den, u, mau, nhan]], dayDam: [[tu, den]], nhanCong: true }
function veWF(t, o = {}) {
  theGioi();
  const sang = o.sang ? new Set(o.sang) : null, mo = o.mo ?? .28;
  const aN = ten => (!sang || sang.has(ten) ? 1 : mo);
  // cum (sticky)
  WF.nodes.filter(n => kieu(n) === 'stickyNote').forEach((n, i) => {
    const [x, y] = n.position, { width: w, height: h, content } = n.parameters, mau = { 2: '#3b2a12', 3: '#4c1518', 4: '#123d22', 5: '#1f3b8f' }[n.parameters.color] || '#333';
    g.save(); g.globalAlpha *= (o.cumMo && o.cumMo.includes(i + 1)) ? .25 : (sang ? .7 : .92);
    hop(x, y, w, h, 10, mau, '#ffffff22', 2); const dong = content.split('\n');
    txt(dong[0].replace(/^## /, ''), x + 18, y + 30, 26, '#fff', 800, 'left');
    dong.slice(1).forEach((d, j) => txt(d.replace(/\*\*|`/g, ''), x + 18, y + 64 + j * 24, 15, '#ffffffbb', 600, 'left'));
    g.restore(); });
  // day
  const dam = new Set((o.dayDam || []).map(([a, b]) => a + '>' + b));
  for (const [tu, den, cong, loai] of CANH_NOI) {
    const P = diemDieuKhien(tu, den, cong, loai), pts = Array.from({ length: 33 }, (_, i) => bez(P, i / 32));
    const nb = dam.has(tu + '>' + den), a = Math.min(aN(tu), aN(den));
    g.save(); g.globalAlpha *= nb ? 1 : a;
    duong(pts, 1, nb ? C.cam : (loai === 'main' ? '#7d8397' : '#8b7fc0'), nb ? 5 : 3, loai === 'main' ? null : [9, 7]);
    if (loai === 'main') { const b = P[3]; g.fillStyle = nb ? C.cam : '#7d8397'; g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(b[0] - 10, b[1] - 6); g.lineTo(b[0] - 10, b[1] + 6); g.fill(); }
    g.restore(); }
  // node
  for (const n of WF.nodes) { const k = kieu(n); if (k === 'stickyNote') continue; const h = H(n.name);
    g.save(); g.globalAlpha *= aN(n.name) * (n.disabled ? .55 : 1);
    if (h.phu) { tron(h.cx, h.cy, 38, C.node, C.vien, 3); ve(h.cx, h.cy, 1, 1, () => icon(k, 1)); txt(n.name, h.cx, h.y + h.h + 22, 16, C.chu, 600); }
    else { const r = h.trig ? [42, 12, 12, 42] : 12;
      hop(h.x, h.y, h.w, h.h, r, C.node, n.disabled ? '#888' : C.vien, 3);
      if (n.disabled) { g.setLineDash([8, 6]); hop(h.x, h.y, h.w, h.h, r, null, '#bbb', 3); g.setLineDash([]); }
      if (h.w > 100) { ve(h.x + 34, h.cy, 1, 1, () => icon(k, .9)); txt(n.name, h.x + 62, h.cy, 18, C.chu, 700, 'left'); }
      else { ve(h.cx, h.cy, 1.25, 1, () => icon(k, 1)); txt(n.name, h.cx, h.y + h.h + 22, 17, C.chu, 700); }
      if (h.trig) { g.fillStyle = C.cam; g.beginPath(); g.moveTo(h.x - 14, h.cy - 14); g.lineTo(h.x - 24, h.cy + 2); g.lineTo(h.x - 17, h.cy + 2); g.lineTo(h.x - 21, h.cy + 15); g.lineTo(h.x - 9, h.cy - 3); g.lineTo(h.x - 16, h.cy - 3); g.closePath(); g.fill(); }
      if (n.disabled) txt('đang tắt', h.cx, h.y - 16, 15, '#ccc', 700);
      if (o.nhanCong && TEN_CONG[n.name]) TEN_CONG[n.name].forEach((s, i) => { const [x, y] = raPt(n.name, i); txt(s, x + 8, y - 11, 13, C.mo, 600, 'left'); }); }
    g.restore(); }
  // vien nhap nhay
  for (const ten of o.vong || []) { const h = H(ten), a = .55 + .45 * Math.sin(t * 5);
    g.save(); g.globalAlpha *= a; g.shadowColor = C.cam; g.shadowBlur = 24;
    if (h.phu) tron(h.cx, h.cy, 46, null, C.cam, 5); else hop(h.x - 8, h.y - 8, h.w + 16, h.h + 16, h.trig ? [48, 18, 18, 48] : 18, null, C.cam, 5);
    g.restore(); }
  // item chay tren day
  for (const [tu, den, u, mau, nhan] of o.dong || []) { if (u <= 0 || u >= 1) continue; const [, , cong, loai] = timCanh(tu, den);
    const [x, y] = bez(diemDieuKhien(tu, den, cong, loai), u); g.save(); g.shadowColor = mau || C.vang; g.shadowBlur = 16; tron(x, y, 11, mau || C.vang, '#fff', 3); g.restore();
    if (nhan) txt(nhan, x, y - 26, 16, mau || C.vang, 800); }
  g.setTransform(1, 0, 0, 1, 0, 0);
}
// cho item chay doc mot chuoi node: tra ve danh sach [tu, den, u] tai thoi diem t
function chay(t, t0, chuoi, moiDay = .9, so = 1, cach = .22, mau, nhan) {
  const ra = [];
  for (let s = 0; s < so; s++) { const tt = (t - t0 - s * cach) / moiDay; if (tt <= 0 || tt >= chuoi.length - 1) continue;
    const i = Math.floor(tt); ra.push([chuoi[i], chuoi[i + 1], tt - i, mau, s === 0 ? nhan : null]); }
  return ra;
}
// nhan ten canh node tren man hinh
function nhanNode(t, t0, ten, s, dx = 0, dy = -100, mau = C.cam) { const [x, y] = nodeMH(ten); pop(t, t0, x + dx, y + dy, () => chip(s, 26, mau)); }
// mo dau va cuoi doan
function chuyenCanh(t) { const a = Math.max(1 - p(t, 0, .35), p(t, DAI - .35, .35)); if (a > 0) { g.fillStyle = `rgba(10,11,16,${a})`; g.fillRect(0, 0, 1920, 1080); } }
