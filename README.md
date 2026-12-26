# ELAGLE RUSH — SKY DOMINION (Cinematic Hybrid Eagle)

A browser-based 3D flight-racing prototype built with Three.js.

## Included
- Procedural 3D hybrid eagle: dark brown body, pale head and tail, golden hooked beak, eyes, legs and layered flight feathers.
- Hierarchical articulated wing assemblies with animated shoulder and elbow groups (flap / glide / dive response).
- Alpine-inspired 3D environment: mountain ranges, snow caps, pine forest, cloud banks, lighting, fog and shadows.
- Five AI rivals, checkpoint gates, race HUD, touch joystick and keyboard controls.
- Third-person chase and first-person camera modes.
- Original generated texture maps under `assets/textures/`.

## Run locally
The project uses ES modules and loads Three.js from jsDelivr, so internet is required.
```bash
python -m http.server 8000
```
Open `http://localhost:8000`.

## Controls
- WASD / Arrow keys: steer
- Space: flap
- Shift: dive boost
- G: glide
- B: brake
- C: switch camera
- P: pause
- Touch: left joystick + right action buttons

## GitHub Pages
Upload the contents of this folder to the repository root. Enable GitHub Pages with a static deployment workflow or Pages from the main branch. The `index.html` file must be at the published root.

## Important technical note
This is a procedural Three.js model assembled from real 3D meshes and a hierarchical animation rig. It is not a scanned bird, photogrammetry asset, or externally authored professional GLB. Cinematic refers to the rendering setup, detailed procedural geometry, lighting and materials; visual fidelity and FPS depend on the device/browser. The High/Performance menu entries are quality presets for the next optimization pass; current renderer uses the cinematic render path.
