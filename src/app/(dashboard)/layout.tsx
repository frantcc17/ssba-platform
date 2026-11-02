import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { Toaster } from "@/components/ui/toast";
import { DashboardTabBar } from "@/components/layout/dashboard-tab-bar";
import { VerifyEmailBanner } from "@/components/auth/verify-email-banner";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/login"); // defensa extra además del middleware

  const email = session.user?.email ?? "";
  const user = email ? await getUserByEmail(email) : null;

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader
        user={{ email, nickname: user?.nickname, avatarUrl: user?.avatarUrl }}
      />
      {user && !user.emailVerified && <VerifyEmailBanner email={user.email} />}
      {/* Móvil primero: márgenes estrechos que crecen con la pantalla; abajo deja sitio a la barra de pestañas. */}
      <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-28 sm:px-6 sm:pt-8 lg:px-8 lg:py-10">
        {children}
      </main>
      <DashboardTabBar />
      <Toaster />
    </div>
  );
}
