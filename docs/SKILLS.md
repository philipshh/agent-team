# Optional skills

**You don't need any of these.** All fifteen agents work without them. A skill adds know-how: an agent that has one uses it, an agent that doesn't carries on.

They are free, open source (MIT) and made by other people, not by this team. To add one, tell Claude: "install the `break-ui` skill from the agent team's list". It looks through the skill first. Then say `/team sync skills`.

## Good first picks

- **iPhone apps:** `hig-review`, `write-swift`
- **Websites:** `mobile-native`, `emil-design-eng`
- **Games:** `gestures`, `mobile-native`
- **Everybody:** `break-ui`

## The full list

| Skill | What it adds | Used by | Repo | Folder in the repo |
|---|---|---|---|---|
| `hig-review` | Checks iPhone and Mac screens against Apple's guidelines | designer, swift-dev, reviewer | `dickwu/apple-design-skill` | the repo's root |
| `apple-design` | Apple-style motion, materials and type on the web | designer | `emilkowalski/skills` | `skills/apple-design` |
| `prototype` | Several versions of one screen to compare | designer | `emilkowalski/skills` | `skills/prototype` |
| `emil-design-eng` | Polish: press states, timing, small details | designer | `emilkowalski/skills` | `skills/emil-design-eng` |
| `learn-taste` | Turns your design corrections into written rules | designer | `emilkowalski/skills` | `skills/learn-taste` |
| `ui-ux-pro-max` | Palettes, type pairings and layout patterns | designer | `nextlevelbuilder/ui-ux-pro-max-skill` | `.claude/skills/ui-ux-pro-max` |
| `taste-skill` | Landing pages that don't look templated. **Large: about 120 MB** | designer | `leonxlnx/taste-skill` | `skills/taste-skill` |
| `break-ui` | Tests screens with long names, empty lists, huge numbers | reviewer, game-designer | `emilkowalski/skills` | `skills/break-ui` |
| `gestures` | Drag, swipe and touch controls | web, game-designer | `emilkowalski/skills` | `skills/gestures` |
| `mobile-native` | Pages and controls that feel right on a phone | web, game-developer | `emilkowalski/skills` | `skills/mobile-native` |
| `choreograph` | Several things moving together as one | web | `emilkowalski/skills` | `skills/choreograph` |
| `pick-ui-library` | Helps choose before adding a UI library | web | `emilkowalski/skills` | `skills/pick-ui-library` |
| `ask-sonner` | Only for sites that use Sonner pop-up messages | web | `emilkowalski/skills` | `skills/ask-sonner` |
| `write-swift` | Modern Swift | swift-dev, game-developer | `emilkowalski/skills` | `skills/write-swift` |
| `ponytail` | Less code for the same result | swift-dev, web, game-developer | `dietrichgebert/ponytail` | `skills/ponytail` |
| `ponytail-review` | Reviews a change for bugs and needless code | reviewer | `dietrichgebert/ponytail` | `skills/ponytail-review` |
| `ask-emil` | Says which design or motion skill fits | skill-scout | `emilkowalski/skills` | `skills/ask-emil` |

## Already in the team

`no-slop`, `store-screenshots`, `game-craft`, `new-agent`, `studio`, `setup` and `team` come with the plugin. Nothing to install.

## For Claude: installing one

Only after a yes for that skill. Clone the repo from GitHub (`--depth 1`) into a temporary folder, read its `SKILL.md` and look at any scripts. If something looks wrong, stop and say so. Copy the folder to `~/.claude/skills/<skill>/`. Never overwrite one that exists. Leave out `.git` when copying a repo's root. Several from one repo: clone once.
