"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { getUserByEmail } from "@/lib/users";
import { MIN_ATTENDEES } from "@/lib/chapter-talks";
import { parseDay, parseLink } from "@/lib/talk-phase";

type TalkInput = {
  university: string;
  title: string;
  speakers: string;
  subjects: string;
  description: string;
  /** "YYYY-MM-DD" o vacío. */
  day?: string;
  /** Inscripción, retransmisión o grabación; vacío si aún no hay. */
  link?: string;
};

/** Valida y recorta los campos de una charla. */
function cleanTalk(data: TalkInput) {
  const university = data.university.trim().slice(0, 120);
  const title = data.title.trim().slice(0, 100);
  const speakers = data.speakers.trim().slice(0, 200);
  const subjects = data.subjects.trim().slice(0, 150);
  const description = data.description.trim().slice(0, 400);
  if (!university || !title || !speakers || !subjects || !description) {
    return { error: "Rellena universidad, tema, ponentes, materias y descripción." as const };
  }
  const scheduledAt = parseDay(data.day ?? "");
  if (scheduledAt === undefined) return { error: "La fecha no es válida." as const };
  const link = parseLink(data.link ?? "");
  if (link === undefined) return { error: "El enlace debe empezar por https://." as const };
  return { data: { university, title, speakers, subjects, description, scheduledAt, link } };
}

async function requireUser() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return null;
  return getUserByEmail(email);
}

export async function proposeTalk(input: TalkInput) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  const clean = cleanTalk(input);
  if ("error" in clean) return clean;

  await prisma.talkProposal.create({
    data: {
      ...clean.data,
      minAttendees: MIN_ATTENDEES,
      creatorId: user.id,
      interests: { create: [{ userId: user.id }] }, // quien propone ya cuenta como apuntado
    },
  });

  revalidateTalks();
  return { ok: true as const };
}

/** Solo quien propuso la charla puede editarla (también su día y su enlace). */
export async function updateTalk(talkId: string, input: TalkInput) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  const talk = await prisma.talkProposal.findUnique({ where: { id: talkId }, select: { creatorId: true } });
  if (!talk) return { error: "Esta charla ya no existe." as const };
  if (talk.creatorId !== user.id) return { error: "Solo quien propuso la charla puede editarla." as const };

  const clean = cleanTalk(input);
  if ("error" in clean) return clean;

  await prisma.talkProposal.update({ where: { id: talkId }, data: clean.data });
  revalidateTalks();
  return { ok: true as const };
}

/** Las charlas se ven en el panel y, sin apuntados, en las páginas públicas de chapters. */
function revalidateTalks() {
  revalidatePath("/dashboard/chapters");
  revalidatePath("/chapters");
  revalidatePath("/chapters/[slug]", "page");
}

export async function joinTalk(talkId: string) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  const talk = await prisma.talkProposal.findUnique({
    where: { id: talkId },
    include: { interests: true },
  });
  if (!talk) return { error: "Esta charla ya no existe." as const };
  if (talk.interests.some((i) => i.userId === user.id)) {
    return { error: "Ya estás apuntado a esta charla." as const };
  }

  await prisma.talkInterest.create({ data: { talkId, userId: user.id } });

  const count = talk.interests.length + 1;
  if (count >= talk.minAttendees && talk.status !== "accepted") {
    await prisma.talkProposal.update({
      where: { id: talkId },
      data: { status: "accepted" },
    });
  }

  revalidateTalks();
  return { ok: true as const };
}

export async function leaveTalk(talkId: string) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  await prisma.talkInterest.deleteMany({ where: { talkId, userId: user.id } });

  const remaining = await prisma.talkInterest.count({ where: { talkId } });
  if (remaining === 0) {
    await prisma.talkProposal.delete({ where: { id: talkId } }).catch(() => {});
  }

  revalidateTalks();
  return { ok: true as const };
}
