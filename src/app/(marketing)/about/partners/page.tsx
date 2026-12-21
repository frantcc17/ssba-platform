import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { PartnersDirectory } from "@/components/marketing/partners-directory";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { CtaPanel, DossierButton, StatBand } from "@/components/marketing/blocks";
import { Button } from "@/components/ui";
import { buildAchievements } from "@/lib/constants";
import { getPresence, presenceCount } from "@/lib/presence";
import { DOSSIER_PDF, collaborationFormats } from "@/lib/dossier";

// Las cifras siguen la presencia real (como la portada).
export const revalidate = 60;

export default async function Page() {
  const achievements = buildAchievements(presenceCount(await getPresence()));
  return (
    <>
      <PageHeader
        eyebrow="SOBRE SSBA · PARTNERS"
        title="Partners"
        intro="Un modelo de ecosistema: cada partner aporta algo distinto y accede a talento, universidad, research, eventos y marca. Pulsa un logo para ver su ficha."
        actions={
          <>
            <DossierButton href={DOSSIER_PDF} dark />
            <Button href="/about/contact" variant="ghost-dark">
              Hablar con SSBA <span aria-hidden className="arrow-nudge">→</span>
            </Button>
          </>
        }
      />

      <ProseSection wide>
        <StatBand stats={achievements} />
      </ProseSection>

      <ProseSection eyebrow="Ecosistema" title="Quién está con nosotros" wide>
        <PartnersDirectory />
      </ProseSection>

      <ProseSection
        tone="muted"
        eyebrow="Colabora"
        title="Formas de ser partner"
        intro="Cada colaboración se diseña a medida. Estos son los formatos con los que solemos empezar."
        wide
      >
        <FeatureGrid features={collaborationFormats} columns={3} />
      </ProseSection>

      <ProseSection wide>
        <CtaPanel
          eyebrow="Dossier de patrocinio"
          title="Todo lo que necesitas para presentarnos a tu equipo"
          text="Quiénes somos, cifras, formatos de colaboración, partners actuales y contacto, en un PDF de cinco páginas."
          primary={{ label: "Descargar dossier (PDF)", href: DOSSIER_PDF, download: true }}
          secondary={{ label: "Escríbenos", href: "/about/contact" }}
        />
      </ProseSection>
    </>
  );
}
