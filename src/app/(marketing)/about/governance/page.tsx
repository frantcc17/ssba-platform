import Image from "next/image";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Badge, Card } from "@/components/ui";
import { foundingTeam, board20262027, type Seat } from "@/lib/governance";

function SeatCard({ seat }: { seat: Seat }) {
  const body = (
    <>
      {seat.photo ? (
        <Image
          src={seat.photo}
          alt={seat.name ?? seat.role}
          width={112}
          height={112}
          className="mx-auto h-20 w-20 rounded-full object-cover grayscale transition duration-300 group-hover:grayscale-0"
        />
      ) : (
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 font-display text-xl text-slate-400">
          ?
        </div>
      )}
      <h3 className="mt-3 font-display text-base text-navy group-hover:text-blue">
        {seat.name ?? seat.role}
      </h3>
      <p className={`mt-1 font-mono text-xs text-slate-400 ${seat.name ? "" : "italic"}`}>
        {seat.name ? seat.role : "Por anunciar"}
      </p>
      <Badge className="mt-3">{seat.scope}</Badge>
      {seat.linkedin && (
        <span className="mt-3 flex items-center justify-center gap-1 text-xs font-medium text-blue">
          LinkedIn <span aria-hidden>↗</span>
        </span>
      )}
    </>
  );

  return seat.linkedin ? (
    <a
      href={seat.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${seat.name} en LinkedIn`}
      className="group block rounded-xl transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue"
    >
      <Card className="h-full text-center">{body}</Card>
    </a>
  ) : (
    <Card className="text-center">{body}</Card>
  );
}

function SeatGrid({ seats }: { seats: Seat[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {seats.map((seat, i) => (
        <SeatCard key={i} seat={seat} />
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
