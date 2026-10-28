/**
 * Lógica pura del progreso del alumno (sin base de datos), para poder testearla.
 *
 * Granularidad:
 *  - Fundamentals: un "tema" = un módulo   → LessonProgress kind="module", slug=<moduleSlug>
 *  - Itinerarios:  un "tema" = una etapa   → LessonProgress kind="stage",  slug=`${trackSlug}#${i}`
 * Un itinerario se considera completado cuando todas sus etapas están marcadas.
 */
import { modules, tracks } from "./academy";
import { levels } from "./passport";
import type { Passport } from "@/types";

export const TRACK_POINTS = 40;

const asSet = (v: Set<string> | string[]) => (v instanceof Set ? v : new Set(v));

export const stageKey = (trackSlug: string, i: number) => `${trackSlug}#${i}`;

/**
 * Ampliación del temario (octubre de 2026): Fundamentals pasó de 8 a 12 módulos
 * y los itinerarios de 4 a 6 etapas. Quien completó el temario anterior antes
 * de esa fecha conserva su certificado y sus puntos.
 */
export const CURRICULUM_V2_DATE = new Date("2026-10-29T00:00:00Z");

/** Los 8 módulos de Fundamentals antes de la ampliación. */
export const LEGACY_FUNDAMENTALS = [
  "money-bitcoin",
  "blockchain",
  "ethereum",
  "smart-contracts",
  "defi",
  "tokenization",
  "regulation",
  "building",
];

/** Itinerarios que existían antes de la ampliación y cuántas etapas tenían. */
export const LEGACY_TRACK_STAGES: Record<string, number> = {
  developer: 4,
  defi: 4,
  "token-engineering": 4,
  business: 4,
  legal: 4,
};

/** Certificados conservados del temario anterior. */
export type Legacy = { fundamentals: boolean; tracks: string[] };

export const NO_LEGACY: Legacy = { fundamentals: false, tracks: [] };

/**
 * Qué completó el alumno con el temario anterior: todos los temas de entonces,
 * marcados antes de la fecha de ampliación.
 */
export function legacyCompletions(
  rows: { kind: string; slug: string; completedAt: Date }[],
  cutoff = CURRICULUM_V2_DATE,
): Legacy {
  const before = new Set(rows.filter((r) => r.completedAt < cutoff).map((r) => `${r.kind}:${r.slug}`));
  return {
    fundamentals: LEGACY_FUNDAMENTALS.every((m) => before.has(`module:${m}`)),
    tracks: Object.entries(LEGACY_TRACK_STAGES)
      .filter(([t, n]) => Array.from({ length: n }, (_, i) => `stage:${stageKey(t, i)}`).every((k) => before.has(k)))
      .map(([t]) => t),
  };
}

/** Itinerarios cuyas etapas están todas marcadas. */
export function completedTrackSlugs(
  stageSlugs: Set<string> | string[],
  legacy: Legacy = NO_LEGACY,
): string[] {
  const set = asSet(stageSlugs);
  return tracks
    .filter((t) => legacy.tracks.includes(t.slug) || t.stages.every((_, i) => set.has(stageKey(t.slug, i))))
    .map((t) => t.slug);
}

export function computePoints(
  moduleSlugs: Set<string> | string[],
  stageSlugs: Set<string> | string[],
  legacy: Legacy = NO_LEGACY,
): number {
  const mods = asSet(moduleSlugs);
  const modulePoints = modules
    .filter((m) => mods.has(m.slug))
    .reduce((s, m) => s + m.points, 0);
  return modulePoints + completedTrackSlugs(stageSlugs, legacy).length * TRACK_POINTS;
}

export function levelFor(points: number): Passport["level"] {
  let name: Passport["level"] = "Member";
  for (const l of levels) if (points >= l.min) name = l.name;
  return name;
}

export function isFundamentalsComplete(
  moduleSlugs: Set<string> | string[],
  legacy: Legacy = NO_LEGACY,
): boolean {
  const mods = asSet(moduleSlugs);
  return legacy.fundamentals || modules.every((m) => mods.has(m.slug));
}

export function badgesFor(
  moduleSlugs: Set<string> | string[],
  stageSlugs: Set<string> | string[],
  today = new Date().toISOString().slice(0, 10),
  legacy: Legacy = NO_LEGACY,
): Passport["badges"] {
  const badges: Passport["badges"] = [];
  if (isFundamentalsComplete(moduleSlugs, legacy)) {
    badges.push({
      id: "cert-fundamentals",
      label: "Blockchain Fundamentals",
      onChain: false,
      earnedAt: today,
    });
  }
  const doneTracks = new Set(completedTrackSlugs(stageSlugs, legacy));
  for (const t of tracks) {
    if (doneTracks.has(t.slug)) {
      badges.push({
        id: `track-${t.slug}`,
        label: `Itinerario ${t.title}`,
        onChain: false,
      });
    }
  }
  return badges;
}
