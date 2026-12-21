type Tone = "default" | "muted" | "dark";

const tones: Record<Tone, string> = {
  default: "",
  muted: "bg-slate-50 border-y border-slate-200/70",
  dark: "grain relative isolate overflow-hidden bg-navy text-white",
};

/**
 * Sección de contenido. `tone` alterna fondos para dar ritmo a la página
 * (blanco, gris suave u oscuro); `eyebrow` pone un antetítulo sobre el título.
 */
export function ProseSection({
  title,
  eyebrow,
  intro,
  tone = "default",
  wide = false,
  children,
}: {
  title?: string;
  eyebrow?: string;
  intro?: string;
  tone?: Tone;
  /** Ancho de 6xl en vez de 5xl (para rejillas grandes). */
  wide?: boolean;
  children: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section className={tones[tone]}>
      {dark && <div aria-hidden className="dots-dark absolute inset-0 -z-10 opacity-60" />}
      <div data-reveal className={`mx-auto ${wide ? "max-w-6xl" : "max-w-5xl"} px-6 py-14 sm:py-16`}>
        {(eyebrow || title) && (
          <div className="mb-8">
            {eyebrow && (
              <p
                className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] ${
                  dark ? "text-cyan" : "text-vermilion"
                }`}
              >
                <span aria-hidden className="h-px w-6 bg-current" />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                className={`mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl ${
                  dark ? "text-white" : "text-navy"
                }`}
              >
                {title}
              </h2>
            )}
            {intro && (
              <p className={`mt-3 max-w-2xl ${dark ? "text-slate-300" : "text-slate-600"}`}>{intro}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
