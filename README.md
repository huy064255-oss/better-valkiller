# Vallkiller

Vallkiller is a browser-based first-person arena shooter built as a single HTML file. It uses Three.js for its 3D rendering and runs locally in a modern desktop or mobile browser.

## Run the game

You can open `index.html` directly in a browser, or serve the project folder locally:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. The game loads Three.js r128 from cdnjs, so an internet connection is needed.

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

## Zombie Apocalypse easter egg

In the lobby, click the 1v1 screen displaying **0/2** five times to enter the endless Zombie Apocalypse mode. It starts with $20 in run-only cash. Earn more by eliminating zombies and clearing waves, then spend it on weapon damage, health, movement speed, or healing in the shop. The next wave starts automatically after the shop countdown; **Start Now** skips the wait. The run ends when you die or leave the mode.

## Project notes

- The game and its code are contained in `index.html`; there is no build step or package installation.
- Player profile and settings are stored locally in the browser. Progress is not server-authoritative.
