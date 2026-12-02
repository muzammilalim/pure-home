// Supabase browser client for the admin dashboard (login, posts CRUD).
// Reads its config from env vars only. No keys are stored in this repo.
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export function getSupabaseBrowser() {
  if (!isSupabaseConfigured) return null;
  return createClient(url, anonKey);
}
