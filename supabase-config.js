// Paste your Supabase Project URL and Publishable key below.
// Never put a Secret/service_role key in this file.
window.BUYZ_SUPABASE_URL = 'PASTE_PROJECT_URL_HERE';
window.BUYZ_SUPABASE_PUBLISHABLE_KEY = 'PASTE_PUBLISHABLE_KEY_HERE';
(function(){
  if (!window.supabase || !window.BUYZ_SUPABASE_URL.startsWith('https://') || window.BUYZ_SUPABASE_PUBLISHABLE_KEY.startsWith('PASTE_')) { console.warn('BuyZ Supabase config is not complete.'); return; }
  window.buyzSupabase = window.supabase.createClient(window.BUYZ_SUPABASE_URL, window.BUYZ_SUPABASE_PUBLISHABLE_KEY);
})();
