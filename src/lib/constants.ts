import { universitiesWithMembers } from "./universities";
import { partners } from "./partners";

/**
 * Métricas de la sección "¿Qué ha conseguido SSBA?" de la Home.
 * "universidades" se calcula a partir de `universitiesWithMembers` (chapters
 * en universities.ts), así que se actualiza solo al marcar `members: true`.
 * "partners" se calcula a partir de la lista de partners.ts.
 */
export const achievements = [
  { value: `${universitiesWithMembers}+`, label: "universidades" },
  { value: "100+", label: "estudiantes" },
  { value: "10+", label: "eventos" },
  { value: `${partners.length}`, label: "partners" },
] as const;
