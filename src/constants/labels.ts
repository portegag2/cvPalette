import type { CVLang } from "@/data/cvDataRegistry";

// Títulos fijos de las secciones del CV (los que no vienen de los datos del usuario)
export const CV_LABELS = {
  es: {
    experience: "Experiencia Laboral",
    education: "Formación",
    teaching: "Experiencia Docente",
    skills: "Habilidades Técnicas",
    technologies: "Tecnologías",
    languages: "Idiomas",
    contact: "Contacto",
    profile: "Perfil Profesional",
    summary: "Resumen Profesional",
    coverLetter: "Carta Presentación",
    programmingLanguages: "Lenguajes de Programación",
    programming: "Programación",
    tools: "Herramientas",
    birthDate: "Fecha de nacimiento",
    restoreExperiences: "Restaurar experiencias",
    movePageBreakUp: "Mover arriba",
    movePageBreakDown: "Mover abajo",
    hideSection: "Ocultar sección",
    showSection: "Mostrar sección",
  },
  en: {
    experience: "Work Experience",
    education: "Education",
    teaching: "Teaching Experience",
    skills: "Technical Skills",
    technologies: "Technologies",
    languages: "Languages",
    contact: "Contact",
    profile: "Professional Profile",
    summary: "Professional Summary",
    coverLetter: "Cover Letter",
    programmingLanguages: "Programming Languages",
    programming: "Programming",
    tools: "Tools",
    birthDate: "Date of birth",
    restoreExperiences: "Restore experiences",
    movePageBreakUp: "Move up",
    movePageBreakDown: "Move down",
    hideSection: "Hide section",
    showSection: "Show section",
  },
};

export type CVLabels = Record<keyof (typeof CV_LABELS)["es"], string>;

export function getLabels(lang: CVLang = "es"): CVLabels {
  return CV_LABELS[lang] ?? CV_LABELS.es;
}
