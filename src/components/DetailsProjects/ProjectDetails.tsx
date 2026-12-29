import { useId, useState } from "react";
import { ChevronDown, CircleCheck, FileText, ListChecks, Target } from "lucide-react";
import type { ProjectData } from "@/content/portfolio/types";
import { useUiCopy } from "@/lib/portfolioContent";

function DetailList({ items, results = false }: { items: string[]; results?: boolean }) {
  const { projects } = useUiCopy();
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const limit = results ? 2 : 3;
  if (!items.length) return null;
  const title = results ? projects.notableAchievementsLabel : projects.keyResponsibilitiesLabel;
  const Icon = results ? Target : ListChecks;
  const toggle = expanded ? projects.showLessLabel : projects.showMoreLabel;

  return (
    <section>
      <h2 className="case-heading"><Icon aria-hidden="true" />{title}</h2>
      <ul id={listId} className="case-list">
        {items.slice(0, expanded ? items.length : limit).map((item, index) => (
          <li key={index}>
            {results
              ? <CircleCheck aria-hidden="true" size={19} />
              : <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
            {item}
          </li>
        ))}
      </ul>
      {items.length > limit && (
        <button
          className="case-more"
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-label={toggle + " · " + title}
          onClick={() => setExpanded(!expanded)}
        >
          {toggle}{!expanded && " (" + (items.length - limit) + ")"}
          <ChevronDown size={17} aria-hidden="true" />
        </button>
      )}
    </section>
  );
}

export default function ProjectDetails({ project }: { project: ProjectData }) {
  const { projects } = useUiCopy();
  return (
    <div className="case-story">
      {project.Project_Overview && project.Project_Overview !== project.description && (
        <section>
          <h2 className="case-heading"><FileText aria-hidden="true" />{projects.projectOverviewLabel}</h2>
          <p>{project.Project_Overview}</p>
        </section>
      )}
      <DetailList items={project.responsibilities} />
      <DetailList items={project.achievements} results />
    </div>
  );
}
