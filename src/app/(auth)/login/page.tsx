"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn("credentials", { email, password, redirect: false });
    if (!res || res.error) {
      setLoading(false);
      setError("Credenciales no válidas");
      return;
    }
    // Recarga completa para que el middleware vea la cookie de sesión.
    window.location.assign("/dashboard");
  }

  return (
    <div>
      <div className="mb-6 flex justify-center"><Logo height={30} /></div>
      <h1 className="text-center font-display text-2xl font-semibold text-navy">
        Inicia sesión
      </h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <input
          type="email" required placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue"
        />
        <input
          type="password" required placeholder="Contraseña" value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit" disabled={loading}
          className="w-full rounded-lg bg-blue py-2.5 text-sm font-medium text-white disabled:opacity-60"
        >
          {loading ? "Entrando…" : "Entrar"}
        </button>
      </form>
      <p className="mt-3 text-center text-sm">
        <Link href="/forgot-password" className="text-blue">
          ¿Has olvidado tu contraseña?
        </Link>
      </p>
      <p className="mt-4 text-center text-sm text-slate-500">
        ¿Aún no eres miembro? <Link href="/signup" className="text-blue">Únete</Link>
      </p>
    </div>
  );
}
