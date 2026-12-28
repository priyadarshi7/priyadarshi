import { useEffect, useState } from "react";
import { profile, sections } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";
import { MoonIcon, SunIcon } from "./Icons";
import ScrollProgress from "./magicui/ScrollProgress";

const ids = sections.map((s) => s.id);

export default function Nav() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const initials = profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 text-sm backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-[1100px] items-center gap-4 px-4">
        <a href="#home" className="flex items-center gap-2 rounded-md px-1.5 py-1 font-medium hover:bg-hover">
          <span className="grid size-5 place-items-center rounded bg-ink text-[10px] font-bold text-bg">{initials}</span>
          <span className="whitespace-nowrap">{profile.name}</span>
        </a>

        {/* Inline links on mid-width screens; the side index takes over on wide ones. */}
        <nav
          id="nav-links"
          aria-label="Sections"
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-12 flex-col border-b border-line bg-bg px-4 pb-3 pt-1 lg:static lg:ml-auto lg:flex lg:flex-row lg:gap-0.5 lg:border-0 lg:bg-transparent lg:p-0 xl:hidden`}
        >
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              aria-current={active === s.id ? "true" : undefined}
              className={`whitespace-nowrap rounded-md px-2 py-1.5 transition-colors hover:bg-hover ${
                active === s.id ? "text-ink" : "text-muted"
              }`}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-0 xl:ml-auto">
          <button
            onClick={() => window.dispatchEvent(new Event("open-palette"))}
            aria-label="Open command palette"
            className="mr-1 hidden items-center gap-2 rounded-md border border-line px-2 py-1 text-[12px] text-muted transition-colors hover:bg-hover hover:text-ink sm:flex"
          >
            Search
            <kbd className="rounded bg-hover px-1 font-sans text-[11px]">{/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-hover hover:text-ink"
          >
            {theme === "dark" ? <SunIcon width={16} height={16} /> : <MoonIcon width={16} height={16} />}
          </button>
          <button
            className="rounded-md px-2 py-1.5 text-muted hover:bg-hover hover:text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}
