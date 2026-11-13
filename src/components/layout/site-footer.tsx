import Link from "next/link";
import { mainNav } from "@/config/navigation";
import { LINKEDIN_URL } from "@/lib/home-content";
import { LinkedInIcon } from "@/components/icons/linkedin";
import { Logo } from "./logo";

/** Secciones que se muestran como columnas en el pie. */
const footerColumns = ["/academy", "/build", "/research", "/chapters", "/talent", "/about"];

const legal = [
  { title: "Aviso legal", href: "/legal/aviso-legal" },
  { title: "Privacidad", href: "/legal/privacidad" },
  { title: "Cookies", href: "/legal/cookies" },
];

/**
 * Redes de SSBA. Añade aquí GitHub, X o Instagram cuando la asociación tenga
 * cuenta propia, con su ruta SVG en `icon` (24×24).
 */
const social: { label: string; href: string; icon: string | null }[] = [
  { label: "LinkedIn", href: LINKEDIN_URL, icon: null },
];

export function SiteFooter() {
  return (
    <footer className="grain relative mt-24 border-t border-slate-800 bg-navy text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.4fr_repeat(6,1fr)]">
          {/* Marca */}
          <div>
            <Logo variant="dark" height={26} href="/" />
            <p className="mt-4 max-w-xs text-sm text-slate-400">
              La puerta de entrada al blockchain para estudiantes universitarios
              en España. Formación, proyectos, research y comunidad.
            </p>
            <div className="mt-5 flex gap-3">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  {s.icon ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d={s.icon} />
                    </svg>
                  ) : (
                    <LinkedInIcon className="h-4 w-4" />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Columnas de navegación */}
          {mainNav.filter((col) => footerColumns.includes(col.href)).map((col) => (
            <div key={col.href}>
              <Link
                href={col.href}
                className="font-display text-sm font-semibold text-white transition hover:text-cyan-300"
              >
                {col.title}
              </Link>
              <ul className="mt-3 space-y-2">
                {col.children?.map((c) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      className="text-sm text-slate-400 transition hover:text-white"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Barra inferior */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} SSBA · Spanish Students Blockchain
            Association · Asociación sin ánimo de lucro
          </p>
          <ul className="flex flex-wrap gap-4">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-slate-300">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
