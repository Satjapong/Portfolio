import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudyVisual, QuestEmblem } from "@/components/CaseStudyVisual";
import { Nav } from "@/components/Nav";
import { StatusBadge } from "@/components/ProjectCard";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

export function generateStaticParams() {
  return projects.filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

// The shell (nav + back link) renders instantly; the slug-specific part streams in.
export default function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Suspense fallback={<HeaderFrame />}>
          <CaseStudy params={params} />
        </Suspense>
      </main>
      <footer className="border-t-4 border-ink bg-ink py-6 text-center font-pixel text-[0.55rem] text-paper">
        © 2026 {site.name} · Built with Next.js
      </footer>
    </>
  );
}

function HeaderFrame({ children }: { children?: React.ReactNode }) {
  return (
    <header className="starfield border-b-4 border-ink text-white">
      <div className="mx-auto min-h-64 max-w-5xl px-4 pt-10 pb-16">
        <Link href="/#quests" className="inline-flex items-center gap-2 font-pixel text-[0.6rem] text-sun hover:underline">
          ◀ Back to quests
        </Link>
        {children ?? <p className="mt-8 font-pixel text-xs text-sky">Loading quest log…</p>}
      </div>
    </header>
  );
}

async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { default: Content } = await import(`@/content/projects/${slug}.mdx`);

  const caseStudies = projects.filter((p) => p.caseStudy);
  const currentIdx = caseStudies.findIndex((p) => p.slug === project.slug);
  const nextQuest =
    caseStudies.length > 1 ? caseStudies[(currentIdx + 1) % caseStudies.length] : null;

  return (
    <>
      <HeaderFrame>
        <div className="mt-6 flex items-start justify-between gap-8">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3 text-ink">
              <span className="border-2 border-white/40 bg-white/10 px-2.5 py-1 font-pixel text-[0.5rem] uppercase text-sun">
                Quest Log · {project.kind === "main" ? "Main Quest" : "Side Quest"}
              </span>
              <StatusBadge status={project.status} />
              <span className="font-pixel text-[0.55rem] text-sky">{project.year}</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {project.summary}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills used">
              {project.tags.map((t) => (
                <li
                  key={t}
                  className="border-2 border-white/40 bg-night/80 px-2.5 py-1 font-mono text-xs text-paper"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <QuestEmblem slug={project.slug} />
        </div>
      </HeaderFrame>

      {/* Overlapping KPI Stat Strip */}
      {project.metrics && project.metrics.length > 0 && (
        <section className="mx-auto -mt-9 max-w-5xl px-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {project.metrics.map((m) => (
              <div key={m.label} className="pixel-box bg-white p-4">
                <span
                  className={`inline-block border-2 border-ink px-2 py-0.5 font-pixel text-[0.48rem] uppercase ${m.color}`}
                >
                  {m.label}
                </span>
                <div className="mt-2.5 font-pixel text-sm text-ink sm:text-base">{m.value}</div>
                <div className="mt-1 text-xs text-ink/70">{m.sub}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main Content + Sticky Quest Info Sidebar */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_290px]">
          <div className="min-w-0 space-y-8">
            {/* Custom Visual Exhibit */}
            <CaseStudyVisual slug={project.slug} />

            {/* Full Case Study Write-up inside a crisp Pixel Card */}
            <div className="pixel-box bg-white p-6 sm:p-9">
              <div className="mb-6 flex items-center justify-between border-b-4 border-ink pb-4">
                <span className="font-pixel text-[0.65rem] uppercase text-grape">
                  Full Write-up
                </span>
                <span className="font-mono text-xs text-ink/60">case-study / {project.slug}</span>
              </div>
              <article className="case-prose prose prose-base sm:prose-lg max-w-none prose-headings:font-bold prose-headings:text-ink prose-h2:mt-8 prose-h2:mb-3 prose-h2:border-l-8 prose-h2:border-pink prose-h2:pl-3.5 prose-h2:text-xl prose-p:text-ink/85 prose-li:text-ink/85 prose-strong:text-ink prose-a:text-grape prose-blockquote:border-l-4 prose-blockquote:border-sun prose-blockquote:bg-sun/15 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:not-italic prose-table:border-collapse prose-th:border-2 prose-th:border-ink prose-th:bg-sun/35 prose-th:px-3 prose-th:py-2 prose-th:text-left prose-td:border-2 prose-td:border-ink prose-td:px-3 prose-td:py-2">
                <Content />
              </article>
            </div>
          </div>

          {/* Sticky Quest Metadata Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="pixel-box bg-white p-5">
              <div className="border-b-2 border-ink pb-2 font-pixel text-[0.6rem] uppercase text-grape">
                Quest Details
              </div>
              <dl className="mt-4 space-y-3.5 text-sm">
                {project.role && (
                  <div>
                    <dt className="font-pixel text-[0.5rem] uppercase text-ink/60">Role</dt>
                    <dd className="mt-1 font-semibold text-ink">{project.role}</dd>
                  </div>
                )}
                {project.timeline && (
                  <div>
                    <dt className="font-pixel text-[0.5rem] uppercase text-ink/60">Timeline</dt>
                    <dd className="mt-1 text-ink/85">{project.timeline}</dd>
                  </div>
                )}
                {project.location && (
                  <div>
                    <dt className="font-pixel text-[0.5rem] uppercase text-ink/60">Location</dt>
                    <dd className="mt-1 text-ink/85">{project.location}</dd>
                  </div>
                )}
                {project.outcome && (
                  <div>
                    <dt className="font-pixel text-[0.5rem] uppercase text-ink/60">Outcome</dt>
                    <dd className="mt-1 inline-block border-2 border-ink bg-sun/45 px-2 py-1 text-xs font-bold text-ink">
                      ★ {project.outcome}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="pixel-box bg-sky/20 p-5">
              <div className="font-pixel text-[0.6rem] uppercase text-ink">Quick Links</div>
              <div className="mt-4 flex flex-col gap-3">
                <a href={site.resume} className="pixel-btn justify-center bg-pink text-ink" download>
                  Resume.pdf
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="pixel-btn justify-center bg-white text-ink"
                >
                  GitHub ↗
                </a>
                {site.linkedin && (
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="pixel-btn justify-center bg-sky text-ink"
                  >
                    LinkedIn ↗
                  </a>
                )}
                <Link href="/#quests" className="pixel-btn justify-center bg-sun text-ink">
                  ◀ All Quests
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Next Quest Navigation Banner */}
        {nextQuest && (
          <div className="pixel-box mt-12 flex flex-wrap items-center justify-between gap-4 bg-white p-6">
            <div>
              <div className="font-pixel text-[0.55rem] uppercase text-grape">Next Quest ▶</div>
              <div className="mt-1.5 text-lg font-bold text-ink">{nextQuest.title}</div>
              <p className="mt-1 max-w-2xl text-sm text-ink/75">{nextQuest.summary}</p>
            </div>
            <Link href={`/projects/${nextQuest.slug}`} className="pixel-btn shrink-0 bg-sky text-ink">
              Read next ▶
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
