# Vallkiller

Vallkiller is a browser-based first-person arena shooter built as a single HTML file. It uses Three.js for its 3D rendering and runs locally in a modern desktop or mobile browser.

## Run the game

You can open `index.html` directly in a browser, or serve the project folder locally:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. The game loads Three.js r128 from cdnjs, so an internet connection is needed.

## macOS app

Build and package the browser game as a macOS application:

```sh
make macos
open dist/Vallkiller.app
```

The app uses the system WebKit engine and includes `index.html` inside the
application bundle, along with a custom crosshair icon. An internet connection
is still required to load Three.js.

## Windows and Linux apps

Windows and Linux packages use Electron to run the same game in a desktop
window. Install Node.js 24 or newer, then build on the target operating system:

```sh
npm ci
npm run dist:win    # Windows NSIS installer
npm run dist:linux  # Linux AppImage and .deb
```

Build artifacts are written to `dist/desktop`. GitHub Actions builds both
platforms on native runners and publishes downloadable workflow artifacts.
Both packages include the custom game icon. An internet connection is still
required to load Three.js.

## How to play

Choose a match size from 1v1 to 5v5, select Ranked or Casual, and press **Queue**. Matches are simulated locally against bots; there is no online multiplayer service.

### Desktop controls

| Action | Control |
| --- | --- |
| Move | W, A, S, D |
| Look | Mouse |
| Shoot | Left mouse button |
| Aim | Right mouse button |
| Jump / double-jump | Space; press again while airborne |
| Sprint | Hold Shift |
| Reload | R |
| Switch weapons | 1–4 |
| Quick melee / utility | F / Q |
| Pause | Esc or P |

### Touch controls

Enable **Touch controls** in the lobby. Use the left joystick to move, the right side of the screen to look, and the on-screen buttons to shoot, aim, jump, sprint, reload, melee, and use utility.

## Project notes

- The game and its code are contained in `index.html`; there is no build step or package installation.
- Player profile and settings are stored locally in the browser. Progress is not server-authoritative.
