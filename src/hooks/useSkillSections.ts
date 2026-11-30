import React from "react";
import {
  Code2 as Code,
  Cloud,
  Database,
  Smartphone,
  Server,
  LayoutPanelLeft,
  PocketKnife,
  HeartHandshake,
  Speech,
  Award,
  type LucideIcon,
} from "lucide-react";
import { usePortfolioContent } from "@/lib/portfolioContent";

const lucideMap: Record<string, LucideIcon> = {
  code: Code,
  cloud: Cloud,
  database: Database,
  smartphone: Smartphone,
  server: Server,
  layoutpanelleft: LayoutPanelLeft,
  pocketknife: PocketKnife,
  hearthandshake: HeartHandshake,
  speech: Speech,
  award: Award,
};

function sectionIcon(name: string) {
  return React.createElement(lucideMap[name.toLowerCase()] ?? Code, { className: "size-5" });
}

export default function useSkillSections() {
  const { resume, ui: { home } } = usePortfolioContent();
  const sections = Object.entries(resume.Skills_Technologies).map(([id, section]) => ({
    id,
    title: home.skills.sectionTitles[id] ?? id,
    icon: sectionIcon(section.section_icon.name),
    skills: (section.skills ?? section.languages_list ?? []).map((skill): { name: string; link?: string } => ({ name: skill.name })),
  }));
  const certifications = resume.certifications;
  return [...sections, {
    id: "certifications",
    title: home.skills.sectionTitles.certifications,
    icon: sectionIcon(certifications.section_icon.name),
    skills: certifications.items.map(({ name, link }) => ({ name, link })),
  }];
}
