// Vercel treats any file in /api as a serverless function. Exporting the
// Express app directly here lets @vercel/node handle every request
// (GET/POST/etc, any path) through the exact same app used locally in
// server.mjs — no route duplication needed.
import app from "../app.mjs";

export default app;
