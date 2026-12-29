# Building a game

## The setup

**Follow the game you are in. Don't move it to another setup.** A built page can be older than its source: build again in a copy before you judge it.

For a new browser game, a good small start is plain JavaScript and a local copy of three.js, with a script that glues `src/` into one page (or one for the TV and one for the phones). Phones can connect to the screen directly (WebRTC), with a small server that only introduces them. Over WebSockets, one stuck message holds up all the ones behind it.

## Is it the picture or the hand?

"It lags" can be four things. Find out which one before you touch the drawing:

1. **Pictures come late:** measure frame times (below).
2. **The press comes late:** hold up one phone's messages for 0.2, 0.4 and 0.8 seconds and look what happens on the screen. A lost "stop" means somebody keeps walking.
3. **The TV shows it late:** mirroring, no Game mode. A cable helps more than code.
4. **The move itself feels late:** slow start, long wind-up. That is feel, not speed.

The quickest test for the user: the same two minutes with the keyboard, then with phones.

## Frame budget

60 pictures a second is 16.7 ms for everything. Plan for 12 and keep the rest free: the computer is often busy.

1. **Measure before you guess.** Use the game's own speed test in full HD, with nothing else running. No speed test? Write one in scratch. Other work running? Measure old and new in turns, three times each, and say the computer was busy. Report the usual time and the slowest 5%, not the average. Pass: no more than 1 in 20 pictures over 16.7 ms.
2. **Find out which side is slow.** Smaller picture helps: it is the graphics card (shadows, bloom, fog, mirrors, sharpness above 1.5x). It doesn't: it is the code or too many draw calls.
3. **Usual causes, most common first:** small triangles far away, lamps with shadows (three at most), one draw call per object (glue still things, use instances, stay under about 250), new objects made every frame, layout or big text painted mid-game.
4. **A stutter is not a low frame rate.** It is usually something shown for the first time: shaders, textures, words. Show everything once behind the loading screen.
5. **Adapt:** picture size drops first, quality after. Shrink while playing, grow only between levels. An even rhythm beats a higher number, also on a 120 Hz screen.

## The loop

- Rules run in fixed steps, the picture draws in between ([Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)). In a game that uses `dt` everywhere, keep it: cap `dt`, and never write `x += (target-x)*0.1`, which changes with the frame rate. Use `1-Math.exp(-k*dt)`.
- One seed for randomness and a clock tests can step by hand. Then a bug can be played again.
- Keep rules apart from drawing, so a test can play a thousand rounds without a picture.

## Movement and camera

- Read input first in the frame, move, then the camera last. A camera that reads last frame's position shakes.
- Change speed through acceleration, with stronger braking than starting. Accept a jump a moment early and a moment after the edge.
- Move with a swept shape and slide along walls. Test corners, steps, slopes and narrow gaps at 30 and 120 pictures a second.
- Third person: a ball on a string that pulls in quickly at walls and lets out slowly. First person: no swing the player didn't cause, and a setting for less motion.
- Leave more room in front of the way people walk.

## Animation

**Judge it from the camera people play with.** Every number can pass while a person sees at once that the legs are broken.

1. Make a strip of pictures from the play camera, old version above, new version below, same moments. Then a short clip at real speed. Too dark or too small to see? Zoom in and brighten that same camera. Side views and numbers come second: they explain a fault, they don't prove it is gone.
2. Look for: a standing foot that slides, a knee that pops sideways, a stiff leg, a hip that jerks, arms that don't answer the legs, a hard switch between two moves.
3. If the new one isn't clearly better, keep the old one and say so.
4. Hand-written moves are fine for toys and cartoon people. Realistic people need recorded moves. Say this before starting, not after a week.
5. Steps follow the real speed over the floor. Don't stretch a recording beyond about 20%: get another one or blend.

## Physics

Use a library only when things really tumble, stack or swing. Most small games need rays, simple shapes and a few springs. When you do need one, keep it in the rules step, with few shapes and sleeping bodies.

## Multiplayer

- **Phones as controllers:** the screen decides everything. Phones send what the thumb did, not the result. Keep only the newest message for aiming and sticks; make taps and "stop" certain to arrive. A guard that stops a silent thumb after about 0.35 seconds shortens the running on, but also halts people on bad Wi-Fi: try it with real phones first.
- **By link, each on their own screen:** one player's computer or a small server decides. Your own move shows at once, others are drawn a little behind and smoothed.
- Test with added delay (100 and 200 ms), lost messages, a phone that sleeps, a closed tab, a second tab, a full room, joining late.
- Without a relay server, phone and screen must share a Wi-Fi, and guest networks may keep them apart. Say so when it matters.
- Never trust what comes from a phone: names as text only, numbers checked.

## Phones and browsers

- Motion needs https, a tap from the player, and permission ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent/requestPermission_static)). Write what to do when it is refused.
- Sound starts only after a tap. iPhone Safari has no full screen for a page, and web buzzing can't be relied on there: always add a sound or a picture.
- Test the phone side in WebKit too. A volume or pitch control wired into another sound's control has crashed Safari.

## Sound

Every action, hit, warning and result has one. Vary pitch a little so it doesn't nag. Limit how many play at once. Set loudness in one place, keep it low. You can't hear: say "measured, not listened to".

## Testing

Pick what fits the change, from cheap to dear:

1. Rules without a picture. 2. Made-up players in a muted browser, with the real page and real input. 3. Pictures from the play camera, checked by eye. 4. Speed, alone. 5. The device it is played on: TV size and distance, a real phone, WebKit.

- Made-up phones prove that joining works. They don't prove that it feels right.
- iOS games: the Simulator has no motion sensor and its speed says nothing. Speed and feel count only on a real iPhone, which needs the user.
- Prove the test: it must fail on the old build before it passes on the new one.
