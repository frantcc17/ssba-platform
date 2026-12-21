import Link from "next/link";
import { CountUp } from "@/components/ui/count-up";
import { splitStat } from "@/lib/stats";

/**
 * Bloques de página reutilizables para la web pública: banda de cifras,
 * panel de llamada a la acción y lista con iconos. Sirven para romper la
 * secuencia título + párrafo + tarjetas y dar ritmo a las páginas internas.
 */

const statAccents = ["#ff6a45", "#a48bff", "#57d9e0", "#ffb020"];

/** Banda oscura con cifras grandes que cuentan hacia arriba al aparecer. */
export function StatBand({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="grain relative isolate overflow-hidden rounded-3xl bg-navy px-6 py-10 text-white sm:px-10">
      <div aria-hidden className="dots-dark absolute inset-0 -z-10" />
      <div aria-hidden className="drift absolute -left-20 -top-24 -z-10 h-64 w-64 rounded-full bg-blue/30 blur-3xl" />
      <div data-stagger className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((s, i) => {
          const n = splitStat(s.value);
          const color = statAccents[i % statAccents.length];
          return (
            <div key={s.label} className="text-center md:text-left">
              <div className="font-mono text-4xl font-semibold tracking-tight sm:text-5xl" style={{ color }}>
                {n ? <CountUp value={n.value} suffix={n.suffix} /> : s.value}
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">{s.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

type CtaAction = { label: string; href: string; download?: boolean; external?: boolean };

/** Panel de llamada a la acción con borde en degradado y halo de marca. */
export function CtaPanel({
  eyebrow,
  title,
  text,
  primary,
  secondary,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  primary: CtaAction;
  secondary?: CtaAction;
}) {
  return (
    <div className="card-premium relative isolate overflow-hidden rounded-3xl p-8 sm:p-10">
      <div aria-hidden className="glow-brand absolute -right-16 -top-16 -z-10 h-56 w-80 opacity-50" />
      <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
        <div>
          {eyebrow && (
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion">{eyebrow}</p>
          )}
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">{title}</h3>
          {text && <p className="mt-3 max-w-xl text-slate-600">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3 md:flex-col md:items-stretch">
          <ActionLink action={primary} primary />
          {secondary && <ActionLink action={secondary} />}
        </div>
      </div>
    </div>
  );
}

function ActionLink({ action, primary = false }: { action: CtaAction; primary?: boolean }) {
  const cls = `group inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-medium transition active:scale-[0.98] ${
    primary
      ? "bg-vermilion text-white shadow-lg shadow-vermilion/25 hover:bg-[#b8331a]"
      : "border border-slate-300 bg-white text-navy hover:border-navy"
  }`;
  const inner = (
    <>
      {action.download && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
      )}
      {action.label}
      {!action.download && <span aria-hidden className="arrow-nudge">→</span>}
    </>
  );
  // Las descargas y enlaces externos van con <a>: no son rutas de la app.
  if (action.download || action.external) {
    return (
      <a
        href={action.href}
        className={cls}
        {...(action.download ? { download: "" } : { target: "_blank", rel: "noopener noreferrer" })}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={action.href} className={cls}>
      {inner}
    </Link>
  );
}

/** Lista con marca de verificación, en vez de viñetas de texto. */
export function CheckList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul data-stagger className="grid gap-3 sm:grid-cols-2">
      {items.map((it) => (
        <li
          key={it}
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed ${
            dark ? "border-white/10 bg-white/5 text-slate-200" : "border-slate-200 bg-white text-slate-700"
          }`}
        >
          <span
            aria-hidden
            className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue to-cyan text-white"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 5 5L20 7" />
            </svg>
          </span>
          {it}
        </li>
      ))}
    </ul>
  );
}

/**
 * Botón de descarga del dossier de patrocinio. Es un <a> normal (no Link):
 * un PDF no es una ruta de la app.
 */
export function DossierButton({ href, dark = false }: { href: string; dark?: boolean }) {
  return (
    <a
      href={href}
      download=""
      className={`group inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-medium transition duration-200 hover:-translate-y-px active:scale-[0.98] ${
        dark
          ? "bg-white text-navy shadow-lg shadow-black/20 hover:bg-slate-100"
          : "bg-vermilion text-white shadow-lg shadow-vermilion/25 hover:bg-[#b8331a]"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition group-hover:translate-y-0.5">
        <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      </svg>
      Descargar dossier (PDF)
    </a>
  );
}
