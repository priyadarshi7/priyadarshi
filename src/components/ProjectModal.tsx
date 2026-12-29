import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import type { Project } from "../data";
import Chip from "./Chip";
import Links from "./Links";

interface Props {
  project: Project;
  index: number;
  total: number;
  onClose: () => void;
  onStep: (delta: number) => void;
}

/** Quick-look panel: large screenshot, full write-up, tags and links. Esc closes, ← → switch project. */
export default function ProjectModal({ project: p, index, total, onClose, onStep }: Props) {
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "ArrowLeft") onStep(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeBtn.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onStep]);

  // Portal to <body>: an ancestor with a CSS filter/transform would otherwise become the
  // containing block for "fixed" and push the panel off-screen.
  return createPortal(
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={onClose}
    >
      <motion.div
        key={p.title}
        initial={{ opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        role="dialog"
        aria-modal="true"
        aria-label={`${p.title} details`}
        onMouseDown={(e) => e.stopPropagation()}
        className="relative flex max-h-[92dvh] w-full max-w-[860px] flex-col overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-[13px] text-muted">
          <span className="font-mono tracking-wider">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => onStep(-1)} aria-label="Previous project" className="rounded-md px-2 py-1 hover:bg-hover hover:text-ink">
              ←
            </button>
            <button onClick={() => onStep(1)} aria-label="Next project" className="rounded-md px-2 py-1 hover:bg-hover hover:text-ink">
              →
            </button>
            <button
              ref={closeBtn}
              onClick={onClose}
              aria-label="Close"
              className="ml-1 rounded-md px-2 py-1 hover:bg-hover hover:text-ink"
            >
              Esc ✕
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {p.image && (
            <div className="border-b border-line bg-callout">
              <img src={p.image} alt={`${p.title} screenshot`} className="block h-auto w-full" />
            </div>
          )}
          <div className="space-y-4 p-5 sm:p-7">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-serif text-3xl font-semibold tracking-tight">{p.title}</h3>
              {p.year && <span className="text-sm text-muted">{p.year}</span>}
            </div>
            <p className="max-w-[62ch] text-[16px] leading-relaxed text-ink/90">{p.description}</p>
            {p.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            )}
            <Links links={p.links} primary className="pt-1" />
          </div>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}
