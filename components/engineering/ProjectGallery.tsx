import Image from "next/image";
import { Project } from "@/types/project";

type ProjectGalleryProps = {
  project: Project;
};

export default function ProjectGallery({ project }: ProjectGalleryProps) {
  if (!project.screenshots || project.screenshots.length === 0) return null;

  return (
    <section className="mt-16">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
        Screenshots
      </p>

      <div className="mt-8 grid gap-6">
        {project.screenshots.map((screenshot) => (
          <article
            key={screenshot.title}
            className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm"
          >
            <div className="relative min-h-[450px] bg-slate-100 p-4">
              <Image
                src={screenshot.src}
                alt={screenshot.title}
                fill
                className="object-contain p-4"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-black text-slate-950">
                {screenshot.title}
              </h3>

              {screenshot.description && (
                <p className="mt-2 text-sm text-slate-600">
                  {screenshot.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}