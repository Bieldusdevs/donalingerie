'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarCheck, MessageCircle, RotateCcw, Sparkles } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import { ProductCard } from '@/components/shop/product-card'
import { cn, waLink } from '@/lib/utils'
import type { Category, Product, Settings } from '@/lib/types'

const ease = [0.22, 1, 0.36, 1] as const

interface Answers {
  size?: string
  color?: string
  style?: string
  occasion?: string
  comfort?: number
}

const STEPS = [
  {
    id: 'size',
    title: 'Qual o seu tamanho habitual de sutiã/lingerie?',
    options: ['P', 'M', 'G', 'GG', 'XG / Plus Size', 'Não sei ao certo'],
  },
  {
    id: 'color',
    title: 'Qual paleta combina mais com você?',
    options: ['Preto & Branco', 'Nude & Champanhe', 'Vinho & Vermelho', 'Tons Pastéis', 'Adoro variar'],
  },
  {
    id: 'style',
    title: 'Qual estilo faz seu coração bater mais forte?',
    options: ['Romântica & delicada', 'Sensual & ousada', 'Clássica & elegante', 'Conforto acima de tudo'],
  },
  {
    id: 'occasion',
    title: 'Para qual ocasião você procura peças?',
    options: ['Dia a dia', 'Noite especial', 'Presentear alguém', 'Enxoval de noiva', 'Me redescobrir'],
  },
]

const COMFORT_LABELS = ['Básico', 'Confortável', 'Equilibrado', 'Elegante', 'Alta costura']

/** Mapeia respostas → categorias recomendadas */
function recommend(answers: Answers): string[] {
  const cats = new Set<string>()
  switch (answers.style) {
    case 'Romântica & delicada':
      cats.add('renda'); cats.add('conjuntos'); cats.add('pijamas'); break
    case 'Sensual & ousada':
      cats.add('sensuais'); cats.add('renda'); cats.add('conjuntos'); break
    case 'Clássica & elegante':
      cats.add('conjuntos'); cats.add('basicas'); cats.add('pijamas'); break
    default:
      cats.add('basicas'); cats.add('modeladores'); cats.add('conjuntos'); break
  }
  if (answers.occasion === 'Noite especial') cats.add('sensuais')
  if (answers.occasion === 'Enxoval de noiva') { cats.add('renda'); cats.add('pijamas') }
  if (answers.occasion === 'Dia a dia') cats.add('basicas')
  if (answers.size === 'XG / Plus Size') { cats.add('plus-size'); cats.delete('sensuais') }
  if ((answers.comfort ?? 3) >= 4) cats.add('renda')
  return Array.from(cats).slice(0, 3)
}

export function ConsultingQuiz({ products, categories, settings }: {
  products: Product[]
  categories: Category[]
  settings: Settings
}) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({ comfort: 3 })
  const [done, setDone] = useState(false)

  const totalSteps = STEPS.length + 1 // + slide de conforto
  const progress = Math.round(((done ? totalSteps : step) / totalSteps) * 100)

  const recommendedCats = useMemo(() => recommend(answers), [answers])
  const recommendedProducts = useMemo(() => {
    const picked: Product[] = []
    for (const cat of recommendedCats) {
      picked.push(...products.filter((p) => p.category === cat).slice(0, 2))
    }
    return picked.slice(0, 4)
  }, [products, recommendedCats])

  const catNames = recommendedCats
    .map((slug) => categories.find((c) => c.slug === slug)?.name ?? slug)
    .join(' • ')

  const summaryMessage =
    `Olá! Fiz a consultoria no site da Dona Lingerie e este foi meu perfil:\n\n` +
    `• Tamanho: ${answers.size}\n• Estilo: ${answers.style}\n• Cores: ${answers.color}\n` +
    `• Ocasião: ${answers.occasion}\n• Conforto desejado: ${COMFORT_LABELS[(answers.comfort ?? 3) - 1]}\n\n` +
    `Categorias recomendadas: ${catNames}`

  const choose = (key: keyof Answers, value: string) => {
    setAnswers((a) => ({ ...a, [key]: value }))
    setTimeout(() => setStep((s) => s + 1), 280)
  }

  const restart = () => {
    setAnswers({ comfort: 3 })
    setStep(0)
    setDone(false)
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progresso */}
      {!done && (
        <div className="mb-10">
          <div className="mb-3 flex items-center justify-between font-poppins text-[10.5px] uppercase tracking-[0.22em] text-noir/45">
            <span>Etapa {Math.min(step + 1, totalSteps)} de {totalSteps}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-noir/8">
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease }}
              className="h-full rounded-full bg-gold-gradient"
            />
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 46 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -46 }}
            transition={{ duration: 0.45, ease }}
            className="rounded-3xl border border-noir/8 bg-white p-8 shadow-luxe sm:p-12"
          >
            {step < STEPS.length ? (
              <>
                <p className="overline-luxe mb-4">Pergunta {step + 1}</p>
                <h2 className="font-serif text-2xl leading-snug sm:text-3xl">{STEPS[step].title}</h2>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {STEPS[step].options.map((opt) => {
                    const key = STEPS[step].id as keyof Answers
                    const selected = answers[key] === opt
                    return (
                      <button
                        key={opt}
                        onClick={() => choose(key, opt)}
                        className={cn(
                          'rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-all duration-300',
                          selected
                            ? 'border-gold bg-gold/10 text-gold-dark shadow-gold-soft'
                            : 'border-noir/12 text-noir/70 hover:border-gold/60 hover:bg-champagne-light',
                        )}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </>
            ) : (
              <>
                <p className="overline-luxe mb-4">Última pergunta</p>
                <h2 className="font-serif text-2xl leading-snug sm:text-3xl">
                  Qual nível de conforto e sofisticação você deseja?
                </h2>
                <div className="mt-10 px-1">
                  <input
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={answers.comfort ?? 3}
                    onChange={(e) => setAnswers((a) => ({ ...a, comfort: Number(e.target.value) }))}
                    className="w-full accent-[#D4AF37]"
                    aria-label="Nível de conforto"
                  />
                  <div className="mt-3 flex justify-between font-poppins text-[9.5px] uppercase tracking-[0.14em] text-noir/45">
                    {COMFORT_LABELS.map((l, i) => (
                      <span key={l} className={cn((answers.comfort ?? 3) === i + 1 && 'font-bold text-gold-dark')}>
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => setDone(true)}
                  className="btn-shine mt-10 flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-gradient bg-[length:200%_auto] py-4 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir shadow-gold-soft hover:bg-right"
                >
                  <Sparkles size={16} />
                  Ver Minhas Recomendações
                </button>
              </>
            )}

            {step > 0 && (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="mt-7 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-noir/45 transition hover:text-noir"
              >
                <ArrowLeft size={13} /> Voltar
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="rounded-3xl border border-gold/25 bg-white p-8 text-center shadow-luxe sm:p-12">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient shadow-gold-soft">
                <Sparkles size={24} className="text-noir" />
              </div>
              <p className="overline-luxe mb-3">Seu perfil Dona</p>
              <h2 className="font-serif text-3xl leading-tight">
                {answers.style === 'Sensual & ousada'
                  ? 'Sensual com presença'
                  : answers.style === 'Romântica & delicada'
                    ? 'Romântica e luminosa'
                    : answers.style === 'Clássica & elegante'
                      ? 'Elegância atemporal'
                      : 'Conforto que abraça'}
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-noir/60">
                Com base nas suas respostas, selecionamos as categorias que mais combinam com você:
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                {recommendedCats.map((slug) => (
                  <a
                    key={slug}
                    href={`/loja?categoria=${slug}`}
                    className="rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark transition hover:bg-gold hover:text-noir"
                  >
                    {categories.find((c) => c.slug === slug)?.name ?? slug}
                  </a>
                ))}
              </div>
            </div>

            {recommendedProducts.length > 0 && (
              <div className="mt-12">
                <h3 className="mb-8 text-center font-serif text-2xl">
                  Peças escolhidas para <span className="gold-text italic">você</span>
                </h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
                  {recommendedProducts.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} />
                  ))}
                </div>
              </div>
            )}

            <div className="mt-12 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href={waLink(settings.whatsapp, summaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:brightness-105"
              >
                <MessageCircle size={16} />
                Falar com Consultora
              </a>
              <ButtonLink href="/agendamento" variant="outline">
                <CalendarCheck size={15} className="text-gold-dark" />
                Agendar Visita
              </ButtonLink>
              <button
                onClick={restart}
                className="flex items-center gap-2 px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-noir/45 transition hover:text-noir"
              >
                <RotateCcw size={13} />
                Refazer
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
