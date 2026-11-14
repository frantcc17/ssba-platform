import Image from "next/image";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { PublicGroupCard } from "@/components/marketing/public-group-card";
import { Button } from "@/components/ui";
import { getPublicGroups, type PublicGroup } from "@/lib/groups";
import { labEcosystems } from "@/lib/labs";

// Los equipos salen de la base de datos; además se refresca al crear/unirse.
export const revalidate = 60;

const JOIN_HREF = "/dashboard/projects";

/** Si la base de datos no responde (p. ej. un build local), la página sale igual. */
async function loadGroups(): Promise<PublicGroup[]> {
  try {
    return await getPublicGroups("project");
  } catch (err) {
    console.error("No se pudieron cargar los grupos de Labs:", err);
    return [];
  }
}

export default async function Page() {
  const groups = await loadGroups();
  const known = new Set(labEcosystems.map((e) => e.slug));
  const others = groups.filter((g) => !known.has(g.category));

  return (
    <>
      <PageHeader eyebrow="CONSTRUYE · LABS" title="SSBA Labs"
        intro="El puente entre Academy y los hackathons: equipos que construyen un proyecto real durante 6–12 semanas con mentoría." />
      <ProseSection title="Cómo funciona">
        <ol className="space-y-3 text-slate-600">
          <li>1 · Se forman equipos de hasta 5 personas y se elige un ecosistema y un reto.</li>
          <li>2 · Sprints semanales con mentores del ecosistema.</li>
          <li>3 · Entrega y presentación en el Demo Day.</li>
        </ol>
      </ProseSection>

      <ProseSection title="Tres ecosistemas">
        <div className="grid gap-4 md:grid-cols-3">
          {labEcosystems.map((e) => {
            const count = groups.filter((g) => g.category === e.slug).length;
            return (
              <a
                key={e.slug}
                href={`#${e.slug}`}
                className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
                style={{ borderTopColor: e.color, borderTopWidth: 3 }}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 p-2" style={{ background: "#fff" }}>
                  <Image src={e.logo} alt={`Logo de ${e.short}`} width={32} height={32} className="h-8 w-8 object-contain" />
                </span>
                <h3 className="mt-4 font-display text-lg text-navy group-hover:text-blue">{e.title}</h3>
                <p className="mt-1 flex-1 text-sm text-slate-600">{e.summary}</p>
                <p className="mt-4 font-mono text-xs text-slate-500">
                  {count === 0 ? "Sin equipos todavía" : count === 1 ? "1 equipo" : `${count} equipos`}
                </p>
              </a>
            );
          })}
        </div>
      </ProseSection>

      {labEcosystems.map((e) => {
        const list = groups.filter((g) => g.category === e.slug);
        return (
          <div key={e.slug} id={e.slug} className="scroll-mt-24">
          <ProseSection>
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 p-1.5" style={{ background: "#fff" }}>
                <Image src={e.logo} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
              </span>
              <h2 className="font-display text-2xl font-semibold text-navy">Equipos · {e.short}</h2>
            </div>
            {list.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center">
                <p className="text-sm text-slate-600">
                  Todavía no hay ningún equipo en {e.title}. ¿Abres el primero?
                </p>
                <Button href={JOIN_HREF} variant="ghost" className="mt-4">Proponer un equipo →</Button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {list.map((g) => (
                  <PublicGroupCard key={g.id} group={g} joinHref={JOIN_HREF} />
                ))}
              </div>
            )}
          </ProseSection>
          </div>
        );
      })}

      {others.length > 0 && (
        <ProseSection title="Otros proyectos">
          <div className="grid gap-4 sm:grid-cols-2">
            {others.map((g) => (
              <PublicGroupCard key={g.id} group={g} joinHref={JOIN_HREF} tag={g.category} />
            ))}
          </div>
        </ProseSection>
      )}

      <ProseSection>
        <div className="rounded-2xl bg-slate-50 p-6">
          <h2 className="font-display text-lg text-navy">¿Tienes una idea?</h2>
          <p className="mt-1 text-sm text-slate-600">
            Cualquier miembro puede proponer un equipo desde su panel o unirse a uno con plazas libres.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href={JOIN_HREF}>Proponer o unirme a un equipo →</Button>
            <Button href="/signup" variant="ghost">Hazte miembro</Button>
          </div>
        </div>
      </ProseSection>
    </>
  );
}
