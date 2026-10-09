"use client";

import { useSession } from "next-auth/react";
import { Button } from "@/components/ui";

/**
 * Botón secundario del hero: "Iniciar sesión" para quien ya es miembro, o
 * "Ir a mi panel" si ya tiene la sesión abierta. La sesión se mira en el
 * cliente para que la Home siga siendo estática.
 */
export function HeroSessionButton() {
  const { status } = useSession();

  if (status === "authenticated") {
    return (
      <Button href="/dashboard" variant="ghost-dark">
        Ir a mi panel →
      </Button>
    );
  }
  return (
    <Button href="/login" variant="ghost-dark">
      Ya soy miembro · Iniciar sesión
    </Button>
  );
}
