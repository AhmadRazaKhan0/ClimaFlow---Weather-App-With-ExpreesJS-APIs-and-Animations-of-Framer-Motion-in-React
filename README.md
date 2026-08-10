# ClimaFlow

A weather app with a custom **Express.js** API (`Backend/`) and a **React + TypeScript + SCSS**
frontend (`Frontend/`) animated with Anime.js, Barba.js, Lenis, and Framer Motion.

- `Backend/README.md` — API setup, endpoints, environment variables
- `Frontend/README.md` — UI setup, architecture, features

## Quick local run
```bash
# Terminal 1
cd Backend && npm install && npm run dev      # http://localhost:5000

# Terminal 2
cd Frontend && npm install && npm run dev     # http://localhost:5173
```

## Deploying
Surge (used for the Frontend) only serves **static files** — it cannot run the Express
Backend on its own. The Backend deploys to **Vercel** instead (as a serverless function,
free tier) via `Backend/api/index.mjs` + `Backend/vercel.json`. The Frontend's
`.env.production` must then point `VITE_API_BASE_URL` at that Vercel URL before running
`npm run build`. See the full step-by-step guide provided alongside this project for
exact commands (Vercel + Surge hosting + Git/GitHub push).
