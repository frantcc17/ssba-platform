"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Lecciones/etapas marcadas como leídas, guardadas en este navegador.
 * Es una ayuda de lectura: el progreso oficial lo dan las evaluaciones.
 */
const EVENT = "ssba-read-lessons";
const EMPTY: number[] = [];
const cache = new Map<string, { raw: string | null; value: number[] }>();

function storageKey(key: string) {
  return `ssba:read:${key}`;
}

function read(key: string): number[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(storageKey(key));
  } catch {
    return EMPTY;
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value;
  let value = EMPTY;
  try {
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) value = parsed.filter((n): n is number => typeof n === "number");
  } catch {}
  cache.set(key, { raw, value });
  return value;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useReadLessons(key: string) {
  const done = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => EMPTY,
  );

  const toggle = useCallback(
    (index: number, value?: boolean) => {
      const current = new Set(read(key));
      const next = value ?? !current.has(index);
      if (next) current.add(index);
      else current.delete(index);
      try {
        localStorage.setItem(storageKey(key), JSON.stringify([...current].sort((a, b) => a - b)));
      } catch {}
      window.dispatchEvent(new Event(EVENT));
    },
    [key],
  );

  return { done, toggle };
}

/** Abre una lección/etapa (un <details>) y la lleva a la vista. */
export function openUnit(id: string) {
  const el = document.getElementById(id);
  if (!(el instanceof HTMLDetailsElement)) return;
  el.open = true;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}
