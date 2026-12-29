# Optional skills

**You don't need any of these.** All fifteen agents work without them. A skill adds know-how: an agent that has one uses it, an agent that doesn't carries on.

They are free and made by other people, not by this team. The skills in the first list are open source (MIT). To add one, tell Claude: "install the `break-ui` skill from the agent team's list". It looks through the skill first. Then say `/team sync skills`.

## Good first picks

- **iPhone apps:** `hig-review`, `write-swift`
- **Websites:** `mobile-native`, `emil-design-eng`
- **Games:** `gestures`, `mobile-native`
- **Everybody:** `break-ui`

## The full list

**Proven** says how much the team's maker has really used it: a lot, often, sometimes, or not yet. "Not yet" means it exists and reads well, nothing more. Links checked on 29 December 2026.

| Skill | What it adds | Used by | Proven | Repo | Folder in the repo |
|---|---|---|---|---|---|
| `hig-review` | Checks iPhone and Mac screens against Apple's guidelines | designer, swift-dev, reviewer | A lot | `dickwu/apple-design-skill` | the repo's root |
| `apple-design` | Apple-style motion, materials and type on the web | designer | A lot | `emilkowalski/skills` | `skills/apple-design` |
| `prototype` | Several versions of one screen to compare | designer | Not yet | `emilkowalski/skills` | `skills/prototype` |
| `emil-design-eng` | Polish: press states, timing, small details | designer | Sometimes | `emilkowalski/skills` | `skills/emil-design-eng` |
| `learn-taste` | Turns your design corrections into written rules | designer | Not yet | `emilkowalski/skills` | `skills/learn-taste` |
| `ui-ux-pro-max` | Palettes, type pairings and layout patterns | designer | Sometimes | `nextlevelbuilder/ui-ux-pro-max-skill` | `.claude/skills/ui-ux-pro-max` |
| `taste-skill` | Landing pages that don't look templated. **Large: about 120 MB** | designer | A lot | `leonxlnx/taste-skill` | `skills/taste-skill` |
| `break-ui` | Tests screens with long names, empty lists, huge numbers | reviewer, game-designer | Sometimes | `emilkowalski/skills` | `skills/break-ui` |
| `gestures` | Drag, swipe and touch controls | web, game-designer | Often | `emilkowalski/skills` | `skills/gestures` |
| `mobile-native` | Pages and controls that feel right on a phone | web, game-developer | Often | `emilkowalski/skills` | `skills/mobile-native` |
| `choreograph` | Several things moving together as one | web | Often | `emilkowalski/skills` | `skills/choreograph` |
| `pick-ui-library` | Helps choose before adding a UI library | web | Not yet | `emilkowalski/skills` | `skills/pick-ui-library` |
| `ask-sonner` | Only for sites that use Sonner pop-up messages | web | Not yet | `emilkowalski/skills` | `skills/ask-sonner` |
| `write-swift` | Modern Swift | swift-dev, game-developer | A lot | `emilkowalski/skills` | `skills/write-swift` |
| `ponytail` | Less code for the same result | swift-dev, web, game-developer | Not yet | `dietrichgebert/ponytail` | `skills/ponytail` |
| `ponytail-review` | Reviews a change for bugs and needless code | reviewer | Not yet | `dietrichgebert/ponytail` | `skills/ponytail-review` |
| `ask-emil` | Says which design or motion skill fits | skill-scout | Not yet | `emilkowalski/skills` | `skills/ask-emil` |

## More skills, for special cases

No agent on the team uses these by default. `skill-scout` can give them to one.

| Skill | What it adds | Proven | Repo | Folder in the repo |
|---|---|---|---|---|
| `improve-animations` | Finds, reviews and removes motion in a whole project | Not yet | `emilkowalski/skills` | `skills/improve-animations` |
| `animation-vocabulary` | The right word for an effect you can only describe | Not yet | `emilkowalski/skills` | `skills/animation-vocabulary` |
| `animate-expo` | Motion in Expo and React Native apps | Not yet | `emilkowalski/skills` | `skills/animate-expo` |
| `expo-native-ui` | Expo screens that feel native | Not yet | `expo/skills` | `plugins/expo/skills/expo-native-ui` |
| `ponytail-audit` | Checks a whole project for bugs and needless code | Not yet | `dietrichgebert/ponytail` | `skills/ponytail-audit` |
| `ponytail-debt` | Lists shortcuts left in the code | Not yet | `dietrichgebert/ponytail` | `skills/ponytail-debt` |
| `stageshow` | Animated product pictures for marketing. **No license in the repo: ask its maker before relying on it** | Not yet | `benjitaylor/skills` | `stageshow` |

## Programs, not skills

These are installed as programs, each in its own way. Read their page first.

| Tool | What it does | Tried? |
|---|---|---|
| [Graphify](https://github.com/Graphify-Labs/graphify) | A searchable map of a codebase | Runs; made a map of a tiny test project |
| [REA](https://github.com/morluto/rea) | Takes apps and websites apart to see how they work. Only for things you may inspect | Starts; native apps need an extra engine |
| [Handy](https://github.com/cjpais/Handy) | Hold a key, talk, and the text appears. Works offline | Not tested |
| [Voicebox](https://github.com/jamiepine/voicebox) | Voices on your own computer. Its local service has no password: keep it off shared networks | Not tested |
| [Fish Speech](https://github.com/fishaudio/fish-speech) | Lifelike voices. Needs a strong computer; check the license | Not tested |
| [NitroStack](https://github.com/nitrocloudofficial/nitrostack) | For building connections between Claude and other services | Not tested |

Only clone a voice with that person's permission.

## To look at

- [Bencho](https://bencho.dev/): small interactions, some free
- [SwiftPieces](https://github.com/Saivion/SwiftPieces): animated SwiftUI parts. Fine inside an app, not for reselling; check its license
- [Pixel Plays](https://github.com/amirmushichge/pixel-plays): small pixel games in the browser
- [GymMane](https://github.com/InlitX/GymMane): a simple, offline gym log
- [Code with Beto's favorite skills](https://codewithbeto.dev/blog/my-favorite-claude-skills)

## Already in the team

`no-slop`, `store-screenshots`, `game-craft`, `new-agent`, `studio`, `setup` and `team` come with the plugin. Nothing to install.

## For Claude: installing one

Only after a yes for that skill. Clone the repo from GitHub (`--depth 1`) into a temporary folder, read its `SKILL.md` and look at any scripts. If something looks wrong, stop and say so. Copy the folder to `~/.claude/skills/<skill>/`. Never overwrite one that exists. Leave out `.git` when copying a repo's root. Several from one repo: clone once.
