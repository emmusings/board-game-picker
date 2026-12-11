# Board Game Picker

A static board game picker with no package dependencies. It reads `games.json` at runtime and renders original SVG tiles from `game-tiles.js`.

## Run locally

With Python 3 installed, run this from the project folder:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open <http://localhost:8765/>. Press `Ctrl+C` in the terminal to stop the server.

## Use the picker

Player count and playing time both start at Any, with no moods or playing experiences selected. Games must support the selected group size, fit the time range, and match every selected mood. Quick filler means a listed play time of 30 minutes or less; Strategy uses the catalog category; Cutthroat competitive uses the catalog interaction style.

When you select multiple playing experiences, games can match any of them: **New to gaming** matches Light complexity, **Regulars** matches Medium or Heavy, and **Family** matches the Family category.

Cards show listed play time. The **Playing time** filter budgets listed play time plus `setUpTeardown` (combined setup and cleanup, in minutes), plus a 10-minute cushion for high analysis-paralysis risk. A listed 30-minute game with low risk and at most five minutes of setup and cleanup can also appear under **< 30 min**. A budget of exactly 60 minutes matches both **30 - 60 min** and **1+ hour**.

Setup and cleanup values are planning estimates based on the games' setup instructions and components, not official combined timings. Where available they use published setup as a starting point, such as Stonemaier's five-minute estimates for [Wingspan Asia](https://stonemaiergames.com/games/wingspan/wingspan-asia/) and [Finspan](https://stonemaiergames.com/games/finspan/), before adding time to pack up.

**Pick us a game** highlights one current match and moves it to the top of the shelf. If there is more than one match, a second roll won't immediately repeat the same pick. If there are no matches, the button stays available and the shelf explains how to broaden the filters.

## Artwork

All 14 games use original, text-free illustrations in forest green. The artwork panels use a softer tint of the tile and chip colors: pale green for Light and light gold for Medium. Game names appear on the cards, not in the artwork. See the [four new tiles](./review/index.html) for a closer look.

## Publish

GitHub Pages serves the static app and artwork review page from the root of `main`. The public branch excludes publisher images, local worktrees, labs, and workshop output.
