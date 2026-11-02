import { PageHeader } from "@/components/marketing/page-header";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";

const items = [
  { tag: "LABS", title: "SSBA Labs", text: "Construye un proyecto real durante 6–12 semanas en equipo." },
  { tag: "HACK", title: "SSBA Hack", text: "Hackathons nacionales con protocolos y empresas del sector." },
  { tag: "DEMO", title: "Demo Day", text: "Presenta lo que has construido ante la comunidad y partners." },
];

const cycle = ["Academy", "Labs", "Hackathon", "Research", "Demo Day", "Talent"];

export default function BuildPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONSTRUYE"
        title="Construye de verdad"
        intro="La teoría se olvida; los proyectos se recuerdan. Aquí pasas de aprender a construir cosas que puedes enseñar."
      />
      <ProseSection>
        <FeatureGrid columns={3} features={items} />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/build/labs" variant="ghost">Labs →</Button>
          <Button href="/build/hackathons" variant="ghost">Hackathons →</Button>
          <Button href="/build/demo-day" variant="ghost">Demo Day →</Button>
        </div>
      </ProseSection>
      <ProseSection title="El ciclo SSBA">
        <div className="flex flex-wrap items-center gap-2">
          {cycle.map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              <span className="rounded-lg bg-navy px-4 py-2 font-mono text-sm text-white">{s}</span>
              {i < cycle.length - 1 && <span className="text-slate-500">→</span>}
            </span>
          ))}
        </div>
        <p className="mt-4 text-slate-600">
          Aprendes, construyes, compites, investigas, presentas y acabas con perfil,
          proyecto y contactos para dar el salto a la industria.
        </p>
      </ProseSection>
    </>
  );
}
