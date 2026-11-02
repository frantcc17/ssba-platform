import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { CourseCover } from "@/components/academy/course-cover";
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
        <CourseCover kind="course" slug="fundamentals" className="mb-10" />
        <ol className="space-y-3">
          {modules.map((m) => (
            <li key={m.slug}>
              <Link
                href={`/academy/fundamentals/${m.slug}`}
                className="group flex items-center gap-4 rounded-xl border border-slate-200 p-3 pr-5 transition hover:border-blue hover:shadow-sm"
              >
                <CourseCover kind="module" slug={m.slug} rounded="rounded-lg" className="w-28 shrink-0 sm:w-40" />
                <span className="hidden font-display text-2xl font-bold text-vermilion sm:block">
                  {String(m.number).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-lg text-navy group-hover:text-blue">
                    {m.title}
                  </h3>
                  <p className="text-sm text-slate-600">{m.summary}</p>
                </div>
                <span className="hidden font-mono text-xs text-slate-500 sm:block">{m.duration}</span>
              </Link>
            </li>
          ))}
        </ol>
      </ProseSection>
    </>
  );
}
