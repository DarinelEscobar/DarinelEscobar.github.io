import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { ProjectData, UiCopy } from "@/content/portfolio/types";
import ProjectQuickPreview from "./ProjectQuickPreview";
import ProjectType from "./ProjectType";
import { formatPeriod } from "./dateUtils";
import { getQuickStackHighlights, getQuickSummary, groupProjectsByYear, type CatalogView } from "./quickViewUtils";

// Warm only the shared detail UI on intent. Gallery images wait for a click.
function preloadDetails() {
  void import("../DetailsProjects/DetailsProjects").catch(() => {});
}

interface SimplifiedProjectsViewProps {
  projects: ProjectData[];
  featured: boolean;
  view: CatalogView;
  copy: UiCopy["projects"];
  dateLocale: string;
}

export default function SimplifiedProjectsView({
  projects,
  featured,
  view,
  copy,
  dateLocale,
}: SimplifiedProjectsViewProps) {
  const { pathname, search } = useLocation();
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
          <Link
            id={"project-" + project.id}
            to={"/Project/" + project.id}
            state={{ background: { pathname, search } }}
            aria-label={copy.openProjectDetailsLabel + " · " + project.name}
            aria-haspopup="dialog"
            onPointerEnter={preloadDetails}
            onFocus={preloadDetails}
          >
            {project.name}
            <ArrowUpRight aria-hidden="true" size={21} />
          </Link>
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
