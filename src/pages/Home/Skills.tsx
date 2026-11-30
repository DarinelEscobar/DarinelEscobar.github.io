import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import useSkillSections from "@/hooks/useSkillSections";
import { useUiCopy } from "@/lib/portfolioContent";

const sectionOrder = ["technical_skills", "devOps", "databases", "mobile_development", "backend_development", "frontend_development", "tools", "languages", "soft_skills", "certifications"];

export default function Skills() {
  const sections = useSkillSections();
  const { home: { skills } } = useUiCopy();
  const ordered = sectionOrder.flatMap(id => sections.filter(section => section.id === id));
  const remaining = sections.filter(section => !sectionOrder.includes(section.id));
  return (
    <div className="section-band">
      <div className="page-frame py-14 md:py-20">
        <h2 className="section-heading">{skills.titlePrefix} {skills.titleHighlight}</h2>
        <div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {[...ordered, ...remaining].map(section => (
            <div key={section.id} className={section.id === "certifications" ? "border-t border-border py-5 sm:col-span-2 lg:col-span-3" : "border-t border-border py-5"}>
              <h3 className="mb-2 flex items-center gap-2 font-lat font-bold">{section.icon}{section.title}</h3>
              <ul className="flex flex-wrap gap-x-3 gap-y-1 font-lat text-sm leading-relaxed">
                {section.skills.map(skill => (
                  <li key={skill.name}>
                    {skill.link ? <a className="text-action text-left" href={skill.link} target="_blank" rel="noreferrer">{skill.name}<ArrowUpRight size={14} className="shrink-0" /></a> : skill.name}
                  </li>
                ))}
              </ul>
              {section.id === "backend_development" && <Link className="text-action mt-2 text-sm" to="?case=FREX+Club" state={{ openedCase: true }}>Laravel · FREX Club <ArrowUpRight size={14} /></Link>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
