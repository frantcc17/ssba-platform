"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { getUserByEmail } from "@/lib/users";
import { MAX_GROUP_SIZE, type GroupKind } from "@/lib/groups";
import { labEcosystems } from "@/lib/labs";
import { divisions } from "@/lib/research";

async function requireUser() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return null;
  return getUserByEmail(email);
}

/** Categorías válidas: ecosistema de Labs (proyectos) o división (Research). */
const validCategories: Record<GroupKind, string[]> = {
  project: labEcosystems.map((e) => e.slug),
  research: divisions.map((d) => d.slug),
};

/** Panel del miembro + la página pública donde se ve el grupo. */
function revalidateGroups(kind: GroupKind, category?: string) {
  if (kind === "project") {
    revalidatePath("/dashboard/projects");
    revalidatePath("/build/labs");
  } else {
    revalidatePath("/dashboard/research");
    if (category) revalidatePath(`/research/divisions/${category}`);
  }
}

export async function createGroup(
  kind: GroupKind,
  data: { title: string; description: string; category: string },
) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  const title = data.title.trim().slice(0, 80);
  const description = data.description.trim().slice(0, 400);
  const category = data.category.trim();
  if (!title || !description || !category) {
    return { error: "Rellena título, categoría y descripción." as const };
  }
  if (!validCategories[kind]?.includes(category)) {
    return { error: "Elige una categoría de la lista." as const };
  }

  await prisma.workGroup.create({
    data: {
      kind,
      title,
      description,
      category,
      capacity: MAX_GROUP_SIZE,
      creatorId: user.id,
      members: { create: [{ userId: user.id }] }, // el proponente entra directamente
    },
  });

  revalidateGroups(kind, category);
  return { ok: true as const };
}

export async function joinGroup(kind: GroupKind, groupId: string) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  const group = await prisma.workGroup.findUnique({
    where: { id: groupId },
    include: { members: true },
  });
  if (!group) return { error: "El grupo ya no existe." as const };
  if (group.members.some((m) => m.userId === user.id)) {
    return { error: "Ya eres miembro de este grupo." as const };
  }
  if (group.members.length >= group.capacity) {
    return { error: "Este grupo ya está completo (5/5)." as const };
  }

  await prisma.workGroupMember.create({
    data: { groupId, userId: user.id },
  });

  revalidateGroups(kind, group.category);
  return { ok: true as const };
}

export async function leaveGroup(kind: GroupKind, groupId: string) {
  const user = await requireUser();
  if (!user) return { error: "No has iniciado sesión." as const };

  const group = await prisma.workGroup.findUnique({
    where: { id: groupId },
    select: { category: true },
  });
  await prisma.workGroupMember.deleteMany({ where: { groupId, userId: user.id } });

  // Si el grupo se queda sin nadie, se elimina.
  const remaining = await prisma.workGroupMember.count({ where: { groupId } });
  if (remaining === 0) {
    await prisma.workGroup.delete({ where: { id: groupId } }).catch(() => {});
  }

  revalidateGroups(kind, group?.category);
  return { ok: true as const };
}
