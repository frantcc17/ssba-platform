import "server-only";
import { prisma } from "./db";
import { getUserByEmail } from "./users";
import { modules, tracks } from "./academy";
import {
  computePoints,
  levelFor,
  isFundamentalsComplete,
  badgesFor,
  completedTrackSlugs,
  legacyCompletions,
  stageKey,
} from "./progress-calc";
import type { Passport } from "@/types";

export type Progress = {
  /** Módulos de Fundamentals completados. */
  moduleSlugs: Set<string>;
  /** Etapas de itinerario completadas (`${trackSlug}#${i}`). */
  stageSlugs: Set<string>;
  /** Itinerarios con TODAS sus etapas completadas. */
  trackSlugs: Set<string>;
  moduleCount: number;
  trackCount: number;
  points: number;
  passport: Passport;
  /** Fundamentals completado (o el temario anterior, antes de la ampliación). */
  fundamentalsComplete: boolean;
};

const EMPTY: Progress = {
  moduleSlugs: new Set(),
  stageSlugs: new Set(),
  trackSlugs: new Set(),
  moduleCount: 0,
  trackCount: 0,
  points: 0,
  passport: { userId: "anon", level: "Member", points: 0, badges: [] },
  fundamentalsComplete: false,
};

/** Lee el progreso de un usuario a partir de su email. */
export async function getProgress(email?: string | null): Promise<Progress> {
  if (!email) return EMPTY;

  const user = await getUserByEmail(email);
  if (!user) return EMPTY;

  const rows = await prisma.lessonProgress.findMany({
    where: { userId: user.id },
    select: { kind: true, slug: true, completedAt: true },
  });

  const moduleSlugs = new Set(
    rows.filter((r) => r.kind === "module").map((r) => r.slug),
  );
  const stageSlugs = new Set(
    rows.filter((r) => r.kind === "stage").map((r) => r.slug),
  );
  const legacy = legacyCompletions(rows);
  const trackSlugs = new Set(completedTrackSlugs(stageSlugs, legacy));

  const points = computePoints(moduleSlugs, stageSlugs, legacy);
  const fundamentalsComplete = isFundamentalsComplete(moduleSlugs, legacy);

  return {
    moduleSlugs,
    stageSlugs,
    trackSlugs,
    moduleCount: moduleSlugs.size,
    trackCount: trackSlugs.size,
    points,
    fundamentalsComplete,
    passport: {
      userId: user.id,
      level: levelFor(points),
      points,
      badges: badgesFor(moduleSlugs, stageSlugs, undefined, legacy),
    },
  };
}

/**
 * Marca o desmarca un tema como completado.
 *  - kind "module": slug = <moduleSlug>
 *  - kind "stage":  slug = `${trackSlug}#${i}`
 */
export async function setCompletion(
  email: string,
  kind: "module" | "stage",
  slug: string,
  done: boolean,
) {
  const user = await getUserByEmail(email);
  if (!user) return { error: "Usuario no encontrado" as const };

  if (!isValidTarget(kind, slug)) {
    return { error: "Contenido no válido" as const };
  }

  if (done) {
    await prisma.lessonProgress.upsert({
      where: { userId_kind_slug: { userId: user.id, kind, slug } },
      create: { userId: user.id, kind, slug },
      update: {},
    });
  } else {
    await prisma.lessonProgress.deleteMany({
      where: { userId: user.id, kind, slug },
    });
  }
  return { ok: true as const };
}

function isValidTarget(kind: "module" | "stage", slug: string) {
  if (kind === "module") return modules.some((m) => m.slug === slug);
  // stage: `${trackSlug}#${i}`
  const [trackSlug, idxRaw] = slug.split("#");
  const t = tracks.find((x) => x.slug === trackSlug);
  const i = Number(idxRaw);
  return !!t && Number.isInteger(i) && i >= 0 && i < t.stages.length;
}

export { stageKey };
