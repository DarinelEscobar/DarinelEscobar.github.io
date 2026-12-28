import type { ProjectData } from "@/content/portfolio/types";
import { useUiCopy } from "@/lib/portfolioContent";

function DetailList({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;

  return (
    <section>
      <h2 className="mb-4 font-cor text-3xl font-semibold leading-tight sm:text-4xl">
        {title}
      </h2>
      <ul className="list-disc space-y-3 pl-5 marker:text-[var(--accent-mark)]">
        {items.map((item, index) => (
          <li key={index} className="pl-2">{item}</li>
        ))}
      </ul>
    </section>
  );
}

function ProjectDetails({ project }: { project: ProjectData }) {
  const { projects } = useUiCopy();

  return (
    <div className="min-w-0 max-w-prose space-y-10 text-base leading-7 sm:text-lg sm:leading-8">
      {project.Project_Overview && (
        <section>
          <h2 className="section-title">{projects.projectOverviewLabel}</h2>
          <p className="mt-5">{project.Project_Overview}</p>
        </section>
      )}
      <DetailList title={projects.keyResponsibilitiesLabel} items={project.responsibilities} />
      <DetailList title={projects.notableAchievementsLabel} items={project.achievements} />
    </div>
  );
}

export default ProjectDetails;
