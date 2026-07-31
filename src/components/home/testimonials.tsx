'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { Stars } from '@/components/ui/stars'
import { cn } from '@/lib/utils'
import type { Testimonial } from '@/lib/types'

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const count = testimonials.length

  const go = useCallback(
    (dir: number) => {
      setDirection(dir)
      setIndex((i) => (i + dir + count) % count)
    },
    [count],
  )

  useEffect(() => {
    if (count <= 1) return
    const t = setInterval(() => go(1), 6500)
    return () => clearInterval(t)
  }, [go, count])

  if (count === 0) return null
  const current = testimonials[index]

  return (
    <section className="section-padding relative overflow-hidden bg-champagne-light">
      <div className="gold-glow-bg pointer-events-none absolute inset-0" />
      <div className="container-luxe relative">
        <SectionHeading
          overline="Depoimentos"
          title="Quem Viveu, |Recomenda|"
          description="Histórias reais de clientes que transformaram a experiência de comprar lingerie."
        />

        <div className="relative mx-auto max-w-3xl">
          <Quote size={56} className="mx-auto text-gold/25" aria-hidden />
          <div className="relative mt-2 min-h-[240px] sm:min-h-[200px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <Stars rating={current.rating} className="justify-center" size={16} />
                <blockquote className="mt-6 font-display text-xl italic leading-relaxed text-noir/80 sm:text-2xl">
                  “{current.text}”
                </blockquote>
                <figcaption className="mt-7">
                  <p className="font-serif text-lg">{current.name}</p>
                  {current.city && (
                    <p className="font-poppins text-[10.5px] uppercase tracking-[0.24em] text-noir/45">
                      {current.city}
                    </p>
                  )}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controles */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              onClick={() => go(-1)}
              aria-label="Depoimento anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-noir/15 text-noir/60 transition hover:border-gold hover:text-gold-dark"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1)
                    setIndex(i)
                  }}
                  aria-label={`Ir para depoimento ${i + 1}`}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-400',
                    i === index ? 'w-7 bg-gold' : 'w-1.5 bg-noir/20 hover:bg-noir/35',
                  )}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Próximo depoimento"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-noir/15 text-noir/60 transition hover:border-gold hover:text-gold-dark"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
