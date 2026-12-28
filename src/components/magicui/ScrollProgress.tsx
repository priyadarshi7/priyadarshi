// Adapted from Magic UI "scroll-progress" (https://magicui.design/r/scroll-progress.json),
// restyled from a colour gradient to a thin ink line along the bottom of the nav.
import { motion, useScroll } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-x-0 -bottom-px h-px origin-left bg-ink"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
