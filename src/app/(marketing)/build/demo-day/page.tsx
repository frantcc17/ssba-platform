import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
export default function Page() {
  return (
    <>
      <PageHeader eyebrow="CONSTRUYE · DEMO DAY" title="Demo Day"
        intro="El escaparate de la comunidad: los equipos de Labs y hackathons presentan sus proyectos ante partners y empresas." />
      <ProseSection>
        <p className="text-slate-600">Un puente directo hacia oportunidades de prácticas y empleo a través de SSBA Talent.</p>
      </ProseSection>
    </>
  );
}
