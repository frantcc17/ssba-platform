import type { Track } from "../../academy";

/** Un itinerario nuevo se escribe sin su ficha pública (vive en academy-public.ts). */
export type NewTrack = Omit<Track, "level" | "description" | "audience" | "prerequisites" | "reviewed" | "hours">;
