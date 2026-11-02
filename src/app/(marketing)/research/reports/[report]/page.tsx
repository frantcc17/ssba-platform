import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";
import { reports, getReport } from "@/lib/research";

export function generateStaticParams() {
  return reports.map((r) => ({ report: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ report: string }>;
}): Promise<Metadata> {
  const { report } = await params;
  const r = getReport(report);
  return { title: r ? r.title : "Informe" };
}

export default async function Page({
  params,
}: {
  params: Promise<{ report: string }>;
}) {
  const { report } = await params;
  const r = getReport(report);
  if (!r) notFound();

  const totalAuthors = r.authors.students + r.authors.professors + r.authors.professionals;

  return (
    <>
      <PageHeader
        eyebrow={`INFORME · ${r.division.toUpperCase()}`}
        title={r.title}
        intro={r.abstract}
      />
      <ProseSection>
        <div className="mb-8 flex flex-wrap gap-3 font-mono text-xs">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">{r.status}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">{r.year}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">{r.pages} páginas</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">{totalAuthors} autores</span>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="mb-4 font-display text-xl font-semibold text-navy">Contenido</h2>
            <ol className="space-y-2">
              {r.sections.map((s, i) => (
                <li
                  key={s}
                  className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm text-navy"
                >
                  <span className="font-mono text-xs text-blue">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="mb-4 font-display text-xl font-semibold text-navy">Autoría</h2>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex justify-between border-b border-slate-100 py-2">
                <span>Estudiantes</span><span className="font-mono text-navy">{r.authors.students}</span>
              </li>
              <li className="flex justify-between border-b border-slate-100 py-2">
                <span>Profesores</span><span className="font-mono text-navy">{r.authors.professors}</span>
              </li>
              <li className="flex justify-between py-2">
                <span>Profesionales</span><span className="font-mono text-navy">{r.authors.professionals}</span>
              </li>
            </ul>
            <Button href="/signup" variant="accent" className="mt-6">
              {r.status === "Publicado" ? "Descargar PDF →" : "Avisadme cuando salga →"}
            </Button>
          </div>
        </div>
      </ProseSection>
    </>
  );
}
