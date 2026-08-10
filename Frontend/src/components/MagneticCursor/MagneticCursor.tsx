import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./MagneticCursor.scss";

/**
 * A custom pointer, inspired by iOS/iPadOS's magnetic cursor: it trails the
 * real mouse with a soft spring, then "snaps" and stretches to hug any
 * element marked with [data-magnetic] (buttons, links, toggles, icons)
 * when the pointer gets close enough — like a magnetic field pulling it in.
 */
export default function MagneticCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const width = useMotionValue(18);
  const height = useMotionValue(18);
  const radius = useMotionValue(999);

  const x = useSpring(mouseX, { stiffness: 300, damping: 28, mass: 0.4 });
  const y = useSpring(mouseY, { stiffness: 300, damping: 28, mass: 0.4 });
  const w = useSpring(width, { stiffness: 300, damping: 26 });
  const h = useSpring(height, { stiffness: 300, damping: 26 });
  const r = useSpring(radius, { stiffness: 300, damping: 26 });

  const cursorRef = useRef<HTMLDivElement>(null);
  const isTouch = useRef(false);

  useEffect(() => {
    isTouch.current = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch.current) return;

    function handleMove(e: MouseEvent) {
      const target = (e.target as HTMLElement)?.closest<HTMLElement>("[data-magnetic]");

      if (target) {
        const rect = target.getBoundingClientRect();
        mouseX.set(rect.left + rect.width / 2);
        mouseY.set(rect.top + rect.height / 2);
        width.set(rect.width + 14);
        height.set(rect.height + 14);
        radius.set(Math.max(rect.width, rect.height));
      } else {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
        width.set(18);
        height.set(18);
        radius.set(999);
      }
    }

    function handleLeave() {
      width.set(0);
      height.set(0);
    }

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, width, height, radius]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <motion.div
      ref={cursorRef}
      className="magnetic-cursor"
      style={{
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: r,
        translateX: "-50%",
        translateY: "-50%",
      }}
      aria-hidden="true"
    />
  );
}
