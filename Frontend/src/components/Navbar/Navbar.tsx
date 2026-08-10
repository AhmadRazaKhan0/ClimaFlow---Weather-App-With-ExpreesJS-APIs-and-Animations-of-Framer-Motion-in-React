import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { TemperatureUnit } from "../../types/weather";
import type { Theme } from "../../lib/useTheme";
import Toggle from "../Toggle/Toggle";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import "./Navbar.scss";

interface NavbarProps {
  active: "home" | "forecast";
  unit: TemperatureUnit;
  onUnitChange: (unit: TemperatureUnit) => void;
  theme: Theme;
  onThemeToggle: () => void;
}

interface DockLinkProps {
  href: string;
  label: string;
  isActive: boolean;
  mouseX: ReturnType<typeof useMotionValue<number>>;
}

/**
 * A single nav link that magnifies as the pointer gets close to it,
 * like a macOS dock / "management bar" icon.
 */
function DockLink({ href, label, isActive, mouseX }: DockLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const scale = useTransform(mouseX, (mx) => {
    const el = ref.current;
    if (!el || mx === Infinity) return 1;
    const rect = el.getBoundingClientRect();
    const distance = Math.abs(mx - (rect.left + rect.width / 2));
    const range = 90;
    if (distance > range) return 1;
    return 1 + (1 - distance / range) * 0.28;
  });

  const springScale = useSpring(scale, { stiffness: 300, damping: 16 });

  return (
    <motion.a
      ref={ref}
      href={href}
      className={isActive ? "is-active" : ""}
      data-magnetic
      style={{ scale: springScale }}
    >
      {label}
    </motion.a>
  );
}

export default function Navbar({ active, unit, onUnitChange, theme, onThemeToggle }: NavbarProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
    >
      <div className="container navbar__inner">
        <a href="/" className="navbar__brand" data-magnetic>
          ClimaFlow
        </a>

        {/* Plain relative anchors so Barba.js can intercept and transition between pages */}
        <nav className="navbar__links" aria-label="Primary">
          <DockLink href="/" label="Today" isActive={active === "home"} mouseX={mouseX} />
          <DockLink
            href="/forecast.html"
            label="Forecast"
            isActive={active === "forecast"}
            mouseX={mouseX}
          />
        </nav>

        <div className="navbar__controls">
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
          <Toggle unit={unit} onChange={onUnitChange} />
        </div>
      </div>
    </motion.header>
  );
}
