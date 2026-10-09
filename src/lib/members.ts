import "server-only";
import { prisma } from "./db";

/**
 * Perfiles públicos: los que se muestran en el directorio de Miembros y en
 * Talento → Estudiantes (página pública). Solo quien lo ha aceptado con el
 * texto actual (`profilePublicAt`) y tiene el email confirmado.
 *
 * Nunca seleccionar `email` ni otros datos de cuenta: esto llega al navegador.
 */
export async function getPublicProfiles() {
  return prisma.user.findMany({
    where: {
      directoryVisible: true,
      profilePublicAt: { not: null },
      emailVerified: { not: null },
    },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      nickname: true,
      avatarUrl: true,
      university: true,
      career: true,
      gradYear: true,
      city: true,
      skills: true,
      bio: true,
      isAlumni: true,
      alumniHelp: true,
      githubUrl: true,
      linkedinUrl: true,
      portfolioUrl: true,
    },
  });
}

export type MemberProfile = Awaited<ReturnType<typeof getPublicProfiles>>[number];

/** ¿El perfil de este usuario es visible ahora mismo? (y si no, por qué). */
export function profileVisibility(user: {
  directoryVisible: boolean;
  profilePublicAt: Date | null;
  emailVerified: Date | null;
}) {
  if (!user.directoryVisible || !user.profilePublicAt) {
    return { visible: false as const, reason: user.directoryVisible ? "consent-outdated" : "off" } as const;
  }
  if (!user.emailVerified) return { visible: false as const, reason: "unverified" } as const;
  return { visible: true as const, reason: null };
}
