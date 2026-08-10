import { useEffect, useRef } from "react";
import anime from "animejs";
import type { TemperatureUnit } from "../../types/weather";
import "./Toggle.scss";

interface ToggleProps {
  unit: TemperatureUnit;
  onChange: (unit: TemperatureUnit) => void;
}

export default function Toggle({ unit, onChange }: ToggleProps) {
  const knobRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!knobRef.current || !trackRef.current) return;

    const trackWidth = trackRef.current.offsetWidth;
    const knobWidth = knobRef.current.offsetWidth;
    const targetX = unit === "F" ? trackWidth - knobWidth - 4 : 4;

    anime({
      targets: knobRef.current,
      translateX: targetX,
      duration: 380,
      easing: "easeOutElastic(1, 0.7)",
    });
  }, [unit]);

  function handleToggle() {
    onChange(unit === "C" ? "F" : "C");
  }

  return (
    <button
      ref={trackRef}
      className="unit-toggle"
      onClick={handleToggle}
      role="switch"
      aria-checked={unit === "F"}
      aria-label="Toggle temperature unit between Celsius and Fahrenheit"
      type="button"
      data-magnetic
    >
      <span className="unit-toggle__label unit-toggle__label--c">°C</span>
      <span className="unit-toggle__label unit-toggle__label--f">°F</span>
      <span ref={knobRef} className="unit-toggle__knob">
        {unit}
      </span>
    </button>
  );
}
