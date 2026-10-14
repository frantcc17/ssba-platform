import { describe, expect, it } from "vitest";
import { canonicalUniversity } from "./universities";

describe("canonicalUniversity", () => {
  it("convierte siglas o nombres escritos a mano en el nombre oficial", () => {
    expect(canonicalUniversity("uah")).toBe("Universidad de Alcalá");
    expect(canonicalUniversity("  UCM ")).toBe("Universidad Complutense de Madrid");
    expect(canonicalUniversity("universidad de alcala")).toBe("Universidad de Alcalá");
  });

  it("deja tal cual una universidad que no está en la lista", () => {
    expect(canonicalUniversity("Escuela Inventada de Prueba")).toBe("Escuela Inventada de Prueba");
  });

  it("devuelve null si está vacío", () => {
    expect(canonicalUniversity("")).toBeNull();
    expect(canonicalUniversity("   ")).toBeNull();
    expect(canonicalUniversity(null)).toBeNull();
  });
});
