// stage.js: the projector, the clock and the capture hook.
import { use, film } from './toon.js';
// The picture is 720 x 1280 units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
export const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;

/** Where we are in the music: n is the number of the beat, u goes from 0 to 1 inside it, and hop goes down on the beat and up in the middle */
export const beat = (t, start = 0, long = 0.5) => { const p = Math.max(0, (t - start) / long), n = Math.floor(p + 1e-6), u = Math.max(0, p - n); return { n, u, hop: Math.sin(u * Math.PI) }; };
/** A spring that stops little by little: from 1 to 0, going past it */
export const spring = (t, start, { speed = 3.2, stop = 4 } = {}) => t < start ? 1 : Math.cos((t - start) * speed * Math.PI * 2) * Math.exp(-(t - start) * stop);

/** draw(t) draws one picture. poses: pictures per second. old: 0 to 1, how worn the film is. sepia: 0 to 1 */
export async function run({ draw: picture, dur = 8, poses = 12, sounds = [], old = 1, sepia = 0 }) {
  const f = new FontFace('Limelight', "url('./limelight-latin-400-normal.woff2')"); document.fonts.add(await f.load());
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || '1080x1920').split('x').map(Number), S = w / 720, cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = w; cv.height = h; document.body.appendChild(cv);
  let t = 0, pose = -1, drawn = -2; const step = () => { const i = Math.floor(t * poses + 1e-4); if (i === pose) return 0; pose = i; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; use(g); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#050505'; g.fillRect(0, 0, w, h); const x = 1.6 * old * Math.sin(pose * 2.4), y = 2.2 * old * Math.sin(pose * 1.7 + 1); g.setTransform(S, 0, 0, S, x * S, y * S); picture(pose / poses); g.setTransform(S, 0, 0, S, 0, 0); film(pose, { old, sepia }); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
