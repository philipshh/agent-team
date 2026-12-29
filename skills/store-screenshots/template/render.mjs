#!/usr/bin/env node
// Renders App Store screenshots from shot.html and a JSON config.
// Usage: node render.mjs <app>/Store/screenshots/framed/shots.json
// Writes <out>/NN-<name>.png (main captions), <outAlt>/NN-<name>.png (alt captions, if any) and board.html.
// Needs Google Chrome and ffmpeg . No npm packages.
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync } from "node:fs";
import { dirname, resolve, join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";

const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const W = 1320, H = 2868;

const configPath = resolve(process.argv[2] || "");
if (!existsSync(configPath)) { console.error("Usage: node render.mjs path/to/shots.json"); process.exit(1); }
const base = dirname(configPath);
const config = JSON.parse(readFileSync(configPath, "utf8"));
const out = resolve(base, config.out || "iphone-6.9");
const outAlt = resolve(base, config.outAlt || "alt");

// Screenshot paths are relative to the JSON; the page needs absolute file URLs.
const pageConfig = { ...config, screens: config.screens.map((s) => ({ ...s, shot: pathToFileURL(resolve(base, s.shot)).href })) };
const template = readFileSync(new URL("./shot.html", import.meta.url), "utf8");
const tmp = mkdtempSync(join(tmpdir(), "store-shots-"));
const page = join(tmp, "shot.html");
writeFileSync(page, template.replace("/*__CONFIG__*/null", JSON.stringify(pageConfig)));

const hasAlt = config.screens.some((s) => s.alt);
const sets = hasAlt ? [["main", out], ["alt", outAlt]] : [["main", out]];
const files = { main: [], alt: [] };

for (const [set, dir] of sets) {
  mkdirSync(dir, { recursive: true });
  config.screens.forEach((s, i) => {
    const name = `${String(i + 1).padStart(2, "0")}-${s.name}.png`;
    const raw = join(tmp, `${set}-${name}`);
    execFileSync(CHROME, [
      "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
      `--window-size=${W},${H}`, "--virtual-time-budget=3000", `--screenshot=${raw}`,
      `${pathToFileURL(page).href}?i=${i}&set=${set}`,
    ], { stdio: "ignore" });
    // App Store wants no transparency: flatten to plain RGB.
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", raw, "-pix_fmt", "rgb24", join(dir, name)]);
    files[set].push(name);
    console.log(`${set}: ${join(dir, name)}`);
  });
}

// A board with every screen side by side, main captions on top and alternatives below.
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const row = (set, dir, label) => `
  <section><h2>${label}</h2><div class="row">${config.screens.map((s, i) => {
    const c = set === "alt" ? s.alt || s : s;
    return `<figure><img src="${esc(relative(base, join(dir, files[set][i])))}" alt="${esc(c.title)}"><figcaption><b>${esc(c.title)}</b>${c.sub ? `<span>${esc(c.sub)}</span>` : ""}</figcaption></figure>`;
  }).join("")}</div></section>`;
writeFileSync(join(base, "board.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(config.app)} store screenshots</title>
<style>
:root { color-scheme: light dark; --bg: #F2F1EE; --text: #0E0E10; --muted: #5E5E64; --line: #DCDAD5; }
@media (prefers-color-scheme: dark) { :root { --bg: #111112; --text: #F5F5F7; --muted: #9A9AA1; --line: #2C2C2E; } }
* { box-sizing: border-box; margin: 0; }
body { background: var(--bg); color: var(--text); font: 15px/1.4 -apple-system, system-ui, sans-serif; padding: 32px 16px 64px; }
header { max-width: 1400px; margin: 0 auto 28px; } h1 { font-size: 28px; letter-spacing: -0.02em; } header p { color: var(--muted); margin-top: 4px; }
section { max-width: 1400px; margin: 0 auto 40px; } h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); margin-bottom: 12px; }
.row { display: grid; grid-template-columns: repeat(${config.screens.length}, minmax(180px, 1fr)); gap: 16px; overflow-x: auto; padding-bottom: 8px; }
figure img { width: 100%; display: block; border-radius: 14px; border: 1px solid var(--line); }
figcaption { margin-top: 8px; display: grid; gap: 2px; } figcaption span { color: var(--muted); font-size: 13px; }
</style></head><body>
<header><h1>${esc(config.app)}: App Store screenshots</h1><p>6.9" iPhone, ${W} × ${H} PNG. Top row is the main set, bottom row the alternative captions. Nothing is uploaded.</p></header>
${row("main", out, "Main captions")}${hasAlt ? row("alt", outAlt, "Alternative captions") : ""}
</body></html>
`);
console.log(`board: ${join(base, "board.html")}`);
