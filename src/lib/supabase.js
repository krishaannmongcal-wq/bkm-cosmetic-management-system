import { createClient } from "@supabase/supabase-js";

// One browser client shared by every portal. Keeping it outside React components
// prevents duplicate GoTrue clients and competing refresh-token loops.
const createSupabaseClient = () => createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
);

const globalForSupabase = globalThis;
export const db = globalForSupabase.__bkmSupabaseClient || createSupabaseClient();
if (typeof window !== "undefined") globalForSupabase.__bkmSupabaseClient = db;
