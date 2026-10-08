"use client";

import { useState } from "react";
import Link from "next/link";
import { resetPassword } from "../actions";

export function ResetPasswordForm({ token }: { token: string }) {
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== repeat) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setLoading(true);
    setError(null);
    const res = await resetPassword(token, password);
    setLoading(false);
    if ("error" in res && res.error) setError(res.error);
    else setDone(true);
  }

  if (done) {
    return (
      <div className="mt-4 text-center">
        <p className="text-sm text-slate-600">Contraseña cambiada. Ya puedes entrar con ella.</p>
        <Link
          href="/login"
          className="mt-4 inline-block w-full rounded-lg bg-blue py-2.5 text-sm font-medium text-white"
        >
          Iniciar sesión
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <input
        type="password" required autoComplete="new-password" placeholder="Nueva contraseña"
        value={password} onChange={(e) => setPassword(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue"
      />
      <input
        type="password" required autoComplete="new-password" placeholder="Repite la contraseña"
        value={repeat} onChange={(e) => setRepeat(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue"
      />
      {error && (
        <p className="text-sm text-red-600">
          {error}{" "}
          {error.includes("caducado") && (
            <Link href="/forgot-password" className="text-blue">Pedir otro enlace</Link>
          )}
        </p>
      )}
      <button
        type="submit" disabled={loading}
        className="w-full rounded-lg bg-blue py-2.5 text-sm font-medium text-white disabled:opacity-60"
      >
        {loading ? "Guardando…" : "Cambiar contraseña"}
      </button>
    </form>
  );
}
