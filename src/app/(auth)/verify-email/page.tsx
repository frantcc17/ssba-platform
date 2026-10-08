import Link from "next/link";
import type { Metadata } from "next";
import { Logo } from "@/components/layout/logo";
import { verifyEmail } from "@/lib/account";

export const metadata: Metadata = { title: "Confirmar email" };
// Gasta un token de un solo uso: nunca se cachea.
export const dynamic = "force-dynamic";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const ok = token ? await verifyEmail(token) : false;

  return (
    <div className="text-center">
      <div className="mb-6 flex justify-center"><Logo height={30} /></div>
      <h1 className="font-display text-2xl font-semibold text-navy">
        {ok ? "¡Email confirmado!" : "Enlace no válido"}
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        {ok
          ? "Tu cuenta SSBA ya está activa. Ya cuentas como miembro de tu chapter."
          : "El enlace ha caducado o ya se ha usado. Entra en tu panel para pedir uno nuevo."}
      </p>
      <Link
        href="/dashboard"
        className="mt-6 inline-block w-full rounded-lg bg-blue py-2.5 text-sm font-medium text-white"
      >
        Ir a mi panel
      </Link>
    </div>
  );
}
