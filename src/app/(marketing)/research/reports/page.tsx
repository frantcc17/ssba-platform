import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { reports } from "@/lib/research";

const statusColor: Record<string, string> = {
  Publicado: "text-green-600",
  "En preparación": "text-cyan-600",
  Planificado: "text-slate-500",
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="INVESTIGA · INFORMES"
        title="Biblioteca de reports"
        intro="Los informes publicados por las divisiones de SSBA Research, escritos por estudiantes, profesores y profesionales."
      />
      <ProseSection>
        <div className="space-y-3">
          {reports.map((r) => (
            <Link
              key={r.slug}
              href={`/research/reports/${r.slug}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-6 transition hover:border-blue"
            >
              <div>
                <h3 className="font-display text-lg text-navy">{r.title}</h3>
                <p className="mt-1 font-mono text-xs text-slate-500">
                  {r.division} · {r.pages} pág.
                </p>
              </div>
              <div className="text-right">
                <span className={`font-mono text-xs ${statusColor[r.status]}`}>{r.status}</span>
                <p className="font-mono text-sm text-slate-500">{r.year}</p>
              </div>
            </Link>
          ))}
        </div>
      </ProseSection>
    </>
  );
}
