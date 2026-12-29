import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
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
  type ProjectsSourceFilterMode,
} from "./quickViewUtils";

const DetailsProjects = lazy(() => import("../DetailsProjects/DetailsProjects"));
const featuredIds = ["ecobrush", "fitlog", "resident-check"];
const viewKey = "project-view";

function getView(): CatalogView {
  return localStorage.getItem(viewKey) === "grid" ? "grid" : "list";
}

export default function Projects({ layoutMode = "page" }: { layoutMode?: ProjectsLayoutMode }) {
  const { projects, ui } = usePortfolioContent();
  const [sourceFilter, setSourceFilter] = useState<ProjectsSourceFilterMode>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const sectionRef = useReveal();
  const featured = layoutMode === "section";
  const [view, setView] = useState<CatalogView>(() => featured ? "grid" : getView());
  const visibleProjects = featured
    ? selectFeaturedProjects(projects, featuredIds)
    : filterProjectsBySource(projects, sourceFilter);
  const expandedProject = visibleProjects.find(project => project.id === expandedId);

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  function handleCloseDetails() {
    setExpandedId(null);
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }));
  }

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
            <h1 ref={titleRef} tabIndex={-1}>{ui.projects.title}<span>.</span></h1>
            <ProjectsSourceFilter
              projects={projects}
              copy={ui.projects}
              value={sourceFilter}
              onChange={setSourceFilter}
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
                    localStorage.setItem(viewKey, mode);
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
        onOpenProject={(id, button) => {
          openerRef.current = button;
          setExpandedId(id);
        }}
      />
      {expandedProject && (
        <Suspense fallback={<div className="fixed inset-0 z-50 bg-black/50" />}>
          <DetailsProjects project={expandedProject} onClose={handleCloseDetails} />
        </Suspense>
      )}
    </section>
  );
}
