"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { requestPasswordReset } from "../actions";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await requestPasswordReset(email);
    setLoading(false);
    if ("error" in res && res.error) setError(res.error);
    else setSent(true);
  }

  return (
    <div>
      <div className="mb-6 flex justify-center"><Logo height={30} /></div>
      <h1 className="text-center font-display text-2xl font-semibold text-navy">
        Recupera tu contraseña
      </h1>

      {sent ? (
        <p className="mt-4 text-center text-sm text-slate-600">
          Si hay una cuenta con <strong className="text-navy">{email}</strong>, te
          hemos enviado un enlace para elegir una nueva contraseña. Caduca en 1 hora.
          Revisa también la carpeta de spam.
        </p>
      ) : (
        <>
          <p className="mt-1 text-center text-sm text-slate-500">
            Te enviaremos un enlace a tu email.
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <input
              type="email" required placeholder="Email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit" disabled={loading}
              className="w-full rounded-lg bg-blue py-2.5 text-sm font-medium text-white disabled:opacity-60"
            >
              {loading ? "Enviando…" : "Enviar enlace"}
            </button>
          </form>
        </>
      )}

      <p className="mt-4 text-center text-sm text-slate-500">
        <Link href="/login" className="text-blue">Volver a iniciar sesión</Link>
      </p>
    </div>
  );
}
