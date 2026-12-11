"""Tao giong (ElevenLabs, co moc tung chu) cho video gioi thieu Buoi 4 V2.
python tao_tieng.py        # chi tao doan moi hoac doan da doi loi
python tao_tieng.py 3 5    # tao lai doan 3 va 5
Khoa: ELEVENLABS_API_KEY trong bien moi truong hoac D:\\GiangDay\\MCI\\AI_Course\\.env (khong in ra)."""
import base64, json, os, re, sys, urllib.error, urllib.request
from pathlib import Path
HERE = Path(__file__).resolve().parent
ENV = HERE.parents[2] / '.env'
GIONG = 'MC Anh Đức'
API = 'https://api.elevenlabs.io/v1'


def doc_loi():
    ra = []
    for sec in re.split(r'(?m)^(?=## )', (HERE / 'loi.md').read_text(encoding='utf-8')):
        if not sec.startswith('## '):
            continue
        dong = sec.split('\n')
        loi = ' '.join(d.strip() for d in dong[1:] if d.strip() and not d.startswith('>'))
        ra.append((dong[0][3:].strip(), re.sub(r'\s+', ' ', loi)))
    return ra


def khoa():
    k = os.environ.get('ELEVENLABS_API_KEY')
    if not k and ENV.exists():
        for d in ENV.read_text(encoding='utf-8-sig').splitlines():
            m = re.match(r'\s*ELEVENLABS_API_KEY\s*=\s*(.+)', d)
            if m:
                k = m.group(1).strip().strip('"\'')
    if not k:
        sys.exit('Chua co ELEVENLABS_API_KEY')
    return k


def goi(duong, key, du_lieu=None):
    req = urllib.request.Request(API + duong, headers={'xi-api-key': key, 'Content-Type': 'application/json'},
                                 data=json.dumps(du_lieu).encode() if du_lieu else None)
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f'ElevenLabs tra loi {e.code}: {e.read().decode("utf-8", "replace")[:400]}')


if __name__ == '__main__':
    chon = [int(x) for x in sys.argv[1:]]
    (HERE / 'tieng').mkdir(exist_ok=True)
    key = gid = None
    for n, (td, chu) in enumerate(doc_loi(), 1):
        js, mp3 = HERE / 'tieng' / f'moc{n}.js', HERE / 'tieng' / f'{n}.mp3'
        cu = json.loads(js.read_text(encoding='utf-8')[len('const MOC = '):].rstrip(';\n'))['loi'] if js.exists() else None
        if (chon and n not in chon) or (not chon and cu == chu and mp3.exists()):
            continue
        if not key:
            key = khoa()
            gid = next(v['voice_id'] for v in goi('/voices', key)['voices'] if v['name'] == GIONG)
        r = goi(f'/text-to-speech/{gid}/with-timestamps?output_format=mp3_44100_128', key,
                {'text': chu, 'model_id': 'eleven_v4', 'language_code': 'vi',
                 'voice_settings': {'stability': 0.5, 'similarity_boost': 0.8}})
        mp3.write_bytes(base64.b64decode(r['audio_base64']))
        a = r['alignment']
        js.write_text('const MOC = ' + json.dumps({'loi': chu, 'chu': ''.join(a['characters']), 'bat_dau': a['character_start_times_seconds'],
                      'dai': a['character_end_times_seconds'][-1]}, ensure_ascii=False) + ';\n', encoding='utf-8')
        print(n, td, round(a['character_end_times_seconds'][-1], 1), 'giay', flush=True)
