"use client";

import Link from "next/link";
import { useEffect } from "react";
import { contactEmailLabel } from "@/config/site";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // TODO: enviar a un servicio de observabilidad (Sentry).
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-cyan-600">Algo ha fallado</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-navy">
        No hemos podido cargar esta página
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        Puedes reintentar o volver al inicio. Si persiste, escríbenos a{" "}
        {contactEmailLabel}.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          onClick={reset}
          className="rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white"
        >
          Reintentar
        </button>
        <Link
          href="/"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-navy"
        >
          Ir al inicio
        </Link>
      </div>
    </main>
  );
}
