import { ArrowUpRight } from "lucide-react";
import type { ProjectData, UiCopy } from "@/content/portfolio/types";
import ProjectQuickPreview from "./ProjectQuickPreview";
import ProjectType from "./ProjectType";
import { formatPeriod } from "./dateUtils";
import { getQuickStackHighlights, getQuickSummary, groupProjectsByYear, type CatalogView } from "./quickViewUtils";

interface SimplifiedProjectsViewProps {
  projects: ProjectData[];
  featured: boolean;
  view: CatalogView;
  copy: UiCopy["projects"];
  dateLocale: string;
  onOpenProject: (id: string, button: HTMLButtonElement) => void;
}

export default function SimplifiedProjectsView({
  projects,
  featured,
  view,
  copy,
  dateLocale,
  onOpenProject,
}: SimplifiedProjectsViewProps) {
  if (!projects.length) return <p>{copy.noProjectsAvailableLabel}</p>;

  function renderProject(project: ProjectData) {
    const period = !featured && formatPeriod(project, dateLocale);
    return (
      <article key={project.id} className="project-card">
        {view === "grid" && (
          <ProjectQuickPreview project={project} loading={featured ? "eager" : "lazy"} />
        )}
        <div className="project-meta">
          <ProjectType source={project.source} />
          {period && <span className="project-dates">{period}</span>}
        </div>
        <h3>
          <button
            type="button"
            aria-label={copy.openProjectDetailsLabel + " · " + project.name}
            aria-haspopup="dialog"
            onClick={event => onOpenProject(project.id, event.currentTarget)}
          >
            {project.name}
            <ArrowUpRight aria-hidden="true" size={21} />
          </button>
        </h3>
        {!featured && view === "grid" && <p className="project-summary">{getQuickSummary(project)}</p>}
        <p className="project-tech">{getQuickStackHighlights(project).join(" · ")}</p>
      </article>
    );
  }

  if (featured) return <div className="project-grid">{projects.map(renderProject)}</div>;

  return groupProjectsByYear(projects).map(([year, items]) => (
    <section key={year} className="project-year">
      <h2 className="section-title">{year === "----" ? copy.undated : year}</h2>
      <div className={"project-" + view}>{items.map(renderProject)}</div>
    </section>
  ));
}
