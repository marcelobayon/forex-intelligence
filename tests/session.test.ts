import { describe, it, expect } from "vitest";
import { isWithinSession, type SessionConfig } from "@/lib/time/session";

// Approved operating config: EUR/USD, Mon–Thu, 03:00–04:00 America/Denver.
const cfg: SessionConfig = {
  timezone: "America/Denver",
  tradingDays: [1, 2, 3, 4], // ISO Mon–Thu
  windowStart: "03:00",
  windowEnd: "04:00",
};

describe("isWithinSession (DST-safe, America/Denver)", () => {
  it("in-window during MST winter", () => {
    // 2026-01-20 10:30Z = 03:30 MST (Tue) -> in window
    expect(isWithinSession(new Date("2026-01-20T10:30:00Z"), cfg)).toBe(true);
  });

  it("same UTC hour is OUT during MDT summer — proves DST handling", () => {
    // 2026-07-20 10:30Z = 04:30 MDT (Mon) -> out (end exclusive)
    expect(isWithinSession(new Date("2026-07-20T10:30:00Z"), cfg)).toBe(false);
  });

  it("in-window at the correct local time during MDT summer", () => {
    // 2026-07-20 09:30Z = 03:30 MDT (Mon) -> in window
    expect(isWithinSession(new Date("2026-07-20T09:30:00Z"), cfg)).toBe(true);
  });

  it("excludes weekends", () => {
    // 2026-01-24 10:30Z = 03:30 MST but Saturday -> out
    expect(isWithinSession(new Date("2026-01-24T10:30:00Z"), cfg)).toBe(false);
  });

  it("treats window end as exclusive", () => {
    // 2026-01-20 11:00Z = 04:00 MST exactly (Tue) -> out
    expect(isWithinSession(new Date("2026-01-20T11:00:00Z"), cfg)).toBe(false);
  });
});
