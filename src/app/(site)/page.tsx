import { getCategories, getFeaturedProducts, getSettings, getTestimonials } from '@/lib/data'
import { Hero } from '@/components/home/hero'
import { Marquee } from '@/components/home/marquee'
import { Differentials } from '@/components/home/differentials'
import { CategoriesShowcase } from '@/components/home/categories-showcase'
import { FeaturedProducts } from '@/components/home/featured-products'
import { PromoStrip } from '@/components/home/promo-strip'
import { AppointmentTeaser } from '@/components/home/appointment-teaser'
import { ConsultingTeaser } from '@/components/home/consulting-teaser'
import { Testimonials } from '@/components/home/testimonials'
import { InstagramSection } from '@/components/home/instagram-section'
import { VipClub } from '@/components/home/vip-club'

export const revalidate = 60

export default async function HomePage() {
  const [settings, categories, featured, testimonials] = await Promise.all([
    getSettings(),
    getCategories(),
    getFeaturedProducts(8),
    getTestimonials(8),
  ])

  return (
    <>
      <Hero settings={settings} />
      <Marquee />
      <Differentials />
      <CategoriesShowcase categories={categories} />
      <FeaturedProducts products={featured} />
      <PromoStrip settings={settings} />
      <AppointmentTeaser />
      <ConsultingTeaser />
      <Testimonials testimonials={testimonials} />
      <InstagramSection settings={settings} />
      <VipClub />
    </>
  )
}
