"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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

  // Con el menú abierto, la página de fondo no hace scroll; Esc o un toque
  // fuera de la cabecera lo cierran.
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);
  // Comprobación de sesión en cliente (no en el servidor): así el resto del
  // layout de marketing sigue siendo estático/cacheable para cualquier visitante.
  const { data: session } = useSession();
  const isAuthenticated = !!session;

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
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

          {/* Botón de menú (solo cuando la barra no cabe): las tres rayas se
              transforman en una X al abrir. */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar el menú" : "Abrir el menú"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-xl text-navy hover:bg-slate-100 lg:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {[
                { y: 7, to: "translateY(5px) rotate(45deg)" },
                { y: 12, to: null },
                { y: 17, to: "translateY(-5px) rotate(-45deg)" },
              ].map((l) => (
                <line
                  key={l.y}
                  x1="4"
                  x2="20"
                  y1={l.y}
                  y2={l.y}
                  className="origin-center transition-[transform,opacity] duration-300"
                  style={open ? (l.to ? { transform: l.to } : { opacity: 0 }) : undefined}
                />
              ))}
            </svg>
          </button>
        </div>
      </div>

      <ScrollProgress />

      {/* Panel del menú: cae sobre la página desde la cabecera. Altura máxima y
          scroll propio para que en móviles pequeños no se corte por abajo. */}
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] animate-menu-in overflow-y-auto overscroll-contain border-b border-slate-200 bg-white shadow-[0_30px_40px_-30px_rgba(13,27,54,0.35)] lg:hidden"
        >
          <div className="mx-auto max-w-6xl px-6 pb-6 pt-2">
            <MenuAccordion items={mainNav} pathname={pathname} onNavigate={() => setOpen(false)} />
            <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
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
 * Menú móvil: una fila por sección que se despliega al tocarla (<details>
 * nativo, sin depender de estado). Al abrir el menú aparece desplegada la
 * sección de la página actual.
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
  return (
    <ul className="divide-y divide-slate-100">
      {items.map((section) => {
        const current = pathname === section.href || pathname.startsWith(`${section.href}/`);
        const links = [{ title: `Ver todo ${section.title}`, href: section.href }, ...(section.children ?? [])];
        return (
          <li key={section.href}>
            <details open={current} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-display text-base font-semibold text-navy [&::-webkit-details-marker]:hidden">
                {section.title}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                  className="text-slate-400 transition-transform duration-200 group-open:rotate-180"
                >
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <ul className="animate-menu-in space-y-0.5 pb-3">
                {links.map((c) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      onClick={onNavigate}
                      aria-current={pathname === c.href ? "page" : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-[15px] hover:bg-slate-50 hover:text-blue ${
                        pathname === c.href ? "bg-slate-50 font-medium text-blue" : "text-slate-600"
                      }`}
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        );
      })}
    </ul>
  );
}
