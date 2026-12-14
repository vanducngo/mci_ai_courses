import io, sys
# Ghép PDF học viên từ ảnh chụp 39 slide (s01.png..s39.png, Edge headless ?still=1#N.99): python xuat_pdf.py <thư_mục_ảnh> <file.pdf>. Link Drive ở trang 35 đặt theo LINKS.
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
N, W, H = 39, 960, 540                      # trang = nửa cỡ ảnh 1920x1080
URL = 'https://drive.google.com/file/d/1eX88elnnAkjgJGd89KihcVbnBa4k0rW9/view?usp=sharing'
LINKS = {35: (254, 744, 1074, 772)}         # trang: khung link tính theo px ảnh
objs = {}
kids = []
n = 3
for i in range(1, N + 1):
    im = Image.open(f'{src}/s{i:02d}.png').convert('RGB')
    assert im.size == (1920, 1080), (i, im.size)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=90, subsampling=0); j = b.getvalue()
    img, con, page = n, n + 1, n + 2; n += 3
    objs[img] = (f'<< /Type /XObject /Subtype /Image /Width 1920 /Height 1080 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length {len(j)} >>\nstream\n').encode() + j + b'\nendstream'
    c = f'q {W} 0 0 {H} 0 0 cm /Im Do Q'.encode()
    objs[con] = f'<< /Length {len(c)} >>\nstream\n'.encode() + c + b'\nendstream'
    annot = ''
    if i in LINKS:
        x0, y0, x1, y1 = LINKS[i]
        objs[n] = f'<< /Type /Annot /Subtype /Link /Rect [{x0/2} {H-y1/2} {x1/2} {H-y0/2}] /Border [0 0 0] /A << /S /URI /URI ({URL}) >> >>'.encode()
        annot = f' /Annots [{n} 0 R]'; n += 1
    objs[page] = f'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {W} {H}] /Resources << /XObject << /Im {img} 0 R >> >> /Contents {con} 0 R{annot} >>'.encode()
    kids.append(f'{page} 0 R')
objs[1] = b'<< /Type /Catalog /Pages 2 0 R >>'
objs[2] = f'<< /Type /Pages /Count {N} /Kids [{" ".join(kids)}] >>'.encode()
data = bytearray(b'%PDF-1.5\n%\xe2\xe3\xcf\xd3\n'); off = {}
for k in range(1, n):
    off[k] = len(data); data += f'{k} 0 obj\n'.encode() + objs[k] + b'\nendobj\n'
x = len(data)
data += f'xref\n0 {n}\n0000000000 65535 f \n'.encode() + b''.join(f'{off[k]:010d} 00000 n \n'.encode() for k in range(1, n))
data += f'trailer\n<< /Size {n} /Root 1 0 R >>\nstartxref\n{x}\n%%EOF\n'.encode()
open(out, 'wb').write(data)
print(len(data))
