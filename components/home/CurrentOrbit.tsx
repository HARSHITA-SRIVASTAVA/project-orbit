import Container from "@/components/layout/Container";

const focusAreas = [
  {
    title: "Backend Engineering",
    description:
      "Building reliable APIs, authentication flows, and server-side systems using Java, Spring Boot, Node.js, and Express.",
  },
  {
    title: "Full Stack Development",
    description:
      "Creating end-to-end web applications with React, MERN, dashboards, data flows, and responsive interfaces.",
  },
  {
    title: "Problem Solving",
    description:
      "Strengthening DSA, coding patterns, and interview preparation through consistent practice.",
  },
  {
    title: "System Design",
    description:
      "Exploring scalable architectures, cloud deployment, API design, and production-ready engineering decisions.",
  },
];

export default function CurrentOrbit() {
  return (
    <section className="py-16">
      <Container>
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-blue-600 dark:text-cyan-300">
            Current Focus
          </p>

          <h2 className="mt-4 text-4xl font-black text-slate-950 dark:text-slate-50">
            Engineering skills I&apos;m actively building.
          </h2>

          <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Project Orbit is not just a portfolio — it reflects the areas I am
            currently strengthening as I grow toward backend and full-stack
            software engineering roles.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {focusAreas.map((area, index) => (
            <article
              key={area.title}
              className="group relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-600/10 dark:border-slate-700/70 dark:bg-slate-900/70"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-100/60 blur-2xl transition group-hover:bg-violet-100 dark:bg-cyan-500/10 dark:group-hover:bg-violet-500/10" />

              <div className="relative">
                <p className="text-sm font-black text-blue-600 dark:text-cyan-300">
                  0{index + 1}
                </p>

                <h3 className="mt-5 text-xl font-black text-slate-950 dark:text-slate-50">
                  {area.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {area.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}