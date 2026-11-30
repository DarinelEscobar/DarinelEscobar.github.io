import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredCases, getFeaturedCase } from "@/content/portfolio/featured";
import { usePortfolioContent } from "@/lib/portfolioContent";
import { getAssetImage } from "@/lib/assetImages";
import { selectFeaturedProjects } from "./quickViewUtils";

export default function FeaturedProjects() {
  const { language, projects, ui } = usePortfolioContent();
  const featured = selectFeaturedProjects(projects, Object.keys(featuredCases));
  return (
    <div className="page-frame py-14 md:py-20">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="section-heading">{ui.projects.featuredTitle}</h2>
        <Link to="/Project" className="text-action">{ui.projects.viewArchive} <ArrowRight size={17} /></Link>
      </div>
      <div className="grid gap-9 md:grid-cols-3 md:gap-5">
        {featured.map(project => {
          const entry = getFeaturedCase(project, language);
          return (
            <article key={project.name} className="min-w-0">
              <Link className="group block" state={{ openedCase: true }} to={{ search: new URLSearchParams({ case: project.name }).toString() }}>
                <div className="case-image">
                  {entry?.image && <img src={getAssetImage(entry.image.url)} alt={entry.image.description} loading="lazy" />}
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-b border-border pb-2">
                  <h3 className="font-cor text-3xl font-semibold leading-none">{project.name}</h3>
                  <ArrowUpRight aria-hidden="true" size={20} className="shrink-0 transition-transform group-hover:-translate-y-1" />
                </div>
              </Link>
              <p className="mt-3 font-lat leading-relaxed">{entry?.contribution}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
