const SUPABASE_URL = "https://kzawyjfxsrylukudluct.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_WLh8NeedeOEGncFEIFb42w_s7W40ET-";

window.buyzSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
