import { ArrowUpRight } from "lucide-react";
import type { ProjectData, UiCopy } from "@/content/portfolio/types";
import ProjectQuickPreview from "./ProjectQuickPreview";
import { formatDate } from "./dateUtils";
import { getQuickStackHighlights, getQuickSummary, groupProjectsByYear } from "./quickViewUtils";

interface SimplifiedProjectsViewProps {
  projects: ProjectData[];
  featured: boolean;
  copy: UiCopy["projects"];
  dateLocale: string;
  onOpenProject: (projectIndex: number, button: HTMLButtonElement) => void;
}

export default function SimplifiedProjectsView({
  projects,
  featured,
  copy,
  dateLocale,
  onOpenProject,
}: SimplifiedProjectsViewProps) {
  if (!projects.length) return <p>{copy.noProjectsAvailableLabel}</p>;

  function renderProject(project: ProjectData) {
    const months = [project.start_date, project.end_date]
      .map(date => date && formatDate(date, dateLocale))
      .filter(Boolean);
    const dates = [...new Set(months)].join(" – ");
    const source = project.source === "personal" ? copy.personalProjectBadgeLabel : copy.professionalProjectBadgeLabel;

    return (
      <article key={project.name} className="project-card">
        <ProjectQuickPreview project={project} loading={featured ? "eager" : "lazy"} />
        {!featured && (
          <p className="project-meta">
            <strong>{source}</strong>
            <span>{dates}</span>
          </p>
        )}
        <h3>
          <button
            type="button"
            aria-label={`${copy.openProjectDetailsLabel} · ${project.name}`}
            onClick={event => onOpenProject(projects.indexOf(project), event.currentTarget)}
          >
            {project.name}
            <ArrowUpRight aria-hidden="true" size={22} />
          </button>
        </h3>
        {!featured && <p className="project-summary">{getQuickSummary(project)}</p>}
        <p className="project-tech">{getQuickStackHighlights(project).join(" · ")}</p>
      </article>
    );
  }

  if (featured) return <div className="project-grid">{projects.map(renderProject)}</div>;

  return groupProjectsByYear(projects).map(([year, items]) => (
    <section key={year} className="project-year">
      <h2 className="section-title">{year === "----" ? copy.undated : year}</h2>
      <div className="project-grid">{items.map(renderProject)}</div>
    </section>
  ));
}
