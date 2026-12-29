---
name: game-craft
description: 'How the team makes games: starting rules, who owns what, and the design, build and engine guides. Use for any work on a game''s rules, levels, controls, feel, engine, movement, camera, animation, performance or multiplayer.'
---

# Game craft

Shared by `game-designer` and `game-developer`. Read this page, then only the guide you need:

- [design.md](design.md): loop, rules, difficulty, points, controls, co-op, accessibility, charging, playtests.
- [build.md](build.md): frame budget, loop, camera, movement, animation, physics, multiplayer, sound, tests.
- [engines.md](engines.md): which engine for which platform, with licenses and prices. Only when a game starts or a platform changes.

A game's own `CLAUDE.md` and `~/agent-team/studio.md` both win over this page. The code wins over notes: some notes are older than the game.

## Starting rules for every game

Good defaults, not laws. When the user decides otherwise, their choice goes into the game's `CLAUDE.md` and wins.

1. **A hit never slows or stops time.** It feels like a crash. Impact comes from sound, sparks, the enemy's reaction and a soft nod of the picture.
2. **Every attack shows itself first and can be stopped or dodged. Nobody unseen hits you.**
3. **What is drawn is what counts.** No second, invisible list of walls or covers.
4. **Nobody sits out.** Down, not out: a friend helps, or you come back by yourself after a few seconds.
5. **Smooth comes before pretty.** 60 pictures a second in full HD on the user's own computer. The picture gets smaller before it gets slower.
6. **Everything is open from the start** unless unlocking is part of the design.
7. **Money buys looks, never places or strength.**
8. **One first screen:** logo, menu, and the game moving behind it. Playing on a TV with phones? "Scan to play" sits there too.
9. **With phones as controllers: one big button per phone screen.** The rest sits behind one round button.
10. **Neutral content** unless the user wants otherwise: no blood, no real brands, places or people. Short plain words.

## Who does what

| The work | Agent |
|---|---|
| What you do in the game, how hard it is, what a press does, what the player must see while playing | `game-designer` |
| New words or a line on a screen the game already has | `game-designer` writes it, `game-developer` builds it |
| Screens around the game: start screen, menus, settings, shop, paywall, look, logo options | `designer` |
| Anything that runs while you play, in any engine, and the phone as a controller | `game-developer` |
| SwiftUI screens, widgets, purchases and the app around an iOS game | `swift-dev` |
| The game's card, page and server routes on the website | `web` |

A quick test: **is it still there when nobody is playing?** Then it is not the game agents' work.

## House rules for games

- Read other games to learn from them. Change only the one you were asked to change.
- A file shared by several games: never change it in one game alone. Say so in your report.
- Built pages: edit `src/`, then run the build.
- Only looking? Run tests in a scratch copy: they can write files into the game's folder.
- Use the ports in the game's `CLAUDE.md`. Stop only servers you started, by process number, never with a broad `pkill`.
- Mute test browsers. Measure speed only when no other game is running.
- Ask before any download: engines, models, sounds, move packs. Name the source, size and license.
- Nothing goes online without the user's yes, also an update to a game that is already live.
