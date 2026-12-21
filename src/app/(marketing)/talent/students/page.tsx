import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { CheckList } from "@/components/marketing/blocks";
import Link from "next/link";
import { Button } from "@/components/ui";
import { MemberDirectory } from "@/components/members/member-directory";
import { getPublicProfiles } from "@/lib/members";

const steps = [
  {
    title: "Aprende",
    text: "Blockchain Fundamentals e itinerarios de Academy, sin importar tu carrera de origen.",
  },
  {
    title: "Construye",
    text: "Labs, hackathons y Demo Day: pasas de la teoría a un producto real con mentores del ecosistema.",
  },
  {
    title: "Investiga",
    text: "Únete a una división de Research y publica análisis junto a profesores y profesionales.",
  },
  {
    title: "Conecta",
    text: "Eventos, chapters y Talent Network te ponen delante de las empresas que ya conocen SSBA.",
  },
];

// Lee perfiles de la base de datos: se genera en cada visita (y nunca al compilar).
export const dynamic = "force-dynamic";

export default async function Page() {
  const profiles = await getPublicProfiles();

  return (
    <>
      <PageHeader
        eyebrow="TALENTO · ESTUDIANTES"
        title="Para estudiantes"
        intro="Tu recorrido en SSBA se convierte en un perfil que las empresas quieren ver."
        actions={
          <>
            <Button href="/signup" variant="accent">
              Hazte miembro <span aria-hidden className="arrow-nudge">→</span>
            </Button>
            <Button href="#talent-network" variant="ghost-dark">Ver Talent Network</Button>
          </>
        }
      />

      <ProseSection eyebrow="Tu recorrido" title="Cómo te ayudamos a entrar en el sector" wide>
        <p className="text-slate-600">
          Entrar en blockchain sin experiencia previa es difícil si vas solo:
          no sabes por dónde empezar y a las empresas les cuesta confiar en un
          CV sin proyectos. SSBA resuelve las dos cosas a la vez: te da un
          camino estructurado para aprender y construir, y convierte cada paso
          en algo verificable que las empresas del ecosistema pueden ver
          directamente.
        </p>
        <div className="mt-6">
          <FeatureGrid columns={4} features={steps} />
        </div>
      </ProseSection>

      <ProseSection tone="muted" eyebrow="SSBA Passport" title="Tu perfil incluye">
        <CheckList
          items={[
            "Certificados de Academy y credenciales del Passport.",
            "Proyectos de Labs y hackathons con enlace a GitHub.",
            "Participación en research y eventos.",
            "Tu carrera y universidad, visibles para las empresas.",
          ]}
        />
        <p className="mt-4 text-slate-600">
          Todo eso queda recogido en tu SSBA Passport y visible en Talent
          Network, donde las empresas buscan directamente talento formado —
          sin que tengas que empezar de cero en cada proceso de selección.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/academy" variant="ghost">Empezar en Academy →</Button>
          <Button href="/dashboard/passport" variant="ghost">Ver mi Passport →</Button>
        </div>
      </ProseSection>

      <div id="talent-network" className="scroll-mt-24" />
      <ProseSection eyebrow="Talent Network" title="Nuestros estudiantes">
        <p className="mb-6 max-w-2xl text-slate-600">
          Miembros de SSBA que han decidido hacer público su perfil. Pulsa en
          cualquiera para ver su ficha completa: formación, intereses y enlaces
          a sus proyectos.
        </p>
        {profiles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <p className="text-slate-600">Todavía no hay perfiles públicos.</p>
            <p className="mt-1 text-sm text-slate-500">
              ¿Eres miembro? Activa tu perfil público desde tu panel y aparecerás aquí.
            </p>
            <Button href="/dashboard/profile" variant="ghost" className="mt-5">Ir a mi perfil →</Button>
          </div>
        ) : (
          <MemberDirectory members={profiles} />
        )}
        <p className="mt-6 text-sm text-slate-500">
          ¿Eres una empresa y quieres contactar con alguno?{" "}
          <Link href="/talent/companies" className="text-blue">Escríbenos</Link> y te ponemos en contacto.
        </p>
      </ProseSection>
    </>
  );
}
