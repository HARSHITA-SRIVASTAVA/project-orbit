import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import { milestones } from "@/data/milestones";
import { milestoneCategoryStyle } from "@/lib/categories";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function MilestonesPreview() {
  return (
    <section className="section-rule py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Mission Milestones"
            title="Signals of growth beyond projects"
            description="A curated snapshot of coding, cloud, certification, and community milestones."
          />
          <Link
            href="/milestones"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-accent"
          >
            View all milestones
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {milestones.slice(0, 6).map((milestone, i) => {
            const style = milestoneCategoryStyle[milestone.category];
            return (
              <Reveal
                key={milestone.title}
                as="article"
                delay={(i % 3) * 90}
                className="group h-full rounded-2xl border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-surface"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold"
                    style={{ backgroundColor: style.tint, color: style.color }}
                  >
                    {milestone.category}
                  </span>
                  <span className="font-mono text-xs text-faint">
                    {milestone.year}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-foreground">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {milestone.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
