import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { paths } from "@/config/navigation";
import { buildAchievements } from "@/lib/constants";
import { getPresence, presenceCount, presenceProvinces } from "@/lib/presence";
import { partners, partnerTiers } from "@/lib/partners";
import { recurringEvents } from "@/lib/events";
import { board20262027 } from "@/lib/governance";
import { modules, tracks } from "@/lib/academy";
import { divisions } from "@/lib/research";
import { INSTAGRAM_URL, LINKEDIN_URL, whatIsSSBA } from "@/lib/home-content";
import {
  DOSSIER_EDITION,
  DOSSIER_PDF,
  collaborationFormats,
  partnerBenefits,
} from "@/lib/dossier";

export const metadata: Metadata = {
  title: "Dossier de patrocinio",
  description: "Dossier de patrocinio de SSBA para empresas y partners.",
  robots: { index: false, follow: false },
};

// Las cifras siguen la presencia real, como la portada.
export const revalidate = 60;

const host = siteConfig.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** Una hoja A4. En pantalla se ven como páginas; al imprimir, una por hoja. */
function Sheet({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <section className={`sheet relative overflow-hidden ${dark ? "bg-navy text-white" : "bg-white text-navy"}`}>
      {children}
    </section>
  );
}

function SheetFooter({ page, dark = false }: { page: number; dark?: boolean }) {
  return (
    <div
      className={`absolute inset-x-[16mm] bottom-[10mm] flex items-center justify-between border-t pt-3 font-mono text-[9px] uppercase tracking-[0.18em] ${
        dark ? "border-white/15 text-slate-400" : "border-slate-200 text-slate-400"
      }`}
    >
      <span>SSBA · Dossier de patrocinio · {DOSSIER_EDITION}</span>
      <span>{String(page).padStart(2, "0")}</span>
    </div>
  );
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] ${dark ? "text-cyan" : "text-vermilion"}`}>
      <span className="h-px w-6 bg-current" />
      {children}
    </p>
  );
}

export default async function DossierPage() {
  const presence = await getPresence();
  const achievements = buildAchievements(presenceCount(presence));
  const provinces = presenceProvinces(presence).size;
  const events = [...recurringEvents].sort((a, b) => a.order - b.order);
  const board = board20262027.filter((s) => s.name);
  const tiersInUse = partnerTiers.filter((t) => partners.some((p) => p.tier === t.id));

  return (
    <div className="dossier bg-slate-200 py-8 print:bg-white print:py-0">
      {/* Barra solo en pantalla */}
      <div className="no-print mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-2">
        <p className="text-sm text-slate-600">Vista previa del dossier de patrocinio.</p>
        <a
          href={DOSSIER_PDF}
          download=""
          className="inline-flex h-10 items-center rounded-lg bg-vermilion px-4 text-sm font-medium text-white hover:bg-[#b8331a]"
        >
          Descargar PDF
        </a>
      </div>

      {/* 01 · Portada */}
      <Sheet dark>
        <div aria-hidden className="azulejo-dark absolute inset-0 opacity-70" />
        <div aria-hidden className="absolute -right-24 -top-24 h-[110mm] w-[110mm] rounded-full bg-violet/30 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -left-24 h-[120mm] w-[120mm] rounded-full bg-vermilion/25 blur-3xl" />
        <div className="relative flex h-full flex-col px-[16mm] pb-[16mm] pt-[18mm]">
          <Image src="/logo-white.png" alt="SSBA" width={238} height={50} priority />
          <div className="mt-auto">
            <Eyebrow dark>{DOSSIER_EDITION}</Eyebrow>
            <h1 className="mt-4 font-display text-[46px] font-bold leading-[1.02] tracking-tight">
              Dossier de
              <br />
              patrocinio
            </h1>
            <p className="mt-6 max-w-[130mm] text-[15px] leading-relaxed text-slate-300">
              {siteConfig.title}: la comunidad de estudiantes universitarios de toda España que
              aprende, construye e investiga en blockchain.
            </p>
            <div className="mt-[14mm] grid grid-cols-4 gap-4 border-t border-white/15 pt-6">
              {achievements.map((a, i) => (
                <div key={a.label}>
                  <div
                    className="font-mono text-[30px] font-semibold"
                    style={{ color: ["#ff6a45", "#a48bff", "#57d9e0", "#ffb020"][i % 4] }}
                  >
                    {a.value}
                  </div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">{a.label}</div>
                </div>
              ))}
            </div>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">{host}</p>
          </div>
        </div>
      </Sheet>

      {/* 02 · Quiénes somos */}
      <Sheet>
        <div className="px-[16mm] pt-[18mm]">
          <Eyebrow>Quiénes somos</Eyebrow>
          <h2 className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight">
            La puerta de entrada al blockchain para estudiantes universitarios
          </h2>
          <p className="mt-5 text-[13px] leading-relaxed text-slate-600">{whatIsSSBA}</p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {paths.map((p) => (
              <div key={p.key} className="rounded-2xl p-5" style={{ backgroundColor: p.soft }}>
                <span className="block h-1 w-8 rounded-full" style={{ backgroundColor: p.color }} />
                <h3 className="mt-3 font-display text-[17px] font-semibold">{p.title}</h3>
                <p className="mt-2 text-[11.5px] leading-relaxed text-slate-600">{p.blurb}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-10 font-display text-[18px] font-semibold">SSBA en cifras</h3>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { v: `${presenceCount(presence)}`, l: "universidades con estudiantes SSBA" },
              { v: `${provinces}`, l: "provincias" },
              { v: `${partners.length}`, l: "partners del ecosistema" },
              { v: `${modules.length}`, l: "módulos de Blockchain Fundamentals" },
              { v: `${tracks.length}`, l: "itinerarios especializados" },
              { v: `${divisions.length}`, l: "divisiones de investigación" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-slate-200 p-4">
                <div className="font-mono text-[24px] font-semibold text-blue">{s.v}</div>
                <div className="mt-1 text-[11px] leading-snug text-slate-600">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-slate-50 p-5">
            <p className="text-[12px] leading-relaxed text-slate-700">
              <strong className="font-semibold text-navy">Interdisciplinar por diseño.</strong> En SSBA
              conviven estudiantes de ingeniería, economía, derecho, empresa y ciencias. Antes de llegar
              a las empresas, cada miembro pasa por Academy, Labs, Research o hackathons: no es un CV
              más, es alguien con conocimiento verificado y proyectos que se pueden revisar.
            </p>
          </div>
        </div>
        <SheetFooter page={2} />
      </Sheet>

      {/* 03 · Por qué colaborar */}
      <Sheet>
        <div className="px-[16mm] pt-[18mm]">
          <Eyebrow>Por qué colaborar con SSBA</Eyebrow>
          <h2 className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight">
            Talento, universidad y comunidad en un solo partner
          </h2>

          <ul className="mt-6 grid grid-cols-2 gap-3">
            {partnerBenefits.map((b) => (
              <li key={b} className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 text-[12px] leading-relaxed text-slate-700">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue text-[10px] font-bold text-white">
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-display text-[18px] font-semibold">Formas de colaborar</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {collaborationFormats.map((f, i) => (
              <div key={f.title} className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[11px] text-vermilion">{String(i + 1).padStart(2, "0")}</span>
                  <h4 className="font-display text-[14px] font-semibold">{f.title}</h4>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[11.5px] leading-relaxed text-slate-500">
            Cada colaboración se diseña a medida con el partner, según sus objetivos de talento, marca o
            investigación. Escríbenos y preparamos una propuesta concreta.
          </p>
        </div>
        <SheetFooter page={3} />
      </Sheet>

      {/* 04 · Ecosistema */}
      <Sheet>
        <div className="px-[16mm] pt-[18mm]">
          <Eyebrow>Ecosistema</Eyebrow>
          <h2 className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight">
            Partners que ya confían en SSBA
          </h2>
          <p className="mt-3 text-[12px] text-slate-600">
            Divisiones: {tiersInUse.map((t) => t.title).join(" · ")}.
          </p>

          <div className="mt-6 grid grid-cols-5 gap-3">
            {partners.map((p) => (
              <div key={p.name} className="flex h-[22mm] items-center justify-center rounded-xl border border-slate-200 p-3">
                {p.logo ? (
                  <Image src={p.logo} alt={p.name} width={120} height={48} className="max-h-[14mm] w-auto object-contain" />
                ) : (
                  <span className="text-center font-display text-[11px] font-semibold">{p.name}</span>
                )}
              </div>
            ))}
          </div>

          <h3 className="mt-10 font-display text-[18px] font-semibold">Dónde estamos cada año</h3>
          <p className="mt-1 text-[11.5px] text-slate-600">
            Llevamos delegaciones de estudiantes a las grandes citas del sector en Europa.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-x-6">
            {events.map((e) => (
              <div key={e.slug} className="flex items-baseline justify-between gap-3 border-b border-slate-200 py-2.5">
                <span className="font-display text-[13px] font-semibold">{e.name}</span>
                <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-wider text-slate-500">
                  {e.city} · {e.when}
                </span>
              </div>
            ))}
          </div>
        </div>
        <SheetFooter page={4} />
      </Sheet>

      {/* 05 · Equipo y contacto */}
      <Sheet dark>
        <div aria-hidden className="azulejo-dark absolute inset-0 opacity-60" />
        <div aria-hidden className="absolute -right-24 top-1/3 h-[110mm] w-[110mm] rounded-full bg-blue/30 blur-3xl" />
        <div className="relative px-[16mm] pt-[18mm]">
          <Eyebrow dark>Equipo</Eyebrow>
          <h2 className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight">Junta directiva 2026/27</h2>
          <div className="mt-6 grid grid-cols-4 gap-4">
            {board.map((s) => (
              <div key={s.name}>
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-white/10">
                  {s.photo && <Image src={s.photo} alt={s.name ?? ""} fill sizes="45mm" className="object-cover" />}
                </div>
                <p className="mt-2 font-display text-[12.5px] font-semibold leading-tight">{s.name}</p>
                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                  {s.role}
                  {s.scope ? ` · ${s.scope}` : ""}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-[18mm] rounded-3xl border border-white/15 bg-white/5 p-8">
            <Eyebrow dark>Hablemos</Eyebrow>
            <h3 className="mt-3 font-display text-[26px] font-bold leading-tight">
              Diseñemos juntos vuestra colaboración
            </h3>
            <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 text-[12px]">
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">
                  {siteConfig.contactEmail ? "Email" : "Contacto"}
                </dt>
                <dd className="mt-1 font-medium">{siteConfig.contactEmail ?? `${host}/about/contact`}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">Web</dt>
                <dd className="mt-1 font-medium">{host}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">LinkedIn</dt>
                <dd className="mt-1 font-medium">{LINKEDIN_URL.replace(/^https:\/\/www\./, "").replace(/\/$/, "")}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">Instagram</dt>
                <dd className="mt-1 font-medium">{INSTAGRAM_URL.replace(/^https:\/\/www\./, "").replace(/\/$/, "")}</dd>
              </div>
            </dl>
          </div>
        </div>
        <SheetFooter page={5} dark />
      </Sheet>
    </div>
  );
}
