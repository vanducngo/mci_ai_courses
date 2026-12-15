"""Chụp mọi slide (ở bước cuối) và báo chỗ tràn khung. Cần: python -m pip install playwright pillow (dùng Edge có sẵn).

Chạy:  python chup_slide.py <deck.html> <thư mục ảnh>
Ra NN.png cho từng slide và bang_N.png (12 slide một tấm) để xem nhanh.
"""
import asyncio
import sys
from pathlib import Path

from PIL import Image, ImageDraw
from playwright.async_api import async_playwright

sys.stdout.reconfigure(encoding="utf-8")

KIEM = """() => {
  const s = document.querySelector('.slide.cur'), loi = [];
  s.querySelectorAll('.cell,.card,.note,pre.code,table.tb,.term,.steps,.box,.chip,.stamp,.ve,.hh,.h').forEach(e => {
    const b = e.getBoundingClientRect();
    if (!b.width || e.classList.contains('off') || e.closest('.off')) return;
    if (b.right > 1922 || b.bottom > 1045) loi.push('tràn khung: ' + e.className + ' ' + Math.round(b.right) + 'x' + Math.round(b.bottom));
    if (e.matches('.cell,.card,.note,.box') && (e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 2))
      loi.push('bị cắt: ' + e.className + ' ' + e.textContent.trim().slice(0, 30));
  });
  return loi;
}"""


async def chup(deck, ra):
    url = deck.resolve().as_uri() + "?still=1"
    ra.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(channel="msedge")
        pg = await b.new_page(viewport={"width": 1920, "height": 1080})
        loi_js = []
        pg.on("pageerror", lambda e: loi_js.append(str(e)))
        await pg.goto(url)
        n = await pg.evaluate("document.querySelectorAll('.slide').length")
        anh = []
        for i in range(1, n + 1):
            await pg.goto(f"{url}&r={i}#{i}.99")
            await pg.evaluate("document.fonts.ready")
            await pg.wait_for_timeout(150)
            if loi := await pg.evaluate(KIEM):
                print(i, loi)
            anh.append(ra / f"{i:02d}.png")
            await pg.screenshot(path=anh[-1])
        print("số slide:", n, "| lỗi JavaScript:", loi_js)
        await b.close()
    for k in range(0, len(anh), 12):
        bang = Image.new("RGB", (1920, 1620), "white")
        for j, f in enumerate(anh[k:k + 12]):
            x, y = (j % 3) * 640, (j // 3) * 405
            bang.paste(Image.open(f).resize((640, 360)), (x, y))
            ImageDraw.Draw(bang).text((x + 10, y + 375), f.stem, fill="black")
        bang.save(ra / f"bang_{k // 12 + 1}.png")


asyncio.run(chup(Path(sys.argv[1]), Path(sys.argv[2])))
