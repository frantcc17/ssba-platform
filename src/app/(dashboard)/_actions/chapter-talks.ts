"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { getUserByEmail } from "@/lib/users";
import { MIN_ATTENDEES } from "@/lib/chapter-talks";

async function requireUser() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return null;
  return getUserByEmail(email);
}

export async function proposeTalk(data: {
  university: string;
  title: string;
  speakers: string;
  subjects: string;
  description: string;
}) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  const university = data.university.trim().slice(0, 120);
  const title = data.title.trim().slice(0, 100);
  const speakers = data.speakers.trim().slice(0, 200);
  const subjects = data.subjects.trim().slice(0, 150);
  const description = data.description.trim().slice(0, 400);
  if (!university || !title || !speakers || !subjects || !description) {
    return { error: "Rellena universidad, tema, ponentes, materias y descripción." as const };
  }

  await prisma.talkProposal.create({
    data: {
      university,
      title,
      speakers,
      subjects,
      description,
      minAttendees: MIN_ATTENDEES,
      creatorId: user.id,
      interests: { create: [{ userId: user.id }] }, // quien propone ya cuenta como apuntado
    },
  });

  revalidatePath("/dashboard/chapters");
  return { ok: true as const };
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

  revalidatePath("/dashboard/chapters");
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

  revalidatePath("/dashboard/chapters");
  return { ok: true as const };
}
