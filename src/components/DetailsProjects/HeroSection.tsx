import { ArrowUpRight } from "lucide-react";
import type { ProjectData } from "@/content/portfolio/types";
import { useUiCopy } from "@/lib/portfolioContent";
import ProjectType from "../Projects/ProjectType";
import MediaGallery from "./MediaGallery";

function HeroSection({ project }: { project: ProjectData }) {
  const { projects } = useUiCopy();

  return (
    <section className="shell grid items-center gap-8 border-b border-[var(--rule)] pb-10 pt-20 sm:pb-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:py-16">
      <div className="min-w-0">
        <div className="case-kicker">
          <ProjectType source={project.source} />
          {project.quick_view?.impact_label && <span>{project.quick_view.impact_label}</span>}
        </div>
        <h1 className="text-balance font-cor text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-none tracking-tight [overflow-wrap:anywhere]">
          {project.name}
        </h1>
        <p className="mt-5 max-w-prose text-base leading-relaxed text-[var(--muted-ink)] sm:text-lg sm:leading-relaxed">
          {project.description}
        </p>

        {(project.url || project.repository) && (
          <div className="mt-7 flex flex-wrap gap-3">
            {project.url && (
              <a className="action-link" href={project.url} target="_blank" rel="noopener noreferrer">
                {projects.exploreProjectLabel}
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            )}
            {project.repository && (
              <a className="action-link secondary" href={project.repository} target="_blank" rel="noopener noreferrer">
                {projects.viewRepositoryLabel}
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            )}
          </div>
        )}
      </div>

      {project.media.length ? (
        <MediaGallery key={project.id} media={project.media} />
      ) : (
        <p className="text-center text-[var(--muted-ink)]">{projects.noImageAvailableLabel}</p>
      )}
    </section>
  );
}

export default HeroSection;
