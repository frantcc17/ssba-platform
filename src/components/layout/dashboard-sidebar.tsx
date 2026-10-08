"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

export function DashboardSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-60 shrink-0 border-r border-slate-200 bg-navy-2 p-4">
      <div className="mb-6 px-2">
        <Logo variant="dark" height={26} />
      </div>
      <nav className="flex flex-col gap-1">
        {dashboardNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5",
              pathname === item.href && "bg-white/10 text-white",
            )}
          >
            {item.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
