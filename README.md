# Campaura Mobile Design

Figma Make code bundle for the Campaura student wellness mobile UI (repo: AuraWheel).

Original design: https://www.figma.com/design/AQYSCFSJjBYpKbWBdSlRUY/AuraWheel-Mobile-Design

## Setup

```bash
npm install
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server (port 3000) |
| `npm run build` | Typecheck + production build to `build/` |
| `npm run typecheck` | TypeScript `--noEmit` |
| `npm run lint` | ESLint |
| `npm test` | Vitest smoke tests |
| `npm run preview` | Preview the production build |

## Project layout

```
src/
  App.tsx
  main.tsx
  index.css
  components/          # app screens + BottomNav + CampauraLogo
    ui/                # shadcn/Radix primitives (bundled from Figma Make)
    figma/             # Figma Make helpers
public/                # static assets (Campaura logo + favicon)
```

`src/components/ui` is kept for the Figma Make kit but excluded from `tsc` for now (unused by app screens). ESLint also ignores that folder.
