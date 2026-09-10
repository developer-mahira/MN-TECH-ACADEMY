import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (import.meta.env.DEV) {
  if (!supabaseConfigured) {
    console.error('Supabase client is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
  } else {
    try {
      const parsed = new URL(supabaseUrl)
      if (!parsed.hostname.endsWith('.supabase.co')) {
        console.error('Supabase URL host looks unexpected. Use the Project URL from Supabase → Settings → API.')
      }
    } catch {
      console.error('VITE_SUPABASE_URL is not a valid URL.')
    }
  }
}

export const supabase = supabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
