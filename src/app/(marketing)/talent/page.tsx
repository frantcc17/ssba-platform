import { PageHeader } from "@/components/marketing/page-header";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";

const items = [
  { tag: "STUDENTS", title: "Para estudiantes", text: "Perfil con GitHub, certificados, research y proyectos. Acceso a prácticas y ofertas." },
  { tag: "COMPANIES", title: "Para empresas", text: "Acceso directo a talento blockchain universitario ya formado y con proyectos reales." },
  { tag: "ALUMNI", title: "Fellows & Alumni", text: "Los mejores miembros vuelven como mentores, speakers y recruiters." },
];

export default function TalentPage() {
  return (
    <>
      <PageHeader
        eyebrow="TALENTO"
        title="Del aprendizaje al empleo"
        intro="Todo lo que construyes en SSBA genera talento. Talent Network lo conecta con las empresas del ecosistema."
      />
      <ProseSection>
        <FeatureGrid columns={3} features={items} />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/talent/students" variant="ghost">Soy estudiante →</Button>
          <Button href="/talent/companies" variant="ghost">Soy empresa →</Button>
        </div>
      </ProseSection>
    </>
  );
}
