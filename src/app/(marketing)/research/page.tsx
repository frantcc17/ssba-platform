import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";
import { divisions, reports } from "@/lib/research";

export default function ResearchPage() {
  const featured = reports[0];
  return (
    <>
      <PageHeader
        eyebrow="INVESTIGA"
        title="Investigación universitaria"
        intro="No solo estudiantes que van a los congresos: jóvenes investigadores que aportan conocimiento al sector."
      />

      <ProseSection title="Divisiones">
        <div className="grid gap-3 md:grid-cols-3">
          {divisions.map((d) => (
            <Link
              key={d.slug}
              href={`/research/divisions/${d.slug}`}
              className="group rounded-xl border border-slate-200 p-5 transition hover:border-blue"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg text-navy group-hover:text-blue">
                  {d.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  {d.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{d.summary}</p>
            </Link>
          ))}
        </div>
      </ProseSection>

      <ProseSection title="Informe destacado">
        <div className="rounded-2xl border border-slate-200 p-6 md:flex md:items-center md:gap-8">
          <div className="aspect-[3/4] w-full max-w-[160px] shrink-0 rounded-lg bg-gradient-to-br from-navy to-navy-2" />
          <div className="mt-4 md:mt-0">
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">
              {featured.status} · {featured.division}
            </span>
            <h3 className="mt-1 font-display text-2xl text-navy">{featured.title}</h3>
            <p className="mt-2 text-slate-600">{featured.abstract}</p>
            <Button href={`/research/reports/${featured.slug}`} variant="ghost" className="mt-4">
              Ver el informe →
            </Button>
          </div>
        </div>
      </ProseSection>

      <ProseSection title="Del campus a MERGE">
        <div className="grain chain-dark relative overflow-hidden rounded-2xl bg-navy px-8 py-12">
          <h2 className="font-display text-2xl font-bold text-white">
            SSBA Research Stage
          </h2>
          <p className="mt-2 max-w-xl text-slate-300">
            Los mejores trabajos no se quedan en el cajón: los llevamos a MERGE, donde
            3–5 estudiantes presentan su investigación ante el sector.
          </p>
          <Button href="/research/reports" variant="ghost-dark" className="mt-6">
            Ver la biblioteca →
          </Button>
        </div>
      </ProseSection>
    </>
  );
}
