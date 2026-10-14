import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { SignOutButton } from "@/components/auth/sign-out-button";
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
    <div className="flex min-h-screen bg-slate-50">
      <DashboardSidebar />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
          <Link href="/dashboard/profile" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-slate-100 font-mono text-[10px] text-slate-500">
              {user?.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element -- data: URL
                <img src={user.avatarUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                (user?.nickname ?? email).slice(0, 2).toUpperCase()
              )}
            </span>
            <span className="font-mono text-xs text-slate-500">
              {user?.nickname ? `@${user.nickname}` : email}
            </span>
          </Link>
          <SignOutButton />
        </div>
        {user && !user.emailVerified && <VerifyEmailBanner email={user.email} />}
        <main className="p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}
