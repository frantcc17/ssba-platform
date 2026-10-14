"use server";

import { auth } from "@/auth";
import { createUser, getUserByEmail } from "@/lib/users";
import {
  passwordError,
  requestPasswordReset as requestReset,
  resetPassword as doReset,
  sendEmailVerification,
} from "@/lib/account";
import { canonicalUniversity } from "@/lib/universities";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signUp(data: {
  name: string;
  email: string;
  university: string;
  password: string;
  acceptPrivacy: boolean;
}) {
  // Se comprueba aquí y no solo en el formulario: es la prueba del consentimiento.
  if (data.acceptPrivacy !== true) {
    return { error: "Debes aceptar la política de privacidad para crear tu cuenta." };
  }
  const name = data.name.trim().slice(0, 80);
  const email = data.email.trim().toLowerCase();
  if (!name || !email) return { error: "Faltan datos obligatorios." };
  if (email.length > 254 || !EMAIL_RE.test(email)) return { error: "El email no es válido." };
  const invalid = passwordError(data.password);
  if (invalid) return { error: invalid };

  const created = await createUser({
    name,
    email,
    university: canonicalUniversity(data.university) ?? undefined,
    password: data.password,
    privacyAcceptedAt: new Date(),
  });

  if ("user" in created && created.user) {
    // Si el envío falla, la cuenta queda creada: el aviso del panel permite reenviarlo.
    await sendEmailVerification(created.user).catch((err) =>
      console.error("No se pudo enviar el email de verificación:", err),
    );
  }
  return created;
}

/** Reenvía el email de verificación al usuario con sesión iniciada. */
export async function resendVerification() {
  const session = await auth();
  const user = session?.user?.email ? await getUserByEmail(session.user.email) : null;
  if (!user) return { error: "No has iniciado sesión." as const };
  if (user.emailVerified) return { ok: true as const };

  try {
    return await sendEmailVerification(user);
  } catch (err) {
    console.error("No se pudo enviar el email de verificación:", err);
    return { error: "No hemos podido enviar el email. Inténtalo más tarde." as const };
  }
}

export async function requestPasswordReset(email: string) {
  const clean = email.trim().toLowerCase();
  if (!EMAIL_RE.test(clean)) return { error: "El email no es válido." as const };
  // Misma respuesta exista o no la cuenta, también si el envío falla (un
  // error solo aparecería con emails registrados y los delataría).
  await requestReset(clean).catch((err) =>
    console.error("No se pudo enviar el email de recuperación:", err),
  );
  return { ok: true as const };
}

export async function resetPassword(token: string, password: string) {
  return doReset(token, password);
}
