// donut.js: second example. A donut with gloves dances on a stage. Copy it over assets/scene.js to see it.
import { run, ease, ramp, pop, beat } from './stage.js';
import { shape, line, shine, oval, at, squash, hose, glove, shoe, face, puff, stageSet, shade, valance, word, card, iris, K, W, L, M, D } from './toon.js';

// 1. the character: any thing with a face, two arms and two legs. (0, 0) is its middle
function donut({ n, u, hop }) {
  const side = n % 2 ? 1 : -1, foot = (s) => s === side ? [s * (90 + 70 * hop), 330 - 90 * hop, -0.5 * hop] : [s * 80, 330, 0];
  for (const s of [-1, 1]) { const [x, y, r] = foot(s); hose(s * 60, 130, x, y, -s * 40, { w: 34 }); at(x, y, () => shoe(M, s), { r: r * s }); }
  hose(-170, 10, -270, 90 - 160 * (side > 0 ? hop : 0), 50, { w: 32 }); at(-270, 90 - 160 * (side > 0 ? hop : 0), () => glove('wide'), { r: side > 0 ? -0.5 : -1.5 });
  at(0, 0, () => {
    shape(oval(0, 0, 196, 180), M, 6); shape('M-184 -10Q-196 -166 0 -170Q196 -166 184 -10Q176 50 140 30Q112 10 96 56Q74 96 46 56Q20 24 -10 66Q-44 104 -70 56Q-92 16 -124 48Q-168 70 -184 -10Z', W, 6);   // dough and icing
    for (const [x, y, r] of [[-140, -60, 0.5], [-110, -120, 1.2], [-20, -148, 0.1], [70, -140, 0.9], [130, -92, 2], [152, -30, 0.4], [-160, 0, 1.4]]) at(x, y, () => line('M-12 0H12', 11, D), { r });
    shine('M-150 90Q-110 146 -40 160', 9); at(0, -6, () => face({ mouth: 0.3 + 0.7 * hop, brows: hop, look: [side * 0.8 * hop, 0] }), { s: 0.95 });
  }, { ...squash(0.94 + 0.1 * hop), r: 0.08 * side * hop });
  hose(170, 10, 270, 90 - 160 * (side < 0 ? hop : 0), -50, { w: 32 }); at(270, 90 - 160 * (side < 0 ? hop : 0), () => glove('wide', -1), { r: side < 0 ? 0.5 : 1.5 });
}
// 2. the film: a card, the dance, and the iris
function draw(t) {
  if (t < 1) { card(); word('HOT', 360, 610, 130, { edge: 5, wave: 14, k: t }); word('DONUTS', 360, 750, 112, { edge: 5, wave: 14, k: t + 0.5 }); return iris(360, 640, 900 * (1 - ease(ramp(t, 0.8, 0.2)))); }
  const b = beat(t, 1.25), x = 360, y = 793 - 26 * b.hop; stageSet(); shade(x, 1130, 200, 1 - 0.3 * b.hop); at(x, y, () => donut(b), { s: 0.82 * pop(t, 1, 0.25) }); if (b.u < 0.5) for (const s of [-1, 1]) puff(x + s * (170 + 80 * b.u), 1110, b.u * 2, 34); valance();
  iris(360, 740, 900 * ease(ramp(t, 1, 0.25)) - 610 * ease(ramp(t, 4, 0.4))); const k = pop(t, 4.4, 0.3); if (k) at(360, 1160, () => word('fresh at 7 a.m.', 0, 0, 74), { s: k });
}
// 3. the band: tuba on the beat, piano off the beat, and the tune on top. [second, 'piano', volume, note]
const tune = [76, 79, 84, 79, 81, 77, 79, 76, 74, 79, 84], sounds = [[0, 'film', 0.8], [0.1, 'ring', 0.4]];
for (let i = 0; i < 7; i++) sounds.push([1.25 + i / 2, 'tuba', 0.8, i % 2 ? 43 : 48], [1.5 + i / 2, 'piano', 0.5, 64], [1.5 + i / 2, 'piano', 0.5, 67], [1.5 + i / 2, 'brush', 0.6]);
tune.forEach((n, i) => sounds.push([1.25 + i * 0.25, 'piano', 1, n])); sounds.push([4.4, 'boing', 0.7]);
run({ draw, dur: 5.5, sounds });
