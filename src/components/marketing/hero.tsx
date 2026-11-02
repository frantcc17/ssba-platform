import Link from "next/link";
import { paths } from "@/config/navigation";
import { Logo } from "@/components/layout/logo";
import { buildHeroNetwork } from "@/lib/hero-network";
import { getPresence, presenceCount, presenceProvinces } from "@/lib/presence";
import { RotatingWord } from "./rotating-word";
import { SpainNetwork } from "./spain-network";
import { HeroSessionButton } from "./hero-session-button";
import { LiveChain } from "./live-chain";

/** Color de la palabra rotativa de cada pilar, legible sobre navy. */
const wordColor: Record<(typeof paths)[number]["key"], string> = {
  LEARN: "text-vermilion-light",
  BUILD: "text-violet-light",
  RESEARCH: "text-cyan",
};

export async function Hero() {
  const presence = await getPresence();
  const net = buildHeroNetwork(presenceProvinces(presence));
  return (
    <section className="grain relative isolate overflow-hidden bg-navy text-white">
      {/* Fondo: azulejo muy sutil + halos de color */}
      <div aria-hidden className="azulejo-dark absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-vermilion/20 blur-3xl" />
      <div aria-hidden className="absolute -right-32 -top-24 -z-10 h-96 w-96 rounded-full bg-violet/20 blur-3xl" />
      <div aria-hidden className="glow-brand absolute left-[-6rem] top-24 -z-10 h-[28rem] w-[40rem] opacity-70" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div>
          <Logo variant="dark" height={40} href="" priority />

          <h1 className="mt-8 font-display text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            La puerta de entrada al blockchain para{" "}
            <RotatingWord
              words={paths.map((p) => ({ text: p.verb, className: wordColor[p.key] }))}
            />
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-300">
            La comunidad de estudiantes universitarios de toda España que aprende,
            construye e investiga en blockchain, sea cual sea su carrera.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <HeroSessionButton />
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {paths.map((p) => (
              <Link
                key={p.key}
                href={p.href}
                className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs tracking-wider transition hover:border-white/40"
              >
                <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
                {p.title.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative">
          <SpainNetwork net={net} className="mx-auto h-auto w-full max-w-md lg:max-w-none" />
          <p className="mt-2 flex items-center justify-center gap-2 font-mono text-xs text-slate-400 lg:justify-end">
            <span className="h-2 w-2 rounded-full bg-vermilion-light shadow-[0_0_8px_#ff6a45]" />
            Presencia SSBA en {net.memberNodes.length} provincias · {presenceCount(presence)} universidades
          </p>
        </div>
      </div>

      {/* Blockchain en directo */}
      <div className="mx-auto max-w-6xl px-6 pb-12 lg:-mt-8">
        <LiveChain />
      </div>
    </section>
  );
}
