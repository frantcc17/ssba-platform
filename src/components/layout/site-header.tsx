"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { mainNav } from "@/config/navigation";
import { Button } from "@/components/ui";
import { NavHeader } from "./nav-header";

/** Cabecera de la web pública. */
export function SiteHeader() {
  // Comprobación de sesión en cliente (no en el servidor): así el resto del
  // layout de marketing sigue siendo estático/cacheable para cualquier visitante.
  const { data: session } = useSession();
  const isAuthenticated = !!session;

  return (
    <NavHeader
      nav={mainNav}
      // Los títulos solo despliegan: las secciones no tienen página general.
      sectionPages={false}
      actions={
        isAuthenticated ? (
          // Sesión iniciada: acceso directo al panel. Se mantiene hasta cerrar sesión.
          <Button href="/dashboard" variant="amber" className="hidden sm:inline-flex">
            Ir a mi panel →
          </Button>
        ) : (
          // Visible también en móvil: es la vía rápida para quien ya es miembro.
          <Link href="/login" className="whitespace-nowrap text-sm font-medium text-navy hover:text-blue">
            Iniciar sesión
          </Link>
        )
      }
      mobileFooter={
        <div className="flex flex-wrap gap-3">
          {isAuthenticated ? (
            <Button href="/dashboard" variant="amber">Ir a mi panel →</Button>
          ) : (
            <>
              <Button href="/signup" variant="accent">Hazte miembro</Button>
              <Button href="/login" variant="ghost">Iniciar sesión</Button>
            </>
          )}
        </div>
      }
    />
  );
}
