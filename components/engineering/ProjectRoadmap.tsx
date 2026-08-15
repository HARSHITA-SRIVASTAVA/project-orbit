import { Project } from "@/types/project";

type ProjectRoadmapProps = {
  project: Project;
};

export default function ProjectRoadmap({
  project,
}: ProjectRoadmapProps) {
  return (
    <section className="mt-16 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
        Future Roadmap
      </p>

      <div className="mt-8 space-y-4">
        {project.futureEnhancements.map((feature) => (
          <div
            key={feature}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <p className="text-slate-700">
              {feature}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}