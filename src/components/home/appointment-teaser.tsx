'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { CalendarCheck, Check } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import { Stars } from '@/components/ui/stars'

const BULLETS = [
  'Maleta com peças selecionadas para o seu perfil',
  'Total privacidade para provar no seu tempo',
  'Orientação profissional de tamanhos e modelagens',
  'Sem compromisso — compre apenas o que amar',
]

export function AppointmentTeaser() {
  const ease = [0.22, 1, 0.36, 1] as const
  return (
    <section className="section-padding relative overflow-hidden bg-champagne">
      <div className="container-luxe">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Imagem editorial */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[180px] rounded-b-3xl shadow-luxe">
              <Image
                src="/images/consultora.jpg"
                alt="Maleta de peças selecionadas da Dona Lingerie"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="pointer-events-none absolute -inset-3 -z-10 rounded-t-[190px] rounded-b-3xl border border-gold/40" />

            {/* Card flutuante */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="glass absolute -bottom-6 -right-2 rounded-2xl p-5 shadow-luxe sm:-right-8"
            >
              <Stars rating={5} size={13} />
              <p className="mt-2 max-w-[200px] font-display text-[15px] italic leading-snug text-noir/75">
                “Me senti em uma boutique de luxo sem sair da minha sala.”
              </p>
              <p className="mt-2 font-poppins text-[10px] uppercase tracking-[0.2em] text-noir/45">
                Camila R. • Cliente VIP
              </p>
            </motion.div>
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease }}
          >
            <p className="overline-luxe mb-4">Atendimento Domiciliar</p>
            <h2 className="headline-serif">
              A experiência de uma boutique,{' '}
              <span className="gold-text italic">no seu endereço</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-noir/60">
              Agende uma visita e receba uma consultora Dona Lingerie com uma maleta de peças
              escolhidas especialmente para você — seu tamanho, seu estilo, suas preferências.
            </p>
            <ul className="mt-8 space-y-3.5">
              {BULLETS.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                  className="flex items-start gap-3 text-[15px] text-noir/75"
                >
                  <span className="mt-0.5 flex h-5.5 w-5.5 h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {b}
                </motion.li>
              ))}
            </ul>
            <ButtonLink href="/agendamento" size="lg" className="mt-10">
              <CalendarCheck size={17} />
              Agendar Visita Exclusiva
            </ButtonLink>
            <p className="mt-4 text-xs text-noir/45">
              Resposta em até 2h no horário comercial • Sem taxa de visita
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
