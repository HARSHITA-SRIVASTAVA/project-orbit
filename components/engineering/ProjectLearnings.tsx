import { Project } from "@/types/project";

type ProjectLearningsProps = {
  project: Project;
};

export default function ProjectLearnings({
  project,
}: ProjectLearningsProps) {
  return (
    <section className="mt-16">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
        Key Learnings
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {project.learnings.map((learning) => (
          <div
            key={learning}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="font-medium text-slate-700">
              {learning}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}