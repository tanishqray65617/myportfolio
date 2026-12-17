# AGENTS.md — Tanishq Ray Portfolio

Persistent creative, architectural, and engineering guidelines for all coding agents working on this repository.

## 1. Creative Direction & Aesthetic Principles

- **Identity**: Personal portfolio for **Tanishq Ray** — Artificial Intelligence & Data Science undergraduate, developer, and researcher.
- **Philosophy**: Experimental brutalism, artistic expression, creative typography, editorial graphic design, ingenious minimalism, high-end motion design, and technically ambitious frontend interactions.
- **Art Direction**: Every component must feel independently art-directed rather than template-based or AI-generated.
- **Typography**: Typography is a primary visual element. Use scale contrast, tight tracking, expressive letterforms, and editorial hierarchy.
- **Composition**: Prefer intentional asymmetry over generic centred layouts. Use whitespace (negative space) as an active compositional element.
- **Anti-Patterns (Strictly Avoid)**:
  - Excessive rounded corners (`rounded-xl` / `rounded-2xl` cards)
  - Glassmorphism (`backdrop-blur` panels)
  - Decorative gradients, neon glows, or drop-shadow bloat
  - Generic SaaS-style bento grids, badge pills, or boilerplate hero sections
  - Unnecessary decorative motion or generic bounce/zoom effects

## 2. Visual Foundation & Design Tokens

- **Initial Palette**: Strictly monochromatic (black, white, and neutral tonal steps) defined via CSS custom properties and TypeScript design tokens in `src/styles/tokens.css` and `src/styles/theme.ts`.
- **Colour Restraint**: Do not introduce or finalize additional brand accent colours unless explicitly instructed.
- **Fonts**: Use locally hosted fonts (`@fontsource-variable/space-grotesk`, `@fontsource/space-mono`, and custom assets in `src/fonts/`) to avoid FOUT/FOUC and external font latency.

## 3. Motion & Interaction Standards

- **Purposeful Choreography**: Animations must have purpose, rhythm, and personality. Prioritize original interactions (masked reveals, SVG stroke choreography, typographic tension) over excessive decorative movement.
- **GSAP + Lenis Architecture**:
  - Lenis is the single smooth-scroll controller, synchronized with GSAP's `ScrollTrigger` and `gsap.ticker` in `src/animations/scroll.ts`.
  - Never create duplicate `requestAnimationFrame` loops for scrolling or independent ScrollTrigger tickers.
  - Always wrap component animations in `gsap.context()` (or `@gsap/react` `useGSAP`) and clean up timelines/listeners on unmount.
- **Custom Implementations**: Prefer custom SVG, CSS, GSAP, and WebGL (Three.js / R3F) implementations over third-party UI/animation widget libraries.
- **Performance**: Avoid unnecessary WebGL rendering for simple typography or flat 2D layouts. Keep GPU/CPU usage disciplined.
- **Accessibility**: Always respect `prefers-reduced-motion: reduce`. Provide immediate, readable static states when reduced motion is enabled.

## 4. Architecture & Scope Discipline

- **Directory Structure**:
  - `src/components/` — Reusable UI and motion components (isolated, modular)
  - `src/layouts/` — Page shells and structural wrappers
  - `src/sections/` — Top-level portfolio sections (added incrementally as instructed)
  - `src/animations/` — GSAP timelines, Lenis/ScrollTrigger setup, easing & motion presets
  - `src/hooks/` — Reusable React hooks (media queries, reduced motion, readiness)
  - `src/styles/` — Global styles, CSS custom properties, typography & theme tokens
  - `src/utilities/` — Pure helper functions and resource trackers
  - `src/assets/` — Static images, SVGs, and media
  - `src/fonts/` — Locally hosted custom font files and `@font-face` declarations
  - `src/webgl/` — Future Three.js / React Three Fiber scenes and shaders
- **Incremental Development**:
  - Do **not** modify previously approved components unnecessarily.
  - Do **not** invent or scaffold new website sections without explicit instructions.
  - Approach every new component as an independently art-directed experience.
