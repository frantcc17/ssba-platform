import { jsonLdString } from "@/lib/structured-data";

/** Inserta datos estructurados (JSON-LD) en la página. Nada si `data` es null. */
export function JsonLd({ data }: { data: unknown }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      // El contenido sale de jsonLdString, que escapa "<" para no poder cerrar la etiqueta.
      dangerouslySetInnerHTML={{ __html: jsonLdString(data) }}
    />
  );
}
