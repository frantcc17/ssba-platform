import type { BibliographyEntry } from "@/lib/academy";
import { Collapsible } from "@/components/academy/collapsible";

export function Bibliography({ entries }: { entries: BibliographyEntry[] }) {
  return (
    <section className="mt-12 border-t border-slate-200 pt-8">
      <Collapsible title="Bibliografía y fuentes" hint={`${entries.length} fuentes`}>
        <ol className="space-y-3">
          {entries.map((e, i) => (
            <li key={e.url} className="flex gap-3 text-sm">
              <span className="font-mono text-xs text-slate-400">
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
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-slate-400">
          Los enlaces llevan a fuentes primarias y a material formativo de referencia
          (Cyfrin Updraft, Chainlink, Alchemy). Contenido revisado a 2026.
        </p>
      </Collapsible>
    </section>
  );
}
