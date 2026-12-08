// Sinh flow Buổi 4 bản n8n Assistant từ bản Gemini đã dựng (Buoi_4_KhieuNai_Demo.json).
// Chạy từ thư mục N8N/:  node DuAn_CuaHang/WorkflowMau/tao_04_Assistant.js
// Ra: 04_KhieuNai_Assistant_Mau.json (đáp án, model Claude) và Buoi_4_Khung_Assistant.json (file phát lớp).
const fs = require('fs');
const path = require('path');
const goc = path.resolve(__dirname, '../..');
const demo = require(path.join(goc, 'TaiLieu_HocVien/Buoi4/Buoi_4_KhieuNai_Demo.json'));
const lay = (ten) => JSON.parse(JSON.stringify(demo.nodes.find((n) => n.name === ten)));

const GIU = ['Bat_Dau', 'Email_Mau', 'Lam_Sach', 'Phan_Tich_AI', 'Khuon_JSON', 'Ghep_Ket_Qua', 'Kiem_Tra_AI',
  'Bao_Loi_AI', 'Luu_KhieuNai', 'Phan_Muc_Do', 'Can_Nguoi_Xem', 'Bao_Khan', 'Soan_Nhap', 'Tao_Nhap_Gmail'];
const nodes = GIU.map(lay);
const tim = (ten) => nodes.find((n) => n.name === ten);

// Che thêm ngày hết hạn thẻ
{
  const ls = tim('Lam_Sach').parameters;
  const moc = ".replace(MAU_SDT, '[SDT]')";
  if (!ls.jsCode.includes(moc)) throw new Error('Không thấy chỗ chèn trong Lam_Sach');
  const cheHan = String.raw`.replace(/(hết hạn[^0-9]{0,5})(0[1-9]|1[0-2])\/\d{2,4}/gi, '$1[HET-HAN]')`;
  ls.jsCode = ls.jsCode.replace(moc, () => `${moc}\n  ${cheHan}`);
}

// Chừa chỗ cho Chon_Thu: đẩy mọi node từ cụm AI sang phải
for (const n of nodes) if (n.position[0] >= 700) n.position[0] += 240;

nodes.push({
  id: 'b4a00000-0000-4000-8000-000000000001', name: 'Chon_Thu', type: 'n8n-nodes-base.filter', typeVersion: 2.2,
  position: [720, 0],
  parameters: {
    conditions: {
      options: { caseSensitive: true, leftValue: '', typeValidation: 'strict', version: 2 },
      combinator: 'and',
      conditions: [{
        id: 'chon', leftValue: "={{ ['KN01','KN05','KN11'].includes($json.id) }}", rightValue: '',
        operator: { type: 'boolean', operation: 'true', singleValue: true },
      }],
    },
    options: {},
  },
});

function claude(ten, model, id, viTri) {
  return {
    id, name: ten, type: '@n8n/n8n-nodes-langchain.lmChatAnthropic', typeVersion: 1.3, position: viTri,
    parameters: { model: { __rl: true, mode: 'id', value: model }, options: {} },
  };
}
nodes.push(claude('Model_Phan_Tich', 'claude-haiku-5-5', 'b4a00000-0000-4000-8000-000000000002', lay('Gemini_Phan_Tich').position));
nodes.push(claude('Model_Viet', 'claude-sonnet-5-5', 'b4a00000-0000-4000-8000-000000000003', lay('Gemini_Viet').position));
for (const ten of ['Model_Phan_Tich', 'Model_Viet']) tim(ten).position[0] += 240;
tim('Khuon_JSON').position[0] = tim('Khuon_JSON').position[0];

function khung(ten, noiDung, x, y, w, h, mau, i) {
  return {
    id: `b4a00000-0000-4000-8000-0000000001${i}`, name: ten, type: 'n8n-nodes-base.stickyNote', typeVersion: 1,
    position: [x, y], parameters: { content: noiDung, width: w, height: h, color: mau },
  };
}
nodes.push(khung('Khung_M1', '## Module 1 · Lấy và làm sạch (prompt M1)', -80, -420, 700, 900, 4, '01'));
nodes.push(khung('Khung_M2', '## Module 2 · AI phân loại và kiểm lại (prompt M2)', 640, -420, 1100, 900, 5, '02'));
nodes.push(khung('Khung_M3', '## Module 3 · Lưu, báo, soạn nháp (prompt M3)', 1760, -420, 980, 1100, 6, '03'));

const noi = (...dich) => dich.map((node) => ({ node, type: 'main', index: 0 }));
const cam = (node, loai) => ({ [loai]: [[{ node, type: loai, index: 0 }]] });
const connections = {
  Bat_Dau: { main: [noi('Email_Mau')] },
  Email_Mau: { main: [noi('Lam_Sach')] },
  Lam_Sach: { main: [noi('Chon_Thu')] },
  Chon_Thu: { main: [noi('Phan_Tich_AI')] },
  Phan_Tich_AI: { main: [noi('Ghep_Ket_Qua'), noi('Bao_Loi_AI')] },
  Ghep_Ket_Qua: demo.connections.Ghep_Ket_Qua,
  Kiem_Tra_AI: demo.connections.Kiem_Tra_AI,
  Phan_Muc_Do: demo.connections.Phan_Muc_Do,
  Soan_Nhap: demo.connections.Soan_Nhap,
  Model_Phan_Tich: cam('Phan_Tich_AI', 'ai_languageModel'),
  Khuon_JSON: cam('Phan_Tich_AI', 'ai_outputParser'),
  Model_Viet: cam('Soan_Nhap', 'ai_languageModel'),
};

const ghi = (file, obj) => fs.writeFileSync(path.join(goc, file), JSON.stringify(obj, null, 2));
const chung = { active: false, settings: demo.settings, pinData: {} };
ghi('DuAn_CuaHang/WorkflowMau/04_KhieuNai_Assistant_Mau.json',
  { id: 'b4aMau0000000001', name: '04_KhieuNai_Assistant_Mau', nodes, connections, ...chung });
ghi('TaiLieu_HocVien/Buoi4/Buoi_4_Khung_Assistant.json',
  { name: '04_KhieuNai_Assistant', nodes: [lay('Bat_Dau'), lay('Email_Mau')], connections: { Bat_Dau: demo.connections.Bat_Dau }, ...chung });
console.log('Đã sinh', nodes.length, 'node (gồm 3 khung ghi chú)');
