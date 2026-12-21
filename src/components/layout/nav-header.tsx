"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types";
import { Logo } from "./logo";
import { ScrollProgress } from "./scroll-progress";

function Chevron({ className = "text-slate-500" }: { className?: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function NavIcon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px] shrink-0 text-slate-500"
      aria-hidden
    >
      <path d={d} />
    </svg>
  );
}

const isIn = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

/**
 * Cabecera con navegación por secciones, común a la web y al panel.
 * Escritorio: barra con desplegables. Móvil: botón con icono animado y un panel
 * que cae desde la cabecera con las secciones en acordeón.
 *
 * `sectionPages`: si cada sección tiene su propia página (web) su título enlaza
 * a ella y el acordeón añade «Ver todo»; si no (panel), el título solo despliega.
 */
export function NavHeader({
  nav,
  logoHref = "/",
  sectionPages = true,
  actions,
  mobileFooter,
}: {
  nav: NavItem[];
  logoHref?: string;
  sectionPages?: boolean;
  /** Acciones a la derecha de la barra (sesión, perfil…). */
  actions?: React.ReactNode;
  /** Bloque al final del panel móvil. */
  mobileFooter?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Se cierra al cambiar de página (también con el botón atrás).
  useEffect(() => setOpen(false), [pathname]);

  // Con el menú abierto, la página de fondo no hace scroll; Esc o un toque
  // fuera de la cabecera lo cierran.
  // Al bajar, la barra gana sombra y fondo más opaco para separarse del contenido.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <header ref={headerRef} className={`sticky top-0 z-50 border-b backdrop-blur transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled ? "border-slate-200 bg-white/95 shadow-[0_8px_30px_-18px_rgba(13,27,54,0.35)]" : "border-transparent bg-white/80"
      }`}>
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:gap-6 sm:px-6 sm:py-4">
        <Logo height={28} href={logoHref} priority className="h-7 w-auto sm:h-[30px]" />

        {/* Navegación con desplegables (escritorio) */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Principal">
          {nav.map((item) => {
            const active = (item.children ?? [item]).some((c) => isIn(pathname, c.href));
            const trigger = `flex items-center gap-1 rounded-md px-2.5 py-2 text-sm hover:bg-slate-100 ${
              active ? "font-medium text-navy" : "text-slate-600"
            }`;
            return (
              <div key={item.title} className="group relative">
                {sectionPages ? (
                  <Link href={item.href} className={trigger}>
                    {item.title}
                    {item.children && <Chevron />}
                  </Link>
                ) : (
                  <button type="button" className={trigger} aria-haspopup="true">
                    {item.title}
                    <Chevron />
                  </button>
                )}
                {item.children && (
                  <div className="invisible absolute left-0 top-full min-w-[220px] rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        aria-current={pathname === c.href ? "page" : undefined}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm hover:bg-slate-100 hover:text-navy ${
                          pathname === c.href ? "bg-slate-50 font-medium text-navy" : "text-slate-600"
                        }`}
                      >
                        {c.icon && <NavIcon d={c.icon} />}
                        {c.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {actions}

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
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] animate-menu-in overflow-y-auto overscroll-contain border-b border-slate-200 bg-white shadow-[0_30px_40px_-30px_rgba(13,27,54,0.35)] lg:hidden"
        >
          <div className="mx-auto max-w-6xl px-4 pb-6 pt-2 sm:px-6">
            <MenuAccordion
              items={nav}
              pathname={pathname}
              sectionPages={sectionPages}
              onNavigate={() => setOpen(false)}
            />
            {mobileFooter && <div className="mt-5 border-t border-slate-100 pt-5">{mobileFooter}</div>}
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
  sectionPages,
  onNavigate,
}: {
  items: NavItem[];
  pathname: string;
  sectionPages: boolean;
  onNavigate: () => void;
}) {
  return (
    <ul className="divide-y divide-slate-100">
      {items.map((section) => {
        const children = section.children ?? [];
        const current = isIn(pathname, section.href) || children.some((c) => isIn(pathname, c.href));
        const links = sectionPages
          ? [{ title: `Ver todo ${section.title}`, href: section.href }, ...children]
          : children;
        return (
          <li key={section.title}>
            <details open={current} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-display text-base font-semibold text-navy [&::-webkit-details-marker]:hidden">
                {section.title}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                  className="text-slate-500 transition-transform duration-200 group-open:rotate-180"
                >
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <ul className="animate-menu-in space-y-0.5 pb-3">
                {links.map((c) => (
                  <li key={c.href + c.title}>
                    <Link
                      href={c.href}
                      onClick={onNavigate}
                      aria-current={pathname === c.href ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] hover:bg-slate-50 hover:text-blue ${
                        pathname === c.href ? "bg-slate-50 font-medium text-blue" : "text-slate-600"
                      }`}
                    >
                      {"icon" in c && c.icon && <NavIcon d={c.icon} />}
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
