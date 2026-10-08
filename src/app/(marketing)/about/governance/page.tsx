import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Badge, Card } from "@/components/ui";
import { foundingTeam, board20262027 } from "@/lib/governance";

function SeatGrid({ seats }: { seats: readonly { role: string; scope: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {seats.map((seat, i) => (
        <Card key={i} className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 font-display text-lg text-slate-400">
            ?
          </div>
          <h3 className="mt-3 font-display text-base text-navy">{seat.role}</h3>
          <p className="mt-1 font-mono text-xs italic text-slate-400">Por anunciar</p>
          <Badge className="mt-3">{seat.scope}</Badge>
        </Card>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="ABOUT · GOVERNANCE" title="Gobernanza"
        intro="Cómo se organiza y decide la asociación: junta, chapters y comunidad." />
      <ProseSection>
        <p className="text-slate-600">
          SSBA se estructura en una junta nacional y los chapters universitarios.
          Esta sección detallará roles, procesos de decisión y transparencia.
        </p>
      </ProseSection>
      <ProseSection title="Equipo fundador">
        <SeatGrid seats={foundingTeam} />
      </ProseSection>
      <ProseSection title="Junta 2026/2027">
        <SeatGrid seats={board20262027} />
      </ProseSection>
    </>
  );
}
