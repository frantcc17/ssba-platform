import Image from "next/image";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Card } from "@/components/ui";
import { certifications } from "@/lib/academy";

const SMART_DEGREES_URL = "https://smartdegrees.es";

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="ACADEMY · CERTIFICACIONES"
        title="Certificaciones"
        intro="No es 'asistí a una charla'. Son credenciales verificables, con puntos que suman a tu Passport."
      />

      {/* Anuncio de la colaboración con Smart Degrees */}
      <section data-reveal className="mx-auto max-w-5xl px-6 pt-14">
        <div className="grain relative overflow-hidden rounded-2xl bg-navy p-8 text-white md:p-10">
          <div className="azulejo-dark pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <span className="inline-flex rounded-full bg-amber px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">
                Nuevo · SSBA × Smart Degrees
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold md:text-3xl">
                Tus certificados de SSBA Academy, registrados en blockchain
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/80">
                Colaboramos con Smart Degrees, la startup española con la que la Universidad
                Carlos III de Madrid emitió en 2018 sus primeros títulos certificados en
                blockchain. Empezamos por el certificado{" "}
                <strong className="text-white">SSBA Blockchain Fundamentals</strong>: quien lo
                obtenga recibirá una credencial registrada en blockchain que cualquier empresa o
                universidad podrá verificar al instante, sin tener que pedirnos confirmación.
              </p>
              <a
                href={SMART_DEGREES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-medium text-navy transition hover:bg-white/90"
              >
                Conoce Smart Degrees <span aria-hidden>↗</span>
              </a>
            </div>
            <div className="flex h-28 w-48 items-center justify-center rounded-xl bg-white p-4">
              <Image
                src="/partners/smart-degrees.png"
                alt="Smart Degrees"
                width={160}
                height={64}
                className="max-h-16 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <ProseSection title="Certificados">
        <div className="grid gap-4 md:grid-cols-3">
          {certifications.map((c) => (
            <Card key={c.slug} className="flex flex-col">
              <h3 className="font-display text-lg text-navy">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-600">{c.requirement}</p>
              <p className="mt-3 font-mono text-xs text-cyan-600">+{c.points} pts Passport</p>
              <p
                className={`mt-3 rounded-lg px-3 py-1.5 text-xs ${
                  c.onChain ? "bg-cyan-50 font-medium text-cyan-700" : "bg-slate-50 text-slate-500"
                }`}
              >
                {c.onChain
                  ? "Registro en blockchain con Smart Degrees"
                  : "Registro en blockchain: próximamente"}
              </p>
            </Card>
          ))}
        </div>
      </ProseSection>

      <ProseSection title="Cómo se obtiene un certificado">
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            {
              t: "Estudia el material",
              d: "Cada lección incluye explicación, ejemplo resuelto, práctica sobre la cadena real y errores frecuentes.",
            },
            {
              t: "Supera la evaluación",
              d: "Un examen por módulo (aprobado con el 70 %) y, en los itinerarios, un proyecto final evaluado con rúbrica.",
            },
            {
              t: "Recibe tu credencial",
              d: "Suma puntos a tu Passport y, en los certificados incluidos, se registra en blockchain con Smart Degrees.",
            },
          ].map((s, i) => (
            <li key={s.t} className="rounded-xl border border-slate-200 p-5">
              <span className="font-mono text-xs text-blue">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-1 font-display text-base font-semibold text-navy">{s.t}</h3>
              <p className="mt-1 text-sm text-slate-600">{s.d}</p>
            </li>
          ))}
        </ol>
      </ProseSection>

      <ProseSection title="Co-certificaciones con partners">
        <p className="text-slate-600">
          Smart Degrees es nuestro primer partner de certificación. Determinados módulos e
          itinerarios podrán co-certificarse además con partners de educación, industria o
          protocolos, dándoles más valor de cara al sector.
        </p>
      </ProseSection>
    </>
  );
}
