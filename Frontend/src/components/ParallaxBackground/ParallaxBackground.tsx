import { motion, useScroll, useTransform } from "framer-motion";
import "./ParallaxBackground.scss";

/**
 * A handful of large, softly-blurred color blobs (from the given palette)
 * that drift at different speeds as the page scrolls, giving the
 * background depth (parallax) without competing with the readable content.
 */
export default function ParallaxBackground() {
  const { scrollY } = useScroll();

  const yFar = useTransform(scrollY, [0, 1200], [0, 160]);
  const yMid = useTransform(scrollY, [0, 1200], [0, -100]);
  const yNear = useTransform(scrollY, [0, 1200], [0, 220]);
  const rotate = useTransform(scrollY, [0, 1200], [0, 25]);

  return (
    <div className="parallax-bg" aria-hidden="true">
      <motion.div className="parallax-bg__blob parallax-bg__blob--far" style={{ y: yFar }} />
      <motion.div className="parallax-bg__blob parallax-bg__blob--mid" style={{ y: yMid, rotate }} />
      <motion.div className="parallax-bg__blob parallax-bg__blob--near" style={{ y: yNear }} />
    </div>
  );
}
