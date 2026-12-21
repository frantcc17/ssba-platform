import Image from "next/image";
import Link from "next/link";
import { galleryPhotos } from "@/lib/gallery";

/**
 * Tira de fotos de comunidad. La primera foto ocupa más espacio; en móvil se
 * desliza en horizontal. No se muestra nada mientras no haya fotos reales.
 */
export function Gallery() {
  if (galleryPhotos.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-vermilion">La comunidad</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy">Así es SSBA en persona</h2>
        </div>
        <Link href="/about/gallery" className="text-sm font-medium text-blue hover:text-navy">
          Ver la galería completa →
        </Link>
      </div>

      <div
        data-reveal
        className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:auto-rows-[200px] md:grid-cols-4 md:overflow-visible"
      >
        {galleryPhotos.slice(0, 7).map((photo, i) => (
          <figure
            key={photo.src}
            className={`group relative h-64 w-72 shrink-0 snap-start overflow-hidden rounded-2xl bg-slate-100 md:h-auto md:w-auto ${
              i === 0 ? "md:col-span-2 md:row-span-2" : ""
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={i === 0 ? "(min-width: 768px) 50vw, 288px" : "(min-width: 768px) 25vw, 288px"}
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-4 pt-10 font-mono text-xs uppercase tracking-wider text-white">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
