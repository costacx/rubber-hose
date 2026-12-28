---
name: rubber-hose
description: >-
  Builds 1930s-style black and white cartoons in code: characters with rubber arms and legs, white gloves, pie-cut eyes,
  a painted theatre, title cards, iris wipes, worn film and a small synthesised band, exported as MP4 (vertical 9:16 or
  any size). Use when something should look like a vintage cartoon, rubber hose or old silent animation, or when a
  product should become a retro mascot that dances, or when the user asks for dibujos animados antiguos o de los años 30.
  Not for modern cartoons, anime, or copies of existing characters.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Rubber Hose

In these cartoons **nobody has bones, everything is alive, and all of it moves to the music**. `assets/toon.js` has the body parts, the theatre and the film, `assets/stage.js` the projector and the beat, and `assets/scene.js` a finished example.

Answer, and write the title cards, in the user's language.

## The seven rules

1. **One simple shape for the body:** a barrel, a ball, a box. The limbs and the face do the rest.
2. **Nothing is ever still.** Even while it waits, the character goes up and down with the beat.
3. **No elbows and no knees.** A limb is one curve from the shoulder to the hand. Change the bend, never break it.
4. **Black limbs, white gloves, one outline of 5.** Greys only for the body, the shoes and the scenery.
5. **Soft scenery, hard character.** The background is painted and slightly blurred. The character is ink.
6. **Squash before, stretch during, squash after.** When it gets taller it gets thinner.
7. **One joke.** Something stretches, explodes, melts or comes alive, and then everything goes back to normal.

## Steps

1. **Turn the subject into a character.** Which part is the body? Where is the face? What does it do that only that thing can do?
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Write the music first:** a beat of 0.5 seconds, tuba on the beat, piano off the beat, and a tune of your own on top. All the action lands on those numbers.
4. **Draw the character as a function of its pose:** where the hands and feet are, how tall it is, where it looks. Order: legs, back arm, body, face, front arm.
5. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with its music. Watch it, and listen to it, before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/donut.js` is a second, shorter scene.

## How it moves

- **`beat(t, start, 0.5)`** gives the number of the beat and `hop`, from 0 on the beat to 1 in the middle. The body is lowest on the beat.
- **Kick:** even beats to one side, odd beats to the other. The other foot stays on the floor.
- **Hands** go against the feet, and turn a little late.
- **Land** with `squash(0.68)` for two pictures, then `spring()`.
- **Before a big thing, wait:** a tremble of half a second.
- **Cuts** are irises or title cards. The camera does not move.

## Before rendering

- [ ] The silhouette alone says what the character is.
- [ ] Both hands and both feet are inside the picture.
- [ ] Every hit has its sound, on the same number.
- [ ] The title card stays long enough to be read twice.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Copy existing characters, or get close to them: no round black ears, no black body in shorts with two buttons, no sailor, no known cat, rabbit or flapper. If somebody would say a name, change it.
- Repeat the racial stereotypes of those years: no black faces with wide white mouths, and no jokes about peoples or accents.
- Use known songs, even old ones, unless the user has the rights. Write a tune.
- Say that the film is a real one of the 1930s.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
