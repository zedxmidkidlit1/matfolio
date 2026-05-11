# Matfolio

Matfolio is a modern personal portfolio starter built for 2026 frontend standards: fast static delivery, strict TypeScript, Tailwind CSS v4 styling, and Material-inspired native web components through M3E.

The project is intentionally small and production-oriented. It gives you a clean foundation for a personal brand site, selected work, skills, process notes, and contact flow without pulling in a heavy client-side framework.

## Tech Stack

- Astro 6 for static-first rendering and fast page delivery
- Tailwind CSS 4 through the official Vite plugin
- M3E Web Components for buttons, cards, chips, and Material-style interaction primitives
- TypeScript 6 with Astro strict configuration
- Geist variable font through Fontsource
- Lucide Astro icons for lightweight interface iconography

## Features

- Single-page professional portfolio layout
- Responsive hero, selected projects, stack, process, and contact sections
- M3E component integration with scoped theme tokens
- Full M3E component coverage on the main portfolio surface
- Material 3 canonical layouts: feed, list-detail, and supporting pane
- Dark/light theme support with early theme bootstrapping to reduce FOUC
- Dark visual system with high-contrast accent color
- Static build output suitable for GitHub Pages, Netlify, Vercel, or any static host
- Clean project data separated in `src/data/portfolio.ts`

## Getting Started

Requirements:

- Node.js 22.12.0 or newer
- npm

Install dependencies:

```sh
npm install
```

Start the local development server:

```sh
npm run dev
```

Open the local site:

```txt
http://localhost:4321/
```

## Quality Checks

Run Astro type and template diagnostics:

```sh
npm run check
```

Create a production build:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

## Project Structure

```txt
matfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.astro
│   │   └── Header.astro
│   ├── data/
│   │   └── portfolio.ts
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Customization

Edit portfolio content in:

```txt
src/data/portfolio.ts
```

Update the page composition in:

```txt
src/pages/index.astro
```

Tune Tailwind utility usage, global theme tokens, and M3E component variables in:

```txt
src/styles/global.css
```

## M3E Notes

M3E components are registered in `src/layouts/Layout.astro` using side-effect imports:

```js
import '@m3e/web/button';
import '@m3e/web/card';
import '@m3e/web/chips';
import '@m3e/web/divider';
```

The current UI uses:

- `m3e-button`
- `m3e-card`
- `m3e-chip-set`
- `m3e-assist-chip`

## Deployment

The project builds to static files in `dist/`.

```sh
npm run build
```

Deploy the generated `dist/` directory to your preferred static hosting provider.

## Repository

```txt
https://github.com/zedxmidkidlit1/matfolio.git
```
