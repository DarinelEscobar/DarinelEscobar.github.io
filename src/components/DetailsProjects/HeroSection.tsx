import { ArrowUpRight } from "lucide-react";
import { getFeaturedCase } from "@/content/portfolio/featured";
import type { ProjectData } from "@/content/portfolio/types";
import { usePortfolioContent } from "@/lib/portfolioContent";
import { getAssetImage } from "./utils";

export default function HeroSection({ project }: { project: ProjectData }) {
  const { language, ui: { projects: copy } } = usePortfolioContent();
  const entry = getFeaturedCase(project, language);
  const media = entry?.image ?? project.media[0];
  const image = media?.type === "video" ? media.poster : media?.url;

  return (
    <section className="section-band">
      <div className="page-frame grid gap-8 pb-10 pt-16 md:grid-cols-2 md:items-center md:gap-14 md:py-16">
        <div>
          <p className="mb-3 font-lat text-sm font-bold">{project.role}{project.team_size === 1 && (language === "es" ? " · Desarrollo individual" : " · Solo developer")}</p>
          <h1 className="section-heading">{project.name}</h1>
          <p className="mt-5 max-w-xl font-lat text-lg leading-relaxed">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            {project.url && <a className="action-primary" href={project.url} target="_blank" rel="noreferrer">{copy.exploreProjectLabel} <ArrowUpRight size={17} /></a>}
            {project.repository && <a className="text-action" href={project.repository} target="_blank" rel="noreferrer">{copy.viewRepositoryLabel} <ArrowUpRight size={17} /></a>}
          </div>
        </div>
        {image && (
          <figure>
            <div className="case-image case-image-detail">
              <img src={getAssetImage(image)} alt={media.description ?? project.name} />
            </div>
            {entry && <figcaption className="mt-4 border-l-2 border-current pl-4 font-lat leading-relaxed">
              <strong className="mb-1 block">{copy.caseDecision}</strong>{entry.contribution}
            </figcaption>}
            {!entry && media.description && <figcaption className="mt-3 font-lat text-sm leading-relaxed">{media.description}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
}
