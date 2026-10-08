import "server-only";
import { prisma } from "./db";

export type ContentKind = "module" | "track";

export async function getComments(kind: ContentKind, slug: string) {
  const rows = await prisma.contentComment.findMany({
    where: { kind, slug },
    orderBy: { createdAt: "asc" },
    include: { user: { select: { id: true, name: true, nickname: true, avatarUrl: true } } },
  });
  return rows.map((r) => ({
    id: r.id,
    body: r.body,
    createdAt: r.createdAt,
    author: r.user,
  }));
}

export type ContentComment = Awaited<ReturnType<typeof getComments>>[number];
