# Designing a game

## Start with the loop

Write it as one line with real verbs and seconds: *see the ring, aim, shoot, hide to reload, 3 seconds*. Then the loop around it (a stop, a floor, a case, 1 to 5 minutes) and the reason to play again. If the smallest loop isn't fun with gray boxes, levels and looks won't save it.

Check every idea against these:

- **A decision, not a chore.** What do you give up when you choose? No trade-off, no game.
- **One best way to win?** Look for the boring safe play (hiding forever, standing in a corner, spamming one move) and make it cost something.
- **One new thing at a time.** Show it safely, use it, then mix it with what came before.
- **The hook:** can a stranger see what is special in a five-second clip?

## Levels and pacing

- Rhythm: arrive, pressure, peak, breathe. A round is 1 to 3 minutes, a sitting 5 to 45.
- Handmade pieces in a planned order beat pure random. If a level is generated, the same number always gives the same level.
- A level is data: who comes, from where, when, how many for each extra player, the longest it may last. Give numbers the developer can type in.

## Difficulty

- Beginners and good players share a sofa. Help quietly: slower warnings after two falls, more time alone, fewer enemies after a loss. Say what the help is in the doc, not on the screen.
- A phone moves a cursor, it is not a light gun: a shot takes half a second to a second. A mirrored TV adds delay you can't know until you measure it. Warn about a second ahead and forgive near misses.
- Made-up players find broken numbers, not fun. They aim better and know the answers. Say which numbers are guesses.

## Points and rewards

- Decide first whether the game needs points. In a co-op game, points can make people race each other.
- Do the math for four kinds of players: sharp, wild, steady, beginner who helps. In a party game the best should win, at about 3 times the beginner, not 10.
- Pay for helping. End screen: team first, then who came first, then one kind word each.
- Best results only compare like with like: same number of players, same settings.

## The first five minutes

Walk through it second by second, as someone who never plays games:

1. How many taps and words until the first fun thing? Aim for under 30 seconds alone and two minutes with phones.
2. Teach by doing. Something harmless to shoot, push or open while others still join.
3. The first win comes early and is the player's own.
4. What happens when they do nothing, do the wrong thing, or lose?
5. After the first round: is the next step one button?

## Controls and feel

- For every action write: the input, what you see and hear, within how many milliseconds, how long it takes, whether it can be interrupted.
- Answer on the next picture, even when the action itself takes longer. Take a press that comes a moment early and forgive one that comes a moment late: about 0.1 seconds each, then tune.
- Weight comes from the start and the end of a move, not from slowness.
- Phone: one thumb per job, big targets, no need to look down. Upright and on its side. Losing the grip must not press anything.

## Co-op on one TV

- The TV is for everybody, the phone is for what only you need: your items, your hearts, who is calling you.
- One player's action never moves the shared picture.
- Each player has a color and a shape or name. Color alone is never the only sign.
- Plan these on paper: someone joins late, a phone sleeps, a tab closes, one of two is down, two press at once, the host leaves.
- Text and targets must read from 3 meters.
- Jobs that need two people, and always a version for one.

## Accessibility: the minimum

Based on the [Game Accessibility Guidelines, basic level](https://gameaccessibilityguidelines.com/basic/) (read 28 Dec 2026):

- Nothing told by color alone or by sound alone. Strong contrast for text and targets.
- Sensitivity can be changed. A simpler way to control exists (thumb mode, aim help, casual).
- Separate volume for music, effects and speech. Captions for speech that matters. A switch for buzzing.
- Text at the player's own speed. Play starts without digging through menus.
- Reduced motion: no camera swings or shake. Never more than [three flashes in a second](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html).
- A wide range of difficulty. Settings are remembered.

## Charging fairly

- Promise nothing about price, now or later, without the user.
- Fair: pay once, a free part that is a real game, extra episodes, looks. In co-op one person pays and friends join free.
- Never: energy timers, loot boxes, pay to win, countdown offers, coins that hide the price, ads for kids.
- On iPhone, digital goods go through Apple's in-app purchase, and random items must show their odds ([App Review 3.1.1](https://developer.apple.com/app-store/review/guidelines/)). Kids apps have extra rules (1.3). Ask `legal`.

## Playtest plan

One page the user can hold: who, which build, 5 to 10 minutes, what to try in order, and at most five questions about what people **did**, not whether they liked it.

- Watch for: where they look down, where they stop talking, what they ask, whether they say "again".
- For every question, what you would change if the answer is bad.
- Say what no test has covered: real phones, real TV, other people's Wi-Fi, more than two players, sound.

## The design doc

`docs/game-design.md`, or the file the game already uses (`docs/prd.md`, `docs/plan.md`, `docs/GAME-DESIGN.md`): never a second one. One to two pages:

1. In one line. 2. The loop, with seconds. 3. Rules, with numbers. 4. Controls, as a table. 5. Alone, two, four. 6. The first five minutes. 7. What can go wrong and what the game does. 8. Not in this version. 9. Order of building, something to play after every step. 10. How we know it works. 11. Questions, each with a recommended answer.

**Doc or prototype?** Numbers, rules, waves: doc. Anything you must feel (a control, timing, a new kind of level): a clickable HTML prototype with gray boxes, with the numbers at the top of the file so a tweak is one line. When gray boxes can't show it (darkness, crowds, a change in a finished game), patch a scratch copy of the real game instead. It is a trial, never the build.
