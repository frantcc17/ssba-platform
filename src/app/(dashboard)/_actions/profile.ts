"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { getUserByEmail } from "@/lib/users";
import { canonicalUniversity } from "@/lib/universities";
import { revalidatePresence } from "@/lib/presence";

const NICKNAME_RE = /^[a-zA-Z0-9_.-]{3,24}$/;
/** data:image/...;base64,... — límite generoso para un avatar ya comprimido en el cliente. */
const MAX_AVATAR_LENGTH = 400_000;
/** Solo se acepta la imagen que genera el propio cliente (recortada/comprimida ahí), nunca una URL externa. */
const AVATAR_RE = /^data:image\/(png|jpe?g|webp);base64,/i;

function cleanUrl(value: string, maxLength: number) {
  const v = value.trim().slice(0, maxLength);
  if (!v) return null;
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

export async function updateProfile(data: {
  nickname: string;
  avatarUrl: string | null;
  university: string;
  bio: string;
  career: string;
  gradYear: string;
  city: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  skills: string;
  isAlumni: boolean;
  alumniHelp: string;
  directoryVisible: boolean;
}) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return { error: "No has iniciado sesión." as const };

  const me = await getUserByEmail(email);
  if (!me) return { error: "No has iniciado sesión." as const };

  const nickname = data.nickname.trim();
  if (!NICKNAME_RE.test(nickname)) {
    return {
      error:
        "El nickname debe tener 3-24 caracteres: letras, números, punto, guion o guion bajo." as const,
    };
  }

  const taken = await prisma.user.findUnique({ where: { nickname } });
  if (taken && taken.id !== me.id) {
    return { error: "Ese nickname ya está en uso." as const };
  }

  if (data.avatarUrl) {
    if (data.avatarUrl.length > MAX_AVATAR_LENGTH) {
      return { error: "La imagen es demasiado grande." as const };
    }
    if (!AVATAR_RE.test(data.avatarUrl)) {
      return { error: "Formato de imagen no válido." as const };
    }
  }

  const gradYear = data.gradYear.trim() ? Number(data.gradYear) : null;
  if (gradYear !== null && (!Number.isInteger(gradYear) || gradYear < 1990 || gradYear > 2100)) {
    return { error: "Año de graduación no válido." as const };
  }

  await prisma.user.update({
    where: { id: me.id },
    data: {
      nickname,
      avatarUrl: data.avatarUrl ?? undefined,
      university: canonicalUniversity(data.university),
      bio: data.bio.trim().slice(0, 400) || null,
      career: data.career.trim().slice(0, 80) || null,
      gradYear,
      city: data.city.trim().slice(0, 60) || null,
      githubUrl: cleanUrl(data.githubUrl, 200),
      linkedinUrl: cleanUrl(data.linkedinUrl, 200),
      portfolioUrl: cleanUrl(data.portfolioUrl, 200),
      skills: data.skills.trim().slice(0, 200) || null,
      isAlumni: data.isAlumni,
      alumniHelp: data.isAlumni ? data.alumniHelp.trim().slice(0, 200) || null : null,
      directoryVisible: data.directoryVisible === true,
      // Fecha del consentimiento con el texto actual (miembros + Talento público).
      // Se conserva la original si ya lo había aceptado; se borra al desactivarlo.
      profilePublicAt: data.directoryVisible === true ? (me.profilePublicAt ?? new Date()) : null,
    },
  });

  revalidatePath("/dashboard/alumni");
  revalidatePath("/dashboard/members");
  revalidatePath("/talent/students");
  // Una universidad nueva enciende el mapa y sube los contadores al momento.
  if (canonicalUniversity(data.university) !== me.university) revalidatePresence();

  revalidatePath("/dashboard", "layout");
  return { ok: true as const };
}
