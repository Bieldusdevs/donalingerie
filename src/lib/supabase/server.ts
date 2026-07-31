import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

type CookieToSet = { name: string; value: string; options?: Record<string, unknown> }

export const isSupabaseServerConfigured = Boolean(
  SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    SUPABASE_URL.startsWith('https://') &&
    !SUPABASE_URL.includes('SEU-PROJETO'),
)

/** Cliente Supabase para Server Components / Route Handlers (usa sessão do usuário) */
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    SUPABASE_URL || 'https://configure-no-env.supabase.co',
    SUPABASE_ANON_KEY || 'configure-next-public-supabase-anon-key',
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet: CookieToSet[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options as Parameters<typeof cookieStore.set>[2]),
          )
          } catch {
            // Chamado a partir de um Server Component — pode ser ignorado
            // pois o middleware atualiza a sessão.
          }
        },
      },
    },
  )
}
