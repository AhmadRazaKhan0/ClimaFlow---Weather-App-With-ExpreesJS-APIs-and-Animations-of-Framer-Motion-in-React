import { motion, AnimatePresence } from "framer-motion";
import type { Theme } from "../../lib/useTheme";
import "./ThemeToggle.scss";

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === "dark";

  return (
    <button
      className="theme-toggle"
      data-magnetic
      onClick={onToggle}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon"
            className="theme-toggle__icon"
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            🌙
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            className="theme-toggle__icon"
            initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            ☀️
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
