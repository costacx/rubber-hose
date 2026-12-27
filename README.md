# Rubber Hose

**A 1930s cartoon animation skill for AI agents.** Arms and legs without bones, white gloves, big shoes, pie-cut eyes, a theatre painted with an airbrush, title cards, and a worn black and white film with its own little band. All in code: no image generator, no footage, no recorded music.

<p align="center"><img src="media/demo.webp" width="300" alt="A title card, a curtain that opens, and a robot with rubber arms and legs that dances, stretches its neck like chewing gum and winks"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A title card gives way to a curtain. A robot falls from above, lands like a cushion, and dances with one kick on each beat. In the second row its gauge goes too far: smoke comes out of its ears, and its neck stretches like chewing gum. It snaps back, a black circle closes on a wink, and the signature arrives.

## Install

```bash
npx skills add costacx/rubber-hose
```

Or copy `skills/rubber-hose/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the rubber-hose skill. Vertical 6-second cartoon for my bakery: a title card says "HOT DONUTS", a donut with arms and legs dances on a stage, and it ends with "fresh at 7 a.m.".

> Use the rubber-hose skill. Turn my product, a toolbox, into a 1930s character. It marches in, opens its lid, and the tools play music. End with my website. 10 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/rubber-hose/MANUAL.md).

## What it does

- **Rubber limbs** between any two points, with the bend you want.
- **A face for anything:** eyes that look, wink and close, a mouth that opens, brows. Put it on a donut, a car or a kettle.
- **Five gloves and a shoe** that go with everything.
- **Dance on the beat,** with squash and stretch that keep the volume.
- **A theatre:** patterned curtain, front curtain that opens, fringe, floor of boards, spotlight.
- **Title cards and iris** that opens and closes.
- **An old film:** grain, dust, scratches, trembling light and, if you want, sepia.
- **A band:** out-of-tune piano, tuba, brush, slide whistle and spring. You write the notes.

## Frames

| | | |
|---|---|---|
| ![The robot in the middle of a kick](media/frame-1.jpg) | ![The neck stretched like chewing gum](media/frame-2.jpg) | ![The signature](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/rubber-hose/scripts/requirements.txt
python3 skills/rubber-hose/scripts/capture.py skills/rubber-hose/assets sheet   # contact sheet
python3 skills/rubber-hose/scripts/capture.py skills/rubber-hose/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/rubber-hose/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.
