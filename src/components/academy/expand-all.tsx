"use client";

import { useState } from "react";

/** Abre o cierra de golpe todos los desplegables del material del curso. */
export function ExpandAll({ target }: { target: string }) {
  const [open, setOpen] = useState(false);

  function toggle() {
    const next = !open;
    document
      .querySelectorAll<HTMLDetailsElement>(`#${target} details[data-collapsible]`)
      .forEach((d) => (d.open = next));
    setOpen(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 transition hover:bg-slate-50 hover:text-navy"
    >
      {open ? "Plegar todo" : "Desplegar todo"}
    </button>
  );
}
