import Container from "@/components/layout/Container";
import { milestones } from "@/data/milestones";

export default function MilestonesPreview() {
  return (
    <section className="py-20">
      <Container>
        <div className="mb-12 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-blue-600 dark:text-cyan-300">
            Mission Milestones
          </p>

          <h2 className="mt-4 text-4xl font-black text-slate-950 dark:text-slate-50">
            Signals of growth beyond projects.
          </h2>

          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            A curated snapshot of coding, cloud, certification, community, and
            learning milestones.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {milestones.slice(0, 6).map((milestone) => (
            <article
              key={milestone.title}
              className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/10 dark:border-slate-700/70 dark:bg-slate-900/70"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-300">
                {milestone.category} · {milestone.year}
              </p>

              <h3 className="mt-4 text-xl font-black text-slate-950 dark:text-slate-50">
                {milestone.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {milestone.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}