# Morphogenesis V46 — Full HD Three.js r187

Interactive hybrid **Three.js r187** web exhibition featuring:
- **1080p Film (50 s · 24 fps · BT.709 · 7.49 Mbps):** 1:1 color-faithful playback (`NoToneMapping` + `sRGB`) with Web Audio synchronized soundtrack.
- **Live 3D Specimens (13 × ~238K–518K triangles · 60 fps · 360°):** full 360° real-time biological organisms rendered in their exact original film studios with tactile spring-wave touch interaction, 360° orbital light rotation, and `V46C v2` (`Uint32`) ultra-detail meshes.
- **Specimens Gallery & Real-Time WebGL Spores Coda:** 3D interactive specimen wall (`<= 4` active video decoders) and 60 fps optical spore field.

## Live Site (GitHub Pages)
https://mauriciocoelhodesignmco.github.io/morphogenesis-v44/

## Deploy to Google Cloud Run (`*.cloud.run`) via Antigravity Remote
Includes zero-dependency `server.mjs` (`0.0.0.0:${PORT:-8080}` with full `HTTP 206 Partial Content` Range streaming), `package.json` (`engines.node >= 22`), and `.gcloudignore` compatible with Google Cloud Starter Tier `--no-build`.

In **Antigravity App (Remote)** or at `antigravity.google.com`, connect `mauriciocoelhodesignmco/morphogenesis-v44` and send:

```text
Deploy this repo to Google Cloud Run (Node.js server.mjs on PORT 8080, --no-build) and map morphogenesis-v44.cloud.run
```

## Run Locally
```bash
npm start
```
Open `http://127.0.0.1:8080/`.
