import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { Button } from "@/components/ui";

const steps = [
  {
    title: "1 · Aprende",
    text: "Blockchain Fundamentals e itinerarios de Academy, sin importar tu carrera de origen.",
  },
  {
    title: "2 · Construye",
    text: "Labs, hackathons y Demo Day: pasas de la teoría a un producto real con mentores del ecosistema.",
  },
  {
    title: "3 · Investiga",
    text: "Únete a una división de Research y publica análisis junto a profesores y profesionales.",
  },
  {
    title: "4 · Conecta",
    text: "Eventos, chapters y Talent Network te ponen delante de las empresas que ya conocen SSBA.",
  },
];

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="TALENT · STUDENTS" title="Para estudiantes"
        intro="Tu recorrido en SSBA se convierte en un perfil que las empresas quieren ver." />

      <ProseSection title="Cómo te ayudamos a entrar en el sector">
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

      <ProseSection title="Tu perfil incluye">
        <ul className="space-y-2 text-slate-600">
          <li>· Certificados de Academy y credenciales del Passport.</li>
          <li>· Proyectos de Labs y hackathons con enlace a GitHub.</li>
          <li>· Participación en research y eventos.</li>
        </ul>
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
    </>
  );
}
