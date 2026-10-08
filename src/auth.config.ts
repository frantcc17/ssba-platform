import type { NextAuthConfig } from "next-auth";

/**
 * Config compartida y "edge-safe": la usa el middleware.
 * No incluye providers con dependencias de Node (van en auth.ts).
 */
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    // Controla el acceso a rutas protegidas desde el middleware.
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
      if (isOnDashboard) return isLoggedIn; // si no, redirige a /login
      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
