import { describe, expect, it } from "vitest";
import { tracks } from "./academy";
import { studentProfiles } from "./academy-profiles";

describe("studentProfiles", () => {
  it("solo recomiendan itinerarios que existen", () => {
    const slugs = new Set(tracks.map((t) => t.slug));
    for (const p of studentProfiles) for (const s of p.tracks) expect(slugs.has(s)).toBe(true);
  });

  it("todo itinerario aparece en al menos un perfil", () => {
    const recommended = new Set<string>(studentProfiles.flatMap((p) => [...p.tracks]));
    for (const t of tracks) expect(recommended.has(t.slug)).toBe(true);
  });
});
