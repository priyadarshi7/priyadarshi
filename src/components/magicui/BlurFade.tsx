// Adapted from Magic UI "blur-fade" (https://magicui.design/r/blur-fade.json), toned down.
import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export default function BlurFade({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
      animate={inView || reduce ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
