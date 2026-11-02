import { describe, expect, it } from "vitest";
import { splitStat } from "./stats";

describe("splitStat", () => {
  it("separa número y sufijo", () => {
    expect(splitStat("12+")).toEqual({ value: 12, suffix: "+" });
    expect(splitStat("1.200")).toEqual({ value: 1200, suffix: "" });
    expect(splitStat("Muchos")).toBeNull();
  });
});
