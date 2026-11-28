import { describe, it, expect } from "vitest";
import { monthlySavings, DEFAULT_SAVE_PERCENT, formatEuro } from "@/lib/calculator";

describe("monthlySavings", () => {
  it("formats euro amounts without decimal places", () => {
    expect(formatEuro(467).replace(/\u00a0/g, " ")).toBe("467 €");
  });
  it("defaults to 30 % savings, yielding 468 € for 6 h at 60 €", () => {
    expect(DEFAULT_SAVE_PERCENT).toBe(30);
    expect(monthlySavings(6, 60, DEFAULT_SAVE_PERCENT)).toBe(468);
  });
  it("100 % share gives full monthly cost", () => {
    expect(monthlySavings(6, 60, 100)).toBe(1559);
  });
});
