import { PageHeader } from "@/components/marketing/page-header";
import { ChaptersMap } from "@/components/marketing/chapters-map";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";

export default function ChaptersPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONNECT"
        title="Chapters"
        intro="Una red nacional de chapters universitarios. Cada charla del University Tour se convierte en infraestructura local."
      />
      <ChaptersMap />
      <ProseSection title="University Tour 2026/27">
        <p className="text-slate-600">
          Empezamos por Madrid, seguimos por Valencia y después Barcelona, Bilbao,
          Málaga, Sevilla, Salamanca y Alicante. Cada evento capta miembros y organizadores.
        </p>
        <Button href="/chapters/start" className="mt-6">Crear un chapter →</Button>
      </ProseSection>
    </>
  );
}
