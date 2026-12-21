"use client";

import { useEffect, useState } from "react";

/**
 * Interacciones globales de la web pública, en un solo componente para que
 * las secciones sigan siendo Server Components:
 *  - Foco de luz: las tarjetas con `data-spotlight` reciben la posición del
 *    puntero en --mx / --my (estilos en globals.css).
 *  - Botón flotante «Volver arriba» con anillo de progreso de lectura.
 */
export function InteractionLayer() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-spotlight]") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };

    document.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      document.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const visible = progress > 0.12;
  const C = 2 * Math.PI * 20; // circunferencia del anillo (r = 20)

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Volver arriba"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-navy text-white shadow-lg shadow-navy/30 transition duration-300 hover:-translate-y-0.5 hover:bg-navy-2 sm:bottom-8 sm:right-8 ${
        visible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="24" cy="24" r="20" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="2.5" />
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="url(#ssba-progress)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
        />
        <defs>
          <linearGradient id="ssba-progress" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#57d9e0" />
            <stop offset="100%" stopColor="#ff6a45" />
          </linearGradient>
        </defs>
      </svg>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 19V5m0 0-6 6m6-6 6 6" />
      </svg>
    </button>
  );
}
