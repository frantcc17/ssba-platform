import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { CheckList, CtaPanel, StatBand } from "@/components/marketing/blocks";
import { LeadForm } from "@/components/forms/lead-form";
import { buildAchievements } from "@/lib/constants";
import { getPresence, presenceCount } from "@/lib/presence";
import { DOSSIER_PDF, collaborationFormats } from "@/lib/dossier";

// Las cifras siguen la presencia real (como la portada).
export const revalidate = 60;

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

const valueProps = [
  "Talento pre-formado y motivado, filtrado por participación real en la asociación.",
  "Proyectos y research verificables antes de la primera entrevista.",
  "Presencia en universidades de toda España a través de los chapters.",
  "Acceso directo a finalistas de hackathons y equipos de Labs.",
];

export default async function Page() {
  const achievements = buildAchievements(presenceCount(await getPresence()));
  return (
    <>
      <PageHeader
        eyebrow="TALENTO · EMPRESAS"
        title="Para empresas"
        intro="Accede a una cantera de estudiantes blockchain ya formados y con proyectos demostrables."
        actions={
          <>
            <a
              href="#hablemos"
              className="group inline-flex h-11 items-center gap-1.5 rounded-lg bg-white px-5 text-sm font-medium text-navy shadow-lg shadow-black/20 transition hover:-translate-y-px hover:bg-slate-100"
            >
              Hablemos <span aria-hidden className="arrow-nudge">→</span>
            </a>
            <a
              href={DOSSIER_PDF}
              download=""
              className="inline-flex h-11 items-center rounded-lg border border-white/25 px-5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Descargar dossier (PDF)
            </a>
          </>
        }
      />

      <ProseSection
        eyebrow="Propuesta de valor"
        title="No accedéis a un CV más"
        intro="SSBA filtra y forma antes de que el talento llegue a vosotros. Cada miembro pasa por Academy, Labs, Research o hackathons antes de aparecer en Talent Network: conocimiento verificado y proyectos que podéis revisar de antemano."
      >
        <CheckList items={valueProps} />
      </ProseSection>

      <ProseSection wide>
        <StatBand stats={achievements} />
      </ProseSection>

      <ProseSection eyebrow="Formación" title="Qué dominan nuestros estudiantes" wide>
        <FeatureGrid columns={4} features={knowledge} />
      </ProseSection>

      <ProseSection
        tone="muted"
        eyebrow="Colabora"
        title="Cómo colaborar"
        intro="La forma más directa de conocer a los mejores perfiles antes que nadie."
        wide
      >
        <FeatureGrid columns={3} features={collaborationFormats} />
      </ProseSection>

      <ProseSection wide>
        <CtaPanel
          eyebrow="Dossier de patrocinio"
          title="Preséntanos a tu equipo en cinco páginas"
          text="Quiénes somos, cifras, formatos de colaboración, partners actuales y contacto."
          primary={{ label: "Descargar dossier (PDF)", href: DOSSIER_PDF, download: true }}
          secondary={{ label: "Ver SSBA Labs", href: "/build/labs" }}
        />
      </ProseSection>

      <div id="hablemos" className="scroll-mt-24">
        <ProseSection eyebrow="Contacto" title="Hablemos">
          <LeadForm kind="company" />
        </ProseSection>
      </div>
    </>
  );
}
