import type { Link } from "../data";
import { iconForLabel } from "./Icons";

interface Props {
  links: Link[];
  className?: string;
  /** Fill the first button, like a primary action. */
  primary?: boolean;
}

const pill =
  "inline-flex items-center justify-center gap-1.5 rounded-md border border-line px-2.5 py-1 text-[13px] font-medium transition-colors hover:bg-hover";
const filled =
  "inline-flex items-center justify-center gap-1.5 rounded-md border border-ink bg-ink px-2.5 py-1 text-[13px] font-medium text-bg transition-opacity hover:opacity-85";

/** Renders only links that have a URL, as small buttons. External links open in a new tab. */
export default function Links({ links, className = "", primary = false }: Props) {
  const shown = links.filter((l) => l.url.trim() !== "");
  if (shown.length === 0) return null;
  return (
    <div className={`${className.includes("grid") ? "" : "flex flex-wrap"} gap-2 ${className}`}>
      {shown.map((l, i) => {
        const external = /^https?:/i.test(l.url);
        return (
          <a
            key={l.label}
            className={primary && i === 0 ? filled : pill}
            href={l.url}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {iconForLabel(l.label)}
            {l.label}
          </a>
        );
      })}
    </div>
  );
}
