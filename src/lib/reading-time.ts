/** Palabras por minuto de lectura atenta de material técnico. */
export const WORDS_PER_MINUTE = 200;

/** Cuenta las palabras de todos los textos de un valor (cadenas, listas u objetos anidados). */
export function wordCount(value: unknown): number {
  if (typeof value === "string") return value.split(/\s+/).filter(Boolean).length;
  if (Array.isArray(value)) return value.reduce((n: number, v) => n + wordCount(v), 0);
  if (value && typeof value === "object") {
    return Object.values(value).reduce((n: number, v) => n + wordCount(v), 0);
  }
  return 0;
}

/** Minutos de lectura estimados (mínimo 1) de una lección o etapa con todos sus subtemas. */
export function readingMinutes(value: unknown): number {
  return Math.max(1, Math.round(wordCount(value) / WORDS_PER_MINUTE));
}

/** "8 min" o "1 h 15 min". */
export function formatMinutes(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}
