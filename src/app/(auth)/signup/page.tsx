"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { signUp } from "../actions";

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", university: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function set(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // 1 · Crear el usuario en la base de datos (server action).
    const created = await signUp(form);
    if ("error" in created && created.error) {
      setLoading(false);
      setError(created.error);
      return;
    }

    // 2 · Iniciar sesión con las credenciales recién creadas.
    const res = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });
    if (!res || res.error) {
      setLoading(false);
      setError("Cuenta creada, pero no se pudo iniciar sesión. Prueba a entrar manualmente.");
      return;
    }
    // Recarga completa para que el middleware vea la cookie de sesión recién creada.
    // El panel muestra el aviso de "confirma tu email".
    window.location.assign("/dashboard");
  }

  return (
    <div>
      <div className="mb-6 flex justify-center"><Logo height={30} /></div>
      <h1 className="text-center font-display text-2xl font-semibold text-navy">
        Hazte miembro
      </h1>
      <p className="mt-1 text-center text-sm text-slate-500">
        Crea tu cuenta y tu SSBA Passport.
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <input required placeholder="Nombre" value={form.name}
          onChange={(e) => set("name", e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue" />
        <input required type="email" placeholder="Email" value={form.email}
          onChange={(e) => set("email", e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue" />
        <input required placeholder="Universidad" value={form.university}
          onChange={(e) => set("university", e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue" />
        <input required type="password" placeholder="Contraseña" value={form.password}
          onChange={(e) => set("password", e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={loading}
          className="w-full rounded-lg bg-amber py-2.5 text-sm font-medium text-navy disabled:opacity-60">
          {loading ? "Creando…" : "Crear cuenta"}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-500">
        ¿Ya tienes cuenta? <Link href="/login" className="text-blue">Inicia sesión</Link>
      </p>
    </div>
  );
}
