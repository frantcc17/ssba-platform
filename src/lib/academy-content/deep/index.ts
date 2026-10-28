/**
 * Subtemas desarrollados: un subtema por concepto de cada lección o etapa.
 * Sustituyen, lección a lección, a los subtemas breves del temario original.
 * Clave = slug del módulo o itinerario → título exacto de la lección o etapa.
 */
import type { Subtopic } from "../../academy";
import { cryptographyDeep } from "./cryptography";
import { moneyBitcoinDeep } from "./money-bitcoin";
import { blockchainDeep } from "./blockchain";

export const deepSubtopics: Record<string, Record<string, Subtopic[]>> = {
  "money-bitcoin": moneyBitcoinDeep,
  cryptography: cryptographyDeep,
  blockchain: blockchainDeep,
};
