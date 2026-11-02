import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { HackGallery } from "@/components/marketing/hack-gallery";
export default function Page() {
  return (
    <>
      <PageHeader eyebrow="CONSTRUYE · HACK" title="SSBA Hack"
        intro="Hackathons nacionales junto a asociaciones de IA, programación y finanzas, con un protocolo y una empresa como partners." />
      <ProseSection title="Por qué en conjunto">
        <p className="text-slate-600">
          Al unir varias comunidades tech atraemos a estudiantes que saben programar
          aunque no sepan de blockchain. Así crece la base, no solo el evento.
        </p>
      </ProseSection>
      <ProseSection title="Hackathons en los que hemos participado">
        <p className="mb-6 text-slate-600">
          Haz clic en cada hackathon para ver el vídeo demo, el repositorio, el
          equipo y si se llevaron algún premio.
        </p>
        <HackGallery />
      </ProseSection>
    </>
  );
}
