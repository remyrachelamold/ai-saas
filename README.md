# NovaMind — AI SaaS Landing Page

A premium dark-mode landing page built with React, Vite, Tailwind CSS v4, and Framer Motion.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## Tailwind CSS

This project uses **Tailwind CSS v4** with the official Vite plugin (no separate PostCSS config required).

### Stack

- `tailwindcss` — core framework
- `@tailwindcss/vite` — Vite integration (processes CSS at build time)

### File structure

```
tailwind.config.js     # Content paths (IDE + explicit scanning)
src/
  index.css            # Entry: imports all style modules
  styles/
    tailwind.css       # @import "tailwindcss", @config, @source
    theme.css          # @theme design tokens (colors, fonts)
    base.css           # @layer base global styles
    utilities.css      # @layer utilities (.glass, .gradient-text, …)
```

### Configuration

| What            | Where                                      |
| --------------- | ------------------------------------------ |
| Design tokens   | `src/styles/theme.css` (`@theme { … }`)    |
| Custom classes  | `src/styles/utilities.css`                 |
| Content globs   | `tailwind.config.js` + `@source` in CSS    |
| Vite plugin     | `vite.config.js` → `tailwindcss()`         |

### Adding styles

1. **Use utilities in JSX** — e.g. `className="rounded-xl bg-violet-600 px-4 py-2"`.
2. **Extend the theme** — add variables in `src/styles/theme.css`:

   ```css
   @theme {
     --color-accent: #22d3ee;
   }
   ```

   Then use `bg-accent` or `text-accent` in components.

3. **Reusable classes** — add to `src/styles/utilities.css` inside `@layer utilities`.

### Editor support

Install the [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) extension (recommended via `.vscode/extensions.json`) for autocomplete, linting, and class sorting in JSX.

## Project structure

```
src/
  components/
    layout/       Navbar, Footer
    sections/     Hero, Features, Pricing, …
    ui/           Button, FadeIn, SectionHeader, …
  lib/constants.js
  App.jsx
  main.jsx
```

## Tech stack

- React 19 + Vite 8
- Tailwind CSS 4
- Framer Motion
- Lucide React
