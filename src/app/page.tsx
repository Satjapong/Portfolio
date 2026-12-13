import Image from "next/image";
import { Nav } from "@/components/Nav";
import { PixelSprite } from "@/components/PixelSprite";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { projects } from "@/content/projects";
import { about, site, stats, trophies } from "@/content/site";

const HERO_HIGHLIGHTS = [
  { label: "University", value: "CEDT Y1", sub: "Chulalongkorn Univ.", color: "bg-sky" },
  { label: "Tokyo 2025", value: "1st Place", sub: "Python Drone Trace", color: "bg-sun" },
  { label: "Algorithms", value: "POSN C2", sub: "Computer Olympiad", color: "bg-pink text-white" },
  { label: "Quest Log", value: "3 Studies", sub: "Data · AI · Research", color: "bg-lime" },
];

const COURSEWORK = ["Discrete Structures", "Digital Computer Logic"];

const TROPHY_BADGES = [
  { tag: "1st Place", bg: "bg-sun" },
  { tag: "Olympiad", bg: "bg-sky" },
  { tag: "Poster Award", bg: "bg-lime" },
  { tag: "Bronze Medal", bg: "bg-pink text-white" },
  { tag: "Int'l Conf", bg: "bg-sky" },
];

const SKILL_BAR_COLORS = ["bg-pink", "bg-sky", "bg-sun", "bg-lime"];

export default function Home() {
  const mainQuests = projects.filter((p) => p.kind === "main");
  const sideQuests = projects.filter((p) => p.kind === "side");

  return (
    <>
      <Nav />
      <main className="flex-1">
        {/* Hero */}
        <section className="starfield border-b-4 border-ink text-white">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 pt-14 pb-24 sm:pt-20 sm:pb-28 md:grid-cols-[1fr_auto]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-pixel text-xs text-sun">
                  PLAYER 1 <span className="animate-blink">▮</span>
                </p>
                <span className="inline-flex items-center gap-2 border-2 border-white/40 bg-white/10 px-2.5 py-1 font-pixel text-[0.5rem] uppercase text-lime">
                  <span className="inline-block h-2 w-2 bg-lime" aria-hidden="true" />
                  Open for Internship
                </span>
              </div>
              <h1 className="mt-4 font-pixel text-2xl leading-relaxed sm:text-4xl">{site.name}</h1>
              <p className="mt-5 font-pixel text-xs leading-loose text-sky sm:text-sm">
                {site.role}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                {site.tagline}
              </p>
              <div className="mt-8 flex flex-wrap gap-4 text-ink">
                <a href="#quests" className="pixel-btn bg-sun">
                  ▶ Start quest
                </a>
                <a href={site.resume} className="pixel-btn bg-pink" download>
                  Resume.pdf
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="pixel-btn bg-white"
                >
                  GitHub ↗
                </a>
                {site.linkedin && (
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="pixel-btn bg-sky"
                  >
                    LinkedIn ↗
                  </a>
                )}
              </div>
            </div>

            {/* Retro Character Portrait Frame */}
            <div className="pixel-box mx-auto w-56 overflow-hidden bg-sky text-ink">
              <div className="flex items-center justify-between border-b-4 border-ink bg-ink px-3 py-2 text-sun">
                <span className="font-pixel text-[0.5rem]">HERO.SPR</span>
                <div className="flex gap-1" aria-hidden="true">
                  <span className="h-2 w-2 bg-pink" />
                  <span className="h-2 w-2 bg-sun" />
                  <span className="h-2 w-2 bg-lime" />
                </div>
              </div>
              <div className="grid place-items-center bg-sky p-4">
                <PixelSprite size={168} className="animate-bob" />
              </div>
              <div className="flex items-center justify-between border-t-4 border-ink bg-white px-3 py-2 font-pixel text-[0.5rem]">
                <span className="text-grape">LV.01</span>
                <span className="text-ink">CEDT · CU</span>
              </div>
            </div>
          </div>
        </section>

        {/* Overlapping Hero Highlight Strip */}
        <section className="mx-auto -mt-10 max-w-5xl px-4" aria-label="Highlights">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="pixel-box bg-white p-4">
                <span
                  className={`inline-block border-2 border-ink px-2 py-0.5 font-pixel text-[0.48rem] uppercase ${item.color}`}
                >
                  {item.label}
                </span>
                <div className="mt-2.5 font-pixel text-sm text-ink sm:text-base">{item.value}</div>
                <div className="mt-1 text-xs text-ink/75">{item.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Profile */}
        <section id="profile" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20">
          <SectionTitle index="01" title="Player Profile" subtitle="Who I am" color="bg-sky" />
          <div className="grid items-start gap-8 md:grid-cols-[1.8fr_1fr]">
            <div className="pixel-box overflow-hidden bg-white">
              <div className="flex items-center justify-between border-b-4 border-ink bg-paper px-5 py-3">
                <span className="font-pixel text-[0.55rem] uppercase text-grape">Bio.log</span>
                <span className="font-mono text-xs text-ink/60">Chulalongkorn Univ.</span>
              </div>
              <div className="space-y-4 p-6 text-base leading-relaxed text-ink/90 sm:text-lg">
                {about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="pixel-box overflow-hidden bg-white">
              <div className="flex items-center justify-between border-b-4 border-ink bg-sky/30 px-5 py-3">
                <span className="font-pixel text-[0.55rem] uppercase text-ink">Character Sheet</span>
                <span className="border-2 border-ink bg-white px-2 py-0.5 font-pixel text-[0.45rem] uppercase text-grape">
                  ID · CU
                </span>
              </div>
              <div className="flex flex-col items-center border-b-4 border-ink bg-paper/75 px-5 py-5">
                <div className="relative aspect-[3/4] w-36 overflow-hidden border-4 border-ink bg-white shadow-[4px_4px_0_0_#1d1a2f]">
                  <Image
                    src="/profile.jpg"
                    alt={`${site.name} — Chulalongkorn University CEDT`}
                    fill
                    sizes="144px"
                    className="object-cover object-top"
                  />
                </div>
                <p className="mt-3 font-bold text-ink">{site.name}</p>
                <p className="font-mono text-xs text-ink/70">CEDT · Chulalongkorn Univ.</p>
              </div>
              <dl className="divide-y-2 divide-ink/15 p-5 text-sm">
                <div className="pb-3">
                  <dt className="font-pixel text-[0.5rem] uppercase text-grape">Class</dt>
                  <dd className="mt-1 font-medium text-ink">{site.school}</dd>
                </div>
                <div className="py-3">
                  <dt className="font-pixel text-[0.5rem] uppercase text-grape">Level</dt>
                  <dd className="mt-1 font-medium text-ink">Year 1 Undergraduate</dd>
                </div>
                <div className="py-3">
                  <dt className="font-pixel text-[0.5rem] uppercase text-grape">Seeking</dt>
                  <dd className="mt-1 inline-block border-2 border-ink bg-lime/55 px-2 py-0.5 text-xs font-bold text-ink">
                    Data / AI Internship
                  </dd>
                </div>
                <div className="pt-3">
                  <dt className="font-pixel text-[0.5rem] uppercase text-grape">Completed Core</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {COURSEWORK.map((course) => (
                      <span
                        key={course}
                        className="border-2 border-ink/30 bg-paper px-2 py-0.5 font-mono text-xs text-ink"
                      >
                        {course}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Quests */}
        <section id="quests" className="scroll-mt-20 border-y-4 border-ink bg-sky/20">
          <div className="mx-auto max-w-5xl px-4 py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionTitle index="02" title="Quests" subtitle="Projects & research case studies" color="bg-pink" />
              <span className="mb-10 hidden border-2 border-ink bg-white px-3 py-1.5 font-pixel text-[0.5rem] uppercase text-ink sm:inline-block">
                ★ All {projects.length} quests clickable
              </span>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {mainQuests.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
            {sideQuests.length > 0 && (
              <>
                <div className="mt-14 mb-6 flex items-center gap-4">
                  <h3 className="font-pixel text-sm text-ink">Side quests · lab research</h3>
                  <div className="h-1 flex-1 bg-ink/20" aria-hidden="true" />
                </div>
                <div className="grid gap-8 md:grid-cols-2">
                  {sideQuests.map((p) => (
                    <ProjectCard key={p.slug} project={p} />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* Trophies */}
        <section id="trophies" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20">
          <SectionTitle index="03" title="Trophies" subtitle="Awards and achievements" color="bg-sun" />
          <ul className="grid gap-6 sm:grid-cols-2">
            {trophies.map((t, idx) => {
              const badge = TROPHY_BADGES[idx] ?? { tag: "Award", bg: "bg-sun" };
              const featured = idx === 0;
              return (
                <li
                  key={t.title}
                  className={`pixel-box flex flex-col justify-between p-5 ${
                    featured ? "bg-sun/20 sm:col-span-2" : "bg-white"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className="grid h-9 w-9 place-items-center border-2 border-ink bg-sun font-pixel text-base text-ink"
                        >
                          ★
                        </span>
                        <span
                          className={`border-2 border-ink px-2 py-0.5 font-pixel text-[0.48rem] uppercase ${badge.bg}`}
                        >
                          {badge.tag}
                        </span>
                      </div>
                      <span className="border-2 border-ink bg-paper px-2 py-0.5 font-pixel text-[0.5rem] text-grape">
                        {t.year}
                      </span>
                    </div>
                    <p className={`mt-4 font-bold text-ink ${featured ? "text-xl" : "text-base"}`}>
                      {t.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{t.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Stats */}
        <section id="stats" className="scroll-mt-20 border-y-4 border-ink bg-lime/25">
          <div className="mx-auto max-w-5xl px-4 py-20">
            <SectionTitle index="04" title="Stats" subtitle="Skills, rated honestly out of 5" color="bg-lime" />
            <div className="pixel-box overflow-hidden bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-4 border-ink bg-paper px-6 py-3">
                <span className="font-pixel text-[0.55rem] uppercase text-grape">Skill Matrix</span>
                <span className="font-mono text-xs text-ink/65">Honest self-rating (out of 5)</span>
              </div>
              <ul className="divide-y-2 divide-ink/15 p-6">
                {stats.map((s, idx) => {
                  const barColor = SKILL_BAR_COLORS[idx % SKILL_BAR_COLORS.length];
                  return (
                    <li
                      key={s.label}
                      className="grid items-center gap-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[8.5rem_auto_auto_1fr] sm:gap-5"
                    >
                      <span className="font-pixel text-[0.65rem] uppercase text-ink">{s.label}</span>
                      <span
                        className="flex gap-1.5"
                        role="img"
                        aria-label={`${s.level} out of 5`}
                      >
                        {Array.from({ length: 5 }, (_, i) => (
                          <span
                            key={i}
                            className={`h-5 w-5 border-2 border-ink ${i < s.level ? barColor : "bg-paper"}`}
                          />
                        ))}
                      </span>
                      <span className="w-fit border-2 border-ink bg-paper px-2 py-0.5 font-pixel text-[0.5rem] text-ink">
                        {s.level}/5
                      </span>
                      <span className="text-sm text-ink/80">{s.note}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20">
          <div className="pixel-box starfield px-6 py-12 text-center text-white sm:px-10 sm:py-16">
            <span className="inline-block border-2 border-white/40 bg-white/10 px-3 py-1 font-pixel text-[0.5rem] uppercase text-lime">
              Insert Coin · Press Start
            </span>
            <p className="mt-5 font-pixel text-xl sm:text-3xl">
              Continue? <span className="animate-blink text-pink">▮</span>
            </p>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
              Open to Data &amp; AI Engineering internships. The fastest way to reach me is email.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-ink">
              <a href={`mailto:${site.email}`} className="pixel-btn bg-sun">
                Email me
              </a>
              <a href={site.resume} className="pixel-btn bg-pink" download>
                Resume.pdf
              </a>
              <a href={site.github} className="pixel-btn bg-white" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              {site.linkedin && (
                <a href={site.linkedin} className="pixel-btn bg-sky" target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t-4 border-ink bg-ink py-6 text-center font-pixel text-[0.55rem] text-paper">
        © 2026 {site.name} · Built with Next.js
      </footer>
    </>
  );
}
