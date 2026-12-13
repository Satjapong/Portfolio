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
    <article className={`pixel-box flex flex-col bg-white ${main ? "p-6" : "p-5"}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-pixel text-[0.55rem] uppercase text-grape">
          {main ? "Main quest" : "Side quest"} · {project.year}
        </span>
        <StatusBadge status={project.status} />
      </div>
      <h3 className={`font-bold leading-snug ${main ? "text-xl" : "text-lg"}`}>{project.title}</h3>
      <p className="mt-2 flex-1 text-ink/80">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills used">
        {project.tags.map((t) => (
          <li key={t} className="bg-paper px-2 py-1 font-mono text-xs">
            {t}
          </li>
        ))}
      </ul>
      {project.caseStudy && (
        <Link href={`/projects/${project.slug}`} className="pixel-btn mt-5 self-start bg-sky">
          Read case study ▶
        </Link>
      )}
    </article>
  );
}
