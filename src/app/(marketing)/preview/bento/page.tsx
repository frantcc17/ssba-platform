import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { paths } from "@/config/navigation";
import { Logo } from "@/components/layout/logo";
import { SpainNetwork } from "@/components/marketing/spain-network";
import { RotatingWord } from "@/components/marketing/rotating-word";
import { getHomeData, grain, PreviewBar } from "../_shared";

export const metadata: Metadata = { title: "Vista previa · Bento", robots: { index: false } };

const words = paths.map((p) => ({
  text: p.verb,
  className: { LEARN: "text-vermilion-light", BUILD: "text-violet-light", RESEARCH: "text-cyan" }[p.key],
}));

/** Casilla del bento: borde en degradado de 1 px y fondo navy con brillo superior. */
function Tile({
  children,
  className = "",
  glow,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  glow?: string;
  href?: string;
}) {
  const inner = (
    <div className="relative h-full overflow-hidden rounded-[1.4rem] bg-[#0b1730] p-6 sm:p-7">
      {glow && (
        <span
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-35 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
          style={{ backgroundColor: glow }}
        />
      )}
      <div className="relative h-full">{children}</div>
    </div>
  );
  const shell = `group rounded-[1.5rem] bg-gradient-to-br from-white/25 via-white/5 to-white/10 p-px transition duration-300 hover:-translate-y-0.5 hover:from-white/40 ${className}`;
  return href ? (
    <Link href={href} className={shell}>
      {inner}
    </Link>
  ) : (
    <div className={shell}>{inner}</div>
  );
}

export default async function Page() {
  const d = await getHomeData();
  const [learn, build, research] = paths;

  return (
    <div className="relative isolate overflow-hidden bg-[#050c1c] text-white">
      {/* Retícula de bloques que se desvanece + grano */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="absolute left-1/2 top-0 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-blue/25 blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay" style={grain} />
      </div>

      <PreviewBar current="bento" />

      <section className="mx-auto max-w-6xl px-4 pb-24 pt-4 sm:px-6">
        <div className="grid auto-rows-[minmax(150px,auto)] gap-4 md:grid-cols-4">
          {/* Titular: 3 columnas × 2 filas */}
          <Tile className="md:col-span-3 md:row-span-2" glow="#7c5cff">
            <div className="flex h-full flex-col justify-between gap-8">
              <Logo variant="dark" height={30} href="" />
              <div>
                <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                  La puerta de entrada al blockchain para <RotatingWord words={words} />
                </h1>
                <p className="mt-5 max-w-xl text-lg text-white/65">
                  Estudiantes universitarios de toda España que aprenden, construyen e investigan en
                  blockchain, sea cual sea su carrera.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/signup" className="inline-flex h-12 items-center rounded-xl bg-white px-6 font-medium text-navy transition hover:bg-white/90">
                    Hazte miembro →
                  </Link>
                  <Link href="/login" className="inline-flex h-12 items-center rounded-xl border border-white/15 px-6 text-white/80 transition hover:bg-white/5">
                    Iniciar sesión
                  </Link>
                </div>
              </div>
            </div>
          </Tile>

          {/* Cifra grande */}
          <Tile glow="#cf3b1b">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/50">Universidades</p>
            <p className="mt-3 font-display text-6xl font-bold tracking-tight">{d.universities}</p>
            <p className="mt-2 text-sm text-white/55">con estudiantes SSBA</p>
          </Tile>

          {/* Próximo evento */}
          <Tile glow="#ffb020" href="/dashboard/events">
            <p className="font-mono text-[11px] uppercase tracking-widest text-amber">Próximo evento</p>
            {d.nextEvent ? (
              <>
                <p className="mt-3 font-display text-xl font-semibold leading-tight">{d.nextEvent.title}</p>
                <p className="mt-2 text-sm text-white/60">{d.nextEvent.when}</p>
                <span className="mt-3 inline-block rounded-full bg-amber/15 px-2.5 py-1 font-mono text-[11px] text-amber">
                  {d.nextEvent.relative}
                </span>
              </>
            ) : (
              <p className="mt-3 text-white/60">Muy pronto</p>
            )}
          </Tile>

          {/* Mapa: 2 × 2 */}
          <Tile className="md:col-span-2 md:row-span-2" glow="#57d9e0">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/50">Red SSBA en España</p>
            <SpainNetwork net={d.net} className="mt-2 h-auto w-full" />
            <p className="text-sm text-white/60">{d.provinces} provincias conectadas</p>
          </Tile>

          {/* Academy */}
          <Tile className="md:col-span-2" glow={learn.color} href={learn.href}>
            <div className="flex h-full flex-col justify-between">
              <p className="font-mono text-[11px] uppercase tracking-widest text-vermilion-light">Aprende · Academy</p>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-2xl font-semibold">De cero a certificado</p>
                  <p className="mt-1 text-sm text-white/60">{learn.blurb}</p>
                </div>
                <div className="shrink-0 text-right font-mono text-xs text-white/60">
                  <p><span className="font-display text-3xl font-bold text-white">{d.modules}</span> módulos</p>
                  <p><span className="font-display text-3xl font-bold text-white">{d.tracks}</span> itinerarios</p>
                </div>
              </div>
              {/* Mini ruta de Fundamentals */}
              <div className="mt-5 flex items-center gap-1.5">
                {Array.from({ length: d.modules }, (_, i) => (
                  <span key={i} className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-vermilion-light to-violet-light" style={{ opacity: 0.25 + (i / d.modules) * 0.75 }} />
                ))}
              </div>
            </div>
          </Tile>

          {/* Construye */}
          <Tile glow={build.color} href={build.href}>
            <p className="font-mono text-[11px] uppercase tracking-widest text-violet-light">Construye</p>
            <p className="mt-3 font-display text-xl font-semibold">Labs, hackathons y Demo Day</p>
            <p className="mt-2 text-sm text-white/60">De la idea a un producto real.</p>
          </Tile>

          {/* Investiga */}
          <Tile glow={research.color} href={research.href}>
            <p className="font-mono text-[11px] uppercase tracking-widest text-cyan">Investiga</p>
            <p className="mt-3 font-display text-xl font-semibold">Divisiones e informes</p>
            <p className="mt-2 text-sm text-white/60">Publica y contribuye a la investigación abierta.</p>
          </Tile>

          {/* Passport */}
          <Tile className="md:col-span-2" glow="#3b6bff">
            <div className="flex h-full flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="font-mono text-[11px] uppercase tracking-widest text-white/50">SSBA Passport</p>
                <p className="mt-3 font-display text-2xl font-semibold">Todo lo que haces, verificable</p>
                <p className="mt-1 text-sm text-white/60">Puntos, credenciales y certificados registrados en blockchain.</p>
              </div>
              <div className="relative h-32 w-full rotate-[-4deg] rounded-2xl border border-white/20 bg-gradient-to-br from-blue/60 via-violet/50 to-cyan/40 p-4 shadow-2xl sm:w-52">
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/80">Passport · ejemplo</p>
                <p className="mt-6 font-display text-lg font-bold">Builder</p>
                <p className="font-mono text-xs text-white/80">340 pts · 5 credenciales</p>
              </div>
            </div>
          </Tile>

          {/* Cifras restantes */}
          {d.achievements.slice(1).map((a) => (
            <Tile key={a.label} className="min-h-0">
              <p className="font-display text-4xl font-bold">{a.value}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-white/50">{a.label}</p>
            </Tile>
          ))}

          {/* Llamada final */}
          <Tile className="md:col-span-1" glow="#ff6a45" href="/signup">
            <div className="flex h-full flex-col justify-between">
              <p className="font-display text-xl font-semibold">¿Te unes?</p>
              <p className="mt-6 font-mono text-xs uppercase tracking-wider text-vermilion-light transition group-hover:translate-x-1">
                Hazte miembro →
              </p>
            </div>
          </Tile>

          {/* Partners a lo ancho */}
          <Tile className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/50">Ecosistema · {d.partners.length} partners</p>
            <div className="mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
              <div className="flex w-max animate-marquee gap-3">
                {[...d.partners, ...d.partners].map((p, i) => (
                  <div key={`${p.name}-${i}`} className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl bg-white px-4">
                    <Image src={p.logo!} alt={p.name} width={130} height={48} className="max-h-10 w-auto object-contain" />
                  </div>
                ))}
              </div>
            </div>
          </Tile>
        </div>
      </section>
    </div>
  );
}
