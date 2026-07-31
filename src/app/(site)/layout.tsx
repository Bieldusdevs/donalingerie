import { getSettings } from '@/lib/data'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { AnnouncementBar } from '@/components/layout/announcement-bar'
import { WhatsAppFloat } from '@/components/layout/whatsapp-float'
import { CartDrawer } from '@/components/layout/cart-drawer'
import { SITE_URL } from '@/lib/utils'
import { BRAND } from '@/lib/constants'

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BRAND.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/og.jpg`,
  description: BRAND.description,
  sameAs: [],
}

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: BRAND.name,
  description: BRAND.tagline,
  url: SITE_URL,
  priceRange: '$$',
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <AnnouncementBar settings={settings} />
      <Navbar />
      <main>{children}</main>
      <Footer settings={settings} />
      <CartDrawer settings={settings} />
      <WhatsAppFloat settings={settings} />
    </>
  )
}
