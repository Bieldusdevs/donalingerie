'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const erroParam = searchParams.get('erro')

  const [mode, setMode] = useState<'login' | 'recover'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(
    erroParam === 'nao-autorizado'
      ? { type: 'error', text: 'Este usuário não tem permissão de administrador.' }
      : null,
  )

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    const supabase = createClient()

    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setMessage({ type: 'error', text: 'E-mail ou senha incorretos. Tente novamente.' })
        setLoading(false)
        return
      }
      router.push('/admin')
      router.refresh()
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/admin/atualizar-senha`,
      })
      if (error) {
        setMessage({ type: 'error', text: 'Não foi possível enviar o e-mail de recuperação.' })
      } else {
        setMessage({ type: 'success', text: 'E-mail de recuperação enviado! Verifique sua caixa de entrada.' })
      }
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-10 text-center">
        <p className="font-serif text-4xl text-noir">
          Dona <span className="gold-text italic">Lingerie</span>
        </p>
        <p className="mt-2 font-poppins text-[10px] uppercase tracking-[0.4em] text-noir/45">
          Painel Administrativo
        </p>
      </div>

      <form onSubmit={submit} className="rounded-3xl border border-noir/8 bg-white p-8 shadow-luxe sm:p-10">
        <h1 className="font-serif text-2xl">
          {mode === 'login' ? 'Acesso restrito' : 'Recuperar senha'}
        </h1>
        <p className="mt-1.5 text-xs text-noir/50">
          {mode === 'login'
            ? 'Entre com suas credenciais de administradora.'
            : 'Enviaremos um link de redefinição para o seu e-mail.'}
        </p>

        <div className="mt-7 space-y-5">
          <div>
            <label className="label-luxe" htmlFor="email">E-mail</label>
            <div className="relative">
              <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-noir/35" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-luxe !pl-11"
                placeholder="admin@donalingerie.com.br"
              />
            </div>
          </div>

          {mode === 'login' && (
            <div>
              <label className="label-luxe" htmlFor="password">Senha</label>
              <div className="relative">
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-noir/35" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-luxe !pl-11 !pr-11"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-noir/35 hover:text-noir"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          )}
        </div>

        {message && (
          <p
            className={`mt-5 rounded-xl px-4 py-3 text-xs leading-relaxed ${
              message.type === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-700'
            }`}
          >
            {message.text}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-shine mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-gradient bg-[length:200%_auto] py-4 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir shadow-gold-soft hover:bg-right disabled:opacity-60"
        >
          <LogIn size={15} />
          {loading ? 'Aguarde...' : mode === 'login' ? 'Entrar no Painel' : 'Enviar link de recuperação'}
        </button>

        <button
          type="button"
          onClick={() => {
            setMode(mode === 'login' ? 'recover' : 'login')
            setMessage(null)
          }}
          className="mt-5 w-full text-center text-xs font-medium text-noir/50 underline-offset-4 hover:text-gold-dark hover:underline"
        >
          {mode === 'login' ? 'Esqueci minha senha' : 'Voltar para o login'}
        </button>
      </form>

      <p className="mt-8 text-center text-[11px] text-noir/35">
        Acesso protegido por Supabase Auth • Apenas administradoras autorizadas
      </p>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-champagne-light bg-champagne-radial px-5 py-12">
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  )
}
