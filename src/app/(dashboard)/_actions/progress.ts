"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { setCompletion } from "@/lib/progress";
import { getQuiz, gradeQuiz } from "@/lib/quizzes";
import { getUserByEmail } from "@/lib/users";

/** Espera mínima tras un intento suspendido, para que no se pueda acertar probando. */
const RETRY_COOLDOWN_MS = 30_000;

export async function toggleCompletion(
  kind: "module" | "stage",
  slug: string,
  done: boolean,
) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return { error: "No has iniciado sesión." as const };

  // Un módulo solo se completa aprobando su autoevaluación (ver submitQuiz).
  if (kind === "module" && done) {
    return { error: "Supera la autoevaluación del módulo para completarlo." as const };
  }

  const res = await setCompletion(email, kind, slug, done);
  if ("error" in res) return res;

  // Refresca el panel (progreso, passport, certificados).
  revalidatePath("/dashboard", "layout");
  return { ok: true as const, done };
}

/**
 * Corrige la autoevaluación de un módulo (o la comprobación de una etapa de
 * itinerario, slug `<itinerario>#<i>`) en el servidor. Si aprueba, marca el tema
 * como completado y devuelve las soluciones; si suspende, solo la nota (las
 * soluciones permitirían aprobar a la siguiente sin estudiar).
 */
export async function submitQuiz(slug: string, answers: number[]) {
  const session = await auth();
  const user = session?.user?.email ? await getUserByEmail(session.user.email) : null;
  if (!user) return { error: "No has iniciado sesión." as const };

  const last = await prisma.quizAttempt.findFirst({
    where: { userId: user.id, slug },
    orderBy: { createdAt: "desc" },
  });
  if (last && !last.passed) {
    const wait = RETRY_COOLDOWN_MS - (Date.now() - last.createdAt.getTime());
    if (wait > 0) {
      return { error: `Repasa el tema y vuelve a intentarlo en ${Math.ceil(wait / 1000)} s.` as const };
    }
  }

  const result = gradeQuiz(slug, answers);
  if (!result) return { error: "Respuestas no válidas." as const };

  await prisma.quizAttempt.create({ data: { userId: user.id, slug, ...result } });

  if (!result.passed) return { ok: true as const, ...result, solutions: null };

  await setCompletion(user.email, slug.includes("#") ? "stage" : "module", slug, true);
  revalidatePath("/dashboard", "layout");
  return {
    ok: true as const,
    ...result,
    solutions: getQuiz(slug).map((q) => ({ answer: q.answer, explain: q.explain })),
  };
}
