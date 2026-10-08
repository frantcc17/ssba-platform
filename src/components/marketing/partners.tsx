import Image from "next/image";
import { partners, type Partner } from "@/lib/partners";

function PartnerTile({ p }: { p: Partner }) {
  return (
    <div className="flex h-24 w-48 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 transition hover:border-slate-300 hover:shadow-md">
      {p.logo ? (
        <Image
          src={p.logo}
          alt={p.name}
          width={160}
          height={64}
          className="max-h-14 w-auto object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
        />
      ) : (
        <span className="text-center font-display text-sm font-semibold leading-tight text-slate-500">
          {p.name}
        </span>
      )}
    </div>
  );
}

/**
 * Partners en una cinta infinita: la lista va duplicada y se desplaza la
 * mitad de su ancho, así el bucle no tiene saltos. Se pausa al pasar el ratón
 * o al navegar con teclado; sin animación si el sistema lo pide.
 */
export function Partners() {
  return (
    <section className="py-20">
      <div data-reveal className="mx-auto max-w-5xl px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-vermilion">
          Comunidad · Eventos · Industria
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-navy">Nuestro ecosistema</h2>
        <p className="mt-2 text-sm text-slate-500">
          {partners.length} organizaciones que hacen posible SSBA.
        </p>
      </div>

      <div data-reveal className="marquee marquee-viewport marquee-mask mt-10 overflow-hidden">
        <div className="marquee-track flex w-max animate-marquee gap-5 px-2.5">
          {partners.map((p) => (
            <PartnerTile key={p.name} p={p} />
          ))}
          {/* Copia para el bucle: invisible para lectores de pantalla y teclado. */}
          <div aria-hidden className="flex gap-5" inert>
            {partners.map((p) => (
              <PartnerTile key={`copy-${p.name}`} p={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
