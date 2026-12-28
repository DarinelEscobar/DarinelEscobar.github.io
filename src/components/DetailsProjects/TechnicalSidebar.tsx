import type { ProjectData } from "@/content/portfolio/types";
import { usePortfolioContent } from "@/lib/portfolioContent";

interface TechnicalSidebarProps {
  project: Pick<ProjectData, "start_date" | "end_date" | "date_source" | "client" | "team_size" | "role" | "technologies">;
}

const calculateDuration = (
  start: string,
  end: string,
  locale: string,
  labels: {
    monthSingular: string;
    monthPlural: string;
    weekSingular: string;
    weekPlural: string;
    andLabel: string;
  }
) => {
  const startDate = new Date(start);
  const endDate = new Date(end);

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return null;
  }

  const diffInDays = Math.floor(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  const months = Math.floor(diffInDays / 30);
  const weeks = Math.floor((diffInDays % 30) / 7);

  const startFormatted = startDate.toLocaleDateString(locale, {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const endFormatted = endDate.toLocaleDateString(locale, {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const durationParts: string[] = [];

  if (months > 0) {
    durationParts.push(`${months} ${months === 1 ? labels.monthSingular : labels.monthPlural}`);
  }

  if (weeks > 0) {
    durationParts.push(`${weeks} ${weeks === 1 ? labels.weekSingular : labels.weekPlural}`);
  }

  const durationLabel = durationParts.length > 0 ? ` (${durationParts.join(` ${labels.andLabel} `)})` : "";

  return `${startFormatted} - ${endFormatted}${durationLabel}`;
};

function TechnicalSidebar({ project }: TechnicalSidebarProps) {
  const {
    ui: { locale, projects },
    language,
  } = usePortfolioContent();
  const duration = project.start_date && project.end_date
    ? calculateDuration(project.start_date, project.end_date, locale.duration, {
        monthSingular: projects.monthSingular,
        monthPlural: projects.monthPlural,
        weekSingular: projects.weekSingular,
        weekPlural: projects.weekPlural,
        andLabel: projects.andLabel,
      })
    : null;
  const dateRange = [project.start_date, project.end_date].filter(Boolean).join(" — ");
  const timelineValue = project.date_source === "git" ? dateRange : duration;
  const timelineLabel = project.date_source === "git"
    ? (language === "es" ? "Actividad documentada en Git" : "Documented Git activity")
    : projects.durationLabel;

  const teamSize = typeof project.team_size === "number"
    ? `${project.team_size} ${project.team_size === 1 ? projects.teamMemberSingular : projects.teamMemberPlural}`
    : null;
  const details = [
    [projects.clientLabel, project.client],
    [timelineLabel, timelineValue],
    [projects.teamLabel, teamSize],
    [projects.roleLabel, project.role],
  ];
  const technologies = Object.entries(project.technologies ?? {});

  return (
    <aside className="min-w-0 border-t border-[var(--rule)] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
      <div className="lg:sticky lg:top-10">
        <h2 className="font-cor text-3xl font-semibold">{projects.technicalDetailsLabel}</h2>
        <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          {details.map(([label, value]) => value && (
            <div key={label}>
              <dt className="mb-1 text-sm font-bold text-[var(--accent-ink)]">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {technologies.length > 0 && (
          <section className="mt-8 border-t border-[var(--rule)] pt-7">
            <h3 className="font-cor text-2xl font-semibold">{projects.technologyStackLabel}</h3>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {technologies.map(([category, techs]) => (
                <div key={category}>
                  <dt className="mb-1 text-sm font-bold text-[var(--muted-ink)]">{category}</dt>
                  <dd>{techs.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </aside>
  );
}

export default TechnicalSidebar;
