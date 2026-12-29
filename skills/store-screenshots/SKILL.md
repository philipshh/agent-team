---
name: store-screenshots
description: 'Make App Store screenshots for an iOS app, with a short caption above and the real app screenshot in a phone below. Use when the user asks for store screenshots, App Store images, framed screenshots, or captions for the store, or before an app''s first App Store submission.'
---

# Store screenshots

One design for every app: the app's own ground color, a short caption on top, the real screen in a phone below. The template does the layout; you choose the screens and write the words.

## House rules

- **Layout:** caption above, phone with the real screenshot below. Never a mocked-up screen.
- **Captions:** at most about 6 words, plain and benefit-first ("See your whole week at once"). An optional second line, one short sentence. Follow `no-slop`.
- **Count:** 4 to 6 screens. The first one tells the whole story on its own; most people see only the first two or three.
- **Size:** 6.9" iPhone, 1320 × 2868 PNG, no transparency (the render script flattens it).
- **Sources:** render from full-resolution 1320 × 2868 captures from a 6.9" iPhone or Simulator (`<app repo>/Store/screenshots/iphone-6.9/`). Shrunken website images are too small.
- **Safe copy:** captions and the data on screen must be fine for review and demos: neutral everyday moments, no mature themes. Never show or name a feature the app does not have; check the code when unsure.
- **Words:** `copy-editor` checks the captions before the user sees the final set.
- **Output:** `<app repo>/Store/screenshots/framed/iphone-6.9/NN-<name>.png`, plus `framed/board.html` with every screen side by side and one alternative caption per screen (`framed/alt/`).
- **Approval:** The user approves the board before anything goes to App Store Connect. Only `release` uploads.

## How

1. Copy [template/shots.example.json](template/shots.example.json) to `<app repo>/Store/screenshots/framed/shots.json` and fill it in. Per screen: `name`, `shot` (path relative to the JSON), `title`, `sub`, `alt` {`title`, `sub`}, and optional `style`. Set `"mark": true` for a small line with two dots above the caption. Global `style` sets the app's colors from its theme file: `bg`, `ink`, `sub`, `accent`, `font`, or any other variable at the top of `template/shot.html`.
2. Render: `node <this skill>/template/render.mjs <app repo>/Store/screenshots/framed/shots.json`. It needs Node, Google Chrome and ffmpeg, no npm packages. The Chrome path is set for a Mac; elsewhere set the `CHROME` environment variable.
3. Open every PNG and the board yourself (light and dark) before showing them: caption size, cropping, contrast, the phone's bottom edge.
