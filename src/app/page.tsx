import { Nav } from "@/components/Nav";
import { PixelSprite } from "@/components/PixelSprite";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { projects } from "@/content/projects";
import { about, site, stats, trophies } from "@/content/site";

export default function Home() {
  const mainQuests = projects.filter((p) => p.kind === "main");
  const sideQuests = projects.filter((p) => p.kind === "side");

  return (
    <>
      <Nav />
      <main className="flex-1">
        {/* Hero */}
        <section className="starfield border-b-4 border-ink text-white">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-16 sm:py-24 md:grid-cols-[1fr_auto]">
            <div>
              <p className="font-pixel text-xs text-sun">
                PLAYER 1 <span className="animate-blink">▮</span>
              </p>
              <h1 className="mt-4 font-pixel text-2xl leading-relaxed sm:text-4xl">{site.name}</h1>
              <p className="mt-5 font-pixel text-xs leading-loose text-sky sm:text-sm">
                {site.role}
              </p>
              <p className="mt-4 max-w-xl text-lg text-white/90">{site.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-4 text-ink">
                <a href="#quests" className="pixel-btn bg-sun">
                  ▶ Start quest
                </a>
                <a href={site.resume} className="pixel-btn bg-pink" download>
                  Resume.pdf
                </a>
              </div>
            </div>
            <div className="pixel-box mx-auto bg-sky p-4">
              <PixelSprite size={176} className="animate-bob" />
            </div>
          </div>
        </section>

        {/* Profile */}
        <section id="profile" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20">
          <SectionTitle index="01" title="Player Profile" subtitle="Who I am" color="bg-sky" />
          <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed">
              {about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="pixel-box h-fit space-y-3 bg-white p-5 text-sm">
              <div>
                <dt className="font-pixel text-[0.55rem] uppercase text-grape">Class</dt>
                <dd className="mt-1">{site.school}</dd>
              </div>
              <div>
                <dt className="font-pixel text-[0.55rem] uppercase text-grape">Level</dt>
                <dd className="mt-1">Year 1 undergraduate</dd>
              </div>
              <div>
                <dt className="font-pixel text-[0.55rem] uppercase text-grape">Seeking</dt>
                <dd className="mt-1">Data / AI internship</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Quests */}
        <section id="quests" className="scroll-mt-20 border-y-4 border-ink bg-sky/20">
          <div className="mx-auto max-w-5xl px-4 py-20">
            <SectionTitle index="02" title="Quests" subtitle="Projects I've built" color="bg-pink" />
            <div className="grid gap-8 md:grid-cols-2">
              {mainQuests.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
            {sideQuests.length > 0 && (
              <>
                <h3 className="mt-14 mb-6 font-pixel text-sm">Side quests · earlier work</h3>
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
            {trophies.map((t) => (
              <li key={t.title} className="pixel-box bg-white p-5">
                <span aria-hidden className="font-pixel text-2xl text-sun [text-shadow:2px_2px_0_#1d1a2f]">
                  ★
                </span>
                <p className="mt-3 font-bold">{t.title}</p>
                <p className="mt-1 text-sm text-ink/75">{t.detail}</p>
                <p className="mt-3 font-pixel text-[0.55rem] text-grape">{t.year}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Stats */}
        <section id="stats" className="scroll-mt-20 border-y-4 border-ink bg-lime/25">
          <div className="mx-auto max-w-5xl px-4 py-20">
            <SectionTitle index="04" title="Stats" subtitle="Skills, rated honestly out of 5" color="bg-lime" />
            <ul className="pixel-box space-y-5 bg-white p-6">
              {stats.map((s) => (
                <li key={s.label} className="grid items-center gap-2 sm:grid-cols-[9rem_auto_1fr] sm:gap-5">
                  <span className="font-pixel text-[0.65rem] uppercase">{s.label}</span>
                  <span
                    className="flex gap-1"
                    role="img"
                    aria-label={`${s.level} out of 5`}
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <span
                        key={i}
                        className={`h-5 w-5 border-2 border-ink ${i < s.level ? "bg-pink" : "bg-paper"}`}
                      />
                    ))}
                  </span>
                  <span className="text-sm text-ink/75">{s.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 text-center">
          <p className="font-pixel text-xl sm:text-3xl">
            Continue? <span className="animate-blink text-pink">▮</span>
          </p>
          <p className="mx-auto mt-4 max-w-md text-lg text-ink/80">
            Open to Data/AI internships. The fastest way to reach me is email.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={`mailto:${site.email}`} className="pixel-btn bg-sun">
              Email me
            </a>
            <a href={site.github} className="pixel-btn bg-white" target="_blank" rel="noreferrer">
              GitHub
            </a>
            {site.linkedin && (
              <a href={site.linkedin} className="pixel-btn bg-sky" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
          </div>
        </section>
      </main>
      <footer className="border-t-4 border-ink bg-ink py-6 text-center font-pixel text-[0.55rem] text-paper">
        © 2026 {site.name} · Built with Next.js
      </footer>
    </>
  );
}
