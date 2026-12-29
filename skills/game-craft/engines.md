# Which engine

Checked 28 Dec 2026. Prices and versions change: open the linked page again before a game starts. Check what the user's computer can run before you recommend one. **Installing an engine needs a yes.**

## Pick in this order

1. **Friends should play from a link, or on the TV with phones?** → **three.js**. This is the default. No install for players, and everything is text Claude can read and test.
2. **An iPhone game that is mostly cards, words, taps or tilt?** → **SwiftUI**. 2D with many moving things → **SpriteKit** inside it.
3. **A 3D game only for Apple devices?** → **RealityKit**. Not SceneKit.
4. **A real download: Steam, or one 3D game for desktop and iPhone?** → **Godot**, written in GDScript.
5. **Realistic people with rich movement is the whole point?** → **Unreal**, and only after a small test the user judges by hand.
6. **Unity** when a needed plugin or console partner exists only there.

Recommend one. Say in two sentences why, what it costs players (link or download) and what existing code can't be reused.

## The facts

| Engine | Cost | Good for | Watch out |
|---|---|---|---|
| **three.js** | Free, MIT | Web, TV, phones | A drawing library, not an engine: rules, physics and tools are yours to write |
| **SpriteKit** | Free with Xcode | 2D on iPhone | Apple only |
| **RealityKit** | Free with Xcode | 3D on Apple devices | Apple only |
| **Godot 4.8** | Free, MIT, keep the notice | Desktop, Steam, iPhone. Text files, runs and exports from the command line | Web is second class |
| **Unity 6** | Personal is free under $200K revenue or funding a year. Pro from $2,310 a year | Every platform, large asset store | Large projects and an editor to click through |
| **Unreal 5.9** | Free until a game has earned $1M, then 5% | Realistic people, 500+ recorded moves | No browser. Needs a strong computer |

### three.js
- Stay on `WebGLRenderer`. The [manual](https://threejs.org/manual/pages/webgpurenderer) still calls `WebGPURenderer` experimental, and custom shaders and picture effects (`ShaderMaterial`, `onBeforeCompile`, `EffectComposer`) don't work in it.
- Each game carries its own copy of three.js. Don't update it as a side job.
- In an iPhone app: Apple refuses apps that are only a repackaged website ([4.2](https://developer.apple.com/app-store/review/guidelines/)). It needs real app features or a native version.
- On Steam: a web game can ship inside a desktop shell such as Electron. Test it early.

### Apple
- SceneKit is deprecated and gets only critical fixes; Apple points to RealityKit ([WWDC25](https://developer.apple.com/videos/play/wwdc2025/288/)).
- SpriteKit "is not deprecated", says an Apple engineer in June 2026 ([forum](https://developer.apple.com/forums/thread/830810)).

### Godot
- [License](https://godotengine.org/license/): MIT, no fees. 4.8 is stable since 10 Dec 2026 ([archive](https://godotengine.org/download/archive/)).
- [Web](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html): no C#, only the simplest renderer, and the docs warn about Safari. So don't pick it for link games.
- [iPhone](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_ios.html): exports an Xcode project. C# there is experimental. Use GDScript.
- [Command line](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html): `--headless`, `--export-release`, `--write-movie`. Good for Claude's own tests.

### Unity
- [Plans](https://unity.com/products). Unity announced its own plugin for Claude Code in September 2026 (seen in search results, page not read). Check whether it works on Personal before counting on it.
- [Web](https://docs.unity.com/en-us/engine/6000.3/manual/platform-specific/webgl/intro/browsercompatibility): runs in iPhone Safari 15 and newer. Test the size and loading time first.

### Unreal
- [License](https://www.unrealengine.com/en-US/license): 5% after the first $1M a game earns. This was only read in search results: open the page before relying on it.
- Epic's own content marked "UE-Only" may only be used in Unreal games ([content license](https://www.unrealengine.com/eula/content)). Never bring those moves into a web game.
- [Mac needs](https://dev.epicgames.com/documentation/en-us/unreal-engine/macos-development-requirements-for-unreal-engine): 16 GB at least, 32 GB recommended, M3 recommended. The page names Xcode 26.0 to 26.1.1 and says 26.4 doesn't work. A newer Xcode may need an older one next to it.
- Epic has an experimental [connection for Claude Code](https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor?lang=en-US) in the editor.

### Steam
[$100 for each game](https://partner.steamgames.com/doc/gettingstarted/appfee), paid back after it earns $1,000. Art, sound, story or translations made with AI must be [declared](https://partner.steamgames.com/doc/gettingstarted/contentsurvey).

## Models, moves and sounds

- Safest: made in code, or CC0. CC BY is fine if the person is named in the credits.
- "Free" is not enough. Check: may it be sold, may the files be sent to a browser where people can pull them out, may it be used outside its engine?
- Write source, license and date into the game's notes the day it comes in.
