// Boot-without-config: the app runs with no environment set and reports a
// truthful "not connected" state instead of crashing or faking data. Pattern
// adopted from Portfolio Intelligence (copied, not imported — no coupling).

function has(v: string | undefined | null): boolean {
  return typeof v === "string" && v.trim().length > 0;
}

/** Read capability flags from the current environment (evaluated per call). */
export function getCapabilities(): Record<string, boolean> {
  return {
    supabase:
      has(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      has(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    supabaseAdmin: has(process.env.SUPABASE_SERVICE_ROLE_KEY),
    tokenEncryption: has(process.env.TOKEN_ENC_KEY),
    cron: has(process.env.CRON_SECRET),
    // OANDA is DATA-ONLY in Milestone 1. Never a real-money execution path.
    oanda: has(process.env.OANDA_API_TOKEN),
  };
}
