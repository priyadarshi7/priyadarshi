/** Shared scroll-reveal props: fade up once when scrolled into view, staggered by index. */
export const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-30px" },
  transition: { duration: 0.4, delay: i * 0.06, ease: "easeOut" as const },
});

/** Shows a small toast at the bottom of the screen. */
export const toast = (message: string) => window.dispatchEvent(new CustomEvent("toast", { detail: message }));
