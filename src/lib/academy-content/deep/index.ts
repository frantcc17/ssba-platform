/**
 * Subtemas desarrollados: un subtema por concepto de cada lección o etapa.
 * Sustituyen, lección a lección, a los subtemas breves del temario original.
 * Clave = slug del módulo (o `track:<slug>` para un itinerario) → título exacto de la lección o etapa.
 */
import type { Subtopic } from "../../academy";
import { cryptographyDeep } from "./cryptography";
import { moneyBitcoinDeep } from "./money-bitcoin";
import { blockchainDeep } from "./blockchain";
import { custodyDeep } from "./custody";
import { ethereumDeep } from "./ethereum";
import { smartContractsDeep } from "./smart-contracts";
import { scalingDeep } from "./scaling";
import { ecosystemsDeep } from "./ecosystems";
import { defiDeep } from "./defi";
import { tokenizationDeep } from "./tokenization";
import { regulationDeep } from "./regulation";
import { buildingDeep } from "./building";
import { trackDeveloperDeep } from "./track-developer";
import { trackDefiDeep } from "./track-defi";
import { trackTokenEngineeringDeep } from "./track-token-engineering";
import { trackBusinessDeep } from "./track-business";
import { trackLegalDeep } from "./track-legal";
import { trackBitcoinDeep } from "./track-bitcoin";
import { trackSecurityDeep } from "./track-security";
import { trackInstitutionalProjectDeep, trackZkProjectDeep } from "./track-projects";

export const deepSubtopics: Record<string, Record<string, Subtopic[]>> = {
  "money-bitcoin": moneyBitcoinDeep,
  cryptography: cryptographyDeep,
  blockchain: blockchainDeep,
  custody: custodyDeep,
  ethereum: ethereumDeep,
  "smart-contracts": smartContractsDeep,
  scaling: scalingDeep,
  ecosystems: ecosystemsDeep,
  defi: defiDeep,
  tokenization: tokenizationDeep,
  regulation: regulationDeep,
  building: buildingDeep,
  "track:developer": trackDeveloperDeep,
  "track:defi": trackDefiDeep,
  "track:token-engineering": trackTokenEngineeringDeep,
  "track:business": trackBusinessDeep,
  "track:legal": trackLegalDeep,
  "track:bitcoin": trackBitcoinDeep,
  "track:security": trackSecurityDeep,
  "track:institutional": trackInstitutionalProjectDeep,
  "track:zero-knowledge": trackZkProjectDeep,
};
