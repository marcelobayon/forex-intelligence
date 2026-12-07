import { createBrowserClient } from "@supabase/ssr";

// Browser (anon) client. Returns null when unconfigured so the UI can render a
// truthful "not connected" state instead of crashing.
export function getBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) return null;
  return createBrowserClient(url, anon);
}
