# 🦅 ELAGLE RUSH V2.0 — SKY DOMINION

A 3D browser eagle-racing prototype set in a procedural Alpine mountain environment.

## What this is
This version uses **Three.js and WebGL** for a real 3D scene: 3D eagle meshes, articulated wings, procedural Alpine peaks, low-poly pine forests, cloud volumes, lighting, shadows, race gates, AI opponents, and chase / first-person camera modes.

It is a playable **3D prototype**, not yet a AAA production game. Eagle models and landscape are procedurally assembled from geometry; no licensed third-party 3D model packs are included. Wingtip vortices and high-fidelity CFD are future work, not implemented as scientifically accurate simulations.

## Included asset pack
- Nine 2048×2048 PBR texture sets: alpine rock, alpine snow, alpine grass, eagle feather, glacier ice, pine bark, alpine cloud, eagle wing detail, and high-altitude sky.\n- 4096×2048 Alpine sky panorama, eagle flight sprite atlas, color-grading LUT, and wind-particle sprite.
- Each set includes base color, normal, and roughness maps.
- Original generated WAV audio: looping alpine wind ambience, wing flap, checkpoint chime, dive boost, high-altitude wind, mountain ambience, and race countdown tones.
- Texture maps are loaded by the Three.js environment material setup; audio cues are loaded by the race UI.

## Features
- True 3D WebGL scene powered by Three.js 0.160.0.
- Procedural eagle character with articulated wings and feather-like geometry.
- Alpine peaks, snow caps, pine forest, layered clouds, atmospheric fog and directional sunlight.
- Single-player race against five AI eagle rivals.
- Checkpoint gates, speed / energy reward, race progress and position.
- Chase and first-person camera modes.
- Touch joystick and mobile action buttons.
- Keyboard controls.
- Ultra / High / Performance graphics selection.
- Responsive UI for Android browsers and desktop browsers.\n- PBR terrain and snow texture maps, plus original sound effects and wind ambience.\n- Sound on/off control (M on keyboard).

## Run
The project uses a CDN import map for Three.js, so internet access is required on first load.

### Local server
```bash
python -m http.server 8000
```
Open `http://localhost:8000`.

Opening `index.html` directly with `file://` may fail because browser ES modules require a local web server.

## Controls
| Action | Touch | Keyboard |
|---|---|---|
| Steer | Left joystick | WASD / arrow keys |
| Flap | WING FLAP | Space |
| Dive boost | DIVE BOOST | Shift |
| Glide | GLIDE | G |
| Brake | BRAKE | B |
| Switch camera | CAM button | C |
| Pause | PAUSE button | P |

## GitHub Pages
1. Create a public repository, e.g. `elagle-rush-v2`.
2. Upload all files and folders from this project to the repository root.
3. Commit to branch `main`.
4. Open **Settings → Pages → Build and deployment**.
5. Choose **GitHub Actions** as the source.
6. The workflow in `.github/workflows/pages.yml` deploys the static site.
7. Open the published Pages URL. Wait for the CDN library to load.

## Project tree
```text
ELAGLE-RUSH-V2/
├── index.html
├── README.md
├── LICENSE
├── .gitignore
├── src/
│   ├── main.js
│   ├── eagle.js
│   ├── world.js
│   └── style.css
├── assets/
│   └── textures/        # Reserved for authored texture maps
└── .github/
    └── workflows/
        └── pages.yml
```

## About the 50 MB target
The project is intentionally not padded with dummy data. This source package is smaller because the 3D geometry is generated procedurally and Three.js is loaded from a CDN. A meaningful ~50 MB build should add genuine optimized GLB eagle / environment models, PBR texture sets, sound effects, music, and optionally bundle the Three.js runtime locally. The download ZIP size is not the same as the final browser memory footprint.

## Roadmap
- [ ] Replace procedural eagle with a professionally rigged GLB model.
- [ ] Add physically-based feather material and feather deformation.
- [ ] Add wind volumes, thermal updrafts and wingtip vortex particle trails.
- [ ] Add real sound design and music.
- [ ] Add multiple Alpine race routes and weather states.
- [ ] Add persistent settings and accessibility options.
- [ ] Profile and optimize on target Android phones.

## License
MIT. See `LICENSE`.
