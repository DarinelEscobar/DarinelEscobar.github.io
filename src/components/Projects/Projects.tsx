import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { usePortfolioContent } from "@/lib/portfolioContent";
import ProjectsSourceFilter from "./ProjectsSourceFilter";
import SimplifiedProjectsView from "./SimplifiedProjectsView";
import { filterProjectsBySource, type ProjectsSourceFilterMode } from "./quickViewUtils";
import ProjectCaseDialog from "./ProjectCaseDialog";

export default function Projects() {
  const { projects, ui } = usePortfolioContent();
  const [sourceFilter, setSourceFilter] = useState<ProjectsSourceFilterMode>("all");
  const [, setParams] = useSearchParams();
  const visibleProjects = filterProjectsBySource(projects, sourceFilter);

  function openProject(index: number) {
    setParams({ case: visibleProjects[index].name }, { state: { openedCase: true } });
  }

  return (
    <div className="page-frame min-h-screen py-10 md:py-16">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
        <h1 className="section-heading">{ui.projects.archiveTitle}</h1>
        <ProjectsSourceFilter
          allProjectsLabel={ui.projects.allProjectsFilterLabel}
          realExperienceLabel={ui.projects.realExperienceFilterLabel}
          value={sourceFilter}
          onChange={setSourceFilter}
        />
      </div>
      <SimplifiedProjectsView projects={visibleProjects} copy={ui.projects} dateLocale={ui.locale.date} onOpenProject={openProject} />
      <ProjectCaseDialog />
    </div>
  );
}
