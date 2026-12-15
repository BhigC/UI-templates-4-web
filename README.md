# UI Templates 4 Web

Reusable dark/light tactile web interface template inspired by modern interactive studio portals, built with React, TypeScript, and Vite.

## What's included

- **Dual-theme tactile design tokens (`src/styles/tokens.css`):** Crisp dark (`#0a0a0b`) and light (`#fafaf9`) surfaces, electric blue primary accents (`#0054ff`), tight negative-tracking `Geist` typography, and embossed inner-bevel shadows (`--emb`, `--embDeep`) for pills, buttons, and cards.
- **Sticky floating pill topbar (`src/components/Topbar.tsx`):** Glassmorphic pill navigation with inline badge chips, `/` keyboard-triggered search trigger, theme toggle, icon badges, embossed primary CTA, and responsive mobile slide-over drawer.
- **Hero showcase & interactive canvas banner (`src/components/HeroView.tsx`, `src/components/DitherBanner.tsx`):** Dual embossed announcement pills with pixel arrows, animated shimmer headline word, tilted sticker badge CTA, and a live Bayer pixel-dithered wave shader canvas with a spinning 3D chrome medallion.
- **Explore / Showcase view (`src/components/ShowcaseView.tsx`):** Featured hero stage with thumbnail switcher strip, genre filter bar, and horizontal card shelves.
- **Create / Setup view (`src/components/CreateView.tsx`):** Shimmer hero, copyable agent/CLI prompt box with instant feedback, and underline documentation tabs.
- **Command search modal (`src/components/SearchModal.tsx`):** Press `/` from anywhere to open, filter templates with keyboard navigation (`↑` / `↓` / `↵` / `Esc`), and jump straight to items.
- **Floating ambient radio dock (`src/components/RadioDock.tsx`):** Bottom-right embossed dock with a 3-column station popover (`Stations` / `Tracks` tabs) and built-in Web Audio synth playback.

## Run locally

```bash
npm install
npm run dev
```

## Customize for your site

1. Edit brand name, navigation, hero copy, showcase items, prompt snippets, radio channels, and footer links in `src/data/siteConfig.ts`.
2. Tune dark/light colors, embossed bevels, radii, and type scale in `src/styles/tokens.css`.
3. Add or rearrange views and sections in `src/App.tsx`.
