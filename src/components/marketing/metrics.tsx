import { achievements } from "@/lib/constants";

export function Metrics() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-8 text-center font-display text-2xl font-semibold text-navy">
        ¿Qué ha conseguido SSBA?
      </h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {achievements.map((a) => (
          <div
            key={a.label}
            className="rounded-xl border border-slate-200 p-6 text-center"
          >
            <div className="font-display text-3xl font-bold text-blue">{a.value}</div>
            <div className="mt-1 font-mono text-xs text-slate-500">{a.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
