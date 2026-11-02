import { computePoints, legacyCompletions } from "./progress-calc";
import { findUniversity, universitySlug } from "./universities";

/**
 * Clasificación de chapters: puntos de Passport sumados por universidad.
 * Solo aparecen universidades con al menos MIN_MEMBERS miembros, para que la
 * suma no deje ver el progreso de una persona concreta.
 */
export const MIN_MEMBERS = 2;

export type RankingRow = {
  short: string;
  name: string;
  slug: string;
  members: number;
  points: number;
};

export type RankingUser = {
  university: string | null;
  progress: { kind: string; slug: string; completedAt: Date }[];
};

export function rankChapters(users: RankingUser[], min = MIN_MEMBERS): RankingRow[] {
  const byUni = new Map<string, RankingRow>();
  for (const u of users) {
    const uni = findUniversity(u.university);
    if (!uni) continue;
    const modules = u.progress.filter((p) => p.kind === "module").map((p) => p.slug);
    const stages = u.progress.filter((p) => p.kind === "stage").map((p) => p.slug);
    const points = computePoints(modules, stages, legacyCompletions(u.progress));
    const row = byUni.get(uni.short) ?? { short: uni.short, name: uni.name, slug: universitySlug(uni), members: 0, points: 0 };
    row.members += 1;
    row.points += points;
    byUni.set(uni.short, row);
  }
  return [...byUni.values()]
    .filter((r) => r.members >= min)
    .sort((a, b) => b.points - a.points || b.members - a.members || a.short.localeCompare(b.short));
}
