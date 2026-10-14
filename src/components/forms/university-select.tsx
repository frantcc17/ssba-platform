"use client";

import { useState } from "react";
import { normalize, universities } from "@/lib/universities";

const OTHER = "__other__";
const sorted = [...universities].sort((a, b) => a.name.localeCompare(b.name, "es"));

/** Nombre oficial de la universidad que coincide con un texto libre ("UCM", "complutense"...), si la hay. */
function match(value: string) {
  const v = normalize(value);
  if (!v) return null;
  return sorted.find((u) => normalize(u.name) === v || normalize(u.short) === v) ?? null;
}

/**
 * Selector de universidad (lista oficial) con opción "Otra" en texto libre.
 * Guarda el nombre oficial: así cada miembro cuenta en su chapter.
 */
export function UniversitySelect({
  value,
  onChange,
  required = false,
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  className?: string;
}) {
  const known = match(value);
  // "Otra" se deriva del valor (no solo del estado inicial): si el valor cambia
  // desde fuera —p. ej. al recargar el perfil— el selector lo refleja.
  const [otherMode, setOtherMode] = useState(false);
  const other = otherMode || (!!value && !known);

  return (
    <div className="space-y-2">
      <select
        required={required}
        value={other ? OTHER : (known?.name ?? "")}
        onChange={(e) => {
          if (e.target.value === OTHER) {
            setOtherMode(true);
            onChange("");
          } else {
            setOtherMode(false);
            onChange(e.target.value);
          }
        }}
        className={className}
      >
        <option value="">Universidad…</option>
        {sorted.map((u) => (
          <option key={u.short} value={u.name}>
            {u.name} ({u.short})
          </option>
        ))}
        <option value={OTHER}>Otra universidad…</option>
      </select>
      {other && (
        <input
          required={required}
          placeholder="Escribe el nombre de tu universidad"
          value={value}
          maxLength={120}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => {
            // Si lo escrito es una universidad de la lista ("UCM"), se guarda el nombre oficial.
            const m = match(value);
            if (m) {
              setOtherMode(false);
              onChange(m.name);
            }
          }}
          className={className}
        />
      )}
    </div>
  );
}
