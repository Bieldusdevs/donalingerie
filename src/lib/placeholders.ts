import type { Product, Testimonial } from './types'

/**
 * Dados de demonstração usados quando o Supabase ainda não está configurado.
 * Em produção, todo o conteúdo vem do banco de dados e das imagens do Cloudinary.
 */
const now = Date.now()
const days = (d: number) => new Date(now - d * 86400000).toISOString()

export const PLACEHOLDER_PRODUCTS: Product[] = [
  {
    id: 'demo-1', slug: 'conjunto-renda-aurora', name: 'Conjunto Renda Aurora',
    description: 'Conjunto em renda francesa com bojo estruturado, alças reguláveis e acabamento em elástico dourado. A calcinha de cintura média valoriza a silhueta com total conforto.\n\n• Renda floral premium\n• Bojo removível\n• Alças reguláveis\n• Acabamento dourado exclusivo',
    price: 189.9, compare_at_price: 239.9, stock: 14,
    sizes: ['P', 'M', 'G', 'GG'],
    colors: [{ name: 'Preto', hex: '#1A1A1A' }, { name: 'Champanhe', hex: '#F3E9D7' }, { name: 'Vinho', hex: '#6E1E2B' }],
    images: [], category: 'renda', category_name: 'Renda', category_id: null, featured: true, active: true,
    views: 312, created_at: days(4), rating: 4.9, reviews_count: 23,
  },
  {
    id: 'demo-2', slug: 'conjunto-cetim-charme', name: 'Conjunto Cetim Charme',
    description: 'Cetim acetinado de toque gelado com aplicações de renda. Sutiã meia-taça e calcinha fio duplo com laços delicados em dourado.',
    price: 219.9, compare_at_price: null, stock: 9,
    sizes: ['P', 'M', 'G'],
    colors: [{ name: 'Vinho', hex: '#6E1E2B' }, { name: 'Preto', hex: '#1A1A1A' }],
    images: [], category: 'sensuais', category_name: 'Sensuais', category_id: null, featured: true, active: true,
    views: 268, created_at: days(9), rating: 4.8, reviews_count: 17,
  },
  {
    id: 'demo-3', slug: 'conjunto-basico-nuvem', name: 'Conjunto Básico Nuvem',
    description: 'Microfibra sem costura com sustentação leve. Invisível sob a roupa, perfeito para o dia a dia com sensação de segunda pele.',
    price: 89.9, compare_at_price: 119.9, stock: 30,
    sizes: ['P', 'M', 'G', 'GG'],
    colors: [{ name: 'Nude', hex: '#E3BFA3' }, { name: 'Branco', hex: '#FFFFFF' }, { name: 'Preto', hex: '#1A1A1A' }],
    images: [], category: 'basicas', category_name: 'Básicas', category_id: null, featured: false, active: true,
    views: 190, created_at: days(20), rating: 4.7, reviews_count: 31,
  },
  {
    id: 'demo-4', slug: 'body-renda-noir', name: 'Body Renda Noir',
    description: 'Body em renda preta com transparências estratégicas, decote profundo nas costas e fechamento em colchetes. Fecho entrepernas.',
    price: 159.9, compare_at_price: null, stock: 7,
    sizes: ['P', 'M', 'G'],
    colors: [{ name: 'Preto', hex: '#1A1A1A' }],
    images: [], category: 'sensuais', category_name: 'Sensuais', category_id: null, featured: true, active: true,
    views: 341, created_at: days(6), rating: 5.0, reviews_count: 12,
  },
  {
    id: 'demo-5', slug: 'conjunto-plus-belle', name: 'Conjunto Plus Belle',
    description: 'Sustentação reforçada sem aro, laterais largas e renda macia. Desenvolvido para valorizar o corpo real com elegância.',
    price: 149.9, compare_at_price: 189.9, stock: 11,
    sizes: ['GG', 'XG', '46', '48', '50', '52', '54'],
    colors: [{ name: 'Vinho', hex: '#6E1E2B' }, { name: 'Azul Noite', hex: '#22304A' }, { name: 'Preto', hex: '#1A1A1A' }],
    images: [], category: 'plus-size', category_name: 'Plus Size', category_id: null, featured: true, active: true,
    views: 224, created_at: days(12), rating: 4.9, reviews_count: 19,
  },
  {
    id: 'demo-6', slug: 'modeladora-essencial', name: 'Modeladora Essencial',
    description: 'Cinta modeladora de compressão média em tecido respirável. Modela cintura e abdômen sem marcar sob a roupa.',
    price: 179.9, compare_at_price: null, stock: 16,
    sizes: ['M', 'G', 'GG', 'XG'],
    colors: [{ name: 'Nude', hex: '#E3BFA3' }, { name: 'Preto', hex: '#1A1A1A' }],
    images: [], category: 'modeladores', category_name: 'Modeladores', category_id: null, featured: false, active: true,
    views: 156, created_at: days(28), rating: 4.6, reviews_count: 14,
  },
  {
    id: 'demo-7', slug: 'pijama-cetim-lua', name: 'Pijama Cetim Lua',
    description: 'Pijama em cetim com camisa de botões e calça pantalona. Toque fresco e caimento impecável para noites elegantes.',
    price: 139.9, compare_at_price: 169.9, stock: 13,
    sizes: ['P', 'M', 'G', 'GG'],
    colors: [{ name: 'Champanhe', hex: '#F3E9D7' }, { name: 'Rosa', hex: '#E8AEB7' }],
    images: [], category: 'pijamas', category_name: 'Pijamas', category_id: null, featured: false, active: true,
    views: 142, created_at: days(15), rating: 4.8, reviews_count: 9,
  },
  {
    id: 'demo-8', slug: 'conjunto-tule-dourado', name: 'Conjunto Tule Dourado',
    description: 'Tule ilusão com bordado em fio dourado e strass. Edição limitada da coleção Noite Dourada.',
    price: 199.9, compare_at_price: null, stock: 5,
    sizes: ['P', 'M', 'G'],
    colors: [{ name: 'Preto', hex: '#1A1A1A' }, { name: 'Dourado', hex: '#D4AF37' }],
    images: [], category: 'conjuntos', category_name: 'Conjuntos', category_id: null, featured: true, active: true,
    views: 289, created_at: days(2), rating: 4.9, reviews_count: 8,
  },
]

export const PLACEHOLDER_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1', product_id: null, name: 'Mariana S.', city: 'São Paulo',
    text: 'A experiência de receber a consultora em casa mudou completamente minha relação com lingerie. Provei tudo com calma, no meu espelho, sem pressão nenhuma. Comprei três conjuntos e já agendei a próxima visita.',
    rating: 5, approved: true, created_at: days(5),
  },
  {
    id: 't-2', product_id: null, name: 'Camila R.', city: 'Campinas',
    text: 'As peças são ainda mais bonitas pessoalmente. A renda é delicada, o acabamento impecável. O atendimento foi de outro nível — me senti em uma boutique de luxo sem sair da minha sala.',
    rating: 5, approved: true, created_at: days(12),
  },
  {
    id: 't-3', product_id: null, name: 'Fernanda L.', city: 'Santos',
    text: 'Sou plus size e sempre tive dificuldade de encontrar peças bonitas no meu tamanho. A consultora levou opções perfeitas e me ajudou a descobrir modelos que me valorizaram demais. Chorei de felicidade!',
    rating: 5, approved: true, created_at: days(18),
  },
  {
    id: 't-4', product_id: null, name: 'Juliana M.', city: 'São Paulo',
    text: 'Comprei online e chegou em uma embalagem tão linda que parecia presente. A qualidade supera marcas famosas que custam o dobro. Virei cliente fiel.',
    rating: 5, approved: true, created_at: days(25),
  },
  {
    id: 't-5', product_id: null, name: 'Beatriz A.', city: 'Jundiaí',
    text: 'O questionário de consultoria acertou em cheio meu estilo. As recomendações foram perfeitas para minha ocasião — meu ensaio de noiva ficou deslumbrante.',
    rating: 5, approved: true, created_at: days(31),
  },
]
