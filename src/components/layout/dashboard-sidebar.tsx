"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const STORAGE_KEY = "ssba:sidebar-collapsed";

/** Trazos (24×24, stroke) de cada sección para el modo replegado. */
const icons: Record<string, string> = {
  "/dashboard/profile": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  "/dashboard/passport": "M6 3h12v18H6zM9 7h6M9 17h6m-3-7a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  "/dashboard/members": "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 9a6 6 0 0 1 12 0m1-9a3 3 0 1 0 0-6m2 15a6 6 0 0 0-3-5.2",
  "/dashboard/courses": "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Zm0 16a2 2 0 0 1 2-2h13",
  "/dashboard/certificates": "M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-3 0-1 7 4-2 4 2-1-7",
  "/dashboard/projects": "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z",
  "/dashboard/research": "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5",
  "/dashboard/chapters": "M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6",
  "/dashboard/opportunities": "M4 7h16v13H4zM9 7V4h6v3M4 12h16",
  "/dashboard/events": "M4 6h16v15H4zM4 10h16M8 3v4m8-4v4",
  "/dashboard/alumni": "M2 9l10-5 10 5-10 5L2 9Zm4 2v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5",
};

function NavIcon({ d }: { d?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden
    >
      <path d={d ?? "M5 12h14"} />
    </svg>
  );
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  // Se lee tras montar (no en el render inicial) para no romper la hidratación.
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(STORAGE_KEY) === "1");
    } catch {}
  }, []);

  function toggle() {
    setCollapsed((c) => {
      try {
        localStorage.setItem(STORAGE_KEY, c ? "0" : "1");
      } catch {}
      return !c;
    });
  }

  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen shrink-0 flex-col border-r border-slate-200 bg-navy-2 py-4 transition-[width] duration-200",
        collapsed ? "w-16 px-2" : "w-60 px-4",
      )}
    >
      <div className={cn("mb-6 flex items-center", collapsed ? "justify-center" : "justify-between px-2")}>
        {!collapsed && <Logo variant="dark" height={26} />}
        <button
          type="button"
          onClick={toggle}
          aria-label={collapsed ? "Desplegar menú" : "Replegar menú"}
          aria-expanded={!collapsed}
          title={collapsed ? "Desplegar menú" : "Replegar menú"}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M9 4v16" />
            <path d={collapsed ? "m13 10 2 2-2 2" : "m15 10-2 2 2 2"} />
          </svg>
        </button>
      </div>
      <nav className="flex flex-col gap-1 overflow-y-auto">
        {dashboardNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            title={collapsed ? item.title : undefined}
            aria-label={collapsed ? item.title : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg py-2 text-sm text-slate-300 hover:bg-white/5",
              collapsed ? "justify-center px-0" : "px-3",
              pathname === item.href && "bg-white/10 text-white",
            )}
          >
            <NavIcon d={icons[item.href]} />
            {!collapsed && <span className="truncate">{item.title}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
