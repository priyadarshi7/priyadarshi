import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** Listens for "toast" events (see lib/motion.ts) and shows the latest message briefly. */
export default function Toast() {
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    let timer: number;
    const on = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMsg(null), 1800);
    };
    window.addEventListener("toast", on);
    return () => {
      window.removeEventListener("toast", on);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center" role="status" aria-live="polite">
      <AnimatePresence>
        {msg && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="rounded-lg bg-ink px-3.5 py-2 text-sm font-medium text-bg shadow-lg"
          >
            {msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
