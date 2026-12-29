import resumeSource from "@data/data.json";
import type { Language, ResumeData, SkillItem } from "./types";

const resumeEn: ResumeData = resumeSource.resume;
const resumeEs = structuredClone(resumeEn);

function translateSkills(skills: SkillItem[] = [], names: Record<string, string>) {
  for (const skill of skills) {
    skill.name = names[skill.name] ?? skill.name;
  }
}

resumeEs.personal_info.rol = "Ingeniero de software";
resumeEs.personal_info.location = "México";
resumeEs.professional_summary = {
  summary: "Trabajo tanto en aplicaciones nuevas como en sistemas que ya están en uso. En la UNICACH migré tres sistemas y comprobé que los registros y reportes coincidieran con los de la versión anterior.",
  note: "Para FREX Club desarrollé el panel donde los negocios gestionan sus programas de lealtad y la billetera móvil donde los clientes consultan sus recompensas.",
};
translateSkills(resumeEs.Skills_Technologies.soft_skills.skills, {
  "Problem-solving": "Resolución de problemas",
  "Time management": "Gestión del tiempo",
  Adaptability: "Adaptabilidad",
  Teamwork: "Trabajo en equipo",
});
translateSkills(resumeEs.Skills_Technologies.languages.languages_list, {
  "English (B2)": "Inglés (B2)",
  "Spanish (native)": "Español (nativo)",
  "Japanese (N4)": "Japonés (N4)",
});
resumeEs.education = resumeEs.education.map((item) => ({
  ...item,
  degree: "Ingeniería en Software",
  relevant_coursework: [
    "Arquitectura de software",
    "Computación en la nube",
    "Sistemas de bases de datos",
    "Estructuras de datos y algoritmos",
    "Desarrollo web",
    "Principios de ingeniería de software",
  ],
}));

export const resumeContent: Record<Language, ResumeData> = {
  en: resumeEn,
  es: resumeEs,
};
