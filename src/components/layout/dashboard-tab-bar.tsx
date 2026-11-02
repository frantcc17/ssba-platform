"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  {
    label: "Inicio",
    href: "/dashboard",
    match: (p: string) => p === "/dashboard",
    icon: "M3 11.5 12 4l9 7.5M5 10v10h5v-6h4v6h5V10",
  },
  {
    label: "Aprender",
    href: "/dashboard/courses",
    match: (p: string) => /^\/dashboard\/(courses|fundamentals|projects|research)/.test(p),
    icon: "M2 8l10-5 10 5-10 5L2 8zm4 2.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5",
  },
  {
    label: "Comunidad",
    href: "/dashboard/events",
    match: (p: string) => /^\/dashboard\/(events|members|chapters|alumni|opportunities)/.test(p),
    icon: "M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm13 9v-1a4 4 0 0 0-3-3.9M16 4.1a3 3 0 0 1 0 5.8",
  },
  {
    label: "Perfil",
    href: "/dashboard/profile",
    match: (p: string) => /^\/dashboard\/(profile|passport|certificates)/.test(p),
    icon: "M20 21v-1a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v1M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  },
];

/** Barra de pestañas inferior del panel en móvil: lo principal, al alcance del pulgar. */
export function DashboardTabBar() {
  const pathname = usePathname() ?? "";
  return (
    <nav
      aria-label="Panel"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {tabs.map((t) => {
          const active = t.match(pathname);
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition ${
                  active ? "text-blue" : "text-slate-500 hover:text-navy"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={active ? 2.2 : 1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                  aria-hidden
                >
                  <path d={t.icon} />
                </svg>
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
