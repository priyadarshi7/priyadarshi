// Adapted from Aceternity UI "text-generate-effect"
// (https://ui.aceternity.com/registry/text-generate-effect.json): inherits the page
// typography, runs faster, and is skipped for visitors who prefer reduced motion.
import { motion, useReducedMotion } from "motion/react";

export default function TextGenerate({ words, className }: { words: string; className?: string }) {
  const reduce = useReducedMotion();

  return (
    <p className={className}>
      {words.split(" ").map((word, i) => (
        <motion.span
          key={word + i}
          initial={reduce ? false : { opacity: 0, filter: "blur(4px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.3, delay: i * 0.035 }}
        >
          {word}{" "}
        </motion.span>
      ))}
    </p>
  );
}
