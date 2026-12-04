import { pedroData as sampleData } from "./sampleData";
import { pedroData as ortegaEs } from "./dataPedroOrtega";

export type CVLang = "es" | "en";
export type CVData = typeof sampleData & {
  // Claves de las secciones que el usuario ha ocultado (ver section-toggle.tsx)
  secciones_ocultas?: string[];
};

type UserLike = { email?: string; nickname?: string } | null | undefined;

// Detecta automáticamente los archivos data*_en.ts (ej. dataPedroOrtega_en.ts).
// Si se añade uno nuevo, aparece solo; no hay que mantener una lista a mano.
const englishModules = import.meta.glob<{ pedroData: CVData }>("./data*_en.ts", {
  eager: true,
});

interface UserDataEntry {
  // Nombre del archivo sin extensión (el inglés es `${file}_en.ts`)
  file: string;
  es: CVData;
  matches: (user: UserLike) => boolean;
}

// Usuarios con datos propios. El resto usa sampleData.
const USER_ENTRIES: UserDataEntry[] = [
  {
    file: "dataPedroOrtega",
    es: ortegaEs as CVData,
    matches: (user) =>
      user?.email === "portegag2@gmail.com" || user?.nickname === "portegag2",
  },
];

function findEntry(user: UserLike): UserDataEntry | undefined {
  return user ? USER_ENTRIES.find((entry) => entry.matches(user)) : undefined;
}

function getEnglishData(entry: UserDataEntry | undefined): CVData | undefined {
  if (!entry) return undefined;
  return englishModules[`./${entry.file}_en.ts`]?.pedroData;
}

/** true solo si existe el archivo `_en` del usuario. */
export function hasEnglish(user: UserLike): boolean {
  return !!getEnglishData(findEntry(user));
}

/** Datos de archivo para el usuario e idioma indicados (copia, para poder editarla sin tocar el original). */
export function getInitialData(user: UserLike, lang: CVLang): CVData {
  const entry = findEntry(user);
  const source =
    lang === "en" ? getEnglishData(entry) ?? entry?.es ?? sampleData : entry?.es ?? sampleData;
  return structuredClone(source) as CVData;
}

/** Id del documento de Firestore: el castellano conserva el id original; el resto lleva sufijo. */
export function getDocId(userSub: string, lang: CVLang): string {
  return lang === "es" ? `cvPalette-${userSub}` : `cvPalette-${userSub}-${lang}`;
}
