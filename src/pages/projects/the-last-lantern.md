---
layout: ../../layouts/Project.astro
title: The Last Lantern
question: "How far can I push graphics and performance in Unreal Engine with AI support?"
answer: "The result surprised me: clean textures, and a lot of atmosphere from light, shadow and fog. It runs smoothly, but it is definitely more demanding."
summary: A short exploration game. Carry the flame of the last burning lantern through a shrine forest at night, until the sun rises.
role: Solo project. Direction, feedback and approval (code, models, scene, sound and film made in collaboration with Claude Code)
tools: Unreal Engine 5.8 (C++), Blender
timeframe: December 2026 (3 days)
team: "1"
link: ""
image: /images/the-last-lantern.jpg
trailer: /trailers/the-last-lantern.mp4
scene: lanterns
accent: '#ffc672'
clip: /clips/the-last-lantern.mp4
tags: [Exploration, Atmosphere, Lighting, Unreal Engine 5]
order: 6
---

## The game

One last lantern still burns in the fog. You borrow its flame and carry it through the forest. Every lantern you light wakes something: mushrooms begin to glow, a spring flows again, lights drift across a pond one by one. At the shrine on the hill, the last lantern is waiting.

<div class="gallery smooth">
  <img src="/images/the-last-lantern/last-lantern.jpg" alt="The last burning lantern in the fog" />
  <img src="/images/the-last-lantern/mushrooms.jpg" alt="Glowing mushrooms in the dark forest" />
  <img src="/images/the-last-lantern/torii-path.jpg" alt="The path through the red torii gates" />
  <img src="/images/the-last-lantern/stairway.jpg" alt="Lanterns light up along the stairway" />
</div>

## Design

- **Light is the only mechanic.** Your lantern is torch, supply and key in one. When it fades, the world loses its colour and the fog closes in. You cannot lose.
- **No words explain the world.** A small light in the distance is enough to show the way.
- **Every lantern is a note.** They climb a Japanese scale along the path, and the pond and the stairway play whole melodies. At sunrise the theme returns in a major key.
- **From dark to light.** Pale forest edge, warm gates, cool pond, violet dawn, golden morning: every section has its own colour.

<div class="gallery smooth">
  <img src="/images/the-last-lantern/sky-lanterns.jpg" alt="Sky lanterns rise at dawn" />
  <img src="/images/the-last-lantern/morning.jpg" alt="Morning light on the veranda of the shrine" />
</div>

## Tech

- Unreal Engine 5.8 with gameplay in C++, Lumen with hardware ray tracing, MegaLights, Nanite, Substrate and volumetric fog
- **62 fps** on average at 1920 × 1080 (upscaled from 75 %) on a laptop with a GeForce RTX 4060
- Four graphics levels, the lowest one runs without ray tracing
- Gates, lanterns, shrine, trees and terrain were built for the game. Textures, stones and sky: Poly Haven (CC0). Nature recordings: radio aporee (public domain). Footsteps: OpenGameArt (CC0)

*About the trailer: camera moves without the hand lantern exist only in the trailer.*
