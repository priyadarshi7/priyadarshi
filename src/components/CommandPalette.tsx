import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { profile, sections } from "../data";
import { useTheme } from "../hooks/useTheme";
import { toast } from "../lib/motion";

interface Cmd {
  group: string;
  label: string;
  run: () => void;
}

/** Ctrl/⌘ + K palette: jump to a section, open a link, copy the email or switch theme. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [theme, toggleTheme] = useTheme();
  const input = useRef<HTMLInputElement>(null);

  const close = () => setOpen(false);

  const cmds = useMemo<Cmd[]>(() => {
    const ext = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
    const list: Cmd[] = sections.map((s) => ({
      group: "Go to",
      label: s.label,
      run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }),
    }));
    if (profile.resume) list.push({ group: "Links", label: "Open resume", run: ext(profile.resume) });
    for (const l of profile.links) if (l.url) list.push({ group: "Links", label: `Open ${l.label}`, run: ext(l.url) });
    list.push({
      group: "Actions",
      label: "Copy email address",
      run: () => {
        navigator.clipboard?.writeText(profile.email).then(() => toast("Email copied"), () => toast(profile.email));
      },
    });
    list.push({ group: "Actions", label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode", run: toggleTheme });
    return list;
  }, [theme, toggleTheme]);

  const shown = cmds.filter((c) => c.label.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setQ("");
        setSel(0);
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => {
      setQ("");
      setSel(0);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  if (!open) return null;

  const run = (c?: Cmd) => {
    if (!c) return;
    close();
    c.run();
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => (shown.length ? (s + 1) % shown.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => (shown.length ? (s - 1 + shown.length) % shown.length : 0));
    } else if (e.key === "Enter") run(shown[sel]);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-4 pt-[18vh] backdrop-blur-sm" onMouseDown={close}>
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: -6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.15 }}
        role="dialog"
        aria-label="Command palette"
        className="w-full max-w-[520px] overflow-hidden rounded-xl border border-line bg-bg shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          onKeyDown={onInputKey}
          placeholder="Search sections, links, actions…"
          className="w-full border-b border-line bg-transparent px-4 py-3 text-[15px] outline-none placeholder:text-muted"
        />
        <ul className="max-h-[320px] overflow-y-auto p-1.5">
          {shown.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results</li>}
          {shown.map((c, i) => (
            <li key={c.group + c.label}>
              {(i === 0 || shown[i - 1].group !== c.group) && (
                <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{c.group}</p>
              )}
              <button
                onMouseMove={() => setSel(i)}
                onClick={() => run(c)}
                className={`flex w-full items-center rounded-md px-3 py-2 text-left text-[14px] ${i === sel ? "bg-hover" : ""}`}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
