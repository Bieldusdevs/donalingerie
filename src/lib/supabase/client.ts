import { createBrowserClient } from '@supabase/ssr'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    SUPABASE_URL.startsWith('https://') &&
    !SUPABASE_URL.includes('SEU-PROJETO'),
)

/** Cliente Supabase para componentes de navegador */
export function createClient() {
  return createBrowserClient(
    SUPABASE_URL || 'https://configure-no-env.supabase.co',
    SUPABASE_ANON_KEY || 'configure-next-public-supabase-anon-key',
  )
}
