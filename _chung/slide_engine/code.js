/* Tô màu code Python trong slide. Nạp TRƯỚC engine.js (để các dòng có data-s được engine đếm bước).
   - <pre class="py"> hoặc <pre class="code py">: tô màu, bỏ thụt lề chung, mỗi dòng thành <span class="l">.
   - data-sl="0 0 1 2": bước hiện của từng dòng (dòng 1 và 2 có sẵn, dòng 3 hiện ở bước 1, dòng 4 ở bước 2).
   - data-sang="2,3": tô nền các dòng 2 và 3 (đếm từ 1). data-mo="4": làm mờ dòng 4.
   Viết code thẳng trong HTML; ký tự < > & phải viết thành &lt; &gt; &amp;. */
(() => {
  const KW = 'if|elif|else|for|while|in|def|return|import|from|as|and|or|not|is|class|with|try|except|finally|pass|break|continue|lambda|global|raise';
  const BUILTIN = 'print|type|int|float|str|bool|len|round|sum|min|max|range|list|dict|input|abs|sorted';
  const RE = new RegExp([
    '(#.*$)',                                   // 1 comment
    '([fFrRbB]?("""|\'\'\'|"|\')(?:\\\\.|(?!\\3).)*?\\3)', // 2 chuỗi
    '(\\b\\d[\\d_]*(?:\\.\\d+)?\\b)',            // 4 số
    '\\b(True|False|None)\\b',                  // 5
    '\\b(' + KW + ')\\b',                       // 6 từ khóa
    '\\b(' + BUILTIN + ')(?=\\()',              // 7 hàm có sẵn
    '\\b([A-Za-z_]\\w*)(?=\\()'                 // 8 hàm khác
  ].join('|'), 'gm');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const span = (c, s) => `<span class="tk-${c}">${s}</span>`;
  function chuoi(s) {
    if (!/^[fF]/.test(s)) return span('s', esc(s));
    return span('s', esc(s).replace(/\{([^{}]*)\}/g, (_, e) => `</span><span class="tk-o">{</span>${span('v', e)}<span class="tk-o">}</span><span class="tk-s">`));
  }
  function to(line) {
    let out = '', i = 0, m;
    RE.lastIndex = 0;
    while ((m = RE.exec(line))) {
      out += esc(line.slice(i, m.index));
      out += m[1] ? span('c', esc(m[1])) : m[2] ? chuoi(m[2]) : m[4] ? span('n', m[4]) : m[5] ? span('d', m[5])
        : m[6] ? span('k', m[6]) : m[7] ? span('f', m[7]) : span('f', m[8]);
      i = RE.lastIndex;
    }
    return out + esc(line.slice(i));
  }
  document.querySelectorAll('pre.py').forEach(pre => {
    let lines = pre.textContent.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
    const thut = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
    lines = lines.map(l => l.slice(thut));
    const sl = (pre.dataset.sl || '').split(/\s+/).filter(Boolean);
    const sang = (pre.dataset.sang || '').split(',').map(Number), mo = (pre.dataset.mo || '').split(',').map(Number);
    // data-thay="1@3": dòng 2 (dòng ngay sau dòng 1) thay chỗ dòng 1 từ bước 3, cùng một vị trí
    const thay = {};
    (pre.dataset.thay || '').split(/\s+/).filter(Boolean).forEach(t => { const [n, b] = t.split('@').map(Number); thay[n - 1] = b; });
    const html = lines.map((l, k) => {
      let s = +sl[k] || 0, cls = 'l' + (sang.includes(k + 1) ? ' sang' : '') + (mo.includes(k + 1) ? ' mo' : ''), them = '';
      if (thay[k] !== undefined) them = ` data-s="${s}" data-until="${thay[k]}" data-a="fade"`;
      else if (thay[k - 1] !== undefined) { s = thay[k - 1]; cls += ' moi'; }
      if (!them && s) them = ` data-s="${s}" data-a="fade"`;
      return `<span class="${cls}"${them}>${to(l) || ' '}</span>`;
    });
    Object.keys(thay).forEach(k => { k = +k; html[k] = `<span class="l-thay">${html[k]}${html[k + 1]}</span>`; html[k + 1] = ''; });
    pre.innerHTML = html.join('');
  });
})();
