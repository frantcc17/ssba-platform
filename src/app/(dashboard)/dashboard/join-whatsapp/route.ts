import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { siteConfig } from "@/config/site";
import { prisma } from "@/lib/db";

/**
 * Registra que el miembro ha ido al grupo de WhatsApp (paso del onboarding)
 * y le redirige a la invitación. El enlace solo se entrega a miembros con
 * sesión: así no circula en abierto por la web pública.
 */
export async function GET(request: Request) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return NextResponse.redirect(new URL("/login", request.url));

  await prisma.user.updateMany({
    where: { email, communityJoinedAt: null },
    data: { communityJoinedAt: new Date() },
  });

  return NextResponse.redirect(siteConfig.whatsappUrl);
}
