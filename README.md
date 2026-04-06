# PlowTO

`PlowTO` is a Toronto snowplow-themed browser game built as a modified fork of [`Alex313031/web-pacman`](https://github.com/Alex313031/web-pacman), using the upstream Cookie-Man mode as its gameplay base.

This version keeps the procedural maze gameplay from Cookie-Man, but rethemes the game around a snowy Toronto route:

- the player is a yellow snowplow
- pellets are snow pickups
- frightened ghosts turn into flashing snowflakes
- levels are named after Toronto neighborhoods
- the game is tuned for mobile browsers first, while still working well on desktop

## What This Version Includes

- direct boot into a single playable game mode
- procedural mazes from Cookie-Man mode
- mobile swipe controls
- desktop keyboard controls
- pause and mute support
- quieter browser-friendly audio mix
- subtle falling snow across the page
- Toronto neighborhood level rotation
- PlowTO branding and Toronto snow-route copy

## Controls

### Mobile

- swipe on the game board to steer the plow
- tap the on-screen `Pause` button to open the pause menu
- tap the top-right mute button to mute/unmute audio

### Desktop

- `Arrow keys`: steer
- `Space`: pause/resume via the in-game pause menu
- `Esc`: open/close the in-game menu or back out of menus
- `Enter`: confirm menu selection
- `M`: mute/unmute audio
- `End`: alternate pause toggle

## Level Naming

Levels are labeled with Toronto neighborhoods. The current rotation starts:

1. Leslieville
2. The Annex
3. Distillery
4. High Park

After that, the game continues through the rest of the configured neighborhood list and then cycles.

The game is effectively endless. Difficulty ramps over time in Cookie-Man style acts, so the early rounds are easier and later rounds get tougher.

## Energizers

When the plow eats an energizer:

- enemy cars become vulnerable
- they run away from the player
- they render as flashing snowflakes instead of cars

## Running The Game

You can open the game directly in a browser by loading:

- `index.html`

The runtime files used by the browser are:

- `index.html`
- `pacman.js`
- `shell.js`
- `sounds/`
- `font/`
- `icon/`

## Source And Build

The editable source of truth is in:

- `src/`

To rebuild the bundled game script:

```bash
bash build.sh
```

This regenerates `pacman.js` and updates the timestamp in `index.html`.

## License And Credit

This project is a modified GPL-3.0 fork.

Please keep these files with the project:

- `LICENSE`
- `COPYING`
- `MODIFICATIONS.md`

Recommended credit line:

`Based on Alex313031/web-pacman, a GPL-3.0 Pac-Man remake by Shaun Williams and contributors. Modified as PlowTO.`

If you distribute this game, you should also distribute the corresponding source code for your modified version under GPL-3.0.

## Notes

This `v3` folder contains more upstream material than the browser needs at runtime, including research, experiments, screenshots, and development artifacts. Those files are useful for provenance and source distribution, but they are not all required to simply host the playable game.
