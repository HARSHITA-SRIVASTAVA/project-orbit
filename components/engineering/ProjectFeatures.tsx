import { Project } from "@/types/project";

type ProjectFeaturesProps = {
  project: Project;
};

export default function ProjectFeatures({ project }: ProjectFeaturesProps) {
  return (
    <section className="mt-16">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
        Core Features
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {project.features.map((feature) => (
          <div
            key={feature}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="font-semibold text-slate-950">
              {feature}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}