import { BriefcaseBusiness, CodeXml } from "lucide-react";
import type { ProjectSource } from "@/content/portfolio/types";
import { useUiCopy } from "@/lib/portfolioContent";

export default function ProjectType({ source }: { source: ProjectSource }) {
  const { projects } = useUiCopy();
  const personal = source === "personal";
  const Icon = personal ? CodeXml : BriefcaseBusiness;
  return (
    <span className={"project-type " + source}>
      <Icon aria-hidden="true" size={15} strokeWidth={1.8} />
      {personal ? projects.personalProjectBadgeLabel : projects.professionalProjectBadgeLabel}
    </span>
  );
}
