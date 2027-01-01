---
layout: ../../layouts/Project.astro
title: Weather Witch
question: "How well can AI support me in building a prototype?"
answer: "The basic mechanics went well. AI needed the most help with the art. Through iterations I could explain what I had in mind, and we worked it out step by step."
summary: A pixel-art reaction game. A young witch walks through the forest, and you answer every change in the weather with the right spell. Coins from each run unlock cosmetic outfits from a gacha pool.
role: Solo project. Game direction, concept, feature planning, bug analysis, systems design, balancing, sound design (implementation AI-assisted)
tools: Godot 4.7 (GDScript), REAPER, Vital
timeframe: December 2026 (about 6 hours)
team: "1"
link: ""
image: /images/weather-witch.png
scene: rain
accent: '#b9a2ff'
clip: /clips/weather-witch.mp4
tags: [Reaction Game, Auto-Runner, Gacha, Godot]
order: 1
play:
  src: /play/weather-witch/index.html
  label: Play
  help: 'About 45 MB. Keys: <strong>E</strong> storm, <strong>Q</strong> rain, <strong>R</strong> sunshine. On a phone it opens full page with touch buttons, upright or sideways. In English or German, you can switch it in the menu.'
---

<video class="video" controls preload="none" poster="/weather-witch/shots/06_sunshine_dress.png" src="/weather-witch/gameplay.mp4"></video>

## The game

A **reaction game**: the witch walks on her own, and the weather keeps changing. Each kind of weather has exactly one answer:

| Weather | Key | Answer |
|---|---|---|
| Thunderstorm | **E** | Raise the wand and drive the storm away |
| Rain | **Q** | Open the umbrella |
| Sunshine | **R** | Throw off the coat |

If you are too slow, you lose 1 of your 5 lives per second. The coins you collect buy outfits.

<div class="gallery">
  <img src="/weather-witch/shots/03_storm_lightning.png" alt="Thunderstorm: lightning strikes next to the witch" />
  <img src="/weather-witch/shots/05_rain_umbrella.png" alt="Rain: the witch holds her umbrella" />
  <img src="/weather-witch/shots/06_sunshine_dress.png" alt="Sunshine: the witch walks on in a summer dress, her coat lies on the ground" />
  <img src="/weather-witch/shots/08_stage_up.png" alt="A new stage starts: bonus coins and one extra life" />
</div>

## Difficulty

- Every **30 seconds** a new **stage** starts: bonus coins and +1 life.
- Up to stage 6 the game speeds up: walking up to **2.2×**, weather changes up to **2.6×** as often, and less time to react (rain 2.0 s → 0.9 s, storm 1.4 s → 1.1 s).
- **Daily Challenge:** each day the weather comes in the same order for everyone. The first run of the day gives 20 bonus coins.

I tested the balancing with a **bot** that plays with simulated reaction times:

| Reaction time | Result |
|---|---|
| 0.35 s | survives 4 minutes (stage 9) |
| 0.50 s | game over in stage 8 (~3:54) |
| 0.65 s | game over in stage 7 (~3:19) |

## Outfits

One draw from the magic sack costs **10 coins**, and a run brings in about 28 coins per minute. There are **26 outfits** in four rarities, all **purely cosmetic**.

| Rarity | Chance | Outfits | Look |
|---|---|---|---|
| Common | 67.67 % | 10 | new colours |
| Rare | 27 % | 8 | + accent colour |
| Epic | 3.33 % | 5 | + glowing accent |
| Legendary | 2 % | 3 | + animation, e.g. a flame on the tip of the hat |

On average an Epic drops every 30 draws and a Legendary every 50.

![All 26 outfits, named and coloured by rarity](/weather-witch/outfits.png)

<div class="gallery">
  <img src="/weather-witch/shots/12_shop_legendary.png" alt="The shop: a legendary outfit was drawn from the magic sack" />
  <img src="/weather-witch/shots/13_wardrobe.png" alt="The wardrobe: 4 of 26 outfits collected" />
</div>

## Sound & feel

When the witch dies, she dissolves pixel by pixel into rising sparks, and her empty hat falls to the ground. The sparks keep the colours of her outfit.

<div class="gallery">
  <img src="/weather-witch/shots/09_death_sparks.png" alt="The witch dissolves into rising sparks" />
  <img src="/weather-witch/shots/10_death_hat.png" alt="Only her empty hat is left on the ground" />
</div>

34 sound effects and 2 music loops were made for the game. Menu and run share the same motif, and the draw sounds grow with each rarity. The first set was too sharp, so the melodic sounds were replayed with the Vital synth and softer high frequencies.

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

## Decisions & lessons

- **No downtime:** rain lasts only 2.5–4 seconds, so the game never turns into waiting.
- **One weather, one answer:** rain and storms never come together, so every mistake is readable.
- **Fair and forgiving:** heat only hurts while your hand is free, and a key pressed slightly too early still counts.
- **Cosmetic only:** outfits never change the gameplay, so skill decides how far you get.
- **Why Godot:** changes can be tested right away, and the game runs in the browser.

**What I learned:** this was my first own game, so I kept it small on purpose. A simple core loop is enough to test a reward system. Next time I would plan the difficulty curve further ahead, because right now it stops rising after stage 6.
