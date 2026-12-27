// Paste your Supabase Project URL and Publishable key below.
// Never put a Secret/service_role key in this file.
window.BUYZ_SUPABASE_URL = 'https://kzawyjfxsrylukudluct.supabase.co';
window.BUYZ_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_WLh8NeedeOEGncFEIFb42w_s7W40ET-';
(function(){
  if (!window.supabase || !window.BUYZ_SUPABASE_URL.startsWith('https://') || window.BUYZ_SUPABASE_PUBLISHABLE_KEY.startsWith('PASTE_')) { console.warn('BuyZ Supabase config is not complete.'); return; }
  window.buyzSupabase = window.supabase.createClient(window.BUYZ_SUPABASE_URL, window.BUYZ_SUPABASE_PUBLISHABLE_KEY);
})();
