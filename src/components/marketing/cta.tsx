import { Button } from "@/components/ui";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div data-reveal className="grain relative isolate overflow-hidden rounded-3xl bg-navy px-8 py-16 text-center">
        <div aria-hidden className="azulejo-dark absolute inset-0 -z-10" />
        <div aria-hidden className="glow-brand absolute left-1/2 top-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 -translate-y-1/2 opacity-70" />
        <div aria-hidden className="absolute -bottom-24 left-1/2 -z-10 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-vermilion/20 blur-3xl" />
        <h2 className="font-display text-3xl font-bold text-white">
          ¿Listo para empezar?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-slate-300">
          Únete a SSBA, crea tu Passport y empieza a construir tu recorrido
          blockchain.
        </p>
        <Button href="/signup" variant="accent" className="mt-8">
          Hazte miembro →
        </Button>
      </div>
    </section>
  );
}
