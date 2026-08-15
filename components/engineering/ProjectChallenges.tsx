import { Project } from "@/types/project";

type ProjectChallengesProps = {
  project: Project;
};

export default function ProjectChallenges({
  project,
}: ProjectChallengesProps) {
  return (
    <section className="mt-16">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
        Challenges
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {project.challenges.map((challenge) => (
          <div
            key={challenge}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-slate-700">{challenge}</p>
          </div>
        ))}
      </div>
    </section>
  );
}