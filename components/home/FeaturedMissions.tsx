import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import { projects } from "@/data/projects";
import MissionCard from "@/components/engineering/MissionCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function FeaturedMissions() {
  const featuredProjects = projects.filter((project) => project.featured);
  const experiments = projects.filter((project) => !project.featured);

  return (
    <section className="section-rule py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Engineering Missions"
            title="Projects built with engineering intent"
            description="A focused collection of full-stack, backend, and machine learning projects that reflect my software engineering journey."
          />

          <Link
            href="/engineering"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-accent"
          >
            View all missions
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.id} delay={i * 100} className="h-full">
              <MissionCard project={project} featured />
            </Reveal>
          ))}
        </div>

        {experiments.length > 0 && (
          <div className="mt-5 grid gap-5">
            {experiments.map((project) => (
              <Reveal key={project.id} className="h-full">
                <MissionCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
