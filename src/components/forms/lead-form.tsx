"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { submitLead, type LeadKind } from "@/app/(marketing)/_actions/leads";
import { UniversitySelect } from "./university-select";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue";

const copy: Record<LeadKind, { org: string; message: string; cta: string; done: string }> = {
  chapter: {
    org: "Tu universidad",
    message:
      "Cuéntanos quién eres, si ya tienes equipo (aunque sea una o dos personas más) y qué te gustaría organizar.",
    cta: "Quiero crear el chapter",
    done: "¡Recibido! Te escribiremos para preparar la primera charla en tu universidad.",
  },
  company: {
    org: "Empresa",
    message:
      "¿Cómo os gustaría colaborar? Prácticas u ofertas, patrocinar un reto de Labs o un hackathon, mentoría, jurado en el Demo Day…",
    cta: "Enviar",
    done: "¡Gracias! Te responderemos en unos días.",
  },
};

export function LeadForm({ kind }: { kind: LeadKind }) {
  const [form, setForm] = useState({ name: "", email: "", organization: "", message: "", website: "" });
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [pending, start] = useTransition();
  const c = copy[kind];

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => {
      const res = await submitLead({ kind, ...form, acceptPrivacy });
      if ("error" in res && res.error) setError(res.error);
      else setSent(true);
    });
  }

  if (sent) {
    return (
      <p className="rounded-xl border border-cyan-200 bg-cyan-50 p-5 text-sm text-navy">{c.done}</p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder="Nombre" value={form.name} maxLength={80}
          onChange={(e) => set("name")(e.target.value)} className={inputClass} />
        <input required type="email" placeholder="Email" value={form.email}
          onChange={(e) => set("email")(e.target.value)} className={inputClass} />
      </div>
      {kind === "chapter" ? (
        <UniversitySelect required value={form.organization} onChange={set("organization")} className={inputClass} />
      ) : (
        <input required placeholder={c.org} value={form.organization} maxLength={120}
          onChange={(e) => set("organization")(e.target.value)} className={inputClass} />
      )}
      <textarea required rows={4} placeholder={c.message} value={form.message} maxLength={2000}
        onChange={(e) => set("message")(e.target.value)} className={inputClass} />

      {/* Campo trampa para bots: invisible para personas y lectores de pantalla. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
        value={form.website} onChange={(e) => set("website")(e.target.value)}
        className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <label className="flex items-start gap-2 text-xs text-slate-600">
        <input type="checkbox" required checked={acceptPrivacy}
          onChange={(e) => setAcceptPrivacy(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300" />
        <span>
          Acepto que SSBA use estos datos para responder a mi solicitud, según su{" "}
          <Link href="/legal/privacidad" target="_blank" className="text-blue underline">
            política de privacidad
          </Link>
          .
        </span>
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={pending}
        className="inline-flex h-11 items-center rounded-lg bg-amber px-5 text-sm font-medium text-navy transition hover:opacity-90 disabled:opacity-60">
        {pending ? "Enviando…" : `${c.cta} →`}
      </button>
    </form>
  );
}
