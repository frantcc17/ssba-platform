import Link from "next/link";
import { paths } from "@/config/navigation";

export function Paths() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid gap-4 md:grid-cols-3">
        {paths.map((p) => (
          <Link
            key={p.key}
            href={p.href}
            className="rounded-xl border border-slate-200 p-6 transition hover:shadow-md"
          >
            <span
              className="inline-block rounded px-2 py-1 font-mono text-xs text-white"
              style={{ backgroundColor: p.color }}
            >
              {p.key}
            </span>
            <p className="mt-3 font-display text-lg text-navy">{p.title}</p>
            <p className="mt-1 text-sm text-slate-600">{p.blurb}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
