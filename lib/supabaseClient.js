import { createClient } from "@supabase/supabase-js";

let instance = null;

/**
 * Singleton Pattern:
 * returns the same Supabase client instance app-wide.
 */
export function getSupabaseClient() {
  if (instance) return instance;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  instance = createClient(url, key);
  return instance;
}
