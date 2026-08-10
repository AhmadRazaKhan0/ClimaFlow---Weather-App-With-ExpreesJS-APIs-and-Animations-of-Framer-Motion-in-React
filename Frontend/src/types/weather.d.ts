export interface Coordinates {
  lat?: number;
  lon?: number;
}

export interface CurrentWeather {
  city: string;
  country?: string;
  coordinates: Coordinates;
  temperature: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  condition: string;
  description: string;
  icon: string;
  sunrise: number;
  sunset: number;
  timezoneOffset: number;
  fetchedAt: number;
}

export interface ForecastItem {
  timestamp: number;
  dateText: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  condition: string;
  description: string;
  icon: string;
  windSpeed: number;
}

export interface ForecastResponse {
  city: string;
  country?: string;
  coordinates: Coordinates;
  list: ForecastItem[];
  fetchedAt: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export type TemperatureUnit = "C" | "F";
