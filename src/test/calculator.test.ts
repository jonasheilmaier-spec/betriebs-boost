import { describe, it, expect } from "vitest";
import { monthlySavings } from "@/lib/calculator";

describe("monthlySavings", () => {
  it("defaults 6 h × 60 € × 4,33 × 50 % = 779 €", () => {
    expect(monthlySavings(6, 60, 50)).toBe(779);
  });
  it("100 % share gives full monthly cost", () => {
    expect(monthlySavings(6, 60, 100)).toBe(1559);
  });
});
