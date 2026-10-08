"use client";

import { useEffect } from "react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-10 text-center">
      <h1 className="font-display text-xl font-semibold text-navy">
        Error en el panel
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        No se ha podido cargar esta sección.
      </p>
      <button
        onClick={reset}
        className="mt-5 rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white"
      >
        Reintentar
      </button>
    </div>
  );
}
