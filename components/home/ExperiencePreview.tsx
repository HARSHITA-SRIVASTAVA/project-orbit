import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import { experiences } from "@/data/experience";

export default function ExperiencePreview() {
  const experience = experiences[0];

  return (
    <section className="section-rule py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left: overview */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 [background-image:linear-gradient(90deg,var(--grad-from),var(--grad-to))]" />
              <span className="label-mono text-accent">Flight Log</span>
            </div>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              {experience.company}
            </h2>
            <p className="mt-2 text-lg font-semibold text-accent">
              {experience.role}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-muted">
              <span>{experience.duration}</span>
              <span className="inline-flex items-center gap-1 text-faint">
                <MapPin className="h-3.5 w-3.5" />
                {experience.location}
              </span>
            </p>

            <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted">
              {experience.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {experience.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted"
                >
                  {tool}
                </span>
              ))}
            </div>

            <Link
              href="/experience"
              className="group mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-accent"
            >
              View full flight log
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Right: delivered work */}
          <div className="grid gap-4 sm:grid-cols-2">
            {experience.projects.slice(0, 4).map((project, i) => (
              <Reveal key={project.title} delay={i * 80} className="h-full">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-border bg-surface/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-surface"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="label-mono text-[0.6rem] text-faint">
                      {project.type}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-faint transition-colors group-hover:text-accent" />
                  </div>
                  <h3 className="mt-4 font-bold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.contribution[0]}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
