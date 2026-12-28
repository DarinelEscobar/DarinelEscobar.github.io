import { Suspense, lazy, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { usePortfolioContent } from "@/lib/portfolioContent";
import ProjectsSourceFilter from "./ProjectsSourceFilter";
import SimplifiedProjectsView from "./SimplifiedProjectsView";
import {
  filterProjectsBySource,
  selectFeaturedProjects,
  type ProjectsLayoutMode,
  type ProjectsSourceFilterMode,
} from "./quickViewUtils";

const DetailsProjects = lazy(() => import("../DetailsProjects/DetailsProjects"));
const featuredNames = ["EcoBrush — POS & CEDIS", "FitLog", "Resident Check"];

export default function Projects({ layoutMode = "page" }: { layoutMode?: ProjectsLayoutMode }) {
  const { projects, ui } = usePortfolioContent();
  const [sourceFilter, setSourceFilter] = useState<ProjectsSourceFilterMode>("all");
  const [expandedProjectIndex, setExpandedProjectIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const featured = layoutMode === "section";
  const visibleProjects = featured
    ? selectFeaturedProjects(projects, featuredNames)
    : filterProjectsBySource(projects, sourceFilter);

  function handleCloseDetails() {
    setExpandedProjectIndex(null);
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }));
  }

  return (
    <section className={`shell ${featured ? "featured" : "catalog"}`}>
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
              allProjectsLabel={ui.projects.allProjectsFilterLabel}
              realExperienceLabel={ui.projects.realExperienceFilterLabel}
              value={sourceFilter}
              onChange={setSourceFilter}
            />
          </>
        )}
      </div>
      <SimplifiedProjectsView
        projects={visibleProjects}
        featured={featured}
        copy={ui.projects}
        dateLocale={ui.locale.date}
        onOpenProject={(index, button) => {
          openerRef.current = button;
          setExpandedProjectIndex(index);
        }}
      />
      {expandedProjectIndex !== null && (
        <Suspense fallback={<div className="fixed inset-0 z-50 bg-black/50" />}>
          <DetailsProjects
            projects={visibleProjects}
            projectIndex={expandedProjectIndex}
            onClose={handleCloseDetails}
          />
        </Suspense>
      )}
    </section>
  );
}
