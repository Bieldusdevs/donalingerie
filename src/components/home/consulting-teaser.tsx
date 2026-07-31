'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Gem, Palette, Ruler } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'

const PILLS = [
  { icon: Ruler, title: 'Seu tamanho ideal', text: 'Descubra a numeração perfeita para cada estilo de peça.' },
  { icon: Palette, title: 'Suas cores e estilo', text: 'Recomendações que combinam com sua personalidade.' },
  { icon: Gem, title: 'Para cada ocasião', text: 'Do dia a dia a noites especiais — sempre deslumbrante.' },
]

export function ConsultingTeaser() {
  return (
    <section className="relative overflow-hidden bg-noir py-20 md:py-28">
      <div className="dark-section-glow absolute inset-0" />
      <div className="container-luxe relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overline-luxe mb-4 !text-gold"
          >
            Consultoria Íntima Gratuita
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="headline-serif !text-white"
          >
            Descubra as peças <span className="gold-text italic">feitas para você</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/55"
          >
            Responda 5 perguntas rápidas e receba recomendações personalizadas de acordo com seu
            tamanho, estilo, cores favoritas e ocasião.
          </motion.p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-3">
          {PILLS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 + i * 0.1 }}
              className="glass-dark rounded-2xl p-7 text-center transition-colors duration-500 hover:border-gold/40"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-gold">
                <p.icon size={21} strokeWidth={1.6} />
              </div>
              <h3 className="font-serif text-xl text-white">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/50">{p.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <ButtonLink href="/consultoria" size="lg">
            Fazer Consultoria Gratuita
            <ArrowRight size={16} />
          </ButtonLink>
          <p className="mt-4 text-xs text-white/35">Leva menos de 1 minuto</p>
        </motion.div>
      </div>
    </section>
  )
}
