'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Crown, Gift, Percent, Sparkles, Zap } from 'lucide-react'
import { joinVip } from '@/actions'

const BENEFITS = [
  { icon: Percent, title: 'Descontos exclusivos', text: 'Condições especiais em toda a coleção, só para membros.' },
  { icon: Sparkles, title: 'Lançamentos antecipados', text: 'Veja e garanta as novidades antes de todo mundo.' },
  { icon: Zap, title: 'Atendimento prioritário', text: 'Agendamentos e respostas com prioridade máxima.' },
  { icon: Gift, title: 'Brindes especiais', text: 'Surpresas e mimos em datas comemorativas e compras.' },
]

export function VipClub() {
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    const res = await joinVip(email, whatsapp)
    if (res.ok) {
      setStatus('done')
    } else {
      setStatus('error')
      setMessage(res.error ?? 'Não foi possível concluir.')
    }
  }

  return (
    <section id="clube-vip" className="relative overflow-hidden bg-noir py-20 md:py-28">
      <div className="dark-section-glow absolute inset-0" />
      <div className="container-luxe relative">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-gold/25 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-8 backdrop-blur-xl sm:p-12 md:p-16">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient shadow-gold-glow"
            >
              <Crown size={26} className="text-noir" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="headline-serif !text-white"
            >
              Clube <span className="gold-text-animate italic">VIP</span> Dona
            </motion.h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/55">
              Um círculo de privilégios para quem entende que elegância é um estilo de vida.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-gold/35"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 text-gold">
                  <b.icon size={19} strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-white">{b.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/50">{b.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            {status === 'done' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto flex max-w-md items-center justify-center gap-3 rounded-full border border-gold/40 bg-gold/10 px-6 py-4 text-center"
              >
                <Check size={18} className="text-gold" />
                <p className="text-sm text-gold">Bem-vinda ao Clube! Em breve você receberá as novidades.</p>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu melhor e-mail"
                  className="w-full rounded-full border border-white/15 bg-white/[0.06] px-5 py-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-gold/60 focus:ring-4 focus:ring-gold/10"
                />
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="WhatsApp (opcional)"
                  className="w-full rounded-full border border-white/15 bg-white/[0.06] px-5 py-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-gold/60 focus:ring-4 focus:ring-gold/10 sm:max-w-[180px]"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-shine shrink-0 rounded-full bg-gold-gradient bg-[length:200%_auto] px-8 py-3.5 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir shadow-gold-soft transition hover:bg-right disabled:opacity-60"
                >
                  {status === 'loading' ? 'Enviando...' : 'Entrar para o Clube'}
                </button>
              </form>
            )}
            {status === 'error' && <p className="mt-3 text-center text-sm text-red-400">{message}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
