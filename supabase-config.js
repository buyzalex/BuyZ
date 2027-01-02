const SUPABASE_URL = "sb_publishable_WLh8NeedeOEGncFEIFb42w_s7W40ET-";
const SUPABASE_ANON_KEY = "NEXT_PUBLIC_SUPABASE_URL=https://kzawyjfxsrylukudluct.supabase.co";

window.buyzSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
