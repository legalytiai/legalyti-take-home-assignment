import { describe, expect, it } from "vitest";
import { formatDate, formatMoney, initials } from "./format";

// A sample test, so you can see how tests run here ("npm test").
// Put your own tests next to the code they test.

describe("format", () => {
  it("formats a date", () => {
    expect(formatDate("2026-03-09T12:00:00.000Z")).toBe("Mar 9, 2026");
  });

  it("returns an empty string for a missing date", () => {
    expect(formatDate(null)).toBe("");
  });

  it("formats money with no cents", () => {
    expect(formatMoney(4500)).toBe("$4,500");
  });

  it("makes initials from the first two names", () => {
    expect(initials("Maya Okafor")).toBe("MO");
    expect(initials("Luis de la Cruz")).toBe("LD");
  });
});
