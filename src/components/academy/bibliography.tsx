import type { BibliographyEntry } from "@/lib/academy";
import { Collapsible } from "@/components/academy/collapsible";

export function Bibliography({ entries }: { entries: BibliographyEntry[] }) {
  return (
    <section className="mt-12 border-t border-slate-200 pt-8">
      <Collapsible title="Bibliografía y fuentes" hint={`${entries.length} fuentes`}>
        <ol className="space-y-3">
          {entries.map((e, i) => (
            <li key={e.url} className="flex gap-3 text-sm">
              <span className="font-mono text-xs text-slate-500">
                [{String(i + 1).padStart(2, "0")}]
              </span>
              <span className="text-slate-600">
                {e.author} ({e.year}).{" "}
                <a
                  href={e.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue underline decoration-slate-300 underline-offset-2 hover:decoration-blue"
                >
                  {e.title}
                </a>
                . <span className="text-slate-500">{e.publisher}.</span>
                {e.required && (
                  <span className="ml-2 rounded bg-amber/20 px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-navy">
                    Lectura obligatoria
                  </span>
                )}
                {e.tier && (
                  <span className="ml-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Fuente {e.tier}
                  </span>
                )}
                {e.note && <span className="mt-0.5 block text-xs text-slate-500">{e.note}</span>}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-slate-500">
          Los enlaces llevan a fuentes primarias, normativa oficial, trabajos académicos y
          material formativo de referencia. Las cifras de mercado indican siempre su fecha.
        </p>
      </Collapsible>
    </section>
  );
}
