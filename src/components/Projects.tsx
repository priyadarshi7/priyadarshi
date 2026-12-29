import { useCallback, useState } from "react";
import { projects } from "../data";
import { motion } from "motion/react";
import { fadeUp } from "../lib/motion";
import Chip from "./Chip";
import Links from "./Links";
import ProjectModal from "./ProjectModal";
import Section from "./Section";

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + projects.length) % projects.length)),
    [],
  );

  return (
    <Section id="projects" title="Projects">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article {...fadeUp(i % 2)}
            key={p.title}
            onClick={() => setOpen(i)}
            className="group flex h-full cursor-pointer flex-col rounded-2xl border border-line bg-callout/50 p-2 transition-[box-shadow,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
          >
            <div className="relative overflow-hidden rounded-xl border border-line bg-bg">
              {p.image ? (
                <img
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                  className="block aspect-[16/10] w-full object-cover object-top"
                />
              ) : (
                <div className="aspect-[16/10] w-full" />
              )}
              <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-md bg-black/60 px-2 py-0.5 font-serif text-sm font-semibold text-white backdrop-blur">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-3 pt-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-semibold tracking-tight">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpen(i);
                    }}
                    aria-haspopup="dialog"
                    className="text-left hover:underline"
                  >
                    {p.title}
                  </button>
                </h3>
                {p.year && (
                  <span className="text-[13px] text-muted">{p.year}</span>
                )}
              </div>
              <p className="line-clamp-3 text-[14.5px] leading-relaxed text-ink/85">
                {p.description}
              </p>
              {p.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              )}
              <div className="mt-auto flex items-center justify-between gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
                <Links links={p.links} />
                <span className="hidden whitespace-nowrap text-[12px] text-muted transition-colors group-hover:text-ink sm:inline">Details →</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      {open !== null && (
        <ProjectModal project={projects[open]} index={open} total={projects.length} onClose={close} onStep={step} />
      )}
    </Section>
  );
}
