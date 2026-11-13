import { PageHeader } from "@/components/marketing/page-header";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { ProseSection } from "@/components/marketing/prose-section";
import { OurHistory } from "@/components/marketing/our-history";
import { Button } from "@/components/ui";

// Las cifras de «Nuestra historia» siguen la presencia real (como la portada).
export const revalidate = 60;

const pillars = [
  { title: "Academy", text: "Educación y certificaciones." },
  { title: "Labs", text: "Proyectos reales." },
  { title: "Research", text: "Investigación universitaria." },
  { title: "Hack", text: "Hackathons y competiciones." },
  { title: "Chapters", text: "Expansión nacional." },
  { title: "Talent", text: "Prácticas, empleo y networking." },
  { title: "Passport", text: "Reputación y credenciales on-chain." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="SOBRE SSBA"
        title="Spanish Students Blockchain Association"
        intro="Conectamos a los estudiantes universitarios de España interesados en blockchain a través de siete pilares integrados."
      />
      <OurHistory />
      <ProseSection title="Los 7 pilares">
        <FeatureGrid columns={4} features={pillars} />
      </ProseSection>
      <ProseSection title="Más sobre SSBA">
        <div className="flex flex-wrap gap-3">
          <Button href="/about/governance" variant="ghost">Gobernanza →</Button>
          <Button href="/about/partners" variant="ghost">Partners →</Button>
          <Button href="/about/blog" variant="ghost">Blog & Noticias →</Button>
          <Button href="/about/contact" variant="ghost">Contacto →</Button>
        </div>
      </ProseSection>
    </>
  );
}
