# Dreamy Code Lab

A browser game and application showcase by Dreamy Designs, version 1.1.

## Games

| Demo | Test | Modes |
| --- | --- | --- |
| [Sandstorm](play.html?game=sandstorm) | 03 | Sandbox and 60-second challenge |
| [Lunar Collapse](play.html?game=lunar-collapse) | 02 | Sandbox and 60-second challenge |
| [Fractura](play.html?game=fractura) | 01 | Sandbox and 60-second challenge |

On phones and tablets, Play Demo opens the original game directly in the same tab. Use your browser's Back button to return to the catalog. Older player links also open the standalone game on mobile.

On desktop, use the arrow beside Dreamy Code Lab in the player to return. Press Escape to leave fullscreen or release the pointer first. Open Controls on the game's title screen for keyboard, mouse and touch instructions.

## Local preview

Open `index.html` in a browser or serve this directory with `python3 -m http.server 8000 --bind 127.0.0.1` and visit [the local site](http://127.0.0.1:8000/). No build step, package installation or backend is required. JavaScript and Canvas are required. Performance varies by GPU and browser.

## Files

- `index.html` contains the showcase.
- `play.html` opens the selected game and provides portfolio navigation.
- `assets/games.js` holds the ordered game catalog. The first entry opens the carousel.
- `assets/site.js` and `assets/site.css` provide interactions and responsive styling.
- `assets/images/` contains WebP captures of the games' title artwork and gameplay.
- `assets/fonts/` contains Space Grotesk and its SIL Open Font License.
- `assets/mark.svg` is the portfolio mark.
- `games/<id>/index.html` contains the standalone game for each catalog entry.
- `.nojekyll` allows GitHub Pages to serve the static files directly.

## Hosting

The site uses relative paths and works under a repository subdirectory. For GitHub Pages, the source is the root of the main branch. All tracked files and their Git history are readable in a public repository, including the entire source of each game. Browser storage for scores and preferences stays on the player's device. The site includes no tracking or external runtime services.
