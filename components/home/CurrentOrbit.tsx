import { Server, Layers, Code2, Network } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const focusAreas: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Backend Engineering",
    description:
      "Building reliable APIs, authentication flows, and server-side systems using Java, Spring Boot, Node.js, and Express.",
    icon: Server,
  },
  {
    title: "Full Stack Development",
    description:
      "Creating end-to-end web applications with React, MERN, dashboards, data flows, and responsive interfaces.",
    icon: Layers,
  },
  {
    title: "Problem Solving",
    description:
      "Strengthening DSA, coding patterns, and interview preparation through consistent practice.",
    icon: Code2,
  },
  {
    title: "System Design",
    description:
      "Exploring scalable architectures, cloud deployment, API design, and production-ready engineering decisions.",
    icon: Network,
  },
];

export default function CurrentOrbit() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Current Focus"
          title="Engineering skills I'm actively building"
          description="Project Orbit reflects the areas I am currently strengthening as I grow toward backend and full-stack software engineering roles."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {focusAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <Reveal
                key={area.title}
                as="article"
                delay={index * 90}
                className="group relative flex flex-col rounded-3xl border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-surface"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-surface-2 text-accent transition-colors group-hover:border-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-faint">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-foreground">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {area.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
