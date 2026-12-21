export type Feature = {
  title: string;
  text: string;
  tag?: string;
};

/**
 * Rejilla de tarjetas. Cada tarjeta lleva su número, se eleva al pasar el
 * ratón, enciende un foco de luz bajo el puntero y entran una tras otra.
 */
export function FeatureGrid({
  features,
  columns = 3,
  numbered = true,
}: {
  features: Feature[];
  columns?: 2 | 3 | 4;
  /** Muestra 01, 02… en cada tarjeta. */
  numbered?: boolean;
}) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];
  return (
    <div data-stagger className={`grid gap-4 ${cols}`}>
      {features.map((f, i) => (
        <div
          key={f.title}
          data-spotlight
          className="lift group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue/40"
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-blue via-cyan to-amber transition-transform duration-500 group-hover:scale-x-100"
          />
          <div className="flex items-center justify-between gap-3">
            {f.tag ? (
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-700">{f.tag}</span>
            ) : (
              <span />
            )}
            {numbered && (
              <span className="font-mono text-xs text-slate-400 transition group-hover:text-blue">
                {String(i + 1).padStart(2, "0")}
              </span>
            )}
          </div>
          <h3 className="mt-2 font-display text-lg font-semibold text-navy">{f.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
        </div>
      ))}
    </div>
  );
}
