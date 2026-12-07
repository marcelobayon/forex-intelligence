import { describe, it, expect, beforeEach } from "vitest";
import { getCapabilities } from "@/lib/config";

describe("capability flags (boot-without-config)", () => {
  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    delete process.env.OANDA_API_TOKEN;
  });

  it("reports not-connected with no env", () => {
    const c = getCapabilities();
    expect(c.supabase).toBe(false);
    expect(c.oanda).toBe(false);
  });

  it("reports supabase connected only with both url and anon key", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://x.supabase.co";
    expect(getCapabilities().supabase).toBe(false);
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon-key";
    expect(getCapabilities().supabase).toBe(true);
  });
});
