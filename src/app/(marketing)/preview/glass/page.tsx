import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { paths } from "@/config/navigation";
import { benefits } from "@/lib/home-content";
import { Logo } from "@/components/layout/logo";
import { SpainNetwork } from "@/components/marketing/spain-network";
import { RotatingWord } from "@/components/marketing/rotating-word";
import { getHomeData, grain, PreviewBar } from "../_shared";

export const metadata: Metadata = { title: "Vista previa · Glass", robots: { index: false } };

const glass =
  "border border-white/15 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_60px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl";

const words = paths.map((p) => ({
  text: p.verb,
  className: { LEARN: "text-vermilion-light", BUILD: "text-violet-light", RESEARCH: "text-cyan" }[p.key],
}));

export default async function Page() {
  const d = await getHomeData();

  return (
    <div className="relative isolate overflow-hidden bg-[#070f22] text-white">
      {/* Auroras de color que el cristal desenfoca */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-20 h-[34rem] w-[34rem] rounded-full bg-vermilion/40 blur-[120px]" />
        <div className="absolute right-[-10rem] top-[-6rem] h-[38rem] w-[38rem] rounded-full bg-violet/45 blur-[130px]" />
        <div className="absolute left-1/3 top-[55rem] h-[30rem] w-[30rem] rounded-full bg-cyan/25 blur-[120px]" />
        <div className="absolute right-0 top-[95rem] h-[30rem] w-[36rem] rounded-full bg-blue/35 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.09] mix-blend-overlay" style={grain} />
      </div>

      <PreviewBar current="glass" />

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
        <div className={`rounded-3xl p-7 sm:p-10 ${glass}`}>
          <Logo variant="dark" height={34} href="" />
          <h1 className="mt-8 font-display text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
            La puerta de entrada al blockchain para <RotatingWord words={words} />
          </h1>
          <p className="mt-5 max-w-lg text-lg text-white/70">
            La comunidad de estudiantes universitarios de toda España que aprende, construye e
            investiga en blockchain, sea cual sea su carrera.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="inline-flex h-12 items-center rounded-xl bg-gradient-to-r from-vermilion to-vermilion-light px-6 font-medium shadow-[0_8px_30px_-6px_rgba(255,106,69,0.7)] transition hover:brightness-110"
            >
              Hazte miembro →
            </Link>
            <Link
              href="/login"
              className="inline-flex h-12 items-center rounded-xl border border-white/20 bg-white/5 px-6 text-white/90 backdrop-blur transition hover:bg-white/10"
            >
              Iniciar sesión
            </Link>
          </div>
        </div>

        <div className={`rounded-3xl p-5 ${glass}`}>
          <SpainNetwork net={d.net} className="h-auto w-full" />
          <p className="mt-2 flex items-center justify-center gap-2 font-mono text-xs text-white/60">
            <span className="h-2 w-2 rounded-full bg-vermilion-light shadow-[0_0_10px_#ff6a45]" />
            Presencia en {d.provinces} provincias · {d.universities} universidades
          </p>
        </div>
      </section>

      {/* Cifras */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {d.achievements.map((a) => (
            <div key={a.label} className={`rounded-2xl p-6 text-center ${glass}`}>
              <div className="bg-gradient-to-b from-white to-white/60 bg-clip-text font-display text-4xl font-bold text-transparent sm:text-5xl">
                {a.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-white/60">{a.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Tres caminos */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="text-center font-mono text-xs uppercase tracking-widest text-cyan">Tres caminos</p>
        <h2 className="mt-2 text-center font-display text-3xl font-semibold sm:text-4xl">
          Aprende, construye e investiga
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {paths.map((p) => (
            <Link key={p.key} href={p.href} className={`group relative overflow-hidden rounded-3xl p-7 transition hover:-translate-y-1 ${glass}`}>
              <span
                aria-hidden
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-50 blur-3xl transition group-hover:opacity-80"
                style={{ backgroundColor: p.color }}
              />
              <span
                className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 font-display text-lg font-bold"
                style={{ color: p.color }}
              >
                {p.title[0]}
              </span>
              <h3 className="relative mt-6 font-display text-2xl font-semibold">{p.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-white/70">{p.blurb}</p>
              <span className="relative mt-6 inline-block font-mono text-xs uppercase tracking-wider text-white/80 transition group-hover:translate-x-1">
                Explorar →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Por qué unirse */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className={`grid gap-8 rounded-3xl p-8 sm:p-10 md:grid-cols-[1fr_1.4fr] ${glass}`}>
          <div>
            <h2 className="font-display text-3xl font-semibold">¿Por qué unirse?</h2>
            <p className="mt-3 text-white/70">
              {d.modules} módulos, {d.tracks} itinerarios, eventos partner y una comunidad en {d.universities} universidades.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="font-medium">{b.title}</p>
                <p className="mt-1 text-sm text-white/65">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20">
        <h2 className="text-center font-display text-3xl font-semibold">Nuestro ecosistema</h2>
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-4 px-4">
            {[...d.partners, ...d.partners].map((p, i) => (
              <div key={`${p.name}-${i}`} className={`flex h-24 w-48 shrink-0 items-center justify-center rounded-2xl px-5 ${glass}`}>
                <div className="flex h-16 w-full items-center justify-center rounded-xl bg-white/90 px-3">
                  <Image src={p.logo!} alt={p.name} width={140} height={56} className="max-h-11 w-auto object-contain" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <div className={`relative overflow-hidden rounded-[2rem] px-8 py-16 text-center ${glass}`}>
          <div aria-hidden className="absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-vermilion/40 blur-3xl" />
          <h2 className="relative font-display text-3xl font-bold sm:text-4xl">¿Listo para empezar?</h2>
          <p className="relative mx-auto mt-3 max-w-md text-white/70">
            Únete a SSBA, crea tu Passport y empieza a construir tu recorrido blockchain.
          </p>
          <Link
            href="/signup"
            className="relative mt-8 inline-flex h-12 items-center rounded-xl bg-white px-6 font-medium text-navy transition hover:bg-white/90"
          >
            Hazte miembro →
          </Link>
        </div>
      </section>
    </div>
  );
}
