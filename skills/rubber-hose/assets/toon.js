// toon.js: ink, hoses, gloves, shoes, faces, a theatre and an old film. Units: a 720 x 1280 picture. Everything is grey.
const { sin, cos, PI, max, min, hypot, floor, round } = Math; let g = null, sd = 5, layers = {}; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
export const use = (c) => { g = c; };
export const K = '#0d0d0d', W = '#f1f1ee', L = '#c9c9c6', M = '#8f8f8c', D = '#4b4b49';   // black, white, light, middle, dark

// ---- ink ----
/** A path filled with a grey, with its black outline. lw: 0 for none */
export const shape = (d, c, lw = 5) => { const p = new Path2D(d); if (c) { g.fillStyle = c; g.fill(p); } if (lw) { g.strokeStyle = K; g.lineWidth = lw; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } };
export const line = (d, lw = 4, c = K) => { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; g.stroke(new Path2D(d)); };
/** White mark of light on something round */
export const shine = (d, lw = 5, a = 0.75) => { g.globalAlpha = a; line(d, lw, W); g.globalAlpha = 1; };
export const oval = (x, y, a, b = a, r = 0) => { const c = cos(r) * a, s = sin(r) * a; return `M${x - c} ${y - s}A${a} ${b} ${r * 180 / PI} 1 1 ${x + c} ${y + s}A${a} ${b} ${r * 180 / PI} 1 1 ${x - c} ${y - s}Z`; };
export const rect = (x, y, w, h) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
/** Everything drawn inside fn goes around (x, y), turned (r) and sized */
export const at = (x, y, fn, { r = 0, s = 1, sx = 1, sy = 1 } = {}) => { if (!s || !sx || !sy) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); fn(); g.restore(); };
/** Only what is inside the shape d can be seen */
export const inside = (d, fn) => { g.save(); g.clip(new Path2D(d)); fn(); g.restore(); };
/** Squash and stretch: k over 1 is taller and thinner, under 1 is shorter and fatter. The volume stays the same */
export const squash = (k) => ({ sy: k, sx: 1 / Math.sqrt(k) });
/** Something that does not change is drawn once, and then copied */
export const once = (name, fn) => { let c = layers[name]; if (!c) { const G = g; c = layers[name] = document.createElement('canvas'); c.width = G.canvas.width; c.height = G.canvas.height; g = c.getContext('2d'); g.scale(c.width / 720, c.width / 720); fn(); g = G; } g.drawImage(c, 0, 0, 720, 1280); };

// ---- the body ----
/** A limb without bones, from (x, y) to (X, Y). bend: how far it curves, to one side or the other. s: S shape */
export function hose(x, y, X, Y, bend = 60, { w = 38, s = 0, color = K } = {}) { const l = hypot(X - x, Y - y) || 1, nx = -(Y - y) / l, ny = (X - x) / l, p = (k, b) => `${(x + (X - x) * k + nx * b).toFixed(1)} ${(y + (Y - y) * k + ny * b).toFixed(1)}`, d = `M${x} ${y}C${p(0.28, bend * 1.33 + s)} ${p(0.72, bend * 1.33 - s)} ${X} ${Y}`; line(d, w, K); if (color !== K) line(d, w - 10, color); }
const HANDS = { open: [[-0.5, -0.12, 0.26], -1.25], wide: [[-0.7, -0.1, 0.5], -1.7], point: [[0, null, null], -1.0], thumb: [[null, null, null], -0.15], fist: [[null, null, null], null] };
/** White glove. (0, 0) is the wrist, and the fingers go up. pose: open, wide, point, thumb, fist. flip: -1 for the other hand */
export function glove(pose = 'open', flip = 1) {
  const [f, th] = HANDS[pose]; g.save(); g.scale(flip, 1); const F = f.map((a, i) => a === null ? null : [-20 + i * 20, -70, a, pose === 'point' ? 74 : 56 - Math.abs(i - 1) * 6]).filter(Boolean), all = th === null ? F : [[-26, -40, th, pose === 'thumb' ? 66 : 44], ...F], palm = oval(0, -46, 40, 42), cap = ([x, y, a, l]) => `M${x} ${y}Q${x + sin(a) * l * 0.6} ${y - cos(a) * l * 0.6} ${x + sin(a * 1.25) * l} ${y - cos(a * 1.25) * l}`;
  shape(palm, null, 10); for (const c of all) line(cap(c), 42); shape(palm, W, 0); for (const c of all) { line(cap(c), 42, K); line(cap(c), 32, W); } shape(palm, W, 0); shape(oval(0, -50, 34, 30), W, 0); f.forEach((a, i) => { if (a === null) line(`M${-24 + i * 20} -76Q${-14 + i * 20} -88 ${-4 + i * 20} -74V-56`, 4.5); }); if (f.every((a) => a !== null)) for (const x of [-14, 2, 18]) line(`M${x} -62Q${x + 2} -48 ${x + 1} -34`, 4.5); shape('M-34 -14Q-44 -14 -44 -2Q-44 12 -32 12H32Q44 12 44 -2Q44 -14 34 -14Q0 -4 -34 -14Z', W, 5); g.restore();
}
/** Big shoe. (0, 0) is the ankle, the toe goes to the right and the ground is at 78 */
export function shoe(color = M, flip = 1) { g.save(); g.scale(flip, 1); shape('M-40 6Q-54 50 -46 74H-8L4 66L22 74H132Q150 72 146 48Q136 8 84 8Q58 10 38 4Q20 -8 0 -8Q-30 -10 -40 6Z', color, 5); line('M-46 74H-8L4 66L22 74H132', 11); shine('M84 22Q116 22 128 40', 8); shape(oval(-4, 0, 38, 13), K, 0); line('M34 10Q30 30 38 46M52 12Q48 28 56 42', 4); g.restore(); }
function eye(x, y, a, b, cut, open, lx, ly) { if (open < 0.12) return line(`M${x - a - 10} ${y + 10}Q${x} ${y - 24} ${x + a + 10} ${y + 10}`, 7); const B = (b + 13) * open, o = oval(x, y + (b + 13) * (1 - open) * 0.6, a + 13, B); shape(o, W, 4.5); inside(o, () => { const X = x + 4 + lx * 9, Y = y + 8 + ly * 12; shape(oval(X, Y, a, b), K, 0); shape(`M${X} ${Y}L${X + cos(cut - 0.36) * 90} ${Y + sin(cut - 0.36) * 90}L${X + cos(cut + 0.36) * 90} ${Y + sin(cut + 0.36) * 90}Z`, W, 0); }); shape(o, null, 4.5); }
/** A face for anything. (0, 0) is the nose. eyes: [left, right], 1 open to 0 closed. look: [x, y], -1 to 1. mouth: 0 smile to 1 wide open. brows: up or down. sad: true */
export function face({ eyes = [1, 1], look = [0, 0], mouth = 0.8, brows = 0, sad = false, nose = true } = {}) {
  eye(-42, -44, 21, 38, -0.75, eyes[0], ...look); eye(40, -46, 23, 41, -0.75, eyes[1], ...look); const b = -brows * 12; line(`M-82 ${-108 + b}Q-56 ${-126 + b} -26 ${-110 + b}`, 7); line(`M20 ${-112 + b}Q50 ${-130 + b} 80 ${-110 + b}`, 7);
  if (sad) line('M-46 58Q0 22 48 56', 7); else if (mouth < 0.1) line('M-76 12Q4 62 82 8', 7); else { const y = 22 + 62 * mouth, m = `M-78 12Q0 38 84 6Q${86 - 4 * mouth} ${y} 14 ${y + 2}Q${-62 - 4 * mouth} ${y} -78 12Z`; shape(m, K, 5); inside(m, () => { shape(`M-34 ${y + 8}Q-36 ${y - 30} -2 ${y - 24}Q10 ${y - 38} 30 ${y - 30}Q58 ${y - 24} 50 ${y + 12}Z`, M, 4); line(`M2 ${y - 24}Q6 ${y - 12} 4 ${y - 4}`, 4); shape('M-84 6Q0 36 90 2L90 20Q0 54 -84 26Z', W, 4); for (const x of [-44, -12, 22, 54]) line(`M${x} 12V46`, 3.4); }); shape(m, null, 5.5); }
  if (!sad) line('M-90 8Q-80 4 -72 16M78 10Q86 -4 96 4', 5); if (nose) { shape(oval(0, 0, 15, 11), K, 0); shine('M-6 -4Q-2 -8 4 -6', 4); }
}
/** Lines of movement around (x, y). a: direction, in radians */
export const swish = (x, y, r, a, { n = 2, wide = 0.5 } = {}) => { for (let i = 0; i < n; i++) { const q = r + i * 24, k = wide * (1 - i * 0.12); line(`M${x + cos(a - k) * q} ${y + sin(a - k) * q}A${q} ${q} 0 0 1 ${x + cos(a + k) * q} ${y + sin(a + k) * q}`, 4.5); } };
/** Puff of smoke. k: 0 to 1, from its birth to its end */
export const puff = (x, y, k, size = 40) => { if (k <= 0 || k >= 1) return; const s = size * (0.5 + k * 0.7); g.save(); g.globalAlpha = min(1, 3 * (1 - k)); for (const lw of [10, 0]) for (const [a, b, q] of [[-0.5, 0.1, 0.5], [0.45, 0.15, 0.48], [0, -0.3, 0.6], [0, 0.25, 0.5]]) shape(oval(x + a * s, y + b * s, q * s), lw ? null : W, lw); g.restore(); };
export const note = (x, y, two = false, { r = 0, s = 1 } = {}) => at(x, y, () => { shape(oval(0, 0, 15, 11, -0.4), K, 0); line('M13 -4V-62', 6); if (two) { shape(oval(48, -8, 15, 11, -0.4), K, 0); line('M61 -12V-70', 6); line('M13 -60L61 -68', 13); } else line('M13 -62Q20 -40 38 -34', 7); }, { r, s });

// ---- the theatre, painted with an airbrush ----
const FOLDS = [-40, 60, 148, 262, 352, 470, 556, 664, 780];
function cloth(from, to, bottom, dark, swirls) { const q = g.createLinearGradient(0, 0, 0, bottom); q.addColorStop(0, dark ? '#3c3c3a' : '#5c5c5a'); q.addColorStop(1, dark ? '#6e6e6b' : '#9b9b98'); for (let i = from; i < to; i++) { const a = FOLDS[i], b = FOLDS[i + 1], z = g.createLinearGradient(a, 0, b, 0), e = bottom + 14 * (i % 2), d = `M${a} -10H${b}V${e}Q${(a + b) / 2} ${e + 30} ${a} ${e}Z`; shape(d, q, 0); for (const [k, c] of [[0, 'rgba(20,20,20,.7)'], [0.16, 'rgba(60,60,60,.1)'], [0.45, `rgba(235,235,230,${dark ? 0.28 : 0.42})`], [0.8, 'rgba(70,70,70,.12)'], [1, 'rgba(20,20,20,.62)']]) z.addColorStop(k, c); shape(d, z, 0);
    if (swirls) inside(`M${a + 8} -10H${b - 8}V${e}H${a + 8}Z`, () => { for (let y = 30; y < bottom; y += 108) at((a + b) / 2 + 10 * sin(y), y + 46 * (i % 2), () => { g.globalAlpha = 0.32; for (const s of [-1, 1]) { let p = 'M0 40'; for (let k = 0; k <= 26; k++) { const t = k / 26 * PI * 3.4, r = 27 * (1 - k / 30); p += `L${s * (26 - r * cos(t))} ${-r * sin(t)}`; } line(p, 3, '#2a2a2a'); } line('M0 52Q-4 20 0 -34', 3, '#2a2a2a'); shape(oval(0, -40, 5, 9), '#2a2a2a', 0); g.globalAlpha = 1; }); }); } }
/** Back curtain, floor of boards and spotlight */
export const stageSet = () => once('set', () => { g.filter = 'blur(1.4px)'; cloth(0, 8, 896, false, true); const f = g.createLinearGradient(0, 890, 0, 1280); f.addColorStop(0, '#757572'); f.addColorStop(1, '#c4c4c0'); shape('M-10 912H730V1290H-10Z', f, 0); g.globalAlpha = 0.35; for (let i = -9; i < 10; i++) line(`M${360 + i * 62} 912L${360 + i * 150} 1290`, 3, '#333'); g.globalAlpha = 0.5; line('M-10 913H730', 6, '#222'); g.globalAlpha = 1; g.filter = 'none'; const s = g.createRadialGradient(360, 700, 120, 360, 700, 640); s.addColorStop(0, 'rgba(255,255,250,.4)'); s.addColorStop(0.55, 'rgba(255,255,250,.1)'); s.addColorStop(1, 'rgba(0,0,0,.5)'); shape(rect(0, 0, 720, 1280), s, 0); g.globalAlpha = 0.45; shape(oval(370, 1120, 330, 74), W, 0); g.globalAlpha = 1; });
/** Shadow on the floor. k: 1 on the ground, less when the character jumps */
export const shade = (x, y, w, k = 1) => { g.globalAlpha = 0.4 * k; shape(oval(x, y, w * (0.6 + 0.4 * k), 24 * k + 2), K, 0); g.globalAlpha = 1; };
/** Front curtain. k: 0 closed to 1 open */
export const curtain = (k) => { if (k >= 1) return; for (const s of [0, 1]) { g.save(); g.beginPath(); g.rect(s ? 360 : -10, -10, 370, 1300); if (k <= 0) g.clip(); const z = 1 - 0.94 * k; if (s) { g.translate(720, 0); g.scale(z, 1); g.translate(-720, 0); } else g.scale(z, 1); g.beginPath(); g.rect(s ? 360 : -10, -10, 370, 1300); g.clip(); once('front', () => cloth(0, 8, 1216, true, false)); g.restore(); if (k > 0) { const x = s ? 720 - 360 * z : 360 * z; line(`M${x} -10V1228`, 5); } } };
/** The top of the theatre, with its fringe */
export const valance = () => once('valance', () => { for (let i = 0; i < 4; i++) { const x = i * 190 - 20, z = g.createRadialGradient(x + 95, 20, 10, x + 95, 40, 130); z.addColorStop(0, '#8b8b88'); z.addColorStop(1, '#30302f'); shape(`M${x} -10H${x + 190}V64Q${x + 95} 156 ${x} 64Z`, z, 5); for (const k of [0.3, 0.6]) line(`M${x + 8} ${20 * k}Q${x + 95} ${64 + 80 * k} ${x + 182} ${20 * k}`, 3); for (let k = 0; k <= 16; k++) { const u = k / 16, X = x + 190 * u, Y = 64 + 184 * u * (1 - u); line(`M${X} ${Y}V${Y + 20}`, 6, K); line(`M${X} ${Y + 2}V${Y + 18}`, 2.4, L); } } });

// ---- words ----
/** Lettering. wave: how much the letters jump, k: which one is up now */
export function word(s, x, y, size, { color = W, edge = 0, wave = 0, k = 0, space = 0 } = {}) { g.save(); g.font = `${size}px Limelight`; g.textAlign = 'left'; g.lineJoin = 'round'; const w = [...s].map((c) => g.measureText(c).width + space); let X = x - (w.reduce((a, b) => a + b, 0) - space) / 2; [...s].forEach((c, i) => { const Y = y - wave * max(0, sin((k - i * 0.16) * PI * 2)); if (edge) { g.strokeStyle = K; g.lineWidth = edge * 2; g.strokeText(c, X, Y); g.fillStyle = K; g.fillText(c, X + edge * 0.8, Y + edge); } g.fillStyle = color; g.fillText(c, X, Y); X += w[i]; }); g.restore(); }
/** Title card of the silent films */
export const card = () => once('card', () => { const z = g.createRadialGradient(360, 620, 60, 360, 640, 760); z.addColorStop(0, '#3a3a38'); z.addColorStop(1, '#0c0c0c'); shape(rect(0, 0, 720, 1280), z, 0); for (const [m, w] of [[64, 6], [80, 2.4]]) line(`M${m + 50} ${m}H${670 - m}Q${670 - m} ${m + 50} ${720 - m} ${m + 50}V${1230 - m}Q${670 - m} ${1230 - m} ${670 - m} ${1280 - m}H${m + 50}Q${m + 50} ${1230 - m} ${m} ${1230 - m}V${m + 50}Q${m + 50} ${m + 50} ${m + 50} ${m}Z`, w, L); for (const y of [430, 850]) for (const s of [-1, 1]) { let p = `M${360 + s * 26} ${y}H${360 + s * 150}`; for (let k = 0; k <= 30; k++) { const t = k / 30 * PI * 3, r = 22 * (1 - k / 36); p += `L${360 + s * (150 + r * sin(t))} ${y - 22 + r * cos(t)}`; } line(p, 4, L); shape(`M360 ${y - 13}L373 ${y}L360 ${y + 13}L347 ${y}Z`, L, 0); } });
/** Black everywhere, but for a circle */
export const iris = (x, y, r) => { g.fillStyle = K; g.beginPath(); g.rect(-20, -20, 760, 1320); if (r > 0.5) g.arc(x, y, r, 0, PI * 2, true); g.fill(); };

// ---- the film ----
let dust = null;
/** Grain, dust, scratches, light that trembles and dark corners. n: number of the picture. old: 0 new to 1 very old. sepia: 0 to 1 */
export function film(n, { old = 1, sepia = 0 } = {}) {
  const c = g.canvas; dust ||= many(4, (q) => { const d = document.createElement('canvas'); d.width = c.width; d.height = c.height; const x = d.getContext('2d'); x.scale(c.width / 720, c.width / 720); sd = 9 + q * 101; for (let i = 0; i < 24000; i++) { x.fillStyle = R() < 0.5 ? `rgba(255,255,255,${R() * 0.12})` : `rgba(0,0,0,${R() * 0.13})`; x.fillRect(R() * 720, R() * 1280, 1 + R() * 1.4, 1 + R() * 1.4); } const v = x.createRadialGradient(360, 640, 380, 360, 640, 800); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.76)'); x.fillStyle = v; x.fillRect(0, 0, 720, 1280); return d; });
  sd = 1 + (n * 7919) % 99991; for (let i = 0; i < 5; i++) R(); const f = (R() - 0.5) * 0.1 * old; g.fillStyle = f > 0 ? `rgba(255,255,255,${f})` : `rgba(0,0,0,${-f * 1.6})`; g.fillRect(-20, -20, 760, 1320); g.globalAlpha = 0.4 + 0.6 * old; g.drawImage(dust[n % 4], 0, 0, 720, 1280); g.globalAlpha = 1;
  const X = 150 + 420 * ((floor(n / 17) * 0.618) % 1); if (floor(n / 17) % 3) { g.globalAlpha = 0.34 * old; line(`M${X + R() * 3} -10Q${X - 2} 600 ${X + 3 * R()} 1290`, 1.3, W); } g.globalAlpha = 0.75 * old; for (let i = 0; i < 11 * old; i++) { const x = R() * 720, y = R() * 1280; line(`M${x} ${y}q${R() * 12 - 6} ${R() * 10} ${R() * 18 - 9} ${R() * 12}`, 1.5, R() < 0.6 ? W : K); } if (R() < 0.12 * old) shape(oval(R() * 720, R() * 1280, 5 + 9 * R(), 4 + 6 * R(), R() * 3), R() < 0.5 ? W : K, 0); g.globalAlpha = 1;
  if (sepia) { g.save(); g.globalCompositeOperation = 'color'; g.globalAlpha = sepia; g.fillStyle = '#a87b45'; g.fillRect(-20, -20, 760, 1320); g.restore(); } g.fillStyle = '#050505'; g.fill(new Path2D('M-20 -20H740V1300H-20ZM22 60V1220Q22 1258 60 1258H660Q698 1258 698 1220V60Q698 22 660 22H60Q22 22 22 60Z'), 'evenodd');
}
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));
