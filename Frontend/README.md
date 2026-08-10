# ClimaFlow — Frontend

Built with **React.js + TypeScript + SCSS**, consuming the Custom Weather API from `../Backend`.

## Tech used (exactly as specified)
- React.js + TypeScript
- SCSS
- **Anime.js** — animates the °C/°F toggle knob (`src/components/Toggle`)
- **Barba.js** — smooth transitions between the Home and Forecast pages (`src/lib/barba.ts`)
- **Lenis** — smooth scrolling on every page (`src/lib/useLenis.ts`)
- **Framer Motion** — powers every other animation/interaction layer:
  - `MagneticField` — "iron filing" particle background pulled toward the pointer
  - `MagneticCursor` — iOS-style pointer that snaps/stretches onto `[data-magnetic]` elements
  - `ParallaxBackground` — scroll-linked depth blobs (`useScroll` + `useTransform`)
  - `BlindsReveal` — blinds/curtain-style reveal on every page load
  - `Navbar` — dock-style "management bar" links that magnify near the pointer
  - Animated icons (weather icon, forecast icons, dark-mode sun/moon)

## New in this update
- **Fixed**: the flashing vertical scrollbar that appeared briefly when navigating
  Today ⇄ Forecast (root cause: both pages' containers briefly stacked in the
  document during the Barba swap; fixed via `scrollbar-gutter: stable` +
  taking the transitioning containers out of flow — see `global.scss` and `lib/barba.ts`).
- **Dark mode** — toggle in the navbar, persisted to `localStorage`
  (`weather-app:theme`) and applied instantly on load (no flash).
- **Remembered searches** — the last city/country you search is saved to
  `localStorage` (`weather-app:last-city`) and restored automatically, even
  across the Home/Forecast pages and after closing the browser.
- **New color palette** applied across the whole UI (light + dark variants):
  https://coolors.co/palette/0b090a-161a1d-660708-a4161a-ba181b-e5383b-b1a7a6-d3d3d3-f5f3f4-ffffff


## Architecture note (Barba.js + React)
Barba.js transitions real, separate pages (`index.html` = Home, `forecast.html` = Forecast),
each with its own React root. Vite is configured with both as build entries. When Barba
swaps the `data-barba="container"` element between pages, the corresponding page's React
tree is unmounted/mounted via `src/mount/home.tsx` and `src/mount/forecast.tsx`, keeping
React state consistent with the transitioned DOM.

## Setup
```bash
cd Frontend
npm install
npm run dev
```

Runs on `http://localhost:5173`. Make sure the Backend is running on `http://localhost:5000`
first (see `Backend/README.md`), since all weather data is fetched **through the Backend API**
(`src/api/weather.ts` → `VITE_API_BASE_URL` in `.env`), never directly from a third-party provider.

## Responsiveness
All layout uses fluid units (`clamp()`, `%`, `fr`, `minmax()`) and mobile-first breakpoints
defined in `src/styles/_variables.scss`, remaining usable from very narrow widths up through
desktop, including the required mobile viewport around 412 × 866.

## Build
```bash
npm run build
```
Outputs both `index.html` and `forecast.html` bundles to `dist/`.
