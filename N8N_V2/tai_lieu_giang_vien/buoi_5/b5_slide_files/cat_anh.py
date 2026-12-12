# Cắt ảnh chụp trong ../setupMCP/ thành ảnh cho slide (anh/*.jpg), che thông tin cá nhân.
# Chạy: C:/Users/vandu/anaconda3/python.exe cat_anh.py   (từ thư mục b5_slide_files)
# Vùng cắt (toạ độ trên ảnh gốc) cũng được ghi ra crop.js để engine đặt khung tô sáng:
# trong slide, data-box="x1,y1,x2,y2" đo trên ẢNH GỐC, data-crop="tên ảnh".
import os, json
from PIL import Image, ImageDraw, ImageFont

GOC = os.path.join(os.path.dirname(__file__), '..', 'setupMCP')
RA = os.path.join(os.path.dirname(__file__), 'anh')
os.makedirs(RA, exist_ok=True)
SANS = 'C:/Windows/Fonts/segoeui.ttf'
MONO = 'C:/Windows/Fonts/consola.ttf'
URL = 'https://ten-cua-ban.app.n8n.cloud/mcp-server/http'

# tên: (file gốc, (x1,y1,x2,y2) vùng cắt, [vùng che: (x1,y1,x2,y2, chữ thay, font)])
ANH = {
    'm2':   ('2.png',    (0, 205, 1520, 790), []),
    'm3':   ('3.png',    (600, 430, 1320, 740), []),
    'm4':   ('4.png',    (642, 190, 1278, 978), [(696, 603, 1185, 628, URL, MONO)]),
    'm5':   ('5.png',    (590, 170, 1600, 830), []),
    'm6':   ('6.png',    (590, 170, 1600, 830), [(732, 582, 1182, 606, URL, SANS)]),
    'm7':   ('7.png',    (636, 200, 1284, 920), []),
    'm7b':  ('7_3.png',  (636, 150, 1284, 985), []),
    'm8':   ('8.png',    (600, 170, 1600, 860), [(830, 520, 1200, 564, URL, SANS)]),
    'm9':   ('9.png',    (660, 270, 1500, 975), []),
    'm10':  ('10.png',   (770, 480, 1480, 800), []),
    'm11':  ('11.png',   (1730, 180, 2340, 900), [(2160, 636, 2236, 656, '<Chat ID>', MONO),
                                                 (1906, 675, 2264, 696, 'https://ten-cua-ban.app.n8n.cloud/webhook/...', MONO)]),
    'm12a': ('12_4.png', (1000, 180, 1925, 1290), []),
    'm12b': ('12_5.png', (1000, 460, 1925, 1060), []),
    'm12c': ('12_6.png', (1000, 170, 1925, 1230), []),
    'm13':  ('13.png',   (540, 700, 2310, 1060), []),
    'm14a': ('14_1.png', (950, 205, 2558, 900), []),
    'm14b': ('14_2.png', (36, 230, 2525, 1100), []),
}

NEN = None
def che(im, x1, y1, x2, y2, chu, font):
    d = ImageDraw.Draw(im)
    nen = NEN or im.getpixel((max(0, x1 - 3), (y1 + y2) // 2))
    d.rectangle((x1, y1, x2, y2), fill=nen)
    h = y2 - y1
    if h > 30:  # ô hai dòng: chỉ viết một dòng giữa
        y1, h = y1 + (h - 24) // 2, 24
    f = ImageFont.truetype(font, max(11, int(h * 0.72)))
    d.text((x1 + 4, y1 + h / 2), chu, fill=(214, 216, 224), font=f, anchor='lm')

crop = {}
for ten, (f, (x1, y1, x2, y2), ds) in ANH.items():
    im = Image.open(os.path.join(GOC, f)).convert('RGB')
    NEN = (46, 46, 44) if ten == 'm11' else None
    for c in ds: che(im, *c)
    im = im.crop((x1, y1, x2, y2))
    if im.width > 1600: im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
    im.save(os.path.join(RA, ten + '.jpg'), quality=86)
    crop[ten] = [x1, y1, x2 - x1, y2 - y1]
    print(ten, im.size, 'ty le cao/rong = %.3f' % ((y2 - y1) / (x2 - x1)))

with open(os.path.join(os.path.dirname(__file__), 'crop.js'), 'w', encoding='utf-8') as o:
    o.write('/* Sinh bởi cat_anh.py. Vùng cắt của từng ảnh trong anh/ (toạ độ trên ẢNH GỐC trong ../setupMCP: x, y, rộng, cao).\n'
            '   data-box trong slide đo trên ảnh gốc. Cắt lại ảnh thì chạy lại cat_anh.py. */\n')
    o.write('window.CROP = ' + json.dumps(crop) + ';\n')
