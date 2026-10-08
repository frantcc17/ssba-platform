"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { getUserByEmail } from "@/lib/users";
import { recurringEvents, ssbaEvents } from "@/lib/events";

async function requireUser() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return null;
  return getUserByEmail(email);
}

/** Apunta o desapunta al usuario del interés/asistencia a un evento (delegación o propio). */
export async function toggleEventInterest(eventSlug: string) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  const valid = [...recurringEvents, ...ssbaEvents].some((e) => e.slug === eventSlug);
  if (!valid) {
    return { error: "Evento no válido." as const };
  }

  const existing = await prisma.eventRSVP.findUnique({
    where: { eventSlug_userId: { eventSlug, userId: user.id } },
  });

  if (existing) {
    await prisma.eventRSVP.delete({ where: { id: existing.id } });
  } else {
    await prisma.eventRSVP.create({ data: { eventSlug, userId: user.id } });
  }

  revalidatePath("/dashboard/events");
  revalidatePath("/dashboard", "layout"); // refresca el checklist de primeros pasos
  return { ok: true as const, interested: !existing };
}
