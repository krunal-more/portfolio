# Krunal More — Mechanical Engineering Portfolio

Premium, cinematic portfolio for Krunal Mahesh More: mechanical engineering
student, Student Council President, prototype maker, competition builder and
creator of the M.A.X AI assistant.

The hero contains a procedural Three.js mechanical assembly. Its turbine,
bearings, shaft, gear, bolts and illuminated core are generated as real WebGL
geometry and respond to scrolling and pointer movement.

## Prerequisites

- Node.js `>=22.13.0`

## Run locally

```bash
pnpm install
pnpm dev
```

Open the local address printed in the terminal.

## Production build

```bash
pnpm build
pnpm start
```

## GitHub Pages

This repository includes a GitHub Actions workflow that builds and publishes
the actual portfolio instead of rendering this README. In the repository, open
`Settings → Pages`, set **Source** to **GitHub Actions**, then run the
`Deploy portfolio to GitHub Pages` workflow from the Actions tab.

## Main structure

- `app/Portfolio.tsx` — portfolio content and interactions
- `app/EngineAssembly3D.tsx` — procedural WebGL centerpiece
- `app/globals.css` — responsive visual system and motion
- `public/images/` — portfolio photographs, certificates and project media

## Contact

- Email: [krunalmore13jan@gmail.com](mailto:krunalmore13jan@gmail.com)
- Instagram: [@krunal_m_more13](https://www.instagram.com/krunal_m_more13)

Built with React, vinext and Three.js.
