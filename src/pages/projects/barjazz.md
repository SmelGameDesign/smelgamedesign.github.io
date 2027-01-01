---
layout: ../../layouts/Project.astro
title: BarJazz Sound Simulation – Adaptive Music for "Afterhours"
short: BarJazz Sound Simulation
sound: true
question: "How can AI support me with music, from plugins to melodies?"
answer: "It works well when I explain exactly what I want: the mood, the instruments and where the timing feels wrong."
summary: A sound simulation for "Afterhours", a bar game in Unreal Engine 5. There is no official gameplay yet, so a simulated bar shows how the adaptive jazz score reacts. Three game states, seamless loops and smooth transitions that never sound cut off.
role: Sound design and music. Music direction, adaptive structure, Wwise implementation
tools: REAPER, Wwise, Unreal Engine 5
timeframe: December 2026
team: "Team project (I handled the audio)"
link: ""
image: /images/barjazz.jpg
scene: notes
accent: '#ff94bb'
clip: /clips/barjazz.mp4
tags: [Sound Design, Adaptive Music, Wwise, REAPER]
order: 2
play:
  src: /play/barjazz/index.html
  label: Start the sound simulation
  help: 'Sound simulation, not gameplay. About 6 MB. Switch between CHILL, MENU and BOSS at any moment and hear how the music follows. The timeline shows the fade, the one-bar transition and the new loop.'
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

## The score

The game switches between three states: **CHILL**, **MENU** and **BOSS**. The music has to follow instantly, and no switch may sound cut off or out of tune.

- **One shared frame:** 104 BPM, triplet swing, D minor and the same 8-bar chord progression in every state (Dm7 | Gm7 | Em7♭5 | A7 | Dm7 | B♭maj7 | Em7♭5 | A7).
- **Bar 8 is always A7.** It leads back to Dm7, so every loop flows into its own beginning.
- **Line-up:** drums, upright bass and piano, with a marimba melody.
- **Each state has its own melody.** CHILL is calm, MENU is dreamy, BOSS borrows from Thelonious Monk.

## Transitions

The old loop fades out in 0.5 seconds. At the same time a short transition plays three piano chords (Dm7 – Gm7 – A7) with a legato bass, and exactly one bar later the new loop starts.

There are **6 transitions**, one for each direction. They have no drums on purpose: fills with a crash sounded too harsh. Everything is set up as **Interactive Music** in Wwise and tested in the Wwise simulator.

## Decisions & lessons

- **Many small iterations:** the melodies went through up to seven versions. One BOSS idea was "a cat walking on the piano", which still had to sound harmonic.
- **Timing over effects:** the BOSS loop sounded "not on time" because the piano chords came early. Moving them back fixed it.
- **The right instruments:** I replaced bass and lead several times. The trumpet was dropped, the marimba stayed.

**What I learned:** vague feedback led to more versions, precise feedback led to the fix. For adaptive loops, timing often matters more than the choice of sound.
