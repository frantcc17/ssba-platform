import { whatIsSSBA, benefits } from "@/lib/home-content";

export function AboutIntro() {
  return (
    <section data-reveal className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-semibold text-navy">
            ¿Qué es SSBA?
          </h2>
          <p className="mt-4 text-slate-600">{whatIsSSBA}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold text-navy">
            ¿Por qué unirse?
          </h2>
          <ul className="mt-4 space-y-4">
            {benefits.map((b) => (
              <li key={b.title} className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-vermilion" />
                <div>
                  <p className="font-medium text-navy">{b.title}</p>
                  <p className="text-sm text-slate-600">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
