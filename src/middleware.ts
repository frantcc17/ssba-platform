import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  // Protege el dashboard; excluye assets y api.
  matcher: ["/dashboard/:path*"],
};
