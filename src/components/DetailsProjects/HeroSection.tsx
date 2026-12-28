import { ArrowUpRight } from "lucide-react";
import type { ProjectData } from "@/content/portfolio/types";
import { useUiCopy } from "@/lib/portfolioContent";
import { getAssetImage } from "./utils";

function HeroSection({ project }: { project: ProjectData }) {
  const { projects } = useUiCopy();
  const heroMedia = project.media[0];
  const heroImage = heroMedia?.type === "video" ? heroMedia.poster : heroMedia?.url;

  return (
    <section className="shell grid items-center gap-8 border-b border-[var(--rule)] pb-10 pt-20 sm:pb-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
      <div className="min-w-0">
        {project.quick_view?.impact_label && (
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent-ink)]">
            {project.quick_view.impact_label}
          </p>
        )}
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

      {heroImage ? (
        <img
          src={getAssetImage(heroImage)}
          alt={heroMedia.description || projects.multimediaMaterialLabel}
          width={800}
          height={500}
          className="mx-auto h-auto max-h-[min(55vh,32rem)] w-auto max-w-full rounded-xl object-contain"
        />
      ) : (
        <p className="text-center text-[var(--muted-ink)]">{projects.noImageAvailableLabel}</p>
      )}
    </section>
  );
}

export default HeroSection;
