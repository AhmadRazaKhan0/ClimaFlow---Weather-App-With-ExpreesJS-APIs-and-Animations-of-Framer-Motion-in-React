import app from "./app.mjs";

// Local-only entry point. When deployed to Vercel, app.mjs is imported
// directly by api/index.mjs as a serverless function instead — Vercel
// manages the listening/port itself, so app.listen() never runs there.
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`ClimaFlow API server running on http://localhost:${PORT}`);
});
