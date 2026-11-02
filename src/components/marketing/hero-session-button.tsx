"use client";

import { useSession } from "next-auth/react";
import { Button } from "@/components/ui";

/**
 * Botones del hero con una sola acción principal: «Hazte miembro» para quien
 * visita la web y «Ir a mi panel» para quien ya tiene sesión. La sesión se mira
 * en el cliente para que la Home siga siendo estática.
 */
export function HeroSessionButton() {
  const { status } = useSession();

  if (status === "authenticated") {
    return (
      <Button href="/dashboard" variant="accent">
        Ir a mi panel →
      </Button>
    );
  }
  return (
    <>
      <Button href="/signup" variant="accent">
        Hazte miembro →
      </Button>
      <Button href="/login" variant="ghost-dark">
        Ya soy miembro · Iniciar sesión
      </Button>
    </>
  );
}
