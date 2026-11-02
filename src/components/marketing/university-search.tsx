"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { normalize, universities, universitySlug } from "@/lib/universities";

/** «Busca tu universidad»: por nombre, siglas o provincia, y enlaza a su chapter. */
export function UniversitySearch({ present }: { present: Set<string> }) {
  const [query, setQuery] = useState("");
  const id = useId();

  const results = useMemo(() => {
    const q = normalize(query);
    if (q.length < 2) return [];
    return universities
      .filter((u) => [u.name, u.short, u.province].some((t) => normalize(t).includes(q)))
      .slice(0, 8);
  }, [query]);

  return (
    <div className="mt-6 max-w-xl">
      <label htmlFor={id} className="font-display text-base font-semibold text-navy">
        Busca tu universidad
      </label>
      <div className="relative mt-2">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
          aria-hidden
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          id={id}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nombre, siglas o provincia (p. ej., UC3M o Sevilla)"
          autoComplete="off"
          className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-[15px] text-navy placeholder:text-slate-500 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20"
        />
      </div>

      {normalize(query).length >= 2 && (
        <ul className="mt-2 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white" aria-live="polite">
          {results.length === 0 ? (
            <li className="p-4 text-sm text-slate-500">
              No la encontramos.{" "}
              <Link href="/chapters/start" className="text-blue">
                Propón un chapter →
              </Link>
            </li>
          ) : (
            results.map((u) => (
              <li key={u.short}>
                <Link
                  href={`/chapters/${universitySlug(u)}`}
                  className="flex min-h-12 items-center gap-3 px-4 py-2.5 transition hover:bg-slate-50"
                >
                  <span className="w-16 shrink-0 font-mono text-xs font-semibold text-blue">{u.short}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-navy">{u.name}</span>
                    <span className="block text-xs text-slate-500">{u.province}</span>
                  </span>
                  {present.has(u.short) && (
                    <span className="shrink-0 rounded-full bg-cyan-50 px-2 py-0.5 font-mono text-[11px] text-cyan-700">
                      SSBA
                    </span>
                  )}
                </Link>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
