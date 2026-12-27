"""Ovoz faylidagi pauzalar bo'yicha har bir so'zning vaqtini topadi.

python3 video/align.py hw1   ->  video/audio/hw1.json  [[so'z, boshlanish, tugash], ...]
Kirish: video/scripts.json dagi matn va video/audio/<id>.mp3.
Gaplar tinish belgilari bo'yicha bo'linadi va nutq bo'laklariga ketma-ket moslanadi.

Matndagi {ESP32|i-es-pi o'ttiz ikki}: ekranda birinchisi yoziladi, diktor ikkinchisini aytadi.
python3 video/align.py --say fw2   ->  ovozlashtirish xizmatiga beriladigan matn
python3 video/align.py --from natija.json   ->  ElevenLabs javobidan mp3 va aniq vaqtlarni oladi
(natija.json: creative_get_flow_run_status qaytargan JSON, dars matni bo'yicha o'zi topiladi)
"""
import json, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).parent
DIGITS = {"0": "nol", "1": "bir", "2": "ikki", "3": "uch", "4": "tort", "5": "besh", "6": "olti", "7": "yetti", "8": "sakkiz", "9": "toqqiz"}
TENS = {1: "on", 2: "yigirma", 3: "ottiz", 4: "qirq", 5: "ellik", 6: "oltmish", 7: "yetmish", 8: "sakson", 9: "toqson"}


def spoken(word):
    """So'z aytilganda nechta harfga teng: raqamlar so'z bilan o'qiladi."""
    m = re.search(r"\d+", word)
    if not m:
        return re.sub(r"[^\w]", "", word)
    n, out = int(m.group()), ""
    for size, name in ((1000000, "million"), (1000, "ming"), (100, "yuz")):
        if n >= size:
            k = n // size
            out += ("" if k == 1 and size != 1000000 else spoken(str(k))) + name
            n %= size
    if n >= 10:
        out += TENS[n // 10]
        n %= 10
    if n or not out:
        out += DIGITS[str(n)]
    return out + re.sub(r"[^\w]|\d", "", word)


def say(script):
    return re.sub(r"\{[^|}]*\|([^}]*)\}", r"\1", script)


def tokens(script):
    """[(ekrandagi so'z, aytiladigan matn)]"""
    out = []
    for m in re.finditer(r"\{([^|}]*)\|([^}]*)\}(\S*)|(\S+)", re.sub(r"\[[^\]]*\]", " ", script)):
        out.append((m[1] + m[3], m[2] + m[3]) if m[1] is not None else (m[4], m[4]))
    return out


def speech(mp3, noise, gap):
    log = subprocess.run(["ffmpeg", "-i", str(mp3), "-af", f"silencedetect=noise={noise}dB:d={gap}", "-f", "null", "-"], capture_output=True, text=True).stderr
    total = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp3)], capture_output=True, text=True).stdout)
    starts = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", log)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    ends += [total] * (len(starts) - len(ends))
    out, at = [], 0.0
    for a, b in zip(starts, ends):
        if a - at > 0.06:
            out.append((at, a))
        at = b
    if total - at > 0.06:
        out.append((at, total))
    return out


def align(script, mp3):
    words = tokens(script)
    phrases, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r"[.,:;?!…]$", w[1]):
            phrases.append(cur)
            cur = []
    if cur:
        phrases.append(cur)
    heft = lambda w: sum(len(spoken(x)) + 0.6 for x in w[1].split())
    size = [sum(map(heft, p)) for p in phrases]
    segs = speech(mp3, -35, 0.12)
    n, m = len(phrases), len(segs)
    talk = sum(b - a for a, b in segs)
    rate = talk / sum(size)
    # best[i][j]: birinchi i ta gap bo'lagi birinchi j ta nutq bo'lagiga mos kelgandagi eng kichik xato
    INF = 1e18
    best = [[INF] * (m + 1) for _ in range(n + 1)]
    back = [[None] * (m + 1) for _ in range(n + 1)]
    best[0][0] = 0
    for i in range(n):
        for j in range(m):
            if best[i][j] == INF:
                continue
            for di in range(1, 4):          # bir nafasda bir necha bo'lak aytilishi mumkin
                if i + di > n:
                    break
                want = sum(size[i:i + di]) * rate
                for dj in range(1, 9):      # yoki bitta bo'lak ichida kichik pauzalar bo'ladi
                    if j + dj > m:
                        break
                    have = sum(b - a for a, b in segs[j:j + dj])
                    inner = sum(segs[k + 1][0] - segs[k][1] for k in range(j, j + dj - 1))
                    cost = best[i][j] + (have - want) ** 2 / (want + 0.2) + inner * 0.8 + (di - 1) * 0.12
                    if cost < best[i + di][j + dj]:
                        best[i + di][j + dj] = cost
                        back[i + di][j + dj] = (i, j)
    i, j, out = n, m, []
    while i or j:
        pi, pj = back[i][j]
        ws = [w for p in phrases[pi:i] for w in p]
        parts = segs[pj:j]
        total = sum(b - a for a, b in parts)
        weights = [heft(w) for w in ws]
        pos, line = 0.0, []

        def when(x):
            for a, b in parts:
                if x <= b - a + 1e-9:
                    return a + x
                x -= b - a
            return parts[-1][1]
        for w, k in zip(ws, weights):
            d = total * k / sum(weights)
            line.append([w[0], round(when(pos), 2), round(when(pos + d * 0.94), 2)])
            pos += d
        out = line + out
        i, j = pi, pj
    return out


def exact(script, words):
    """ElevenLabs har so'zning vaqtini o'zi beradi: aytilgan so'zlarni ekrandagi so'zlarga qaytaramiz."""
    heard, tag = [], False
    for w in words:
        tag = tag or w["text"].startswith("[")
        if not tag:
            heard.append(w)
        if w["text"].endswith("]"):
            tag = False
    out, i = [], 0
    for shown, said in tokens(script):
        n = len(said.split())
        part = heard[i:i + n]
        if " ".join(w["text"] for w in part).lower() != said.lower():
            raise SystemExit(f"so'zlar mos emas: {said!r} / {[w['text'] for w in part]}")
        out.append([shown, round(part[0]["start"], 2), round(part[-1]["end"], 2)])
        i += n
    return out


if __name__ == "__main__":
    scripts = json.loads((HERE / "scripts.json").read_text())
    if sys.argv[1] == "--say":
        print(say(scripts[sys.argv[2]]))
        sys.exit()
    if sys.argv[1] == "--from":
        res = json.loads(Path(sys.argv[2]).read_text())
        links = {g["generation_id"]: g.get("fallback_download_url") or g["download_url"] for g in res["generation_links"]}
        plain = lambda t: " ".join(t.lower().split())
        texts = {plain(say(v)): k for k, v in scripts.items()}
        for m in res["media"]:
            name = texts.get(plain(m["prompt"]))
            if not name:
                print("matn topilmadi:", m["prompt"][:50])
                continue
            mp3 = HERE / "audio" / f"{name}.mp3"
            subprocess.run(["curl", "-sSf", "-o", str(mp3), links[m["generation_id"]]], check=True)
            out = exact(scripts[name], m["words"])
            (HERE / "audio" / f"{name}.json").write_text(json.dumps(out, ensure_ascii=False))
            print(name, len(out), "so'z, davomiyligi", m["duration_secs"])
        sys.exit()
    for name in sys.argv[1:]:
        res = align(scripts[name], HERE / "audio" / f"{name}.mp3")
        (HERE / "audio" / f"{name}.json").write_text(json.dumps(res, ensure_ascii=False))
        print(name, len(res), "so'z, oxiri", res[-1][2])
