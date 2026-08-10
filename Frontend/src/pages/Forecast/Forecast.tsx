import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PageShell from "../../components/PageShell/PageShell";
import SearchBar from "../../components/SearchBar/SearchBar";
import SearchHistory from "../../components/SearchHistory/SearchHistory";
import { useLenis } from "../../lib/useLenis";
import { useTheme } from "../../lib/useTheme";
import { useSearchHistory } from "../../lib/useSearchHistory";
import { fetchForecast } from "../../api/weather";
import type { ForecastResponse, TemperatureUnit } from "../../types/weather";
import "./Forecast.scss";

function toDisplayTemp(celsius: number, unit: TemperatureUnit): number {
  return unit === "C" ? Math.round(celsius) : Math.round((celsius * 9) / 5 + 32);
}

export default function ForecastPage() {
  useLenis();
  const [theme, toggleTheme] = useTheme();
  const { city, history, search, clearHistory } = useSearchHistory();

  const [unit, setUnit] = useState<TemperatureUnit>("C");
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchForecast({ city });
        if (!cancelled) setForecast(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load forecast.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [city]);

  return (
    <div className="forecast-page">
      <PageShell
        active="forecast"
        unit={unit}
        onUnitChange={setUnit}
        theme={theme}
        onThemeToggle={toggleTheme}
      >
        <main className="container forecast-page__content">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            5-Day Forecast {forecast ? `— ${forecast.city}` : ""}
          </motion.h2>

          {/* Every search here is saved to localStorage (weather-app:search-history +
              weather-app:last-city) via useSearchHistory, so both the active city and
              the full history are remembered — including across the Home page. */}
          <SearchBar onSearch={search} defaultValue={city} />
          <SearchHistory history={history} activeCity={city} onSelect={search} onClear={clearHistory} />

          {loading && <p className="forecast-page__status">Loading forecast for {city}...</p>}
          {!loading && error && (
            <p className="forecast-page__status forecast-page__status--error">{error}</p>
          )}

          {!loading && !error && forecast && (
            <ul className="forecast-list">
              {forecast.list.slice(0, 12).map((item, index) => (
                <motion.li
                  key={item.timestamp}
                  className="forecast-list__item"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.4) }}
                >
                  <span className="forecast-list__time">{item.dateText}</span>
                  <motion.img
                    src={`https://openweathermap.org/img/wn/${item.icon}.png`}
                    alt={item.description}
                    className="forecast-list__icon"
                    whileHover={{ scale: 1.2, rotate: 6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 12 }}
                  />
                  <span className="forecast-list__temp">
                    {toDisplayTemp(item.temperature, unit)}°{unit}
                  </span>
                  <span className="forecast-list__desc">{item.description}</span>
                </motion.li>
              ))}
            </ul>
          )}
        </main>
      </PageShell>
    </div>
  );
}
