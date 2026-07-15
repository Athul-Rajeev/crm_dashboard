// ============================================================
// CRM DASHBOARD — CONFIGURATION
// Replace with your Supabase project credentials
// ============================================================

const CONFIG = {
  // ---- Supabase ----
  // 1. Go to https://supabase.com and create a free project
  // 2. Go to Project Settings > API
  // 3. Copy your Project URL and anon/public key below
  SUPABASE_URL: 'https://buphwsvpzglvvqbpzxyo.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_vI-fOxbyjvH0gFH8lSCSQQ_czdR-Bzm',

  // ---- App Settings ----
  APP_NAME: 'Stupid',
  APP_TAGLINE: 'CRM',
  STALE_DAYS: 14, // Days without activity before a deal is flagged
  DEFAULT_PAGE_SIZE: 20,
  TOAST_DURATION: 5000,
  ANIMATION_STAGGER: 50, // ms between staggered animations

  // ---- Demo Mode ----
  // Set to true to use mock data without Supabase connection
  DEMO_MODE: false,
};

export default CONFIG;
