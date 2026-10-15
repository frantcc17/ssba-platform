import { partners } from "./partners";

/**
 * Métricas de la sección "¿Qué ha conseguido SSBA?" de la Home.
 * "universidades" llega de `getPresence` (miembros reales), así que sube sola
 * cuando se registra alguien de una universidad nueva.
 * "partners" se calcula a partir de la lista de partners.ts.
 */
export const buildAchievements = (universityCount: number) => [
  { value: `${universityCount}+`, label: "universidades" },
  { value: "100+", label: "estudiantes" },
  { value: "10+", label: "eventos" },
  { value: `${partners.length}`, label: "partners" },
];
