import type { Subtopic } from "../academy";

/** Atajo para declarar un subtema (o una ramificación) de forma compacta. */
export const s = (title: string, content: string[], branches?: Subtopic[]): Subtopic =>
  branches ? { title, content, branches } : { title, content };
