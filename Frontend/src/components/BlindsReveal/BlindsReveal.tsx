import { motion } from "framer-motion";
import "./BlindsReveal.scss";

const SLAT_COUNT = 8;

/**
 * Renders a full-screen row of vertical "blind" slats over the page and
 * animates them shut -> open (like window blinds/curtains) on mount,
 * staggered left to right, revealing the page underneath.
 */
export default function BlindsReveal() {
  return (
    <div className="blinds-reveal" aria-hidden="true">
      {Array.from({ length: SLAT_COUNT }).map((_, i) => (
        <motion.span
          key={i}
          className="blinds-reveal__slat"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{
            duration: 0.6,
            delay: i * 0.05,
            ease: [0.76, 0, 0.24, 1],
          }}
          style={{ transformOrigin: i % 2 === 0 ? "top" : "bottom" }}
        />
      ))}
    </div>
  );
}
