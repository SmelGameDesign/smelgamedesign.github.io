---
layout: ../../layouts/Project.astro
title: Weather Witch
summary: A pixel-art reaction game. A young witch walks through the forest at night, and you answer every change in the weather with the right spell. Coins from each run unlock cosmetic outfits from a gacha pool.
role: Solo project. Game direction, concept, feature planning, bug analysis, systems design, balancing, sound design (implementation AI-assisted)
tools: Godot 4.7 (GDScript), REAPER, Vital
timeframe: December 2026 (about 6 hours)
team: "1"
link: ""
image: /images/weather-witch.png
tags: [Reaction Game, Auto-Runner, Gacha, Godot]
order: 1
---

<div class="play-box">
  <button class="play-btn" onclick="if (matchMedia('(pointer: coarse)').matches) { location.href='/play/weather-witch/index.html'; return; } this.parentNode.innerHTML='<iframe src=&quot;/play/weather-witch/index.html&quot; title=&quot;Weather Witch&quot; allow=&quot;autoplay; fullscreen&quot; allowfullscreen></iframe>'; this.blur();">▶ Play in your browser</button>
  <p class="muted">About 45 MB, loads only after you click. Keys: <strong>E</strong> storm, <strong>Q</strong> rain, <strong>R</strong> sunshine. Click the game once so it gets your keyboard. On a phone it opens full page with touch buttons, upright or sideways.</p>
</div>

<video class="video" controls preload="none" poster="/weather-witch/poster.png" src="/weather-witch/gameplay.mp4"></video>

## The game

Weather Witch is first and foremost a **reaction game**. The witch walks on her own, and the weather keeps changing. Each kind of weather has exactly one answer:

| Weather | Key | Answer | If you're too slow |
|---|---|---|---|
| Thunderstorm | **E** | Raise the wand and drive the storm away | Lightning: 1 life per second |
| Rain | **Q** | Open the umbrella | After a short grace time: 1 life per second |
| Sunshine | **R** | Throw off the coat, she walks on in a summer dress | The heat costs 1 life per second |

When the sun sets, she conjures her coat back by herself. She has 5 lives.

<div class="gallery">
  <img src="/weather-witch/shots/03_storm_lightning.png" alt="Thunderstorm: lightning strikes next to the witch" />
  <img src="/weather-witch/shots/05_rain_umbrella.png" alt="Rain: the witch holds her umbrella" />
  <img src="/weather-witch/shots/06_sunshine_dress.png" alt="Sunshine: the witch walks on in a summer dress, her coat lies on the ground" />
  <img src="/weather-witch/shots/08_stage_up.png" alt="A new stage starts: bonus coins and one extra life" />
</div>

## Core loop

1. **Weather comes in.**
2. **React:** press the right key in time.
3. **Keep walking** and collect coins.
4. **Spend** the coins on outfits in the shop.

## Difficulty: endless, but with goals

- Every **30 seconds** a new **stage** starts: bonus coins and +1 life.
- Up to stage 6 the game speeds up: walking speed up to **2.2×**, weather changes up to **2.6×** as often, and the reaction windows shrink (rain 2.0 s → 0.9 s, storm 1.4 s → 1.1 s).
- The music speeds up with it (+2 % per stage).
- **Daily weather:** a second mode with one fixed weather sequence per day, the same for everyone. Your best run of the day can be copied as a short text to compare with friends.
- At game over you see your stage, your time and your record.
- A short **tutorial** introduces each kind of weather once and lights up the matching key.

I tested the balancing with a **bot** that plays with simulated reaction times and real lives:

| Reaction time | Result |
|---|---|
| 0.35 s | survives 4 minutes (stage 9) |
| 0.50 s | game over in stage 8 (~3:54) |
| 0.65 s | game over in stage 7 (~3:19) |

## Unlocking outfits (gacha)

One draw from the magic sack costs **10 coins**, and a run brings in about 28 coins per minute. There are **26 outfits** in four rarities. They are **purely cosmetic**: you wear them in the menu, in the wardrobe and while playing.

| Rarity | Chance | Outfits | Per outfit | Name language | Look |
|---|---|---|---|---|---|
| Common | 67.67 % | 10 | ~6.8 % | German | new colours for coat, hat, belt, hem |
| Rare | 27 % | 8 | ~3.4 % | Russian | + accent colour |
| Epic | 3.33 % | 5 | ~0.67 % | Chinese | + glowing accent |
| Legendary | 2 % | 3 | ~0.67 % | Japanese | + animation, e.g. a flame on the tip of the hat |

On average an Epic drops every 30 draws and a Legendary every 50. Duplicates can be drawn but count only once. The wardrobe shows "x / 26 outfits", and the draw sound grows with the rarity.

![All 26 outfits, named and coloured by rarity](/weather-witch/outfits.png)

<div class="gallery">
  <img src="/weather-witch/shots/12_shop_legendary.png" alt="The shop: a legendary outfit was drawn from the magic sack" />
  <img src="/weather-witch/shots/13_wardrobe.png" alt="The wardrobe: 4 of 26 outfits collected" />
</div>

## Design decisions

- **No downtime:** rain lasts only 2.5–4 seconds, so the game stays a reaction game and never turns into waiting.
- **One weather, one answer:** rain and thunderstorms never come at the same time. That way every mistake is readable: you pressed the wrong key or you were too late.
- **Fair heat:** sunshine only hurts while your hand is free. If you're holding the wand or the umbrella, the damage would be unavoidable, so it doesn't count.
- **Forgiving input:** if you press a key slightly too early, the game remembers it for 0.2 s and carries it out as soon as possible.
- **Endless with goals instead of levels:** a stage every 30 s gives the run a rhythm and small rewards without breaking it.
- **Rarity you can hear and read:** each rarity has its own name language, its own visual effect and its own draw sound.
- **Cosmetic only:** outfits never change the gameplay, so skill decides how far you get.

## Game feel

When the witch dies, she lights up, dissolves pixel by pixel from the feet up into rising sparks, and her empty hat falls to the ground. The effect keeps the colours of the outfit she is wearing. Around that: a day and night cycle with sunrise and sunset, a parallax forest, and a coat that flies off in an arc.

<div class="gallery">
  <img src="/weather-witch/shots/09_death_sparks.png" alt="The witch dissolves into rising sparks" />
  <img src="/weather-witch/shots/10_death_hat.png" alt="Only her empty hat is left on the ground" />
</div>

## Sound design

The game has a cozy retro sound: 34 sound effects and 2 music loops, all made for this project.

- **UI and gacha:** the draw sounds grow with each rarity (common → rare → epic → legendary, with a riser and a fanfare at the top).
- **Weather:** seamless loops for storm and rain, plus short stingers for sunrise and sunset.
- **Music:** a calm waltz for the menu (3/4, 84 BPM) and a light swing for the run (4/4, 112 BPM), built on the same motif.
- **Second version:** the first set was too sharp, so I had the melodic sounds replayed with the Vital synth and the high frequencies turned down.

<div class="audio-list">
  <figure>
    <figcaption><strong>GACHA DRAWS</strong> – common, rare, epic, legendary in a row</figcaption>
    <audio controls preload="none" src="/weather-witch/audio/gacha_draws_common_to_legendary.m4a"></audio>
  </figure>
  <figure>
    <figcaption><strong>MENU</strong> – a calm waltz, 3/4, 84 BPM</figcaption>
    <audio controls preload="none" src="/weather-witch/audio/music_menu.m4a"></audio>
  </figure>
  <figure>
    <figcaption><strong>RUN</strong> – light swing, 4/4, 112 BPM</figcaption>
    <audio controls preload="none" src="/weather-witch/audio/music_game.m4a"></audio>
  </figure>
  <figure>
    <figcaption><strong>STORM</strong> – seamless weather loop</figcaption>
    <audio controls preload="none" src="/weather-witch/audio/storm_loop.m4a"></audio>
  </figure>
  <figure>
    <figcaption><strong>RAIN</strong> – seamless weather loop</figcaption>
    <audio controls preload="none" src="/weather-witch/audio/rain_loop.m4a"></audio>
  </figure>
</div>

## Why Godot

**Godot lets me prototype fast.** Changes can be tested right away, and the game also runs directly in the browser, as you can try at the top of this page.

## What I learned / what I'd change

Weather Witch was my first own game, so I kept it small on purpose: a pixel-art auto-runner built from assets I already had. I learned that a simple core loop is enough to test a reward system like the outfit gacha. Next time I would plan the difficulty curve further ahead, because right now it stops rising after stage 6.

Open questions I would look at next: should a duplicate draw give some coins back? Should the shop show whether you already own an outfit?
