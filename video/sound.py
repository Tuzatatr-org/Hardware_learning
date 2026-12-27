"""Video ovozini yig'adi: diktor + effektlar + sokin musiqa. Hammasi shu yerda sintez qilinadi, tashqi fayl yo'q.

python3 video/sound.py hw1 events.json out.wav
events.json: { "length": 72, "music": 6.0, "sounds": [[sekund, "pop", qo'shimcha], ...] }
"""
import json, subprocess, sys, zlib
from pathlib import Path

import numpy as np

SR = 48000
HERE = Path(__file__).parent


def T(d):
    return np.arange(int(d * SR)) / SR


def band(x, lo=0, hi=SR):
    """Chastota bo'yicha yumshoq filtr."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    k = 1 / (1 + (f / hi) ** 6)
    if lo:
        k = k * (1 - 1 / (1 + (f / lo) ** 6))
    return np.fft.irfft(X * k, len(x))


def noise(d, seed=1):
    return np.random.default_rng(seed).uniform(-1, 1, int(d * SR))


def sweep(f0, f1, d, curve=1.0):
    t = T(d)
    f = f0 * (f1 / f0) ** ((t / d) ** curve)
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def dec(d, tau, a=0.003):
    t = T(d)
    return np.minimum(1, t / a) * np.exp(-t / tau) * np.minimum(1, (d - t) / 0.01)


def hann(d, peak=0.5):
    t = T(d) / d
    return np.where(t < peak, np.sin(np.pi / 2 * t / peak) ** 2, np.cos(np.pi / 2 * (t - peak) / (1 - peak)) ** 2)


def pluck(f, d=0.6, tau=0.16):
    t = T(d)
    return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.05) + 0.12 * np.sin(8 * np.pi * f * t) * np.exp(-t / 0.02)) * dec(d, tau)


def bell(f, d=1.1):
    t = T(d)
    return (np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * f * 2.756 * t) * np.exp(-t / 0.18) + 0.2 * np.sin(2 * np.pi * f * 5.404 * t) * np.exp(-t / 0.07)) * dec(d, 0.3)


def put(buf, at, x, gain=1.0):
    i = int(max(0, at) * SR)
    n = min(len(x), len(buf) - i)
    if n > 0:
        buf[i:i + n] += x[:n] * gain


SCALE = [523.25, 587.33, 659.26, 783.99, 880.0, 1046.5, 1174.66, 1318.5, 1567.98, 1760.0]


def fx(name, arg, seed):
    a = arg
    if name == "pop":
        return sweep(380, 920, 0.085, 0.6) * dec(0.085, 0.035) * 0.34
    if name == "tick":
        return band(noise(0.04, seed), 1500, 6000) * dec(0.04, 0.008, 0.001) * 0.8
    if name == "blip":
        return pluck(SCALE[int(a or 0) % 10], 0.22, 0.06) * 0.15
    if name == "beep":
        t = T(0.28)
        return (np.sin(2 * np.pi * 880 * t) + 0.3 * np.sin(2 * np.pi * 1760 * t)) * dec(0.28, 0.09) * 0.3
    if name == "hum":
        t = T(a)
        f = 90 + 150 * (t / a) ** 2.2
        ph = 2 * np.pi * np.cumsum(f) / SR
        x = sum(np.sin(ph * h) / h for h in (1, 2, 3, 5)) * (0.03 + 0.15 * (t / a) ** 2)
        return x * np.minimum(1, t / 0.3) * np.minimum(1, (a - t) / 0.02)
    if name == "boom":
        k = a or 1
        x = sweep(150, 36, 0.8, 0.45) * dec(0.8, 0.2) * 0.75
        x[: int(0.5 * SR)] += band(noise(0.5, seed), 0, 2600) * dec(0.5, 0.09, 0.001) * 1.1
        return x * k
    if name == "fizz":
        n = noise(1.3, seed)
        gate = np.repeat(np.random.default_rng(seed + 5).uniform(0, 1, 260) ** 3, int(1.3 * SR) // 260 + 1)[: len(n)]
        return band(n * gate, 2500, 11000) * dec(1.3, 0.4) * 0.6
    if name == "whoosh":
        n = noise(0.55, seed)
        k = T(0.55) / 0.55
        return (band(n, 250, 900) * (1 - k) + band(n, 900, 4200) * k) * hann(0.55, 0.42) * 0.5
    if name == "swipe":
        return band(noise(0.26, seed), 1200, 5200) * hann(0.26, 0.35) * 0.3
    if name == "page":
        return band(noise(0.07, seed), 1800, 7000) * dec(0.07, 0.016, 0.001) * 0.5
    if name in ("bubbles", "stream", "flood"):
        d = a or 1
        r = np.random.default_rng(seed)
        x = np.zeros(int(d * SR) + SR)
        for _ in range(int(d * (26 if name != "flood" else 60))):
            f = r.uniform(420, 1500)
            L = r.uniform(0.03, 0.08)
            put(x, r.uniform(0, d - 0.1), sweep(f, f * r.uniform(1.2, 1.9), L) * dec(L, L / 3), r.uniform(0.03, 0.11))
        x = x[: int(d * SR)]
        if name != "bubbles":
            x = x + band(noise(d, seed + 1), 300, 1700 if name == "stream" else 2600) * (0.1 if name == "stream" else 0.3)
        return x * (hann(d, 0.75) if name == "flood" else np.minimum(1, np.minimum(T(d) / 0.15, (d - T(d)) / 0.3)))
    if name == "wide":
        return sweep(170, 620, 0.6) * hann(0.6, 0.6) * 0.22
    if name == "squeeze":
        return (sweep(640, 170, 0.62) + 0.3 * sweep(1280, 340, 0.62)) * hann(0.62, 0.3) * 0.2
    if name == "knock":
        x = sweep(230, 95, 0.16) * dec(0.16, 0.04, 0.001) * 0.42
        x[: int(0.03 * SR)] += band(noise(0.03, seed), 500, 3000) * dec(0.03, 0.006, 0.0005) * 0.5
        return x
    if name == "open":
        x = np.zeros(int(0.7 * SR))
        put(x, 0, sweep(260, 70, 0.3) * dec(0.3, 0.07, 0.001) * 0.5)
        put(x, 0.02, band(noise(0.6, seed), 400, 3500) * hann(0.6, 0.25) * 0.3)
        return x
    if name == "heat":
        t = T(a)
        k = t / a
        f = 160 + 620 * k ** 1.6
        x = np.sin(2 * np.pi * np.cumsum(f) / SR + 0.6 * np.sin(2 * np.pi * 7 * t)) * 0.1 * k + band(noise(a, seed), 1200, 7000) * 0.14 * k ** 2
        return x * np.minimum(1, (a - t) / 0.02)
    if name == "count":
        x = np.zeros(int((a + 0.2) * SR))
        n = 18
        for i in range(n):
            put(x, a * (1 - (1 - i / n) ** 1.7), pluck(520 + 34 * i, 0.09, 0.02), 0.13)
        return x
    if name == "click":
        x = np.zeros(int(0.12 * SR))
        for at, g in ((0, 0.8), (0.035, 0.5)):
            put(x, at, band(noise(0.03, seed), 900, 6500) * dec(0.03, 0.005, 0.0005), g)
        return x
    if name == "ding":
        return bell(SCALE[int(a or 0) % 10] * 2, 1.0) * 0.14
    if name == "win":
        x = np.zeros(int(1.5 * SR))
        for i, f in enumerate((523.25, 659.26, 783.99, 1046.5)):
            put(x, i * 0.075, pluck(f, 1.0, 0.28), 0.2)
            put(x, i * 0.075, bell(f * 2, 1.0), 0.05)
        return x
    if name == "fail":
        x = np.zeros(int(0.6 * SR))
        put(x, 0, pluck(311, 0.3, 0.1), 0.26)
        put(x, 0.13, pluck(233, 0.45, 0.14), 0.28)
        return x
    if name == "key":
        return (band(noise(0.05, seed), 700, 4500) * dec(0.05, 0.01, 0.0008) * 0.45)
    if name == "shutter":
        x = np.zeros(int(0.2 * SR))
        for at, g in ((0, 0.7), (0.07, 0.55)):
            put(x, at, band(noise(0.05, seed + int(at * 100)), 800, 7000) * dec(0.05, 0.012, 0.0008), g)
        return x
    if name == "zap":
        d = a or 0.4
        t = T(d)
        return band(noise(d, seed), 900, 8000) * (np.sin(2 * np.pi * 57 * t) > 0.2) * np.minimum(1, (d - t) / 0.1) * 0.32
    if name == "horn":
        t = T(0.7)
        return band(np.sign(np.sin(2 * np.pi * 185 * t)) + np.sign(np.sin(2 * np.pi * 233 * t)), 120, 2200) * np.minimum(1, np.minimum(t / 0.02, (0.7 - t) / 0.15)) * 0.12
    if name == "motor":
        d = a or 1
        t = T(d)
        f = 70 + 90 * np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.4)
        ph = 2 * np.pi * np.cumsum(f) / SR
        return band(sum(np.sin(ph * h) / h for h in range(1, 7)), 60, 1800) * np.minimum(1, np.minimum(t / 0.15, (d - t) / 0.2)) * 0.13
    if name == "clap":
        d = a or 1.6
        r = np.random.default_rng(seed)
        x = np.zeros(int(d * SR))
        for _ in range(int(d * 75)):
            put(x, r.uniform(0, d - 0.05), band(noise(0.03, int(r.integers(1e6))), 700, 4200) * dec(0.03, 0.007, 0.0008), r.uniform(0.05, 0.2))
        return x * np.minimum(1, np.minimum(T(d) / 0.2, (d - T(d)) / 0.6))
    raise SystemExit(f"noma'lum effekt: {name}")


def music(length, start, seed):
    """Sokin fon: marimba arpeji, bas va yengil shaker."""
    r = np.random.default_rng(seed)
    out = np.zeros((2, int(length * SR)))
    beat = 60 / 98
    root = [0, -2, 3, 5][seed % 4]                       # har bir video o'z tonida
    roads = [[(57, "m"), (53, "M"), (48, "M"), (55, "M")], [(48, "M"), (55, "M"), (57, "m"), (53, "M")], [(50, "m"), (55, "M"), (48, "M"), (57, "m")]]
    road = roads[(seed // 4) % 3]
    hz = lambda n: 440 * 2 ** ((n + root - 69) / 12)
    pats = [[0, 2, 1, 3, 2, 1, 3, 2], [0, 1, 2, 3, 2, 3, 1, 2], [0, 3, 2, 1, 3, 2, 1, 2]]
    pat = pats[(seed // 12) % 3]
    shaker = band(noise(0.05, 7), 5000, 12000) * dec(0.05, 0.012, 0.002)
    at, bar = start, 0
    while at < length:
        base, kind = road[(bar // 2) % 4]
        chord = [base, base + (3 if kind == "m" else 4), base + 7, base + 12]
        for i in range(8):
            if r.random() < 0.9:
                x = pluck(hz(chord[pat[i]] + 12), 0.7, 0.17)
                pan = 0.5 + 0.28 * np.sin(i * 1.3 + bar)
                for c, g in ((0, 1 - pan), (1, pan)):
                    put(out[c], at + i * beat / 2, x, 0.5 * g * (1.0 if i % 4 == 0 else 0.7))
        for i in (0, 2.5):
            t = T(beat * 1.6)
            x = np.sin(2 * np.pi * hz(base - 12) * t) * dec(beat * 1.6, 0.35, 0.02)
            for c in (0, 1):
                put(out[c], at + i * beat, x, 0.34)
        for i in range(8):
            for c in (0, 1):
                put(out[c], at + (i + (0.06 if i % 2 else 0)) * beat / 2, shaker, 0.1 if i % 2 else 0.05)
        at += beat * 4
        bar += 1
    t = np.arange(out.shape[1]) / SR
    return out * np.clip((t - start) / 1.2, 0, 1) * np.clip((length - t) / 2.2, 0, 1)


def loud(path):
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary:")[1]
    num = lambda key: float(log.split(key)[1].split()[0])
    return num("I:"), num("Peak:")


def save(path, x):
    y = (np.clip(x, -1, 1) * 32767).astype("<i2").T.tobytes()
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "s16le", "-ar", str(SR), "-ac", str(x.shape[0]), "-i", "-", str(path)], input=y, check=True)


def main(name, events, out):
    ev = json.loads(Path(events).read_text())
    n = int(ev["length"] * SR)
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "audio" / f"{name}.mp3"), "-f", "s16le", "-ar", str(SR), "-ac", "1", "-"], capture_output=True, check=True).stdout
    voice = np.zeros(n)
    v = np.frombuffer(raw, "<i2").astype(float) / 32768
    voice[: min(n, len(v))] = v[:n]
    tmp = Path(out).with_suffix(".tmp.wav")
    level = {}

    def gain(x, target):
        save(tmp, x)
        i, _ = loud(tmp)
        return x * 10 ** ((target - i) / 20)
    voice = gain(voice[None, :], -16.5)[0]
    seed = zlib.crc32(name.encode())
    bed = gain(music(ev["length"], ev.get("music", 0), seed % 36), ev.get("musicLevel", -33))
    sfx = np.zeros(n)
    for i, (at, kind, *arg) in enumerate(ev["sounds"]):
        put(sfx, at, fx(kind, arg[0] if arg else None, i + 1))
    mix = bed + (voice + sfx * 0.5)[None, :]
    mix = np.tanh(mix * 1.02) if np.abs(mix).max() > 0.95 else mix
    peak = np.abs(mix).max()
    if peak > 0.93:
        mix = mix * 0.93 / peak
    save(out, mix)
    tmp.unlink(missing_ok=True)
    print(name, "balandlik %.1f LUFS, cho'qqi %.1f dB" % loud(out))


if __name__ == "__main__":
    main(*sys.argv[1:4])
