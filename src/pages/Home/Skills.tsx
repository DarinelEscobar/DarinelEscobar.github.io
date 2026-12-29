import { useEffect, useState, type ElementType } from "react";
import { ArrowUpRight, Plus, UserRound } from "lucide-react";
import type { CertificationsData, SkillSectionData } from "@/content/portfolio/types";
import useReveal from "@/hooks/useReveal";
import { usePortfolioContent } from "@/lib/portfolioContent";

export default function Skills() {
  const sectionRef = useReveal();
  const [icons, setIcons] = useState<Record<string, ElementType>>({});
  const { resume, ui: { home } } = usePortfolioContent();
  const sections: Record<string, SkillSectionData | CertificationsData> = { ...resume.Skills_Technologies, certifications: resume.certifications };

  // The text and native disclosures work even if the icon chunk never loads.
  useEffect(() => {
    const section = sectionRef.current;
    const load = () => import("./skillIcons").then(({ icons }) => setIcons(icons)).catch(() => {});
    if (!section || !("IntersectionObserver" in window)) {
      void load();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void load();
    }, { rootMargin: "64px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);

  function icon(name: string) {
    const Icon = icons[name];
    return <span className="skill-icon" aria-hidden="true">{Icon && <Icon size={20} />}</span>;
  }

  return (
    <section ref={sectionRef} className="shell about-section">
      <div className="about-copy">
        <h2 className="section-title"><UserRound size={27} aria-hidden="true" />{home.about}</h2>
        <p>{resume.professional_summary.summary}</p>
        <p>{resume.professional_summary.note}</p>
      </div>
      <div className="skill-list">
        <h2 className="sr-only">{home.skills.titlePrefix} {home.skills.titleHighlight}</h2>
        {Object.entries(sections).map(([id, section]) => (
          <details key={id} open={id === "technical_skills"}>
            <summary>
              {icon(section.section_icon.name)}
              {home.skills.sectionTitles[id]}
              <Plus size={19} aria-hidden="true" />
            </summary>
            {"items" in section ? (
              <ul className="certifications">
                {section.items.map(({ name, link }) => (
                  <li key={name}>
                    <a href={link} target="_blank" rel="noopener noreferrer">
                      {name} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <ul>
                {(section.skills ?? section.languages_list ?? []).map(skill => (
                  <li key={skill.name}>{icon(skill.icon)} {skill.name}</li>
                ))}
              </ul>
            )}
          </details>
        ))}
      </div>
    </section>
  );
}
