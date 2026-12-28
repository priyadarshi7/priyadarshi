import { about, achievements, codingProfiles, profile, skills } from "../data";
import Chip, { TINTS } from "./Chip";
import { ArrowIcon, iconForLabel, TrophyIcon } from "./Icons";
import Links from "./Links";
import Section from "./Section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-[36em] space-y-4">
        {about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="-mx-2">
        {skills.map((s, i) => (
          <div key={s.group} className="grid gap-1.5 rounded-md p-2 transition-colors hover:bg-hover sm:grid-cols-[130px_1fr] sm:gap-4">
            <dt className="pt-0.5 text-[14px] text-muted">{s.group}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {s.items.split(",").map((t) => (
                <Chip key={t} tint={TINTS[i % TINTS.length]}>
                  {t.trim()}
                </Chip>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="-mx-2">
        {achievements.map((a) => (
          <li
            key={a.label}
            className="flex items-start gap-3 rounded-md p-2 transition-colors hover:bg-hover"
          >
            <TrophyIcon className="mt-1 shrink-0 text-muted" />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <span className="font-medium">{a.label}</span>
              <span className="text-[15px] text-muted sm:text-right">{a.text}</span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function CodingProfiles() {
  return (
    <Section id="coding" title="Coding Profiles">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {codingProfiles.map((c) => (
          <a
            key={c.platform}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-md border border-line p-3 transition-colors hover:bg-hover"
          >
            <span className="flex items-center justify-between text-[14px] font-medium">
              <span className="flex items-center gap-1.5">
                {iconForLabel(c.platform)}
                {c.platform}
              </span>
              <ArrowIcon width={13} height={13} className="text-muted opacity-0 transition-opacity group-hover:opacity-100" />
            </span>
            <span className="mt-1 block text-[13px] text-muted">{c.rating}</span>
          </a>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="rounded-md bg-callout p-4">
        <p className="text-[17px]">If you'd like to talk, write to me.</p>
        <Links
          className="mt-3"
          primary
          links={[
            { label: profile.email, url: `mailto:${profile.email}` },
            ...profile.links,
            { label: "Resume", url: profile.resume },
          ]}
        />
      </div>
    </Section>
  );
}
