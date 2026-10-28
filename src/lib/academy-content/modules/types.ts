import type { Module } from "../../academy";

/**
 * Un módulo nuevo se escribe sin número ni puntos (se calculan por su posición
 * y su duración) y sin la ficha pública (vive en academy-public.ts).
 */
export type NewModule = Omit<
  Module,
  "number" | "points" | "level" | "description" | "audience" | "prerequisites" | "reviewed"
>;
