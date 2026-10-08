"use client";

import { useState, useTransition } from "react";
import { resendVerification } from "@/app/(auth)/actions";

/** Aviso en el panel mientras el miembro no haya confirmado su email. */
export function VerifyEmailBanner({ email }: { email: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function resend() {
    start(async () => {
      const res = await resendVerification();
      setMessage(
        "error" in res && res.error ? res.error : `Enviado a ${email}. Revisa también el spam.`,
      );
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-amber/40 bg-amber/15 px-6 py-3 text-sm text-navy">
      <span>
        <strong className="font-medium">Confirma tu email</strong> para activar tu cuenta
        y contar como miembro de tu chapter.
      </span>
      {message ? (
        <span className="text-slate-600">{message}</span>
      ) : (
        <button
          type="button"
          onClick={resend}
          disabled={pending}
          className="font-medium text-blue underline-offset-2 hover:underline disabled:opacity-60"
        >
          {pending ? "Enviando…" : "Reenviar email"}
        </button>
      )}
    </div>
  );
}
