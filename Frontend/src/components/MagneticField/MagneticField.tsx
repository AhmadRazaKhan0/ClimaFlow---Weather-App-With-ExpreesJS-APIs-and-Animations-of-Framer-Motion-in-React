import { useEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import "./MagneticField.scss";

interface Particle {
  id: number;
  baseX: number;
  baseY: number;
  size: number;
}

const COLUMNS = 14;
const ROWS = 9;
const PULL_RADIUS = 160;

function useParticleGrid(): Particle[] {
  return useMemo(() => {
    const particles: Particle[] = [];
    let id = 0;
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLUMNS; col++) {
        particles.push({
          id: id++,
          baseX: (col + 0.5) * (100 / COLUMNS),
          baseY: (row + 0.5) * (100 / ROWS),
          size: 2 + ((row + col) % 3),
        });
      }
    }
    return particles;
  }, []);
}

function FilingParticle({
  particle,
  pointerX,
  pointerY,
}: {
  particle: Particle;
  pointerX: ReturnType<typeof useMotionValue<number>>;
  pointerY: ReturnType<typeof useMotionValue<number>>;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const dx = useTransform([pointerX, pointerY], ([px, py]: number[]) => {
    const el = ref.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const distX = px - cx;
    const distY = py - cy;
    const dist = Math.hypot(distX, distY);
    if (dist > PULL_RADIUS || dist === 0) return 0;
    const pull = (1 - dist / PULL_RADIUS) * 16;
    return (distX / dist) * pull;
  });

  const dy = useTransform([pointerX, pointerY], ([px, py]: number[]) => {
    const el = ref.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const distX = px - cx;
    const distY = py - cy;
    const dist = Math.hypot(distX, distY);
    if (dist > PULL_RADIUS || dist === 0) return 0;
    const pull = (1 - dist / PULL_RADIUS) * 16;
    return (distY / dist) * pull;
  });

  const springX = useSpring(dx, { stiffness: 220, damping: 18 });
  const springY = useSpring(dy, { stiffness: 220, damping: 18 });

  return (
    <motion.span
      ref={ref}
      className="magnetic-field__particle"
      style={{
        left: `${particle.baseX}%`,
        top: `${particle.baseY}%`,
        width: particle.size,
        height: particle.size,
        x: springX,
        y: springY,
      }}
    />
  );
}

/**
 * Full-bleed background layer of tiny "iron filing" particles that get
 * magnetically pulled toward the mouse pointer as it moves across the page.
 */
export default function MagneticField() {
  const particles = useParticleGrid();
  const pointerX = useMotionValue(-9999);
  const pointerY = useMotionValue(-9999);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    function handleMove(e: MouseEvent) {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
    }
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [pointerX, pointerY]);

  return (
    <div className="magnetic-field" ref={containerRef} aria-hidden="true">
      {particles.map((particle) => (
        <FilingParticle key={particle.id} particle={particle} pointerX={pointerX} pointerY={pointerY} />
      ))}
    </div>
  );
}
