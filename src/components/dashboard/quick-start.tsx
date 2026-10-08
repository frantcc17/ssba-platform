import Link from "next/link";
import { quickStart } from "@/lib/dashboard";

export function QuickStart() {
  return (
    <section>
      <h2 className="mb-4 font-display text-lg font-semibold text-navy">Atajos</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {quickStart.map((q) => (
          <div key={q.title} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-navy">{q.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{q.body}</p>
            <Link href={q.href} className="mt-3 inline-block text-sm text-blue">
              {q.cta} →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
