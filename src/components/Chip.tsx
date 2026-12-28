/** Notion-style tag. `tint` is any CSS colour; the fill is a faint wash of it. */
export default function Chip({ children, tint }: { children: string; tint?: string }) {
  return (
    <span
      className="inline-block rounded px-1.5 py-0.5 text-[12.5px] leading-snug text-ink"
      style={{
        background: tint
          ? `color-mix(in srgb, ${tint} 16%, transparent)`
          : "var(--hover)",
      }}
    >
      {children}
    </span>
  );
}

/** A small, muted set of tints in the spirit of Notion's tag colours. */
export const TINTS = ["#2f80c8", "#3f9366", "#d9730d", "#8f5bb5", "#c14c8a", "#9f6b53"];
