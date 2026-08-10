import "dotenv/config";

const API_KEY = process.env.WEATHER_API_KEY;
const BASE_URL = process.env.WEATHER_API_BASE_URL;

/**
 * Builds a query string from a params object, skipping empty values.
 */
function buildQuery(params) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, value);
    }
  });
  return query.toString();
}

/**
 * Generic fetch wrapper for the external Weather API provider.
 */
async function fetchFromProvider(path, params) {
  if (!API_KEY) {
    const error = new Error(
      "WEATHER_API_KEY is missing. Add it to Backend/.env and restart the server."
    );
    error.status = 500;
    throw error;
  }

  const query = buildQuery({ ...params, appid: API_KEY, units: "metric" });
  const url = `${BASE_URL}${path}?${query}`;

  const response = await fetch(url);
  const rawText = await response.text();

  let data;
  try {
    data = JSON.parse(rawText);
  } catch {
    // Provider returned something that isn't JSON (HTML error page, plain
    // text, etc). Surface a readable message instead of crashing on parse.
    const error = new Error(
      `Weather provider returned an unexpected response (status ${response.status}). ` +
        `Raw response: ${rawText.slice(0, 200)}`
    );
    error.status = response.status || 502;
    throw error;
  }

  if (!response.ok) {
    const error = new Error(data?.message || "Weather provider request failed");
    error.status = response.status === 401 ? 401 : response.status || 502;
    throw error;
  }

  return data;
}

/**
 * Fetches current weather for a given city name or lat/lon pair.
 */
export async function getCurrentWeather({ city, lat, lon }) {
  const params = city ? { q: city } : { lat, lon };
  const raw = await fetchFromProvider("/weather", params);

  return {
    city: raw.name,
    country: raw.sys?.country,
    coordinates: { lat: raw.coord?.lat, lon: raw.coord?.lon },
    temperature: raw.main?.temp,
    feelsLike: raw.main?.feels_like,
    tempMin: raw.main?.temp_min,
    tempMax: raw.main?.temp_max,
    humidity: raw.main?.humidity,
    pressure: raw.main?.pressure,
    windSpeed: raw.wind?.speed,
    condition: raw.weather?.[0]?.main,
    description: raw.weather?.[0]?.description,
    icon: raw.weather?.[0]?.icon,
    sunrise: raw.sys?.sunrise,
    sunset: raw.sys?.sunset,
    timezoneOffset: raw.timezone,
    fetchedAt: Date.now(),
  };
}

/**
 * Fetches a 5 day / 3 hour interval forecast for a given city or lat/lon pair.
 */
export async function getForecast({ city, lat, lon }) {
  const params = city ? { q: city } : { lat, lon };
  const raw = await fetchFromProvider("/forecast", params);

  const list = (raw.list || []).map((item) => ({
    timestamp: item.dt,
    dateText: item.dt_txt,
    temperature: item.main?.temp,
    feelsLike: item.main?.feels_like,
    humidity: item.main?.humidity,
    condition: item.weather?.[0]?.main,
    description: item.weather?.[0]?.description,
    icon: item.weather?.[0]?.icon,
    windSpeed: item.wind?.speed,
  }));

  return {
    city: raw.city?.name,
    country: raw.city?.country,
    coordinates: { lat: raw.city?.coord?.lat, lon: raw.city?.coord?.lon },
    list,
    fetchedAt: Date.now(),
  };
}
