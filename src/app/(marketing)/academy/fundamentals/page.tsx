import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { modules } from "@/lib/academy";

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="ACADEMY · FUNDAMENTALS"
        title="Blockchain Fundamentals"
        intro="El curso base de SSBA. Ocho módulos que te llevan de cero a construir, sin dar nada por supuesto."
      />
      <ProseSection>
        <ol className="space-y-3">
          {modules.map((m) => (
            <li key={m.slug}>
              <Link
                href={`/academy/fundamentals/${m.slug}`}
                className="group flex items-center gap-4 rounded-xl border border-slate-200 p-5 transition hover:border-blue"
              >
                <span className="font-display text-2xl font-bold text-blue">
                  {String(m.number).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-lg text-navy group-hover:text-blue">
                    {m.title}
                  </h3>
                  <p className="text-sm text-slate-600">{m.summary}</p>
                </div>
                <span className="font-mono text-xs text-slate-400">{m.duration}</span>
              </Link>
            </li>
          ))}
        </ol>
      </ProseSection>
    </>
  );
}
