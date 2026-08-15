import { Project } from "@/types/project";

type ProjectOverviewProps = {
  project: Project;
};

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <section className="mt-16 grid gap-8 lg:grid-cols-2">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
          Overview
        </p>

        <p className="mt-5 leading-relaxed text-slate-600">
          {project.overview}
        </p>
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
          Why this project?
        </p>

        <p className="mt-5 leading-relaxed text-slate-600">
          {project.problem}
        </p>
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm lg:col-span-2">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
          Solution
        </p>

        <p className="mt-5 leading-relaxed text-slate-600">
          {project.solution}
        </p>
      </div>
    </section>
  );
}