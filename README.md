# Atmosly SpaceX Mission Explorer

A lightweight React + TypeScript app for exploring SpaceX launches. It supports search, year and success filters, favorites with `localStorage` persistence, and a detail modal layered over the list using router background state.

## Tech Stack
- React `19.x` with TypeScript
- Vite `7.x` for dev/build
- React Router `7.x` for routing and modal background state
- Tailwind CSS `v4` with `@tailwindcss/postcss`
- Testing Library + Vitest (`jsdom`), `@testing-library/jest-dom`, `@testing-library/user-event`
- ESLint (flat config), TypeScript strict mode

## Features
- Search launches and filter by year/success
- Toggle favorites and persist to `localStorage` (`key: "favorites"`)
- Detail modal with mission info and external links
- Responsive, accessible basics (Escape closes modal, semantic elements)

## Requirements
- Node.js `>= 18` (recommended `18.x` or `20.x`)
- npm `>= 9`

## Quick Start
1. Install dependencies
   - `npm install`
2. Start the dev server
   - `npm run dev`
   - Open `http://localhost:5173/`
3. Build for production
   - `npm run build`
4. Preview the production build locally
   - `npm run preview`

## Scripts
- `npm run dev` — start Vite dev server
- `npm run build` — type-check (`tsc -b`) and build with Vite
- `npm run preview` — preview the built `dist/` bundle
- `npm run test` — run Vitest in `jsdom` with project setup
- `npm run lint` — run ESLint across the repo

## Testing
- Runner: Vitest (`jsdom` environment)
- Setup: `src/setupTests.ts`
  - Extends `expect` with `@testing-library/jest-dom` matchers
  - Cleans up the DOM after each test
- Example tests:
  - Filtering list: `src/__tests__/launches-filter.test.tsx`
  - Favorites persistence: `src/__tests__/favorites-persistence.test.tsx`
  - Detail modal rendering: `src/__tests__/detail-view.test.tsx`
- Mocking fetch:
  - Tests use `vi.stubGlobal('fetch', ...)` to return canned responses from SpaceX endpoints.

Run tests:
- `npm run test`

## Tailwind v4 Notes
- CSS entry: `src/index.css` uses `@import "tailwindcss"` (v4 syntax).
- Gray palette changes: Tailwind v4 removes many `gray-*` utilities; this app migrates to `zinc-*` equivalents.
- PostCSS plugin: `postcss.config.js` uses `@tailwindcss/postcss` with `autoprefixer`.

## Project Structure
```
spacex/
├── src/
│   ├── main.tsx                # Router + FavoritesProvider
│   ├── App.tsx                 # Layout and header/footer
│   ├── index.css               # Tailwind v4 import + base styles
│   ├── pages/LaunchesPage.tsx  # Filters, list, and detail modal layer
│   ├── components/             # UI components (Card, Filters, Modal, etc.)
│   ├── context/FavoritesContext.tsx
│   ├── api/spacex.ts           # Fetches launches/rockets, maps rocket names
│   ├── __tests__/              # Vitest + RTL tests
│   └── types.ts
├── tailwind.config.js          # Content paths
├── postcss.config.js           # Tailwind v4 plugin + autoprefixer
├── vite.config.ts              # Vite + Vitest test config
├── tsconfig.*.json             # TypeScript configs (tests excluded from app build)
└── package.json
```

## Known Limitations
- SpaceX API availability:
  - The app fetches `v4` endpoints directly at runtime; network latency or downtime will affect data. No caching layer is implemented.
- Client-side filtering:
  - All filtering happens in-memory; initial load fetches full datasets.
- Modal accessibility:
  - Basic Escape-to-close is implemented; focus trap and return-focus could be improved.
- Dev server CSS warnings:
  - Browsers sometimes show `net::ERR_ABORTED` for `index.css` during dev navigation; this is a benign cancellation and doesn’t affect styling.

## Troubleshooting
- Unstyled UI in dev:
  - Ensure `postcss.config.js` uses `@tailwindcss/postcss`, hard refresh the page, or restart the dev server.
- Build/type errors from tests:
  - Tests are excluded from the app TypeScript build via `tsconfig.app.json`. Use `npm run test` to validate tests separately.
- Router modal not opening:
  - Detail routes rely on `state.background` when navigating; direct deep links render the page but without a background list.





Notes:
- Ensure Node `>=18` on Netlify. If needed, set the Node version in Site settings → “Build & deploy” → “Environment”.
- SPA redirects: handled via `netlify.toml` and `public/_redirects` (`/* → /index.html 200`).

## License
- No license file is included. Add a license if you plan to distribute.