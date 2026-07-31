import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Dona Lingerie — Boutique Premium',
    short_name: 'Dona Lingerie',
    description: 'Lingerie premium com atendimento domiciliar exclusivo.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F1E8',
    theme_color: '#1A1A1A',
  }
}
