export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="border-b border-slate-200 bg-slate-50">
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
