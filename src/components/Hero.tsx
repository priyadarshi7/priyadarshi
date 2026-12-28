import { useState } from "react";
import { motion } from "motion/react";
import { profile } from "../data";
import { BulbIcon } from "./Icons";
import Links from "./Links";
import TextGenerate from "./aceternity/TextGenerate";

export default function Hero() {
  const [turns, setTurns] = useState(0);
  const [coverFailed, setCoverFailed] = useState(false);
  const customCover = profile.cover && !coverFailed;
  const initials = profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("");

  return (
    <section id="home">
      <div className="cover-wrap relative h-40 w-full overflow-hidden sm:h-52">
        {customCover ? (
          /\.(mp4|webm)$/i.test(profile.cover) ? (
            <video
              src={profile.cover}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
              onError={() => setCoverFailed(true)}
              className="cover-media size-full object-cover object-[50%_10%]"
            />
          ) : (
            <img src={profile.cover} alt="" aria-hidden="true" onError={() => setCoverFailed(true)} className="cover-media size-full object-cover object-[50%_10%]" />
          )
        ) : (
          <img src="/cover.svg" alt="" aria-hidden="true" className="cover cover-drift size-full object-cover" />
        )}
      </div>

      <div className="mx-auto max-w-[720px] px-5">
        <motion.button
          type="button"
          aria-label="Flip avatar"
          onClick={() => setTurns((t) => t + 1)}
          animate={{ rotateY: turns * 360 }}
          transition={{ type: "spring", stiffness: 140, damping: 16 }}
          className="relative z-10 -mt-10 grid size-20 cursor-pointer place-items-center overflow-hidden rounded-xl border-4 border-bg bg-callout text-2xl font-bold shadow-sm sm:-mt-12 sm:size-24 sm:text-3xl"
        >
          {profile.avatar ? (
            <img src={profile.avatar} alt={profile.name} className="size-full object-cover" />
          ) : (
            initials
          )}
        </motion.button>

        <h1 className="mt-4 text-[2.25rem] font-bold leading-tight tracking-tight sm:text-5xl">{profile.name}</h1>
        {profile.title && <p className="mt-1 text-lg">{profile.title}</p>}
        <p className="mt-1 text-muted">{profile.status}</p>
        <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-0.5 text-[13px] font-medium">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Open to work
        </span>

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
