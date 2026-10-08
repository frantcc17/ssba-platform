import "server-only";
import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { prisma } from "./db";
import { absoluteUrl, sendPasswordResetEmail, sendVerificationEmail } from "./email";
import { getUserByEmail } from "./users";

type Purpose = "verify" | "reset";

const VERIFY_TTL_MS = 24 * 60 * 60 * 1000;
const RESET_TTL_MS = 60 * 60 * 1000;
/** Tiempo mínimo entre dos emails del mismo tipo al mismo usuario (anti-spam). */
const RESEND_COOLDOWN_MS = 60 * 1000;

export const MIN_PASSWORD_LENGTH = 6;
/** bcrypt solo usa los primeros 72 bytes: más largo daría una falsa sensación de seguridad. */
const MAX_PASSWORD_BYTES = 72;

export function passwordError(password: string): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
  }
  if (new TextEncoder().encode(password).length > MAX_PASSWORD_BYTES) {
    return "La contraseña es demasiado larga (máximo 72 caracteres).";
  }
  return null;
}

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

/** Crea un token nuevo (invalida los anteriores del mismo tipo) y devuelve el valor en claro. */
async function createToken(userId: string, purpose: Purpose, ttlMs: number) {
  const token = randomBytes(32).toString("base64url");
  await prisma.$transaction([
    prisma.authToken.deleteMany({ where: { userId, purpose } }),
    prisma.authToken.create({
      data: { userId, purpose, tokenHash: hashToken(token), expiresAt: new Date(Date.now() + ttlMs) },
    }),
  ]);
  return token;
}

/** Valida y gasta un token. Devuelve el userId, o null si no vale. */
async function consumeToken(token: string, purpose: Purpose): Promise<string | null> {
  if (!token) return null;
  const row = await prisma.authToken.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!row || row.purpose !== purpose || row.expiresAt < new Date()) return null;

  // deleteMany + count: si dos peticiones llegan a la vez, solo una lo gasta.
  const { count } = await prisma.authToken.deleteMany({ where: { id: row.id } });
  return count === 1 ? row.userId : null;
}

async function sentRecently(userId: string, purpose: Purpose) {
  const last = await prisma.authToken.findFirst({
    where: { userId, purpose },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });
  return !!last && Date.now() - last.createdAt.getTime() < RESEND_COOLDOWN_MS;
}

// ── Verificación de email ───────────────────────────────────────────────

export async function sendEmailVerification(user: { id: string; email: string; name: string | null }) {
  if (await sentRecently(user.id, "verify")) {
    return { error: "Te acabamos de enviar un email. Espera un minuto antes de pedir otro." as const };
  }
  const token = await createToken(user.id, "verify", VERIFY_TTL_MS);
  await sendVerificationEmail(user.email, user.name, absoluteUrl(`/verify-email?token=${token}`));
  return { ok: true as const };
}

export async function verifyEmail(token: string) {
  const userId = await consumeToken(token, "verify");
  if (!userId) return false;
  await prisma.user.update({ where: { id: userId }, data: { emailVerified: new Date() } });
  return true;
}

// ── Recuperar contraseña ────────────────────────────────────────────────

/**
 * Envía el enlace de recuperación si el email existe. Siempre responde
 * igual, exista o no, para no revelar qué emails están registrados.
 */
export async function requestPasswordReset(email: string) {
  const user = await getUserByEmail(email);
  if (user && !(await sentRecently(user.id, "reset"))) {
    const token = await createToken(user.id, "reset", RESET_TTL_MS);
    await sendPasswordResetEmail(user.email, absoluteUrl(`/reset-password?token=${token}`));
  }
}

export async function resetPassword(token: string, password: string) {
  const invalid = passwordError(password);
  if (invalid) return { error: invalid };

  const userId = await consumeToken(token, "reset");
  if (!userId) return { error: "El enlace no es válido o ha caducado. Pide uno nuevo." };

  const user = await prisma.user.findUnique({ where: { id: userId } });
  await prisma.user.update({
    where: { id: userId },
    data: {
      passwordHash: await bcrypt.hash(password, 10),
      failedLoginAttempts: 0,
      lockedUntil: null,
      // Quien abre el enlace del email demuestra que el email es suyo.
      emailVerified: user?.emailVerified ?? new Date(),
    },
  });
  return { ok: true as const };
}
