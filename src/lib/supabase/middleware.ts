import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

const PUBLIC_ADMIN_PATHS = ['/admin/login', '/admin/atualizar-senha']

type CookieToSet = { name: string; value: string; options?: Record<string, unknown> }

/**
 * Atualiza a sessão do Supabase a cada requisição e protege /admin.
 */
export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Sem Supabase configurado, deixa o fluxo seguir — o painel mostra aviso de setup.
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || SUPABASE_URL.includes('SEU-PROJETO')) {
    return NextResponse.next({ request })
  }

  let response = NextResponse.next({ request })

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet: CookieToSet[]) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options as Parameters<typeof response.cookies.set>[2]),
        )
      },
    },
  })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isPublicAdminPath = PUBLIC_ADMIN_PATHS.some((p) => pathname.startsWith(p))

  if (pathname.startsWith('/admin') && !isPublicAdminPath && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/admin/login'
    return NextResponse.redirect(url)
  }

  if (pathname === '/admin/login' && user) {
    const url = request.nextUrl.clone()
    url.pathname = '/admin'
    return NextResponse.redirect(url)
  }

  return response
}
