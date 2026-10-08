import { EmptyState } from "@/components/dashboard/empty-state";

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 font-display text-2xl font-semibold text-navy">Oportunidades</h1>
      <EmptyState
        title="Sin oportunidades por ahora"
        body="Completa tu perfil para recibir prácticas y ofertas de nuestros partners."
        cta="Completar perfil"
        href="/dashboard"
      />
    </div>
  );
}
