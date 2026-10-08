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

/** Itinerarios cuyas etapas están todas marcadas. */
export function completedTrackSlugs(
  stageSlugs: Set<string> | string[],
): string[] {
  const set = asSet(stageSlugs);
  return tracks
    .filter((t) => t.stages.every((_, i) => set.has(stageKey(t.slug, i))))
    .map((t) => t.slug);
}

export function computePoints(
  moduleSlugs: Set<string> | string[],
  stageSlugs: Set<string> | string[],
): number {
  const mods = asSet(moduleSlugs);
  const modulePoints = modules
    .filter((m) => mods.has(m.slug))
    .reduce((s, m) => s + m.points, 0);
  return modulePoints + completedTrackSlugs(stageSlugs).length * TRACK_POINTS;
}

export function levelFor(points: number): Passport["level"] {
  let name: Passport["level"] = "Member";
  for (const l of levels) if (points >= l.min) name = l.name;
  return name;
}

export function isFundamentalsComplete(
  moduleSlugs: Set<string> | string[],
): boolean {
  const mods = asSet(moduleSlugs);
  return modules.every((m) => mods.has(m.slug));
}

export function badgesFor(
  moduleSlugs: Set<string> | string[],
  stageSlugs: Set<string> | string[],
  today = new Date().toISOString().slice(0, 10),
): Passport["badges"] {
  const badges: Passport["badges"] = [];
  if (isFundamentalsComplete(moduleSlugs)) {
    badges.push({
      id: "cert-fundamentals",
      label: "Blockchain Fundamentals",
      onChain: false,
      earnedAt: today,
    });
  }
  const doneTracks = new Set(completedTrackSlugs(stageSlugs));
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
