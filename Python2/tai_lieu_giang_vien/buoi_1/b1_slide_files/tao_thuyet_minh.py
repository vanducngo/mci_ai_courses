# Sinh thuyetminh.js (lời giảng hiện ở cửa sổ phím N) từ ../b1_thuyet_minh_slide.md. Sửa .md xong thì chạy: python tao_thuyet_minh.py
import html, json, pathlib, re
here = pathlib.Path(__file__).parent
md = (here.parent / 'b1_thuyet_minh_slide.md').read_text(encoding='utf-8')

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    return re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)', r'<i>\1</i>', t)

notes, cur = {}, None
for line in md.splitlines():
    m = re.match(r'### Slide (\d+):', line)
    if m:
        cur = int(m[1]); notes[cur] = []
    elif line.startswith('#') or line.strip() == '---':
        cur = None
    elif cur and line.strip():
        sub = ' class="con"' if line.startswith('  ') else ''
        notes[cur].append(f'<li{sub}>{inline(re.sub(r"^\s*- ", "", line))}</li>')

# mốc giờ: bảng "| Phần | Slide | Mốc | Ước lượng |", cột Slide là "5–14" hoặc một số "23"
moc = [[int(a), int(b or a), ten, gio, lau] for ten, a, b, gio, lau in
       re.findall(r'^\| ([^|]+?) \| (\d+)(?:–(\d+))? \| (\d\d:\d\d) \| ([^|]+?) \|', md, re.M)]
data = {'notes': {k: ''.join(v) for k, v in notes.items()}, 'moc': moc}
(here / 'thuyetminh.js').write_text('window.TM = ' + json.dumps(data, ensure_ascii=False) + ';\n', encoding='utf-8')
print(len(notes), 'slide,', len(moc), 'phần')
