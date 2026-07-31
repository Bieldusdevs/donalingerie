import type { Metadata } from 'next'
import { getSettings } from '@/lib/data'
import { CheckoutClient } from '@/components/checkout-client'

export const metadata: Metadata = {
  title: 'Finalizar Compra',
  description: 'Conclua seu pedido com segurança via Mercado Pago ou WhatsApp.',
  robots: { index: false },
}

export default async function CheckoutPage() {
  const settings = await getSettings()
  return (
    <div className="bg-champagne-light">
      <div className="border-b border-noir/6 bg-white">
        <div className="container-luxe py-10 text-center">
          <p className="overline-luxe mb-3">Quase lá</p>
          <h1 className="headline-serif">Finalizar <span className="gold-text italic">Compra</span></h1>
        </div>
      </div>
      <div className="container-luxe py-12">
        <CheckoutClient settings={settings} />
      </div>
    </div>
  )
}
