import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Service-role client for server-side writes (bypasses RLS). Returns null when
// unconfigured so callers degrade gracefully (boot-without-config). Never import
// this into client/browser code.
export function getAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
