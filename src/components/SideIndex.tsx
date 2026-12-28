import { sections } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";

const items = sections.filter((s) => s.id !== "home");
const ids = sections.map((s) => s.id);

/** "On this page" index, shown beside the content on wide screens. */
export default function SideIndex() {
  const active = useActiveSection(ids);

  return (
    <aside className="fixed top-72 hidden w-40 xl:block" style={{ left: "calc(50% + 400px)" }}>
      <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Index</p>
      <nav aria-label="Index" className="flex flex-col">
        {items.map((s) => {
          const on = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={on ? "true" : undefined}
              className={`flex items-center gap-2 rounded-md px-2 py-1 text-[13px] transition-colors hover:bg-hover ${
                on ? "font-medium text-ink" : "text-muted"
              }`}
            >
              <span className={`h-px transition-all ${on ? "w-3 bg-ink" : "w-0"}`} />
              {s.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
