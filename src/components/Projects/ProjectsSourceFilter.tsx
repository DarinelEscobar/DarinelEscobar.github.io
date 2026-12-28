import type { ProjectData, UiCopy } from "@/content/portfolio/types";
import { filterProjectsBySource, type ProjectsSourceFilterMode } from "./quickViewUtils";

interface ProjectsSourceFilterProps {
  projects: ProjectData[];
  copy: UiCopy["projects"];
  value: ProjectsSourceFilterMode;
  onChange: (nextValue: ProjectsSourceFilterMode) => void;
}

export default function ProjectsSourceFilter({
  projects,
  copy,
  value,
  onChange,
}: ProjectsSourceFilterProps) {
  const filters = [
    ["all", copy.allProjectsFilterLabel],
    ["experience", copy.realExperienceFilterLabel],
    ["personal", copy.personalProjectsFilterLabel],
  ] as const;

  return (
    <div className="project-filter" role="group" aria-label={copy.title}>
      {filters.map(([mode, label]) => (
        <button
          key={mode}
          type="button"
          aria-label={label}
          aria-describedby={"count-" + mode}
          aria-pressed={value === mode}
          onClick={() => onChange(mode)}
        >
          {label}
          <span id={"count-" + mode}>{filterProjectsBySource(projects, mode).length}</span>
        </button>
      ))}
    </div>
  );
}
