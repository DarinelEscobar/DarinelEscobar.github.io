import type { ProjectsSourceFilterMode } from "./quickViewUtils";

interface ProjectsSourceFilterProps {
  allProjectsLabel: string;
  realExperienceLabel: string;
  value: ProjectsSourceFilterMode;
  onChange: (nextValue: ProjectsSourceFilterMode) => void;
}

export default function ProjectsSourceFilter({
  allProjectsLabel,
  realExperienceLabel,
  value,
  onChange,
}: ProjectsSourceFilterProps) {
  return (
    <div className="project-filter">
      <button type="button" aria-pressed={value === "all"} onClick={() => onChange("all")}>
        {allProjectsLabel}
      </button>
      <button type="button" aria-pressed={value === "experience"} onClick={() => onChange("experience")}>
        {realExperienceLabel}
      </button>
    </div>
  );
}
