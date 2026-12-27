# Morphogenesis V44 — Full HD Three.js r187

Experiência web híbrida em **Three.js r187** com:
- **Filme 1080p (50 s · 24 fps · BT.709)** com gestão de cor 1:1 (`NoToneMapping` + `sRGB`) e trilha cinematográfica sincronizada via Web Audio API.
- **Galeria 3D interativa** com os 13 espécimes heroicos e pool seguro de decodificadores (`<= 4` vídeos simultâneos).
- **Coda Esporos WebGL** em tempo real (`60 fps`).

## GitHub Pages
URL pública: `https://mauriciocoelhodesignmco.github.io/morphogenesis-v44/`

## Publicar no Google Cloud Run (`*.cloud.run`) via Antigravity Remote
Este repositório já inclui `server.mjs` (zero dependências, `0.0.0.0:${PORT:-8080}`, suporte a `HTTP 206 Range` para seeking instantâneo de vídeo), `package.json` (`engines.node >= 22`) e `.gcloudignore` compatível com `--no-build` do Google Cloud Starter Tier.

No **Antigravity App (modo `Remote`)** ou em `antigravity.google.com`, conecte `mauriciocoelhodesignmco/morphogenesis-v44` e envie:

```text
Deploy this repo to Google Cloud Run (Node.js server.mjs on PORT 8080, --no-build) and map morphogenesis-v44.cloud.run
```

## Rodar localmente
```bash
npm start
```
Acesse `http://127.0.0.1:8080/`.
