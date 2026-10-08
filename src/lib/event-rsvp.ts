import "server-only";
import { prisma } from "./db";

/** Nº de interesados por evento (para los contadores de `/dashboard/events`). */
export async function getEventInterestCounts(): Promise<Record<string, number>> {
  const rows = await prisma.eventRSVP.groupBy({
    by: ["eventSlug"],
    _count: { eventSlug: true },
  });
  return Object.fromEntries(rows.map((r) => [r.eventSlug, r._count.eventSlug]));
}

/** Slugs de evento a los que el usuario ya se ha apuntado. */
export async function getUserEventRSVPs(userId: string): Promise<Set<string>> {
  const rows = await prisma.eventRSVP.findMany({
    where: { userId },
    select: { eventSlug: true },
  });
  return new Set(rows.map((r) => r.eventSlug));
}
