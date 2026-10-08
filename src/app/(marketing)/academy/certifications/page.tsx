import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Card } from "@/components/ui";
import { certifications } from "@/lib/academy";

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="ACADEMY · CERTIFICATES"
        title="Certificaciones"
        intro="No es 'asistí a una charla'. Son credenciales verificables, con puntos que suman a tu Passport."
      />
      <ProseSection title="Certificados">
        <div className="grid gap-4 md:grid-cols-3">
          {certifications.map((c) => (
            <Card key={c.slug}>
              <h3 className="font-display text-lg text-navy">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.requirement}</p>
              <p className="mt-3 font-mono text-xs text-cyan-600">+{c.points} pts Passport</p>
            </Card>
          ))}
        </div>
      </ProseSection>
      <ProseSection title="Co-certificaciones con partners">
        <p className="text-slate-600">
          Determinados módulos podrán co-certificarse con partners de educación,
          industria o protocolos, dándoles más valor de cara al sector.
        </p>
      </ProseSection>
    </>
  );
}
