import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { paths } from "@/config/navigation";
import { benefits, whatIsSSBA } from "@/lib/home-content";
import { SpainNetwork } from "@/components/marketing/spain-network";
import { getHomeData, grain, PreviewBar } from "../_shared";

export const metadata: Metadata = { title: "Vista previa · Editorial", robots: { index: false } };

/** Cabecera de sección al estilo revista: número, filete y etiqueta. */
function SectionHead({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-4 border-t border-navy pt-3 font-mono text-xs uppercase tracking-[0.2em] text-navy">
      <span className="text-vermilion">{n}</span>
      <span>{label}</span>
    </div>
  );
}

export default async function Page() {
  const d = await getHomeData();

  return (
    <div className="relative isolate bg-[#f6f3ec] text-navy">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]" style={grain} />

      <PreviewBar current="editorial" />

      {/* Portada */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-navy/20 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-navy/60">
          <span>Spanish Students Blockchain Association</span>
          <span>Curso 2026/2027 · {d.universities} universidades</span>
        </div>

        <h1 className="mt-10 font-display text-[3.2rem] font-bold leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-[7.5rem]">
          Blockchain,
          <br />
          <span className="text-vermilion">desde la universidad.</span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr_0.9fr]">
          <p className="text-xl leading-relaxed text-navy/80 first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-navy">
            {whatIsSSBA}
          </p>
          <div className="flex flex-col justify-between gap-6 border-l border-navy/15 pl-6">
            <p className="text-navy/70">
              Aprende con {d.modules} módulos y {d.tracks} itinerarios, construye en Labs y hackathons,
              investiga en nuestras divisiones y conecta con {d.partners.length} partners.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/signup" className="inline-flex h-12 items-center bg-navy px-6 font-medium text-white transition hover:bg-vermilion">
                Hazte miembro →
              </Link>
              <Link href="/login" className="inline-flex h-12 items-center border-b-2 border-navy px-1 font-medium transition hover:text-vermilion">
                Iniciar sesión
              </Link>
            </div>
          </div>
          <div className="bg-navy p-4">
            <SpainNetwork net={d.net} className="h-auto w-full" />
            <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-white/60">
              Fig. 1 — Presencia SSBA en {d.provinces} provincias
            </p>
          </div>
        </div>
      </section>

      {/* Cifras */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SectionHead n="01" label="En cifras" />
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4">
          {d.achievements.map((a, i) => (
            <div key={a.label} className={`py-6 pr-6 ${i > 0 ? "md:border-l md:border-navy/15 md:pl-6" : ""}`}>
              <p className="font-display text-6xl font-bold tracking-tight lg:text-7xl">{a.value}</p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-navy/60">{a.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tres caminos como índice */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SectionHead n="02" label="Tres caminos" />
        <ol className="mt-4">
          {paths.map((p, i) => (
            <li key={p.key} className="border-b border-navy/15">
              <Link href={p.href} className="group grid items-baseline gap-2 py-7 sm:grid-cols-[5rem_1fr_1.3fr_auto] sm:gap-8">
                <span className="font-mono text-sm text-navy/40">0{i + 1}</span>
                <span className="font-display text-4xl font-semibold tracking-tight transition group-hover:translate-x-2 sm:text-5xl" style={{ color: i === 0 ? "#cf3b1b" : undefined }}>
                  {p.title}
                </span>
                <span className="text-navy/70">{p.blurb}</span>
                <span className="font-mono text-xs uppercase tracking-widest transition group-hover:text-vermilion">Leer →</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Por qué unirse, a dos columnas */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SectionHead n="03" label="Por qué unirse" />
        <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {benefits.map((b, i) => (
            <div key={b.title} className="flex gap-5">
              <span className="font-display text-5xl font-bold leading-none text-navy/15">{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold">{b.title}</h3>
                <p className="mt-2 max-w-sm text-navy/70">{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cita destacada */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <blockquote className="border-l-4 border-vermilion pl-6 sm:pl-10">
          <p className="max-w-4xl font-display text-3xl font-medium leading-snug tracking-tight sm:text-4xl">
            «Quien acude solo a una conferencia se pierde entre miles de personas; una delegación
            SSBA vuelve con contactos, prácticas y la idea de su primer proyecto.»
          </p>
          <footer className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-navy/60">
            — Sobre nuestras delegaciones a eventos
          </footer>
        </blockquote>
      </section>

      {/* Partners en rejilla */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SectionHead n="04" label={`Ecosistema · ${d.partners.length} partners`} />
        <div className="mt-6 grid grid-cols-2 border-l border-t border-navy/15 sm:grid-cols-4 lg:grid-cols-6">
          {d.partners.map((p) => (
            <div key={p.name} className="flex h-28 items-center justify-center border-b border-r border-navy/15 bg-white/50 p-5">
              <Image src={p.logo!} alt={p.name} width={140} height={56} className="max-h-12 w-auto object-contain" />
            </div>
          ))}
        </div>
      </section>

      {/* Cierre */}
      <section className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6">
        <div className="grid items-end gap-8 border-t-4 border-navy pt-10 md:grid-cols-[1.5fr_1fr]">
          <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl">
            ¿Listo para empezar?
          </h2>
          <div>
            <p className="text-navy/70">Únete a SSBA, crea tu Passport y empieza tu recorrido blockchain.</p>
            <Link href="/signup" className="mt-5 inline-flex h-12 items-center bg-vermilion px-6 font-medium text-white transition hover:bg-navy">
              Hazte miembro →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
