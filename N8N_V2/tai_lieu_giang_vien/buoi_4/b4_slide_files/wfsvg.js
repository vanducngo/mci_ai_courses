/* Vẽ workflow n8n thành SVG từ biến WF (wf.js, sinh từ file JSON của buổi học).
   <div class="wf" style="left;top;width;height" data-view="Z1,Z2|tên node" data-steps="1:A,B 2:C" data-red="A,B" data-redoff="3" data-pad="60">
   - data-view: vùng nhìn (Z1..Z5 = khung màu, hoặc tên node). Mặc định cả workflow.
   - data-steps: ở bước n tô sáng các node liệt kê, node khác mờ đi; dây giữa hai node sáng tô cam. Trước bước đầu: bình thường.
   - data-red: gắn tam giác đỏ (thiếu credential) lên các node; từ bước data-redoff đổi thành dấu tích xanh. */
(() => {
  const NS = 'http://www.w3.org/2000/svg', N = {};
  WF.nodes.forEach(n => N[n.name] = n);
  const kieu = n => n.type.split('.').pop();
  const PHU = new Set(['lmChatGoogleGemini', 'outputParserStructured', 'memoryBufferWindow', 'toolCode']);
  const TRIG = new Set(['manualTrigger', 'webhook', 'chatTrigger', 'telegramTrigger']);
  const RONG = { chainLlm: 200, agent: 240 }, SO_RA = { Phan_Muc_Do: 3, Phan_Tich_AI: 2 };
  const TEN_CONG = { Phan_Tich_AI: ['Success', 'Error'], Phan_Muc_Do: ['Can_Nguoi', 'Khan', 'Thuong'] };
  const KHE = { ai_languageModel: .22, ai_memory: .5, ai_tool: .8, ai_outputParser: .76 };
  const MAU_CUM = { 2: '#3b2a12', 3: '#4c1518', 4: '#123d22', 5: '#1f3b8f' };
  function H(ten) {
    const n = N[ten], k = kieu(n), [x, y] = n.position;
    if (PHU.has(k)) return { x, y, w: 80, h: 80, cx: x + 40, cy: y + 40, k, phu: 1 };
    const w = RONG[k] || 100; return { x, y, w, h: 100, cx: x + w / 2, cy: y + 50, k, trig: TRIG.has(k) };
  }
  const CANH = [];
  for (const [tu, o] of Object.entries(WF.connections)) for (const [loai, ds] of Object.entries(o)) ds.forEach((arr, i) => (arr || []).forEach(d => CANH.push([tu, d.node, i, loai])));
  const raPt = (ten, i) => { const h = H(ten), k = SO_RA[ten] || 1; return [h.x + h.w, h.y + h.h * (i + 1) / (k + 1)]; };
  function duongDay(tu, den, cong, loai) {
    if (loai === 'main') { const a = raPt(tu, cong), r = H(den), b = [r.x, r.y + r.h / 2], d = Math.max(50, Math.abs(b[0] - a[0]) / 2);
      return `M${a} C${a[0] + d},${a[1]} ${b[0] - d},${b[1]} ${b}`; }
    const s = H(tu), r = H(den), a = [s.cx, s.y], b = [r.x + r.w * KHE[loai], r.y + r.h];
    return `M${a} C${a[0]},${a[1] - 70} ${b[0]},${b[1] + 70} ${b}`;
  }
  const ICON = {
    manualTrigger: '<path d="M-12 -20 L14 4 L2 6 L9 20 L3 22 L-4 9 L-12 16Z" fill="#eceef4"/>',
    webhook: '<g stroke="#ff6d5a" stroke-width="5" fill="#2a2c37"><path d="M-14 12 L0 -14 L14 12Z" fill="none"/><circle cx="-14" cy="12" r="7"/><circle cx="0" cy="-14" r="7"/><circle cx="14" cy="12" r="7"/></g>',
    set: '<g stroke="#8f9cff" stroke-width="4" fill="none" stroke-linejoin="round"><path d="M-20 22 H20"/><g transform="rotate(-40)"><rect x="-6" y="-22" width="12" height="34" rx="3"/><path d="M-6 12 L0 22 L6 12"/></g></g>',
    code: '<text font-family="Consolas,monospace" font-weight="800" font-size="30" fill="#ff9f43" text-anchor="middle" dominant-baseline="central">{ }</text>',
    chainLlm: '<g stroke="#eceef4" stroke-width="4" fill="none"><rect x="-22" y="-10" width="26" height="20" rx="10"/><rect x="-4" y="-10" width="26" height="20" rx="10"/></g>',
    agent: '<g stroke="#eceef4" stroke-width="4" fill="none"><rect x="-18" y="-12" width="36" height="28" rx="8"/><path d="M0 -12 V-19"/></g><circle cx="-7" cy="2" r="3.5" fill="#eceef4"/><circle cx="7" cy="2" r="3.5" fill="#eceef4"/><circle cx="0" cy="-22" r="4" fill="#ff9f43"/>',
    lmChatGoogleGemini: '<path d="M0 -22 Q2 -2 22 0 Q2 2 0 22 Q-2 2 -22 0 Q-2 -2 0 -22Z" fill="#4a8cff"/>',
    outputParserStructured: '<text font-family="Consolas,monospace" font-weight="800" font-size="30" fill="#a07cff" text-anchor="middle" dominant-baseline="central">{ }</text><path d="M-6 0 L-1 6 L8 -6" stroke="#3fb68b" stroke-width="4" fill="none"/>',
    memoryBufferWindow: '<g stroke="#f5c542" stroke-width="4" fill="#2a2c37"><ellipse cy="10" rx="18" ry="7"/><ellipse cy="0" rx="18" ry="7"/><ellipse cy="-10" rx="18" ry="7"/></g>',
    toolCode: '<text font-family="Consolas,monospace" font-weight="800" font-size="24" fill="#3fb68b" text-anchor="middle" dominant-baseline="central">&lt;/&gt;</text>',
    googleSheets: '<rect x="-15" y="-20" width="30" height="40" rx="4" fill="#21a366"/><path d="M-9 -6 H9 M-9 4 H9 M-9 14 H9 M0 -10 V16" stroke="#fff" stroke-width="2.5"/>',
    switch: '<path d="M-18 0 H-4 M-4 0 L16 -14 M-4 0 H16 M-4 0 L16 14" stroke="#4a8cff" stroke-width="5" fill="none" stroke-linecap="round"/>',
    telegram: '<circle r="20" fill="#2aa1da"/><path d="M-11 -1 L11 -9 L6 10 L0 4Z" fill="#fff"/>',
    chatTrigger: '<g stroke="#eceef4" stroke-width="4" fill="none" stroke-linejoin="round"><rect x="-18" y="-14" width="36" height="24" rx="8"/><path d="M-8 10 L-12 18 L0 10"/></g>'
  };
  ICON.telegramTrigger = ICON.telegram;
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function vung(ds, pad) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const ten of ds) { let b;
      if (/^Z\d$/.test(ten)) { const s = N['Ghi_Chu_' + ten[1]]; b = [s.position[0], s.position[1], s.parameters.width, s.parameters.height]; }
      else { const h = H(ten); b = [h.x, h.y, h.w, h.h + 40]; }
      x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[0] + b[2]); y1 = Math.max(y1, b[1] + b[3]); }
    return [x0 - pad, y0 - pad, x1 - x0 + 2 * pad, y1 - y0 + 2 * pad];
  }
  function ve(box) {
    const view = box.dataset.view ? box.dataset.view.split(',') : ['Z1', 'Z2', 'Z3', 'Z4', 'Z5'];
    const red = new Set((box.dataset.red || '').split(',').filter(Boolean));
    const vb = vung(view, +(box.dataset.pad || 60)), kc = Math.max(1, vb[2] / 1100);
    let s = '';
    WF.nodes.filter(n => kieu(n) === 'stickyNote').forEach(n => {
      const [x, y] = n.position, { width: w, height: h, content } = n.parameters, dong = content.split('\n');
      s += `<g class="cum"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${MAU_CUM[n.parameters.color] || '#333'}" stroke="#ffffff22" stroke-width="2"/>` +
        `<text x="${x + 20}" y="${y + 40}" font-size="28" font-weight="800" fill="#fff">${esc(dong[0].replace(/^## /, ''))}</text>` +
        `<text x="${x + 20}" y="${y + 72}" font-size="17" font-weight="600" fill="#ffffffaa">${esc((dong[1] || '').replace(/\*\*|`/g, ''))}</text></g>`;
    });
    for (const [tu, den, cong, loai] of CANH) {
      const main = loai === 'main';
      s += `<path class="day" data-tu="${tu}" data-den="${den}" d="${duongDay(tu, den, cong, loai)}" fill="none" stroke="${main ? '#7d8397' : '#8b7fc0'}" stroke-width="3"${main ? ' marker-end="url(#wfmui)"' : ' stroke-dasharray="9 7"'}/>`;
    }
    for (const n of WF.nodes) {
      const k = kieu(n); if (k === 'stickyNote') continue;
      const h = H(n.name), dis = n.disabled ? ' dis' : '';
      s += `<g class="nut${dis}" data-node="${n.name}">`;
      if (h.phu) s += `<circle class="khung" cx="${h.cx}" cy="${h.cy}" r="40" fill="#2a2c37" stroke="#5a5f72" stroke-width="3"/><g transform="translate(${h.cx} ${h.cy})">${ICON[k] || ''}</g>` +
        `<text x="${h.cx}" y="${h.y + h.h + 26}" font-size="17" font-weight="700" fill="#eceef4" text-anchor="middle">${n.name}</text>`;
      else {
        const r = h.trig ? `M${h.x + 42},${h.y} H${h.x + h.w - 12} Q${h.x + h.w},${h.y} ${h.x + h.w},${h.y + 12} V${h.y + h.h - 12} Q${h.x + h.w},${h.y + h.h} ${h.x + h.w - 12},${h.y + h.h} H${h.x + 42} Q${h.x},${h.y + h.h} ${h.x},${h.y + 58} V${h.y + 42} Q${h.x},${h.y} ${h.x + 42},${h.y}Z` : null;
        s += r ? `<path class="khung" d="${r}" fill="#2a2c37" stroke="#5a5f72" stroke-width="3"${n.disabled ? ' stroke-dasharray="8 6"' : ''}/>` :
          `<rect class="khung" x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}" rx="12" fill="#2a2c37" stroke="#5a5f72" stroke-width="3"/>`;
        if (h.w > 100) s += `<g transform="translate(${h.x + 36} ${h.cy}) scale(.95)">${ICON[k] || ''}</g><text x="${h.x + 62}" y="${h.cy}" font-size="16" font-weight="700" fill="#eceef4" dominant-baseline="central">${n.name}</text>`;
        else s += `<g transform="translate(${h.cx} ${h.cy}) scale(1.3)">${ICON[k] || ''}</g><text x="${h.cx}" y="${h.y + h.h + 28}" font-size="18" font-weight="700" fill="#eceef4" text-anchor="middle">${n.name}</text>`;
        if (h.trig) s += `<path d="M${h.x - 14},${h.cy - 14} l-10,16 h7 l-4,13 l12,-18 h-7z" fill="#ff9f43"/>`;
        if (n.disabled) s += `<text x="${h.cx}" y="${h.y - 14}" font-size="16" font-weight="700" fill="#ccc" text-anchor="middle">đang tắt</text>`;
        (TEN_CONG[n.name] || []).forEach((t, i) => { const [x, y] = raPt(n.name, i); s += `<text x="${x + 8}" y="${y - 9}" font-size="13" font-weight="600" fill="#9aa1b5">${t}</text>`; });
      }
      if (red.has(n.name)) { const bx = h.phu ? h.cx + 22 : h.x + h.w - 6, by = h.phu ? h.cy + 22 : h.y + h.h - 6;
        s += `<g class="canh" transform="translate(${bx} ${by}) scale(${kc})"><path class="tamgiac" d="M0 -17 L16 11 H-16Z" fill="#ef5350" stroke="#191b24" stroke-width="3"/><text class="tamgiac" y="7" font-size="17" font-weight="800" fill="#fff" text-anchor="middle">!</text>` +
          `<g class="tich"><circle r="16" fill="#3fb68b" stroke="#191b24" stroke-width="3"/><path d="M-7 0 L-2 6 L8 -6" stroke="#fff" stroke-width="4" fill="none"/></g></g>`; }
      s += '</g>';
    }
    box.innerHTML = `<svg viewBox="${vb.join(' ')}" preserveAspectRatio="xMidYMid meet" font-family="BVP,system-ui"><defs><marker id="wfmui" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#7d8397"/></marker><marker id="wfmuiCam" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#ff9f43"/></marker></defs>${s}</svg>`;
    box._steps = (box.dataset.steps || '').trim().split(/\s+/).filter(Boolean).map(t => { const [a, b] = t.split(':'); return [+a, new Set(b.split(','))]; });
  }
  function apDung(box, st) {
    let sang = null; box._steps.forEach(([n, ds]) => { if (st >= n) sang = ds; });
    box.querySelectorAll('.nut').forEach(g => { g.classList.toggle('mo', !!sang && !sang.has(g.dataset.node)); g.classList.toggle('sang', !!sang && sang.has(g.dataset.node)); });
    box.querySelectorAll('.day').forEach(p => { const on = !!sang && sang.has(p.dataset.tu) && sang.has(p.dataset.den);
      p.classList.toggle('mo', !!sang && !on); p.classList.toggle('sang', on); });
    box.querySelectorAll('.cum').forEach(c => c.classList.toggle('mo', !!sang));
    const off = box.dataset.redoff ? +box.dataset.redoff : 1e9;
    box.querySelectorAll('.canh').forEach(c => c.classList.toggle('xong', st >= off));
  }
  document.querySelectorAll('.wf').forEach(ve);
  document.addEventListener('buoc', e => e.detail.slide.querySelectorAll('.wf').forEach(b => apDung(b, e.detail.st)));
})();
