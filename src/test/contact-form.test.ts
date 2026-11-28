import { describe, expect, it } from "vitest";
import { contactFormSchema } from "@/lib/contact-form";

const valid = { name: "Testbetrieb", phone: "089 123456", privacy: true };

describe("contact form requirements", () => {
  it("allows an inquiry without the optional message", () => {
    expect(contactFormSchema.safeParse(valid).success).toBe(true);
  });
  it("accepts a supplied message", () => {
    expect(contactFormSchema.parse({ ...valid, message: "Tagesberichte vereinfachen" }).message).toBe("Tagesberichte vereinfachen");
  });
  it("requires a name", () => {
    expect(contactFormSchema.safeParse({ ...valid, name: "" }).success).toBe(false);
  });
  it("requires a telephone number", () => {
    expect(contactFormSchema.safeParse({ ...valid, phone: "" }).success).toBe(false);
  });
  it("retains the existing privacy consent requirement", () => {
    expect(contactFormSchema.safeParse({ ...valid, privacy: false }).success).toBe(false);
  });
});