import type { ReactNode } from "react";
import Navbar from "../Navbar/Navbar";
import MagneticField from "../MagneticField/MagneticField";
import ParallaxBackground from "../ParallaxBackground/ParallaxBackground";
import MagneticCursor from "../MagneticCursor/MagneticCursor";
import BlindsReveal from "../BlindsReveal/BlindsReveal";
import type { Theme } from "../../lib/useTheme";
import type { TemperatureUnit } from "../../types/weather";

interface PageShellProps {
  active: "home" | "forecast";
  unit: TemperatureUnit;
  onUnitChange: (unit: TemperatureUnit) => void;
  theme: Theme;
  onThemeToggle: () => void;
  children: ReactNode;
}

export default function PageShell({
  active,
  unit,
  onUnitChange,
  theme,
  onThemeToggle,
  children,
}: PageShellProps) {
  return (
    <>
      <BlindsReveal />
      <ParallaxBackground />
      <MagneticField />
      <MagneticCursor />
      <Navbar
        active={active}
        unit={unit}
        onUnitChange={onUnitChange}
        theme={theme}
        onThemeToggle={onThemeToggle}
      />
      {children}
    </>
  );
}
