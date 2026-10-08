import { testimonials } from "@/lib/home-content";

/** Testimonios de miembros. No se muestra nada mientras no haya ninguno real. */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="text-center font-display text-2xl font-semibold text-navy">
        Lo que dicen nuestros miembros
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {testimonials.slice(0, 3).map((t) => (
          <figure key={t.name} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
            <span aria-hidden className="font-display text-4xl leading-none text-cyan-500">“</span>
            <blockquote className="mt-2 flex-1 text-[15px] text-slate-700">{t.quote}</blockquote>
            <figcaption className="mt-4">
              <p className="font-display text-sm font-semibold text-navy">{t.name}</p>
              <p className="font-mono text-xs text-slate-500">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
