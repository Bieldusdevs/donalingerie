'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, CalendarCheck, ChevronDown } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import type { Settings } from '@/lib/types'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero({ settings }: { settings: Settings }) {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  const heroImage = settings.hero_image || '/images/hero-silk.jpg'

  // Parallax cinematográfico com GSAP
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 16,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative flex min-h-[92vh] items-center overflow-hidden">
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 -z-10">
        <Image
          src={heroImage}
          alt="Tecido de seda champanhe com brilhos dourados"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/72 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/40" />
      </div>

      {/* Brilho dourado decorativo */}
      <div className="pointer-events-none absolute -right-32 top-1/4 h-[480px] w-[480px] rounded-full bg-gold/15 blur-[120px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />

      <div className="container-luxe relative pb-28 pt-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="overline-luxe mb-6 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-gold" />
            {settings.hero_badge}
          </motion.p>

          <h1 className="font-serif leading-[0.95] text-noir">
            {settings.hero_title.split(' ').map((word, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.14, ease }}
                  className={
                    i === 1
                      ? 'gold-text-animate block text-[clamp(3.4rem,9vw,7rem)] italic'
                      : 'block text-[clamp(3.4rem,9vw,7rem)]'
                  }
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
            className="mt-7 max-w-lg font-display text-xl leading-relaxed text-noir/65 sm:text-2xl"
          >
            {settings.hero_subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <ButtonLink href={settings.hero_cta_primary_url || '/loja'} size="lg">
              {settings.hero_cta_primary_label}
              <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink href={settings.hero_cta_secondary_url || '/agendamento'} variant="outline" size="lg">
              <CalendarCheck size={16} className="text-gold-dark" />
              {settings.hero_cta_secondary_label}
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-14 flex flex-wrap gap-x-10 gap-y-4"
          >
            {[
              ['+500', 'clientes atendidas'],
              ['4.9★', 'avaliação média'],
              ['100%', 'privacidade em casa'],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="font-serif text-2xl text-noir">{v}</p>
                <p className="font-poppins text-[10px] uppercase tracking-[0.2em] text-noir/45">{l}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-noir/40"
        >
          <span className="font-poppins text-[9px] uppercase tracking-[0.3em]">Deslize</span>
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
