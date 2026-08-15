import { Project } from "@/types/project";

type ProjectArchitectureProps = {
  project: Project;
};

export default function ProjectArchitecture({
  project,
}: ProjectArchitectureProps) {
  return (
    <section className="mt-16 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
        System Architecture
      </p>

      <div className="mt-8 space-y-4">
        {project.architecture.map((step, index) => (
          <div key={step}>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-medium text-slate-800">
                {step}
              </p>
            </div>

            {index !== project.architecture.length - 1 && (
              <p className="py-2 text-center text-blue-600">↓</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}