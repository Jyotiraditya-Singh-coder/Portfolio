# Jyotiraditya Singh — Portfolio v2

Interactive developer portfolio built with **React + Vite + Tailwind CSS v4**, powered by **Lenis**, **Vanta.js**, **GSAP + ScrollTrigger**, **Three.js**, **SplitType**, **Typed.js**, **Vanilla-Tilt**, and **Canvas Confetti**.

## Motion & Visual Stack

- **Lenis (`lenis`)**: Inertial smooth scrolling synchronized to `gsap.ticker` (`autoRaf: false`).
- **Vanta.js (`vanta` + `three@0.134.0`)**: Interactive real-time WebGL shaders (`NET`, `HALO`, `WAVES`, `FOG`, `RINGS`) with live preset hot-swap.
- **GSAP + ScrollTrigger (`gsap`, `@gsap/react`)**: Pinned horizontal flagship showcase, velocity-reactive dual tech marquee, `quickTo` custom cursor, and scroll reveals.
- **Three.js (`three@0.134.0`)**: Interactive 3D wireframe polyhedron & skill constellation in the Technical Matrix section.
- **SplitType (`split-type`)** & **Typed.js (`typed.js`)**: Kinetic hero typography and role telemetry typing.
- **Vanilla-Tilt (`vanilla-tilt`)** & **Canvas Confetti (`canvas-confetti`)**: Physical 3D tilt cards with glare and interactive confirmation micro-feedback.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

The Vite configuration sets `base: './'` so the built `dist/` bundle deploys cleanly to GitHub Pages (`https://jyotiraditya-singh-coder.github.io/Portfolio/`) or any static host.
