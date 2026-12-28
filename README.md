# Hollow Knight: Silksong checklist

Completion checklist for Hollow Knight: Silksong and Sea of Sorrow. Static files, no build step.

**Live:** https://ceid1987.github.io/hk-silksong-cheatsheet/

- Tick items by area or by type; the % counts the way the game does.
- Tap an item to tick it. The magnifying glass opens its notes and a screenshot, with a button to its spot on the map; Back closes them.
- Offers to install as a PWA (Chrome prompt; Share > Add to Home Screen steps on iOS) and works offline. Images you have opened stay available offline.
- Progress is stored per device in `localStorage`. Help > Copy backup code moves it.

## Updating without losing progress

Items are listed in play order: `# Region` starts a section, `@ Label` a group inside it.

Ticks are stored under each item's id in `data.js`. Names, text, order and areas can change freely; ids must not. Run `node check-ids.mjs` before pushing. It fails if a shipped id went missing. To change an id anyway, map it in `RENAMED`. After adding items, run it with `--add`.

For every release, raise the number in `sw.js` (`silk-app-vNN`) and in the `?v=NN` of the script tags in `index.html`, so a phone never mixes files from two versions.

Keep the site at the same address: browsers tie saved data to the domain.

## Files

| File | What |
| --- | --- |
| `data.js` | Items and achievements, one per line |
| `info.js` | Notes shown in the details popup |
| `images.js` | Item id to wiki screenshot |
| `map.js` | Region boxes, pin positions and "?" spots on the full map |
| `route.js` | The route: visits to regions in play order, how to get to each, directions from check to check, arrows |
| `icons.js` | Item id to game icon on the wiki |
| `app.js` | App logic and image viewer |
| `sw.js` | Offline cache |

## Credits

Icons and location images are loaded from the [Hollow Knight Wiki](https://hollowknight.wiki) and are not stored in this repo. Game content belongs to Team Cherry. Unofficial and not affiliated with either. Fonts: Marcellus and Alegreya Sans (OFL, licences in `fonts/`).
