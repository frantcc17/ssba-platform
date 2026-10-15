import { PageHeader } from "@/components/marketing/page-header";
import { ChaptersMap } from "@/components/marketing/chapters-map";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";
import { getPresence } from "@/lib/presence";

// Igual que PRESENCE_REVALIDATE: el mapa se actualiza solo con los miembros nuevos.
export const revalidate = 300;

export default async function ChaptersPage() {
  const presence = await getPresence();
  return (
    <>
      <PageHeader
        eyebrow="CONNECT"
        title="Chapters"
        intro="Una red nacional de chapters universitarios. Cada charla del University Tour se convierte en infraestructura local."
      />
      <ChaptersMap present={presence.shorts} />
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
