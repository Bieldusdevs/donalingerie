import type { Metadata } from 'next'
import { getCategories, getProducts, getSettings } from '@/lib/data'
import { ConsultingQuiz } from '@/components/consulting-quiz'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Consultoria Íntima Personalizada',
  description:
    'Responda 5 perguntas e receba recomendações personalizadas de lingerie de acordo com seu tamanho, estilo, cores e ocasião.',
}

export default async function ConsultoriaPage() {
  const [products, categories, settings] = await Promise.all([
    getProducts(),
    getCategories(),
    getSettings(),
  ])

  return (
    <div className="bg-champagne-light">
      <div className="relative overflow-hidden border-b border-noir/6 bg-noir">
        <div className="dark-section-glow absolute inset-0" />
        <div className="container-luxe relative py-16 text-center md:py-24">
          <p className="overline-luxe mb-4 !text-gold">Consultoria Gratuita</p>
          <h1 className="headline-serif !text-white">
            Descubra suas peças <span className="gold-text-animate italic">perfeitas</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
            Cinco perguntas rápidas. Recomendações sob medida para o seu corpo, estilo e momento.
          </p>
        </div>
      </div>

      <div className="container-luxe py-14 md:py-20">
        <ConsultingQuiz products={products} categories={categories} settings={settings} />
      </div>
    </div>
  )
}
