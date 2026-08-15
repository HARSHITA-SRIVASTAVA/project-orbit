import Link from "next/link";
import { Github, ArrowUpRight, ArrowRight } from "lucide-react";
import { Project } from "@/types/project";
import { projectCategoryStyle } from "@/lib/categories";

type MissionCardProps = {
  project: Project;
  featured?: boolean;
};

export default function MissionCard({ project, featured = false }: MissionCardProps) {
  const style = projectCategoryStyle[project.category];
  const maxTech = featured ? 8 : 5;
  const shownTech = project.technologies.slice(0, maxTech);
  const extraTech = project.technologies.length - shownTech.length;

  return (
    <article
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border bg-surface/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_24px_60px_-24px_var(--glow-blue)] sm:p-7 ${
        featured ? "lg:p-9" : ""
      }`}
    >
      {/* full-card link to details (kept below the interactive external links) */}
      <Link
        href={`/engineering/${project.slug}`}
        className="absolute inset-0 z-0"
        aria-label={`View ${project.title} case study`}
      />

      {/* accent wash on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ backgroundColor: style.color }}
      />

      <div className="relative flex items-center justify-between gap-3">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold"
          style={{ backgroundColor: style.tint, color: style.color }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: style.color }}
          />
          {project.category}
        </span>

        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor:
                project.status === "Completed"
                  ? "var(--success)"
                  : "var(--accent)",
            }}
          />
          {project.status}
        </span>
      </div>

      <h3
        className={`relative mt-6 font-black tracking-tight text-foreground ${
          featured ? "text-2xl lg:text-3xl" : "text-xl sm:text-2xl"
        }`}
      >
        {project.title}
      </h3>
      <p className="relative mt-1.5 text-sm font-semibold text-accent">
        {project.subtitle}
      </p>

      <p className="relative mt-4 text-pretty text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <div className="relative mt-5 flex flex-wrap gap-1.5">
        {shownTech.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-border bg-surface-2 px-2 py-1 font-mono text-[0.7rem] text-muted"
          >
            {tech}
          </span>
        ))}
        {extraTech > 0 && (
          <span className="rounded-md px-2 py-1 font-mono text-[0.7rem] text-faint">
            +{extraTech} more
          </span>
        )}
      </div>

      <div className="relative z-10 mt-6 flex items-center gap-4 border-t border-border pt-5">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-foreground"
          >
            <Github className="h-4 w-4" />
            Code
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-muted transition-colors hover:text-accent"
          >
            Live
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
        <span className="ml-auto inline-flex items-center gap-1 text-sm font-bold text-accent">
          Case study
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
