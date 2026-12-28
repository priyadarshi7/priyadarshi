import { profile } from "../data";
import { BulbIcon } from "./Icons";
import Links from "./Links";
import TextGenerate from "./aceternity/TextGenerate";

export default function Hero() {
  const initials = profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("");

  return (
    <section id="home">
      <div className="h-40 w-full overflow-hidden sm:h-52">
        <img src="/cover.svg" alt="" aria-hidden="true" className="cover size-full object-cover" />
      </div>

      <div className="mx-auto max-w-[720px] px-5">
        <div className="relative z-10 -mt-10 grid size-20 place-items-center overflow-hidden rounded-xl border-4 border-bg bg-callout text-2xl font-bold shadow-sm sm:-mt-12 sm:size-24 sm:text-3xl">
          {profile.avatar ? (
            <img src={profile.avatar} alt={profile.name} className="size-full object-cover" />
          ) : (
            initials
          )}
        </div>

        <h1 className="mt-4 text-[2.25rem] font-bold leading-tight tracking-tight sm:text-5xl">{profile.name}</h1>
        {profile.title && <p className="mt-1 text-lg">{profile.title}</p>}
        <p className="mt-1 text-muted">{profile.status}</p>

        <div className="mt-5 flex gap-3 rounded-md bg-callout p-4">
          <BulbIcon width={18} height={18} className="mt-1 shrink-0 text-muted" />
          <div>
            <TextGenerate words={profile.intro} className="text-[17px]" />
            {profile.highlights.trim() && <p className="mt-1.5 text-[15px] text-muted">{profile.highlights.trim()}</p>}
          </div>
        </div>

        <Links
          className="mt-5"
          primary
          links={[
            { label: "Resume", url: profile.resume },
            { label: "Email", url: `mailto:${profile.email}` },
            ...profile.links,
          ]}
        />
      </div>
    </section>
  );
}
