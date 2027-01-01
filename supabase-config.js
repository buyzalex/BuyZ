// Paste your Supabase Project URL and Publishable key below.
// Never put a Secret/service_role key in this file.
const SUPABASE_URL ='https://kzawyjfxsrylukudluct.supabase.co';
const BUYZ_SUPABASE_ANON_KEY = 'sb_publishable_WLh8NeedeOEGncFEIFb42w_s7W40ET-';
window.buyzSupabase = window.supabase.createClient(

  SUPABASE_URL,

  SUPABASE_ANON_KEY

);
