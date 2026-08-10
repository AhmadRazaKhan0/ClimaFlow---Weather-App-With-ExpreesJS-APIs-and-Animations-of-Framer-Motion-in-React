# ClimaFlow — Backend

Custom Weather API built with **Express.js**, **Node.js**, and **Nodemon**.
- `app.mjs` — the Express app itself (routes, middleware). Used both locally and on Vercel.
- `server.mjs` — local-only entry point (`app.listen(...)`).
- `api/index.mjs` + `vercel.json` — Vercel serverless entry point (deployment only).

Configuration lives in `.env`.

## Tech
- Node.js + Express.js
- Nodemon (dev auto-restart)
- dotenv (.env config)
- cors

## Setup (local)
```bash
cd Backend
npm install
npm run dev     # nodemon, auto-restarts on changes
# or
npm start        # plain node
```

Server runs on `http://localhost:5000` by default (see `.env`).

## Environment variables (`.env`)
```
PORT=5000
WEATHER_API_KEY=0a841e33c7416d48adea8ca4cf9e5cf0
WEATHER_API_BASE_URL=https://api.openweathermap.org/data/2.5
ALLOWED_ORIGINS=https://climaflow.surge.sh
```
`ALLOWED_ORIGINS` is a comma-separated list of production frontend origins allowed
to call this API (any `localhost` port is always allowed automatically in dev).

## Deploying to Vercel
See the main step-by-step guide, but in short:
```bash
cd Backend
npm install -g vercel
vercel login
vercel            # first deploy, links/creates the project
vercel env add WEATHER_API_KEY
vercel env add WEATHER_API_BASE_URL
vercel env add ALLOWED_ORIGINS
vercel --prod     # deploy to your permanent production URL
```

## Endpoints

### `GET /api/weather/current`
Query params: `city` **OR** (`lat` and `lon`)

```
GET /api/weather/current?city=Karachi
GET /api/weather/current?lat=24.86&lon=67.00
```

### `GET /api/weather/forecast`
Query params: `city` **OR** (`lat` and `lon`)

```
GET /api/weather/forecast?city=Karachi
```

Both endpoints return:
```json
{ "success": true, "data": { ... } }
```

This API is consumed exclusively by the `Frontend` app via `VITE_API_BASE_URL`.

