---
layout: ../../layouts/Project.astro
title: Destiny of Weapons
question: "How well does AI work with Unreal Engine 5, and how does it handle environments and 3D art?"
answer: "AI built a whole environment for me with tilesets. Rigging and animation are the real challenge, and really unique characters still have to be modelled and rigged by hand."
summary: A third-person action RPG. Defeat an enemy and their weapon becomes yours, whether you like it or not. So the order in which you fight decides everything.
role: Solo project. Game direction, combat rules, feature planning, art direction, feedback and approval (implementation, modelling and animation AI-assisted, character designs generated with Gemini)
tools: Unreal Engine 5.8 (C++), Blender, Gemini (image generation), REAPER
timeframe: December 2026 (in development)
team: "1"
link: ""
image: /images/destiny-of-weapons.jpg
trailer: /trailers/destiny-of-weapons.mp4
scene: petals
accent: '#ff8a6b'
clip: /clips/destiny-of-weapons.mp4
tags: [Action RPG, Combat Design, Unreal Engine 5, C++]
order: 4
---

## The core idea

When you defeat an enemy, you **have to** take over their weapon. The old one is gone. Every weapon is strong against a certain kind of enemy, so the kill order becomes a puzzle that you solve in the middle of a fight.

| Weapon | Strong against | Ability |
|---|---|---|
| Dagger | Agile enemies | Dashes right through the enemies |
| Hammer | Shield bearers | Shockwave that knocks everyone back |
| Spear | Giants | Thrust that hits everyone in a line |

The matching weapon deals **three times** the damage.

![The weapon changes in the middle of a fight in front of the torii](/images/destiny-of-weapons/weapon-change.jpg)

## The scanner

Holding the scanner button slows time down and turns the world grey. Enemies your current weapon is strong against glow, and a symbol above each enemy shows which weapon you would get. It gives you a moment to plan the next kills without leaving the fight.

![The scanner: with the hammer in hand, the shield bearer glows in a grey world](/images/destiny-of-weapons/scanner.jpg)

## Strong weapons & boss

Every kill earns fame. A chest trades fame for a random strong weapon that lasts **30 seconds**: the Odachi hits everyone around you, the war fan blows enemies over, and the kusarigama pulls them in. The monk staff, taken from the monks, has no attack of its own. With good timing it throws attacks back.

<div class="gallery smooth">
  <img src="/images/destiny-of-weapons/dagger.jpg" alt="Dagger: a dash through a group of enemies in the lantern street at night" />
  <img src="/images/destiny-of-weapons/spear.jpg" alt="Spear: a thrust through a line of enemies on the bridge" />
  <img src="/images/destiny-of-weapons/war-fan.jpg" alt="War fan: a gust throws a whole group over in the forest" />
  <img src="/images/destiny-of-weapons/boss.jpg" alt="The Weapon Collector slams his hammer into the ground" />
</div>

**The boss:** the Weapon Collector fights in three phases with hammer, spear and dagger, each with a different weakness. His helpers bring the weapon you need, so you have to beat the right one first.

## Decisions & lessons

- **You always take the enemy's weapon:** I think it looks very cool when the hero grabs whatever the enemy was holding and makes the best of it. You should feel like a fighter who can adapt to any situation.
- **Art style starts with a feeling:** I tried several variants and asked myself which feeling I want to give the player.

**What I learned:** using the rig of the Unreal mannequin makes animation much easier. That works very well for trying out ideas.

*About the trailer: all scenes run in the real game, staged with their own cameras, light and slow motion.*
