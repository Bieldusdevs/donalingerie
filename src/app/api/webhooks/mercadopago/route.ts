import { NextRequest, NextResponse } from 'next/server'
import { getPayment, isMercadoPagoConfigured } from '@/lib/mercadopago'
import { isSupabaseServerConfigured } from '@/lib/supabase/server'
import { createAdminClient, hasServiceRole } from '@/lib/supabase/admin'

/**
 * Webhook do Mercado Pago — atualiza o status do pedido no Supabase.
 * Configure a URL em: https://SEU-DOMINIO/api/webhooks/mercadopago
 */
export async function POST(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const type = searchParams.get('type') || searchParams.get('topic')
    const dataId = searchParams.get('data.id') || searchParams.get('id')

    if (type !== 'payment' || !dataId || !isMercadoPagoConfigured) {
      return NextResponse.json({ received: true })
    }

    const payment = getPayment()
    const paymentData = await payment.get({ id: dataId })

    if (paymentData.status === 'approved' && isSupabaseServerConfigured && hasServiceRole) {
      const db = createAdminClient()
      // Atualiza o pedido mais antigo aguardando pagamento daquele WhatsApp
      const whatsapp = paymentData.external_reference
      if (whatsapp) {
        await db
          .from('orders')
          .update({ status: 'pago', mp_payment_id: String(dataId) })
          .eq('status', 'aguardando_pagamento')
          .filter('customer->>whatsapp', 'eq', whatsapp)
      }
    }

    return NextResponse.json({ received: true })
  } catch (e) {
    console.error('[webhook:mercadopago]', e)
    return NextResponse.json({ received: true })
  }
}

export async function GET() {
  return NextResponse.json({ status: 'Webhook Dona Lingerie ativo' })
}
