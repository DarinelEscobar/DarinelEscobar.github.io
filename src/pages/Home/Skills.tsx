import { ArrowUpRight, Plus } from "lucide-react";
import useSkillSections from "@/hooks/useSkillSections";
import { usePortfolioContent } from "@/lib/portfolioContent";

export default function Skills() {
  const sections = useSkillSections();
  const { resume, ui: { home } } = usePortfolioContent();

  return (
    <section className="shell about-section">
      <div className="about-copy">
        <h2 className="section-title">{home.about}</h2>
        <p>{resume.professional_summary.summary}</p>
        <p>{resume.professional_summary.note}</p>
      </div>
      <div className="skill-list">
        <h2 className="sr-only">{home.skills.titlePrefix} {home.skills.titleHighlight}</h2>
        {sections.map(({ id, title, icon, skills }) => (
          <details key={id} open={id === "technical_skills"}>
            <summary>{icon} {title} <Plus size={19} aria-hidden="true" /></summary>
            <ul>
              {id === "certifications" ? resume.certifications.items.map(({ name, link }) => (
                <li key={name}>
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    {name} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              )) : skills.map(skill => (
                <li key={skill.name}>{skill.icon} {skill.name}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
