/** Marco común de los ejercicios interactivos de las lecciones. */
export function LabFrame({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-blue/30 bg-white">
      <div className="chain border-b border-slate-200 bg-slate-50 px-5 py-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-blue">Pruébalo · ejercicio interactivo</p>
        <h4 className="mt-1 font-display text-lg font-semibold text-navy">{title}</h4>
        <p className="mt-1 text-sm text-slate-600">{intro}</p>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

export const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-navy focus:border-blue focus:outline-none";
