import { getCurrentWeather, getForecast } from "../services/weather.service.mjs";

function validateLocationQuery(req, res) {
  const { city, lat, lon } = req.query;

  if (!city && !(lat && lon)) {
    res.status(400).json({
      success: false,
      message: "Provide either a 'city' query parameter or both 'lat' and 'lon' query parameters.",
    });
    return null;
  }

  return { city, lat, lon };
}

export async function handleCurrentWeather(req, res, next) {
  try {
    const location = validateLocationQuery(req, res);
    if (!location) return;

    const data = await getCurrentWeather(location);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export async function handleForecast(req, res, next) {
  try {
    const location = validateLocationQuery(req, res);
    if (!location) return;

    const data = await getForecast(location);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}
