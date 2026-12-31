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

## Developer weapon

Start the local key server in a separate terminal:

```sh
npm run dev-key-server
```

It prints a fresh key to that terminal each time it starts and listens on
`http://127.0.0.1:8787` by default. In the game lobby, open **DEV WEAPON**, enter
the key, and unlock the temporary fifth weapon slot. The server validates keys
without returning or storing them; the game remembers the server URL, not the
key. Unlocks last for the current game session. Restarting the server changes
the key for subsequent unlocks. Change the server address or port with
`DEV_WEAPON_HOST` and `DEV_WEAPON_PORT`, and enter the matching base URL in the
game dialog. The server binds to localhost by default; use HTTPS if exposing it
through a remote host.

The Developer Shotgun fires eight pellets along the same aim direction and
doubles movement speed while equipped.

This is a convenience gate for a local game, not anti-cheat: game logic runs on
the client and can be modified. Run the server tests with `npm test`.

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
| Switch weapons | 1–4; 5 after unlocking the developer weapon |
| Quick melee / utility | F / Q |
| Pause | Esc or P |

### Touch controls

Enable **Touch controls** in the lobby. Use the left joystick to move, the right side of the screen to look, and the on-screen buttons to shoot, aim, jump, sprint, reload, melee, and use utility.

## Project notes

- The browser game is contained in `index.html` and needs no install or build step. Desktop packaging and the developer key server use the Node scripts described above.
- Player profile and settings are stored locally in the browser. Progress is not server-authoritative.
