"use client";

import { HashPlayground } from "./hash-playground";
import { ToyMiner } from "./toy-miner";
import { AmmSimulator } from "./amm-simulator";

/** Ejercicio interactivo de cada lección (`<módulo>#<índice de lección>`). */
const labs: Record<string, () => React.ReactNode> = {
  "cryptography#0": () => <HashPlayground />,
  "money-bitcoin#4": () => <ToyMiner />,
  "blockchain#2": () => <ToyMiner />,
  "defi#0": () => <AmmSimulator />,
};

export function LessonInteractive({ slug, index }: { slug: string; index: number }) {
  return labs[`${slug}#${index}`]?.() ?? null;
}
