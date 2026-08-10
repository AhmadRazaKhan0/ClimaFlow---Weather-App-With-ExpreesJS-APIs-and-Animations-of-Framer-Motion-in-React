import type { ApiResponse, CurrentWeather, ForecastResponse } from "../types/weather";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

interface LocationQuery {
  city?: string;
  lat?: number;
  lon?: number;
}

function buildQueryString(location: LocationQuery): string {
  const params = new URLSearchParams();
  if (location.city) params.set("city", location.city);
  if (location.lat !== undefined) params.set("lat", String(location.lat));
  if (location.lon !== undefined) params.set("lon", String(location.lon));
  return params.toString();
}

async function request<T>(path: string, location: LocationQuery): Promise<T> {
  const query = buildQueryString(location);
  const response = await fetch(`${API_BASE_URL}${path}?${query}`);
  const payload: ApiResponse<T> = await response.json();

  if (!response.ok || !payload.success || !payload.data) {
    throw new Error(payload.message || "Unable to fetch weather data from the Backend API.");
  }

  return payload.data;
}

// All requests go through the Backend Express API — never directly to the provider.
export function fetchCurrentWeather(location: LocationQuery): Promise<CurrentWeather> {
  return request<CurrentWeather>("/current", location);
}

export function fetchForecast(location: LocationQuery): Promise<ForecastResponse> {
  return request<ForecastResponse>("/forecast", location);
}
