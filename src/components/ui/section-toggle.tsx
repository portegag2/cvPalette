import { Eye, EyeOff } from "lucide-react";
import { getLabels } from "@/constants/labels";
import type { CVLang } from "@/data/cvDataRegistry";

export type SectionKey =
  | "profile"
  | "teaching"
  | "experience"
  | "education"
  | "skills"
  | "languages"
  | "coverLetter";

/** true si el usuario ha ocultado esa sección (lista `secciones_ocultas` dentro de los datos del CV). */
export function isSectionHidden(data: any, key: SectionKey): boolean {
  return Array.isArray(data?.secciones_ocultas) && data.secciones_ocultas.includes(key);
}

/**
 * Clase CSS para una sección según si está oculta:
 * - Visible: sin clase.
 * - Oculta y en modo edición: atenuada, para poder volver a mostrarla.
 * - Oculta y sin edición (vista normal y PDF): `hidden`, no ocupa sitio.
 */
export function sectionClass(data: any, key: SectionKey, editable?: boolean): string {
  if (!isSectionHidden(data, key)) return "";
  return editable ? "opacity-40" : "hidden";
}

interface SectionToggleProps {
  sectionKey: SectionKey;
  data: any;
  editable?: boolean;
  onToggle?: (key: SectionKey) => void;
  lang?: CVLang;
  className?: string;
}

/** Ojo para ocultar/mostrar una sección entera. Solo aparece en modo edición y nunca al imprimir. */
export const SectionToggle = ({ sectionKey, data, editable, onToggle, lang = "es", className = "" }: SectionToggleProps) => {
  if (!editable || !onToggle) return null;
  const t = getLabels(lang);
  const hidden = isSectionHidden(data, sectionKey);
  const label = hidden ? t.showSection : t.hideSection;
  return (
    <button
      type="button"
      onClick={() => onToggle(sectionKey)}
      title={label}
      aria-label={label}
      className={`inline-flex align-middle ml-2 normal-case text-red-500 hover:text-red-700 transition-colors print:hidden ${className}`}
    >
      {hidden ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
    </button>
  );
};
