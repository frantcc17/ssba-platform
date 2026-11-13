import Image from "next/image";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Badge, Card } from "@/components/ui";
import { OurHistory } from "@/components/marketing/our-history";
import { foundingTeam, board20262027, type Seat } from "@/lib/governance";

// Las cifras de «Nuestra historia» siguen la presencia real (como la portada).
export const revalidate = 60;

function SeatCard({ seat, large = false }: { seat: Seat; large?: boolean }) {
  const photo = large ? "h-32 w-32 sm:h-36 sm:w-36" : "h-20 w-20";
  const body = (
    <>
      {seat.photo ? (
        <Image
          src={seat.photo}
          alt={seat.name ?? seat.role}
          width={large ? 288 : 160}
          height={large ? 288 : 160}
          className={`mx-auto ${photo} rounded-full object-cover transition duration-300 group-hover:scale-105`}
        />
      ) : (
        <div className={`mx-auto flex ${photo} items-center justify-center rounded-full bg-slate-100 font-display text-xl text-slate-500`}>
          ?
        </div>
      )}
      <h3 className={`font-display text-navy group-hover:text-blue ${large ? "mt-4 text-lg sm:text-xl" : "mt-3 text-base"}`}>
        {seat.name ?? seat.role}
      </h3>
      <p className={`mt-1 font-mono text-xs text-slate-500 ${seat.name ? "" : "italic"}`}>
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
      <Card className={`h-full text-center ${large ? "p-6 sm:p-8" : ""}`}>{body}</Card>
    </a>
  ) : (
    <Card className={`h-full text-center ${large ? "p-6 sm:p-8" : ""}`}>{body}</Card>
  );
}

function SeatGrid({ seats, large = false }: { seats: Seat[]; large?: boolean }) {
  if (large) {
    // Tarjetas grandes centradas: la última fila incompleta queda en el centro.
    return (
      <div className="flex flex-wrap justify-center gap-6">
        {seats.map((seat, i) => (
          <div
            key={i}
            className={`w-full sm:w-[calc(50%-12px)] ${seats.length === 4 ? "lg:w-[calc(25%-18px)]" : "lg:w-[calc(33.333%-16px)]"}`}
          >
            <SeatCard seat={seat} large />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {seats.map((seat, i) => (
        <SeatCard key={i} seat={seat} />
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="SOBRE SSBA · GOBERNANZA" title="Gobernanza"
        intro="Cómo se organiza y decide la asociación: junta, chapters y comunidad." />
      <ProseSection>
        <p className="text-slate-600">
          SSBA se estructura en una junta nacional y los chapters universitarios.
          Esta sección detallará roles, procesos de decisión y transparencia.
        </p>
      </ProseSection>
      <OurHistory />
      <ProseSection title="Equipo fundador">
        <SeatGrid seats={foundingTeam} large />
      </ProseSection>
      <ProseSection title="Junta 2026/2027">
        <SeatGrid seats={board20262027} large />
      </ProseSection>
    </>
  );
}
