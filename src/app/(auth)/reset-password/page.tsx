import Link from "next/link";
import type { Metadata } from "next";
import { Logo } from "@/components/layout/logo";
import { ResetPasswordForm } from "./reset-form";

export const metadata: Metadata = { title: "Nueva contraseña" };

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  return (
    <div>
      <div className="mb-6 flex justify-center"><Logo height={30} /></div>
      <h1 className="text-center font-display text-2xl font-semibold text-navy">
        Elige una nueva contraseña
      </h1>
      {token ? (
        <ResetPasswordForm token={token} />
      ) : (
        <p className="mt-4 text-center text-sm text-slate-600">
          Falta el enlace de recuperación.{" "}
          <Link href="/forgot-password" className="text-blue">Pide uno nuevo</Link>.
        </p>
      )}
    </div>
  );
}
