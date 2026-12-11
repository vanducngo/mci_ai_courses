"""Dung video gioi thieu Buoi 4 V2 (cho giang vien).
python dung.py              # ca bai
python dung.py 3 5          # chi dung lai doan 3, 5 roi ghep
python dung.py --anh DIR    # chup thu 6 khung moi doan de xem
Can: Edge/Chrome, pip imageio-ffmpeg websockets. Giong tao truoc bang tao_tieng.py."""
import asyncio, base64, json, os, shutil, subprocess, sys, tempfile, urllib.request
from pathlib import Path
import websockets
HERE = Path(__file__).resolve().parent
WF = HERE.parents[2] / 'tai_lieu_hoc_vien' / 'buoi_4' / '04_KhieuNai_V2.json'
RA = HERE / 'doan'
OUT = HERE.parent / 'b4_video_gioi_thieu_workflow.mp4'
SO_DOAN = len(list((HERE / 'tieng').glob('moc*.js')))
FPS = 30
MA = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2']


def trinh_duyet():
    for c in [r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe', r'C:\Program Files\Microsoft\Edge\Application\msedge.exe', r'C:\Program Files\Google\Chrome\Application\chrome.exe']:
        if os.path.exists(c):
            return c
    sys.exit('Khong thay Edge hoac Chrome')


def ffmpeg():
    if shutil.which('ffmpeg'):
        return shutil.which('ffmpeg')
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


async def mot_doan(so, port, anh):
    profile = tempfile.mkdtemp()
    br = subprocess.Popen([trinh_duyet(), '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                           f'--remote-debugging-port={port}', f'--user-data-dir={profile}', 'about:blank'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(150):
            try:
                url = next(t['webSocketDebuggerUrl'] for t in json.load(urllib.request.urlopen(f'http://127.0.0.1:{port}/json')) if t['type'] == 'page')
                break
            except Exception:
                await asyncio.sleep(0.2)
        async with websockets.connect(url, max_size=None, ping_interval=None) as ws:
            n = 0

            async def call(method, **params):
                nonlocal n
                n += 1
                await ws.send(json.dumps({'id': n, 'method': method, 'params': params}))
                while True:
                    m = json.loads(await ws.recv())
                    if m.get('id') == n:
                        return m.get('result', {})

            async def js(e):
                r = await call('Runtime.evaluate', expression=e, returnByValue=True)
                if 'exceptionDetails' in r:
                    raise RuntimeError(f'doan {so}: ' + r['exceptionDetails'].get('exception', {}).get('description', str(r['exceptionDetails'])))
                return r['result'].get('value')

            await call('Page.navigate', url=(HERE / 'canh.html').as_uri() + f'?s={so}&render=1')
            for _ in range(80):
                await asyncio.sleep(0.25)
                if await js('window.ready === true'):
                    break
                loi = await js('window.loi || null')
                if loi:
                    raise RuntimeError(f'doan {so}: {loi}')
            else:
                raise RuntimeError(f'doan {so}: trang khong tai duoc')
            dai = await js('window.DAI_DOAN')

            async def shot(t):
                d = await js(f'draw({t}); document.getElementById("c").toDataURL("image/jpeg", 0.92)')
                return base64.b64decode(d.split(',')[1])

            if anh:
                for k in range(6):
                    (anh / f's{so:02d}_{k}.jpg').write_bytes(await shot(dai * (k + .6) / 6.2))
                print('chup xong doan', so, flush=True)
                return
            ff = subprocess.Popen([ffmpeg(), '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-i', '-', '-i', str(HERE / 'tieng' / f'{so}.mp3'),
                                   '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-af', 'loudnorm=I=-16:TP=-1.5,apad', *MA,
                                   '-t', f'{int(dai * FPS) / FPS:.3f}', str(RA / f'{so}.mp4')], stdin=subprocess.PIPE)
            for i in range(int(dai * FPS)):
                ff.stdin.write(await shot(i / FPS))
            ff.stdin.close()
            assert ff.wait() == 0
            print('xong doan', so, f'{dai:.1f}s', flush=True)
    finally:
        br.terminate()
        br.wait()
        shutil.rmtree(profile, ignore_errors=True)


async def main(args):
    (HERE / 'wf.js').write_text('const WF = ' + WF.read_text(encoding='utf-8') + ';\n', encoding='utf-8')
    anh = Path(args[1]).resolve() if args[:1] == ['--anh'] else None
    chon = [] if anh else [int(x) for x in args]
    if anh:
        anh.mkdir(parents=True, exist_ok=True)
    RA.mkdir(exist_ok=True)
    khoa = asyncio.Semaphore(4)

    async def chay(so):
        async with khoa:
            await mot_doan(so, 9650 + so, anh)

    await asyncio.gather(*(chay(s) for s in (chon or range(1, SO_DOAN + 1))))
    if anh:
        return
    vao, loc = [], ''
    for i in range(SO_DOAN):
        vao += ['-i', str(RA / f'{i + 1}.mp4')]
        loc += f'[{i}:v][{i}:a]'
    loc += f'concat=n={SO_DOAN}:v=1:a=1[v][a]'
    subprocess.run([ffmpeg(), '-v', 'error', '-y', *vao, '-filter_complex', loc, '-map', '[v]', '-map', '[a]', *MA, '-movflags', '+faststart', str(OUT)], check=True)
    print('Xong', OUT)


if __name__ == '__main__':
    asyncio.run(main(sys.argv[1:]))
