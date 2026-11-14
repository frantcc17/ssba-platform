import { prisma } from "./db";

/** Tamaño máximo de un grupo de trabajo, en Labs & Proyectos y en Research. */
export const MAX_GROUP_SIZE = 5;

export type GroupKind = "project" | "research";

export async function getGroups(kind: GroupKind) {
  const groups = await prisma.workGroup.findMany({
    where: { kind },
    orderBy: { createdAt: "desc" },
    // Nunca seleccionar `email`: estos datos se envían al navegador de
    // cualquier miembro (props de un Client Component).
    include: {
      creator: { select: { id: true, name: true } },
      members: {
        include: { user: { select: { id: true, name: true } } },
      },
    },
  });

  return groups.map((g) => ({
    id: g.id,
    title: g.title,
    description: g.description,
    category: g.category,
    capacity: g.capacity,
    createdAt: g.createdAt,
    creator: g.creator,
    members: g.members.map((m) => m.user),
  }));
}

export type Group = Awaited<ReturnType<typeof getGroups>>[number];

/**
 * Grupos para las páginas públicas (Labs, divisiones de Research): como las
 * charlas de los chapters, sin nombres ni datos de personas, solo el
 * proyecto y cuántas plazas quedan.
 */
export async function getPublicGroups(kind: GroupKind, category?: string) {
  const groups = await prisma.workGroup.findMany({
    where: { kind, ...(category && { category }) },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      description: true,
      category: true,
      capacity: true,
      _count: { select: { members: true } },
    },
  });
  return groups.map(({ _count, ...g }) => ({ ...g, memberCount: _count.members }));
}

export type PublicGroup = Awaited<ReturnType<typeof getPublicGroups>>[number];
