import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

const STATUS_STYLE: Record<Project["status"], string> = {
  Active: "bg-lime",
  Upgrading: "bg-sun",
  Done: "bg-sky",
};

const STATUS_LABEL: Record<Project["status"], string> = {
  Active: "In progress",
  Upgrading: "Upgrading",
  Done: "Cleared",
};

export function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span
      className={`border-2 border-ink px-2 py-1 font-pixel text-[0.55rem] uppercase ${STATUS_STYLE[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const main = project.kind === "main";
  return (
    <article className="pixel-box flex flex-col overflow-hidden bg-white transition-transform duration-100 hover:-translate-y-1">
      {/* Cartridge-style Quest Header Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-b-4 border-ink px-5 py-3 ${
          main ? "bg-paper" : "bg-lime/25"
        }`}
      >
        <span className="font-pixel text-[0.55rem] uppercase text-grape">
          {main ? "Main quest" : "Side quest"} · {project.year}
        </span>
        <StatusBadge status={project.status} />
      </div>

      {/* Cover Photo Preview */}
      {project.coverImage && (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b-4 border-ink bg-night">
          <Image
            src={project.coverImage}
            alt={project.coverAlt ?? project.title}
            fill
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-cover object-center"
          />
        </div>
      )}

      {/* Card Body */}
      <div className={`flex flex-1 flex-col ${main ? "p-6" : "p-5"}`}>
        <h3 className={`font-bold leading-snug text-ink ${main ? "text-xl" : "text-lg"}`}>
          {project.title}
        </h3>

        {project.outcome && (
          <div className="mt-3 inline-flex self-start border-2 border-ink bg-sun/45 px-2.5 py-1 text-xs font-bold text-ink">
            ★ {project.outcome}
          </div>
        )}

        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/80 sm:text-base">
          {project.summary}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills used">
          {project.tags.map((t) => (
            <li
              key={t}
              className="border-2 border-ink/25 bg-paper px-2.5 py-1 font-mono text-xs font-medium text-ink"
            >
              {t}
            </li>
          ))}
        </ul>

        {project.caseStudy && (
          <div className="mt-6 border-t-2 border-ink/15 pt-4">
            <Link href={`/projects/${project.slug}`} className="pixel-btn bg-sky text-ink">
              Read case study ▶
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
