# ASCII Pattern Generator

A small demo app that generates live ASCII art patterns, with all parameters controlled through [DialKit](https://github.com/joshpuckett/dialkit).

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`). Use the DialKit panel in the top-right to tweak pattern type, size, density, colors, animation, and more.

## Patterns

- **Waves** — sine/cosine interference
- **Checker** — tiled checkerboard
- **Spiral** — polar spiral field
- **Rings** — concentric ripples
- **Diamonds** — Manhattan-distance diamonds
- **Noise** — seeded pseudo-random
- **Plasma** — layered plasma field
- **Cross Hatch** — cross-hatched stripes

## Stack

- Vite + React + TypeScript
- [dialkit](https://www.npmjs.com/package/dialkit) for real-time parameter controls
- [motion](https://motion.dev/) (DialKit peer dependency)
