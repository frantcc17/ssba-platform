import { describe, it, expect } from "vitest";
import { heroViewBox, memberEdges, memberNodes, meshEdges, nodes } from "./hero-network";
import { universities } from "./universities";

describe("hero-network", () => {
  it("enciende exactamente las provincias peninsulares/baleares con estudiantes SSBA", () => {
    const expected = new Set(
      universities.filter((u) => u.members).map((u) => u.province),
    );
    for (const n of memberNodes) expect(expected.has(n.name), n.name).toBe(true);
    expect(memberNodes.length).toBeGreaterThan(0);
  });

  it("las conexiones destacadas solo unen provincias SSBA y no se repiten", () => {
    const keys = memberEdges.map((e) => [e.a.name, e.b.name].sort().join("|"));
    expect(new Set(keys).size).toBe(keys.length);
    for (const e of memberEdges) {
      expect(e.a.member && e.b.member).toBe(true);
      expect(e.a.name).not.toBe(e.b.name);
    }
  });

  it("todas las provincias quedan conectadas a la malla", () => {
    const linked = new Set(meshEdges.flatMap((e) => [e.a.name, e.b.name]));
    for (const n of nodes) expect(linked.has(n.name), n.name).toBe(true);
  });

  it("el encuadre contiene todos los nodos", () => {
    const [x, y, w, h] = heroViewBox.split(" ").map(Number);
    for (const n of nodes) {
      expect(n.x).toBeGreaterThanOrEqual(x);
      expect(n.y).toBeGreaterThanOrEqual(y);
      expect(n.x).toBeLessThanOrEqual(x + w);
      expect(n.y).toBeLessThanOrEqual(y + h);
    }
  });
});
