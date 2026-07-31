'use client'

import { motion } from 'framer-motion'
import { CalendarCheck, Sparkles, Briefcase, ShieldCheck, HeartHandshake } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'

const STEPS = [
  {
    icon: CalendarCheck,
    num: '01',
    title: 'Agende sua visita',
    text: 'Escolha a data e o horário ideais para você, em poucos cliques.',
  },
  {
    icon: Sparkles,
    num: '02',
    title: 'Seleção personalizada',
    text: 'Nossa consultora seleciona peças perfeitas para o seu perfil e tamanho.',
  },
  {
    icon: Briefcase,
    num: '03',
    title: 'Levamos a maleta até você',
    text: 'Uma curadoria completa de peças chega à sua porta, no horário marcado.',
  },
  {
    icon: ShieldCheck,
    num: '04',
    title: 'Prove com total privacidade',
    text: 'Experimente tudo no conforto e na intimidade do seu lar, sem pressa.',
  },
  {
    icon: HeartHandshake,
    num: '05',
    title: 'Compre apenas o que amar',
    text: 'Sem compromisso: você fica somente com as peças que conquistarem seu coração.',
  },
]

export function Differentials() {
  return (
    <section className="section-padding relative overflow-hidden bg-white">
      <div className="gold-glow-bg pointer-events-none absolute inset-0" />
      <div className="container-luxe relative">
        <SectionHeading
          overline="Experiência Exclusiva"
          title="Uma Boutique de Lingerie | na Sua Casa|"
          description="Reinventamos a forma de comprar lingerie: em vez de ir até a loja, a loja vai até você."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-noir/6 bg-champagne-light p-6 transition-all duration-500 hover:-translate-y-2 hover:border-gold/40 hover:shadow-gold-soft"
            >
              <span className="pointer-events-none absolute -right-3 -top-5 font-serif text-[5.2rem] italic leading-none text-gold/12 transition-colors duration-500 group-hover:text-gold/25">
                {step.num}
              </span>
              <div className="relative">
                <div className="mb-5 inline-flex rounded-2xl border border-gold/25 bg-white p-3.5 text-gold-dark shadow-luxe-sm transition-transform duration-500 group-hover:scale-110">
                  <step.icon size={22} strokeWidth={1.6} />
                </div>
                <h3 className="font-serif text-xl leading-snug">{step.title}</h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-noir/55">{step.text}</p>
              </div>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gold-gradient transition-all duration-700 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
