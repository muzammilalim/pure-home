// Supabase server client for public pages (server components and API routes).
// Uses the anon key, so it can only do what the public RLS policies allow.
import { createClient } from "@supabase/supabase-js";

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export function getSupabaseServer() {
  if (!isSupabaseConfigured) return null;
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

// Server client that acts as a signed-in user, for admin API routes.
// The user's access token is verified first, then passed along so RLS
// sees the request as that authenticated user.
export async function getSupabaseForUser(accessToken) {
  if (!isSupabaseConfigured) return null;
  const client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { global: { headers: { Authorization: `Bearer ${accessToken}` } } }
  );
  const { data, error } = await client.auth.getUser(accessToken);
  if (error || !data?.user) return null;
  return client;
}
