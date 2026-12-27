"""Small synthesised effects and band: pop, thud, whoosh, scratch, bell, chime, tick, wave, blip, ring, slide, boing, piano, tuba, brush, film.
   An event is [second, kind, volume]. piano and tuba need a note too: [second, 'piano', volume, 60] is middle C."""
import numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 44100
def band(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def tone(f, d, k, h=(1,)): t = np.arange(int(d * SR)) / SR; return sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(h)) * np.exp(-t * k) * np.minimum(1, t * 400)
def make(kind, g, note=60):
    N = lambda d: g.standard_normal(int(d * SR)); T = lambda d: np.arange(int(d * SR)) / SR; arc = lambda d: np.sin(np.pi * T(d) / d)
    if kind == 'piano': f = 440 * 2 ** ((note - 69) / 12); return .22 * (tone(f * .997, .8, 6, (1, .55, .3, .2, .1)) + tone(f * 1.004, .8, 7, (1, .5, .35, .1)))   # two strings, a little out of tune
    if kind == 'tuba': f = 440 * 2 ** ((note - 69) / 12); t = T(.3); return .5 * np.tanh(1.6 * (np.sin(2 * np.pi * f * t) + .5 * np.sin(4 * np.pi * f * t) + .3 * np.sin(6 * np.pi * f * t))) * np.minimum(1, t * 60) * np.exp(-t * 7)
    if kind == 'brush': return .35 * band(N(.09), 3000, 8000) * np.exp(-T(.09) * 45)
    if kind == 'slide': t = T(.6); return .4 * np.sin(2 * np.pi * np.cumsum(380 * 2 ** (1.7 * t / .6) * (1 + .012 * np.sin(2 * np.pi * 7 * t))) / SR) * arc(.6) ** .4
    if kind == 'boing': t = T(.8); return .6 * np.sin(2 * np.pi * np.cumsum(150 + 90 * np.sin(2 * np.pi * 11 * t) * np.exp(-t * 4)) / SR) * np.exp(-t * 4.5)
    if kind == 'thud': t = T(.3); return np.sin(2 * np.pi * np.cumsum(55 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 16)
    if kind == 'whoosh': return 1.3 * band(N(.7), 250, 1400) * arc(.7) ** 2
    if kind == 'scratch': return .9 * band(N(.35), 1500, 5000) * arc(.35) * (.5 + .5 * np.sin(T(.35) * 150))
    if kind == 'bell': return .5 * tone(660, 1.4, 3.2, (1, .5, .2, .25))
    if kind == 'chime':
        y = np.zeros(int(1.6 * SR))
        for i, f in enumerate((523, 659, 784, 1047)): s = .3 * tone(f, 1., 4, (1, .3)); j = int(i * .11 * SR); y[j:j + len(s)] += s
        return y
    if kind == 'tick': return .5 * band(N(.05), 1800, 6000) * np.exp(-T(.05) * 90)
    if kind == 'wave': return 1.2 * band(N(2.2), 200, 1100) * arc(2.2) ** 2
    if kind == 'blip': t = T(.14); return .28 * np.sign(np.sin(2 * np.pi * np.where(t < .06, 880, 1320) * t)) * np.exp(-t * 12)
    if kind == 'ring': t = T(.8); return .4 * (np.sin(2 * np.pi * 880 * t) + np.sin(2 * np.pi * 1108 * t)) * (np.sin(2 * np.pi * 22 * t) > 0) * arc(.8)
    t = T(.12); return .6 * np.sin(2 * np.pi * np.cumsum(280 + 450 * t / .12) / SR) * np.exp(-t * 36) * np.minimum(1, t * 600)
def mix(events, dur, out, level=.45):
    g = np.random.default_rng(3); y = np.zeros(int(dur * SR)); film = 0
    for e in events:
        if e[1] == 'film': film = e[2]; continue
        s = make(e[1], g, *e[3:4]) * (e[2] if len(e) > 2 else 1); i = int(e[0] * SR); s = s[:max(0, len(y) - i)]; y[i:i + len(s)] += s
    if film:   # an old soundtrack: narrow, with hiss and crackle. ['film'] volume: 0 to 1
        y = band(y, 220, 3800); y = np.tanh(3.2 * y / max(1e-6, abs(y).max())); c = np.zeros(len(y)); k = g.integers(0, len(y), int(dur * 34)); c[k] = g.uniform(-1, 1, len(k)) ** 3; y += film * (.012 * band(g.standard_normal(len(y)), 400, 5000) + .5 * band(c, 700, 6000))
    y = y / max(1e-6, abs(y).max()) * (.8 if film else level); k = int(.15 * SR); y[-k:] *= np.linspace(1, 0, k)
    with wave.open(out, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes())
