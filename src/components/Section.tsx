import type { ReactNode } from "react";
import BlurFade from "./magicui/BlurFade";

interface Props {
  id: string;
  title: string;
  children: ReactNode;
}

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mx-auto mt-14 max-w-[720px] px-5">
      <BlurFade>
        <h2 id={`${id}-h`} className="group mb-4 text-[1.65rem] font-semibold tracking-tight">
          {title}
          <a
            href={`#${id}`}
            aria-label={`Link to ${title}`}
            className="ml-2 text-lg font-normal text-muted opacity-0 transition-opacity hover:text-ink focus-visible:opacity-100 group-hover:opacity-100"
          >
            #
          </a>
        </h2>
        {children}
      </BlurFade>
    </section>
  );
}
