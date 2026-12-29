import projectsSource from "@data/projects.json";
import type { Language, ProjectData } from "./types";
import { buildProjects, type ProjectTranslation } from "./projectUtils";

const personalProjects = projectsSource.projects.personal_projects;

const englishTranslations: Record<string, ProjectTranslation> = {
  "Finance App (Nivo)": {
    "name": "Nivo — Personal finance"
  },
  "Personal Portfolio Website": {
    name: "Personal portfolio",
    Project_Overview:
      "I organized my work into a catalog with a page for each project. Visitors can review my contributions, check technical details and browse images on mobile or desktop.",
    description:
      "I designed and built my portfolio in React to show my role in each project and the technologies I used.",
    role: "Sole developer",
    technologies: {
      Frontend: ["React", "Tailwind CSS", "Framer Motion", "HTML", "CSS"],
      Design: ["Figma"],
      Deployment: ["GitHub Pages"],
    },
    responsibilities: [
      "I designed the site’s components and navigation.",
      "I adapted the layout to different screen sizes with Tailwind CSS.",
      "I used Framer Motion to highlight key sections.",
    ],
    achievements: [
      "I separated content from components so I could update projects without rebuilding the layout."
    ],
    quick_view: {
      summary:
        "This site brings together my personal projects, professional experience and contact details.",
      impact_label: "Web development",
    },
    mediaDescriptions: ["An earlier version of the portfolio home page showing my name and profession."],
  },
  "ChatGPT-SmartNavbar": {
    Project_Overview:
      "Users can create custom categories and search for prompts by fragments of text. The extension suggests matches as they type and keeps their preferences between sessions.",
    description:
      "I built a navigation bar for accessing templates and frequently used prompts inside ChatGPT.",
    role: "Frontend developer",
    technologies: {
      "Browser extension": ["JavaScript", "Chrome APIs"],
      Styling: ["Tailwind CSS", "Bootstrap (optional)"],
      Tools: ["npm", "Webpack", "Postman"]
    },
    responsibilities: [
      "I built the interface with JavaScript and Tailwind CSS.",
      "I configured build and packaging scripts for Chrome.",
      "I implemented autocomplete and prompt categories.",
      "I observed DOM changes to keep the content in sync with the page.",
    ],
    achievements: [
      "Search supports partial words and multiple text fragments.",
      "The extension saves preferences automatically."
    ],
    quick_view: {
      summary:
        "A Chrome extension for finding, organizing and reusing prompts in ChatGPT.",
      impact_label: "Chrome extension",
    },
    client: "Personal project",
    mediaDescriptions: ["Reference wireframe of a web page. It does not show the extension in use."],
  },
};

const spanishTranslations: Record<string, ProjectTranslation> = {
  "Personal Portfolio Website": {
    name: "Portafolio personal",
    client: "Proyecto personal",
    role: "Desarrollador independiente",
    technologies: {
      Frontend: ["React", "Tailwind CSS", "Framer Motion", "HTML", "CSS"],
      Diseño: ["Figma"],
      Despliegue: ["GitHub Pages"]
    },
  },
  "ChatGPT-SmartNavbar": {
    role: "Desarrollador frontend",
    technologies: {
      "Extensión del navegador": ["JavaScript", "Chrome APIs"],
      Estilos: ["Tailwind CSS", "Bootstrap (opcional)"],
      Herramientas: ["npm", "Webpack", "Postman"]
    },
    client: "Proyecto personal",
  },
  "Finance App (Nivo)": {
    "name": "Nivo — Finanzas personales",
    "technologies": {
      "Móvil": ["Flutter", "Dart", "Material"],
      "Base de datos": ["Drift", "SQLite"]
    },
    "Project_Overview": "Nivo reúne el control del efectivo, los ingresos y los gastos en un registro personal. Los movimientos recurrentes se pueden consultar junto con los presupuestos y las metas de ahorro.",
    "description": "Desarrollé una aplicación en Flutter que guarda los movimientos financieros en el dispositivo con Drift y SQLite.",
    "role": "Desarrollador móvil",
    "responsibilities": [
      "Implementé el almacenamiento local de los registros financieros.",
      "Añadí el registro y filtrado de movimientos, el seguimiento del efectivo y los reportes por periodo.",
      "Desarrollé las vistas de presupuestos, metas de ahorro y movimientos recurrentes."
    ],
    "achievements": [
      "Generé versiones para Android y documenté las vistas de movimientos y reportes por categoría."
    ],
    "client": "Proyecto personal",
    "quick_view": {
      "summary": "Nivo permite registrar gastos, planear presupuestos y consultar reportes por categoría desde el teléfono.",
      "impact_label": "Presupuestos y gastos"
    },
    "mediaDescriptions": [
      "Portada conceptual de Nivo creada para el portafolio. No es una captura del producto.",
      "Resumen financiero con datos de muestra en la demostración para Android.",
      "Ingresos y gastos de ejemplo en la demostración para Android.",
      "Gastos de ejemplo agrupados por categoría en la demostración para Android.",
      "Configuración de presupuestos, metas de ahorro y movimientos recurrentes en la demostración para Android."
    ]
  },
  "FitLog": {
    "technologies": {
      "Móvil": ["Flutter", "Dart", "Riverpod", "Material"],
      "Base de datos": ["SQLite"]
    },
    "Project_Overview": "Durante una sesión se pueden registrar el peso, las repeticiones, las repeticiones en reserva (RIR) y los descansos. El historial semanal y las gráficas de rendimiento permiten revisar la evolución de cada ejercicio.",
    "description": "Desarrollé una aplicación de entrenamiento en Flutter que guarda las sesiones en el teléfono y permite exportar e importar respaldos.",
    "role": "Desarrollador móvil",
    "responsibilities": [
      "Implementé la gestión de rutinas, las sesiones activas y el registro de series.",
      "Creé el historial, las gráficas de progreso y los resúmenes de sesión.",
      "Añadí almacenamiento local y respaldos en formatos ZIP y XLSX."
    ],
    "achievements": [
      "Generé versiones para Android con registro de entrenamientos y respaldos locales."
    ],
    "client": "Proyecto personal",
    "quick_view": {
      "summary": "FitLog permite planear rutinas, registrar cada serie durante el entrenamiento y consultar el progreso por ejercicio.",
      "impact_label": "Registro de entrenamiento"
    },
    "mediaDescriptions": [
      "Portada conceptual de FitLog creada para el portafolio. No es una captura del producto.",
      "Biblioteca de rutinas con entrenamientos ficticios en la demostración para Android.",
      "Sesión activa con series de ejemplo en la demostración para Android.",
      "Panel de rendimiento con datos ficticios en la demostración para Android.",
      "Historial semanal con sesiones ficticias en la demostración para Android.",
      "Opciones de exportación e importación de respaldos locales en la demostración para Android."
    ]
  },
};

export const personalProjectsContent: Record<Language, ProjectData[]> = {
  en: buildProjects(personalProjects, englishTranslations, "personal"),
  es: buildProjects(personalProjects, spanishTranslations, "personal"),
};
