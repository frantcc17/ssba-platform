import Link from "next/link";
import { LinkedInFeed } from "./linkedin-feed";

/** «Últimas noticias» de la portada: el feed de LinkedIn de la asociación. */
export function LatestNews() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-vermilion">Desde LinkedIn</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy">Últimas noticias</h2>
        </div>
        <Link href="/about/blog" className="text-sm text-blue">
          Blog & Noticias →
        </Link>
      </div>
      <LinkedInFeed />
    </section>
  );
}
