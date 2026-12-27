# Mini manual

## 1. Make your first cartoon

Copy the `assets` folder, and replace `scene.js` with this:

```js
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
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.5 1.5 2 5.2`. Render it, with its music: `python3 scripts/capture.py FOLDER video`.

The picture is always 720 wide and 1280 tall, with (0, 0) at the top left. Shapes are SVG paths. Angles are in radians.

## 2. The tools

**The body**

| Tool | What it does |
|---|---|
| `hose(x, y, X, Y, bend, {w, s, color})` | arm or leg from one point to another. `bend`: how much it curves, positive or negative for each side. `s`: S shape |
| `glove(pose, flip)` | `open`, `wide`, `point`, `thumb`, `fist`. The wrist is at (0, 0) and the fingers go up |
| `shoe(color, flip)` | the ankle is at (0, 0) and the sole at 78. `flip` -1: the toe to the left |
| `face({eyes, look, mouth, brows, sad, nose})` | the nose is at (0, 0). `eyes: [1, 0]` is a wink. `mouth`: 0 smile to 1 wide open |
| `squash(k)` | put it in `at`: `at(x, y, draw, { ...squash(0.7) })` |

**Ink**

| Tool | What it does |
|---|---|
| `shape(d, grey, width)` | a path with its outline |
| `line(d, width, grey)` | stroke |
| `shine(d, width)` | mark of light |
| `oval(x, y, a, b, turn)`, `rect(x, y, w, h)` | they give you a path |
| `swish(x, y, r, angle, {n})` | lines of movement |
| `puff(x, y, k, size)` | smoke or dust. `k`: 0 to 1, its life |
| `note(x, y, two, {r, s})` | musical note |
| `at(x, y, () => { … }, {r, s, sx, sy})` | everything inside goes around (x, y), turned and sized |

**The theatre**

| Tool | What it does |
|---|---|
| `stageSet()` | back curtain, floor and spotlight |
| `curtain(k)` | front curtain, 0 closed to 1 open |
| `valance()` | the top, with its fringe. Draw it last |
| `shade(x, y, width, k)` | shadow on the floor. Smaller when the character jumps |
| `card()` | title card |
| `word(text, x, y, size, {color, edge, wave, k})` | lettering. `wave`: how high the letters jump |
| `iris(x, y, r)` | black, but for a circle |
| `once('name', () => { … })` | your own scenery, drawn only once. Give each one its name |

**Greys:** `K` black, `D` dark, `M` middle, `L` light, `W` white

**Time:** `beat(t, start, seconds)` gives `{ n, u, hop }` · `spring(t, start)` goes from 1 to 0, trembling · `ramp`, `ease` and `pop` go from 0 to 1 · `mix(a, b, k)` goes from one value to another

In `run()`, `old: 0.4` gives a cleaner film, and `sepia: 0.6` a brown one.

## 3. The band

Each sound is `[second, type, volume, note]`.

| Type | Use |
|---|---|
| `piano`, with a note | the tune, and chords off the beat |
| `tuba`, with a note | one low note on each beat |
| `brush` | the off beat |
| `slide` | something stretches or goes up |
| `boing` | something snaps or bounces |
| `thud`, `pop`, `ring`, `blip`, `whoosh`, `bell` | falls, surprises, telephones |
| `film` | hiss and crackle in the whole film: `[0, 'film', 0.8]` |

Notes are numbers: 60 is middle C, 62 D, 64 E, 65 F, 67 G, 69 A, 71 B, 72 the next C. A happy bass is 48 and 43, one after the other. For a sad one, use 45 and 40.

## 4. Turn things into characters

| Subject | Body | The joke |
|---|---|---|
| Coffee pot | the pot, its spout is the nose | it pours itself a cup, and shakes |
| Car | the front, the headlights are the eyes | it scratches a flea with one wheel |
| House | the front, the door is the mouth | it sneezes, and all the windows open |
| Tooth | the tooth | it polishes itself until it blinds the camera |
| Telephone | the base, the receiver is a hat | it rings so much that the hat flies |
| Laptop | the screen | it types on itself, and laughs |

Hide the nose with `nose: false` when the thing already has one.

## 5. Prompts to copy

**A bakery**
> Use the rubber-hose skill. Vertical 6-second cartoon for my bakery: a title card says "HOT DONUTS", a donut with arms and legs dances on a stage, and it ends with "fresh at 7 a.m.".

**A hardware shop**
> Use the rubber-hose skill. Turn my product, a toolbox, into a 1930s character. It marches in, opens its lid, and the tools play music. End with my website. 10 seconds, 1080x1920.

**A dental clinic**
> Use the rubber-hose skill. A sad tooth walks in slowly, a toothbrush arrives dancing, and the tooth ends up shining. Title cards: "OH, NO!" and "THAT'S BETTER!".

**A mechanic**
> Use the rubber-hose skill. An old car coughs smoke on the beat, a big glove winds it up, and it leaves the stage dancing. Sepia film.

**A still**
> Use the rubber-hose skill. One vertical poster: a coffee pot with gloves leaning on the word "OPEN", spotlight and curtain behind.

To correct a result, name the part and the change: "more bend in the arms", "bigger shoes", "slower dance", "less dust in the film".

## 6. If it does not look right

| You see | Do this |
|---|---|
| A modern vector mascot | Bigger eyes, black limbs, thicker outline, and never still |
| Arms like sticks | More `bend`, and hands closer to the body |
| It floats | Its shoes must end at the same height, and it needs `shade` |
| The dance feels late | The body is lowest exactly on the beat. Check that `start` is the same in `beat` and in the music |
| The arm crosses the body | Change the sign of `bend` |
| It is hard to see | Less grey: white body, dark scenery, or the opposite |
| The music sounds wrong | Tuba and chords must share notes: 48 with 64 and 67, 43 with 62 and 67 |
| It looks like a famous character | Change the shape of the head and the clothes. Start from the object, not from an animal |
