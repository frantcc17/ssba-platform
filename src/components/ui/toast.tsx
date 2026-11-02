"use client";

import { useEffect, useState } from "react";

const EVENT = "ssba-toast";
const DURATION_MS = 3500;

type Toast = { id: number; message: string };

/** Muestra un aviso breve de confirmación («¡Hecho! +10 pts»). Desde cualquier componente cliente. */
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: message }));
}

/** Contenedor de avisos: va una vez en el layout. Queda encima de la barra de pestañas en móvil. */
export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    let next = 0;
    function onToast(e: Event) {
      const id = ++next;
      setToasts((t) => [...t.slice(-2), { id, message: (e as CustomEvent<string>).detail }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), DURATION_MS);
    }
    window.addEventListener(EVENT, onToast);
    return () => window.removeEventListener(EVENT, onToast);
  }, []);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[60] flex flex-col items-center gap-2 px-4 lg:bottom-6"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="pointer-events-auto flex max-w-sm items-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-medium text-white shadow-xl animate-menu-in"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-[11px]" aria-hidden>
            ✓
          </span>
          {t.message}
        </div>
      ))}
    </div>
  );
}
