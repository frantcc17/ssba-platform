import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
export default function Page() {
  return (
    <>
      <PageHeader eyebrow="CONSTRUYE · LABS" title="SSBA Labs"
        intro="El puente entre Academy y los hackathons: equipos que construyen un proyecto real durante 6–12 semanas con mentoría." />
      <ProseSection title="Cómo funciona">
        <ol className="space-y-3 text-slate-600">
          <li>1 · Se forman equipos y se elige un reto.</li>
          <li>2 · Sprints semanales con mentores del ecosistema.</li>
          <li>3 · Entrega y presentación en el Demo Day.</li>
        </ol>
      </ProseSection>
    </>
  );
}
