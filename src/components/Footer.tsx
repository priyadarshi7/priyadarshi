import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="mx-auto mt-20 flex max-w-[720px] justify-between gap-4 px-5 pb-12 text-[13px] text-muted">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a className="transition-colors hover:text-ink" href="#home">Back to top ↑</a>
    </footer>
  );
}
