import { paths } from "@/config/navigation";
import { Button } from "@/components/ui";
import { Logo } from "@/components/layout/logo";

export function Hero() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24 text-center">
      <div className="flex justify-center">
        <Logo height={72} href="" priority />
      </div>
      <h1 className="mt-10 font-display text-5xl font-bold leading-tight text-navy">
        La puerta de entrada al blockchain para estudiantes universitarios en
        España
      </h1>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {paths.map((p) => (
          <Button key={p.key} href={p.href} variant="ghost">
            {p.key} →
          </Button>
        ))}
      </div>

      <div className="mt-6">
        <Button href="/signup" variant="amber">
          Hazte miembro →
        </Button>
      </div>
    </section>
  );
}
