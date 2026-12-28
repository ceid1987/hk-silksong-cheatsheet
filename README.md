# Silksong 107% cheat sheet

Completion checklist for Hollow Knight: Silksong and Sea of Sorrow. Static files, no build step.

**Live:** https://ceid1987.github.io/hk-silksong-cheatsheet/

- Tick items by area or by type; the % counts the way the game does.
- The map button on an item opens its location image. Drag, pinch, scroll or double tap; Back closes it.
- Offers to install as a PWA (Chrome prompt; Share > Add to Home Screen steps on iOS) and works offline. Images you have opened stay available offline.
- Progress is stored per device in `localStorage`. Help > Copy backup code moves it.

## Files

| File | What |
| --- | --- |
| `data.js` | Items and achievements, one per line |
| `images.js` | Item id to wiki image |
| `app.js` | App logic and image viewer |
| `sw.js` | Offline cache |

## Credits

Location images are loaded from the [Hollow Knight Wiki](https://hollowknight.wiki) and are not stored in this repo. Game content belongs to Team Cherry. Unofficial and not affiliated with either. Fonts: Marcellus and Alegreya Sans (OFL, licences in `fonts/`).
