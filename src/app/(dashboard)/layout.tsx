import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";
import { DashboardHeader } from "@/components/layout/dashboard-header";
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
      {/* Móvil primero: márgenes estrechos que crecen con la pantalla. */}
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {children}
      </main>
    </div>
  );
}
