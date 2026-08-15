import { Project } from "@/types/project";

type ProjectDeploymentProps = {
  project: Project;
};

export default function ProjectDeployment({
  project,
}: ProjectDeploymentProps) {
  if (!project.deployment) return null;

  return (
    <section className="mt-16 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
        Deployment
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {project.deployment.frontend && (
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Frontend</p>
            <p className="mt-2 font-bold text-slate-950">
              {project.deployment.frontend}
            </p>
          </div>
        )}

        {project.deployment.backend && (
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Backend</p>
            <p className="mt-2 font-bold text-slate-950">
              {project.deployment.backend}
            </p>
          </div>
        )}

        {project.deployment.database && (
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Database</p>
            <p className="mt-2 font-bold text-slate-950">
              {project.deployment.database}
            </p>
          </div>
        )}
      </div>

      {project.deployment.note && (
        <p className="mt-6 leading-relaxed text-slate-600">
          {project.deployment.note}
        </p>
      )}
    </section>
  );
}