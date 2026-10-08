import { prisma } from "./db";

/** Nº mínimo de apuntados para que una charla propuesta se confirme sola. */
export const MIN_ATTENDEES = 20;

export async function getTalks() {
  const talks = await prisma.talkProposal.findMany({
    orderBy: { createdAt: "desc" },
    // Nunca seleccionar `email`: estos datos se envían al navegador de
    // cualquier miembro (props de un Client Component).
    include: {
      creator: { select: { id: true, name: true, university: true } },
      interests: {
        include: { user: { select: { id: true, name: true } } },
      },
    },
  });

  return talks.map((t) => ({
    id: t.id,
    university: t.university,
    title: t.title,
    speakers: t.speakers,
    subjects: t.subjects,
    description: t.description,
    minAttendees: t.minAttendees,
    status: t.status as "proposed" | "accepted",
    createdAt: t.createdAt,
    creator: t.creator,
    interested: t.interests.map((i) => i.user),
  }));
}

export type Talk = Awaited<ReturnType<typeof getTalks>>[number];
