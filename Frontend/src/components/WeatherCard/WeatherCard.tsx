import { motion } from "framer-motion";
import type { CurrentWeather, TemperatureUnit } from "../../types/weather";
import "./WeatherCard.scss";

interface WeatherCardProps {
  weather: CurrentWeather;
  unit: TemperatureUnit;
}

function toDisplayTemp(celsius: number, unit: TemperatureUnit): number {
  return unit === "C" ? celsius : Math.round((celsius * 9) / 5 + 32);
}

export default function WeatherCard({ weather, unit }: WeatherCardProps) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

  return (
    <motion.section
      className="weather-card"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div className="weather-card__top">
        <div>
          <h1>{weather.city}{weather.country ? `, ${weather.country}` : ""}</h1>
          <p className="weather-card__description">{weather.description}</p>
        </div>
        <motion.img
          src={iconUrl}
          alt={weather.description}
          className="weather-card__icon"
          initial={{ rotate: -8, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        />
      </div>

      <div className="weather-card__temp">
        {toDisplayTemp(weather.temperature, unit)}
        <span>°{unit}</span>
      </div>

      <div className="weather-card__grid">
        <div className="weather-card__stat">
          <span className="weather-card__stat-label">Feels like</span>
          <span className="weather-card__stat-value">
            {toDisplayTemp(weather.feelsLike, unit)}°{unit}
          </span>
        </div>
        <div className="weather-card__stat">
          <span className="weather-card__stat-label">Humidity</span>
          <span className="weather-card__stat-value">{weather.humidity}%</span>
        </div>
        <div className="weather-card__stat">
          <span className="weather-card__stat-label">Wind</span>
          <span className="weather-card__stat-value">{weather.windSpeed} m/s</span>
        </div>
        <div className="weather-card__stat">
          <span className="weather-card__stat-label">Pressure</span>
          <span className="weather-card__stat-value">{weather.pressure} hPa</span>
        </div>
      </div>
    </motion.section>
  );
}
