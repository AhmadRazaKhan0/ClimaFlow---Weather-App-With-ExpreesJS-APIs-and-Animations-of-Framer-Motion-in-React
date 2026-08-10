import { useCallback, useEffect, useState } from "react";

const HISTORY_KEY = "weather-app:search-history";
const ACTIVE_KEY = "weather-app:last-city";
const FALLBACK_CITY = "Karachi";
const MAX_HISTORY = 8;

function readHistory(): string[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function readActiveCity(): string {
  return localStorage.getItem(ACTIVE_KEY) || FALLBACK_CITY;
}

function writeHistory(history: string[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

/**
 * Persists every city/country the user searches for to localStorage
 * (`weather-app:search-history`, newest first, de-duplicated, capped at
 * MAX_HISTORY entries) plus the currently active city
 * (`weather-app:last-city`). Both are restored automatically on load and
 * stay in sync across the Home and Forecast pages (and across Barba.js
 * page transitions, since each remounts fresh from localStorage).
 */
export function useSearchHistory(): {
  city: string;
  history: string[];
  search: (city: string) => void;
  clearHistory: () => void;
} {
  const [city, setCity] = useState<string>(readActiveCity);
  const [history, setHistory] = useState<string[]>(readHistory);

  // Keep in sync if updated from another tab or the other page.
  useEffect(() => {
    function handleStorage(e: StorageEvent) {
      if (e.key === ACTIVE_KEY && e.newValue) setCity(e.newValue);
      if (e.key === HISTORY_KEY) setHistory(readHistory());
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const search = useCallback((rawCity: string) => {
    const trimmed = rawCity.trim();
    if (!trimmed) return;

    setCity(trimmed);
    localStorage.setItem(ACTIVE_KEY, trimmed);

    setHistory((prev) => {
      const deduped = prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
      const next = [trimmed, ...deduped].slice(0, MAX_HISTORY);
      writeHistory(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    writeHistory([]);
  }, []);

  return { city, history, search, clearHistory };
}
