import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="CHAPTERS · START" title="Crea un chapter"
        intro="Lleva SSBA a tu universidad. Te damos la marca, el contenido y la red; tú pones el equipo local." />
      <ProseSection title="El embudo">
        <ol className="space-y-3 text-slate-600">
          <li>1 · Organizamos una charla en tu universidad (~80 asistentes).</li>
          <li>2 · De ahí salen los primeros miembros SSBA.</li>
          <li>3 · Un grupo pequeño se anima a organizar actividades.</li>
          <li>4 · Nace el chapter oficial.</li>
        </ol>
        <Button href="/signup" variant="amber" className="mt-6">Quiero empezar →</Button>
      </ProseSection>
    </>
  );
}
