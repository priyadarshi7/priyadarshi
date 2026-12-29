import { experience } from "../data";
import Chip from "./Chip";
import { ChevronIcon } from "./Icons";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-1">
        {experience.map((j) => (
          <details key={j.company + j.duration} open className="group -mx-2 rounded-md">
            <summary className="flex cursor-pointer list-none items-start gap-3 rounded-md p-2 transition-colors hover:bg-hover">
              <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-callout text-base font-bold">
                {j.company[0]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{j.company}</span>
                <span className="block text-muted">{j.role}</span>
              </span>
              <span className="hidden text-right text-[13px] text-muted sm:block">
                <span className="block">{j.duration}</span>
                <span className="block">{j.location}</span>
              </span>
              <ChevronIcon className="mt-2 shrink-0 text-muted transition-transform group-open:rotate-90" />
            </summary>

            <div className="pb-2 pl-2 pr-2 pt-1 sm:pl-[3.75rem]">
              <p className="mb-2 text-[13px] text-muted sm:hidden">
                {j.duration} · {j.location}
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-[15.5px] marker:text-muted">
                {j.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {j.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
