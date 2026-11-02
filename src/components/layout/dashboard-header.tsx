"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { dashboardSections } from "@/config/navigation";
import { NavHeader } from "./nav-header";

type UserChip = { email: string; nickname?: string | null; avatarUrl?: string | null };

function Avatar({ user, size = "h-8 w-8" }: { user: UserChip; size?: string }) {
  return (
    <span
      className={`flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 font-mono text-[10px] text-slate-500`}
    >
      {user.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- data: URL
        <img src={user.avatarUrl} alt="" className="h-full w-full object-cover" />
      ) : (
        (user.nickname ?? user.email).slice(0, 2).toUpperCase()
      )}
    </span>
  );
}

/**
 * Cabecera del panel de miembros: la misma navegación que la web (desplegables
 * en escritorio, acordeón en móvil) con las secciones del panel, el perfil y
 * el cierre de sesión.
 */
export function DashboardHeader({ user }: { user: UserChip }) {
  const label = user.nickname ? `@${user.nickname}` : user.email;

  return (
    <NavHeader
      nav={dashboardSections}
      logoHref="/dashboard"
      sectionPages={false}
      actions={
        <>
          <Link
            href="/dashboard/profile"
            aria-label="Mi perfil"
            className="flex items-center gap-2 rounded-full py-1 pl-1 pr-1 hover:bg-slate-100 sm:pr-3"
          >
            <Avatar user={user} />
            <span className="hidden max-w-[160px] truncate font-mono text-xs text-slate-500 sm:inline">{label}</span>
          </Link>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="hidden rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-navy hover:bg-slate-100 lg:inline-flex"
          >
            Cerrar sesión
          </button>
        </>
      }
      mobileFooter={
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Avatar user={user} size="h-10 w-10" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-navy">{label}</p>
              <p className="truncate text-xs text-slate-500">{user.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/"
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-center text-sm font-medium text-navy hover:bg-slate-50"
            >
              Ir a la web
            </Link>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded-lg bg-navy px-3 py-2.5 text-sm font-medium text-white hover:opacity-90"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      }
    />
  );
}
