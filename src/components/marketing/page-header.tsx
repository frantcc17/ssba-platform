type Texture = "azulejo" | "chain" | "none";

/**
 * Textura de la cabecera según la sección (reglas en globals.css):
 * bloques encadenados en Academy, Construye e Investiga; azulejo en las
 * secciones institucionales (Sobre SSBA, Chapters, Conecta).
 */
function textureFor(eyebrow?: string): Texture {
  const e = eyebrow ?? "";
  if (/^(APRENDE|ACADEMY|MÓDULO|ITINERARIO|CONSTRUYE|INVESTIGA|INFORME)/.test(e)) return "chain";
  if (/^(SOBRE SSBA|CHAPTER|CONECTA)/.test(e)) return "azulejo";
  return "none";
}

export function PageHeader({
  eyebrow,
  title,
  intro,
  texture,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Por defecto se deduce de la sección (`eyebrow`). */
  texture?: Texture;
}) {
  const t = texture ?? textureFor(eyebrow);
  return (
    <header className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-50">
      {t !== "none" && (
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 [mask-image:linear-gradient(100deg,transparent_25%,#000_80%)] ${
            t === "chain" ? "chain" : "azulejo"
          }`}
        />
      )}
      <div
        aria-hidden
        className="glow-brand absolute -right-24 -top-24 -z-10 h-72 w-[28rem] opacity-40"
      />
      <div className="mx-auto max-w-5xl px-6 py-16">
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-600">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 font-display text-4xl font-bold text-navy">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-slate-600">{intro}</p>}
      </div>
    </header>
  );
}
