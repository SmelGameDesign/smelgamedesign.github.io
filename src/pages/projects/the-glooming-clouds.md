---
layout: ../../layouts/Project.astro
title: The Glooming Clouds
question: "Can AI support me in making a more complex game, with a card system, an inventory and a story mode?"
answer: "Yes, but the hardest part was a clear and consistent system. Fighting against the computer, I also kept noticing that the enemy cards were not well balanced, so it took many iterations."
summary: A dark fantasy boss rush. Cards bend your dice, the higher number wins and deals its value as damage. Two acts, nine bosses, each with its own rule.
role: Solo project. Game direction, feature planning, bug analysis, combat rules, story, systems design, balancing, art direction, voice recordings (implementation and asset processing AI-assisted, character art generated with Gemini)
tools: Godot 4 (GDScript), Gemini (image generation), REAPER, Python
timeframe: December 2026 (about 10 hours)
team: "1"
link: ""
image: /images/the-glooming-clouds.png
scene: embers
accent: '#ffa552'
clip: /clips/the-glooming-clouds.mp4
tags: [Boss Rush, Dice & Cards, Systems Design, Godot]
order: 3
play:
  src: /play/the-glooming-clouds/index.html
  label: Play
  spot: [15.3, 70.5] # Mitte des Knopfs im gemalten Rahmen (Prozent des Bildes)
  help: 'About 56 MB, best with sound. Keys: <strong>arrow keys</strong> choose a card and hit the runes, <strong>Enter</strong> confirms, <strong>Esc</strong> pauses, hovering a card explains it. On a phone it opens full page with touch controls, held sideways. In English or German, you can switch it in the settings.'
---

## The game

A **boss rush** with a small story: a sorcerer kidnaps Volta, and Nox fights his way across the map to get her back. In the second act they travel together.

1. **Pick a card:** a buff raises your own dice, a debuff lowers the boss's dice.
2. **Hit the runes:** the more you hit in time, the higher the minimum of your dice.
3. **Roll:** the higher total wins the round and is dealt as damage.
4. **Loot:** after each boss you pick a new card for your deck.

<div class="gallery">
  <img src="/images/the-glooming-clouds/before-fight.png" alt="The screen before a fight: both sides with life, special rule and cards, the boss only as a silhouette" />
  <img src="/images/the-glooming-clouds/runes.png" alt="A rune lights up and shows which arrow key to press" />
</div>

## How one rule changed

**The problem:** playing the biggest number was always the best strategy. Debuffs, the cards that lower the boss's roll, were worthless.

**The change:** whatever a debuff takes away from a roll now also hits that fighter as damage, no matter who wins the round. I simulated 300 fights with the starting deck to see what it does:

| Boss | Wins before | Wins after |
|---|---|---|
| Moss Golem | 98 % | 100 % |
| Ember Lord | 33 % | 43 % |
| Frost Warden | 8 % | 7 % |

Fights also got about 1 to 1.5 rounds shorter.

**Too much of it:** a week later, pure debuff decks were clearly ahead of pure buff decks. So I tested several versions and chose a limit of 2 damage per round:

| Version of the rule | Only debuffs | Only buffs |
|---|---|---|
| No limit | 92 % | 66 % |
| **At most 2 damage per round** | **91 %** | **77 %** |
| Without the rule | 90 % | 82 % |

The last row shows that the rule was not the only reason: by then, debuff decks were ahead even without it. All numbers come from the version of that day, so they don't match today's boss table.

<div class="gallery">
  <figure>
    <img src="/images/the-glooming-clouds/greybox.png" alt="Early version of a fight: a blue and a green box instead of characters, with the first cards" />
    <figcaption>Two days before the change: the rules tested with plain boxes, still in German.</figcaption>
  </figure>
  <figure>
    <img src="/images/the-glooming-clouds/act2-fight.png" alt="The finished game: a fight in the forge arena" />
    <figcaption>The game today.</figcaption>
  </figure>
</div>

## Bosses

Every boss breaks the rules in its own way, so each fight asks for a different plan:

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

The last column comes from a simulation that plays 200 whole runs in about a minute. It let me test a change before playing it. Act 2 starts easier again, because from there you travel as a team of two.

## Art & sound

**The world is dark and calm, only characters and magic glow, each in one color of its own.** Cards take the color of their owner, and loot is always gold. An art bible with fixed pixel sizes and prompt templates keeps it consistent.

![All characters of the game, heroes and bosses](/images/the-glooming-clouds/cast.png)

<div class="gallery">
  <img src="/images/the-glooming-clouds/map-act2.png" alt="The travel map of act 2, every place reveals its whole biome" />
  <img src="/images/the-glooming-clouds/camp.png" alt="The camp after a fight: Nox and Volta by the fire, three cards to choose from" />
  <img src="/images/the-glooming-clouds/phone-card.png" alt="Phone version: a tapped card shows what it does" />
  <img src="/images/the-glooming-clouds/phone-runes.png" alt="Phone version: four big arrow buttons for the runes" />
</div>

Each boss has its own variation of the fight music. I recorded the groans and laughs of the characters myself.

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

## Decisions & lessons

- **From luck to skill:** plain dice rolls felt too random. Now good reaction time gives you better numbers, so you win with skill and attention, not just luck.
- **Reading the opponent:** you can see what the opponent is doing and react to it.
- **Story mode and inventory:** the story presents the mechanic, and the inventory shows your progress and lets you try new strategies. I also see potential for multiplayer or a roguelike.
- **Black playable characters:** every player can form their own picture of them.

**What I learned:** write a design bible early. With art from Gemini and code from Claude Code, it is what keeps the look, the rules and the story consistent.
