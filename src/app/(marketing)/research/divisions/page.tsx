import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { divisions } from "@/lib/research";

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="INVESTIGA · DIVISIONES"
        title="Divisiones de investigación"
        intro="Equipos universitarios organizados por área. Cada división agrupa varias líneas de investigación activas."
      />
      <ProseSection>
        <div className="space-y-4">
          {divisions.map((d) => (
            <Link
              key={d.slug}
              href={`/research/divisions/${d.slug}`}
              className="block rounded-xl border border-slate-200 p-6 transition hover:border-blue"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl text-navy">{d.title}</h3>
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">
                  {d.status}
                </span>
              </div>
              <p className="mt-1 text-slate-600">{d.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {d.lines.map((l) => (
                  <span key={l} className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs text-navy">
                    {l}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </ProseSection>
    </>
  );
}
