import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { readPreference, writePreference } from "@/lib/preferences";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { usePortfolioContent } from "@/lib/portfolioContent";
import useReveal from "@/hooks/useReveal";
import ProjectsSourceFilter from "./ProjectsSourceFilter";
import SimplifiedProjectsView from "./SimplifiedProjectsView";
import {
  filterProjectsBySource,
  selectFeaturedProjects,
  type CatalogView,
  type ProjectsLayoutMode,
} from "./quickViewUtils";

const featuredIds = ["ecobrush", "fitlog", "resident-check"];
const viewKey = "project-view";

function getView(): CatalogView {
  return readPreference(viewKey) === "grid" ? "grid" : "list";
}

export default function Projects({ layoutMode = "page" }: { layoutMode?: ProjectsLayoutMode }) {
  const { projects, ui } = usePortfolioContent();
  const [params, setParams] = useSearchParams();
  const source = params.get("source");
  const sourceFilter = source === "personal" || source === "experience" ? source : "all";
  const sectionRef = useReveal();
  const featured = layoutMode === "section";
  const [view, setView] = useState<CatalogView>(() => featured ? "grid" : getView());
  const visibleProjects = featured
    ? selectFeaturedProjects(projects, featuredIds)
    : filterProjectsBySource(projects, sourceFilter);

  const views = [
    { mode: "list", label: ui.projects.listViewLabel, Icon: List },
    { mode: "grid", label: ui.projects.gridViewLabel, Icon: LayoutGrid },
  ] as const;

  return (
    <section ref={sectionRef} className={featured ? "shell featured" : "shell catalog"}>
      <div className="projects-heading">
        {featured ? (
          <>
            <h2 id="featured" tabIndex={-1} className="section-title">{ui.home.featured}</h2>
            <Link to="/Project" className="view-all">
              {ui.home.viewAll} <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </>
        ) : (
          <>
            <h1>{ui.projects.title}<span>.</span></h1>
            <ProjectsSourceFilter
              projects={projects}
              copy={ui.projects}
              value={sourceFilter}
              onChange={mode => setParams(mode === "all" ? {} : { source: mode }, { replace: true })}
            />
            <div className="view-picker" role="group" aria-label={ui.projects.viewLabel}>
              {views.map(({ mode, label, Icon }) => (
                <button
                  key={mode}
                  type="button"
                  aria-label={label}
                  title={label}
                  aria-pressed={mode === view}
                  onClick={() => {
                    setView(mode);
                    writePreference(viewKey, mode);
                  }}
                >
                  <Icon aria-hidden="true" size={19} />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <SimplifiedProjectsView
        projects={visibleProjects}
        featured={featured}
        view={view}
        copy={ui.projects}
        dateLocale={ui.locale.date}
      />
    </section>
  );
}
