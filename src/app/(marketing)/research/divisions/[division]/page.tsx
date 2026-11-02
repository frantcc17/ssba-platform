import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";
import { divisions, getDivision, reports } from "@/lib/research";

export function generateStaticParams() {
  return divisions.map((d) => ({ division: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ division: string }>;
}): Promise<Metadata> {
  const { division } = await params;
  const d = getDivision(division);
  return { title: d ? `${d.title} · Research` : "División" };
}

export default async function Page({
  params,
}: {
  params: Promise<{ division: string }>;
}) {
  const { division } = await params;
  const d = getDivision(division);
  if (!d) notFound();

  const related = reports.filter((r) => r.division === d.title);

  return (
    <>
      <PageHeader eyebrow={`INVESTIGA · ${d.status.toUpperCase()}`} title={d.title} intro={d.summary} />
      <ProseSection title="Líneas de investigación">
        <div className="grid gap-3 md:grid-cols-2">
          {d.lines.map((l) => (
            <div key={l} className="rounded-xl border border-slate-200 p-5">
              <p className="font-display text-navy">{l}</p>
            </div>
          ))}
        </div>
      </ProseSection>

      {related.length > 0 && (
        <ProseSection title="Informes de esta división">
          <div className="space-y-3">
            {related.map((r) => (
              <a
                key={r.slug}
                href={`/research/reports/${r.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-5 hover:border-blue"
              >
                <span className="font-display text-navy">{r.title}</span>
                <span className="font-mono text-xs text-slate-500">{r.year}</span>
              </a>
            ))}
          </div>
        </ProseSection>
      )}

      <ProseSection>
        <div className="rounded-2xl bg-slate-50 p-6">
          <h2 className="font-display text-lg text-navy">¿Quieres unirte a esta división?</h2>
          <p className="mt-1 text-sm text-slate-600">
            Los equipos son abiertos a estudiantes de cualquier universidad y carrera.
          </p>
          <Button href="/signup" className="mt-4">Unirme a un equipo →</Button>
        </div>
      </ProseSection>
    </>
  );
}
