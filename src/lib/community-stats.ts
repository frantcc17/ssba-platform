import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "./db";
import { rankChapters, type RankingRow } from "./chapter-ranking";

/** Actividad de un miembro (temas completados y autoevaluaciones) de los últimos ~6 meses. */
export async function getActivityDates(userId: string): Promise<Date[]> {
  const since = new Date(Date.now() - 190 * 86_400_000);
  const [progress, attempts] = await Promise.all([
    prisma.lessonProgress.findMany({
      where: { userId, completedAt: { gte: since } },
      select: { completedAt: true },
    }),
    prisma.quizAttempt.findMany({
      where: { userId, createdAt: { gte: since } },
      select: { createdAt: true },
    }),
  ]);
  return [...progress.map((p) => p.completedAt), ...attempts.map((a) => a.createdAt)];
}

const cachedRanking = unstable_cache(
  async (): Promise<RankingRow[]> => {
    const users = await prisma.user.findMany({
      where: { emailVerified: { not: null }, university: { not: null } },
      select: { university: true, progress: { select: { kind: true, slug: true, completedAt: true } } },
    });
    return rankChapters(users);
  },
  ["chapter-ranking"],
  { revalidate: 3600 },
);

/** Clasificación de chapters (cacheada 1 h). Vacía si la base de datos no responde en 5 s. */
export async function getChapterRanking(): Promise<RankingRow[]> {
  try {
    return await Promise.race([
      cachedRanking(),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), 5000)),
    ]);
  } catch (err) {
    console.error("No se pudo calcular la clasificación de chapters:", err);
    return [];
  }
}
