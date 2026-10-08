import { toYoutubeEmbedUrl } from "@/lib/youtube";

function VideoFrame({ url, title }: { url: string; title: string }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-200">
      <iframe
        src={toYoutubeEmbedUrl(url)}
        title={title}
        className="h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

/**
 * Vídeos del módulo/itinerario:
 * - `url`: clase propia de SSBA. Si es null, muestra un marcador "en preparación".
 * - `urlEs`: vídeo de apoyo en español (YouTube) sobre el mismo tema, siempre que exista.
 */
export function LessonVideo({
  url,
  urlEs,
  title,
}: {
  url: string | null;
  urlEs?: string | null;
  title: string;
}) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 font-display text-xl font-semibold text-navy">
        Vídeos del módulo
      </h2>

      <div className={urlEs ? "grid gap-6 md:grid-cols-2" : ""}>
        <div>
          {url ? (
            <VideoFrame url={url} title={`Clase SSBA · ${title}`} />
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b6bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </span>
              <p className="mt-3 text-sm font-medium text-navy">Clase SSBA en preparación</p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Este espacio alojará la clase en vídeo propia de «{title}».
              </p>
            </div>
          )}
          <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Clase SSBA
          </p>
        </div>

        {urlEs && (
          <div>
            <VideoFrame url={urlEs} title={`En español · ${title}`} />
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Recomendado · YouTube en español
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
