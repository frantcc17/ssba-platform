import Link from "next/link";
import { mainNav, moreNav } from "@/config/navigation";
import { LINKEDIN_URL } from "@/lib/home-content";
import { LinkedInIcon } from "@/components/icons/linkedin";
import { Logo } from "./logo";

const legal = [
  { title: "Aviso legal", href: "/legal/aviso-legal" },
  { title: "Privacidad", href: "/legal/privacidad" },
  { title: "Cookies", href: "/legal/cookies" },
];

const social = [
  { label: "GitHub", href: "https://github.com", icon: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85l-.01 2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" },
  { label: "X", href: "https://x.com", icon: "M17.53 3H21l-7.19 8.21L22 21h-6.56l-5.14-6.72L4.4 21H1l7.69-8.79L2 3h6.72l4.64 6.14L17.53 3Zm-1.15 16h1.83L7.7 4.9H5.74L16.38 19Z" },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: null },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-slate-800 bg-navy text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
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
          {[...mainNav, moreNav[2]].map((col) => (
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
