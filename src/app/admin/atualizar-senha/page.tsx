'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { KeyRound } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function AtualizarSenhaPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password.length < 6) {
      setMessage({ type: 'error', text: 'A senha deve ter pelo menos 6 caracteres.' })
      return
    }
    if (password !== confirm) {
      setMessage({ type: 'error', text: 'As senhas não coincidem.' })
      return
    }
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({ password })
    if (error) {
      setMessage({ type: 'error', text: 'Não foi possível atualizar a senha. Solicite um novo link.' })
      setLoading(false)
      return
    }
    setMessage({ type: 'success', text: 'Senha atualizada com sucesso! Redirecionando...' })
    setTimeout(() => router.push('/admin'), 1500)
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-12">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-noir/8 bg-white p-8 shadow-luxe sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15">
          <KeyRound className="text-gold-dark" size={22} />
        </div>
        <h1 className="text-center font-serif text-2xl">Definir nova senha</h1>
        <p className="mt-2 text-center text-xs text-noir/50">Escolha uma senha segura para o painel.</p>

        <div className="mt-7 space-y-5">
          <div>
            <label className="label-luxe">Nova senha</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input-luxe" placeholder="Mínimo 6 caracteres" />
          </div>
          <div>
            <label className="label-luxe">Confirmar senha</label>
            <input type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} className="input-luxe" placeholder="Repita a senha" />
          </div>
        </div>

        {message && (
          <p className={`mt-5 rounded-xl px-4 py-3 text-xs ${message.type === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-700'}`}>
            {message.text}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-shine mt-7 w-full rounded-full bg-gold-gradient bg-[length:200%_auto] py-4 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir shadow-gold-soft disabled:opacity-60"
        >
          {loading ? 'Atualizando...' : 'Atualizar senha'}
        </button>
      </form>
    </div>
  )
}
