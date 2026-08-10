import "dotenv/config";
import express from "express";
import cors from "cors";
import weatherRoutes from "./src/routes/weather.routes.mjs";

const app = express();

// Accept requests from any localhost/127.0.0.1 port during development
// (Vite automatically picks 5174, 5175, etc. if 5173 is already in use),
// plus any explicit production origins (e.g. your Surge domain) listed in
// ALLOWED_ORIGINS as a comma-separated list, e.g.:
//   ALLOWED_ORIGINS=https://climaflow.surge.sh,https://www.climaflow.surge.sh
const LOCALHOST_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;
const EXTRA_ORIGINS = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser requests (like curl/Postman) with no origin header
      if (!origin || LOCALHOST_ORIGIN.test(origin) || EXTRA_ORIGINS.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "ClimaFlow Weather API is running." });
});

// Weather API routes
app.use("/api/weather", weatherRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// Centralized error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || "Something went wrong on the server.",
  });
});

export default app;
