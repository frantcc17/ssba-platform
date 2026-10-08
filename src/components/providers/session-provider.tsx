"use client";

import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";

/**
 * Permite usar `useSession()` en el header público sin forzar que todo el
 * sitio de marketing se renderice de forma dinámica (si llamáramos a
 * `auth()` — que lee cookies — en el layout del servidor, Next.js no podría
 * servir esas páginas desde caché/estático para ningún visitante).
 */
export function SessionProvider({ children }: { children: React.ReactNode }) {
  return <NextAuthSessionProvider>{children}</NextAuthSessionProvider>;
}
