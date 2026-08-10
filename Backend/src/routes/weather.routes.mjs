import { Router } from "express";
import { handleCurrentWeather, handleForecast } from "../controllers/weather.controller.mjs";

const router = Router();

// GET /api/weather/current?city=Karachi   OR   ?lat=..&lon=..
router.get("/current", handleCurrentWeather);

// GET /api/weather/forecast?city=Karachi  OR   ?lat=..&lon=..
router.get("/forecast", handleForecast);

export default router;
