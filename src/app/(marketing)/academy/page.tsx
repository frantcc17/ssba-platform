import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";
import { modules, tracks, certifications, totalModulePoints } from "@/lib/academy";

export default function AcademyPage() {
  const stats = [
    { n: modules.length, c: "módulos" },
    { n: tracks.length, c: "itinerarios" },
    { n: certifications.length, c: "certificaciones" },
    { n: `${totalModulePoints}`, c: "puntos Passport" },
  ];
  return (
    <>
      <PageHeader
        eyebrow="LEARN"
        title="SSBA Academy"
        intro="Educación blockchain estructurada, sea cual sea tu carrera. Empieza por los fundamentos, elige un itinerario y certifícate."
      />

      <ProseSection>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.c} className="rounded-xl border border-slate-200 p-6 text-center">
              <div className="font-display text-3xl font-bold text-blue">{s.n}</div>
              <div className="mt-1 font-mono text-xs text-slate-500">{s.c}</div>
            </div>
          ))}
        </div>
      </ProseSection>

      <ProseSection title="Blockchain Fundamentals">
        <div className="grid gap-3 md:grid-cols-2">
          {modules.map((m) => (
            <Link
              key={m.slug}
              href={`/academy/fundamentals/${m.slug}`}
              className="group flex gap-4 rounded-xl border border-slate-200 p-5 transition hover:border-blue hover:shadow-sm"
            >
              <span className="font-display text-2xl font-bold text-blue">
                {String(m.number).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg text-navy group-hover:text-blue">
                  {m.title}
                </h3>
                <p className="text-sm text-slate-600">{m.summary}</p>
                <p className="mt-2 font-mono text-xs text-slate-400">
                  {m.duration} · +{m.points} pts
                </p>
              </div>
            </Link>
          ))}
        </div>
      </ProseSection>

      <ProseSection title="Itinerarios especializados">
        <div className="grid gap-3 md:grid-cols-3">
          {tracks.map((t) => (
            <Link
              key={t.slug}
              href={`/academy/tracks/${t.slug}`}
              className="rounded-xl border border-slate-200 p-5 transition hover:border-blue hover:shadow-sm"
            >
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">
                {t.level}
              </span>
              <h3 className="mt-1 font-display text-lg text-navy">{t.title}</h3>
              <p className="text-sm text-slate-600">{t.tagline}</p>
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Button href="/academy/certifications" variant="ghost">
            Ver certificaciones →
          </Button>
        </div>
      </ProseSection>
    </>
  );
}
