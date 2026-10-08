"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 2600;

/**
 * Palabra que va rotando dentro del titular. Todas las palabras ocupan la
 * misma celda (inline-grid), así el titular no "salta" al cambiar de ancho.
 * Para lectores de pantalla se lee la frase completa una sola vez.
 */
export function RotatingWord({ words }: { words: { text: string; className: string }[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <>
      <span className="sr-only">{words.map((w) => w.text).join(", ")}</span>
      <span aria-hidden="true" className="inline-grid">
        {words.map((w, i) => (
          <span
            key={i === index ? `on-${w.text}-${index}` : w.text}
            className={`col-start-1 row-start-1 ${w.className} ${
              i === index ? "word-in" : "invisible"
            }`}
          >
            {w.text}
          </span>
        ))}
      </span>
    </>
  );
}
