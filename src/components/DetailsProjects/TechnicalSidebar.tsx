import { Building2, CalendarRange, ChevronDown, Layers3, UserRound, UsersRound } from "lucide-react";
import type { ProjectData } from "@/content/portfolio/types";
import { useUiCopy } from "@/lib/portfolioContent";
import { formatDate, formatPeriod } from "../Projects/dateUtils";

function Period({ project }: { project: ProjectData }) {
  const { projects, locale } = useUiCopy();
  const label = formatPeriod(project, locale.date, "month");
  if (!label || !project.start_date || !project.end_date) return null;
  return (
    <details className="project-period">
      <summary>
        <CalendarRange aria-hidden="true" size={19} />
        <span>{projects.periodLabel}</span>
        <ChevronDown aria-hidden="true" size={17} />
        <span className="period-value">{label}</span>
      </summary>
      <div className="period-timeline">
        <span className="sr-only">{projects.exactDatesLabel}</span>
        {[...new Set([project.start_date, project.end_date])].map(date => (
          <time key={date} dateTime={date}>
            {formatDate(date, locale.date, "day")}
          </time>
        ))}
      </div>
    </details>
  );
}

export default function TechnicalSidebar({ project }: { project: ProjectData }) {
  const { projects } = useUiCopy();
  const team = typeof project.team_size === "number"
    ? project.team_size + " " + (project.team_size === 1 ? projects.teamMemberSingular : projects.teamMemberPlural)
    : null;
  const facts = [
    { Icon: UserRound, label: projects.roleLabel, value: project.role },
    { Icon: Building2, label: projects.clientLabel, value: project.source === "personal" ? undefined : project.client },
    { Icon: UsersRound, label: projects.teamLabel, value: team },
  ];
  const technologies = Object.entries(project.technologies ?? {});

  return (
    <aside className="case-facts">
      <h2 className="case-heading">{projects.technicalDetailsLabel}</h2>
      <dl>
        {facts.map(({ Icon, label, value }) => value && (
          <div key={label}>
            <dt><Icon size={19} aria-hidden="true" />{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <Period project={project} />
      {technologies.length > 0 && (
        <section className="case-stack">
          <h3 className="case-heading"><Layers3 aria-hidden="true" />{projects.technologyStackLabel}</h3>
          <dl>
            {technologies.map(([category, techs]) => (
              <div key={category}>
                <dt className={technologies.length === 1 ? "sr-only" : undefined}>{category}</dt>
                <dd>{techs.map(tech => <span key={tech}>{tech}</span>)}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </aside>
  );
}
