import { motion } from "motion/react";

interface Props {
  children: string;
  /** Any CSS colour; the fill is a faint wash of it. */
  tint?: string;
  /** When set, the chip fades in on scroll after this many seconds. */
  delay?: number;
}

/** Notion-style tag. */
export default function Chip({ children, tint, delay }: Props) {
  return (
    <motion.span
      initial={delay === undefined ? false : { opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.3, delay: delay ?? 0, ease: "easeOut" }}
      whileHover={{ y: -1 }}
      className="inline-block cursor-default rounded px-1.5 py-0.5 text-[12.5px] leading-snug text-ink"
      style={{ background: tint ? `color-mix(in srgb, ${tint} 16%, transparent)` : "var(--hover)" }}
    >
      {children}
    </motion.span>
  );
}

/** A small, muted set of tints in the spirit of Notion's tag colours. */
export const TINTS = ["#2f80c8", "#3f9366", "#d9730d", "#8f5bb5", "#c14c8a", "#9f6b53"];
