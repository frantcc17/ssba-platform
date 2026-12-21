import Link from "next/link";

type Texture = "azulejo" | "chain" | "none";

/** Identidad visual de cada sección: color de acento y textura de fondo. */
type Section = { accent: string; glow: string; texture: Texture };

const sections = {
  // Aprende: bermellón · Construye: violeta · Investiga: cian (los tres pilares).
  learn: { accent: "#ff6a45", glow: "#cf3b1b", texture: "chain" },
  build: { accent: "#a48bff", glow: "#7c5cff", texture: "chain" },
  research: { accent: "#57d9e0", glow: "#0e8a96", texture: "chain" },
  // Comunidad e institucional: azul de marca y ámbar.
  community: { accent: "#7d9bff", glow: "#3b6bff", texture: "azulejo" },
  talent: { accent: "#ffb020", glow: "#c98500", texture: "azulejo" },
  neutral: { accent: "#9fb0cc", glow: "#3b6bff", texture: "none" },
} satisfies Record<string, Section>;

/** Deduce la sección a partir del `eyebrow` ("CONSTRUYE · LABS" → build). */
function sectionFor(eyebrow = ""): Section {
  if (/^(APRENDE|ACADEMY|MÓDULO|ITINERARIO)/.test(eyebrow)) return sections.learn;
  if (/^CONSTRUYE/.test(eyebrow)) return sections.build;
  if (/^(INVESTIGA|INFORME)/.test(eyebrow)) return sections.research;
  if (/^TALENTO/.test(eyebrow)) return sections.talent;
  if (/^(SOBRE SSBA|CHAPTER|CONECTA)/.test(eyebrow)) return sections.community;
  return sections.neutral;
}

/**
 * Cabecera de las páginas internas: banda oscura con el color de su sección,
 * ruta de navegación, halos que flotan despacio y titular que entra animado.
 * `actions` añade botones bajo la entradilla; `aside` un bloque a la derecha.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  texture,
  actions,
  aside,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Por defecto se deduce de la sección (`eyebrow`). */
  texture?: Texture;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  const s = sectionFor(eyebrow);
  const t = texture ?? s.texture;
  const crumbs = (eyebrow ?? "").split("·").map((c) => c.trim()).filter(Boolean);

  return (
    <header
      className="grain relative isolate overflow-hidden bg-navy text-white"
      style={{ "--accent": s.accent } as React.CSSProperties}
    >
      {t !== "none" && (
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 [mask-image:linear-gradient(100deg,transparent_20%,#000_85%)] ${
            t === "chain" ? "chain-dark" : "azulejo-dark"
          }`}
        />
      )}
      <div
        aria-hidden
        className="drift absolute -right-24 -top-32 -z-10 h-96 w-[34rem] rounded-full opacity-40 blur-3xl"
        style={{ backgroundColor: s.glow }}
      />
      <div
        aria-hidden
        className="drift-slow absolute -bottom-40 left-1/4 -z-10 h-80 w-[30rem] rounded-full bg-blue opacity-20 blur-3xl"
      />

      <div
        className={`mx-auto max-w-6xl px-6 pb-14 pt-10 sm:pb-16 sm:pt-12 ${
          aside ? "grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]" : ""
        }`}
      >
        <div>
          {crumbs.length > 0 && (
            <nav aria-label="Ruta" className="rise-in font-mono text-[11px] uppercase tracking-[0.18em]">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-400">
                <li>
                  <Link href="/" className="transition hover:text-white">
                    Inicio
                  </Link>
                </li>
                {crumbs.map((c, i) => (
                  <li key={`${c}-${i}`} className="flex items-center gap-2">
                    <span aria-hidden className="text-slate-600">/</span>
                    <span style={i === crumbs.length - 1 ? { color: "var(--accent)" } : undefined}>{c}</span>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <h1 className="rise-in-2 mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
            {title}
          </h1>
          <span
            aria-hidden
            className="bar-grow mt-5 block h-1 w-20 rounded-full"
            style={{ background: "linear-gradient(90deg, var(--accent), transparent)" }}
          />
          {intro && (
            <p className="rise-in-3 mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{intro}</p>
          )}
          {actions && <div className="rise-in-4 mt-7 flex flex-wrap gap-3">{actions}</div>}
        </div>

        {aside && <div className="rise-in-4">{aside}</div>}
      </div>

      {/* Filo de color: separa la cabecera del contenido. */}
      <div
        aria-hidden
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
      />
    </header>
  );
}
