import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { legalDocs, getLegalDoc } from "@/lib/legal";

export function generateStaticParams() {
  return legalDocs.map((d) => ({ doc: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ doc: string }>;
}): Promise<Metadata> {
  const { doc } = await params;
  const d = getLegalDoc(doc);
  return { title: d ? d.title : "Legal" };
}

export default async function Page({
  params,
}: {
  params: Promise<{ doc: string }>;
}) {
  const { doc } = await params;
  const d = getLegalDoc(doc);
  if (!d) notFound();

  return (
    <>
      <PageHeader eyebrow={`LEGAL · ${d.title.toUpperCase()}`} title={d.title} intro={`${d.intro} Actualizado: ${d.updated}.`} />
      <ProseSection>
        <p className="mb-8 rounded-lg border border-amber/40 bg-amber/10 px-4 py-3 text-sm text-navy">
          Documento en borrador. Pendiente de revisión por asesoría jurídica antes de su publicación definitiva.
        </p>
        <div className="space-y-8">
          {d.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="mb-2 font-display text-xl font-semibold text-navy">
                {s.heading}
              </h2>
              <p className="text-slate-600">{s.body}</p>
            </div>
          ))}
        </div>
      </ProseSection>
    </>
  );
}
