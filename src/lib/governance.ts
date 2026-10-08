/** Datos de gobernanza de SSBA. */

/**
 * Equipo fundador. Nombres pendientes de confirmar/anunciar; la estructura
 * ya está fijada: quien fundó la asociación más 4 puestos del equipo inicial.
 */
export const foundingTeam = [
  { role: "Fundador·a", scope: "Nacional" },
  { role: "Equipo fundador", scope: "Nacional" },
  { role: "Equipo fundador", scope: "Nacional" },
  { role: "Equipo fundador", scope: "Nacional" },
  { role: "Equipo fundador", scope: "Nacional" },
] as const;

/**
 * Junta 2026/2027. Nombres pendientes de confirmar/anunciar; la estructura
 * de roles ya está fijada: presidencia, 2 vicepresidencias y una lead en Madrid.
 */
export const board20262027 = [
  { role: "Presidente·a", scope: "Nacional" },
  { role: "Vicepresidente·a", scope: "Nacional" },
  { role: "Vicepresidente·a", scope: "Nacional" },
  { role: "Lead", scope: "Madrid" },
] as const;
