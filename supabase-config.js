// Supabase client (loaded from CDN, no npm/build step needed)
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';

// ⚠️ Replace these two values with yours:
// Supabase Dashboard → Project Settings → API
const SUPABASE_URL = 'https://hcfihmhwagarcggqeuuc.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_6IPxTrn4_wBd6V_xA0lE8Q_5t1JhcW0'; // the "anon / public" key is safe in frontend code; RLS protects the data

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Returns true if there is a live Supabase session; otherwise clears local state and redirects to login.
export async function ensureAuth() {
  const { data } = await supabase.auth.getSession();
  if (!data.session) {
    localStorage.removeItem('folo_session');
    window.location.replace('login.html');
    return false;
  }
  return true;
}

// Signs out of Supabase, clears local state and goes to login.
export async function logoutUser() {
  try { await supabase.auth.signOut(); } catch (e) { console.error(e); }
  localStorage.removeItem('folo_session');
  sessionStorage.clear();
  window.location.replace('login.html');
}
