import bcrypt from "bcryptjs";
import { prisma } from "./db";

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

/**
 * Hash de relleno con el mismo coste (10) que los hashes reales, para que
 * comparar contra un email que no existe tarde lo mismo que contra uno que
 * sí existe — evita que la latencia de la respuesta revele qué emails están
 * registrados (timing attack de enumeración de usuarios).
 */
const DUMMY_HASH = bcrypt.hashSync("no-existe-ningun-usuario-con-este-email", 10);

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MINUTES = 15;

/** Verifica email + contraseña contra la base de datos. Devuelve el usuario o null. */
export async function verifyCredentials(email: string, password: string) {
  const user = await getUserByEmail(email);
  const ok = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user) return null;

  // Cuenta bloqueada temporalmente tras demasiados intentos fallidos.
  if (user.lockedUntil && user.lockedUntil > new Date()) return null;

  if (!ok) {
    const attempts = user.failedLoginAttempts + 1;
    await prisma.user.update({
      where: { id: user.id },
      data: {
        failedLoginAttempts: attempts,
        lockedUntil:
          attempts >= MAX_FAILED_ATTEMPTS
            ? new Date(Date.now() + LOCKOUT_MINUTES * 60_000)
            : null,
      },
    });
    return null;
  }

  if (user.failedLoginAttempts > 0) {
    await prisma.user.update({
      where: { id: user.id },
      data: { failedLoginAttempts: 0, lockedUntil: null },
    });
  }

  return { id: user.id, name: user.name, email: user.email };
}

export async function createUser(input: {
  name: string;
  email: string;
  university?: string;
  password: string;
  /** Momento en que aceptó la política de privacidad. */
  privacyAcceptedAt: Date;
}) {
  const existing = await getUserByEmail(input.email);
  if (existing) return { error: "Ya existe una cuenta con ese email." as const };

  const passwordHash = await bcrypt.hash(input.password, 10);
  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      university: input.university,
      passwordHash,
      privacyAcceptedAt: input.privacyAcceptedAt,
    },
  });
  return { user: { id: user.id, name: user.name, email: user.email } };
}
