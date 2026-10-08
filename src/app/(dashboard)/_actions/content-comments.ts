"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { getUserByEmail } from "@/lib/users";
import type { ContentKind } from "@/lib/content-comments";

async function requireUser() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return null;
  return getUserByEmail(email);
}

function pathFor(kind: ContentKind, slug: string) {
  return kind === "module" ? `/dashboard/fundamentals/${slug}` : `/dashboard/courses/${slug}`;
}

export async function postComment(kind: ContentKind, slug: string, body: string) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  const text = body.trim().slice(0, 1000);
  if (!text) return { error: "Escribe algo antes de enviar." as const };

  await prisma.contentComment.create({
    data: { kind, slug, userId: user.id, body: text },
  });

  revalidatePath(pathFor(kind, slug));
  return { ok: true as const };
}

export async function deleteComment(id: string, kind: ContentKind, slug: string) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  await prisma.contentComment.deleteMany({ where: { id, userId: user.id } });

  revalidatePath(pathFor(kind, slug));
  return { ok: true as const };
}
