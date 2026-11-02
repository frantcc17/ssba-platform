import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { Button } from "@/components/ui";
import { LeadForm } from "@/components/forms/lead-form";

const knowledge = [
  {
    title: "Fundamentos sólidos",
    text: "Blockchain, criptografía y economía de protocolos, no solo el titular de moda.",
  },
  {
    title: "DeFi y activos digitales",
    text: "Diseño de AMMs, riesgo en lending, custodia y tokenización de activos reales.",
  },
  {
    title: "Regulación al día",
    text: "MiCA, AML/KYC on-chain y clasificación de tokens: entienden el marco legal europeo.",
  },
  {
    title: "Construcción real",
    text: "Smart contracts y producto shippeado en Labs y hackathons, no solo teoría de curso.",
  },
];

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="TALENTO · EMPRESAS" title="Para empresas"
        intro="Accede a una cantera de estudiantes blockchain ya formados y con proyectos demostrables." />

      <ProseSection title="Nuestra propuesta de valor">
        <p className="text-slate-600">
          SSBA filtra y forma antes de que el talento llegue a vosotros. Cada
          miembro pasa por un itinerario común —Academy, Labs, Research o
          hackathons— antes de aparecer en Talent Network, así que no accedéis
          a un CV más: accedéis a alguien con conocimiento verificado y
          proyectos reales que podéis revisar de antemano.
        </p>
        <ul className="mt-4 space-y-2 text-slate-600">
          <li>· Talento pre-formado y motivado, filtrado por participación real en la asociación.</li>
          <li>· Proyectos y research verificables antes de la primera entrevista.</li>
          <li>· Presencia en universidades de toda España a través de los chapters.</li>
          <li>· Acceso directo a finalistas de hackathons y equipos de Labs.</li>
        </ul>
      </ProseSection>

      <ProseSection title="Qué dominan nuestros estudiantes">
        <FeatureGrid columns={4} features={knowledge} />
      </ProseSection>

      <ProseSection title="Cómo colaborar">
        <p className="text-slate-600">
          Publicad prácticas y ofertas, patrocinad un reto de Labs o un
          hackathon, o venid como mentores/jurado al Demo Day. Es la forma más
          directa de conocer a los finalistas antes que nadie.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href="/build/labs" variant="ghost">Ver SSBA Labs →</Button>
        </div>
      </ProseSection>

      <ProseSection title="Hablemos">
        <LeadForm kind="company" />
      </ProseSection>
    </>
  );
}
