import type { Language, ProjectData } from "./types";

export const featuredCases: Record<string, Record<Language, string> & { image: string }> = {
  "FREX Club": {
    image: "mobile-home.webp",
    en: "I built a loyalty platform where one customer can carry several cards, each with its own balance and rewards.",
    es: "Desarrollé una plataforma de fidelización donde cada cliente puede llevar varias tarjetas, cada una con su propio saldo y recompensas.",
  },
  "EcoBrush — POS & CEDIS": {
    image: "eco-products.webp",
    en: "I connected the distribution center’s master catalog to the point of sale so both use the same product identifiers.",
    es: "Conecté el catálogo del centro de distribución con el punto de venta para que ambos utilicen los mismos identificadores de producto.",
  },
  FitLog: {
    image: "active-workout-session.webp",
    en: "I designed the workout log to save sets, weights and repetitions on the device during a training session.",
    es: "Diseñé el registro de entrenamiento para guardar series, pesos y repeticiones en el dispositivo durante cada sesión.",
  },
};

export function getFeaturedCase(project: ProjectData, language: Language) {
  const entry = featuredCases[project.name];
  if (!entry) return undefined;
  const image = project.media.find(item => item.url.endsWith(`/${entry.image}`));
  return { contribution: entry[language], image };
}
