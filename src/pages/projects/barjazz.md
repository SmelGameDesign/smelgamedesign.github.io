---
layout: ../../layouts/Project.astro
title: BarJazz – Adaptive Music for "Afterparty"
summary: An adaptive jazz score for a bar game in Unreal Engine 5. Three game states, seamless loops and smooth transitions that never sound cut off.
role: Sound design and music. Music direction, adaptive structure, Wwise implementation
tools: REAPER, Wwise, Unreal Engine 5
timeframe: December 2026
team: "Team project (I handled the audio)"
link: ""
image: /images/barjazz.svg
tags: [Sound Design, Adaptive Music, Wwise, REAPER]
order: 2
---

## Listen

Each game state has its own loop. All three share the same tempo, key and chord progression, so the game can switch between them at any moment.

<div class="audio-list">
  <figure>
    <figcaption><strong>CHILL</strong> – the relaxed default while you play</figcaption>
    <audio controls preload="none" src="/audio/barjazz/loop-chill.wav"></audio>
  </figure>
  <figure>
    <figcaption><strong>MENU</strong> – dreamy, for menus and pauses</figcaption>
    <audio controls preload="none" src="/audio/barjazz/loop-menu.wav"></audio>
  </figure>
  <figure>
    <figcaption><strong>BOSS</strong> – denser and harder, about 5 dB louder</figcaption>
    <audio controls preload="none" src="/audio/barjazz/loop-boss.wav"></audio>
  </figure>
</div>

## The goal

The bar game switches between three states: **CHILL**, **MENU** and **BOSS**. The music has to follow instantly, and no switch may sound cut off or out of tune.

## Rules I set for the score

- **One shared frame:** 104 BPM, triplet swing, D minor, the same 8-bar chord progression in every state (Dm7 | Gm7 | Em7♭5 | A7 | Dm7 | B♭maj7 | Em7♭5 | A7).
- **Bar 8 is always A7.** It leads back to Dm7, so every loop flows seamlessly into its own beginning.
- **Line-up:** a piano trio (drums, upright bass, piano) with a marimba melody.
- **Each state has its own melody,** not a shared motif. CHILL is calm, MENU is dreamy, BOSS borrows from Thelonious Monk.

## Transitions

When the game changes state, the old loop fades out in 0.5 seconds. At the same time a short transition starts: three piano chords (Dm7 – Gm7 – A7) on beats 2, 3 and 4, with a legato bass. Exactly one bar later the new loop starts on bar 1.

There are **6 transitions**, one for each direction (CHILL → MENU, MENU → BOSS and so on). They contain no drums and no cymbals on purpose: drum fills with a crash sounded too harsh at the moment of the switch.

## Wwise implementation

The loops and transitions are set up as **Interactive Music** in Wwise, with exit cues on the bar line, and tested in the Wwise simulator.

## Design decisions

- **Many small iterations:** the melodies went through up to seven versions. One BOSS idea was "a cat walking on the piano", which still had to sound harmonic.
- **Timing over effects:** the BOSS loop sounded "not on time" because the piano chords came early while the melody sat on the beat. Moving the chords back fixed it.
- **The sound of the instruments:** I replaced the bass and the lead instrument several times until they fit. The trumpet was dropped and the marimba stayed.

## What I learned / what I'd change

Making music with AI tools works well when I explain exactly what I want: the mood, the instruments and where the timing feels wrong. Vague feedback led to more versions, precise feedback led to the fix. I also learned how much timing matters for adaptive loops, often more than the choice of sound.
