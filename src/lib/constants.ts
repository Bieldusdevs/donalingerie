import type { Category, Settings } from './types'

export const BRAND = {
  name: 'Dona Lingerie',
  tagline: 'Experimente elegância, conforto e exclusividade sem sair de casa.',
  description:
    'Boutique de lingerie premium com atendimento domiciliar exclusivo. Receba uma consultora com uma maleta de peças selecionadas e experimente no conforto e privacidade do seu lar.',
}

export const NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/loja', label: 'Loja' },
  { href: '/agendamento', label: 'Agendamento' },
  { href: '/consultoria', label: 'Consultoria' },
  { href: '/#clube-vip', label: 'Clube VIP' },
  { href: '/#contato', label: 'Contato' },
]

export const CATEGORY_LIST: Omit<Category, 'id' | 'image'>[] = [
  { slug: 'conjuntos', name: 'Conjuntos', description: 'Conjuntos coordenados para todos os momentos.' },
  { slug: 'basicas', name: 'Básicas', description: 'Conforto essencial para o dia a dia.' },
  { slug: 'sensuais', name: 'Sensuais', description: 'Peças ousadas para noites inesquecíveis.' },
  { slug: 'renda', name: 'Renda', description: 'A delicadeza da renda em cada detalhe.' },
  { slug: 'plus-size', name: 'Plus Size', description: 'Beleza e conforto para todos os corpos.' },
  { slug: 'modeladores', name: 'Modeladores', description: 'Modelagem perfeita com total conforto.' },
  { slug: 'pijamas', name: 'Pijamas', description: 'Noites elegantes em cetim e renda.' },
]

/** Configurações padrão — sobrescritas pela tabela `settings` do Supabase */
export const DEFAULT_SETTINGS: Settings = {
  announcement_text: 'Atendimento domiciliar exclusivo • Compre online ou receba nossa consultora em casa',
  hero_badge: 'Boutique de Lingerie & Atendimento Domiciliar',
  hero_title: 'Dona Lingerie',
  hero_subtitle: 'Experimente elegância, conforto e exclusividade sem sair de casa.',
  hero_image: '',
  hero_cta_primary_label: 'Comprar Online',
  hero_cta_primary_url: '/loja',
  hero_cta_secondary_label: 'Agendar Visita Exclusiva',
  hero_cta_secondary_url: '/agendamento',
  promo_enabled: 'false',
  promo_image: '',
  promo_title: 'Coleção Noite Dourada',
  promo_text: 'Peças em renda e cetim com detalhes dourados, feitas para momentos inesquecíveis.',
  promo_cta_label: 'Descobrir a Coleção',
  promo_cta_url: '/loja',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999',
  whatsapp_message: 'Olá! Vim pelo site da Dona Lingerie e gostaria de saber mais sobre as peças.',
  appointment_message: 'Olá, acabei de solicitar uma visita exclusiva da Dona Lingerie.',
  email: 'contato@donalingerie.com.br',
  address: 'Atendimento domiciliar em toda a região',
  hours: 'Segunda a Sábado • 9h às 19h',
  instagram: '',
  facebook: '',
  tiktok: '',
  vacation_mode: 'false',
  vacation_message:
    'No momento não estamos realizando visitas domiciliares. Entre em contato pelo WhatsApp.',
  free_shipping_from: '299',
}

export const APPOINTMENT_TIME_SLOTS = [
  '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00',
]

export const PRODUCT_SIZES = ['PP', 'P', 'M', 'G', 'GG', 'XG', '38', '40', '42', '44', '46', '48', '50', '52', '54', 'Único']

export const PRODUCT_COLORS = [
  { name: 'Preto', hex: '#1A1A1A' },
  { name: 'Branco', hex: '#FFFFFF' },
  { name: 'Champanhe', hex: '#F3E9D7' },
  { name: 'Nude', hex: '#E3BFA3' },
  { name: 'Vinho', hex: '#6E1E2B' },
  { name: 'Vermelho', hex: '#A31621' },
  { name: 'Rosa', hex: '#E8AEB7' },
  { name: 'Azul Noite', hex: '#22304A' },
  { name: 'Verde Musgo', hex: '#4A5540' },
  { name: 'Dourado', hex: '#D4AF37' },
]

export const APPOINTMENT_STATUS_LABEL: Record<string, string> = {
  pendente: 'Pendente',
  confirmado: 'Confirmado',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
}

export const APPOINTMENT_STATUS_STYLE: Record<string, string> = {
  pendente: 'bg-amber-100 text-amber-800 border-amber-200',
  confirmado: 'bg-sky-100 text-sky-800 border-sky-200',
  concluido: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  cancelado: 'bg-rose-100 text-rose-800 border-rose-200',
}

export const ORDER_STATUS_LABEL: Record<string, string> = {
  pendente: 'Pendente',
  aguardando_pagamento: 'Aguardando pagamento',
  pago: 'Pago',
  cancelado: 'Cancelado',
}
