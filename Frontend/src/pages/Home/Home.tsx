import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageShell from "../../components/PageShell/PageShell";
import SearchBar from "../../components/SearchBar/SearchBar";
import SearchHistory from "../../components/SearchHistory/SearchHistory";
import WeatherCard from "../../components/WeatherCard/WeatherCard";
import { useLenis } from "../../lib/useLenis";
import { useTheme } from "../../lib/useTheme";
import { useSearchHistory } from "../../lib/useSearchHistory";
import { fetchCurrentWeather } from "../../api/weather";
import type { CurrentWeather, TemperatureUnit } from "../../types/weather";
import "./Home.scss";

export default function Home() {
  useLenis();
  const [theme, toggleTheme] = useTheme();
  const { city, history, search, clearHistory } = useSearchHistory();

  const [unit, setUnit] = useState<TemperatureUnit>("C");
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchCurrentWeather({ city });
        if (!cancelled) setWeather(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load weather.");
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
    <div className="home-page">
      <PageShell active="home" unit={unit} onUnitChange={setUnit} theme={theme} onThemeToggle={toggleTheme}>
        <main className="container home-page__content">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            Current Weather
          </motion.h2>

          {/* Every search here is saved to localStorage (weather-app:search-history +
              weather-app:last-city) via useSearchHistory, so both the active city and
              the full history are remembered — including across the Forecast page. */}
          <SearchBar onSearch={search} defaultValue={city} />
          <SearchHistory history={history} activeCity={city} onSelect={search} onClear={clearHistory} />

          <AnimatePresence mode="wait">
            {loading && (
              <motion.p
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="home-page__status"
              >
                Loading weather for {city}...
              </motion.p>
            )}

            {!loading && error && (
              <motion.p
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="home-page__status home-page__status--error"
              >
                {error}
              </motion.p>
            )}

            {!loading && !error && weather && (
              <motion.div key="card" exit={{ opacity: 0, y: -10 }}>
                <WeatherCard weather={weather} unit={unit} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </PageShell>
    </div>
  );
}
