import { AnimatePresence, motion } from "framer-motion";
import "./SearchHistory.scss";

interface SearchHistoryProps {
  history: string[];
  activeCity: string;
  onSelect: (city: string) => void;
  onClear: () => void;
}

export default function SearchHistory({ history, activeCity, onSelect, onClear }: SearchHistoryProps) {
  if (history.length === 0) return null;

  return (
    <motion.div
      className="search-history"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.15 }}
    >
      <div className="search-history__header">
        <span className="search-history__label">Recent searches</span>
        <button type="button" className="search-history__clear" onClick={onClear} data-magnetic>
          Clear
        </button>
      </div>

      <ul className="search-history__list">
        <AnimatePresence initial={false}>
          {history.map((city) => (
            <motion.li
              key={city}
              layout
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25 }}
            >
              <button
                type="button"
                className={city === activeCity ? "is-active" : ""}
                onClick={() => onSelect(city)}
                data-magnetic
              >
                {city}
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </motion.div>
  );
}
