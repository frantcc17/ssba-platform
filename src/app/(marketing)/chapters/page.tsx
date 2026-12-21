import { PageHeader } from "@/components/marketing/page-header";
import { ChaptersMap } from "@/components/marketing/chapters-map";
import { ChapterRanking } from "@/components/marketing/chapter-ranking";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";
import { getPresence } from "@/lib/presence";
import { getPublicTalks, type PublicTalk } from "@/lib/chapter-talks";
import { PublicTalkCard } from "@/components/marketing/public-talk-card";
import { JsonLd } from "@/components/seo/json-ld";
import { talkEventsJsonLd } from "@/lib/structured-data";

// Igual que PRESENCE_REVALIDATE: el mapa se actualiza solo con los miembros nuevos.
export const revalidate = 60;

export default async function ChaptersPage() {
  const presence = await getPresence();
  // Sin base de datos (p. ej. en el build local), la página se muestra sin charlas.
  const talks: PublicTalk[] = await getPublicTalks().catch(() => []);
  return (
    <>
      <JsonLd data={talkEventsJsonLd(talks)} />
      <PageHeader
        eyebrow="CONECTA"
        title="Chapters"
        intro="Una red nacional de chapters universitarios. Cada charla del University Tour se convierte en infraestructura local."
      />
      <ChaptersMap present={presence.shorts} />
      <ChapterRanking />
      <ProseSection title="University Tour 2026/27">
        <p className="text-slate-600">
          Empezamos por Madrid, seguimos por Valencia y después Barcelona, Bilbao,
          Málaga, Sevilla, Salamanca y Alicante. Cada evento capta miembros y organizadores.
        </p>
        <Button href="/chapters/start" className="mt-6">Crear un chapter →</Button>
      </ProseSection>
      {talks.length > 0 && (
        <ProseSection title="Charlas en los chapters">
          <p className="mb-6 max-w-2xl text-slate-600">
            Charlas propuestas por los miembros en cada universidad: las que están en marcha y las que ya se
            celebraron, con su enlace cuando lo hay.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {talks.map((t) => (
              <PublicTalkCard key={t.id} talk={t} showUniversity />
            ))}
          </div>
          <Button href="/dashboard/chapters" variant="ghost" className="mt-6">
            Proponer una charla →
          </Button>
        </ProseSection>
      )}
    </>
  );
}
