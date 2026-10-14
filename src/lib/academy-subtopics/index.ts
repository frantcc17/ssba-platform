import type { Subtopic } from "../academy";
import { modulesA } from "./modules-a";
import { modulesB } from "./modules-b";
import { trackSubtopicsData } from "./tracks";

/**
 * Subtemas y ramificaciones del temario, separados del currículo base para
 * poder crecer sin hacer `academy.ts` inmanejable. Clave = slug; cada posición
 * del array corresponde a la lección (módulos) o etapa (itinerarios) del mismo índice.
 */
export const moduleSubtopics: Record<string, Subtopic[][]> = { ...modulesA, ...modulesB };

export const trackSubtopics: Record<string, Subtopic[][]> = trackSubtopicsData;
