"use client";

import Image from "next/image";
import { useRef } from "react";
import { partners } from "@/lib/partners";

export function Partners() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) =>
    trackRef.current?.scrollBy({ left: dir * 260, behavior: "smooth" });

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="text-center font-display text-2xl font-semibold text-navy">
        Nuestro ecosistema
      </h2>
      <p className="mt-2 text-center font-mono text-xs uppercase tracking-widest text-slate-400">
        Comunidad · Eventos · Partners
      </p>

      <div className="relative mt-8">
        {/* Flecha izquierda */}
        <button
          type="button"
          aria-label="Anterior"
          onClick={() => scroll(-1)}
          className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-navy shadow-md transition hover:bg-slate-50"
        >
          ‹
        </button>

        {/* Pista con scroll */}
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto scroll-smooth px-12 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {partners.map((p) => (
            <div
              key={p.name}
              className="flex min-w-[200px] shrink-0 snap-start flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6"
            >
              <div className="flex h-16 items-center justify-center">
                {p.logo ? (
                  <Image
                    src={p.logo}
                    alt={p.name}
                    width={200}
                    height={40}
                    style={{ height: "auto" }}
                    className="max-h-12 w-auto object-contain"
                  />
                ) : (
                  <span className="text-center font-display text-lg font-semibold leading-tight text-navy">
                    {p.name}
                  </span>
                )}
              </div>
              <span className="mt-3 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {p.label}
              </span>
            </div>
          ))}
        </div>

        {/* Flecha derecha */}
        <button
          type="button"
          aria-label="Siguiente"
          onClick={() => scroll(1)}
          className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-navy shadow-md transition hover:bg-slate-50"
        >
          ›
        </button>
      </div>
    </section>
  );
}
