---
layout: ../../layouts/Project.astro
title: The Glooming Clouds
summary: A dark fantasy boss rush. Cards bend your dice, the higher number wins and deals its value as damage. Two acts, nine bosses, each with its own rule.
role: Solo project. Game direction, feature planning, bug analysis, combat rules, story, systems design, balancing, art direction, voice recordings (implementation and asset processing AI-assisted, character art generated with Gemini)
tools: Godot 4 (GDScript), Gemini (image generation), REAPER, Python
timeframe: December 2026 (about 10 hours)
team: "1"
link: ""
image: /images/the-glooming-clouds.png
tags: [Boss Rush, Dice & Cards, Systems Design, Godot]
order: 3
---

<div class="play-box">
  <button class="play-btn" onclick="if (matchMedia('(pointer: coarse)').matches) { location.href='/play/the-glooming-clouds/index.html'; return; } this.parentNode.innerHTML='<iframe src=&quot;/play/the-glooming-clouds/index.html&quot; title=&quot;The Glooming Clouds&quot; allow=&quot;autoplay; fullscreen&quot; allowfullscreen></iframe>'; this.blur();">▶ Play in your browser</button>
  <p class="muted">About 56 MB, loads only after you click. Best with sound. Keys: <strong>arrow keys</strong> choose a card and hit the runes, <strong>Enter</strong> confirms, <strong>Esc</strong> pauses, hovering a card explains it. On a phone it opens full page with touch controls, held sideways. The in-game text is in German.</p>
</div>

![The animated title screen: lightning flashes in the clouds](/images/the-glooming-clouds.png)

## The game

The Glooming Clouds is a **boss rush** with a small story. Nox goes on a date with Volta, a sorcerer kidnaps her, and Nox fights his way across the map to get her back. In the second act, the two of them travel together.

![A fight against the Iron Colossus in the forge arena](/images/the-glooming-clouds/act2-fight.png)

## Core loop

1. **Pick a card:** a buff raises your own dice, a debuff lowers the boss's dice.
2. **Roll:** both sides roll. The higher total wins the round.
3. **Hit:** the winner deals their total as damage.
4. **Loot:** after each boss you pick a new card for your deck.

One extra rule makes debuffs worth playing: whatever a debuff takes away from the boss's roll hits the boss as damage too (up to 2 per round). Before that rule, always playing the biggest number was the best strategy.

## Nine bosses, nine rules

Every boss breaks the core loop in its own way, so each fight asks for a different plan:

| Boss | Rule | First-try wins |
|---|---|---|
| Moss Golem | No special rule, the tutorial fight | 100 % |
| Ember Lord | If he wins a round, you get −2 in the next one | 73 % |
| Frost Warden | Always plays face down, so you can never react to her | 53 % |
| Lightning Demon | Lightning can strike you in every round | 43 % |
| Sand Sphinx | Sees your hidden cards | 76 % |
| Deep Kraken | Heals for half of the damage she deals | 46 % |
| Iron Colossus | Each of your hits deals 2 less damage | 47 % |
| Storm Harpy | If one of your dice shows a 5 or 6, the wind turns it to a lower number | 38 % |
| The Sorcerer | The card he shows may be an illusion | 45 % |

I balanced the bosses with a simulation that plays 200 whole runs in about a minute, so I could test a change before playing it. The last column shows its result: how often the simulated player beats a boss on the first try. The first act ends with its hardest boss. The second act starts easier again, because from there you travel as a team of two, and its last two bosses are the toughest.

## Art direction

The rule for the whole game: **the world is dark and calm, only characters and magic glow, each in one color of its own.** Each color means only one character, the cards take the color of their owner, and loot is always gold. I wrote this down in an art bible, together with fixed pixel sizes and prompt templates for the image generator.

![All characters of the game, heroes and bosses](/images/the-glooming-clouds/cast.png)

![The travel map of act 2, every place reveals its whole biome](/images/the-glooming-clouds/map-act2.png)

## The camp

After each fight you pick a new card at a campfire. In the first act the hero sits there alone. Once Volta is rescued, both of them sit by the fire. The flame, the sparks and the light on the characters are drawn live by a shader.

![The camp after a fight: Nox and Volta by the fire, three cards to choose from](/images/the-glooming-clouds/camp.png)

## Sound

Each boss has its own variation of the fight music. Whenever no boss is around, a calm piano theme plays instead. The characters make sounds (groans, laughs, no spoken lines), which I recorded myself and then processed to fit each character.

<div class="audio-list">
  <figure>
    <figcaption><strong>ACT 1</strong> – the Lightning Demon, darksynth</figcaption>
    <audio controls preload="none" src="/audio/the-glooming-clouds/loop-blitz.mp3"></audio>
  </figure>
  <figure>
    <figcaption><strong>ACT 2</strong> – the base loop with a ney flute melody</figcaption>
    <audio controls preload="none" src="/audio/the-glooming-clouds/loop-act2.mp3"></audio>
  </figure>
  <figure>
    <figcaption><strong>FINALE</strong> – after the Sorcerer's mask falls</figcaption>
    <audio controls preload="none" src="/audio/the-glooming-clouds/loop-mirona.mp3"></audio>
  </figure>
</div>

## Design decisions

- **From luck to skill:** the game started as a competitive idea, but plain dice rolls had too little dynamic and the numbers felt too random. So I designed a system where good reaction time gives you better numbers. Now you need skill and attention to win, not just luck.
- **Reading the opponent:** it was important to me that you can read what the opponent is doing and react to it.
- **A story mode to show the mechanic:** I'm sure the game also has potential as a multiplayer game. To present the mechanic, I built a story mode around it.
- **A new art style:** I wanted a different look than in my previous game. I searched for a character that spoke to me, and from that main character I created a whole world in Gemini, using references to keep it consistent.
- **Inventory and progression:** an inventory lets you see your own progress and develop new strategies. It fits the story mode well, because you keep unlocking better cards. I think the mechanic could even be turned into a roguelike.
- **Black playable characters:** the playable characters are kept completely black, so every player can form their own picture of them.

## What I learned / what I'd change

The most important thing I learned was to write a design bible early. With art from Gemini and code from Claude Code, the bible is what keeps the look, the rules and the story consistent. It wasn't easy, but the game turned out fun and even has a small storyline across two acts.
