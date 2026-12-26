# 🦅 ELAGLE RUSH: SKY DOMINION

**A browser-based eagle flight racing prototype** built with HTML, CSS, and vanilla JavaScript. No build tools, external libraries, or API keys are required.

> Current implementation: a lightweight 2D canvas game with pseudo-3D perspective, atmospheric scenery, AI rivals, checkpoints, and mobile-friendly controls. It is **not** yet a full 3D/WebGL or Unreal Engine game.

## Play

- Open `index.html` in a modern browser, or
- Publish this repository with **GitHub Pages** and open the Pages URL on Android or desktop.

## Features

- Race against five AI eagle rivals (six racers total).
- Third-person chase camera and first-person-style view toggle.
- Touch joystick and action buttons for mobile.
- Keyboard controls for desktop.
- Flap, glide, dive boost, and brake flight actions.
- Checkpoints that reward accurate flying with speed and energy boosts.
- Race progress, speed, altitude, and position HUD.
- Ultra, High, and Performance graphics presets.
- Sprint and longer circuit race lengths.
- Responsive layout for phone and desktop.
- Basic offline caching through a service worker after the first successful visit on a supported HTTPS host.

## Controls

| Action | Android / Touch | Keyboard |
|---|---|---|
| Steer left/right | Drag the left joystick horizontally | `A` / `D` or `←` / `→` |
| Climb / descend | Drag the joystick vertically | `W` / `S` or `↑` / `↓` |
| Flap | `WING FLAP` button | `Space` |
| Dive boost | `DIVE BOOST` button | `Shift` |
| Glide | `GLIDE` button | `G` |
| Brake | `BRAKE` button | `B` |
| Switch camera | `CAM` button | `C` |
| Pause / resume | `Ⅱ PAUSE` button | `P` |

Tip: flap to gain speed, use glide to recover energy, and line up with the glowing checkpoint rings.

## Run locally

### Simplest option
Double-click `index.html` and open it in a modern browser.

### Local web server (recommended)
If Python is installed, run this from the repository folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish to GitHub Pages

1. Create a new repository on GitHub, for example `elagle-rush-sky-dominion`.
2. Extract this ZIP on your device.
3. Upload **all files and folders inside** `ELAGLE-RUSH-SKY-DOMINION` to the repository root. Keep the `.github/workflows/pages.yml` folder; it is needed for automatic deployment.
4. Commit the files to the `main` branch.
5. Open **Settings → Pages**.
6. Under **Build and deployment → Source**, select **GitHub Actions**.
7. The included workflow will deploy the site after a push. Check the **Actions** tab for deployment status, then open the URL shown in the Pages settings.

If you use Git from a computer, you can instead clone the empty repository, copy these project files into it, then run `git add .`, `git commit -m "Add ELAGLE RUSH game"`, and `git push`.

## Project structure

```text
ELAGLE-RUSH-SKY-DOMINION/
├── index.html                 # Complete playable game (HTML, CSS, JS)
├── manifest.webmanifest       # Basic installable web-app metadata
├── sw.js                      # Offline cache for the app shell
├── assets/
│   └── icon.svg               # App / browser icon
├── .github/
│   └── workflows/
│       └── pages.yml          # GitHub Pages deployment workflow
├── .gitignore
├── LICENSE                    # MIT License
└── README.md                  # This documentation
```

## Graphics and performance

- **Ultra:** adds more atmospheric rays, feather strokes, and particle effects.
- **High:** uses a reduced visual-effects workload.
- **Performance:** reduces decorative particles and feather detail for lower-end devices.

Actual frame rate depends on the browser, device GPU, screen resolution, and thermal conditions. This prototype uses Canvas 2D and does not provide true 3D geometry, skeletal feather simulation, or physically accurate computational fluid dynamics.

## Roadmap

- [ ] True 3D scene using WebGL / Three.js or Babylon.js.
- [ ] Rigged eagle model with articulated wings and feather meshes.
- [ ] More accurate aerodynamic flight model and wind / thermal volumes.
- [ ] Multiple tracks, race modes, and unlockable eagle skins.
- [ ] Audio, settings persistence, and accessibility options.
- [ ] Performance profiling on a range of Android devices.

## Contributing

Issues and pull requests are welcome. Please include your browser, device, reproduction steps, and screenshots or console errors when reporting a bug.

## License

Released under the MIT License. See [LICENSE](LICENSE).
