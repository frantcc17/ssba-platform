"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not(.is-visible), [data-stagger]:not(.is-visible)";

/**
 * Hace aparecer suavemente los elementos con `data-reveal` (o los hijos de `data-stagger`, uno tras otro) cuando entran en
 * pantalla (estilos en globals.css). Uno solo para todo el sitio público:
 * así las secciones siguen siendo Server Components.
 *
 * También vigila el DOM: el contenido que llega después (navegación entre
 * páginas, streaming tras loading.tsx) se registra solo y nunca se queda oculto.
 */
export function RevealObserver() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(SELECTOR).forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const watched = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (!watched.has(el)) {
          watched.add(el);
          io.observe(el);
        }
      });
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return null;
}
