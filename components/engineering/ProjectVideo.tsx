import { Project } from "@/types/project";

type ProjectVideoProps = {
  project: Project;
};

export default function ProjectVideo({ project }: ProjectVideoProps) {
  if (!project.demoVideo) return null;

  const isYoutube =
    project.demoVideo.includes("youtube.com") ||
    project.demoVideo.includes("youtu.be");

  return (
    <section className="mt-16">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
        Demo Video
      </p>

      {isYoutube ? (
        <div className="mt-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div className="aspect-video">
            <iframe
              src={project.demoVideo.replace(
                "https://youtu.be/",
                "https://www.youtube.com/embed/"
              )}
              title={`${project.title} Demo`}
              className="h-full w-full"
              allowFullScreen
            />
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <a
            href={project.demoVideo}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Watch Demo Video ↗
          </a>
        </div>
      )}
    </section>
  );
}