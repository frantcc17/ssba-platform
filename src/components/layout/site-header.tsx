"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { mainNav } from "@/config/navigation";
import type { NavItem } from "@/types";
import { Logo } from "./logo";
import { ScrollProgress } from "./scroll-progress";
import { Button } from "@/components/ui";

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-slate-400">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Se cierra al cambiar de página (también con el botón atrás).
  useEffect(() => setOpen(false), [pathname]);

  // Con el menú abierto, la página de fondo no hace scroll y Esc lo cierra.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  // Comprobación de sesión en cliente (no en el servidor): así el resto del
  // layout de marketing sigue siendo estático/cacheable para cualquier visitante.
  const { data: session } = useSession();
  const isAuthenticated = !!session;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-4">
        <Logo height={30} priority />

        {/* Nav principal con desplegables (escritorio) */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                className="flex items-center gap-1 rounded-md px-2.5 py-2 text-sm text-slate-600 hover:bg-slate-100"
              >
                {item.title}
                <Chevron />
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full min-w-[220px] rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {item.children.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 hover:text-navy"
                    >
                      {c.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          {/* Sesión iniciada: acceso directo al panel. Se mantiene hasta cerrar sesión. */}
          {isAuthenticated ? (
            <Button href="/dashboard" variant="amber" className="hidden sm:inline-flex">
              Ir a mi panel →
            </Button>
          ) : (
            // Visible también en móvil: es la vía rápida para quien ya es miembro.
            <Link
              href="/login"
              className="whitespace-nowrap text-sm font-medium text-navy hover:text-blue"
            >
              Iniciar sesión
            </Link>
          )}

          {/* Botón de menú ☰ (solo cuando la barra no cabe) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menú"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy hover:bg-slate-50 lg:hidden"
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <ScrollProgress />

      {/* Panel del menú */}
      {open && (
        // La cabecera es sticky: sin altura máxima y scroll propio, en móvil el
        // panel se cortaba por abajo y no había forma de ver el resto.
        <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto max-w-6xl px-6 py-6">
            <MenuAccordion items={mainNav} pathname={pathname} onNavigate={() => setOpen(false)} />
            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
              {isAuthenticated ? (
                <Button href="/dashboard" variant="amber">Ir a mi panel →</Button>
              ) : (
                <>
                  <Button href="/signup">Hazte miembro</Button>
                  <Button href="/login" variant="ghost">Iniciar sesión</Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/**
 * Menú móvil en acordeón: una sección abierta a la vez. Al abrir el menú se
 * despliega la sección de la página actual.
 */
function MenuAccordion({
  items,
  pathname,
  onNavigate,
}: {
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(
    () => items.find((s) => pathname === s.href || pathname.startsWith(`${s.href}/`))?.href ?? null,
  );

  return (
    <ul className="divide-y divide-slate-100 border-y border-slate-100">
      {items.map((section) => {
        const isOpen = expanded === section.href;
        const panelId = `menu-${section.href.slice(1)}`;
        return (
          <li key={section.href}>
            <button
              type="button"
              onClick={() => setExpanded(isOpen ? null : section.href)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between py-4 text-left font-display text-base font-semibold text-navy"
            >
              {section.title}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className={`text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {isOpen && (
              <ul id={panelId} className="space-y-1 pb-4">
                {[{ title: `Ver todo ${section.title}`, href: section.href }, ...(section.children ?? [])].map(
                  (c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        onClick={onNavigate}
                        aria-current={pathname === c.href ? "page" : undefined}
                        className={`block rounded-lg px-3 py-2 text-sm hover:bg-slate-50 hover:text-blue ${
                          pathname === c.href ? "bg-slate-50 font-medium text-blue" : "text-slate-600"
                        }`}
                      >
                        {c.title}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
