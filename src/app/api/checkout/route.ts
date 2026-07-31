import { NextRequest, NextResponse } from 'next/server'
import { getPreference, isMercadoPagoConfigured } from '@/lib/mercadopago'
import { SITE_URL } from '@/lib/utils'

interface CheckoutItem {
  product_id: string
  name: string
  price: number
  qty: number
  size: string
  color: string
}

interface CheckoutPayload {
  customer: { name: string; whatsapp: string; email?: string }
  items: CheckoutItem[]
  subtotal: number
  discount: number
  total: number
  coupon?: string | null
}

export async function POST(req: NextRequest) {
  if (!isMercadoPagoConfigured) {
    return NextResponse.json(
      { error: 'Mercado Pago não configurado. Defina MP_ACCESS_TOKEN.' },
      { status: 501 },
    )
  }

  let payload: CheckoutPayload
  try {
    payload = await req.json()
  } catch {
    return NextResponse.json({ error: 'Payload inválido.' }, { status: 400 })
  }

  if (!payload.items?.length || !payload.customer?.name) {
    return NextResponse.json({ error: 'Pedido incompleto.' }, { status: 400 })
  }

  try {
    const preference = getPreference()
    const items = payload.items.map((i) => ({
      id: i.product_id,
      title: `${i.name} (Tam ${i.size}${i.color ? ` / ${i.color}` : ''})`,
      quantity: i.qty,
      unit_price: Number(i.price),
      currency_id: 'BRL' as const,
    }))

    // Aplica o desconto como item negativo, quando houver
    if (payload.discount > 0) {
      items.push({
        id: 'desconto',
        title: `Desconto${payload.coupon ? ` — cupom ${payload.coupon}` : ''}`,
        quantity: 1,
        unit_price: -Number(payload.discount.toFixed(2)),
        currency_id: 'BRL' as const,
      })
    }

    const result = await preference.create({
      body: {
        items,
        payer: {
          name: payload.customer.name,
          ...(payload.customer.email ? { email: payload.customer.email } : {}),
        },
        back_urls: {
          success: `${SITE_URL}/checkout/retorno`,
          pending: `${SITE_URL}/checkout/retorno`,
          failure: `${SITE_URL}/checkout/retorno`,
        },
        auto_return: 'approved',
        notification_url: `${SITE_URL}/api/webhooks/mercadopago`,
        statement_descriptor: 'DONA LINGERIE',
        external_reference: payload.customer.whatsapp,
      },
    })

    return NextResponse.json({ init_point: result.init_point, id: result.id })
  } catch (e) {
    console.error('[checkout] Mercado Pago error:', e)
    return NextResponse.json({ error: 'Não foi possível criar a preferência de pagamento.' }, { status: 500 })
  }
}
