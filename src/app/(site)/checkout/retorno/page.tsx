import Link from 'next/link'
import { Check, Clock, XCircle } from 'lucide-react'

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function RetornoPage({ searchParams }: Props) {
  const params = await searchParams
  const status = String(params.collection_status ?? params.status ?? '')

  const states = {
    approved: {
      icon: Check,
      color: 'bg-emerald-100 text-emerald-600',
      title: 'Pagamento aprovado!',
      text: 'Recebemos seu pedido e em breve entraremos em contato para combinar a entrega. Obrigada pela confiança!',
    },
    pending: {
      icon: Clock,
      color: 'bg-amber-100 text-amber-600',
      title: 'Pagamento em análise',
      text: 'Seu pagamento está sendo processado. Assim que for confirmado, avisaremos você pelo WhatsApp.',
    },
    failure: {
      icon: XCircle,
      color: 'bg-rose-100 text-rose-600',
      title: 'Pagamento não concluído',
      text: 'Algo impediu a conclusão do pagamento. Você pode tentar novamente ou finalizar pelo WhatsApp.',
    },
  }

  const state = states[status as keyof typeof states] ?? states.pending

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-champagne-light px-5 py-16">
      <div className="w-full max-w-md rounded-3xl border border-noir/8 bg-white p-12 text-center shadow-luxe">
        <div className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full ${state.color}`}>
          <state.icon size={28} />
        </div>
        <h1 className="font-serif text-3xl">{state.title}</h1>
        <p className="mt-4 text-sm leading-relaxed text-noir/55">{state.text}</p>
        <Link
          href="/loja"
          className="btn-shine mt-9 inline-block rounded-full bg-gold-gradient bg-[length:200%_auto] px-9 py-4 font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-noir"
        >
          Voltar à Loja
        </Link>
      </div>
    </div>
  )
}
