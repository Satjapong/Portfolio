import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Nav } from "@/components/Nav";
import { StatusBadge } from "@/components/ProjectCard";
import { getProject, projects } from "@/content/projects";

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
      <main className="flex-1 pb-20">
        <Suspense fallback={<HeaderFrame />}>
          <CaseStudy params={params} />
        </Suspense>
      </main>
    </>
  );
}

function HeaderFrame({ children }: { children?: React.ReactNode }) {
  return (
    <header className="border-b-4 border-ink bg-night text-white">
      <div className="mx-auto min-h-64 max-w-3xl px-4 py-12">
        <Link href="/#quests" className="font-pixel text-[0.6rem] text-sun hover:underline">
          ◀ Back to quests
        </Link>
        {children ?? <p className="mt-8 font-pixel text-xs text-sky">Loading…</p>}
      </div>
    </header>
  );
}

async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { default: Content } = await import(`@/content/projects/${slug}.mdx`);

  return (
    <>
      <HeaderFrame>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-ink">
          <StatusBadge status={project.status} />
          <span className="font-pixel text-[0.55rem] text-sky">{project.year}</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-4 text-lg text-white/85">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills used">
          {project.tags.map((t) => (
            <li key={t} className="border-2 border-white/40 px-2 py-1 font-mono text-xs">
              {t}
            </li>
          ))}
        </ul>
      </HeaderFrame>
      {/* Lighter theme for long reading: plain typography, colour accents only. */}
      <article className="prose prose-lg mx-auto mt-12 max-w-3xl px-4 prose-headings:font-bold prose-h2:border-l-8 prose-h2:border-pink prose-h2:pl-3 prose-a:text-grape prose-blockquote:border-sun prose-blockquote:bg-sun/15 prose-blockquote:py-1 prose-blockquote:not-italic prose-th:bg-paper">
        <Content />
      </article>
    </>
  );
}
