import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/** Small live clock in the owner's timezone (IST), styled to sit over the cover. */
export default function Clock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time
      dateTime={now.toISOString()}
      aria-label="Current local time in India"
      className={`pointer-events-none select-none font-mono text-[13px] tabular-nums tracking-[0.18em] text-white/80 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)] sm:text-[15px] ${className}`}
    >
      {fmt.format(now)}
      <span className="ml-2 text-[10px] tracking-[0.2em] text-white/55">IST</span>
    </time>
  );
}
