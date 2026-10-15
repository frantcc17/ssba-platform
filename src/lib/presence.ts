import "server-only";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { revalidateTag, unstable_cache } from "next/cache";
import { prisma } from "./db";
import { findUniversity, normalize, universities } from "./universities";

/** Segundos que puede tardar como máximo en verse un miembro nuevo en el mapa. */
export const PRESENCE_REVALIDATE = 300;

const TAG = "presence";

export type Presence = {
  /** Siglas (`short`) de las universidades de la lista con estudiantes SSBA. */
  shorts: string[];
  /** Universidades fuera de la lista ("Otra universidad…") con algún miembro. */
  others: number;
};

/** Las que se marcaron a mano en universities.ts (`members: true`). */
const manual = universities.filter((u) => u.members).map((u) => u.short);

/**
 * Universidades con presencia SSBA: las marcadas a mano más las de cualquier
 * miembro con el email confirmado (sin confirmar no cuenta, para no inflar
 * el mapa con cuentas falsas). Se cachea y se recalcula cada pocos minutos, o
 * al momento cuando alguien cambia su universidad en el perfil.
 */
const cachedPresence = unstable_cache(
  async (): Promise<Presence> => {
    const rows = await prisma.user.findMany({
      where: { emailVerified: { not: null }, university: { not: null } },
      select: { university: true },
      distinct: ["university"],
    });
    const shorts = new Set(manual);
    const others = new Set<string>();
    for (const { university } of rows) {
      const uni = findUniversity(university);
      if (uni) shorts.add(uni.short);
      else if (normalize(university ?? "")) others.add(normalize(university!));
    }
    return { shorts: [...shorts], others: others.size };
  },
  ["presence"],
  { revalidate: PRESENCE_REVALIDATE, tags: [TAG] },
);

const fallback = (): Presence => ({ shorts: manual, others: 0 });

/**
 * Presencia actual. Durante el build no se consulta la base de datos (el build
 * no debe depender de ella): se usa la lista manual y la regeneración ISR la
 * sustituye por los datos reales en cuanto llega la primera visita. Si la base
 * de datos no responde en 5 s, también se usa la lista manual (sin cachearla).
 */
export async function getPresence(): Promise<Presence> {
  if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD) return fallback();
  try {
    return await Promise.race([
      cachedPresence(),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), 5000)),
    ]);
  } catch (err) {
    console.error("No se pudo calcular la presencia SSBA:", err);
    return fallback();
  }
}

/** Fuerza el recálculo (llamar desde server actions, no durante el render). */
export function revalidatePresence() {
  revalidateTag(TAG);
}

/** Total para los contadores: universidades de la lista + otras distintas. */
export const presenceCount = (p: Presence) => p.shorts.length + p.others;

/** Provincias con estudiantes SSBA. */
export const presenceProvinces = (p: Presence) => {
  const set = new Set(p.shorts);
  return new Set(universities.filter((u) => set.has(u.short)).map((u) => u.province));
};
