import { Button } from "@/components/ui";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="rounded-3xl bg-navy px-8 py-16 text-center">
        <h2 className="font-display text-3xl font-bold text-white">
          ¿Listo para empezar?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-slate-300">
          Únete a SSBA, crea tu Passport y empieza a construir tu recorrido
          blockchain.
        </p>
        <Button href="/signup" variant="amber" className="mt-8">
          Hazte miembro →
        </Button>
      </div>
    </section>
  );
}
