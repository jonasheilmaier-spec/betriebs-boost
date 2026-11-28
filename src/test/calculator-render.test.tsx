import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import CostCalculator from "@/components/site/CostCalculator";

vi.mock("@/components/site/Reveal", () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
vi.mock("@/components/ui/slider", () => ({ Slider: () => null }));

describe("calculator initial result", () => {
  it("shows 468 € immediately without scrolling or an observer", () => {
    render(<CostCalculator />);
    expect(screen.getByText("468 €")).toBeInTheDocument();
  });
});