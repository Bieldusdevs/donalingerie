import { redirect } from 'next/navigation'
import { createClient, isSupabaseServerConfigured } from './supabase/server'
import { createAdminClient, hasServiceRole } from './supabase/admin'

/**
 * Protege páginas /admin: exige usuário autenticado presente na tabela `admins`.
 * Retorna também se o Supabase está configurado (para exibir tela de setup).
 */
export async function getAdminUser(): Promise<{ configured: boolean; email: string | null }> {
  if (!isSupabaseServerConfigured) return { configured: false, email: null }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user?.email) redirect('/admin/login')

  let isAdmin = false
  try {
    const db = hasServiceRole ? createAdminClient() : supabase
    const { data } = await db.from('admins').select('id').eq('email', user.email).maybeSingle()
    isAdmin = Boolean(data)
  } catch {
    isAdmin = false
  }

  if (!isAdmin) redirect('/admin/login?erro=nao-autorizado')

  return { configured: true, email: user.email }
}
