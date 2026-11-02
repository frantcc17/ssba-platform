"use client";

import { useEffect, useState } from "react";

const KEY = "ssba:reading-dark";

/**
 * Modo de lectura oscuro, solo para el material de los cursos. Envuelve el
 * contenido y le aplica `.reading-dark` (globals.css), que redefine la paleta
 * sin tocar las clases del material. La preferencia se recuerda en el navegador.
 */
export function ReadingMode({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      setDark(localStorage.getItem(KEY) === "1");
    } catch {}
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    try {
      if (next) localStorage.setItem(KEY, "1");
      else localStorage.removeItem(KEY);
    } catch {}
  }

  return (
    <div
      className={`transition-colors duration-300 ${
        dark ? "reading-dark -mx-4 rounded-none px-4 py-6 sm:mx-0 sm:rounded-2xl sm:p-6" : ""
      }`}
    >
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={dark}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-600 transition hover:text-navy"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden>
            {dark ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </>
            ) : (
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            )}
          </svg>
          {dark ? "Lectura clara" : "Lectura oscura"}
        </button>
      </div>
      {children}
    </div>
  );
}
