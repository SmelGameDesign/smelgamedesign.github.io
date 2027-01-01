---
layout: ../../layouts/Project.astro
title: Kinect Games – Tempellauf & Weihnachtsrennen
short: Kinect Games
question: "How can AI support me in making Kinect games?"
answer: "Both games run on the console. But motion control takes a lot of testing: how sensitively the game reacts, the background and the distance to the sensor."
summary: Two Xbox One games you play with your whole body. Run, jump and duck through a temple, or sit down next to a friend and race with an invisible steering wheel.
role: Solo project. Game direction, feature planning, testing on the console, feedback and bug analysis (implementation AI-assisted)
tools: Unity 6 (C#), Xbox One with Kinect, Python
timeframe: December 2026
team: "1"
link: ""
image: /images/kinect-games.jpg
trailer: /trailers/kinect-games.mp4
scene: snow
accent: '#ffb545'
clip: /clips/kinect-games.mp4
tags: [Motion Control, Kinect, Xbox One, Unity]
order: 5
---

## Tempellauf

An endless runner with three lives. Your body is the controller:

| Move | What it does |
|---|---|
| Jump | Clears the logs |
| Crouch | Gets you under the beams |
| Push both hands forward | Smashes the cracked wall |
| Step aside | Dodges gates, rolling stones and swinging axes |

The figure's arms follow your real hands, and coins show you the way. The run changes between jungle, cave and sun temple.

<div class="gallery smooth">
  <img src="/images/kinect-games/duck.jpg" alt="The player bends down and the figure ducks under a beam" />
  <img src="/images/kinect-games/temple.jpg" alt="Tempellauf: the sun temple in the evening" />
</div>

## Weihnachtsrennen

A Christmas race over three laps for one or two players in split screen. You sit on a chair and hold a steering wheel that isn't there.

- **Steer** by turning your hands.
- **Right foot forward** is gas, **left foot forward** is brake and reverse.
- **Raise a hand** to use a turbo or throw a snowball.

<div class="gallery smooth">
  <img src="/images/kinect-games/lights.jpg" alt="Weihnachtsrennen: the track leads through arches of coloured lights" />
  <img src="/images/kinect-games/turbo.jpg" alt="Weihnachtsrennen: turbo and flying snowballs" />
</div>

## Making the Kinect understand you

The games use their own body tracking, built on the Kinect's depth picture. The hardest part was two people sitting next to each other: in an early test, the edge of a thigh or an armrest counted as a hand, and the red player kept losing control of the car.

So test drives were recorded on the console, compared with what the players really did, and replayed against every new version of the tracking. On the recording of the second test, correct steering for the red player rose from **41 % to 99.7 %**. This newest version is measured on recordings and still has to be tested on the console.

## Decisions & lessons

- **Why Kinect:** it has faded into the background, but I think it is still relevant. It is great for party games where you can move around without being swallowed up by the virtual world.

**What I learned:** I had to check again and again which mechanics work well with my movements and which don't.

*About the trailer: the glowing silhouettes come from depth recordings, played through the game's real tracking. "Step aside" and some of the race scenes are played by the computer.*
