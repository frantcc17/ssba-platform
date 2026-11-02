import { describe, expect, it } from "vitest";
import { formatMinutes, readingMinutes, wordCount } from "./reading-time";

describe("reading time", () => {
  it("cuenta palabras en estructuras anidadas", () => {
    expect(wordCount({ a: "uno dos", b: ["tres", { c: "cuatro  cinco" }], n: 3 })).toBe(5);
  });

  it("redondea a minutos con un mínimo de 1", () => {
    expect(readingMinutes("hola")).toBe(1);
    expect(readingMinutes(Array(1000).fill("palabra").join(" "))).toBe(5);
  });

  it("formatea horas y minutos", () => {
    expect(formatMinutes(8)).toBe("8 min");
    expect(formatMinutes(60)).toBe("1 h");
    expect(formatMinutes(75)).toBe("1 h 15 min");
  });
});
