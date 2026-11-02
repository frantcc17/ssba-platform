import { prisma } from "./db";
import { chapters } from "./home-content";
import {
  getUniversityBySlug,
  normalize,
  universitiesByProvince,
  type University,
} from "./universities";

export type ChapterStatus = "activo" | "en-formacion" | "con-miembros" | "sin-presencia";

export const statusLabel: Record<ChapterStatus, string> = {
  activo: "Chapter activo",
  "en-formacion": "Chapter en formación",
  "con-miembros": "Con estudiantes SSBA",
  "sin-presencia": "Sin presencia todavía",
};

/**
 * Universidad + su chapter oficial (si lo tiene) a partir del slug de la URL.
 * `present`: siglas con estudiantes SSBA (de `getPresence`); sin él, solo
 * cuentan las marcadas a mano en universities.ts.
 */
export function getChapter(slug: string, present?: Set<string>) {
  const uni = getUniversityBySlug(slug);
  if (!uni) return null;

  const chapter = chapters.find((c) => c.short === uni.short);
  const status: ChapterStatus = chapter
    ? chapter.active
      ? "activo"
      : "en-formacion"
    : (present?.has(uni.short) ?? uni.members)
      ? "con-miembros"
      : "sin-presencia";

  // Textos con los que puede aparecer esta universidad en los datos de usuarios
  // y charlas (campo libre): siglas, nombre completo o nombre del chapter.
  const aliases = new Set(
    [uni.short, uni.name, chapter?.university].filter(Boolean).map((s) => normalize(s!)),
  );

  return { uni, chapter, status, aliases };
}

export type Chapter = NonNullable<ReturnType<typeof getChapter>>;

/** Otras universidades de la misma provincia, con presencia SSBA primero. */
export function nearbyUniversities(uni: University, present?: Set<string>): University[] {
  const has = (x: University) => present?.has(x.short) ?? x.members;
  return universitiesByProvince(uni.province)
    .filter((x) => x.short !== uni.short)
    .map((x) => ({ ...x, members: has(x) }))
    .sort((a, b) => Number(b.members) - Number(a.members));
}

/**
 * Actividad real del chapter. La universidad del usuario es texto libre, así
 * que se compara normalizada contra los alias; para el tamaño actual de la
 * asociación basta con filtrar en memoria.
 */
export async function getChapterStats({ aliases }: Chapter) {
  const matches = (text: string | null) => !!text && aliases.has(normalize(text));

  const [users, talks] = await Promise.all([
    prisma.user.findMany({
      // Solo cuentas con email confirmado: evita inflar las cifras con cuentas falsas.
      where: { university: { not: null }, emailVerified: { not: null } },
      select: {
        id: true,
        university: true,
        isAlumni: true,
        _count: { select: { progress: true, groups: true } },
      },
    }),
    prisma.talkProposal.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        university: true,
        title: true,
        subjects: true,
        status: true,
        scheduledAt: true,
        link: true,
        minAttendees: true,
        _count: { select: { interests: true } },
      },
    }),
  ]);

  const members = users.filter((u) => matches(u.university));

  return {
    members: members.filter((u) => !u.isAlumni).length,
    alumni: members.filter((u) => u.isAlumni).length,
    completed: members.reduce((sum, u) => sum + u._count.progress, 0),
    inGroups: members.filter((u) => u._count.groups > 0).length,
    talks: talks
      .filter((t) => matches(t.university))
      .map((t) => ({
        id: t.id,
        title: t.title,
        subjects: t.subjects,
        status: t.status as "proposed" | "accepted",
        scheduledAt: t.scheduledAt,
        link: t.link,
        minAttendees: t.minAttendees,
        interested: t._count.interests,
      })),
  };
}
