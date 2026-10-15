import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";
import {
  getChapter,
  getChapterStats,
  nearbyUniversities,
  statusLabel,
  type ChapterStatus,
} from "@/lib/chapters";
import { recurringEvents } from "@/lib/events";
import { universitySlug } from "@/lib/universities";
import { getPresence } from "@/lib/presence";

// Cifras y estado salen de la base de datos (igual que PRESENCE_REVALIDATE).
export const revalidate = 300;

const presentSet = async () => new Set((await getPresence()).shorts);

const intros: Record<ChapterStatus, (name: string) => string> = {
  activo: (n) =>
    `El chapter de SSBA en ${n}: charlas, formación, proyectos y una comunidad de estudiantes blockchain en tu campus.`,
  "en-formacion": (n) =>
    `El chapter de ${n} está arrancando. Es el mejor momento para unirte y formar parte del equipo fundador.`,
  "con-miembros": (n) =>
    `Ya hay estudiantes de ${n} en SSBA, pero todavía no hay chapter oficial. ¿Te animas a montarlo?`,
  "sin-presencia": (n) =>
    `SSBA todavía no ha llegado a ${n}. Sé la primera persona de tu universidad y trae el chapter a tu campus.`,
};

const statusStyle: Record<ChapterStatus, string> = {
  activo: "bg-cyan-500 text-white",
  "en-formacion": "bg-amber text-navy",
  "con-miembros": "bg-cyan-50 text-cyan-700",
  "sin-presencia": "bg-slate-100 text-slate-500",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getChapter(slug, await presentSet());
  if (!c) return { title: "Chapter" };
  return {
    title: `Chapter ${c.uni.short}`,
    description: intros[c.status](c.uni.name),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const present = await presentSet();
  const chapter = getChapter(slug, present);
  if (!chapter) notFound();

  const { uni, status } = chapter;
  const stats = await getChapterStats(chapter);
  const nearby = nearbyUniversities(uni, present);
  const hasChapter = status === "activo" || status === "en-formacion";
  const events = [...recurringEvents].sort((a, b) => a.order - b.order);

  const figures = [
    { value: stats.members, label: "miembros" },
    { value: stats.alumni, label: "alumni" },
    { value: stats.completed, label: "módulos completados" },
    { value: stats.inGroups, label: "en Labs o Research" },
  ];

  return (
    <>
      <PageHeader
        eyebrow={`CHAPTER · ${uni.province.toUpperCase()}`}
        title={uni.name}
        intro={intros[status](uni.short)}
      />

      <ProseSection>
        <div className="flex flex-wrap gap-3 font-mono text-xs">
          <span className={`rounded-full px-3 py-1 ${statusStyle[status]}`}>
            {statusLabel[status]}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">
            {uni.type === "publica" ? "Pública" : "Privada"}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">{uni.province}</span>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {figures.map((f) => (
            <div key={f.label} className="rounded-xl border border-slate-200 p-6 text-center">
              <div className="font-display text-3xl font-bold text-blue">{f.value}</div>
              <div className="mt-1 font-mono text-xs text-slate-500">{f.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/signup" variant="amber">
            {hasChapter ? "Únete al chapter →" : "Hazte miembro →"}
          </Button>
          {!hasChapter && (
            <Button href="/chapters/start" variant="ghost">
              Crear el chapter de {uni.short} →
            </Button>
          )}
        </div>
      </ProseSection>

      <ProseSection title="Charlas del University Tour">
        {stats.talks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <p className="text-slate-600">
              Todavía no hay charlas propuestas para {uni.short}.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Propón una desde tu panel: en cuanto se apuntan 20 personas, se confirma sola.
            </p>
            <Button href="/dashboard/chapters" variant="ghost" className="mt-5">
              Proponer la primera charla →
            </Button>
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              {stats.talks.map((t) => {
                const pct = Math.min(100, Math.round((t.interested / t.minAttendees) * 100));
                return (
                  <article key={t.id} className="rounded-xl border border-slate-200 p-5">
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
                        t.status === "accepted"
                          ? "bg-cyan-500 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {t.status === "accepted" ? "Confirmada" : "Propuesta"}
                    </span>
                    <h3 className="mt-3 font-display text-lg text-navy">{t.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{t.subjects}</p>
                    <div className="mt-4 h-2 overflow-hidden rounded bg-slate-100">
                      <div className="h-full bg-cyan-500" style={{ width: `${pct}%` }} />
                    </div>
                    <p className="mt-2 font-mono text-xs text-slate-500">
                      {t.interested}/{t.minAttendees} apuntados
                    </p>
                  </article>
                );
              })}
            </div>
            <Button href="/dashboard/chapters" variant="ghost" className="mt-6">
              Apuntarme o proponer otra →
            </Button>
          </>
        )}
      </ProseSection>

      <ProseSection title="Delegaciones a eventos">
        <p className="mb-6 max-w-2xl text-slate-600">
          Los miembros del chapter viajan en delegación SSBA a las grandes citas del
          blockchain en Europa. Las plazas se abren en el chapter unas semanas antes.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {events.map((e) => (
            <a
              key={e.slug}
              href={e.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 p-4 transition hover:border-blue"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-600">{e.when}</p>
              <p className="mt-1 font-display text-navy">{e.name}</p>
              <p className="text-xs text-slate-500">{e.city}</p>
            </a>
          ))}
        </div>
      </ProseSection>

      {nearby.length > 0 && (
        <ProseSection title={`Otras universidades en ${uni.province}`}>
          <div className="flex flex-wrap gap-2">
            {nearby.map((n) => (
              <Link
                key={n.short}
                href={`/chapters/${universitySlug(n)}`}
                className={`rounded-full border px-3 py-1.5 text-sm transition hover:border-blue ${
                  n.members ? "border-cyan-300 text-navy" : "border-slate-200 text-slate-500"
                }`}
              >
                {n.members && <span className="mr-1 text-cyan-600">●</span>}
                {n.short}
              </Link>
            ))}
          </div>
        </ProseSection>
      )}
    </>
  );
}
